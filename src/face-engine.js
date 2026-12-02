import { FaceLandmarker, FilesetResolver } from '../vendor/vision_bundle.mjs';
import { FACE_TRIANGLES } from './face-topology.js';
import { createVertexData, landmarkBounds } from './face-math.js';

const ROOT = new URL('../', import.meta.url);
const VERTEX_SHADER = `
attribute vec2 a_position;
attribute vec2 a_uv;
attribute float a_feather;
varying vec2 v_uv;
varying float v_feather;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
  v_uv = a_uv;
  v_feather = a_feather;
}`;
const FRAGMENT_SHADER = `
precision mediump float;
varying vec2 v_uv;
varying float v_feather;
uniform sampler2D u_photo;
uniform float u_strength;
void main() {
  vec4 photo = texture2D(u_photo, v_uv);
  float feather = smoothstep(0.0, 0.8, v_feather);
  gl_FragColor = vec4(photo.rgb, photo.a * feather * u_strength);
}`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`換面畫面初始化失敗：${message}`);
  }
  return shader;
}

/**
 * Browser-local photo-texture face replacement. This is NOT a generative identity model.
 * Overlay and bounds use unmirrored intrinsic camera coordinates, with a top-left origin.
 * The owner must draw video and overlay using exactly the same crop/mirroring transform.
 */
export class FaceEngine {
  constructor({ onStatus = () => {}, maxDetectionFps = 24 } = {}) {
    this.onStatus = onStatus;
    this.maxDetectionFps = maxDetectionFps;
    this.canvas = document.createElement('canvas');
    this.hasSource = false;
    this.strength = 1;
    this.landmarks = null;
    this.lastInferenceMs = 0;
    this.lastDetectAt = -Infinity;
    this.lastFoundAt = -Infinity;
    this.lastVideoTime = -1;
    this.lastTimestamp = -1;
    this._destroyed = false;
  }

  async initialize() {
    this.onStatus('正在載入人臉追蹤模型…');
    this.wasm = await FilesetResolver.forVisionTasks(new URL('vendor/wasm', ROOT).href);
    if (this._destroyed) return;
    this._setupRenderer();
    const videoLandmarker = await this._createLandmarker('VIDEO', 1);
    if (this._destroyed) { videoLandmarker.close(); return; }
    this.videoLandmarker = videoLandmarker;
    this.onStatus('模型已準備好');
  }

  async _createLandmarker(runningMode, numFaces) {
    const options = {
      baseOptions: { modelAssetPath: new URL('models/face_landmarker.task', ROOT).href, delegate: 'GPU' },
      runningMode,
      numFaces,
      minFaceDetectionConfidence: 0.6,
      minFacePresenceConfidence: 0.6,
      minTrackingConfidence: 0.6,
      outputFaceBlendshapes: false,
      outputFacialTransformationMatrixes: false,
    };
    try {
      return await FaceLandmarker.createFromOptions(this.wasm, options);
    } catch (gpuError) {
      this.onStatus('正在使用相容追蹤模式…');
      try {
        options.baseOptions.delegate = 'CPU';
        return await FaceLandmarker.createFromOptions(this.wasm, options);
      } catch (cpuError) {
        throw new Error('未能載入人臉模型，請檢查網絡後重新開啟。', { cause: cpuError });
      }
    }
  }

  _setupRenderer() {
    const gl = this.canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true });
    if (!gl) throw new Error('這個瀏覽器未能啟用換面顯示，請用更新版 Safari 開啟。');
    this.gl = gl;
    this.canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      this._contextLost = true;
      this.onStatus('顯示暫停，請重新開啟頁面。');
    });
    const program = gl.createProgram();
    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('換面顯示未能啟動。');
    this.program = program;
    gl.useProgram(program);
    this.vertexBuffer = gl.createBuffer();
    this.indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, FACE_TRIANGLES, gl.STATIC_DRAW);
    this.positionLocation = gl.getAttribLocation(program, 'a_position');
    this.uvLocation = gl.getAttribLocation(program, 'a_uv');
    this.featherLocation = gl.getAttribLocation(program, 'a_feather');
    this.strengthLocation = gl.getUniformLocation(program, 'u_strength');
    gl.uniform1i(gl.getUniformLocation(program, 'u_photo'), 0);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    // Preserve true alpha while storing premultiplied RGB for browser 2D compositing.
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);
  }

  async setSource(image) {
    if (!this.gl || !this.videoLandmarker) throw new Error('人臉模型仍在載入，請稍候。');
    const width = image.naturalWidth || image.width;
    const height = image.naturalHeight || image.height;
    if (!width || !height) throw new Error('未能讀取這張相片，請改用 JPG 或 PNG。');
    const scale = Math.min(1, 1600 / Math.max(width, height));
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = Math.max(1, Math.round(width * scale));
    sourceCanvas.height = Math.max(1, Math.round(height * scale));
    sourceCanvas.getContext('2d').drawImage(image, 0, 0, sourceCanvas.width, sourceCanvas.height);
    if (!this.sourceLandmarker) this.sourceLandmarker = await this._createLandmarker('IMAGE', 2);
    const result = this.sourceLandmarker.detect(sourceCanvas);
    const faces = result.faceLandmarks;
    if (!faces?.length) throw new Error('搵唔到清晰人臉。請揀一張光線充足、正面嘅真人相片。');
    if (faces.length > 1) throw new Error('相片有多過一個人，請先裁切成單人相片。');
    const sourceLandmarks = faces[0];
    const bounds = landmarkBounds(sourceLandmarks);
    if (bounds.width * sourceCanvas.width < 90 || bounds.height * sourceCanvas.height < 90) {
      throw new Error('相片入面塊面太細，請揀一張近鏡相片。');
    }
    const gl = this.gl;
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    // UV y=0 deliberately samples the top row of a DOM image uploaded without flipY.
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);
    if (this.texture) gl.deleteTexture(this.texture);
    this.texture = texture;
    this.sourceLandmarks = sourceLandmarks;
    this.hasSource = true;
    this.clear();
    return { previewCanvas: sourceCanvas, faceCount: 1, bounds, landmarks: sourceLandmarks, warnings: ['測試版會將相片面部貼合到真人，並非生成式逼真換面。'] };
  }

  setStrength(value) {
    this.strength = Math.max(0, Math.min(1, Number(value) || 0));
  }

  /** Called on each animation frame; inference runs at maxDetectionFps, using latest frames only. */
  processVideo(video, timestamp = performance.now()) {
    if (!this.videoLandmarker || !this.hasSource || video.readyState < 2 || !video.videoWidth || this._contextLost) {
      this._clearOverlay();
      return this._state(false);
    }
    const now = Number.isFinite(timestamp) ? timestamp : performance.now();
    if (video.currentTime !== this.lastVideoTime && now - this.lastDetectAt >= 1000 / this.maxDetectionFps) {
      this.lastVideoTime = video.currentTime;
      this.lastDetectAt = now;
      // MediaPipe requires strictly increasing VIDEO timestamps, including camera switches.
      const modelTimestamp = Math.max(now, this.lastTimestamp + 0.01);
      this.lastTimestamp = modelTimestamp;
      const started = performance.now();
      const result = this.videoLandmarker.detectForVideo(video, modelTimestamp);
      this.lastInferenceMs = performance.now() - started;
      this.landmarks = result.faceLandmarks?.[0] || null;
      if (this.landmarks) this.lastFoundAt = now;
    }
    const age = now - this.lastFoundAt;
    const detected = Boolean(this.landmarks && age < 200);
    if (detected) this._draw(this.landmarks, video.videoWidth, video.videoHeight, Math.max(0, Math.min(1, (200 - age) / 80)));
    else this._clearOverlay();
    return this._state(detected);
  }

  /** Static-image fixture rendering, useful for visual QA without access to a real camera. */
  renderLandmarks(landmarks, width, height) {
    if (!this.hasSource) throw new Error('請先匯入相片。');
    this.landmarks = landmarks;
    this._draw(landmarks, width, height, 1);
    return this.canvas;
  }

  _state(detected) {
    return { detected, overlay: this.canvas, bounds: detected ? landmarkBounds(this.landmarks) : null, landmarks: detected ? this.landmarks : null, inferenceMs: this.lastInferenceMs };
  }

  _draw(landmarks, width, height, freshness) {
    const gl = this.gl;
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, createVertexData(this.sourceLandmarks, landmarks), gl.DYNAMIC_DRAW);
    for (const [location, count, offset] of [[this.positionLocation, 2, 0], [this.uvLocation, 2, 8], [this.featherLocation, 1, 16]]) {
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, count, gl.FLOAT, false, 20, offset);
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBuffer);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.uniform1f(this.strengthLocation, this.strength * freshness);
    gl.drawElements(gl.TRIANGLES, FACE_TRIANGLES.length, gl.UNSIGNED_SHORT, 0);
  }

  _clearOverlay() {
    if (this.gl && !this._contextLost) this.gl.clear(this.gl.COLOR_BUFFER_BIT);
  }

  clear() {
    this.landmarks = null;
    this.lastFoundAt = -Infinity;
    this.lastVideoTime = -1;
    this.lastDetectAt = -Infinity;
    this._clearOverlay();
  }

  clearSource() {
    this.hasSource = false;
    this.sourceLandmarks = null;
    if (this.texture) this.gl.deleteTexture(this.texture);
    this.texture = null;
    this.clear();
  }

  destroy() {
    this._destroyed = true;
    this.videoLandmarker?.close();
    this.sourceLandmarker?.close();
    const gl = this.gl;
    if (gl) {
      if (this.texture) gl.deleteTexture(this.texture);
      gl.deleteBuffer(this.vertexBuffer);
      gl.deleteBuffer(this.indexBuffer);
      gl.deleteProgram(this.program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
    this.hasSource = false;
  }
}
