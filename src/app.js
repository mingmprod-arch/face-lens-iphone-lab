import {requestCamera,waitForCameraVideo} from './camera-request.js';
import {presentationMode} from './presentation-policy.js';
import {recordFailure, installDiagnostics} from './diagnostics.js';
import { NeuralFaceEngine } from './neural-engine.js?v=0122-skin1';
import { containRect, eyeViewports } from './display-math.js';

const $ = selector => document.querySelector(selector);
const ui = {
  video: $('#camera'), preview: $('#preview'), sourceFile: $('#source-file'), photoPicker: $('#photo-picker'),
  sourcePreview: $('#source-preview'), photoIcon: $('#photo-icon'), photoTitle: $('#photo-title'),
  photoSubtitle: $('#photo-subtitle'), sourceStatus: $('#source-status'), removePhoto: $('#remove-photo'),
  waiting:$('#waiting-overlay'),waitingText:$('#waiting-text'),cancelCamera:$('#cancel-camera-request'),
  start: $('#start-camera'), flip: $('#flip-camera'), idle: $('#camera-idle'), idleTitle: $('#idle-title'),
  idleSubtitle: $('#idle-subtitle'), cameraLabel: $('#camera-label'), status: $('#tracking-status'),
  performance: $('#performance'), compare: $('#compare-button'), vrEnter: $('#enter-cardboard'),
  vr: $('#cardboard-view'), vrCanvas: $('#cardboard-canvas'), vrControls: $('#vr-controls'),
  vrToggle: $('#toggle-vr-controls'), vrStatus: $('#vr-status'), countdown: $('#countdown'),
};
installDiagnostics();
const previewContext = ui.preview.getContext('2d', { alpha: false });
const heldComposite=document.createElement('canvas');
heldComposite.width=heldComposite.height=1;
const heldContext=heldComposite.getContext('2d',{alpha:false});
let hasHeldComposite=false,lastHeldInput=null,holdStartedAt=0;
function clearHeldPresentation(){hasHeldComposite=false;lastHeldInput=null;holdStartedAt=0;heldComposite.width=heldComposite.height=1;ui.preview.dataset.presentation='cleared';ui.preview.dataset.reprojecting='false';delete ui.preview.dataset.presentationDetail;}
$('#strict-presentation').addEventListener('change',clearHeldPresentation);
const vrContext = ui.vrCanvas.getContext('2d', { alpha: false });
const selectedModel = new URLSearchParams(location.search).get('quality') === 'detail' ? 'hyperswap' : 'inswapper';
const engine = new NeuralFaceEngine({
  swapModel: selectedModel,
  onQuality:message=>{$('#quality-status').textContent=message;},
  onStatus: message => { if(running&&['held-ai','waiting-ai'].includes(ui.preview.dataset.presentation))return; setStatus(message); },
  onStats: stats => {
    const e = stats.experiments;
    if(e){$('#skin-tone-status').dataset.applied=String(e.skinToneApplied||0);$('#skin-tone-status').textContent=$('#match-body-skin').checked?(e.skinToneReady?'面部、頸同手膚色配合中':'等候可靠皮膚分割'):'只做面部換面';}
    if(e){const q=[];if($('#semantic-face').checked)q.push(`分割${e.parserPaused?'已減載停用':e.parserReady?'運行中':'準備中'} · ${e.parserMs||0}ms`);if($('#neural-restoration').checked)q.push(`修復${e.restorerPaused?'已減載停用':e.restorerReady?'運行中':'準備中'} · ${e.restorerMs||0}ms`);$('#quality-status').textContent=q.join('；')||'品質加強已關閉';$('#quality-status').dataset.semanticApplied=String(e.semanticApplied||0);$('#quality-status').dataset.restoreApplied=String(e.restoreApplied||0);$('#quality-status').dataset.backgroundRuns=String(e.backgroundRuns||0);$('#quality-status').dataset.glassesPixels=String(e.glassesPixels||0);}

    if(e && engine.hasSource) $('#experiment-stats').textContent = `預製片 ${e.atlasEntries || 0} · 命中 ${e.atlasHits || 0} · 未命中 ${e.atlasMisses || 0} · 分區${e.regionalUpdates ? '開' : '關'} · 動作拒用 ${e.motionRejected || 0} · 眼部${e.preserveEyes?'保留':'生成'} · 接返 ${e.reprojectedFrames||0} 幀`;
  },
  onProgress: ({model,loaded,total}) => {
    const names = {swapper:'換面模型',arcface:'身份模型',landmarker:'人臉追蹤',segmenter:'遮擋保護'};
    $('#model-progress').hidden = false;
    $('#model-progress-label').textContent = `${names[model] || 'AI 模型'} · ${Math.round(loaded/1e6)} / ${Math.round(total/1e6)} MB`;
    $('#model-progress-bar').max = total || 1;
    $('#model-progress-bar').value = loaded;
  },
});
if(selectedModel==='hyperswap') document.querySelector('.model-note').textContent='清晰256實驗：首次約635MB模型，請用Wi-Fi。更高解像度不保證更似本人或更快；所有影像仍留喺手機。';
$('#quality-model').value = selectedModel === 'hyperswap' ? 'detail' : 'balanced';
$('#quality-model').addEventListener('change', event => { const url = new URL(location.href); url.searchParams.set('quality',event.target.value); location.assign(url.href); });
$('#performance-profile').addEventListener('change', event => engine.setPerformanceProfile(event.target.value));
function updateRenderOptions(){engine.setExperiments({atlas:$('#atlas-toggle').checked,regions:$('#regions-toggle').checked,preserveEyes:$('#preserve-eyes').checked,motionGuard:$('#motion-guard').checked,lighting:$('#lighting-match').checked,detailTransfer:Number($('#skin-detail').value)/100,reprojection:$('#reprojection-toggle').checked,seamMatching:$('#seam-match').checked,skinTone:$('#match-body-skin').checked,semanticFace:$('#semantic-face').checked,neuralRestoration:$('#neural-restoration').checked});}
for(const id of ['match-body-skin','atlas-toggle','regions-toggle','preserve-eyes','motion-guard','lighting-match','reprojection-toggle','seam-match','semantic-face','neural-restoration']) $('#'+id).addEventListener('change',updateRenderOptions);
$('#skin-detail').addEventListener('input',()=>{$('#skin-detail-value').textContent=$('#skin-detail').value+'%';updateRenderOptions();});
$('#clear-atlas').addEventListener('click',()=>{engine.setExperiments({clearAtlas:true});$('#experiment-stats').textContent='已發出清空指令。';});
let modelPromise;
let stream;
let running = false;
let cameraBusy = false;
let cameraRequestController=null;
let cameraEpoch = 0;
let importing = false;
let swapRequested=false;
let facing = 'environment';
let mirror = false;
let compare = false;
let vrActive = false;
let animationId;
let wakeLock;
let toastTimeout;
let countdownId;
let previousFrameTime = 0;
let lastVideoAdvanceAt = 0;
let frameCount = 0;
let measuredFps = 0;
let previousDecodedFrames = 0;
let previousMetricsAt = 0;
let nextMetrics = 0;
let lastModelError = 0;

function setStatus(message, tracking = false) {
  if (ui.status.textContent !== message) ui.status.textContent = message;
  ui.status.classList.toggle('tracking', tracking);
}

function toast(message) {
  clearTimeout(toastTimeout);
  const element = $('#toast');
  element.textContent = message;
  element.hidden = false;
  toastTimeout = setTimeout(() => { element.hidden = true; }, 6500);
}

function loadModel() {
  if (!modelPromise) {
    modelPromise = engine.initialize().catch(error => {
      modelPromise = null;
      recordFailure('model-initialize',error);
      $('#retry-ai').hidden=false; $('#retry-help').hidden=false;
      throw error;
    });
  }
  return modelPromise;
}

$('#retry-ai').addEventListener('click',async()=>{
  $('#retry-ai').disabled=true;
  try { await loadModel(); $('#retry-ai').hidden=true; $('#retry-help').textContent='AI已準備好，請重新揀相片。'; }
  catch(error) {ui.sourceStatus.textContent=error.message;toast(error.message);}
  finally {$('#retry-ai').disabled=false; $('#model-progress').hidden=true;}
});

function updateButtons() {
  ui.start.disabled = cameraBusy;
  ui.cancelCamera.hidden=!cameraBusy;
  ui.flip.disabled = !running || cameraBusy;
  ui.vrEnter.disabled = !running || !engine.hasSource || importing;
  ui.compare.disabled = !running || !engine.hasSource;
  ui.sourceFile.disabled = importing;
  ui.removePhoto.disabled = importing;
  ui.photoPicker.classList.toggle('busy', importing);
  ui.start.classList.toggle('camera-on', running);
  ui.start.querySelector('span').textContent = cameraBusy ? '正在開啟鏡頭…' : running ? '關閉鏡頭' : facing === 'user' ? '開啟前置鏡頭' : '開啟後置鏡頭';
}

async function importPhoto(files) {
  const selected = [...(files || [])];
  if (!selected.length || importing) return;
  if (selected.length > 5) return toast('請揀最多 5 張同一個人嘅相片。');
  if (selected.some(file => file.size > 24 * 1024 * 1024)) return toast('相片太大，請先裁切或揀 24MB 以下嘅相片。');
  swapRequested=true;
  importing = true;
  clearHeldPresentation();
  updateButtons();
  const priorText = ui.sourceStatus.textContent;
  ui.sourceStatus.textContent = '正在啟動本機 AI；首次下載模型需時較長…';
  const sourceImages = [];
  try {
    // Decode and shrink one photo at a time; never hold five full camera originals in memory.
    for (const file of selected) {
      const objectUrl = URL.createObjectURL(file);
      const image = new Image();
      try {
        image.src = objectUrl;
        await image.decode();
        const scale = Math.min(1,1280/Math.max(image.naturalWidth,image.naturalHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.naturalWidth*scale); canvas.height = Math.round(image.naturalHeight*scale);
        canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
        sourceImages.push(canvas);
      } finally { URL.revokeObjectURL(objectUrl); image.src = ''; }
    }
    await loadModel();
    const result = await engine.setSource(sourceImages);
    // The thumbnail is derived locally; selected file data never leaves this browser.
    ui.sourcePreview.src = result.previewCanvas.toDataURL('image/jpeg', 0.8);
    ui.sourcePreview.hidden = false;
    ui.photoIcon.hidden = true;
    ui.photoTitle.textContent = '新面孔已準備好';
    ui.photoSubtitle.textContent = `${result.multiViewCount || 1} 張來源相 · 按此更換`;
    ui.sourceStatus.textContent = result.warnings?.length ? result.warnings[0] : 'AI 身份已準備好，開啟鏡頭就可以試。';
    $('#model-progress').hidden=true;
    ui.removePhoto.hidden = false;
    if (!running) {
      ui.idleTitle.textContent = '就差開啟鏡頭';
      ui.idleSubtitle.textContent = '對住眼前一個真人，即時試新面孔';
      setStatus('AI 身份已準備好');
    }
    if ($('#auto-camera').checked && !running && !cameraBusy && !document.hidden) await startCamera();
  } catch (error) {
    recordFailure('source-photo',error);
    $('#retry-ai').hidden=false; $('#retry-help').hidden=false;
    const message = error.name === 'EncodingError' ? '暫時讀唔到呢張相，請試 JPEG 或 PNG 相片。' : error.message || '讀取相片失敗，請再試。';
    toast(message);
    ui.sourceStatus.textContent = engine.hasSource ? priorText : message;
    if (!engine.hasSource) setStatus('請重新選擇清晰單人相片');
  } finally {
    for (const canvas of sourceImages) canvas.width = canvas.height = 1;
    $('#model-progress').hidden = true;
    importing = false;
    ui.sourceFile.value = '';
    updateButtons();
  }
}

ui.sourceFile.addEventListener('change', () => importPhoto(ui.sourceFile.files));
ui.sourceFile.addEventListener('focus', () => ui.photoPicker.classList.add('focused'));
ui.sourceFile.addEventListener('blur', () => ui.photoPicker.classList.remove('focused'));
ui.removePhoto.addEventListener('click', () => {
  if(running&&$('#strict-presentation').checked)stopCamera();
  swapRequested=false;
  engine.clearSource();
  clearHeldPresentation();
  $('#experiment-stats').textContent='來源已移除；預製庫清空指令已送出。';
  ui.sourcePreview.removeAttribute('src');
  ui.sourcePreview.hidden = true;
  ui.photoIcon.hidden = false;
  ui.photoTitle.textContent = '從相簿揀一張相';
  ui.photoSubtitle.textContent = '同一人正面＋左右側面，最多 5 張';
  ui.sourceStatus.textContent = '揀相後自動開鏡頭；保留現場髮型同衣服。';
  ui.removePhoto.hidden = true;
  ui.idleTitle.textContent = '新面孔，準備登場';
  ui.idleSubtitle.textContent = '先揀相片，再開啟鏡頭';
  compare = false;
  ui.compare.textContent = '睇原畫面';
  ui.compare.setAttribute('aria-pressed', 'false');
  setStatus(running ? '鏡頭已開，揀相片開始換面' : '相片同畫面只喺你嘅裝置內處理');
  updateButtons();
});

$('#strength').addEventListener('input', event => {
  const value = Number(event.target.value);
  engine.setStrength(value / 100);
  $('#strength-output').textContent = `${value}%`;
});

function cameraErrorMessage(error) {
  if(error.name==='CameraPermissionTimeout'||error.name==='CameraVideoTimeout')return error.message;
  if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') return '鏡頭未獲允許。請喺 Safari 網站設定允許相機，再試一次。';
  if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') return '搵唔到可用鏡頭，請喺 iPhone Safari 開啟。';
  if (error.name === 'NotReadableError' || error.name === 'TrackStartError') return '鏡頭可能正被其他 App 使用，請關閉後再試。';
  return '暫時開唔到鏡頭，請用 Safari 重新開啟呢個網址。';
}

async function startCamera() {
  if (cameraBusy) return;
  if (!window.isSecureContext) return toast('鏡頭需要 HTTPS 網址。請用正式測試連結開啟。');
  if (!navigator.mediaDevices?.getUserMedia) return toast('呢個瀏覽器未提供鏡頭功能，請用 iPhone Safari 開啟。');
  cameraBusy = true;
  cameraRequestController?.abort();cameraRequestController=new AbortController();const requestController=cameraRequestController;
  clearHeldPresentation();
  const attempt = ++cameraEpoch;
  const cancelled = () => attempt !== cameraEpoch || document.hidden;
  updateButtons();
  setStatus('請按瀏覽器嘅「允許相機」；如無提示，可以取消再試。');
  ui.idle.hidden=false;ui.idleTitle.textContent='等待允許相機';ui.idleSubtitle.textContent='請留意瀏覽器相機提示；毋須重新揀相。';
  let openedStream;
  try {
    openedStream = await requestCamera(c=>navigator.mediaDevices.getUserMedia(c),{ audio: false, video: {
      facingMode: { ideal: facing }, width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30, max: 30 },
    } },{signal:requestController.signal});
    if (cancelled()) { openedStream.getTracks().forEach(track => track.stop()); return; }
    stream = openedStream;
    ui.video.playsInline = true;
    ui.video.muted = true;
    ui.video.srcObject = stream;
    await waitForCameraVideo(ui.video,{signal:requestController.signal});
    if (cancelled()) { openedStream.getTracks().forEach(track => track.stop()); return; }
    const track = stream.getVideoTracks()[0];
    const actualFacing = track.getSettings().facingMode;
    mirror = actualFacing ? actualFacing === 'user' : facing === 'user';
    ui.cameraLabel.textContent = actualFacing === 'environment' ? '後置鏡頭' : actualFacing === 'user' ? '前置鏡頭 · 自拍預覽' : '鏡頭已開啟';
    track.addEventListener('ended', () => { if (running) { stopCamera(); toast('鏡頭已停止，按開啟鏡頭重新開始。'); } });
    track.addEventListener('mute', () => { if (running) { stopCamera(); toast('鏡頭已暫停，按開啟鏡頭繼續。'); } });
    running = true;
    ui.idle.hidden = true;
    engine.clear();
    setStatus(engine.hasSource ? '對住一個人，等候人臉出現…' : '鏡頭已開，揀相片開始換面');
    previousFrameTime = 0;
    lastVideoAdvanceAt = performance.now();
    frameCount = 0;
    nextMetrics = 0;
    previousDecodedFrames = ui.video.getVideoPlaybackQuality?.().totalVideoFrames || 0;
    previousMetricsAt = 0;
    animationId = requestAnimationFrame(drawFrame);
    requestWakeLock();
  } catch (error) {
    recordFailure('camera',error);
    openedStream?.getTracks().forEach(track => track.stop());
    if (cancelled()) return;
    ui.video.srcObject = null;
    stream = null;
    running = false;
    const message=cameraErrorMessage(error);setStatus(message);ui.idle.hidden=false;ui.idleTitle.textContent='鏡頭未能開啟';ui.idleSubtitle.textContent=message;
    toast(message);
  } finally {
    if (attempt === cameraEpoch) { cameraBusy = false; updateButtons(); }
  }
}

function stopCamera() {
  cameraEpoch++;
  cameraRequestController?.abort();cameraRequestController=null;ui.waiting.hidden=true;
  cameraBusy = false;
  running = false;
  cancelAnimationFrame(animationId);
  clearHeldPresentation();
  stream?.getTracks().forEach(track => track.stop());
  stream = null;
  ui.video.pause();
  ui.video.srcObject = null;
  engine.clear();
  previewContext.fillStyle = '#0b1114';
  previewContext.fillRect(0, 0, ui.preview.width, ui.preview.height);
  ui.idle.hidden = false;
  ui.idleTitle.textContent=engine.hasSource?'面孔已準備好':'先揀來源相片';
  ui.idleSubtitle.textContent=engine.hasSource?'按開啟鏡頭繼續，毋須重新揀相。':'揀一張清晰正面相後會自動開始。';
  ui.cameraLabel.textContent = '鏡頭已關閉';
  ui.performance.textContent = '單人模式';
  setStatus('鏡頭已關閉');
  releaseWakeLock();
  if (vrActive) exitCardboard();
  updateButtons();
}

ui.cancelCamera.addEventListener('click',()=>stopCamera());
ui.start.addEventListener('click', () => running ? stopCamera() : startCamera());
ui.flip.addEventListener('click', async () => {
  if (cameraBusy) return;
  facing = mirror ? 'environment' : 'user';
  stopCamera();
  await startCamera();
});
ui.compare.setAttribute('aria-pressed', 'false');
ui.compare.addEventListener('click', () => {
  compare = !compare;
  ui.compare.textContent = compare ? '返回換面' : '睇原畫面';
  ui.compare.setAttribute('aria-pressed', String(compare));
});

function drawFrame(timestamp) {
  if (!running) return;
  animationId = requestAnimationFrame(drawFrame);
  if (ui.video.currentTime !== previousFrameTime) lastVideoAdvanceAt = timestamp;
  if (!importing && timestamp - lastVideoAdvanceAt > 2000) { stopCamera(); toast('鏡頭畫面已中斷，按開啟鏡頭重新開始。'); return; }
  if (ui.video.readyState < 2 || !ui.video.videoWidth) return;
  // Composite once; both eyes consume this exact same frame.
  const width = ui.video.videoWidth;
  const height = ui.video.videoHeight;
  if (ui.preview.width !== width || ui.preview.height !== height) { ui.preview.width = width; ui.preview.height = height; engine.clear(); }
  let result;
  if (engine.hasSource && !importing && !compare && engine.strength > 0) {
    try { result = engine.processVideo(ui.video, timestamp); }
    catch (error) {
      engine.clear();
      if (timestamp - lastModelError > 8000) { lastModelError = timestamp; toast('人臉追蹤暫時中斷；請停止鏡頭再試。'); }
    }
  }
  const wantsAI=(engine.hasSource||swapRequested)&&!compare&&engine.strength>0;
  const matchingFrame=!!result?.frame&&Math.abs(result.frame.width/result.frame.height-width/height)<.02;
  const mode=presentationMode({strict:$('#strict-presentation').checked,wantsAI,hasFrame:matchingFrame,safeToPresent:result?.presentation?.safeToPresent===true,hasHeld:hasHeldComposite,error:!!result?.error});
  ui.preview.dataset.presentation=mode;
  ui.preview.dataset.neuralUpdates=String(result?.neuralUpdates||0);
  ui.waiting.hidden=mode!=='waiting-ai';
  if(mode==='waiting-ai')ui.waitingText.textContent=importing?'正在準備來源面孔…':result?.error?'AI暫時未能生成，請重試準備AI。':result?.presentation?.tracked===false?'未追到面：請面對鏡頭並靠近少少，唔使手腳入鏡。':engine.experimentStats?.skinToneReady===false?'已追到面，正在準備可靠皮膚分割…':'正在生成第一個換面畫面，暫不顯示原樣。';
  ui.preview.dataset.reprojecting=String(!!result?.presentation?.bridging);
  ui.vrStatus.textContent=mode==='held-ai'?'畫面定格 · 背景追蹤中':mode==='waiting-ai'?'等待 AI 換面':result?.presentation?.bridging?'舊換面接返中':'雙屏預覽 · 無立體深度';
  ui.preview.dataset.presentationDetail=JSON.stringify(result?.presentation??null);
  if(mode==='held-ai'){
    if(!holdStartedAt)holdStartedAt=timestamp;
    previewContext.drawImage(heldComposite,0,0,width,height);
  }else if(mode==='waiting-ai'){
    if(!holdStartedAt)holdStartedAt=timestamp;
    previewContext.fillStyle='#0b1114';previewContext.fillRect(0,0,width,height);
  }else{
    holdStartedAt=0;
    previewContext.save();
    if(mirror){previewContext.translate(width,0);previewContext.scale(-1,1);}
    if(mode==='live-ai')previewContext.drawImage(result.frame,0,0,width,height);
    else{
      previewContext.drawImage(ui.video,0,0,width,height);
      if(matchingFrame&&!compare&&engine.strength>0)previewContext.drawImage(result.frame,0,0,width,height);
    }
    previewContext.restore();
    if(wantsAI&&matchingFrame&&result?.presentation?.safeToPresent&&!result?.presentation?.bridging&&lastHeldInput!==result.frame){
      if(heldComposite.width!==width||heldComposite.height!==height){heldComposite.width=width;heldComposite.height=height;}
      heldContext.drawImage(ui.preview,0,0);hasHeldComposite=true;lastHeldInput=result.frame;
    }
  }
  if (!importing) {
    if(mode==='held-ai')setStatus(timestamp-holdStartedAt>1500?'換面仍未恢復 · 畫面已定格，請移開遮擋或轉回正面':'恢復追蹤中 · 保留最後成功換面（畫面定格）');
    else if(mode==='waiting-ai')setStatus('等候第一個完整換面畫面 · 暫不顯示原鏡頭');
    else if (!engine.hasSource) setStatus('鏡頭已開，揀相片開始換面');
    else if (compare) setStatus('原畫面 · 再按一次返回換面');
    else if (engine.strength === 0) setStatus('原畫面 · 換面強度為 0%');
    else if (result?.error) setStatus('AI 運算暫停，請關閉鏡頭後再試。');
    else if(result?.presentation?.bridging)setStatus('快速接返中 · 舊換面跟隨新位置',true);
    else if (result?.status === 'swapped') setStatus('AI 換面運行中', true);
    else setStatus(result?.message || '對住一個人，等候 AI 換面結果…');
  }
  if (ui.video.currentTime !== previousFrameTime) { frameCount++; previousFrameTime = ui.video.currentTime; }
  if (timestamp > nextMetrics) {
    const decoded = ui.video.getVideoPlaybackQuality?.().totalVideoFrames;
    measuredFps = previousMetricsAt && Number.isFinite(decoded) ? Math.max(0, Math.round((decoded-previousDecodedFrames)*1000/(timestamp-previousMetricsAt))) : 0;
    previousDecodedFrames = decoded || 0;
    previousMetricsAt = timestamp;
    frameCount = 0;
    nextMetrics = timestamp + 1000;
    ui.performance.textContent = measuredFps ? `${measuredFps} fps 預覽${result?.inferenceMs ? ` · AI ${Math.round(result.inferenceMs)} ms/次 · 處理p95 ${Math.round(result.performance?.p95Ms || result.performance?.latencyP95Ms || result.latencyMs || 0)}ms` : ''}` : '鏡頭預覽運行中';
  }
  if(mode==='held-ai'||mode==='waiting-ai')ui.performance.textContent=mode==='held-ai'?'畫面定格 · 背景追蹤中':'AI準備中';
  if (vrActive) drawCardboard();
}

function drawCardboard() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(ui.vr.clientWidth * pixelRatio);
  const height = Math.round(ui.vr.clientHeight * pixelRatio);
  if (ui.vrCanvas.width !== width || ui.vrCanvas.height !== height) { ui.vrCanvas.width = width; ui.vrCanvas.height = height; }
  vrContext.fillStyle = '#000';
  vrContext.fillRect(0, 0, width, height);
  const zoom = Number($('#vr-zoom').value) / 100;
  const spacing = Number($('#vr-spacing').value);
  for (const [index, viewport] of eyeViewports(width, height, spacing).entries()) {
    vrContext.save();
    vrContext.beginPath();
    vrContext.rect(index * width / 2, 0, width / 2, height);
    vrContext.clip();
    const rect = containRect(ui.preview.width, ui.preview.height, viewport.x, viewport.y, viewport.width, viewport.height, zoom);
    vrContext.drawImage(ui.preview, rect.x, rect.y, rect.width, rect.height);
    if(['held-ai','waiting-ai'].includes(ui.preview.dataset.presentation)){
      const label=ui.preview.dataset.presentation==='held-ai'?'畫面定格 · 追蹤中':'等待 AI 換面';
      vrContext.font=`${Math.max(14,Math.round(height*.025))}px sans-serif`;
      vrContext.textAlign='center';vrContext.textBaseline='bottom';
      vrContext.fillStyle='#10191ce8';
      const boxWidth=Math.min(width*.4,vrContext.measureText(label).width+24),cx=(index+.5)*width/2;
      vrContext.fillRect(cx-boxWidth/2,height*.88,boxWidth,height*.06);
      vrContext.fillStyle='#f4f8f4';vrContext.fillText(label,cx,height*.93,boxWidth-12);
    }
    vrContext.restore();
  }
}

async function enterCardboard() {
  if (!running || !engine.hasSource) return toast('先揀相片同開啟鏡頭。');
  vrActive = true;
  ui.vr.hidden = false;
  document.body.classList.add('vr-active');
  showVrControls(true);
  drawCardboard();
  try { if (ui.vr.requestFullscreen && !document.fullscreenElement) await ui.vr.requestFullscreen(); } catch { /* Safari supports the CSS viewport fallback. */ }
  try { await screen.orientation?.lock?.('landscape'); } catch { /* Manually rotating remains supported. */ }
  requestWakeLock();
}

function exitCardboard() {
  vrActive = false;
  ui.vr.hidden = true;
  document.body.classList.remove('vr-active');
  clearInterval(countdownId);
  ui.countdown.hidden = true;
  if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  try { screen.orientation?.unlock?.(); } catch { /* No orientation lock to release. */ }
}

function showVrControls(show) {
  ui.vr.classList.toggle('controls-hidden', !show);
  ui.vrControls.hidden = !show;
  ui.vrToggle.setAttribute('aria-expanded', String(show));
}

ui.vrEnter.addEventListener('click', enterCardboard);
$('#exit-cardboard').addEventListener('click', exitCardboard);
ui.vrToggle.addEventListener('click', () => showVrControls(ui.vr.classList.contains('controls-hidden')));
ui.vrCanvas.addEventListener('click', () => showVrControls(true));
$('#countdown-button').addEventListener('click', () => {
  clearInterval(countdownId);
  let seconds = 5;
  ui.countdown.textContent = seconds;
  ui.countdown.hidden = false;
  countdownId = setInterval(() => {
    seconds--;
    if (seconds > 0) ui.countdown.textContent = seconds;
    else { clearInterval(countdownId); ui.countdown.hidden = true; showVrControls(false); }
  }, 1000);
});
document.addEventListener('fullscreenchange', () => {
  if (vrActive && !document.fullscreenElement) showVrControls(true);
});
window.addEventListener('keydown', event => { if (event.key === 'Escape' && vrActive) exitCardboard(); });

async function requestWakeLock() {
  if (!running || document.hidden || !navigator.wakeLock || wakeLock) return;
  try {
    const epoch = cameraEpoch;
    const sentinel = await navigator.wakeLock.request('screen');
    if (!running || document.hidden || epoch !== cameraEpoch) { await sentinel.release(); return; }
    wakeLock = sentinel;
    sentinel.addEventListener('release', () => { if (wakeLock === sentinel) wakeLock = null; });
  } catch { /* Power saving and older Safari can decline this enhancement. */ }
}
function releaseWakeLock() { wakeLock?.release().catch(() => {}); wakeLock = null; }
document.addEventListener('visibilitychange', () => {
  if (document.hidden && (running || cameraBusy)) {
    stopCamera();
    ui.idleTitle.textContent = '鏡頭已暫停';
    ui.idleSubtitle.textContent = '返回後按開啟鏡頭繼續';
  }
});
window.addEventListener('pagehide', () => { stopCamera(); });

const installDialog = $('#install-dialog');
$('#install-help').addEventListener('click', () => installDialog.showModal());
for (const button of document.querySelectorAll('.close-dialog,.close-install')) button.addEventListener('click', () => installDialog.close());
installDialog.addEventListener('click', event => { if (event.target === installDialog && event.offsetX < 0) installDialog.close(); });
if (navigator.standalone || window.matchMedia('(display-mode: standalone)').matches) $('#install-help').hidden = true;

if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
updateButtons();
