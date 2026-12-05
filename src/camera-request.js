/** Bounds pending permission without allowing a late grant to restart a cancelled camera. */
export function requestCamera(getUserMedia,constraints,{signal,timeoutMs=30000}={}){
 return new Promise((resolve,reject)=>{let settled=false,expired=false,timer;const cleanup=()=>{clearTimeout(timer);signal?.removeEventListener('abort',abort);};const fail=error=>{if(settled)return;settled=true;expired=true;cleanup();reject(error);};const abort=()=>fail(new DOMException('相機請求已取消。','AbortError'));if(signal?.aborted){abort();return;}signal?.addEventListener('abort',abort,{once:true});timer=setTimeout(()=>{const e=new Error('仍未收到相機允許；請允許相機後再按開啟鏡頭，毋須重新揀相。');e.name='CameraPermissionTimeout';fail(e);},timeoutMs);
 Promise.resolve().then(()=>getUserMedia(constraints)).then(stream=>{if(expired||signal?.aborted){stream.getTracks().forEach(t=>t.stop());return;}if(settled)return;settled=true;cleanup();resolve(stream);},fail);
 });
}

/** A granted stream must actually start playing and expose nonzero camera dimensions. */
export function waitForCameraVideo(video,{signal,timeoutMs=10000}={}){
 return new Promise((resolve,reject)=>{let settled=false,playing=false,timer;const cleanup=()=>{clearTimeout(timer);signal?.removeEventListener('abort',abort);video.removeEventListener('loadedmetadata',metadata);};const finish=(error)=>{if(settled)return;settled=true;cleanup();error?reject(error):resolve();};const abort=()=>finish(new DOMException('相機請求已取消。','AbortError'));const metadata=()=>{if(playing&&video.videoWidth>0&&video.videoHeight>0)finish();};if(signal?.aborted){abort();return;}signal?.addEventListener('abort',abort,{once:true});video.addEventListener('loadedmetadata',metadata);timer=setTimeout(()=>{const e=new Error('鏡頭已獲允許，但未收到畫面；請關閉其他相機App後再試。');e.name='CameraVideoTimeout';finish(e);},timeoutMs);Promise.resolve().then(()=>video.play()).then(()=>{playing=true;metadata();},finish);
 });
}
