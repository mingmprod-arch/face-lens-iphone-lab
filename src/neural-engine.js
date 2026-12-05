import {sourceSkinRGB} from './source-skin.js';
import { createFaceSwap, KNOWN_SHA256, probe } from '../vendor/neural/index.js?v=0122-skin1';
import {QUALITY_ASSETS} from './quality-assets.js?v=0122-skin1';
import {RUNTIME_PARTS} from './runtime-assets.js';
import { AdaptiveFrameScheduler } from './frame-scheduler.js';

const ROOT = new URL('../', import.meta.url);
const ORT_WASM = new URL('vendor/ort/',ROOT).href;
const MEDIAPIPE_WASM = new URL('vendor/mp-0.10.35/',ROOT).href;

/** Weights are downloaded to the browser; user photographs are never sent to these hosts. */
export const NEURAL_MODELS = Object.freeze({
  hyperswap: { url: 'https://huggingface.co/facefusion/models-3.3.0/resolve/main/hyperswap_1a_256.onnx', fallbackUrls: ['https://huggingface.co/facefusion/models-3.3.0/resolve/main/hyperswap_1a_256.onnx?download=true'], sha256: KNOWN_SHA256.hyperswap, bytes: 402742682 },
  landmarker: { url: new URL('models/face_landmarker.task', ROOT).href, sha256: KNOWN_SHA256.landmarker, bytes: 3758596 },
  swapperFp16: { url: 'https://huggingface.co/facefusion/models-3.0.0/resolve/main/inswapper_128_fp16.onnx', fallbackUrls: ['https://huggingface.co/facefusion/models-3.0.0/resolve/main/inswapper_128_fp16.onnx?download=true'], sha256: KNOWN_SHA256.swapperFp16, bytes: 277680829 },
  arcface: { url: 'https://huggingface.co/public-data/insightface/resolve/main/models/buffalo_l/w600k_r50.onnx', fallbackUrls: ['https://huggingface.co/public-data/insightface/resolve/main/models/buffalo_l/w600k_r50.onnx?download=true'], sha256: KNOWN_SHA256.arcface, bytes: 174388474 },
});

const ISSUE_MESSAGES = {
  small: '來源人臉較細，近鏡相片會較清晰。',
  turned: '來源人臉偏側面，正面相片通常較準確。',
  blurry: '來源相片較模糊，請盡量用清晰相片。',
  dark: '來源人臉偏暗，請盡量用光線均勻嘅相片。',
  bright: '來源相片偏亮，部分面部細節可能已流失。',
};

function aborted() { return new DOMException('操作已取消。', 'AbortError'); }
function closeBitmap(bitmap) { try { bitmap?.close?.(); } catch { /* Already released. */ } }

/** Refuse the enormous CPU/WASM path rather than silently replacing neural inference with a photo warp. */
export async function probeWebGPU() {
  if (!globalThis.isSecureContext) throw new Error('本機 AI 換面需要 HTTPS 網址。');
  const capabilities = await probe();
  if (!capabilities.webgpu.available) throw new Error('這個瀏覽器未提供 WebGPU。本版需要支援 WebGPU 嘅 Safari；不會改用相片貼圖冒充 AI 換面。');
  if (!capabilities.webgpu.f16) throw new Error('這個瀏覽器未提供 shader-f16，無法啟動本版半精度換面模型。');
  return capabilities;
}

/**
 * Real INSwapper + ArcFace inference, entirely in this browser.
 * processVideo is synchronous: it schedules at most ONE async frame and returns the latest completed frame.
 * Returned frames are full composites, not transparent overlays. The adapter owns them: callers must NOT close them.
 */
export class NeuralFaceEngine {
  constructor({ onStatus = () => {}, onProgress = () => {}, onStats = () => {}, onQuality = () => {}, maxFrameAgeMs = 250, maxInputDimension = 640, performanceProfile = 'balanced', adaptive = true, swapModel = 'inswapper', models = NEURAL_MODELS } = {}) {
    this.onStatus = onStatus;
    this.onProgress = onProgress;
    this.onStats = onStats;this.onQuality=onQuality;this._qualityPromises=new Map();
    this.maxFrameAgeMs = maxFrameAgeMs;
    this._scheduler = new AdaptiveFrameScheduler({ profile: performanceProfile, adaptive, maxDimension: maxInputDimension });
    this.maxInputDimension = this._scheduler.maxDimension;
    this.models = models;
    this.swapModel = swapModel === 'hyperswap' ? 'hyperswap' : 'inswapper';
    this.experiments ??= {atlas:false,regions:false,preserveEyes:false,motionGuard:true,lighting:true,detailTransfer:0,reprojection:true,seamMatching:true,skinTone:true,sourceSkin:null,semanticFace:true,neuralRestoration:false};
    this.hasSource = false;
    this.strength = 1;
    this.status = 'idle';
    this.message = '尚未載入本機 AI';
    this.lastError = null;
    this.inferenceMs = 0;
    this.lastLatencyMs = 0;
    this.processedFrames = 0;
    this.neuralUpdates = 0;
    this._neuralRuns = 0;
    this._sourceRunBaseline = 0;
    this._sourceEpoch = 0;
    this._frameEpoch = 0;
    this._sourceQueue = Promise.resolve();
    this._sourceBusy = false;
    this._inFlight = false;
    this._destroyed = false;
    this._latestFrame = null;
    this._latestDetected = null;
    this._latestPresentation = null;
    this._frameReadyAt = -Infinity;
    this._frameCapturedAt = -Infinity;
    this._lastVideoTime = -1;
    this._lastVideo = null;
    this._processingWidth = 0;
    this._processingHeight = 0;
    this._lateCompletionDrops = 0;
    this._expiredOutputDrops = 0;
    this._cancelledFrameDrops = 0;
    this._rateLimitedCameraFrames = 0;
    this._lastRateLimitedVideoTime = -1;
    this._snapshot = document.createElement('canvas');
    this._snapshotContext = this._snapshot.getContext('2d', { alpha: false });
  }

  setExperiments(options) {
    this.experiments = {...this.experiments,...options};
    this._api?.setExperiments?.({...this.experiments});
    delete this.experiments.clearAtlas;
    this._ensureQuality();
  }

  _ensureQuality(){
    if(!this._api||!this.hasSource||this._destroyed)return;
    for(const kind of ['parser','restorer']){
      const enabled=kind==='parser'?this.experiments.semanticFace:this.experiments.neuralRestoration;
      if(!enabled||this._qualityPromises.has(kind))continue;
      const parts=QUALITY_ASSETS[kind].parts.map(({file,...p})=>({...p,url:new URL('models/quality/'+file,ROOT).href}));
      const job=this._api.prepareQuality(kind,parts,QUALITY_ASSETS[kind].validation).catch(error=>{this._qualityPromises.delete(kind);this.onQuality(`${kind==='parser'?'面部分割':'細節修復'}暫時未能準備：${error.message}`);});
      this._qualityPromises.set(kind,job);
    }
  }

  async prepareQuality(){this._ensureQuality();await Promise.all(this._qualityPromises.values());}

  get api() { return this._api || null; }
  get capabilities() { return this._capabilities || null; }
  get performance() { return this.getPerformanceTelemetry(); }

  setPerformanceProfile(profile, { adaptive = this._scheduler.adaptive } = {}) {
    this._scheduler.setProfile(profile, { adaptive });
    return this.getPerformanceTelemetry();
  }

  getPerformanceTelemetry() {
    return {
      ...this._scheduler.snapshot(),
      neuralFaceSize: this.swapModel === 'hyperswap' ? 256 : 128,
      processingWidth: this._processingWidth,
      processingHeight: this._processingHeight,
      frameAgeMs: this._latestFrame ? Math.max(0, performance.now() - this._frameCapturedAt) : null,
      maxFrameAgeMs: this.maxFrameAgeMs,
      processedFrames: this.processedFrames,
      lateCompletionDrops: this._lateCompletionDrops,
      expiredOutputDrops: this._expiredOutputDrops,
      cancelledFrameDrops: this._cancelledFrameDrops,
      rateLimitedCameraFrames: this._rateLimitedCameraFrames,
      inFlight: this._inFlight,
    };
  }

  _setStatus(status, message) {
    this.status = status;
    this.message = message;
    if (!this._destroyed) this.onStatus(message, { status });
  }

  async initialize() {
    if (this._destroyed) throw aborted();
    if (this._api) return this._capabilities;
    if (this._initializePromise) return this._initializePromise;
    this._initializePromise = this._initialize().catch(error => {
      this._initializePromise = null;
      if (!this._destroyed) {
        this.lastError = error;
        this._setStatus('error', error.message || '本機 AI 啟動失敗。');
      }
      throw error;
    });
    return this._initializePromise;
  }

  async _initialize() {
    this._setStatus('initializing', '正在檢查 iPhone 本機 AI 能力…');
    this._capabilities = await probeWebGPU();
    if (this._destroyed) throw aborted();
    this._setStatus('initializing', '正在下載及編譯本機換面模型…');
    const api = await createFaceSwap({
      models: this.models,
      swapModel: this.swapModel,
      backend: 'webgpu',
      ortWasmPaths: ORT_WASM,
      ortRuntimeParts: RUNTIME_PARTS.map(({file,...spec})=>({...spec,url:new URL(file,ORT_WASM).href})),
      mediapipeWasm: MEDIAPIPE_WASM,
      workers: { swap: new URL('vendor/neural/worker.js?v=0122-skin1', ROOT), occlusion: new URL('vendor/neural/segment-worker.js?v=0122-skin1', ROOT) },
      tracking: 'CPU',
      occlusion: true,
      requireSkinMask:true,
      onProgress: progress => { if (!this._destroyed) this.onProgress(progress); },
      onStats: stats => {
        if (this._destroyed) return;
        if (Number.isFinite(stats.neuralRuns)) this._neuralRuns = stats.neuralRuns;
        this.neuralUpdates = Math.max(0, this._neuralRuns - this._sourceRunBaseline);
        this.inferenceMs = Number(stats.inferMs) || 0;
        this.experimentStats = stats.experiments || this.experimentStats;
        this.onStats({ ...stats, neuralUpdates: this.neuralUpdates, processedFrames: this.processedFrames, latencyMs: this.lastLatencyMs, performance: this.getPerformanceTelemetry() });
      },
      onLog: message => {
        if (this._destroyed) return;
        if(message.startsWith('quality:')){const [,state,kind]=message.split(':');this.onQuality(`${kind==='parser'?'面部／眼鏡分割':'神經細節修復'}：${state==='ready'?'已準備好':state==='loading'?'背景準備中…':'暫時停用'}`);}
        if (/occlusion (off|paused)|occlusion worker error/i.test(message)) {
          this.occlusionWarning = `遮擋保護暫時不可用：${message}`;
          this.onStatus(this.occlusionWarning, { status: 'warning' });
        }
        if (/swap failed:|frame dropped:|worker stopped/i.test(message)) this._fail(new Error(`本機換面運算失敗：${message}`));
      },
    });
    if (this._destroyed) { api.dispose(); throw aborted(); }
    if (api.backend !== 'webgpu') { api.dispose(); throw new Error('本機 AI 未能使用 WebGPU，已停止；沒有改用相片貼圖。'); }
    this._api = api;
    this._api.setExperiments?.(this.experiments);
    this._api.setStrength(0, 0);
    this.lastError = null;
    this._setStatus('ready', '本機 AI 已準備好，請揀單人相片。');
    return this._capabilities;
  }

  async setSource(imageOrArray) {
    if (this._destroyed) throw aborted();
    const images = Array.isArray(imageOrArray) ? imageOrArray : [imageOrArray];
    if (images.length < 1 || images.length > 5) throw new Error('請揀同一個人嘅 1 至 5 張相片。');
    const sourceCanvases = images.map(image => {
      const width = image?.naturalWidth || image?.width;
      const height = image?.naturalHeight || image?.height;
      if (!width || !height) throw new Error('未能讀取相片，請試 JPEG 或 PNG。');
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, 1280 / Math.max(width, height));
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas;
    });
    const epoch = ++this._sourceEpoch;
    this._sourceBusy = true;
    this.hasSource = false;
    this._releaseIdentity();
    this.clear();
    this._api?.setStrength(0, 0);
    const current = () => !this._destroyed && epoch === this._sourceEpoch;
    const operation = this._sourceQueue.catch(() => {}).then(async () => {
      await this.initialize();
      if (!current()) throw aborted();
      this._setStatus('extracting-identity', '正在分析相片人臉及提取身份特徵…');
      const views = [];
      const warnings = [];
      const boundsByPhoto = [];
      try {
        for (let index = 0; index < sourceCanvases.length; index++) {
          if (!current()) throw aborted();
          const canvas = sourceCanvases[index];
          const prefix = sourceCanvases.length > 1 ? `第 ${index + 1} 張相片：` : '';
          this._setStatus('extracting-identity', `正在分析第 ${index + 1}／${sourceCanvases.length} 張相片…`);
          const faces = await this._api.findFaces(canvas);
          try {
            if (!current()) throw aborted();
            if (faces.length === 0) throw new Error(`${prefix}搵唔到人臉，請揀清晰正面相片。`);
            if (faces.length !== 1) throw new Error(`${prefix}有多過一個人，請先裁切成單人相片。`);
            const face = faces[0];
            views.push(await this._api.identityView({ image: canvas, face }));
            if (!current()) throw aborted();
            boundsByPhoto.push({ x: face.box.x / canvas.width, y: face.box.y / canvas.height, width: face.box.width / canvas.width, height: face.box.height / canvas.height });
            warnings.push(...face.issues.map(issue => `${prefix}${ISSUE_MESSAGES[issue] || issue}`));
          } finally { for (const face of faces) closeBitmap(face.preview); }
        }
        const frontIndex = views.reduce((best, view, index) => Math.abs(view.yaw) < Math.abs(views[best].yaw) ? index : best, 0);
        const source=sourceCanvases[frontIndex],rgb=sourceSkinRGB(source.getContext('2d').getImageData(0,0,source.width,source.height).data,source.width,source.height,boundsByPhoto[frontIndex]);
        const embedding = await this._api.setIdentity({ views }, { morphMs: 0 });
        // Identity extraction is finished for all angles. Release ArcFace GPU weights before live swapping.
        await this._api.releaseIdentityModel?.();
        if (!current()) { embedding.fill(0); this._api.setStrength(0, 0); throw aborted(); }
        this._embedding = embedding;
        this._sourceRunBaseline = this._neuralRuns;
        this.neuralUpdates = 0;
        this.hasSource = true;
        this.setExperiments({sourceSkin:rgb});
        this._ensureQuality();
        this.lastError = null;
        this._api.setStrength(this.strength, 0);
        this._setStatus('ready', '真人身份特徵已準備好，可以開啟鏡頭。');
        return { previewCanvas: sourceCanvases[frontIndex], faceCount: 1, multiViewCount: views.length, bounds: boundsByPhoto[frontIndex], yaw: views[frontIndex].yaw, warnings };
      } finally {
        // Worker receives its own embedding copies. Keep no extra identity vectors or photograph set here.
        for (const view of views) view.embedding.fill(0);
      }
    });
    // This sequencing promise intentionally drops the result so clearSource does not retain a photograph.
    this._sourceQueue = operation.then(() => {}, () => {});
    try { return await operation; }
    catch (error) {
      if (current() && error.name !== 'AbortError') this._fail(error);
      throw error;
    } finally { if (current()) this._sourceBusy = false; }
  }

  setStrength(value) {
    this.strength = Math.max(0, Math.min(1, Number(value) || 0));
    this._api?.setStrength(this.hasSource ? this.strength : 0, 0);
  }

  /** Returns immediately. A returned frame is borrowed until the next call, clear, source change or destroy. */
  processVideo(video, timestamp = performance.now()) {
    const now = performance.now();
    if (this._latestFrame && now - this._frameCapturedAt > this.maxFrameAgeMs) {
      this._expiredOutputDrops++;
      this._closeLatestFrame();
    }
    if (!this._api || !this.hasSource || this._sourceBusy || this._destroyed || this.lastError || video.readyState < 2 || !video.videoWidth) return this._state();
    if (this._lastVideo !== video) { this.clear(); this._lastVideo = video; }
    if (!this._inFlight && video.currentTime !== this._lastVideoTime) {
      if (this._scheduler.canStart(now)) {
        this._lastVideoTime = video.currentTime;
        this._scheduler.started(now);
        this._queueFrame(video, timestamp);
      } else if (this._lastRateLimitedVideoTime !== video.currentTime) {
        this._lastRateLimitedVideoTime = video.currentTime;
        this._rateLimitedCameraFrames++;
      }
    }
    return this._state();
  }

  _queueFrame(video, timestamp) {
    this._inFlight = true;
    const epoch = this._frameEpoch;
    const sourceEpoch = this._sourceEpoch;
    const started = performance.now();
    // Adaptive dimensions reduce tracking/compositing pixels only; INSwapper still generates 128×128 faces.
    const scale = Math.min(1, this._scheduler.dimension / Math.max(video.videoWidth, video.videoHeight));
    const width = Math.max(1, Math.round(video.videoWidth * scale));
    const height = Math.max(1, Math.round(video.videoHeight * scale));
    this._processingWidth = width;
    this._processingHeight = height;
    const current = () => !this._destroyed && epoch === this._frameEpoch && sourceEpoch === this._sourceEpoch && this.hasSource;
    try {
      if (this._snapshot.width !== width || this._snapshot.height !== height) { this._snapshot.width = width; this._snapshot.height = height; }
      // Freeze this exact input until its async completion; never let a late frame use a newer camera image.
      this._snapshotContext.drawImage(video, 0, 0, width, height);
      const operation = this._api.processFrame(this._snapshot, timestamp);
      const detected = typeof this._api.faceDetected === 'boolean' ? this._api.faceDetected : null;
      Promise.resolve(operation).then(frame => {
        if (!current()) { this._cancelledFrameDrops++; closeBitmap(frame); return; }
        const completedAt = performance.now();
        this.lastLatencyMs = completedAt - started;
        this._scheduler.record(this.lastLatencyMs, completedAt);
        if (this.lastLatencyMs > this.maxFrameAgeMs) {
          this._lateCompletionDrops++;
          closeBitmap(frame);
          this._setStatus('processing', 'AI 影格延遲較高，已略過過期畫面…');
          return;
        }
        this._closeLatestFrame();
        this._latestFrame = frame;
        this._latestPresentation = this._api.framePresentation || null;
        this._latestDetected = detected;
        this._frameReadyAt = completedAt;
        this._frameCapturedAt = started;
        this.processedFrames++;
        if (detected === false) this._setStatus('no-face', '等候鏡頭前人臉出現…');
        else if (this.strength === 0) this._setStatus('original', '原畫面 · 換面強度為 0%');
        else if (detected === true && this.neuralUpdates > 0) this._setStatus('swapped', '本機神經換面運行中');
        else this._setStatus('processing', '已找到人臉，等候第一個 AI 換面結果…');
      }).catch(error => { if (current()) this._fail(error); }).finally(() => { this._inFlight = false; });
    } catch (error) {
      this._inFlight = false;
      if (current()) this._fail(error);
    }
  }

  _state() {
    return { presentation:this._latestPresentation, detected: this._latestFrame ? this._latestDetected : null, frame: this._latestFrame, neuralUpdates: this.neuralUpdates, processedFrames: this.processedFrames, inferenceMs: this.inferenceMs, latencyMs: this.lastLatencyMs, frameAgeMs: this._latestFrame ? performance.now() - this._frameCapturedAt : null, performance: this.getPerformanceTelemetry(), status: this.status, message: this.message, error: this.lastError, occlusionWarning: this.occlusionWarning || null };
  }

  /** Deterministic QA: resolves only after a fresh neural inference, with no live-frame smoothing. Caller owns frame. */
  async runPhoto(image) {
    if (!this.hasSource || !this._embedding) throw new Error('請先揀一張來源人臉相片。');
    const epoch = this._sourceEpoch;
    const started = performance.now();
    const faces = await this._api.findFaces(image);
    try {
      if (this._destroyed || epoch !== this._sourceEpoch) throw aborted();
      if (!faces.length) throw new Error('測試目標相片搵唔到人臉。');
      const frame = await this._api.swapPhoto(image, [{ face: faces[0], identity: this._embedding }]);
      if (this._destroyed || epoch !== this._sourceEpoch) { closeBitmap(frame); throw aborted(); }
      return { frame, detected: true, faceCount: faces.length, inferenceMs: performance.now() - started, status: 'swapped' };
    } finally { for (const face of faces) closeBitmap(face.preview); }
  }

  _fail(error) {
    this._frameEpoch++;
    this.lastError = error instanceof Error ? error : new Error(String(error));
    this._closeLatestFrame();
    this._setStatus('error', this.lastError.message || '本機 AI 換面失敗。');
  }

  _closeLatestFrame() {
    closeBitmap(this._latestFrame);
    this._latestFrame = null;
    this._latestDetected = null;
    this._latestPresentation = null;
    this._frameReadyAt = -Infinity;
    this._frameCapturedAt = -Infinity;
  }

  _releaseIdentity() {
    this._embedding?.fill(0);
    this._embedding = null;
  }

  /** Stop/restart a camera without losing its selected identity. Pending old-camera bitmaps are discarded. */
  clear() {
    // A camera/session change must also discard worker-owned recovery textures and late jobs.
    this._api?.setExperiments?.({...this.experiments,clearAtlas:true});
    this._frameEpoch++;
    this._lastVideo = null;
    this._lastVideoTime = -1;
    this._lastRateLimitedVideoTime = -1;
    this._scheduler.resetMeasurements();
    this._closeLatestFrame();
    if (!this._sourceBusy) this.lastError = null;
  }

  clearSource() {
    this.setExperiments({sourceSkin:null});
    this._sourceEpoch++;
    this._sourceBusy = false;
    this.hasSource = false;
    this._releaseIdentity();
    this.clear();
    this._api?.setStrength(0, 0);
    this.neuralUpdates = 0;
    this._sourceRunBaseline = this._neuralRuns;
    this._setStatus('ready', '來源相片已移除，請重新揀相片。');
  }

  destroy() {
    this._destroyed = true;
    this._sourceEpoch++;
    this.hasSource = false;
    this._releaseIdentity();
    this.clear();
    this._api?.setStrength(0, 0);
    this._api?.dispose();
    this._api = null;
    this._snapshot.width = this._snapshot.height = 1;
  }
}
