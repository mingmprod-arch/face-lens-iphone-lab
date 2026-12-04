// Local-only, user-triggered diagnostics. No frames, identity data or network submission.
let lastFailure = null;
export function recordFailure(stage, error) {
  lastFailure = {stage, name: String(error?.name || 'Error'), message: String(error?.message || error).slice(0,1200)};
}
export function installDiagnostics() {
  const button=document.querySelector('#diagnose');
  const output=document.querySelector('#diagnostic-output');
  button.addEventListener('click',async()=>{
    button.disabled=true; output.hidden=false; output.value='正在檢查瀏覽器能力…';
    const report={version:'0.10.0',host:location.hostname,secure:isSecureContext,standalone:matchMedia('(display-mode: standalone)').matches,userAgent:navigator.userAgent,cameraAPI:!!navigator.mediaDevices?.getUserMedia,webgpuAPI:!!navigator.gpu,offscreenCanvas:typeof OffscreenCanvas!=='undefined',videoFrame:typeof VideoFrame!=='undefined',lastFailure,presentation:document.querySelector('#preview')?.dataset.presentation,presentationDetail:document.querySelector('#preview')?.dataset.presentationDetail,status:document.querySelector('#tracking-status')?.textContent,qualityStatus:document.querySelector('#quality-status')?.textContent,sourceStatus:document.querySelector('#source-status')?.textContent,download:document.querySelector('#model-progress-label')?.textContent};
    try {const adapter=await Promise.race([navigator.gpu?.requestAdapter(),new Promise((_,reject)=>setTimeout(()=>reject(new Error('GPU檢查逾時')),5000))]);report.adapter=!!adapter;report.shaderF16=!!adapter?.features.has('shader-f16');}catch(e){report.gpuError=String(e.message);}
    output.value=JSON.stringify(report,null,2);button.disabled=false;
  });
  document.querySelector('#copy-diagnostics').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(output.value);document.querySelector('#diagnostic-copy-status').textContent='已複製，可貼返畀我分析。';}catch{output.focus();output.select();document.querySelector('#diagnostic-copy-status').textContent='請長按文字並選擇複製。';}});
}
