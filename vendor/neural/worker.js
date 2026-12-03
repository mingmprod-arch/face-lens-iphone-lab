var Ir=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var E3=Object.create,To=Object.defineProperty,A3=Object.getOwnPropertyDescriptor,P3=Object.getOwnPropertyNames,k3=Object.getPrototypeOf,D3=Object.prototype.hasOwnProperty,eu=(e=>typeof Ir<"u"?Ir:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof Ir<"u"?Ir:t)[n]}):e)(function(e){if(typeof Ir<"u")return Ir.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),C=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(o){throw n=[o],o}},ne=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},rn=(e,t)=>{for(var n in t)To(e,n,{get:t[n],enumerable:!0})},fy=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let u of P3(t))!D3.call(e,u)&&u!==n&&To(e,u,{get:()=>t[u],enumerable:!(o=A3(t,u))||o.enumerable});return e},de=(e,t,n)=>(n=e!=null?E3(k3(e)):{},fy(t||!e||!e.__esModule?To(n,"default",{value:e,enumerable:!0}):n,e)),wn=e=>fy(To({},"__esModule",{value:!0}),e),Fn,rr,Xr,dc,my,gy=C(()=>{"use strict";Fn=new Map,rr=[],Xr=(e,t,n)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let o=Fn.get(e);if(o===void 0)Fn.set(e,{backend:t,priority:n});else{if(o.priority>n)return;if(o.priority===n&&o.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let u=rr.indexOf(e);u!==-1&&rr.splice(u,1);for(let l=0;l<rr.length;l++)if(Fn.get(rr[l]).priority<=n){rr.splice(l,0,e);return}rr.push(e)}return}throw new TypeError("not a valid backend")},dc=async e=>{let t=Fn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{return n||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(o){return n||(t.error=`${o}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},my=async e=>{let t=e.executionProviders||[],n=t.map(a=>typeof a=="string"?a:a.name),o=n.length===0?rr:n,u,l=[],d=new Set;for(let a of o){let r=await dc(a);typeof r=="string"?l.push({name:a,err:r}):(u||(u=r),u===r&&d.add(a))}if(!u)throw new Error(`no available backend found. ERR: ${l.map(a=>`[${a.name}] ${a.err}`).join(", ")}`);for(let{name:a,err:r}of l)n.includes(a)&&console.warn(`removing requested execution provider "${a}" from session options because it is not available: ${r}`);let p=t.filter(a=>d.has(typeof a=="string"?a:a.name));return[u,new Proxy(e,{get:(a,r)=>r==="executionProviders"?p:Reflect.get(a,r)})]}}),C3=C(()=>{"use strict";gy()}),by,N3=C(()=>{"use strict";by="1.30.0"}),$a,Ye,yy=C(()=>{"use strict";N3(),$a="warning",Ye={wasm:{},webgl:{},webgpu:{},versions:{common:by},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);$a=e}},get logLevel(){return $a}},Object.defineProperty(Ye,"logLevel",{enumerable:!0})}),pe,z3=C(()=>{"use strict";yy(),pe=Ye}),_y,wy,R3=C(()=>{"use strict";_y=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let o=n.getContext("2d");if(o!=null){let u,l;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],l=e.dims[3]):(u=e.dims[3],l=e.dims[2]);let d=t?.format!==void 0?t.format:"RGB",p=t?.norm,a,r;p===void 0||p.mean===void 0?a=[255,255,255,255]:typeof p.mean=="number"?a=[p.mean,p.mean,p.mean,p.mean]:(a=[p.mean[0],p.mean[1],p.mean[2],0],p.mean[3]!==void 0&&(a[3]=p.mean[3])),p===void 0||p.bias===void 0?r=[0,0,0,0]:typeof p.bias=="number"?r=[p.bias,p.bias,p.bias,p.bias]:(r=[p.bias[0],p.bias[1],p.bias[2],0],p.bias[3]!==void 0&&(r[3]=p.bias[3]));let i=l*u,s=0,c=i,h=i*2,m=-1;d==="RGBA"?(s=0,c=i,h=i*2,m=i*3):d==="RGB"?(s=0,c=i,h=i*2):d==="RBG"&&(s=0,h=i,c=i*2);for(let b=0;b<l;b++)for(let x=0;x<u;x++){let $=(e.data[s++]-r[0])*a[0],_=(e.data[c++]-r[1])*a[1],S=(e.data[h++]-r[2])*a[2],O=m===-1?255:(e.data[m++]-r[3])*a[3];o.fillStyle="rgba("+$+","+_+","+S+","+O+")",o.fillRect(x,b,1,1)}if("toDataURL"in n)return n.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},wy=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),o;if(n!=null){let u,l,d;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],l=e.dims[1],d=e.dims[3]):(u=e.dims[3],l=e.dims[2],d=e.dims[1]);let p=t!==void 0&&t.format!==void 0?t.format:"RGB",a=t?.norm,r,i;a===void 0||a.mean===void 0?r=[255,255,255,255]:typeof a.mean=="number"?r=[a.mean,a.mean,a.mean,a.mean]:(r=[a.mean[0],a.mean[1],a.mean[2],255],a.mean[3]!==void 0&&(r[3]=a.mean[3])),a===void 0||a.bias===void 0?i=[0,0,0,0]:typeof a.bias=="number"?i=[a.bias,a.bias,a.bias,a.bias]:(i=[a.bias[0],a.bias[1],a.bias[2],0],a.bias[3]!==void 0&&(i[3]=a.bias[3]));let s=l*u;if(t!==void 0&&(t.format!==void 0&&d===4&&t.format!=="RGBA"||d===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let c=4,h=0,m=1,b=2,x=3,$=0,_=s,S=s*2,O=-1;p==="RGBA"?($=0,_=s,S=s*2,O=s*3):p==="RGB"?($=0,_=s,S=s*2):p==="RBG"&&($=0,S=s,_=s*2),o=n.createImageData(u,l);for(let E=0;E<l*u;h+=c,m+=c,b+=c,x+=c,E++)o.data[h]=(e.data[$++]-i[0])*r[0],o.data[m]=(e.data[_++]-i[1])*r[1],o.data[b]=(e.data[S++]-i[2])*r[2],o.data[x]=O===-1?255:(e.data[O++]-i[3])*r[3]}else throw new Error("Can not access image data");return o}}),Vi,vy,xy,$y,Ty,Iy,B3=C(()=>{"use strict";al(),Vi=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:n,width:o}=t,u=t.norm??{mean:255,bias:0},l,d;typeof u.mean=="number"?l=[u.mean,u.mean,u.mean,u.mean]:l=[u.mean[0],u.mean[1],u.mean[2],u.mean[3]??255],typeof u.bias=="number"?d=[u.bias,u.bias,u.bias,u.bias]:d=[u.bias[0],u.bias[1],u.bias[2],u.bias[3]??0];let p=t.format!==void 0?t.format:"RGBA",a=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",r=n*o,i=a==="RGBA"?new Float32Array(r*4):new Float32Array(r*3),s=4,c=0,h=1,m=2,b=3,x=0,$=r,_=r*2,S=-1;p==="RGB"&&(s=3,c=0,h=1,m=2,b=-1),a==="RGBA"?S=r*3:a==="RBG"?(x=0,_=r,$=r*2):a==="BGR"&&(_=0,$=r,x=r*2);for(let O=0;O<r;O++,c+=s,m+=s,h+=s,b+=s)i[x++]=(e[c]+d[0])/l[0],i[$++]=(e[h]+d[1])/l[1],i[_++]=(e[m]+d[2])/l[2],S!==-1&&b!==-1&&(i[S++]=(e[b]+d[3])/l[3]);return a==="RGBA"?new dt("float32",i,[1,4,n,o]):new dt("float32",i,[1,3,n,o])},vy=async(e,t)=>{let n=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,o=typeof ImageData<"u"&&e instanceof ImageData,u=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,l=typeof e=="string",d,p=t??{},a=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},r=i=>typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||i instanceof OffscreenCanvas?i.getContext("2d"):null;if(n){let i=a();i.width=e.width,i.height=e.height;let s=r(i);if(s!=null){let c=e.height,h=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(c=t.resizedHeight,h=t.resizedWidth),t!==void 0){if(p=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");p.tensorFormat="RGBA",p.height=c,p.width=h}else p.tensorFormat="RGBA",p.height=c,p.width=h;s.drawImage(e,0,0),d=s.getImageData(0,0,h,c).data}else throw new Error("Can not access image data")}else if(o){let i,s;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(i=t.resizedHeight,s=t.resizedWidth):(i=e.height,s=e.width),t!==void 0&&(p=t),p.format="RGBA",p.height=i,p.width=s,t!==void 0){let c=a();c.width=s,c.height=i;let h=r(c);if(h!=null)h.putImageData(e,0,0),d=h.getImageData(0,0,s,i).data;else throw new Error("Can not access image data")}else d=e.data}else if(u){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let i=a();i.width=e.width,i.height=e.height;let s=r(i);if(s!=null){let c=e.height,h=e.width;return s.drawImage(e,0,0,h,c),d=s.getImageData(0,0,h,c).data,p.height=c,p.width=h,Vi(d,p)}else throw new Error("Can not access image data")}else{if(l)return new Promise((i,s)=>{let c=a(),h=r(c);if(!e||!h)return s();let m=new Image;m.crossOrigin="Anonymous",m.src=e,m.onload=()=>{c.width=m.width,c.height=m.height,h.drawImage(m,0,0,c.width,c.height);let b=h.getImageData(0,0,c.width,c.height);p.height=c.height,p.width=c.width,i(Vi(b.data,p))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(d!==void 0)return Vi(d,p);throw new Error("Input data provided is not supported - aborted tensor creation")},xy=(e,t)=>{let{width:n,height:o,download:u,dispose:l}=t,d=[1,o,n,4];return new dt({location:"texture",type:"float32",texture:e,dims:d,download:u,dispose:l})},$y=(e,t)=>{let{dataType:n,dims:o,download:u,dispose:l}=t;return new dt({location:"gpu-buffer",type:n??"float32",gpuBuffer:e,dims:o,download:u,dispose:l})},Ty=(e,t)=>{let{dataType:n,dims:o,download:u,dispose:l}=t;return new dt({location:"ml-tensor",type:n??"float32",mlTensor:e,dims:o,download:u,dispose:l})},Iy=(e,t,n)=>new dt({location:"cpu-pinned",type:e,data:t,dims:n??[t.length]})}),qr,ri,Ta,Sy,M3=C(()=>{"use strict";qr=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),ri=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Ta=!1,Sy=()=>{if(!Ta){Ta=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,n=globalThis.Float16Array,o=typeof n<"u"&&n.from;e&&(qr.set("int64",BigInt64Array),ri.set(BigInt64Array,"int64")),t&&(qr.set("uint64",BigUint64Array),ri.set(BigUint64Array,"uint64")),o?(qr.set("float16",n),ri.set(n,"float16")):qr.set("float16",Uint16Array)}}}),Oy,Ey,F3=C(()=>{"use strict";al(),Oy=e=>{let t=1;for(let n=0;n<e.length;n++){let o=e[n];if(typeof o!="number"||!Number.isSafeInteger(o))throw new TypeError(`dims[${n}] must be an integer, got: ${o}`);if(o<0)throw new RangeError(`dims[${n}] must be a non-negative integer, got: ${o}`);t*=o}return t},Ey=(e,t)=>{switch(e.location){case"cpu":return new dt(e.type,e.data,t);case"cpu-pinned":return new dt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new dt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new dt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new dt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),dt,al=C(()=>{"use strict";R3(),B3(),M3(),F3(),dt=class{constructor(e,t,n){Sy();let o,u;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,o=e.type,u=e.dims,e.location){case"cpu-pinned":{let d=qr.get(o);if(!d)throw new TypeError(`unsupported type "${o}" to create tensor from pinned buffer`);if(!(e.data instanceof d))throw new TypeError(`buffer should be of type ${d.name}`);this.cpuData=e.data;break}case"texture":{if(o!=="float32")throw new TypeError(`unsupported type "${o}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(o!=="float32"&&o!=="float16"&&o!=="int32"&&o!=="int64"&&o!=="uint32"&&o!=="uint8"&&o!=="bool"&&o!=="uint4"&&o!=="int4")throw new TypeError(`unsupported type "${o}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(o!=="float32"&&o!=="float16"&&o!=="int32"&&o!=="int64"&&o!=="uint32"&&o!=="uint64"&&o!=="int8"&&o!=="uint8"&&o!=="bool"&&o!=="uint4"&&o!=="int4")throw new TypeError(`unsupported type "${o}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let d,p;if(typeof e=="string")if(o=e,p=n,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");d=t}else{let a=qr.get(e);if(a===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&a===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${a.name} as data.`);e==="uint64"||e==="int64"?d=a.from(t,BigInt):d=a.from(t)}else if(t instanceof a)d=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")d=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&a!==Uint16Array)d=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${o} tensor's data must be type of ${a}`)}else if(p=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let a=typeof e[0];if(a==="string")o="string",d=e;else if(a==="boolean")o="bool",d=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${a}.`)}else if(e instanceof Uint8ClampedArray)o="uint8",d=Uint8Array.from(e);else{let a=ri.get(e.constructor);if(a===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);o=a,d=e}if(p===void 0)p=[d.length];else if(!Array.isArray(p))throw new TypeError("A tensor's dims must be a number array");u=p,this.cpuData=d,this.dataLocation="cpu"}let l=Oy(u);if(this.cpuData&&l!==this.cpuData.length&&!((o==="uint4"||o==="int4")&&Math.ceil(l/2)===this.cpuData.length))throw new Error(`Tensor's size(${l}) does not match data length(${this.cpuData.length}).`);this.type=o,this.dims=u,this.size=l}static async fromImage(e,t){return vy(e,t)}static fromTexture(e,t){return xy(e,t)}static fromGpuBuffer(e,t){return $y(e,t)}static fromMLTensor(e,t){return Ty(e,t)}static fromPinnedBuffer(e,t,n){return Iy(e,t,n)}toDataURL(e){return _y(this,e)}toImageData(e){return wy(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Ey(this,e)}}}),it,Ay=C(()=>{"use strict";al(),it=dt}),co,Ia,Ft,Pt,Zr,Yr,Py=C(()=>{"use strict";yy(),co=(e,t)=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||console.timeStamp(`${e}::ORT::${t}`)},Ia=(e,t)=>{let n=new Error().stack?.split(/\r\n|\r|\n/g)||[],o=!1;for(let u=0;u<n.length;u++){if(o&&!n[u].includes("TRACE_FUNC")){let l=`FUNC_${e}::${n[u].trim().split(" ")[1]}`;t&&(l+=`::${t}`),co("CPU",l);return}n[u].includes("TRACE_FUNC")&&(o=!0)}},Ft=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||Ia("BEGIN",e)},Pt=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||Ia("END",e)},Zr=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||console.time(`ORT::${e}`)},Yr=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||console.timeEnd(`ORT::${e}`)}}),ky,j3=C(()=>{"use strict";gy(),Ay(),Py(),ky=class Dy{constructor(t){this.handler=t}async run(t,n,o){Ft(),Zr("InferenceSession.run");let u={},l={};if(typeof t!="object"||t===null||t instanceof it||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let d=!0;if(typeof n=="object"){if(n===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(n instanceof it)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(n)){if(n.length===0)throw new TypeError("'fetches' cannot be an empty array.");d=!1;for(let r of n){if(typeof r!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(r)===-1)throw new RangeError(`'fetches' contains invalid output name: ${r}.`);u[r]=null}if(typeof o=="object"&&o!==null)l=o;else if(typeof o<"u")throw new TypeError("'options' must be an object.")}else{let r=!1,i=Object.getOwnPropertyNames(n);for(let s of this.outputNames)if(i.indexOf(s)!==-1){let c=n[s];(c===null||c instanceof it)&&(r=!0,d=!1,u[s]=c)}if(r){if(typeof o=="object"&&o!==null)l=o;else if(typeof o<"u")throw new TypeError("'options' must be an object.")}else l=n}}else if(typeof n<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let r of this.inputNames)if(typeof t[r]>"u")throw new Error(`input '${r}' is missing in 'feeds'.`);if(d)for(let r of this.outputNames)u[r]=null;let p=await this.handler.run(t,u,l),a={};for(let r in p)if(Object.hasOwnProperty.call(p,r)){let i=p[r];i instanceof it?a[r]=i:a[r]=new it(i.type,i.data,i.dims)}return Yr("InferenceSession.run"),Pt(),a}async release(){return this.handler.dispose()}static async create(t,n,o,u){Ft(),Zr("InferenceSession.create");let l,d={};if(typeof t=="string"){if(l=t,typeof n=="object"&&n!==null)d=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(l=t,typeof n=="object"&&n!==null)d=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let i=t,s=0,c=t.byteLength;if(typeof n=="object"&&n!==null)d=n;else if(typeof n=="number"){if(s=n,!Number.isSafeInteger(s))throw new RangeError("'byteOffset' must be an integer.");if(s<0||s>=i.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${i.byteLength}).`);if(c=t.byteLength-s,typeof o=="number"){if(c=o,!Number.isSafeInteger(c))throw new RangeError("'byteLength' must be an integer.");if(c<=0||s+c>i.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${i.byteLength-s}].`);if(typeof u=="object"&&u!==null)d=u;else if(typeof u<"u")throw new TypeError("'options' must be an object.")}else if(typeof o<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof n<"u")throw new TypeError("'options' must be an object.");l=new Uint8Array(i,s,c)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[p,a]=await my(d),r=await p.createInferenceSessionHandler(l,a);return Yr("InferenceSession.create"),Pt(),new Dy(r)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Tn,L3=C(()=>{"use strict";j3(),Tn=ky}),U3=C(()=>{"use strict"}),V3=C(()=>{"use strict"}),q3=C(()=>{"use strict"}),G3=C(()=>{"use strict"}),W3={};rn(W3,{InferenceSession:()=>Tn,TRACE:()=>co,TRACE_EVENT_BEGIN:()=>Zr,TRACE_EVENT_END:()=>Yr,TRACE_FUNC_BEGIN:()=>Ft,TRACE_FUNC_END:()=>Pt,Tensor:()=>it,env:()=>pe,registerBackend:()=>Xr});var tt=C(()=>{"use strict";C3(),z3(),L3(),Ay(),U3(),V3(),Py(),q3(),G3()});function Gr(e,t,n,o){if(t===void 0)return H3(e);if(n===void 0)qi(e,t,1);else if(typeof n=="number"&&o===void 0)qi(e,t,n);else if(typeof n=="string"&&o===void 0)qi(e,n,1,t);else if(typeof n=="string"&&typeof o=="number")qi(e,n,o,t);else throw new TypeError("input is valid")}function H3(e){return{verbose:Gr.verbose.bind(null,e),info:Gr.info.bind(null,e),warning:Gr.warning.bind(null,e),error:Gr.error.bind(null,e),fatal:Gr.fatal.bind(null,e)}}function qi(e,t,n,o){let u=yn[o||""]||yn[""];tu[e]<tu[u.minimalSeverity]||(u.logDateTime&&(t=`${new Date().toISOString()}|${t}`),u.logSourceLocation,Cy[u.provider].log(e,t,o))}var pc,cc,tu,Cy,Sa,yn,We,Oa,Ea,Ny,jn,kt=C(()=>{"use strict";pc=class{log(e,t,n){}},cc=class{log(e,t,n){console.log(`${this.color(e)} ${n?"\x1B[35m"+n+"\x1B[0m ":""}${t}`)}color(e){switch(e){case"verbose":return"\x1B[34;40mv\x1B[0m";case"info":return"\x1B[32mi\x1B[0m";case"warning":return"\x1B[30;43mw\x1B[0m";case"error":return"\x1B[31;40me\x1B[0m";case"fatal":return"\x1B[101mf\x1B[0m";default:throw new Error(`unsupported severity: ${e}`)}}},tu={verbose:1e3,info:2e3,warning:4e3,error:5e3,fatal:6e3},Cy={none:new pc,console:new cc},Sa={provider:"console",minimalSeverity:"warning",logDateTime:!0,logSourceLocation:!1},yn={"":Sa},(e=>{function t(r,i){e("verbose",r,i)}e.verbose=t;function n(r,i){e("info",r,i)}e.info=n;function o(r,i){e("warning",r,i)}e.warning=o;function u(r,i){e("error",r,i)}e.error=u;function l(r,i){e("fatal",r,i)}e.fatal=l;function d(r){yn={},p("",r||{})}e.reset=d;function p(r,i){if(r==="*")d(i);else{let s=yn[r]||Sa;yn[r]={provider:i.provider||s.provider,minimalSeverity:i.minimalSeverity||s.minimalSeverity,logDateTime:i.logDateTime===void 0?s.logDateTime:i.logDateTime,logSourceLocation:i.logSourceLocation===void 0?s.logSourceLocation:i.logSourceLocation}}}e.set=p;function a(r){let i={};r.logLevel&&(i.minimalSeverity=r.logLevel),p("",i)}e.setWithEnv=a})(Gr||={}),We=Gr,Oa=class{constructor(e,t,n,o,u,l){this.category=e,this.name=t,this.startTime=n,this.endCallback=o,this.timer=u,this.ctx=l}async end(){return this.endCallback(this)}async checkTimer(){if(this.ctx===void 0||this.timer===void 0)throw new Error("No webgl timer found");return this.ctx.endTimer(),this.ctx.waitForQueryAndGetTime(this.timer)}},Ea=class{constructor(e,t,n,o){this.category=e,this.name=t,this.startTime=n,this.endTime=o}},Ny=class{constructor(e,t,n){this._started=!1,this._flushPointer=0,this._started=!1,this._maxNumberEvents=e===void 0?1e4:e,this._flushBatchSize=t===void 0?10:t,this._flushIntervalInMilliseconds=n===void 0?5e3:n}static create(e){return e===void 0?new this:new this(e.maxNumberEvents,e.flushBatchSize,e.flushIntervalInMilliseconds)}start(){this._started=!0,this._timingEvents=[],this._flushTime=jn(),this._flushPointer=0}stop(){for(this._started=!1;this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer])}event(e,t,n,o){let u=this._started?this.begin(e,t,o):void 0,l=!1,d=n();if(d&&typeof d.then=="function")return l=!0,new Promise((p,a)=>{d.then(async r=>{u&&await u.end(),p(r)},async r=>{u&&await u.end(),a(r)})});if(!l&&u){let p=u.end();if(p&&typeof p.then=="function")return new Promise((a,r)=>{p.then(()=>{a(d)},i=>{r(i)})})}return d}begin(e,t,n){if(!this._started)throw new Error("profiler is not started yet");if(n===void 0){let o=jn();return this.flush(o),new Oa(e,t,o,u=>this.endSync(u))}else{let o=n.beginTimer();return new Oa(e,t,0,async u=>this.end(u),o,n)}}async end(e){let t=await e.checkTimer();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new Ea(e.category,e.name,e.startTime,t)),this.flush(t))}endSync(e){let t=jn();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new Ea(e.category,e.name,e.startTime,t)),this.flush(t))}logOneEvent(e){We.verbose(`Profiler.${e.category}`,`${(e.endTime-e.startTime).toFixed(2)}ms on event '${e.name}' at ${e.endTime.toFixed(2)}`)}flush(e){if(this._timingEvents.length-this._flushPointer>=this._flushBatchSize||e-this._flushTime>=this._flushIntervalInMilliseconds){for(let t=this._flushPointer;this._flushPointer<t+this._flushBatchSize&&this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer]);this._flushTime=jn()}}get started(){return this._started}},jn=typeof performance<"u"&&performance.now?()=>performance.now():Date.now});function K3(e,t,n){for(let o of n){let u=o[0],l=o[1],d=o[2],p=o[3],a=o[4];if(e.opType===u){for(let r of t)if((r.domain===l||r.domain==="ai.onnx"&&l==="")&&X3(r.version,d))return{opImpl:p,opInit:a}}}throw new TypeError(`cannot resolve operator '${e.opType}' with opsets: ${t.map(o=>`${o.domain||"ai.onnx"} v${o.version}`).join(", ")}`)}function X3(e,t){if(t.endsWith("+")){let n=Number.parseInt(t.substring(0,t.length-1),10);return!isNaN(n)&&n<=e}else if(t.split("-").length===2){let n=t.split("-"),o=Number.parseInt(n[0],10),u=Number.parseInt(n[1],10);return!isNaN(o)&&!isNaN(u)&&o<=e&&e<=u}else return Number.parseInt(t,10)===e}var Z3=C(()=>{"use strict"}),Y3=ne(e=>{"use strict";e.__esModule=!0;var t=(function(){function n(o){if(!o)throw new TypeError("Invalid argument; `value` has no value.");this.value=n.EMPTY,o&&n.isGuid(o)&&(this.value=o)}return n.isGuid=function(o){var u=o.toString();return o&&(o instanceof n||n.validator.test(u))},n.create=function(){return new n([n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-"))},n.createEmpty=function(){return new n("emptyguid")},n.parse=function(o){return new n(o)},n.raw=function(){return[n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-")},n.gen=function(o){for(var u="",l=0;l<o;l++)u+=((1+Math.random())*65536|0).toString(16).substring(1);return u},n.prototype.equals=function(o){return n.isGuid(o)&&this.value===o.toString()},n.prototype.isEmpty=function(){return this.value===n.EMPTY},n.prototype.toString=function(){return this.value},n.prototype.toJSON=function(){return{value:this.value}},n.validator=new RegExp("^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$","i"),n.EMPTY="00000000-0000-0000-0000-000000000000",n})();e.Guid=t});function Ce(e,t,n){this.low=e|0,this.high=t|0,this.unsigned=!!n}function et(e){return(e&&e.__isLong__)===!0}function hc(e){var t=Math.clz32(e&-e);return e?31-t:t}function Sr(e,t){var n,o,u;return t?(e>>>=0,(u=0<=e&&e<256)&&(o=nu[e],o)?o:(n=Oe(e,0,!0),u&&(nu[e]=n),n)):(e|=0,(u=-128<=e&&e<128)&&(o=ru[e],o)?o:(n=Oe(e,e<0?-1:0,!1),u&&(ru[e]=n),n))}function wt(e,t){if(isNaN(e))return t?Bt:_t;if(t){if(e<0)return Bt;if(e>=iu)return su}else{if(e<=-ou)return nt;if(e+1>=ou)return au}return e<0?wt(-e,t).neg():Oe(e%Wr|0,e/Wr|0,t)}function Oe(e,t,n){return new Ce(e,t,n)}function sl(e,t,n){if(e.length===0)throw Error("empty string");if(typeof t=="number"?(n=t,t=!1):t=!!t,e==="NaN"||e==="Infinity"||e==="+Infinity"||e==="-Infinity")return t?Bt:_t;if(n=n||10,n<2||36<n)throw RangeError("radix");var o;if((o=e.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return sl(e.substring(1),t,n).neg();for(var u=wt(di(n,8)),l=_t,d=0;d<e.length;d+=8){var p=Math.min(8,e.length-d),a=parseInt(e.substring(d,d+p),n);if(p<8){var r=wt(di(n,p));l=l.mul(r).add(wt(a))}else l=l.mul(u),l=l.add(wt(a))}return l.unsigned=t,l}function mt(e,t){return typeof e=="number"?wt(e,t):typeof e=="string"?sl(e,t):Oe(e.low,e.high,typeof t=="boolean"?t:e.unsigned)}var at,ru,nu,di,Aa,fc,Wr,iu,ou,Pa,_t,Bt,Or,ka,Gi,au,su,nt,U,Jr,zy=C(()=>{at=null;try{at=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}Ce.prototype.__isLong__,Object.defineProperty(Ce.prototype,"__isLong__",{value:!0}),Ce.isLong=et,ru={},nu={},Ce.fromInt=Sr,Ce.fromNumber=wt,Ce.fromBits=Oe,di=Math.pow,Ce.fromString=sl,Ce.fromValue=mt,Aa=65536,fc=1<<24,Wr=Aa*Aa,iu=Wr*Wr,ou=iu/2,Pa=Sr(fc),_t=Sr(0),Ce.ZERO=_t,Bt=Sr(0,!0),Ce.UZERO=Bt,Or=Sr(1),Ce.ONE=Or,ka=Sr(1,!0),Ce.UONE=ka,Gi=Sr(-1),Ce.NEG_ONE=Gi,au=Oe(-1,2147483647,!1),Ce.MAX_VALUE=au,su=Oe(-1,-1,!0),Ce.MAX_UNSIGNED_VALUE=su,nt=Oe(0,-2147483648,!1),Ce.MIN_VALUE=nt,U=Ce.prototype,U.toInt=function(){return this.unsigned?this.low>>>0:this.low},U.toNumber=function(){return this.unsigned?(this.high>>>0)*Wr+(this.low>>>0):this.high*Wr+(this.low>>>0)},U.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(nt)){var t=wt(e),n=this.div(t),o=n.mul(t).sub(this);return n.toString(e)+o.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var u=wt(di(e,6),this.unsigned),l=this,d="";;){var p=l.div(u),a=l.sub(p.mul(u)).toInt()>>>0,r=a.toString(e);if(l=p,l.isZero())return r+d;for(;r.length<6;)r="0"+r;d=""+r+d}},U.getHighBits=function(){return this.high},U.getHighBitsUnsigned=function(){return this.high>>>0},U.getLowBits=function(){return this.low},U.getLowBitsUnsigned=function(){return this.low>>>0},U.getNumBitsAbs=function(){if(this.isNegative())return this.eq(nt)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1},U.isSafeInteger=function(){var e=this.high>>21;return e?this.unsigned?!1:e===-1&&!(this.low===0&&this.high===-2097152):!0},U.isZero=function(){return this.high===0&&this.low===0},U.eqz=U.isZero,U.isNegative=function(){return!this.unsigned&&this.high<0},U.isPositive=function(){return this.unsigned||this.high>=0},U.isOdd=function(){return(this.low&1)===1},U.isEven=function(){return(this.low&1)===0},U.equals=function(e){return et(e)||(e=mt(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low},U.eq=U.equals,U.notEquals=function(e){return!this.eq(e)},U.neq=U.notEquals,U.ne=U.notEquals,U.lessThan=function(e){return this.comp(e)<0},U.lt=U.lessThan,U.lessThanOrEqual=function(e){return this.comp(e)<=0},U.lte=U.lessThanOrEqual,U.le=U.lessThanOrEqual,U.greaterThan=function(e){return this.comp(e)>0},U.gt=U.greaterThan,U.greaterThanOrEqual=function(e){return this.comp(e)>=0},U.gte=U.greaterThanOrEqual,U.ge=U.greaterThanOrEqual,U.compare=function(e){if(et(e)||(e=mt(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1},U.comp=U.compare,U.negate=function(){return!this.unsigned&&this.eq(nt)?nt:this.not().add(Or)},U.neg=U.negate,U.add=function(e){et(e)||(e=mt(e));var t=this.high>>>16,n=this.high&65535,o=this.low>>>16,u=this.low&65535,l=e.high>>>16,d=e.high&65535,p=e.low>>>16,a=e.low&65535,r=0,i=0,s=0,c=0;return c+=u+a,s+=c>>>16,c&=65535,s+=o+p,i+=s>>>16,s&=65535,i+=n+d,r+=i>>>16,i&=65535,r+=t+l,r&=65535,Oe(s<<16|c,r<<16|i,this.unsigned)},U.subtract=function(e){return et(e)||(e=mt(e)),this.add(e.neg())},U.sub=U.subtract,U.multiply=function(e){if(this.isZero())return this;if(et(e)||(e=mt(e)),at){var t=at.mul(this.low,this.high,e.low,e.high);return Oe(t,at.get_high(),this.unsigned)}if(e.isZero())return this.unsigned?Bt:_t;if(this.eq(nt))return e.isOdd()?nt:_t;if(e.eq(nt))return this.isOdd()?nt:_t;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(Pa)&&e.lt(Pa))return wt(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,o=this.high&65535,u=this.low>>>16,l=this.low&65535,d=e.high>>>16,p=e.high&65535,a=e.low>>>16,r=e.low&65535,i=0,s=0,c=0,h=0;return h+=l*r,c+=h>>>16,h&=65535,c+=u*r,s+=c>>>16,c&=65535,c+=l*a,s+=c>>>16,c&=65535,s+=o*r,i+=s>>>16,s&=65535,s+=u*a,i+=s>>>16,s&=65535,s+=l*p,i+=s>>>16,s&=65535,i+=n*r+o*a+u*p+l*d,i&=65535,Oe(c<<16|h,i<<16|s,this.unsigned)},U.mul=U.multiply,U.divide=function(e){if(et(e)||(e=mt(e)),e.isZero())throw Error("division by zero");if(at){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?at.div_u:at.div_s)(this.low,this.high,e.low,e.high);return Oe(t,at.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Bt:_t;var n,o,u;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return Bt;if(e.gt(this.shru(1)))return ka;u=Bt}else{if(this.eq(nt)){if(e.eq(Or)||e.eq(Gi))return nt;if(e.eq(nt))return Or;var l=this.shr(1);return n=l.div(e).shl(1),n.eq(_t)?e.isNegative()?Or:Gi:(o=this.sub(e.mul(n)),u=n.add(o.div(e)),u)}else if(e.eq(nt))return this.unsigned?Bt:_t;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();u=_t}for(o=this;o.gte(e);){n=Math.max(1,Math.floor(o.toNumber()/e.toNumber()));for(var d=Math.ceil(Math.log(n)/Math.LN2),p=d<=48?1:di(2,d-48),a=wt(n),r=a.mul(e);r.isNegative()||r.gt(o);)n-=p,a=wt(n,this.unsigned),r=a.mul(e);a.isZero()&&(a=Or),u=u.add(a),o=o.sub(r)}return u},U.div=U.divide,U.modulo=function(e){if(et(e)||(e=mt(e)),at){var t=(this.unsigned?at.rem_u:at.rem_s)(this.low,this.high,e.low,e.high);return Oe(t,at.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))},U.mod=U.modulo,U.rem=U.modulo,U.not=function(){return Oe(~this.low,~this.high,this.unsigned)},U.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},U.clz=U.countLeadingZeros,U.countTrailingZeros=function(){return this.low?hc(this.low):hc(this.high)+32},U.ctz=U.countTrailingZeros,U.and=function(e){return et(e)||(e=mt(e)),Oe(this.low&e.low,this.high&e.high,this.unsigned)},U.or=function(e){return et(e)||(e=mt(e)),Oe(this.low|e.low,this.high|e.high,this.unsigned)},U.xor=function(e){return et(e)||(e=mt(e)),Oe(this.low^e.low,this.high^e.high,this.unsigned)},U.shiftLeft=function(e){return et(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):Oe(0,this.low<<e-32,this.unsigned)},U.shl=U.shiftLeft,U.shiftRight=function(e){return et(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):Oe(this.high>>e-32,this.high>=0?0:-1,this.unsigned)},U.shr=U.shiftRight,U.shiftRightUnsigned=function(e){return et(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low>>>e|this.high<<32-e,this.high>>>e,this.unsigned):e===32?Oe(this.high,0,this.unsigned):Oe(this.high>>>e-32,0,this.unsigned)},U.shru=U.shiftRightUnsigned,U.shr_u=U.shiftRightUnsigned,U.rotateLeft=function(e){var t;return et(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?Oe(this.high,this.low,this.unsigned):e<32?(t=32-e,Oe(this.low<<e|this.high>>>t,this.high<<e|this.low>>>t,this.unsigned)):(e-=32,t=32-e,Oe(this.high<<e|this.low>>>t,this.low<<e|this.high>>>t,this.unsigned))},U.rotl=U.rotateLeft,U.rotateRight=function(e){var t;return et(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?Oe(this.high,this.low,this.unsigned):e<32?(t=32-e,Oe(this.high<<t|this.low>>>e,this.low<<t|this.high>>>e,this.unsigned)):(e-=32,t=32-e,Oe(this.low<<t|this.high>>>e,this.high<<t|this.low>>>e,this.unsigned))},U.rotr=U.rotateRight,U.toSigned=function(){return this.unsigned?Oe(this.low,this.high,!1):this},U.toUnsigned=function(){return this.unsigned?this:Oe(this.low,this.high,!0)},U.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()},U.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]},U.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]},Ce.fromBytes=function(e,t,n){return n?Ce.fromBytesLE(e,t):Ce.fromBytesBE(e,t)},Ce.fromBytesLE=function(e,t){return new Ce(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)},Ce.fromBytesBE=function(e,t){return new Ce(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)},typeof BigInt=="function"&&(Ce.fromBigInt=function(e,t){var n=Number(BigInt.asIntN(32,e)),o=Number(BigInt.asIntN(32,e>>BigInt(32)));return Oe(n,o,t)},Ce.fromValue=function(e,t){return typeof e=="bigint"?Ce.fromBigInt(e,t):mt(e,t)},U.toBigInt=function(){var e=BigInt(this.low>>>0),t=BigInt(this.unsigned?this.high>>>0:this.high);return t<<BigInt(32)|e}),Jr=Ce}),Ry=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ArgType=void 0;var t;(function(n){n[n.INPUT=0]="INPUT",n[n.OUTPUT=1]="OUTPUT"})(t||(e.ArgType=t={}))}),ul=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.SIZE_PREFIX_LENGTH=e.FILE_IDENTIFIER_LENGTH=e.SIZEOF_INT=e.SIZEOF_SHORT=void 0,e.SIZEOF_SHORT=2,e.SIZEOF_INT=4,e.FILE_IDENTIFIER_LENGTH=4,e.SIZE_PREFIX_LENGTH=4}),By=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.isLittleEndian=e.float64=e.float32=e.int32=void 0,e.int32=new Int32Array(2),e.float32=new Float32Array(e.int32.buffer),e.float64=new Float64Array(e.int32.buffer),e.isLittleEndian=new Uint16Array(new Uint8Array([1,0]).buffer)[0]===1}),My=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=void 0;var t;(function(n){n[n.UTF8_BYTES=1]="UTF8_BYTES",n[n.UTF16_STRING=2]="UTF16_STRING"})(t||(e.Encoding=t={}))}),Fy=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ByteBuffer=void 0;var t=ul(),n=My(),o=By(),u=class jy{constructor(d){this.bytes_=d,this.position_=0,this.text_decoder_=new TextDecoder}static allocate(d){return new jy(new Uint8Array(d))}clear(){this.position_=0}bytes(){return this.bytes_}position(){return this.position_}setPosition(d){this.position_=d}capacity(){return this.bytes_.length}readInt8(d){return this.readUint8(d)<<24>>24}readUint8(d){return this.bytes_[d]}readInt16(d){return this.readUint16(d)<<16>>16}readUint16(d){return this.bytes_[d]|this.bytes_[d+1]<<8}readInt32(d){return this.bytes_[d]|this.bytes_[d+1]<<8|this.bytes_[d+2]<<16|this.bytes_[d+3]<<24}readUint32(d){return this.readInt32(d)>>>0}readInt64(d){return BigInt.asIntN(64,BigInt(this.readUint32(d))+(BigInt(this.readUint32(d+4))<<BigInt(32)))}readUint64(d){return BigInt.asUintN(64,BigInt(this.readUint32(d))+(BigInt(this.readUint32(d+4))<<BigInt(32)))}readFloat32(d){return o.int32[0]=this.readInt32(d),o.float32[0]}readFloat64(d){return o.int32[o.isLittleEndian?0:1]=this.readInt32(d),o.int32[o.isLittleEndian?1:0]=this.readInt32(d+4),o.float64[0]}writeInt8(d,p){this.bytes_[d]=p}writeUint8(d,p){this.bytes_[d]=p}writeInt16(d,p){this.bytes_[d]=p,this.bytes_[d+1]=p>>8}writeUint16(d,p){this.bytes_[d]=p,this.bytes_[d+1]=p>>8}writeInt32(d,p){this.bytes_[d]=p,this.bytes_[d+1]=p>>8,this.bytes_[d+2]=p>>16,this.bytes_[d+3]=p>>24}writeUint32(d,p){this.bytes_[d]=p,this.bytes_[d+1]=p>>8,this.bytes_[d+2]=p>>16,this.bytes_[d+3]=p>>24}writeInt64(d,p){this.writeInt32(d,Number(BigInt.asIntN(32,p))),this.writeInt32(d+4,Number(BigInt.asIntN(32,p>>BigInt(32))))}writeUint64(d,p){this.writeUint32(d,Number(BigInt.asUintN(32,p))),this.writeUint32(d+4,Number(BigInt.asUintN(32,p>>BigInt(32))))}writeFloat32(d,p){o.float32[0]=p,this.writeInt32(d,o.int32[0])}writeFloat64(d,p){o.float64[0]=p,this.writeInt32(d,o.int32[o.isLittleEndian?0:1]),this.writeInt32(d+4,o.int32[o.isLittleEndian?1:0])}getBufferIdentifier(){if(this.bytes_.length<this.position_+t.SIZEOF_INT+t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: ByteBuffer is too short to contain an identifier.");let d="";for(let p=0;p<t.FILE_IDENTIFIER_LENGTH;p++)d+=String.fromCharCode(this.readInt8(this.position_+t.SIZEOF_INT+p));return d}__offset(d,p){let a=d-this.readInt32(d);return p<this.readInt16(a)?this.readInt16(a+p):0}__union(d,p){return d.bb_pos=p+this.readInt32(p),d.bb=this,d}__string(d,p){d+=this.readInt32(d);let a=this.readInt32(d);d+=t.SIZEOF_INT;let r=this.bytes_.subarray(d,d+a);return p===n.Encoding.UTF8_BYTES?r:this.text_decoder_.decode(r)}__union_with_string(d,p){return typeof d=="string"?this.__string(p):this.__union(d,p)}__indirect(d){return d+this.readInt32(d)}__vector(d){return d+this.readInt32(d)+t.SIZEOF_INT}__vector_len(d){return this.readInt32(d+this.readInt32(d))}__has_identifier(d){if(d.length!=t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: file identifier must be length "+t.FILE_IDENTIFIER_LENGTH);for(let p=0;p<t.FILE_IDENTIFIER_LENGTH;p++)if(d.charCodeAt(p)!=this.readInt8(this.position()+t.SIZEOF_INT+p))return!1;return!0}createScalarList(d,p){let a=[];for(let r=0;r<p;++r){let i=d(r);i!==null&&a.push(i)}return a}createObjList(d,p){let a=[];for(let r=0;r<p;++r){let i=d(r);i!==null&&a.push(i.unpack())}return a}};e.ByteBuffer=u}),J3=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Builder=void 0;var t=Fy(),n=ul(),o=class Ly{constructor(l){this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null,this.text_encoder=new TextEncoder;let d;l?d=l:d=1024,this.bb=t.ByteBuffer.allocate(d),this.space=d}clear(){this.bb.clear(),this.space=this.bb.capacity(),this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null}forceDefaults(l){this.force_defaults=l}dataBuffer(){return this.bb}asUint8Array(){return this.bb.bytes().subarray(this.bb.position(),this.bb.position()+this.offset())}prep(l,d){l>this.minalign&&(this.minalign=l);let p=~(this.bb.capacity()-this.space+d)+1&l-1;for(;this.space<p+l+d;){let a=this.bb.capacity();this.bb=Ly.growByteBuffer(this.bb),this.space+=this.bb.capacity()-a}this.pad(p)}pad(l){for(let d=0;d<l;d++)this.bb.writeInt8(--this.space,0)}writeInt8(l){this.bb.writeInt8(this.space-=1,l)}writeInt16(l){this.bb.writeInt16(this.space-=2,l)}writeInt32(l){this.bb.writeInt32(this.space-=4,l)}writeInt64(l){this.bb.writeInt64(this.space-=8,l)}writeFloat32(l){this.bb.writeFloat32(this.space-=4,l)}writeFloat64(l){this.bb.writeFloat64(this.space-=8,l)}addInt8(l){this.prep(1,0),this.writeInt8(l)}addInt16(l){this.prep(2,0),this.writeInt16(l)}addInt32(l){this.prep(4,0),this.writeInt32(l)}addInt64(l){this.prep(8,0),this.writeInt64(l)}addFloat32(l){this.prep(4,0),this.writeFloat32(l)}addFloat64(l){this.prep(8,0),this.writeFloat64(l)}addFieldInt8(l,d,p){(this.force_defaults||d!=p)&&(this.addInt8(d),this.slot(l))}addFieldInt16(l,d,p){(this.force_defaults||d!=p)&&(this.addInt16(d),this.slot(l))}addFieldInt32(l,d,p){(this.force_defaults||d!=p)&&(this.addInt32(d),this.slot(l))}addFieldInt64(l,d,p){(this.force_defaults||d!==p)&&(this.addInt64(d),this.slot(l))}addFieldFloat32(l,d,p){(this.force_defaults||d!=p)&&(this.addFloat32(d),this.slot(l))}addFieldFloat64(l,d,p){(this.force_defaults||d!=p)&&(this.addFloat64(d),this.slot(l))}addFieldOffset(l,d,p){(this.force_defaults||d!=p)&&(this.addOffset(d),this.slot(l))}addFieldStruct(l,d,p){d!=p&&(this.nested(d),this.slot(l))}nested(l){if(l!=this.offset())throw new TypeError("FlatBuffers: struct must be serialized inline.")}notNested(){if(this.isNested)throw new TypeError("FlatBuffers: object serialization must not be nested.")}slot(l){this.vtable!==null&&(this.vtable[l]=this.offset())}offset(){return this.bb.capacity()-this.space}static growByteBuffer(l){let d=l.capacity();if(d&3221225472)throw new Error("FlatBuffers: cannot grow buffer beyond 2 gigabytes.");let p=d<<1,a=t.ByteBuffer.allocate(p);return a.setPosition(p-d),a.bytes().set(l.bytes(),p-d),a}addOffset(l){this.prep(n.SIZEOF_INT,0),this.writeInt32(this.offset()-l+n.SIZEOF_INT)}startObject(l){this.notNested(),this.vtable==null&&(this.vtable=[]),this.vtable_in_use=l;for(let d=0;d<l;d++)this.vtable[d]=0;this.isNested=!0,this.object_start=this.offset()}endObject(){if(this.vtable==null||!this.isNested)throw new Error("FlatBuffers: endObject called without startObject");this.addInt32(0);let l=this.offset(),d=this.vtable_in_use-1;for(;d>=0&&this.vtable[d]==0;d--);let p=d+1;for(;d>=0;d--)this.addInt16(this.vtable[d]!=0?l-this.vtable[d]:0);let a=2;this.addInt16(l-this.object_start);let r=(p+a)*n.SIZEOF_SHORT;this.addInt16(r);let i=0,s=this.space;e:for(d=0;d<this.vtables.length;d++){let c=this.bb.capacity()-this.vtables[d];if(r==this.bb.readInt16(c)){for(let h=n.SIZEOF_SHORT;h<r;h+=n.SIZEOF_SHORT)if(this.bb.readInt16(s+h)!=this.bb.readInt16(c+h))continue e;i=this.vtables[d];break}}return i?(this.space=this.bb.capacity()-l,this.bb.writeInt32(this.space,i-l)):(this.vtables.push(this.offset()),this.bb.writeInt32(this.bb.capacity()-l,this.offset()-l)),this.isNested=!1,l}finish(l,d,p){let a=p?n.SIZE_PREFIX_LENGTH:0;if(d){let r=d;if(this.prep(this.minalign,n.SIZEOF_INT+n.FILE_IDENTIFIER_LENGTH+a),r.length!=n.FILE_IDENTIFIER_LENGTH)throw new TypeError("FlatBuffers: file identifier must be length "+n.FILE_IDENTIFIER_LENGTH);for(let i=n.FILE_IDENTIFIER_LENGTH-1;i>=0;i--)this.writeInt8(r.charCodeAt(i))}this.prep(this.minalign,n.SIZEOF_INT+a),this.addOffset(l),a&&this.addInt32(this.bb.capacity()-this.space),this.bb.setPosition(this.space)}finishSizePrefixed(l,d){this.finish(l,d,!0)}requiredField(l,d){let p=this.bb.capacity()-l,a=p-this.bb.readInt32(p);if(!(d<this.bb.readInt16(a)&&this.bb.readInt16(a+d)!=0))throw new TypeError("FlatBuffers: field "+d+" must be set")}startVector(l,d,p){this.notNested(),this.vector_num_elems=d,this.prep(n.SIZEOF_INT,l*d),this.prep(p,l*d)}endVector(){return this.writeInt32(this.vector_num_elems),this.offset()}createSharedString(l){if(!l)return 0;if(this.string_maps||(this.string_maps=new Map),this.string_maps.has(l))return this.string_maps.get(l);let d=this.createString(l);return this.string_maps.set(l,d),d}createString(l){if(l==null)return 0;let d;return l instanceof Uint8Array?d=l:d=this.text_encoder.encode(l),this.addInt8(0),this.startVector(1,d.length,1),this.bb.setPosition(this.space-=d.length),this.bb.bytes().set(d,this.space),this.endVector()}createByteVector(l){return l==null?0:(this.startVector(1,l.length,1),this.bb.setPosition(this.space-=l.length),this.bb.bytes().set(l,this.space),this.endVector())}createObjectOffset(l){return l===null?0:typeof l=="string"?this.createString(l):l.pack(this)}createObjectOffsetList(l){let d=[];for(let p=0;p<l.length;++p){let a=l[p];if(a!==null)d.push(this.createObjectOffset(a));else throw new TypeError("FlatBuffers: Argument for createObjectOffsetList cannot contain null.")}return d}createStructOffsetList(l,d){return d(this,l.length),this.createObjectOffsetList(l.slice().reverse()),this.endVector()}};e.Builder=o}),Pe=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=e.ByteBuffer=e.Builder=e.isLittleEndian=e.int32=e.float64=e.float32=e.SIZE_PREFIX_LENGTH=e.SIZEOF_SHORT=e.SIZEOF_INT=e.FILE_IDENTIFIER_LENGTH=void 0;var t=ul();Object.defineProperty(e,"FILE_IDENTIFIER_LENGTH",{enumerable:!0,get:function(){return t.FILE_IDENTIFIER_LENGTH}}),Object.defineProperty(e,"SIZEOF_INT",{enumerable:!0,get:function(){return t.SIZEOF_INT}}),Object.defineProperty(e,"SIZEOF_SHORT",{enumerable:!0,get:function(){return t.SIZEOF_SHORT}}),Object.defineProperty(e,"SIZE_PREFIX_LENGTH",{enumerable:!0,get:function(){return t.SIZE_PREFIX_LENGTH}});var n=By();Object.defineProperty(e,"float32",{enumerable:!0,get:function(){return n.float32}}),Object.defineProperty(e,"float64",{enumerable:!0,get:function(){return n.float64}}),Object.defineProperty(e,"int32",{enumerable:!0,get:function(){return n.int32}}),Object.defineProperty(e,"isLittleEndian",{enumerable:!0,get:function(){return n.isLittleEndian}});var o=J3();Object.defineProperty(e,"Builder",{enumerable:!0,get:function(){return o.Builder}});var u=Fy();Object.defineProperty(e,"ByteBuffer",{enumerable:!0,get:function(){return u.ByteBuffer}});var l=My();Object.defineProperty(e,"Encoding",{enumerable:!0,get:function(){return l.Encoding}})}),Uy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ArgTypeAndIndex=void 0;var u=o(Pe()),l=Ry(),d=class Cr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsArgTypeAndIndex(a,r){return(r||new Cr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsArgTypeAndIndex(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Cr).__init(a.readInt32(a.position())+a.position(),a)}argType(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readInt8(this.bb_pos+a):l.ArgType.INPUT}index(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readUint32(this.bb_pos+a):0}static startArgTypeAndIndex(a){a.startObject(2)}static addArgType(a,r){a.addFieldInt8(0,r,l.ArgType.INPUT)}static addIndex(a,r){a.addFieldInt32(1,r,0)}static endArgTypeAndIndex(a){return a.endObject()}static createArgTypeAndIndex(a,r,i){return Cr.startArgTypeAndIndex(a),Cr.addArgType(a,r),Cr.addIndex(a,i),Cr.endArgTypeAndIndex(a)}};e.ArgTypeAndIndex=d}),Vy=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.AttributeType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.INT=2]="INT",n[n.STRING=3]="STRING",n[n.TENSOR=4]="TENSOR",n[n.GRAPH=5]="GRAPH",n[n.FLOATS=6]="FLOATS",n[n.INTS=7]="INTS",n[n.STRINGS=8]="STRINGS",n[n.TENSORS=9]="TENSORS",n[n.GRAPHS=10]="GRAPHS",n[n.SPARSE_TENSOR=11]="SPARSE_TENSOR",n[n.SPARSE_TENSORS=12]="SPARSE_TENSORS"})(t||(e.AttributeType=t={}))}),qy=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.NodeType=void 0;var t;(function(n){n[n.Primitive=0]="Primitive",n[n.Fused=1]="Fused"})(t||(e.NodeType=t={}))}),Gy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var c=Object.getOwnPropertyDescriptor(r,i);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,c)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(s[s.length]=c);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),c=0;c<s.length;c++)s[c]!=="default"&&t(i,r,s[c]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Node=void 0;var u=o(Pe()),l=u0(),d=qy(),p=class Ze{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsNode(r,i){return(i||new Ze).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsNode(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Ze).__init(r.readInt32(r.position())+r.position(),r)}name(r){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,r):null}docString(r){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__string(this.bb_pos+i,r):null}domain(r){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.__string(this.bb_pos+i,r):null}sinceVersion(){let r=this.bb.__offset(this.bb_pos,10);return r?this.bb.readInt32(this.bb_pos+r):0}index(){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint32(this.bb_pos+r):0}opType(r){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb_pos+i,r):null}type(){let r=this.bb.__offset(this.bb_pos,16);return r?this.bb.readInt32(this.bb_pos+r):d.NodeType.Primitive}executionProviderType(r){let i=this.bb.__offset(this.bb_pos,18);return i?this.bb.__string(this.bb_pos+i,r):null}inputs(r,i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}inputsLength(){let r=this.bb.__offset(this.bb_pos,20);return r?this.bb.__vector_len(this.bb_pos+r):0}outputs(r,i){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}outputsLength(){let r=this.bb.__offset(this.bb_pos,22);return r?this.bb.__vector_len(this.bb_pos+r):0}attributes(r,i){let s=this.bb.__offset(this.bb_pos,24);return s?(i||new l.Attribute).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+r*4),this.bb):null}attributesLength(){let r=this.bb.__offset(this.bb_pos,24);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCounts(r){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.readInt32(this.bb.__vector(this.bb_pos+i)+r*4):0}inputArgCountsLength(){let r=this.bb.__offset(this.bb_pos,26);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCountsArray(){let r=this.bb.__offset(this.bb_pos,26);return r?new Int32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+r),this.bb.__vector_len(this.bb_pos+r)):null}implicitInputs(r,i){let s=this.bb.__offset(this.bb_pos,28);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}implicitInputsLength(){let r=this.bb.__offset(this.bb_pos,28);return r?this.bb.__vector_len(this.bb_pos+r):0}static startNode(r){r.startObject(13)}static addName(r,i){r.addFieldOffset(0,i,0)}static addDocString(r,i){r.addFieldOffset(1,i,0)}static addDomain(r,i){r.addFieldOffset(2,i,0)}static addSinceVersion(r,i){r.addFieldInt32(3,i,0)}static addIndex(r,i){r.addFieldInt32(4,i,0)}static addOpType(r,i){r.addFieldOffset(5,i,0)}static addType(r,i){r.addFieldInt32(6,i,d.NodeType.Primitive)}static addExecutionProviderType(r,i){r.addFieldOffset(7,i,0)}static addInputs(r,i){r.addFieldOffset(8,i,0)}static createInputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startInputsVector(r,i){r.startVector(4,i,4)}static addOutputs(r,i){r.addFieldOffset(9,i,0)}static createOutputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startOutputsVector(r,i){r.startVector(4,i,4)}static addAttributes(r,i){r.addFieldOffset(10,i,0)}static createAttributesVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startAttributesVector(r,i){r.startVector(4,i,4)}static addInputArgCounts(r,i){r.addFieldOffset(11,i,0)}static createInputArgCountsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addInt32(i[s]);return r.endVector()}static startInputArgCountsVector(r,i){r.startVector(4,i,4)}static addImplicitInputs(r,i){r.addFieldOffset(12,i,0)}static createImplicitInputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startImplicitInputsVector(r,i){r.startVector(4,i,4)}static endNode(r){return r.endObject()}static createNode(r,i,s,c,h,m,b,x,$,_,S,O,E,P){return Ze.startNode(r),Ze.addName(r,i),Ze.addDocString(r,s),Ze.addDomain(r,c),Ze.addSinceVersion(r,h),Ze.addIndex(r,m),Ze.addOpType(r,b),Ze.addType(r,x),Ze.addExecutionProviderType(r,$),Ze.addInputs(r,_),Ze.addOutputs(r,S),Ze.addAttributes(r,O),Ze.addInputArgCounts(r,E),Ze.addImplicitInputs(r,P),Ze.endNode(r)}};e.Node=p}),Wy=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.EdgeEnd=void 0;var t=class{constructor(){this.bb=null,this.bb_pos=0}__init(n,o){return this.bb_pos=n,this.bb=o,this}nodeIndex(){return this.bb.readUint32(this.bb_pos)}srcArgIndex(){return this.bb.readInt32(this.bb_pos+4)}dstArgIndex(){return this.bb.readInt32(this.bb_pos+8)}static sizeOf(){return 12}static createEdgeEnd(n,o,u,l){return n.prep(4,12),n.writeInt32(l),n.writeInt32(u),n.writeInt32(o),n.offset()}};e.EdgeEnd=t}),Hy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodeEdge=void 0;var u=o(Pe()),l=Wy(),d=class sr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsNodeEdge(a,r){return(r||new sr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsNodeEdge(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new sr).__init(a.readInt32(a.position())+a.position(),a)}nodeIndex(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readUint32(this.bb_pos+a):0}inputEdges(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+a*12,this.bb):null}inputEdgesLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}outputEdges(a,r){let i=this.bb.__offset(this.bb_pos,8);return i?(r||new l.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+a*12,this.bb):null}outputEdgesLength(){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__vector_len(this.bb_pos+a):0}static startNodeEdge(a){a.startObject(3)}static addNodeIndex(a,r){a.addFieldInt32(0,r,0)}static addInputEdges(a,r){a.addFieldOffset(1,r,0)}static startInputEdgesVector(a,r){a.startVector(12,r,4)}static addOutputEdges(a,r){a.addFieldOffset(2,r,0)}static startOutputEdgesVector(a,r){a.startVector(12,r,4)}static endNodeEdge(a){return a.endObject()}static createNodeEdge(a,r,i,s){return sr.startNodeEdge(a),sr.addNodeIndex(a,r),sr.addInputEdges(a,i),sr.addOutputEdges(a,s),sr.endNodeEdge(a)}};e.NodeEdge=d}),Ky=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,p,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(p,a);(!i||("get"in i?!p.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return p[a]}}),Object.defineProperty(d,r,i)}:function(d,p,a,r){r===void 0&&(r=a),d[r]=p[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,p){Object.defineProperty(d,"default",{enumerable:!0,value:p})}:function(d,p){d.default=p}),o=e&&e.__importStar||(function(){var d=function(p){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(p)};return function(p){if(p&&p.__esModule)return p;var a={};if(p!=null)for(var r=d(p),i=0;i<r.length;i++)r[i]!=="default"&&t(a,p,r[i]);return n(a,p),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodesToOptimizeIndices=void 0;var u=o(Pe()),l=class bt{constructor(){this.bb=null,this.bb_pos=0}__init(p,a){return this.bb_pos=p,this.bb=a,this}static getRootAsNodesToOptimizeIndices(p,a){return(a||new bt).__init(p.readInt32(p.position())+p.position(),p)}static getSizePrefixedRootAsNodesToOptimizeIndices(p,a){return p.setPosition(p.position()+u.SIZE_PREFIX_LENGTH),(a||new bt).__init(p.readInt32(p.position())+p.position(),p)}nodeIndices(p){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readUint32(this.bb.__vector(this.bb_pos+a)+p*4):0}nodeIndicesLength(){let p=this.bb.__offset(this.bb_pos,4);return p?this.bb.__vector_len(this.bb_pos+p):0}nodeIndicesArray(){let p=this.bb.__offset(this.bb_pos,4);return p?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+p),this.bb.__vector_len(this.bb_pos+p)):null}numInputs(){let p=this.bb.__offset(this.bb_pos,6);return p?this.bb.readUint32(this.bb_pos+p):0}numOutputs(){let p=this.bb.__offset(this.bb_pos,8);return p?this.bb.readUint32(this.bb_pos+p):0}hasVariadicInput(){let p=this.bb.__offset(this.bb_pos,10);return p?!!this.bb.readInt8(this.bb_pos+p):!1}hasVariadicOutput(){let p=this.bb.__offset(this.bb_pos,12);return p?!!this.bb.readInt8(this.bb_pos+p):!1}numVariadicInputs(){let p=this.bb.__offset(this.bb_pos,14);return p?this.bb.readUint32(this.bb_pos+p):0}numVariadicOutputs(){let p=this.bb.__offset(this.bb_pos,16);return p?this.bb.readUint32(this.bb_pos+p):0}static startNodesToOptimizeIndices(p){p.startObject(7)}static addNodeIndices(p,a){p.addFieldOffset(0,a,0)}static createNodeIndicesVector(p,a){p.startVector(4,a.length,4);for(let r=a.length-1;r>=0;r--)p.addInt32(a[r]);return p.endVector()}static startNodeIndicesVector(p,a){p.startVector(4,a,4)}static addNumInputs(p,a){p.addFieldInt32(1,a,0)}static addNumOutputs(p,a){p.addFieldInt32(2,a,0)}static addHasVariadicInput(p,a){p.addFieldInt8(3,+a,0)}static addHasVariadicOutput(p,a){p.addFieldInt8(4,+a,0)}static addNumVariadicInputs(p,a){p.addFieldInt32(5,a,0)}static addNumVariadicOutputs(p,a){p.addFieldInt32(6,a,0)}static endNodesToOptimizeIndices(p){return p.endObject()}static createNodesToOptimizeIndices(p,a,r,i,s,c,h,m){return bt.startNodesToOptimizeIndices(p),bt.addNodeIndices(p,a),bt.addNumInputs(p,r),bt.addNumOutputs(p,i),bt.addHasVariadicInput(p,s),bt.addHasVariadicOutput(p,c),bt.addNumVariadicInputs(p,h),bt.addNumVariadicOutputs(p,m),bt.endNodesToOptimizeIndices(p)}};e.NodesToOptimizeIndices=l}),Xy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecord=void 0;var u=o(Pe()),l=Ky(),d=class uu{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsRuntimeOptimizationRecord(a,r){return(r||new uu).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsRuntimeOptimizationRecord(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new uu).__init(a.readInt32(a.position())+a.position(),a)}actionId(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}nodesToOptimizeIndices(a){let r=this.bb.__offset(this.bb_pos,6);return r?(a||new l.NodesToOptimizeIndices).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}producedOpIds(a,r){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+a*4,r):null}producedOpIdsLength(){let a=this.bb.__offset(this.bb_pos,10);return a?this.bb.__vector_len(this.bb_pos+a):0}static startRuntimeOptimizationRecord(a){a.startObject(4)}static addActionId(a,r){a.addFieldOffset(0,r,0)}static addNodesToOptimizeIndices(a,r){a.addFieldOffset(1,r,0)}static addProducedOpIds(a,r){a.addFieldOffset(3,r,0)}static createProducedOpIdsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startProducedOpIdsVector(a,r){a.startVector(4,r,4)}static endRuntimeOptimizationRecord(a){return a.endObject()}};e.RuntimeOptimizationRecord=d}),Zy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecordContainerEntry=void 0;var u=o(Pe()),l=Xy(),d=class Nr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsRuntimeOptimizationRecordContainerEntry(a,r){return(r||new Nr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsRuntimeOptimizationRecordContainerEntry(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Nr).__init(a.readInt32(a.position())+a.position(),a)}optimizerName(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}runtimeOptimizationRecords(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.RuntimeOptimizationRecord).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}runtimeOptimizationRecordsLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}static startRuntimeOptimizationRecordContainerEntry(a){a.startObject(2)}static addOptimizerName(a,r){a.addFieldOffset(0,r,0)}static addRuntimeOptimizationRecords(a,r){a.addFieldOffset(1,r,0)}static createRuntimeOptimizationRecordsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startRuntimeOptimizationRecordsVector(a,r){a.startVector(4,r,4)}static endRuntimeOptimizationRecordContainerEntry(a){let r=a.endObject();return a.requiredField(r,4),r}static createRuntimeOptimizationRecordContainerEntry(a,r,i){return Nr.startRuntimeOptimizationRecordContainerEntry(a),Nr.addOptimizerName(a,r),Nr.addRuntimeOptimizationRecords(a,i),Nr.endRuntimeOptimizationRecordContainerEntry(a)}};e.RuntimeOptimizationRecordContainerEntry=d}),Yy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizations=void 0;var u=o(Pe()),l=Zy(),d=class fn{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsRuntimeOptimizations(a,r){return(r||new fn).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsRuntimeOptimizations(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new fn).__init(a.readInt32(a.position())+a.position(),a)}records(a,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.RuntimeOptimizationRecordContainerEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}recordsLength(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__vector_len(this.bb_pos+a):0}static startRuntimeOptimizations(a){a.startObject(1)}static addRecords(a,r){a.addFieldOffset(0,r,0)}static createRecordsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startRecordsVector(a,r){a.startVector(4,r,4)}static endRuntimeOptimizations(a){return a.endObject()}static createRuntimeOptimizations(a,r){return fn.startRuntimeOptimizations(a),fn.addRecords(a,r),fn.endRuntimeOptimizations(a)}};e.RuntimeOptimizations=d}),Io=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TensorDataType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.UINT8=2]="UINT8",n[n.INT8=3]="INT8",n[n.UINT16=4]="UINT16",n[n.INT16=5]="INT16",n[n.INT32=6]="INT32",n[n.INT64=7]="INT64",n[n.STRING=8]="STRING",n[n.BOOL=9]="BOOL",n[n.FLOAT16=10]="FLOAT16",n[n.DOUBLE=11]="DOUBLE",n[n.UINT32=12]="UINT32",n[n.UINT64=13]="UINT64",n[n.COMPLEX64=14]="COMPLEX64",n[n.COMPLEX128=15]="COMPLEX128",n[n.BFLOAT16=16]="BFLOAT16",n[n.FLOAT8E4M3FN=17]="FLOAT8E4M3FN",n[n.FLOAT8E4M3FNUZ=18]="FLOAT8E4M3FNUZ",n[n.FLOAT8E5M2=19]="FLOAT8E5M2",n[n.FLOAT8E5M2FNUZ=20]="FLOAT8E5M2FNUZ"})(t||(e.TensorDataType=t={}))}),So=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Tensor=void 0;var u=o(Pe()),l=Io(),d=class yt{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsTensor(a,r){return(r||new yt).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsTensor(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new yt).__init(a.readInt32(a.position())+a.position(),a)}name(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}docString(a){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,a):null}dims(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+a*8):BigInt(0)}dimsLength(){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__vector_len(this.bb_pos+a):0}dataType(){let a=this.bb.__offset(this.bb_pos,10);return a?this.bb.readInt32(this.bb_pos+a):l.TensorDataType.UNDEFINED}rawData(a){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint8(this.bb.__vector(this.bb_pos+r)+a):0}rawDataLength(){let a=this.bb.__offset(this.bb_pos,12);return a?this.bb.__vector_len(this.bb_pos+a):0}rawDataArray(){let a=this.bb.__offset(this.bb_pos,12);return a?new Uint8Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+a),this.bb.__vector_len(this.bb_pos+a)):null}stringData(a,r){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+a*4,r):null}stringDataLength(){let a=this.bb.__offset(this.bb_pos,14);return a?this.bb.__vector_len(this.bb_pos+a):0}externalDataOffset(){let a=this.bb.__offset(this.bb_pos,16);return a?this.bb.readInt64(this.bb_pos+a):BigInt("-1")}static startTensor(a){a.startObject(7)}static addName(a,r){a.addFieldOffset(0,r,0)}static addDocString(a,r){a.addFieldOffset(1,r,0)}static addDims(a,r){a.addFieldOffset(2,r,0)}static createDimsVector(a,r){a.startVector(8,r.length,8);for(let i=r.length-1;i>=0;i--)a.addInt64(r[i]);return a.endVector()}static startDimsVector(a,r){a.startVector(8,r,8)}static addDataType(a,r){a.addFieldInt32(3,r,l.TensorDataType.UNDEFINED)}static addRawData(a,r){a.addFieldOffset(4,r,0)}static createRawDataVector(a,r){a.startVector(1,r.length,1);for(let i=r.length-1;i>=0;i--)a.addInt8(r[i]);return a.endVector()}static startRawDataVector(a,r){a.startVector(1,r,1)}static addStringData(a,r){a.addFieldOffset(5,r,0)}static createStringDataVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startStringDataVector(a,r){a.startVector(4,r,4)}static addExternalDataOffset(a,r){a.addFieldInt64(6,r,BigInt("-1"))}static endTensor(a){return a.endObject()}static createTensor(a,r,i,s,c,h,m,b){return yt.startTensor(a),yt.addName(a,r),yt.addDocString(a,i),yt.addDims(a,s),yt.addDataType(a,c),yt.addRawData(a,h),yt.addStringData(a,m),yt.addExternalDataOffset(a,b),yt.endTensor(a)}};e.Tensor=d}),Jy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SparseTensor=void 0;var u=o(Pe()),l=So(),d=class lu{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsSparseTensor(a,r){return(r||new lu).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsSparseTensor(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new lu).__init(a.readInt32(a.position())+a.position(),a)}values(a){let r=this.bb.__offset(this.bb_pos,4);return r?(a||new l.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}indices(a){let r=this.bb.__offset(this.bb_pos,6);return r?(a||new l.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}dims(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+a*8):BigInt(0)}dimsLength(){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__vector_len(this.bb_pos+a):0}static startSparseTensor(a){a.startObject(3)}static addValues(a,r){a.addFieldOffset(0,r,0)}static addIndices(a,r){a.addFieldOffset(1,r,0)}static addDims(a,r){a.addFieldOffset(2,r,0)}static createDimsVector(a,r){a.startVector(8,r.length,8);for(let i=r.length-1;i>=0;i--)a.addInt64(r[i]);return a.endVector()}static startDimsVector(a,r){a.startVector(8,r,8)}static endSparseTensor(a){return a.endObject()}};e.SparseTensor=d}),Qy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var c=Object.getOwnPropertyDescriptor(r,i);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,c)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(s[s.length]=c);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),c=0;c<s.length;c++)s[c]!=="default"&&t(i,r,s[c]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.MapType=void 0;var u=o(Pe()),l=Io(),d=Oo(),p=class du{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsMapType(r,i){return(i||new du).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsMapType(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new du).__init(r.readInt32(r.position())+r.position(),r)}keyType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):l.TensorDataType.UNDEFINED}valueType(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new d.TypeInfo).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startMapType(r){r.startObject(2)}static addKeyType(r,i){r.addFieldInt32(0,i,l.TensorDataType.UNDEFINED)}static addValueType(r,i){r.addFieldOffset(1,i,0)}static endMapType(r){return r.endObject()}};e.MapType=p}),e0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SequenceType=void 0;var u=o(Pe()),l=Oo(),d=class mn{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsSequenceType(a,r){return(r||new mn).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsSequenceType(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new mn).__init(a.readInt32(a.position())+a.position(),a)}elemType(a){let r=this.bb.__offset(this.bb_pos,4);return r?(a||new l.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startSequenceType(a){a.startObject(1)}static addElemType(a,r){a.addFieldOffset(0,r,0)}static endSequenceType(a){return a.endObject()}static createSequenceType(a,r){return mn.startSequenceType(a),mn.addElemType(a,r),mn.endSequenceType(a)}};e.SequenceType=d}),t0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValueType=void 0;var t;(function(n){n[n.UNKNOWN=0]="UNKNOWN",n[n.VALUE=1]="VALUE",n[n.PARAM=2]="PARAM"})(t||(e.DimensionValueType=t={}))}),r0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValue=void 0;var u=o(Pe()),l=t0(),d=class ur{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsDimensionValue(a,r){return(r||new ur).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsDimensionValue(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new ur).__init(a.readInt32(a.position())+a.position(),a)}dimType(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readInt8(this.bb_pos+a):l.DimensionValueType.UNKNOWN}dimValue(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readInt64(this.bb_pos+a):BigInt("0")}dimParam(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__string(this.bb_pos+r,a):null}static startDimensionValue(a){a.startObject(3)}static addDimType(a,r){a.addFieldInt8(0,r,l.DimensionValueType.UNKNOWN)}static addDimValue(a,r){a.addFieldInt64(1,r,BigInt("0"))}static addDimParam(a,r){a.addFieldOffset(2,r,0)}static endDimensionValue(a){return a.endObject()}static createDimensionValue(a,r,i,s){return ur.startDimensionValue(a),ur.addDimType(a,r),ur.addDimValue(a,i),ur.addDimParam(a,s),ur.endDimensionValue(a)}};e.DimensionValue=d}),n0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Dimension=void 0;var u=o(Pe()),l=r0(),d=class zr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsDimension(a,r){return(r||new zr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsDimension(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new zr).__init(a.readInt32(a.position())+a.position(),a)}value(a){let r=this.bb.__offset(this.bb_pos,4);return r?(a||new l.DimensionValue).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}denotation(a){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,a):null}static startDimension(a){a.startObject(2)}static addValue(a,r){a.addFieldOffset(0,r,0)}static addDenotation(a,r){a.addFieldOffset(1,r,0)}static endDimension(a){return a.endObject()}static createDimension(a,r,i){return zr.startDimension(a),zr.addValue(a,r),zr.addDenotation(a,i),zr.endDimension(a)}};e.Dimension=d}),i0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Shape=void 0;var u=o(Pe()),l=n0(),d=class gn{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsShape(a,r){return(r||new gn).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsShape(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new gn).__init(a.readInt32(a.position())+a.position(),a)}dim(a,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.Dimension).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}dimLength(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__vector_len(this.bb_pos+a):0}static startShape(a){a.startObject(1)}static addDim(a,r){a.addFieldOffset(0,r,0)}static createDimVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startDimVector(a,r){a.startVector(4,r,4)}static endShape(a){return a.endObject()}static createShape(a,r){return gn.startShape(a),gn.addDim(a,r),gn.endShape(a)}};e.Shape=d}),o0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var c=Object.getOwnPropertyDescriptor(r,i);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,c)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(s[s.length]=c);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),c=0;c<s.length;c++)s[c]!=="default"&&t(i,r,s[c]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TensorTypeAndShape=void 0;var u=o(Pe()),l=i0(),d=Io(),p=class pu{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsTensorTypeAndShape(r,i){return(i||new pu).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsTensorTypeAndShape(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new pu).__init(r.readInt32(r.position())+r.position(),r)}elemType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):d.TensorDataType.UNDEFINED}shape(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.Shape).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startTensorTypeAndShape(r){r.startObject(2)}static addElemType(r,i){r.addFieldInt32(0,i,d.TensorDataType.UNDEFINED)}static addShape(r,i){r.addFieldOffset(1,i,0)}static endTensorTypeAndShape(r){return r.endObject()}};e.TensorTypeAndShape=p}),a0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfoValue=void 0,e.unionToTypeInfoValue=l,e.unionListToTypeInfoValue=d;var t=Qy(),n=e0(),o=o0(),u;(function(p){p[p.NONE=0]="NONE",p[p.tensor_type=1]="tensor_type",p[p.sequence_type=2]="sequence_type",p[p.map_type=3]="map_type"})(u||(e.TypeInfoValue=u={}));function l(p,a){switch(u[p]){case"NONE":return null;case"tensor_type":return a(new o.TensorTypeAndShape);case"sequence_type":return a(new n.SequenceType);case"map_type":return a(new t.MapType);default:return null}}function d(p,a,r){switch(u[p]){case"NONE":return null;case"tensor_type":return a(r,new o.TensorTypeAndShape);case"sequence_type":return a(r,new n.SequenceType);case"map_type":return a(r,new t.MapType);default:return null}}}),Oo=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfo=void 0;var u=o(Pe()),l=a0(),d=class lr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsTypeInfo(a,r){return(r||new lr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsTypeInfo(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new lr).__init(a.readInt32(a.position())+a.position(),a)}denotation(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}valueType(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readUint8(this.bb_pos+a):l.TypeInfoValue.NONE}value(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__union(a,this.bb_pos+r):null}static startTypeInfo(a){a.startObject(3)}static addDenotation(a,r){a.addFieldOffset(0,r,0)}static addValueType(a,r){a.addFieldInt8(1,r,l.TypeInfoValue.NONE)}static addValue(a,r){a.addFieldOffset(2,r,0)}static endTypeInfo(a){return a.endObject()}static createTypeInfo(a,r,i,s){return lr.startTypeInfo(a),lr.addDenotation(a,r),lr.addValueType(a,i),lr.addValue(a,s),lr.endTypeInfo(a)}};e.TypeInfo=d}),s0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ValueInfo=void 0;var u=o(Pe()),l=Oo(),d=class cu{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsValueInfo(a,r){return(r||new cu).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsValueInfo(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new cu).__init(a.readInt32(a.position())+a.position(),a)}name(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}docString(a){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,a):null}type(a){let r=this.bb.__offset(this.bb_pos,8);return r?(a||new l.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startValueInfo(a){a.startObject(3)}static addName(a,r){a.addFieldOffset(0,r,0)}static addDocString(a,r){a.addFieldOffset(1,r,0)}static addType(a,r){a.addFieldOffset(2,r,0)}static endValueInfo(a){return a.endObject()}};e.ValueInfo=d}),ll=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,h,m,b){b===void 0&&(b=m);var x=Object.getOwnPropertyDescriptor(h,m);(!x||("get"in x?!h.__esModule:x.writable||x.configurable))&&(x={enumerable:!0,get:function(){return h[m]}}),Object.defineProperty(c,b,x)}:function(c,h,m,b){b===void 0&&(b=m),c[b]=h[m]}),n=e&&e.__setModuleDefault||(Object.create?function(c,h){Object.defineProperty(c,"default",{enumerable:!0,value:h})}:function(c,h){c.default=h}),o=e&&e.__importStar||(function(){var c=function(h){return c=Object.getOwnPropertyNames||function(m){var b=[];for(var x in m)Object.prototype.hasOwnProperty.call(m,x)&&(b[b.length]=x);return b},c(h)};return function(h){if(h&&h.__esModule)return h;var m={};if(h!=null)for(var b=c(h),x=0;x<b.length;x++)b[x]!=="default"&&t(m,h,b[x]);return n(m,h),m}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Graph=void 0;var u=o(Pe()),l=Gy(),d=Hy(),p=Yy(),a=Jy(),r=So(),i=s0(),s=class hu{constructor(){this.bb=null,this.bb_pos=0}__init(h,m){return this.bb_pos=h,this.bb=m,this}static getRootAsGraph(h,m){return(m||new hu).__init(h.readInt32(h.position())+h.position(),h)}static getSizePrefixedRootAsGraph(h,m){return h.setPosition(h.position()+u.SIZE_PREFIX_LENGTH),(m||new hu).__init(h.readInt32(h.position())+h.position(),h)}initializers(h,m){let b=this.bb.__offset(this.bb_pos,4);return b?(m||new r.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}initializersLength(){let h=this.bb.__offset(this.bb_pos,4);return h?this.bb.__vector_len(this.bb_pos+h):0}nodeArgs(h,m){let b=this.bb.__offset(this.bb_pos,6);return b?(m||new i.ValueInfo).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodeArgsLength(){let h=this.bb.__offset(this.bb_pos,6);return h?this.bb.__vector_len(this.bb_pos+h):0}nodes(h,m){let b=this.bb.__offset(this.bb_pos,8);return b?(m||new l.Node).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodesLength(){let h=this.bb.__offset(this.bb_pos,8);return h?this.bb.__vector_len(this.bb_pos+h):0}maxNodeIndex(){let h=this.bb.__offset(this.bb_pos,10);return h?this.bb.readUint32(this.bb_pos+h):0}nodeEdges(h,m){let b=this.bb.__offset(this.bb_pos,12);return b?(m||new d.NodeEdge).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodeEdgesLength(){let h=this.bb.__offset(this.bb_pos,12);return h?this.bb.__vector_len(this.bb_pos+h):0}inputs(h,m){let b=this.bb.__offset(this.bb_pos,14);return b?this.bb.__string(this.bb.__vector(this.bb_pos+b)+h*4,m):null}inputsLength(){let h=this.bb.__offset(this.bb_pos,14);return h?this.bb.__vector_len(this.bb_pos+h):0}outputs(h,m){let b=this.bb.__offset(this.bb_pos,16);return b?this.bb.__string(this.bb.__vector(this.bb_pos+b)+h*4,m):null}outputsLength(){let h=this.bb.__offset(this.bb_pos,16);return h?this.bb.__vector_len(this.bb_pos+h):0}sparseInitializers(h,m){let b=this.bb.__offset(this.bb_pos,18);return b?(m||new a.SparseTensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}sparseInitializersLength(){let h=this.bb.__offset(this.bb_pos,18);return h?this.bb.__vector_len(this.bb_pos+h):0}runtimeOptimizations(h){let m=this.bb.__offset(this.bb_pos,20);return m?(h||new p.RuntimeOptimizations).__init(this.bb.__indirect(this.bb_pos+m),this.bb):null}static startGraph(h){h.startObject(9)}static addInitializers(h,m){h.addFieldOffset(0,m,0)}static createInitializersVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startInitializersVector(h,m){h.startVector(4,m,4)}static addNodeArgs(h,m){h.addFieldOffset(1,m,0)}static createNodeArgsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodeArgsVector(h,m){h.startVector(4,m,4)}static addNodes(h,m){h.addFieldOffset(2,m,0)}static createNodesVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodesVector(h,m){h.startVector(4,m,4)}static addMaxNodeIndex(h,m){h.addFieldInt32(3,m,0)}static addNodeEdges(h,m){h.addFieldOffset(4,m,0)}static createNodeEdgesVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodeEdgesVector(h,m){h.startVector(4,m,4)}static addInputs(h,m){h.addFieldOffset(5,m,0)}static createInputsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startInputsVector(h,m){h.startVector(4,m,4)}static addOutputs(h,m){h.addFieldOffset(6,m,0)}static createOutputsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startOutputsVector(h,m){h.startVector(4,m,4)}static addSparseInitializers(h,m){h.addFieldOffset(7,m,0)}static createSparseInitializersVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startSparseInitializersVector(h,m){h.startVector(4,m,4)}static addRuntimeOptimizations(h,m){h.addFieldOffset(8,m,0)}static endGraph(h){return h.endObject()}};e.Graph=s}),u0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,i,s,c){c===void 0&&(c=s);var h=Object.getOwnPropertyDescriptor(i,s);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[s]}}),Object.defineProperty(r,c,h)}:function(r,i,s,c){c===void 0&&(c=s),r[c]=i[s]}),n=e&&e.__setModuleDefault||(Object.create?function(r,i){Object.defineProperty(r,"default",{enumerable:!0,value:i})}:function(r,i){r.default=i}),o=e&&e.__importStar||(function(){var r=function(i){return r=Object.getOwnPropertyNames||function(s){var c=[];for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(c[c.length]=h);return c},r(i)};return function(i){if(i&&i.__esModule)return i;var s={};if(i!=null)for(var c=r(i),h=0;h<c.length;h++)c[h]!=="default"&&t(s,i,c[h]);return n(s,i),s}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Attribute=void 0;var u=o(Pe()),l=Vy(),d=ll(),p=So(),a=class fu{constructor(){this.bb=null,this.bb_pos=0}__init(i,s){return this.bb_pos=i,this.bb=s,this}static getRootAsAttribute(i,s){return(s||new fu).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsAttribute(i,s){return i.setPosition(i.position()+u.SIZE_PREFIX_LENGTH),(s||new fu).__init(i.readInt32(i.position())+i.position(),i)}name(i){let s=this.bb.__offset(this.bb_pos,4);return s?this.bb.__string(this.bb_pos+s,i):null}docString(i){let s=this.bb.__offset(this.bb_pos,6);return s?this.bb.__string(this.bb_pos+s,i):null}type(){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.readInt32(this.bb_pos+i):l.AttributeType.UNDEFINED}f(){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.readFloat32(this.bb_pos+i):0}i(){let i=this.bb.__offset(this.bb_pos,12);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}s(i){let s=this.bb.__offset(this.bb_pos,14);return s?this.bb.__string(this.bb_pos+s,i):null}t(i){let s=this.bb.__offset(this.bb_pos,16);return s?(i||new p.Tensor).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}g(i){let s=this.bb.__offset(this.bb_pos,18);return s?(i||new d.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}floats(i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.readFloat32(this.bb.__vector(this.bb_pos+s)+i*4):0}floatsLength(){let i=this.bb.__offset(this.bb_pos,20);return i?this.bb.__vector_len(this.bb_pos+i):0}floatsArray(){let i=this.bb.__offset(this.bb_pos,20);return i?new Float32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+i),this.bb.__vector_len(this.bb_pos+i)):null}ints(i){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.readInt64(this.bb.__vector(this.bb_pos+s)+i*8):BigInt(0)}intsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}strings(i,s){let c=this.bb.__offset(this.bb_pos,24);return c?this.bb.__string(this.bb.__vector(this.bb_pos+c)+i*4,s):null}stringsLength(){let i=this.bb.__offset(this.bb_pos,24);return i?this.bb.__vector_len(this.bb_pos+i):0}tensors(i,s){let c=this.bb.__offset(this.bb_pos,26);return c?(s||new p.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}tensorsLength(){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.__vector_len(this.bb_pos+i):0}graphs(i,s){let c=this.bb.__offset(this.bb_pos,28);return c?(s||new d.Graph).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}graphsLength(){let i=this.bb.__offset(this.bb_pos,28);return i?this.bb.__vector_len(this.bb_pos+i):0}static startAttribute(i){i.startObject(13)}static addName(i,s){i.addFieldOffset(0,s,0)}static addDocString(i,s){i.addFieldOffset(1,s,0)}static addType(i,s){i.addFieldInt32(2,s,l.AttributeType.UNDEFINED)}static addF(i,s){i.addFieldFloat32(3,s,0)}static addI(i,s){i.addFieldInt64(4,s,BigInt("0"))}static addS(i,s){i.addFieldOffset(5,s,0)}static addT(i,s){i.addFieldOffset(6,s,0)}static addG(i,s){i.addFieldOffset(7,s,0)}static addFloats(i,s){i.addFieldOffset(8,s,0)}static createFloatsVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addFloat32(s[c]);return i.endVector()}static startFloatsVector(i,s){i.startVector(4,s,4)}static addInts(i,s){i.addFieldOffset(9,s,0)}static createIntsVector(i,s){i.startVector(8,s.length,8);for(let c=s.length-1;c>=0;c--)i.addInt64(s[c]);return i.endVector()}static startIntsVector(i,s){i.startVector(8,s,8)}static addStrings(i,s){i.addFieldOffset(10,s,0)}static createStringsVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addOffset(s[c]);return i.endVector()}static startStringsVector(i,s){i.startVector(4,s,4)}static addTensors(i,s){i.addFieldOffset(11,s,0)}static createTensorsVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addOffset(s[c]);return i.endVector()}static startTensorsVector(i,s){i.startVector(4,s,4)}static addGraphs(i,s){i.addFieldOffset(12,s,0)}static createGraphsVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addOffset(s[c]);return i.endVector()}static startGraphsVector(i,s){i.startVector(4,s,4)}static endAttribute(i){return i.endObject()}};e.Attribute=a}),l0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,p,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(p,a);(!i||("get"in i?!p.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return p[a]}}),Object.defineProperty(d,r,i)}:function(d,p,a,r){r===void 0&&(r=a),d[r]=p[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,p){Object.defineProperty(d,"default",{enumerable:!0,value:p})}:function(d,p){d.default=p}),o=e&&e.__importStar||(function(){var d=function(p){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(p)};return function(p){if(p&&p.__esModule)return p;var a={};if(p!=null)for(var r=d(p),i=0;i<r.length;i++)r[i]!=="default"&&t(a,p,r[i]);return n(a,p),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedKernelCreateInfos=void 0;var u=o(Pe()),l=class Rr{constructor(){this.bb=null,this.bb_pos=0}__init(p,a){return this.bb_pos=p,this.bb=a,this}static getRootAsDeprecatedKernelCreateInfos(p,a){return(a||new Rr).__init(p.readInt32(p.position())+p.position(),p)}static getSizePrefixedRootAsDeprecatedKernelCreateInfos(p,a){return p.setPosition(p.position()+u.SIZE_PREFIX_LENGTH),(a||new Rr).__init(p.readInt32(p.position())+p.position(),p)}nodeIndices(p){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readUint32(this.bb.__vector(this.bb_pos+a)+p*4):0}nodeIndicesLength(){let p=this.bb.__offset(this.bb_pos,4);return p?this.bb.__vector_len(this.bb_pos+p):0}nodeIndicesArray(){let p=this.bb.__offset(this.bb_pos,4);return p?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+p),this.bb.__vector_len(this.bb_pos+p)):null}kernelDefHashes(p){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readUint64(this.bb.__vector(this.bb_pos+a)+p*8):BigInt(0)}kernelDefHashesLength(){let p=this.bb.__offset(this.bb_pos,6);return p?this.bb.__vector_len(this.bb_pos+p):0}static startDeprecatedKernelCreateInfos(p){p.startObject(2)}static addNodeIndices(p,a){p.addFieldOffset(0,a,0)}static createNodeIndicesVector(p,a){p.startVector(4,a.length,4);for(let r=a.length-1;r>=0;r--)p.addInt32(a[r]);return p.endVector()}static startNodeIndicesVector(p,a){p.startVector(4,a,4)}static addKernelDefHashes(p,a){p.addFieldOffset(1,a,0)}static createKernelDefHashesVector(p,a){p.startVector(8,a.length,8);for(let r=a.length-1;r>=0;r--)p.addInt64(a[r]);return p.endVector()}static startKernelDefHashesVector(p,a){p.startVector(8,a,8)}static endDeprecatedKernelCreateInfos(p){return p.endObject()}static createDeprecatedKernelCreateInfos(p,a,r){return Rr.startDeprecatedKernelCreateInfos(p),Rr.addNodeIndices(p,a),Rr.addKernelDefHashes(p,r),Rr.endDeprecatedKernelCreateInfos(p)}};e.DeprecatedKernelCreateInfos=l}),Q3=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,p,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(p,a);(!i||("get"in i?!p.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return p[a]}}),Object.defineProperty(d,r,i)}:function(d,p,a,r){r===void 0&&(r=a),d[r]=p[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,p){Object.defineProperty(d,"default",{enumerable:!0,value:p})}:function(d,p){d.default=p}),o=e&&e.__importStar||(function(){var d=function(p){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(p)};return function(p){if(p&&p.__esModule)return p;var a={};if(p!=null)for(var r=d(p),i=0;i<r.length;i++)r[i]!=="default"&&t(a,p,r[i]);return n(a,p),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedNodeIndexAndKernelDefHash=void 0;var u=o(Pe()),l=class Br{constructor(){this.bb=null,this.bb_pos=0}__init(p,a){return this.bb_pos=p,this.bb=a,this}static getRootAsDeprecatedNodeIndexAndKernelDefHash(p,a){return(a||new Br).__init(p.readInt32(p.position())+p.position(),p)}static getSizePrefixedRootAsDeprecatedNodeIndexAndKernelDefHash(p,a){return p.setPosition(p.position()+u.SIZE_PREFIX_LENGTH),(a||new Br).__init(p.readInt32(p.position())+p.position(),p)}nodeIndex(){let p=this.bb.__offset(this.bb_pos,4);return p?this.bb.readUint32(this.bb_pos+p):0}kernelDefHash(){let p=this.bb.__offset(this.bb_pos,6);return p?this.bb.readUint64(this.bb_pos+p):BigInt("0")}static startDeprecatedNodeIndexAndKernelDefHash(p){p.startObject(2)}static addNodeIndex(p,a){p.addFieldInt32(0,a,0)}static addKernelDefHash(p,a){p.addFieldInt64(1,a,BigInt("0"))}static endDeprecatedNodeIndexAndKernelDefHash(p){return p.endObject()}static createDeprecatedNodeIndexAndKernelDefHash(p,a,r){return Br.startDeprecatedNodeIndexAndKernelDefHash(p),Br.addNodeIndex(p,a),Br.addKernelDefHash(p,r),Br.endDeprecatedNodeIndexAndKernelDefHash(p)}};e.DeprecatedNodeIndexAndKernelDefHash=l}),d0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSubGraphSessionState=void 0;var u=o(Pe()),l=p0(),d=class mu{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsDeprecatedSubGraphSessionState(a,r){return(r||new mu).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsDeprecatedSubGraphSessionState(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new mu).__init(a.readInt32(a.position())+a.position(),a)}graphId(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}sessionState(a){let r=this.bb.__offset(this.bb_pos,6);return r?(a||new l.DeprecatedSessionState).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startDeprecatedSubGraphSessionState(a){a.startObject(2)}static addGraphId(a,r){a.addFieldOffset(0,r,0)}static addSessionState(a,r){a.addFieldOffset(1,r,0)}static endDeprecatedSubGraphSessionState(a){let r=a.endObject();return a.requiredField(r,4),r}};e.DeprecatedSubGraphSessionState=d}),p0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var c=Object.getOwnPropertyDescriptor(r,i);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,c)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(s[s.length]=c);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),c=0;c<s.length;c++)s[c]!=="default"&&t(i,r,s[c]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSessionState=void 0;var u=o(Pe()),l=l0(),d=d0(),p=class Mr{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsDeprecatedSessionState(r,i){return(i||new Mr).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsDeprecatedSessionState(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Mr).__init(r.readInt32(r.position())+r.position(),r)}kernels(r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.DeprecatedKernelCreateInfos).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}subGraphSessionStates(r,i){let s=this.bb.__offset(this.bb_pos,6);return s?(i||new d.DeprecatedSubGraphSessionState).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+r*4),this.bb):null}subGraphSessionStatesLength(){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__vector_len(this.bb_pos+r):0}static startDeprecatedSessionState(r){r.startObject(2)}static addKernels(r,i){r.addFieldOffset(0,i,0)}static addSubGraphSessionStates(r,i){r.addFieldOffset(1,i,0)}static createSubGraphSessionStatesVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startSubGraphSessionStatesVector(r,i){r.startVector(4,i,4)}static endDeprecatedSessionState(r){return r.endObject()}static createDeprecatedSessionState(r,i,s){return Mr.startDeprecatedSessionState(r),Mr.addKernels(r,i),Mr.addSubGraphSessionStates(r,s),Mr.endDeprecatedSessionState(r)}};e.DeprecatedSessionState=p}),c0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrArgsEntry=void 0;var u=o(Pe()),l=Uy(),d=class Fr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsKernelTypeStrArgsEntry(a,r){return(r||new Fr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsKernelTypeStrArgsEntry(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Fr).__init(a.readInt32(a.position())+a.position(),a)}kernelTypeStr(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}args(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.ArgTypeAndIndex).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}argsLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}static startKernelTypeStrArgsEntry(a){a.startObject(2)}static addKernelTypeStr(a,r){a.addFieldOffset(0,r,0)}static addArgs(a,r){a.addFieldOffset(1,r,0)}static createArgsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startArgsVector(a,r){a.startVector(4,r,4)}static endKernelTypeStrArgsEntry(a){let r=a.endObject();return a.requiredField(r,4),r}static createKernelTypeStrArgsEntry(a,r,i){return Fr.startKernelTypeStrArgsEntry(a),Fr.addKernelTypeStr(a,r),Fr.addArgs(a,i),Fr.endKernelTypeStrArgsEntry(a)}};e.KernelTypeStrArgsEntry=d}),h0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OpIdKernelTypeStrArgsEntry=void 0;var u=o(Pe()),l=c0(),d=class jr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsOpIdKernelTypeStrArgsEntry(a,r){return(r||new jr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsOpIdKernelTypeStrArgsEntry(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new jr).__init(a.readInt32(a.position())+a.position(),a)}opId(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}kernelTypeStrArgs(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.KernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}kernelTypeStrArgsLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}static startOpIdKernelTypeStrArgsEntry(a){a.startObject(2)}static addOpId(a,r){a.addFieldOffset(0,r,0)}static addKernelTypeStrArgs(a,r){a.addFieldOffset(1,r,0)}static createKernelTypeStrArgsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startKernelTypeStrArgsVector(a,r){a.startVector(4,r,4)}static endOpIdKernelTypeStrArgsEntry(a){let r=a.endObject();return a.requiredField(r,4),r}static createOpIdKernelTypeStrArgsEntry(a,r,i){return jr.startOpIdKernelTypeStrArgsEntry(a),jr.addOpId(a,r),jr.addKernelTypeStrArgs(a,i),jr.endOpIdKernelTypeStrArgsEntry(a)}};e.OpIdKernelTypeStrArgsEntry=d}),f0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(p,i,s)}:function(p,a,r,i){i===void 0&&(i=r),p[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,a){Object.defineProperty(p,"default",{enumerable:!0,value:a})}:function(p,a){p.default=a}),o=e&&e.__importStar||(function(){var p=function(a){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},p(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=p(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrResolver=void 0;var u=o(Pe()),l=h0(),d=class bn{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsKernelTypeStrResolver(a,r){return(r||new bn).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsKernelTypeStrResolver(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new bn).__init(a.readInt32(a.position())+a.position(),a)}opKernelTypeStrArgs(a,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.OpIdKernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}opKernelTypeStrArgsLength(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__vector_len(this.bb_pos+a):0}static startKernelTypeStrResolver(a){a.startObject(1)}static addOpKernelTypeStrArgs(a,r){a.addFieldOffset(0,r,0)}static createOpKernelTypeStrArgsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startOpKernelTypeStrArgsVector(a,r){a.startVector(4,r,4)}static endKernelTypeStrResolver(a){return a.endObject()}static createKernelTypeStrResolver(a,r){return bn.startKernelTypeStrResolver(a),bn.addOpKernelTypeStrArgs(a,r),bn.endKernelTypeStrResolver(a)}};e.KernelTypeStrResolver=d}),m0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,p,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(p,a);(!i||("get"in i?!p.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return p[a]}}),Object.defineProperty(d,r,i)}:function(d,p,a,r){r===void 0&&(r=a),d[r]=p[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,p){Object.defineProperty(d,"default",{enumerable:!0,value:p})}:function(d,p){d.default=p}),o=e&&e.__importStar||(function(){var d=function(p){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(p)};return function(p){if(p&&p.__esModule)return p;var a={};if(p!=null)for(var r=d(p),i=0;i<r.length;i++)r[i]!=="default"&&t(a,p,r[i]);return n(a,p),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OperatorSetId=void 0;var u=o(Pe()),l=class Lr{constructor(){this.bb=null,this.bb_pos=0}__init(p,a){return this.bb_pos=p,this.bb=a,this}static getRootAsOperatorSetId(p,a){return(a||new Lr).__init(p.readInt32(p.position())+p.position(),p)}static getSizePrefixedRootAsOperatorSetId(p,a){return p.setPosition(p.position()+u.SIZE_PREFIX_LENGTH),(a||new Lr).__init(p.readInt32(p.position())+p.position(),p)}domain(p){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__string(this.bb_pos+a,p):null}version(){let p=this.bb.__offset(this.bb_pos,6);return p?this.bb.readInt64(this.bb_pos+p):BigInt("0")}static startOperatorSetId(p){p.startObject(2)}static addDomain(p,a){p.addFieldOffset(0,a,0)}static addVersion(p,a){p.addFieldInt64(1,a,BigInt("0"))}static endOperatorSetId(p){return p.endObject()}static createOperatorSetId(p,a,r){return Lr.startOperatorSetId(p),Lr.addDomain(p,a),Lr.addVersion(p,r),Lr.endOperatorSetId(p)}};e.OperatorSetId=l}),g0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,p,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(p,a);(!i||("get"in i?!p.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return p[a]}}),Object.defineProperty(d,r,i)}:function(d,p,a,r){r===void 0&&(r=a),d[r]=p[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,p){Object.defineProperty(d,"default",{enumerable:!0,value:p})}:function(d,p){d.default=p}),o=e&&e.__importStar||(function(){var d=function(p){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(p)};return function(p){if(p&&p.__esModule)return p;var a={};if(p!=null)for(var r=d(p),i=0;i<r.length;i++)r[i]!=="default"&&t(a,p,r[i]);return n(a,p),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.StringStringEntry=void 0;var u=o(Pe()),l=class Ur{constructor(){this.bb=null,this.bb_pos=0}__init(p,a){return this.bb_pos=p,this.bb=a,this}static getRootAsStringStringEntry(p,a){return(a||new Ur).__init(p.readInt32(p.position())+p.position(),p)}static getSizePrefixedRootAsStringStringEntry(p,a){return p.setPosition(p.position()+u.SIZE_PREFIX_LENGTH),(a||new Ur).__init(p.readInt32(p.position())+p.position(),p)}key(p){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__string(this.bb_pos+a,p):null}value(p){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__string(this.bb_pos+a,p):null}static startStringStringEntry(p){p.startObject(2)}static addKey(p,a){p.addFieldOffset(0,a,0)}static addValue(p,a){p.addFieldOffset(1,a,0)}static endStringStringEntry(p){return p.endObject()}static createStringStringEntry(p,a,r){return Ur.startStringStringEntry(p),Ur.addKey(p,a),Ur.addValue(p,r),Ur.endStringStringEntry(p)}};e.StringStringEntry=l}),b0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,i,s,c){c===void 0&&(c=s);var h=Object.getOwnPropertyDescriptor(i,s);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[s]}}),Object.defineProperty(r,c,h)}:function(r,i,s,c){c===void 0&&(c=s),r[c]=i[s]}),n=e&&e.__setModuleDefault||(Object.create?function(r,i){Object.defineProperty(r,"default",{enumerable:!0,value:i})}:function(r,i){r.default=i}),o=e&&e.__importStar||(function(){var r=function(i){return r=Object.getOwnPropertyNames||function(s){var c=[];for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(c[c.length]=h);return c},r(i)};return function(i){if(i&&i.__esModule)return i;var s={};if(i!=null)for(var c=r(i),h=0;h<c.length;h++)c[h]!=="default"&&t(s,i,c[h]);return n(s,i),s}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Model=void 0;var u=o(Pe()),l=ll(),d=m0(),p=g0(),a=class gu{constructor(){this.bb=null,this.bb_pos=0}__init(i,s){return this.bb_pos=i,this.bb=s,this}static getRootAsModel(i,s){return(s||new gu).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsModel(i,s){return i.setPosition(i.position()+u.SIZE_PREFIX_LENGTH),(s||new gu).__init(i.readInt32(i.position())+i.position(),i)}irVersion(){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}opsetImport(i,s){let c=this.bb.__offset(this.bb_pos,6);return c?(s||new d.OperatorSetId).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}opsetImportLength(){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__vector_len(this.bb_pos+i):0}producerName(i){let s=this.bb.__offset(this.bb_pos,8);return s?this.bb.__string(this.bb_pos+s,i):null}producerVersion(i){let s=this.bb.__offset(this.bb_pos,10);return s?this.bb.__string(this.bb_pos+s,i):null}domain(i){let s=this.bb.__offset(this.bb_pos,12);return s?this.bb.__string(this.bb_pos+s,i):null}modelVersion(){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}docString(i){let s=this.bb.__offset(this.bb_pos,16);return s?this.bb.__string(this.bb_pos+s,i):null}graph(i){let s=this.bb.__offset(this.bb_pos,18);return s?(i||new l.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}graphDocString(i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb_pos+s,i):null}metadataProps(i,s){let c=this.bb.__offset(this.bb_pos,22);return c?(s||new p.StringStringEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}metadataPropsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}static startModel(i){i.startObject(10)}static addIrVersion(i,s){i.addFieldInt64(0,s,BigInt("0"))}static addOpsetImport(i,s){i.addFieldOffset(1,s,0)}static createOpsetImportVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addOffset(s[c]);return i.endVector()}static startOpsetImportVector(i,s){i.startVector(4,s,4)}static addProducerName(i,s){i.addFieldOffset(2,s,0)}static addProducerVersion(i,s){i.addFieldOffset(3,s,0)}static addDomain(i,s){i.addFieldOffset(4,s,0)}static addModelVersion(i,s){i.addFieldInt64(5,s,BigInt("0"))}static addDocString(i,s){i.addFieldOffset(6,s,0)}static addGraph(i,s){i.addFieldOffset(7,s,0)}static addGraphDocString(i,s){i.addFieldOffset(8,s,0)}static addMetadataProps(i,s){i.addFieldOffset(9,s,0)}static createMetadataPropsVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addOffset(s[c]);return i.endVector()}static startMetadataPropsVector(i,s){i.startVector(4,s,4)}static endModel(i){return i.endObject()}};e.Model=a}),eI=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var c=Object.getOwnPropertyDescriptor(r,i);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,c)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(s[s.length]=c);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),c=0;c<s.length;c++)s[c]!=="default"&&t(i,r,s[c]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.InferenceSession=void 0;var u=o(Pe()),l=f0(),d=b0(),p=class bu{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsInferenceSession(r,i){return(i||new bu).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsInferenceSession(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new bu).__init(r.readInt32(r.position())+r.position(),r)}static bufferHasIdentifier(r){return r.__has_identifier("ORTM")}ortVersion(r){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,r):null}model(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new d.Model).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}kernelTypeStrResolver(r){let i=this.bb.__offset(this.bb_pos,10);return i?(r||new l.KernelTypeStrResolver).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startInferenceSession(r){r.startObject(4)}static addOrtVersion(r,i){r.addFieldOffset(0,i,0)}static addModel(r,i){r.addFieldOffset(1,i,0)}static addKernelTypeStrResolver(r,i){r.addFieldOffset(3,i,0)}static endInferenceSession(r){return r.endObject()}static finishInferenceSessionBuffer(r,i){r.finish(i,"ORTM")}static finishSizePrefixedInferenceSessionBuffer(r,i){r.finish(i,"ORTM",!0)}};e.InferenceSession=p}),tI,rI,yu,Et,nI,iI,oI,aI,sI,uI,lI,dI,y0,_0,pI,cI,hI,fI,w0,mI,gI,bI,yI,_I,wI,vI,xI,$I,TI,II,SI,OI,so,v0,EI,x0,AI,PI=C(()=>{"use strict";tI=de(Ry()),rI=de(Uy()),yu=de(u0()),Et=de(Vy()),nI=de(l0()),iI=de(Q3()),oI=de(p0()),aI=de(d0()),sI=de(n0()),uI=de(r0()),lI=de(t0()),dI=de(Wy()),y0=de(ll()),_0=de(eI()),pI=de(c0()),cI=de(f0()),hI=de(Qy()),fI=de(b0()),w0=de(Gy()),mI=de(Hy()),gI=de(qy()),bI=de(Ky()),yI=de(h0()),_I=de(m0()),wI=de(Xy()),vI=de(Zy()),xI=de(Yy()),$I=de(e0()),TI=de(i0()),II=de(Jy()),SI=de(g0()),OI=de(So()),so=de(Io()),v0=de(o0()),EI=de(Oo()),x0=de(a0()),AI=de(s0())}),Eo=C(()=>{"use strict";PI()}),kI=ne((e,t)=>{"use strict";t.exports=n;function n(o,u){for(var l=new Array(arguments.length-1),d=0,p=2,a=!0;p<arguments.length;)l[d++]=arguments[p++];return new Promise(function(r,i){l[d]=function(s){if(a)if(a=!1,s)i(s);else{for(var c=new Array(arguments.length-1),h=0;h<c.length;)c[h++]=arguments[h];r.apply(null,c)}};try{o.apply(u||null,l)}catch(s){a&&(a=!1,i(s))}})}}),DI=ne(e=>{"use strict";var t=e;t.length=function(d){var p=d.length;if(!p)return 0;for(var a=0;--p%4>1&&d.charAt(p)==="=";)++a;return Math.ceil(d.length*3)/4-a};var n=new Array(64),o=new Array(123);for(u=0;u<64;)o[n[u]=u<26?u+65:u<52?u+71:u<62?u-4:u-59|43]=u++;var u;t.encode=function(d,p,a){for(var r=null,i=[],s=0,c=0,h;p<a;){var m=d[p++];switch(c){case 0:i[s++]=n[m>>2],h=(m&3)<<4,c=1;break;case 1:i[s++]=n[h|m>>4],h=(m&15)<<2,c=2;break;case 2:i[s++]=n[h|m>>6],i[s++]=n[m&63],c=0;break}s>8191&&((r||(r=[])).push(String.fromCharCode.apply(String,i)),s=0)}return c&&(i[s++]=n[h],i[s++]=61,c===1&&(i[s++]=61)),r?(s&&r.push(String.fromCharCode.apply(String,i.slice(0,s))),r.join("")):String.fromCharCode.apply(String,i.slice(0,s))};var l="invalid encoding";t.decode=function(d,p,a){for(var r=a,i=0,s,c=0;c<d.length;){var h=d.charCodeAt(c++);if(h===61&&i>1)break;if((h=o[h])===void 0)throw Error(l);switch(i){case 0:s=h,i=1;break;case 1:p[a++]=s<<2|(h&48)>>4,s=h,i=2;break;case 2:p[a++]=(s&15)<<4|(h&60)>>2,s=h,i=3;break;case 3:p[a++]=(s&3)<<6|h,i=0;break}}if(i===1)throw Error(l);return a-r},t.test=function(d){return/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(d)}}),CI=ne((e,t)=>{"use strict";t.exports=n;function n(){this._listeners=Object.create(null)}n.prototype.on=function(o,u,l){return(this._listeners[o]||(this._listeners[o]=[])).push({fn:u,ctx:l||this}),this},n.prototype.off=function(o,u){if(o===void 0)this._listeners=Object.create(null);else if(u===void 0)this._listeners[o]=[];else{var l=this._listeners[o];if(!l)return this;for(var d=0;d<l.length;)l[d].fn===u?l.splice(d,1):++d}return this},n.prototype.emit=function(o){var u=this._listeners[o];if(u){for(var l=[],d=1;d<arguments.length;)l.push(arguments[d++]);for(d=0;d<u.length;)u[d].fn.apply(u[d++].ctx,l)}return this}}),NI=ne((e,t)=>{"use strict";t.exports=n(n);function n(p){return typeof Float32Array<"u"?(function(){var a=new Float32Array([-0]),r=new Uint8Array(a.buffer),i=r[3]===128;function s(b,x,$){a[0]=b,x[$]=r[0],x[$+1]=r[1],x[$+2]=r[2],x[$+3]=r[3]}function c(b,x,$){a[0]=b,x[$]=r[3],x[$+1]=r[2],x[$+2]=r[1],x[$+3]=r[0]}p.writeFloatLE=i?s:c,p.writeFloatBE=i?c:s;function h(b,x){return r[0]=b[x],r[1]=b[x+1],r[2]=b[x+2],r[3]=b[x+3],a[0]}function m(b,x){return r[3]=b[x],r[2]=b[x+1],r[1]=b[x+2],r[0]=b[x+3],a[0]}p.readFloatLE=i?h:m,p.readFloatBE=i?m:h})():(function(){function a(i,s,c,h){var m=s<0?1:0;if(m&&(s=-s),s===0)i(1/s>0?0:2147483648,c,h);else if(isNaN(s))i(2143289344,c,h);else if(s>34028234663852886e22)i((m<<31|2139095040)>>>0,c,h);else if(s<11754943508222875e-54)i((m<<31|Math.round(s/1401298464324817e-60))>>>0,c,h);else{var b=Math.floor(Math.log(s)/Math.LN2),x=Math.round(s*Math.pow(2,-b)*8388608)&8388607;i((m<<31|b+127<<23|x)>>>0,c,h)}}p.writeFloatLE=a.bind(null,o),p.writeFloatBE=a.bind(null,u);function r(i,s,c){var h=i(s,c),m=(h>>31)*2+1,b=h>>>23&255,x=h&8388607;return b===255?x?NaN:m*(1/0):b===0?m*1401298464324817e-60*x:m*Math.pow(2,b-150)*(x+8388608)}p.readFloatLE=r.bind(null,l),p.readFloatBE=r.bind(null,d)})(),typeof Float64Array<"u"?(function(){var a=new Float64Array([-0]),r=new Uint8Array(a.buffer),i=r[7]===128;function s(b,x,$){a[0]=b,x[$]=r[0],x[$+1]=r[1],x[$+2]=r[2],x[$+3]=r[3],x[$+4]=r[4],x[$+5]=r[5],x[$+6]=r[6],x[$+7]=r[7]}function c(b,x,$){a[0]=b,x[$]=r[7],x[$+1]=r[6],x[$+2]=r[5],x[$+3]=r[4],x[$+4]=r[3],x[$+5]=r[2],x[$+6]=r[1],x[$+7]=r[0]}p.writeDoubleLE=i?s:c,p.writeDoubleBE=i?c:s;function h(b,x){return r[0]=b[x],r[1]=b[x+1],r[2]=b[x+2],r[3]=b[x+3],r[4]=b[x+4],r[5]=b[x+5],r[6]=b[x+6],r[7]=b[x+7],a[0]}function m(b,x){return r[7]=b[x],r[6]=b[x+1],r[5]=b[x+2],r[4]=b[x+3],r[3]=b[x+4],r[2]=b[x+5],r[1]=b[x+6],r[0]=b[x+7],a[0]}p.readDoubleLE=i?h:m,p.readDoubleBE=i?m:h})():(function(){function a(i,s,c,h,m,b){var x=h<0?1:0;if(x&&(h=-h),h===0)i(0,m,b+s),i(1/h>0?0:2147483648,m,b+c);else if(isNaN(h))i(0,m,b+s),i(2146959360,m,b+c);else if(h>17976931348623157e292)i(0,m,b+s),i((x<<31|2146435072)>>>0,m,b+c);else{var $;if(h<22250738585072014e-324)$=h/5e-324,i($>>>0,m,b+s),i((x<<31|$/4294967296)>>>0,m,b+c);else{var _=Math.floor(Math.log(h)/Math.LN2);_===1024&&(_=1023),$=h*Math.pow(2,-_),i($*4503599627370496>>>0,m,b+s),i((x<<31|_+1023<<20|$*1048576&1048575)>>>0,m,b+c)}}}p.writeDoubleLE=a.bind(null,o,0,4),p.writeDoubleBE=a.bind(null,u,4,0);function r(i,s,c,h,m){var b=i(h,m+s),x=i(h,m+c),$=(x>>31)*2+1,_=x>>>20&2047,S=4294967296*(x&1048575)+b;return _===2047?S?NaN:$*(1/0):_===0?$*5e-324*S:$*Math.pow(2,_-1075)*(S+4503599627370496)}p.readDoubleLE=r.bind(null,l,0,4),p.readDoubleBE=r.bind(null,d,4,0)})(),p}function o(p,a,r){a[r]=p&255,a[r+1]=p>>>8&255,a[r+2]=p>>>16&255,a[r+3]=p>>>24}function u(p,a,r){a[r]=p>>>24,a[r+1]=p>>>16&255,a[r+2]=p>>>8&255,a[r+3]=p&255}function l(p,a){return(p[a]|p[a+1]<<8|p[a+2]<<16|p[a+3]<<24)>>>0}function d(p,a){return(p[a]<<24|p[a+1]<<16|p[a+2]<<8|p[a+3])>>>0}}),zI=ne((e,t)=>{"use strict";t.exports=n;function n(o){try{if(typeof eu!="function")return null;var u=eu(o);return u&&(u.length||Object.keys(u).length)?u:null}catch{return null}}}),RI=ne(e=>{"use strict";var t=e,n="\uFFFD";t.length=function(o){for(var u=0,l=0,d=0;d<o.length;++d)l=o.charCodeAt(d),l<128?u+=1:l<2048?u+=2:(l&64512)===55296&&(o.charCodeAt(d+1)&64512)===56320?(++d,u+=4):u+=3;return u},t.read=function(o,u,l){if(l-u<1)return"";for(var d="",p=u;p<l;){var a=o[p++];if(a<=127)d+=String.fromCharCode(a);else if(a>=192&&a<224){var r=(a&31)<<6|o[p++]&63;d+=r>=128?String.fromCharCode(r):n}else if(a>=224&&a<240){var i=(a&15)<<12|(o[p++]&63)<<6|o[p++]&63;d+=i>=2048?String.fromCharCode(i):n}else if(a>=240){var s=(a&7)<<18|(o[p++]&63)<<12|(o[p++]&63)<<6|o[p++]&63;s<65536||s>1114111?d+=n:(s-=65536,d+=String.fromCharCode(55296+(s>>10)),d+=String.fromCharCode(56320+(s&1023)))}}return d},t.write=function(o,u,l){for(var d=l,p,a,r=0;r<o.length;++r)p=o.charCodeAt(r),p<128?u[l++]=p:p<2048?(u[l++]=p>>6|192,u[l++]=p&63|128):(p&64512)===55296&&((a=o.charCodeAt(r+1))&64512)===56320?(p=65536+((p&1023)<<10)+(a&1023),++r,u[l++]=p>>18|240,u[l++]=p>>12&63|128,u[l++]=p>>6&63|128,u[l++]=p&63|128):(u[l++]=p>>12|224,u[l++]=p>>6&63|128,u[l++]=p&63|128);return l-d}}),BI=ne((e,t)=>{"use strict";t.exports=n;function n(o,u,l){var d=l||8192,p=d>>>1,a=null,r=d;return function(i){if(i<1||i>p)return o(i);r+i>d&&(a=o(d),r=0);var s=u.call(a,r,r+=i);return r&7&&(r=(r|7)+1),s}}}),MI=ne((e,t)=>{"use strict";t.exports=o;var n=nn();function o(p,a){this.lo=p>>>0,this.hi=a>>>0}var u=o.zero=new o(0,0);u.toNumber=function(){return 0},u.zzEncode=u.zzDecode=function(){return this},u.length=function(){return 1};var l=o.zeroHash="\0\0\0\0\0\0\0\0";o.fromNumber=function(p){if(p===0)return u;var a=p<0;a&&(p=-p);var r=p>>>0,i=(p-r)/4294967296>>>0;return a&&(i=~i>>>0,r=~r>>>0,++r>4294967295&&(r=0,++i>4294967295&&(i=0))),new o(r,i)},o.from=function(p){if(typeof p=="number")return o.fromNumber(p);if(n.isString(p))if(n.Long)p=n.Long.fromString(p);else return o.fromNumber(parseInt(p,10));return p.low||p.high?new o(p.low>>>0,p.high>>>0):u},o.prototype.toNumber=function(p){if(!p&&this.hi>>>31){var a=~this.lo+1>>>0,r=~this.hi>>>0;return a||(r=r+1>>>0),-(a+r*4294967296)}return this.lo+this.hi*4294967296},o.prototype.toLong=function(p){return n.Long?new n.Long(this.lo|0,this.hi|0,!!p):{low:this.lo|0,high:this.hi|0,unsigned:!!p}};var d=String.prototype.charCodeAt;o.fromHash=function(p){return p===l?u:new o((d.call(p,0)|d.call(p,1)<<8|d.call(p,2)<<16|d.call(p,3)<<24)>>>0,(d.call(p,4)|d.call(p,5)<<8|d.call(p,6)<<16|d.call(p,7)<<24)>>>0)},o.prototype.toHash=function(){return String.fromCharCode(this.lo&255,this.lo>>>8&255,this.lo>>>16&255,this.lo>>>24,this.hi&255,this.hi>>>8&255,this.hi>>>16&255,this.hi>>>24)},o.prototype.zzEncode=function(){var p=this.hi>>31;return this.hi=((this.hi<<1|this.lo>>>31)^p)>>>0,this.lo=(this.lo<<1^p)>>>0,this},o.prototype.zzDecode=function(){var p=-(this.lo&1);return this.lo=((this.lo>>>1|this.hi<<31)^p)>>>0,this.hi=(this.hi>>>1^p)>>>0,this},o.prototype.length=function(){var p=this.lo,a=(this.lo>>>28|this.hi<<4)>>>0,r=this.hi>>>24;return r===0?a===0?p<16384?p<128?1:2:p<2097152?3:4:a<16384?a<128?5:6:a<2097152?7:8:r<128?9:10}}),FI=ne((e,t)=>{(function(n,o){function u(l){return l.default||l}typeof define=="function"&&define.amd?define([],function(){var l={};return o(l),u(l)}):typeof e=="object"?(o(e),typeof t=="object"&&(t.exports=u(e))):(function(){var l={};o(l),n.Long=u(l)})()})(typeof globalThis<"u"?globalThis:typeof self<"u"?self:e,function(n){"use strict";Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o=null;try{o=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function u(v,N,L){this.low=v|0,this.high=N|0,this.unsigned=!!L}u.prototype.__isLong__,Object.defineProperty(u.prototype,"__isLong__",{value:!0});function l(v){return(v&&v.__isLong__)===!0}function d(v){var N=Math.clz32(v&-v);return v?31-N:N}u.isLong=l;var p={},a={};function r(v,N){var L,X,W;return N?(v>>>=0,(W=0<=v&&v<256)&&(X=a[v],X)?X:(L=s(v,0,!0),W&&(a[v]=L),L)):(v|=0,(W=-128<=v&&v<128)&&(X=p[v],X)?X:(L=s(v,v<0?-1:0,!1),W&&(p[v]=L),L))}u.fromInt=r;function i(v,N){if(isNaN(v))return N?P:E;if(N){if(v<0)return P;if(v>=_)return ee}else{if(v<=-S)return V;if(v+1>=S)return G}return v<0?i(-v,N).neg():s(v%$|0,v/$|0,N)}u.fromNumber=i;function s(v,N,L){return new u(v,N,L)}u.fromBits=s;var c=Math.pow;function h(v,N,L){if(v.length===0)throw Error("empty string");if(typeof N=="number"?(L=N,N=!1):N=!!N,v==="NaN"||v==="Infinity"||v==="+Infinity"||v==="-Infinity")return N?P:E;if(L=L||10,L<2||36<L)throw RangeError("radix");var X;if((X=v.indexOf("-"))>0)throw Error("interior hyphen");if(X===0)return h(v.substring(1),N,L).neg();for(var W=i(c(L,8)),te=E,F=0;F<v.length;F+=8){var J=Math.min(8,v.length-F),K=parseInt(v.substring(F,F+J),L);if(J<8){var q=i(c(L,J));te=te.mul(q).add(i(K))}else te=te.mul(W),te=te.add(i(K))}return te.unsigned=N,te}u.fromString=h;function m(v,N){return typeof v=="number"?i(v,N):typeof v=="string"?h(v,N):s(v.low,v.high,typeof N=="boolean"?N:v.unsigned)}u.fromValue=m;var b=65536,x=1<<24,$=b*b,_=$*$,S=_/2,O=r(x),E=r(0);u.ZERO=E;var P=r(0,!0);u.UZERO=P;var k=r(1);u.ONE=k;var I=r(1,!0);u.UONE=I;var j=r(-1);u.NEG_ONE=j;var G=s(-1,2147483647,!1);u.MAX_VALUE=G;var ee=s(-1,-1,!0);u.MAX_UNSIGNED_VALUE=ee;var V=s(0,-2147483648,!1);u.MIN_VALUE=V;var D=u.prototype;D.toInt=function(){return this.unsigned?this.low>>>0:this.low},D.toNumber=function(){return this.unsigned?(this.high>>>0)*$+(this.low>>>0):this.high*$+(this.low>>>0)},D.toString=function(v){if(v=v||10,v<2||36<v)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(V)){var N=i(v),L=this.div(N),X=L.mul(N).sub(this);return L.toString(v)+X.toInt().toString(v)}else return"-"+this.neg().toString(v);for(var W=i(c(v,6),this.unsigned),te=this,F="";;){var J=te.div(W),K=te.sub(J.mul(W)).toInt()>>>0,q=K.toString(v);if(te=J,te.isZero())return q+F;for(;q.length<6;)q="0"+q;F=""+q+F}},D.getHighBits=function(){return this.high},D.getHighBitsUnsigned=function(){return this.high>>>0},D.getLowBits=function(){return this.low},D.getLowBitsUnsigned=function(){return this.low>>>0},D.getNumBitsAbs=function(){if(this.isNegative())return this.eq(V)?64:this.neg().getNumBitsAbs();for(var v=this.high!=0?this.high:this.low,N=31;N>0&&(v&1<<N)==0;N--);return this.high!=0?N+33:N+1},D.isSafeInteger=function(){var v=this.high>>21;return v?this.unsigned?!1:v===-1&&!(this.low===0&&this.high===-2097152):!0},D.isZero=function(){return this.high===0&&this.low===0},D.eqz=D.isZero,D.isNegative=function(){return!this.unsigned&&this.high<0},D.isPositive=function(){return this.unsigned||this.high>=0},D.isOdd=function(){return(this.low&1)===1},D.isEven=function(){return(this.low&1)===0},D.equals=function(v){return l(v)||(v=m(v)),this.unsigned!==v.unsigned&&this.high>>>31===1&&v.high>>>31===1?!1:this.high===v.high&&this.low===v.low},D.eq=D.equals,D.notEquals=function(v){return!this.eq(v)},D.neq=D.notEquals,D.ne=D.notEquals,D.lessThan=function(v){return this.comp(v)<0},D.lt=D.lessThan,D.lessThanOrEqual=function(v){return this.comp(v)<=0},D.lte=D.lessThanOrEqual,D.le=D.lessThanOrEqual,D.greaterThan=function(v){return this.comp(v)>0},D.gt=D.greaterThan,D.greaterThanOrEqual=function(v){return this.comp(v)>=0},D.gte=D.greaterThanOrEqual,D.ge=D.greaterThanOrEqual,D.compare=function(v){if(l(v)||(v=m(v)),this.eq(v))return 0;var N=this.isNegative(),L=v.isNegative();return N&&!L?-1:!N&&L?1:this.unsigned?v.high>>>0>this.high>>>0||v.high===this.high&&v.low>>>0>this.low>>>0?-1:1:this.sub(v).isNegative()?-1:1},D.comp=D.compare,D.negate=function(){return!this.unsigned&&this.eq(V)?V:this.not().add(k)},D.neg=D.negate,D.add=function(v){l(v)||(v=m(v));var N=this.high>>>16,L=this.high&65535,X=this.low>>>16,W=this.low&65535,te=v.high>>>16,F=v.high&65535,J=v.low>>>16,K=v.low&65535,q=0,be=0,we=0,ye=0;return ye+=W+K,we+=ye>>>16,ye&=65535,we+=X+J,be+=we>>>16,we&=65535,be+=L+F,q+=be>>>16,be&=65535,q+=N+te,q&=65535,s(we<<16|ye,q<<16|be,this.unsigned)},D.subtract=function(v){return l(v)||(v=m(v)),this.add(v.neg())},D.sub=D.subtract,D.multiply=function(v){if(this.isZero())return this;if(l(v)||(v=m(v)),o){var N=o.mul(this.low,this.high,v.low,v.high);return s(N,o.get_high(),this.unsigned)}if(v.isZero())return this.unsigned?P:E;if(this.eq(V))return v.isOdd()?V:E;if(v.eq(V))return this.isOdd()?V:E;if(this.isNegative())return v.isNegative()?this.neg().mul(v.neg()):this.neg().mul(v).neg();if(v.isNegative())return this.mul(v.neg()).neg();if(this.lt(O)&&v.lt(O))return i(this.toNumber()*v.toNumber(),this.unsigned);var L=this.high>>>16,X=this.high&65535,W=this.low>>>16,te=this.low&65535,F=v.high>>>16,J=v.high&65535,K=v.low>>>16,q=v.low&65535,be=0,we=0,ye=0,Ve=0;return Ve+=te*q,ye+=Ve>>>16,Ve&=65535,ye+=W*q,we+=ye>>>16,ye&=65535,ye+=te*K,we+=ye>>>16,ye&=65535,we+=X*q,be+=we>>>16,we&=65535,we+=W*K,be+=we>>>16,we&=65535,we+=te*J,be+=we>>>16,we&=65535,be+=L*q+X*K+W*J+te*F,be&=65535,s(ye<<16|Ve,be<<16|we,this.unsigned)},D.mul=D.multiply,D.divide=function(v){if(l(v)||(v=m(v)),v.isZero())throw Error("division by zero");if(o){if(!this.unsigned&&this.high===-2147483648&&v.low===-1&&v.high===-1)return this;var N=(this.unsigned?o.div_u:o.div_s)(this.low,this.high,v.low,v.high);return s(N,o.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?P:E;var L,X,W;if(this.unsigned){if(v.unsigned||(v=v.toUnsigned()),v.gt(this))return P;if(v.gt(this.shru(1)))return I;W=P}else{if(this.eq(V)){if(v.eq(k)||v.eq(j))return V;if(v.eq(V))return k;var te=this.shr(1);return L=te.div(v).shl(1),L.eq(E)?v.isNegative()?k:j:(X=this.sub(v.mul(L)),W=L.add(X.div(v)),W)}else if(v.eq(V))return this.unsigned?P:E;if(this.isNegative())return v.isNegative()?this.neg().div(v.neg()):this.neg().div(v).neg();if(v.isNegative())return this.div(v.neg()).neg();W=E}for(X=this;X.gte(v);){L=Math.max(1,Math.floor(X.toNumber()/v.toNumber()));for(var F=Math.ceil(Math.log(L)/Math.LN2),J=F<=48?1:c(2,F-48),K=i(L),q=K.mul(v);q.isNegative()||q.gt(X);)L-=J,K=i(L,this.unsigned),q=K.mul(v);K.isZero()&&(K=k),W=W.add(K),X=X.sub(q)}return W},D.div=D.divide,D.modulo=function(v){if(l(v)||(v=m(v)),o){var N=(this.unsigned?o.rem_u:o.rem_s)(this.low,this.high,v.low,v.high);return s(N,o.get_high(),this.unsigned)}return this.sub(this.div(v).mul(v))},D.mod=D.modulo,D.rem=D.modulo,D.not=function(){return s(~this.low,~this.high,this.unsigned)},D.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},D.clz=D.countLeadingZeros,D.countTrailingZeros=function(){return this.low?d(this.low):d(this.high)+32},D.ctz=D.countTrailingZeros,D.and=function(v){return l(v)||(v=m(v)),s(this.low&v.low,this.high&v.high,this.unsigned)},D.or=function(v){return l(v)||(v=m(v)),s(this.low|v.low,this.high|v.high,this.unsigned)},D.xor=function(v){return l(v)||(v=m(v)),s(this.low^v.low,this.high^v.high,this.unsigned)},D.shiftLeft=function(v){return l(v)&&(v=v.toInt()),(v&=63)===0?this:v<32?s(this.low<<v,this.high<<v|this.low>>>32-v,this.unsigned):s(0,this.low<<v-32,this.unsigned)},D.shl=D.shiftLeft,D.shiftRight=function(v){return l(v)&&(v=v.toInt()),(v&=63)===0?this:v<32?s(this.low>>>v|this.high<<32-v,this.high>>v,this.unsigned):s(this.high>>v-32,this.high>=0?0:-1,this.unsigned)},D.shr=D.shiftRight,D.shiftRightUnsigned=function(v){return l(v)&&(v=v.toInt()),(v&=63)===0?this:v<32?s(this.low>>>v|this.high<<32-v,this.high>>>v,this.unsigned):v===32?s(this.high,0,this.unsigned):s(this.high>>>v-32,0,this.unsigned)},D.shru=D.shiftRightUnsigned,D.shr_u=D.shiftRightUnsigned,D.rotateLeft=function(v){var N;return l(v)&&(v=v.toInt()),(v&=63)===0?this:v===32?s(this.high,this.low,this.unsigned):v<32?(N=32-v,s(this.low<<v|this.high>>>N,this.high<<v|this.low>>>N,this.unsigned)):(v-=32,N=32-v,s(this.high<<v|this.low>>>N,this.low<<v|this.high>>>N,this.unsigned))},D.rotl=D.rotateLeft,D.rotateRight=function(v){var N;return l(v)&&(v=v.toInt()),(v&=63)===0?this:v===32?s(this.high,this.low,this.unsigned):v<32?(N=32-v,s(this.high<<N|this.low>>>v,this.low<<N|this.high>>>v,this.unsigned)):(v-=32,N=32-v,s(this.low<<N|this.high>>>v,this.high<<N|this.low>>>v,this.unsigned))},D.rotr=D.rotateRight,D.toSigned=function(){return this.unsigned?s(this.low,this.high,!1):this},D.toUnsigned=function(){return this.unsigned?this:s(this.low,this.high,!0)},D.toBytes=function(v){return v?this.toBytesLE():this.toBytesBE()},D.toBytesLE=function(){var v=this.high,N=this.low;return[N&255,N>>>8&255,N>>>16&255,N>>>24,v&255,v>>>8&255,v>>>16&255,v>>>24]},D.toBytesBE=function(){var v=this.high,N=this.low;return[v>>>24,v>>>16&255,v>>>8&255,v&255,N>>>24,N>>>16&255,N>>>8&255,N&255]},u.fromBytes=function(v,N,L){return L?u.fromBytesLE(v,N):u.fromBytesBE(v,N)},u.fromBytesLE=function(v,N){return new u(v[0]|v[1]<<8|v[2]<<16|v[3]<<24,v[4]|v[5]<<8|v[6]<<16|v[7]<<24,N)},u.fromBytesBE=function(v,N){return new u(v[4]<<24|v[5]<<16|v[6]<<8|v[7],v[0]<<24|v[1]<<16|v[2]<<8|v[3],N)},typeof BigInt=="function"&&(u.fromBigInt=function(v,N){var L=Number(BigInt.asIntN(32,v)),X=Number(BigInt.asIntN(32,v>>BigInt(32)));return s(L,X,N)},u.fromValue=function(v,N){return typeof v=="bigint"?u.fromBigInt(v,N):m(v,N)},D.toBigInt=function(){var v=BigInt(this.low>>>0),N=BigInt(this.unsigned?this.high>>>0:this.high);return N<<BigInt(32)|v});var se=n.default=u})}),nn=ne(e=>{"use strict";var t=e;t.asPromise=kI(),t.base64=DI(),t.EventEmitter=CI(),t.float=NI(),t.inquire=zI(),t.utf8=RI(),t.pool=BI(),t.LongBits=MI();function n(l){return l==="__proto__"||l==="prototype"||l==="constructor"}t.isUnsafeProperty=n,t.isNode=!!(typeof global<"u"&&global&&global.process&&global.process.versions&&global.process.versions.node),t.global=t.isNode&&global||typeof window<"u"&&window||typeof self<"u"&&self||e,t.emptyArray=Object.freeze?Object.freeze([]):[],t.emptyObject=Object.freeze?Object.freeze({}):{},t.isInteger=Number.isInteger||function(l){return typeof l=="number"&&isFinite(l)&&Math.floor(l)===l},t.isString=function(l){return typeof l=="string"||l instanceof String},t.isObject=function(l){return l&&typeof l=="object"},t.isset=t.isSet=function(l,d){var p=l[d];return p!=null&&Object.hasOwnProperty.call(l,d)?typeof p!="object"||(Array.isArray(p)?p.length:Object.keys(p).length)>0:!1},t.Buffer=(function(){try{var l=t.global.Buffer;return l.prototype.utf8Write?l:null}catch{return null}})(),t._Buffer_from=null,t._Buffer_allocUnsafe=null,t.newBuffer=function(l){return typeof l=="number"?t.Buffer?t._Buffer_allocUnsafe(l):new t.Array(l):t.Buffer?t._Buffer_from(l):typeof Uint8Array>"u"?l:new Uint8Array(l)},t.Array=typeof Uint8Array<"u"?Uint8Array:Array,t.Long=t.global.dcodeIO&&t.global.dcodeIO.Long||t.global.Long||(function(){try{var l=FI();return l&&l.isLong?l:null}catch{return null}})(),t.key2Re=/^true|false|0|1$/,t.key32Re=/^-?(?:0|[1-9][0-9]*)$/,t.key64Re=/^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/,t.longToHash=function(l){return l?t.LongBits.from(l).toHash():t.LongBits.zeroHash},t.longFromHash=function(l,d){var p=t.LongBits.fromHash(l);return t.Long?t.Long.fromBits(p.lo,p.hi,d):p.toNumber(!!d)};function o(l){var d=typeof arguments[arguments.length-1]=="boolean",p=d?arguments.length-1:arguments.length;d=d&&arguments[arguments.length-1];for(var a=1;a<p;++a){var r=arguments[a];if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)!n(i[s])&&(l[i[s]]===void 0||!d)&&(l[i[s]]=r[i[s]])}return l}t.merge=o,t.nestingLimit=32,t.recursionLimit=100,t.makeProp=function(l,d){Object.defineProperty(l,d,{enumerable:!0,configurable:!0,writable:!0})},t.lcFirst=function(l){return l.charAt(0).toLowerCase()+l.substring(1)};function u(l){function d(p,a){if(!(this instanceof d))return new d(p,a);Object.defineProperty(this,"message",{get:function(){return p}}),Error.captureStackTrace?Error.captureStackTrace(this,d):Object.defineProperty(this,"stack",{value:new Error().stack||""}),a&&o(this,a)}return d.prototype=Object.create(Error.prototype,{constructor:{value:d,writable:!0,enumerable:!1,configurable:!0},name:{get:function(){return l},set:void 0,enumerable:!1,configurable:!0},toString:{value:function(){return this.name+": "+this.message},writable:!0,enumerable:!1,configurable:!0}}),d}t.newError=u,t.ProtocolError=u("ProtocolError"),t.oneOfGetter=function(l){for(var d={},p=0;p<l.length;++p)d[l[p]]=1;return function(){for(var a=Object.keys(this),r=a.length-1;r>-1;--r)if(d[a[r]]===1&&this[a[r]]!==void 0&&this[a[r]]!==null)return a[r]}},t.oneOfSetter=function(l){return function(d){for(var p=0;p<l.length;++p)l[p]!==d&&delete this[l[p]]}},t.toJSONOptions={longs:String,enums:String,bytes:String,json:!0},t._configure=function(){var l=t.Buffer;if(!l){t._Buffer_from=t._Buffer_allocUnsafe=null;return}t._Buffer_from=l.from!==Uint8Array.from&&l.from||function(d,p){return new l(d,p)},t._Buffer_allocUnsafe=l.allocUnsafe||function(d){return new l(d)}}}),$0=ne((e,t)=>{"use strict";t.exports=i;var n=nn(),o,u=n.LongBits,l=n.base64,d=n.utf8;function p(_,S,O){this.fn=_,this.len=S,this.next=void 0,this.val=O}function a(){}function r(_){this.head=_.head,this.tail=_.tail,this.len=_.len,this.next=_.states}function i(){this.len=0,this.head=new p(a,0,0),this.tail=this.head,this.states=null}var s=function(){return n.Buffer?function(){return(i.create=function(){return new o})()}:function(){return new i}};i.create=s(),i.alloc=function(_){return new n.Array(_)},n.Array!==Array&&(i.alloc=n.pool(i.alloc,n.Array.prototype.subarray)),i.prototype._push=function(_,S,O){return this.tail=this.tail.next=new p(_,S,O),this.len+=S,this};function c(_,S,O){S[O]=_&255}function h(_,S,O){for(;_>127;)S[O++]=_&127|128,_>>>=7;S[O]=_}function m(_,S){this.len=_,this.next=void 0,this.val=S}m.prototype=Object.create(p.prototype),m.prototype.fn=h,i.prototype.uint32=function(_){return this.len+=(this.tail=this.tail.next=new m((_=_>>>0)<128?1:_<16384?2:_<2097152?3:_<268435456?4:5,_)).len,this},i.prototype.int32=function(_){return(_|=0)<0?this._push(b,10,u.fromNumber(_)):this.uint32(_)},i.prototype.sint32=function(_){return this.uint32((_<<1^_>>31)>>>0)};function b(_,S,O){for(var E=_.lo,P=_.hi;P;)S[O++]=E&127|128,E=(E>>>7|P<<25)>>>0,P>>>=7;for(;E>127;)S[O++]=E&127|128,E=E>>>7;S[O++]=E}i.prototype.uint64=function(_){var S=u.from(_);return this._push(b,S.length(),S)},i.prototype.int64=i.prototype.uint64,i.prototype.sint64=function(_){var S=u.from(_).zzEncode();return this._push(b,S.length(),S)},i.prototype.bool=function(_){return this._push(c,1,_?1:0)};function x(_,S,O){S[O]=_&255,S[O+1]=_>>>8&255,S[O+2]=_>>>16&255,S[O+3]=_>>>24}i.prototype.fixed32=function(_){return this._push(x,4,_>>>0)},i.prototype.sfixed32=i.prototype.fixed32,i.prototype.fixed64=function(_){var S=u.from(_);return this._push(x,4,S.lo)._push(x,4,S.hi)},i.prototype.sfixed64=i.prototype.fixed64,i.prototype.float=function(_){return this._push(n.float.writeFloatLE,4,_)},i.prototype.double=function(_){return this._push(n.float.writeDoubleLE,8,_)};var $=n.Array.prototype.set?function(_,S,O){S.set(_,O)}:function(_,S,O){for(var E=0;E<_.length;++E)S[O+E]=_[E]};i.prototype.bytes=function(_){var S=_.length>>>0;if(!S)return this._push(c,1,0);if(n.isString(_)){var O=i.alloc(S=l.length(_));l.decode(_,O,0),_=O}return this.uint32(S)._push($,S,_)},i.prototype.string=function(_){var S=d.length(_);return S?this.uint32(S)._push(d.write,S,_):this._push(c,1,0)},i.prototype.fork=function(){return this.states=new r(this),this.head=this.tail=new p(a,0,0),this.len=0,this},i.prototype.reset=function(){return this.states?(this.head=this.states.head,this.tail=this.states.tail,this.len=this.states.len,this.states=this.states.next):(this.head=this.tail=new p(a,0,0),this.len=0),this},i.prototype.ldelim=function(){var _=this.head,S=this.tail,O=this.len;return this.reset().uint32(O),O&&(this.tail.next=_.next,this.tail=S,this.len+=O),this},i.prototype.finish=function(){for(var _=this.head.next,S=this.constructor.alloc(this.len),O=0;_;)_.fn(_.val,S,O),O+=_.len,_=_.next;return S},i._configure=function(_){o=_,i.create=s(),o._configure()}}),jI=ne((e,t)=>{"use strict";t.exports=u;var n=$0();(u.prototype=Object.create(n.prototype)).constructor=u;var o=nn();function u(){n.call(this)}u._configure=function(){u.alloc=o._Buffer_allocUnsafe,u.writeBytesBuffer=o.Buffer&&o.Buffer.prototype instanceof Uint8Array&&o.Buffer.prototype.set.name==="set"?function(d,p,a){p.set(d,a)}:function(d,p,a){if(d.copy)d.copy(p,a,0,d.length);else for(var r=0;r<d.length;)p[a++]=d[r++]}},u.prototype.bytes=function(d){o.isString(d)&&(d=o._Buffer_from(d,"base64"));var p=d.length>>>0;return this.uint32(p),p&&this._push(u.writeBytesBuffer,p,d),this};function l(d,p,a){d.length<40?o.utf8.write(d,p,a):p.utf8Write?p.utf8Write(d,a):p.write(d,a)}u.prototype.string=function(d){var p=o.Buffer.byteLength(d);return this.uint32(p),p&&this._push(l,p,d),this},u._configure()}),T0=ne((e,t)=>{"use strict";t.exports=p;var n=nn(),o,u=n.LongBits,l=n.utf8;function d(h,m){return RangeError("index out of range: "+h.pos+" + "+(m||1)+" > "+h.len)}function p(h){this.buf=h,this.pos=0,this.len=h.length}var a=typeof Uint8Array<"u"?function(h){if(h instanceof Uint8Array||Array.isArray(h))return new p(h);throw Error("illegal buffer")}:function(h){if(Array.isArray(h))return new p(h);throw Error("illegal buffer")},r=function(){return n.Buffer?function(h){return(p.create=function(m){return n.Buffer.isBuffer(m)?new o(m):a(m)})(h)}:a};p.create=r(),p.prototype._slice=n.Array.prototype.subarray||n.Array.prototype.slice,p.prototype.uint32=(function(){var h=4294967295;return function(){if(h=(this.buf[this.pos]&127)>>>0,this.buf[this.pos++]<128||(h=(h|(this.buf[this.pos]&127)<<7)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<14)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<21)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&15)<<28)>>>0,this.buf[this.pos++]<128))return h;if((this.pos+=5)>this.len)throw this.pos=this.len,d(this,10);return h}})(),p.prototype.int32=function(){return this.uint32()|0},p.prototype.sint32=function(){var h=this.uint32();return h>>>1^-(h&1)|0};function i(){var h=new u(0,0),m=0;if(this.len-this.pos>4){for(;m<4;++m)if(h.lo=(h.lo|(this.buf[this.pos]&127)<<m*7)>>>0,this.buf[this.pos++]<128)return h;if(h.lo=(h.lo|(this.buf[this.pos]&127)<<28)>>>0,h.hi=(h.hi|(this.buf[this.pos]&127)>>4)>>>0,this.buf[this.pos++]<128)return h;m=0}else{for(;m<3;++m){if(this.pos>=this.len)throw d(this);if(h.lo=(h.lo|(this.buf[this.pos]&127)<<m*7)>>>0,this.buf[this.pos++]<128)return h}return h.lo=(h.lo|(this.buf[this.pos++]&127)<<m*7)>>>0,h}if(this.len-this.pos>4){for(;m<5;++m)if(h.hi=(h.hi|(this.buf[this.pos]&127)<<m*7+3)>>>0,this.buf[this.pos++]<128)return h}else for(;m<5;++m){if(this.pos>=this.len)throw d(this);if(h.hi=(h.hi|(this.buf[this.pos]&127)<<m*7+3)>>>0,this.buf[this.pos++]<128)return h}throw Error("invalid varint encoding")}p.prototype.bool=function(){return this.uint32()!==0};function s(h,m){return(h[m-4]|h[m-3]<<8|h[m-2]<<16|h[m-1]<<24)>>>0}p.prototype.fixed32=function(){if(this.pos+4>this.len)throw d(this,4);return s(this.buf,this.pos+=4)},p.prototype.sfixed32=function(){if(this.pos+4>this.len)throw d(this,4);return s(this.buf,this.pos+=4)|0};function c(){if(this.pos+8>this.len)throw d(this,8);return new u(s(this.buf,this.pos+=4),s(this.buf,this.pos+=4))}p.prototype.float=function(){if(this.pos+4>this.len)throw d(this,4);var h=n.float.readFloatLE(this.buf,this.pos);return this.pos+=4,h},p.prototype.double=function(){if(this.pos+8>this.len)throw d(this,4);var h=n.float.readDoubleLE(this.buf,this.pos);return this.pos+=8,h},p.prototype.bytes=function(){var h=this.uint32(),m=this.pos,b=this.pos+h;if(b>this.len)throw d(this,h);if(this.pos+=h,Array.isArray(this.buf))return this.buf.slice(m,b);if(m===b){var x=n.Buffer;return x?x.alloc(0):new this.buf.constructor(0)}return this._slice.call(this.buf,m,b)},p.prototype.string=function(){var h=this.bytes();return l.read(h,0,h.length)},p.prototype.skip=function(h){if(typeof h=="number"){if(this.pos+h>this.len)throw d(this,h);this.pos+=h}else do if(this.pos>=this.len)throw d(this);while(this.buf[this.pos++]&128);return this},p.recursionLimit=n.recursionLimit,p.prototype.skipType=function(h,m){if(m===void 0&&(m=0),m>p.recursionLimit)throw Error("maximum nesting depth exceeded");switch(h){case 0:this.skip();break;case 1:this.skip(8);break;case 2:this.skip(this.uint32());break;case 3:for(;(h=this.uint32()&7)!==4;)this.skipType(h,m+1);break;case 5:this.skip(4);break;default:throw Error("invalid wire type "+h+" at offset "+this.pos)}return this},p._configure=function(h){o=h,p.create=r(),o._configure();var m=n.Long?"toLong":"toNumber";n.merge(p.prototype,{int64:function(){return i.call(this)[m](!1)},uint64:function(){return i.call(this)[m](!0)},sint64:function(){return i.call(this).zzDecode()[m](!1)},fixed64:function(){return c.call(this)[m](!0)},sfixed64:function(){return c.call(this)[m](!1)}})}}),LI=ne((e,t)=>{"use strict";t.exports=u;var n=T0();(u.prototype=Object.create(n.prototype)).constructor=u;var o=nn();function u(l){n.call(this,l)}u._configure=function(){o.Buffer&&(u.prototype._slice=o.Buffer.prototype.slice)},u.prototype.string=function(){var l=this.uint32();return this.buf.utf8Slice?this.buf.utf8Slice(this.pos,this.pos=Math.min(this.pos+l,this.len)):this.buf.toString("utf-8",this.pos,this.pos=Math.min(this.pos+l,this.len))},u._configure()}),UI=ne((e,t)=>{"use strict";t.exports=o;var n=nn();(o.prototype=Object.create(n.EventEmitter.prototype)).constructor=o;function o(u,l,d){if(typeof u!="function")throw TypeError("rpcImpl must be a function");n.EventEmitter.call(this),this.rpcImpl=u,this.requestDelimited=!!l,this.responseDelimited=!!d}o.prototype.rpcCall=function u(l,d,p,a,r){if(!a)throw TypeError("request must be specified");var i=this;if(!r)return n.asPromise(u,i,l,d,p,a);if(!i.rpcImpl){setTimeout(function(){r(Error("already ended"))},0);return}try{return i.rpcImpl(l,d[i.requestDelimited?"encodeDelimited":"encode"](a).finish(),function(s,c){if(s)return i.emit("error",s,l),r(s);if(c===null){i.end(!0);return}if(!(c instanceof p))try{c=p[i.responseDelimited?"decodeDelimited":"decode"](c)}catch(h){return i.emit("error",h,l),r(h)}return i.emit("data",c,l),r(null,c)})}catch(s){i.emit("error",s,l),setTimeout(function(){r(s)},0);return}},o.prototype.end=function(u){return this.rpcImpl&&(u||this.rpcImpl(null,null,null),this.rpcImpl=null,this.emit("end").off()),this}}),VI=ne(e=>{"use strict";var t=e;t.Service=UI()}),qI=ne((e,t)=>{"use strict";t.exports=Object.create(null)}),GI=ne(e=>{"use strict";var t=e;t.build="minimal",t.Writer=$0(),t.BufferWriter=jI(),t.Reader=T0(),t.BufferReader=LI(),t.util=nn(),t.rpc=VI(),t.roots=qI(),t.configure=n;function n(){t.util._configure(),t.Writer._configure(t.BufferWriter),t.Reader._configure(t.BufferReader)}n()}),WI=ne((e,t)=>{"use strict";t.exports=GI()}),_i=ne((e,t)=>{"use strict";var n=WI(),o=n.Reader,u=n.Writer,l=n.util,d=n.roots.default||(n.roots.default={});d.onnx=(function(){var p={};return p.Version=(function(){var a={},r=Object.create(a);return r[a[0]="_START_VERSION"]=0,r[a[1]="IR_VERSION_2017_10_10"]=1,r[a[2]="IR_VERSION_2017_10_30"]=2,r[a[3]="IR_VERSION_2017_11_3"]=3,r[a[4]="IR_VERSION_2019_1_22"]=4,r[a[5]="IR_VERSION_2019_3_18"]=5,r[a[6]="IR_VERSION_2019_9_19"]=6,r[a[7]="IR_VERSION_2020_5_8"]=7,r[a[8]="IR_VERSION_2021_7_30"]=8,r[a[9]="IR_VERSION"]=9,r})(),p.AttributeProto=(function(){function a(r){if(this.floats=[],this.ints=[],this.strings=[],this.tensors=[],this.graphs=[],this.sparseTensors=[],this.typeProtos=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.name="",a.prototype.refAttrName="",a.prototype.docString="",a.prototype.type=0,a.prototype.f=0,a.prototype.i=l.Long?l.Long.fromBits(0,0,!1):0,a.prototype.s=l.newBuffer([]),a.prototype.t=null,a.prototype.g=null,a.prototype.sparseTensor=null,a.prototype.tp=null,a.prototype.floats=l.emptyArray,a.prototype.ints=l.emptyArray,a.prototype.strings=l.emptyArray,a.prototype.tensors=l.emptyArray,a.prototype.graphs=l.emptyArray,a.prototype.sparseTensors=l.emptyArray,a.prototype.typeProtos=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.f!=null&&Object.hasOwnProperty.call(r,"f")&&i.uint32(21).float(r.f),r.i!=null&&Object.hasOwnProperty.call(r,"i")&&i.uint32(24).int64(r.i),r.s!=null&&Object.hasOwnProperty.call(r,"s")&&i.uint32(34).bytes(r.s),r.t!=null&&Object.hasOwnProperty.call(r,"t")&&d.onnx.TensorProto.encode(r.t,i.uint32(42).fork()).ldelim(),r.g!=null&&Object.hasOwnProperty.call(r,"g")&&d.onnx.GraphProto.encode(r.g,i.uint32(50).fork()).ldelim(),r.floats!=null&&r.floats.length){i.uint32(58).fork();for(var s=0;s<r.floats.length;++s)i.float(r.floats[s]);i.ldelim()}if(r.ints!=null&&r.ints.length){i.uint32(66).fork();for(var s=0;s<r.ints.length;++s)i.int64(r.ints[s]);i.ldelim()}if(r.strings!=null&&r.strings.length)for(var s=0;s<r.strings.length;++s)i.uint32(74).bytes(r.strings[s]);if(r.tensors!=null&&r.tensors.length)for(var s=0;s<r.tensors.length;++s)d.onnx.TensorProto.encode(r.tensors[s],i.uint32(82).fork()).ldelim();if(r.graphs!=null&&r.graphs.length)for(var s=0;s<r.graphs.length;++s)d.onnx.GraphProto.encode(r.graphs[s],i.uint32(90).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(106).string(r.docString),r.tp!=null&&Object.hasOwnProperty.call(r,"tp")&&d.onnx.TypeProto.encode(r.tp,i.uint32(114).fork()).ldelim(),r.typeProtos!=null&&r.typeProtos.length)for(var s=0;s<r.typeProtos.length;++s)d.onnx.TypeProto.encode(r.typeProtos[s],i.uint32(122).fork()).ldelim();if(r.type!=null&&Object.hasOwnProperty.call(r,"type")&&i.uint32(160).int32(r.type),r.refAttrName!=null&&Object.hasOwnProperty.call(r,"refAttrName")&&i.uint32(170).string(r.refAttrName),r.sparseTensor!=null&&Object.hasOwnProperty.call(r,"sparseTensor")&&d.onnx.SparseTensorProto.encode(r.sparseTensor,i.uint32(178).fork()).ldelim(),r.sparseTensors!=null&&r.sparseTensors.length)for(var s=0;s<r.sparseTensors.length;++s)d.onnx.SparseTensorProto.encode(r.sparseTensors[s],i.uint32(186).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.AttributeProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.name=r.string();break}case 21:{c.refAttrName=r.string();break}case 13:{c.docString=r.string();break}case 20:{c.type=r.int32();break}case 2:{c.f=r.float();break}case 3:{c.i=r.int64();break}case 4:{c.s=r.bytes();break}case 5:{c.t=d.onnx.TensorProto.decode(r,r.uint32());break}case 6:{c.g=d.onnx.GraphProto.decode(r,r.uint32());break}case 22:{c.sparseTensor=d.onnx.SparseTensorProto.decode(r,r.uint32());break}case 14:{c.tp=d.onnx.TypeProto.decode(r,r.uint32());break}case 7:{if(c.floats&&c.floats.length||(c.floats=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)c.floats.push(r.float());else c.floats.push(r.float());break}case 8:{if(c.ints&&c.ints.length||(c.ints=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)c.ints.push(r.int64());else c.ints.push(r.int64());break}case 9:{c.strings&&c.strings.length||(c.strings=[]),c.strings.push(r.bytes());break}case 10:{c.tensors&&c.tensors.length||(c.tensors=[]),c.tensors.push(d.onnx.TensorProto.decode(r,r.uint32()));break}case 11:{c.graphs&&c.graphs.length||(c.graphs=[]),c.graphs.push(d.onnx.GraphProto.decode(r,r.uint32()));break}case 23:{c.sparseTensors&&c.sparseTensors.length||(c.sparseTensors=[]),c.sparseTensors.push(d.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 15:{c.typeProtos&&c.typeProtos.length||(c.typeProtos=[]),c.typeProtos.push(d.onnx.TypeProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&!l.isString(r.refAttrName))return"refAttrName: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.type!=null&&r.hasOwnProperty("type"))switch(r.type){default:return"type: enum value expected";case 0:case 1:case 2:case 3:case 4:case 5:case 11:case 13:case 6:case 7:case 8:case 9:case 10:case 12:case 14:break}if(r.f!=null&&r.hasOwnProperty("f")&&typeof r.f!="number")return"f: number expected";if(r.i!=null&&r.hasOwnProperty("i")&&!l.isInteger(r.i)&&!(r.i&&l.isInteger(r.i.low)&&l.isInteger(r.i.high)))return"i: integer|Long expected";if(r.s!=null&&r.hasOwnProperty("s")&&!(r.s&&typeof r.s.length=="number"||l.isString(r.s)))return"s: buffer expected";if(r.t!=null&&r.hasOwnProperty("t")){var i=d.onnx.TensorProto.verify(r.t);if(i)return"t."+i}if(r.g!=null&&r.hasOwnProperty("g")){var i=d.onnx.GraphProto.verify(r.g);if(i)return"g."+i}if(r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")){var i=d.onnx.SparseTensorProto.verify(r.sparseTensor);if(i)return"sparseTensor."+i}if(r.tp!=null&&r.hasOwnProperty("tp")){var i=d.onnx.TypeProto.verify(r.tp);if(i)return"tp."+i}if(r.floats!=null&&r.hasOwnProperty("floats")){if(!Array.isArray(r.floats))return"floats: array expected";for(var s=0;s<r.floats.length;++s)if(typeof r.floats[s]!="number")return"floats: number[] expected"}if(r.ints!=null&&r.hasOwnProperty("ints")){if(!Array.isArray(r.ints))return"ints: array expected";for(var s=0;s<r.ints.length;++s)if(!l.isInteger(r.ints[s])&&!(r.ints[s]&&l.isInteger(r.ints[s].low)&&l.isInteger(r.ints[s].high)))return"ints: integer|Long[] expected"}if(r.strings!=null&&r.hasOwnProperty("strings")){if(!Array.isArray(r.strings))return"strings: array expected";for(var s=0;s<r.strings.length;++s)if(!(r.strings[s]&&typeof r.strings[s].length=="number"||l.isString(r.strings[s])))return"strings: buffer[] expected"}if(r.tensors!=null&&r.hasOwnProperty("tensors")){if(!Array.isArray(r.tensors))return"tensors: array expected";for(var s=0;s<r.tensors.length;++s){var i=d.onnx.TensorProto.verify(r.tensors[s]);if(i)return"tensors."+i}}if(r.graphs!=null&&r.hasOwnProperty("graphs")){if(!Array.isArray(r.graphs))return"graphs: array expected";for(var s=0;s<r.graphs.length;++s){var i=d.onnx.GraphProto.verify(r.graphs[s]);if(i)return"graphs."+i}}if(r.sparseTensors!=null&&r.hasOwnProperty("sparseTensors")){if(!Array.isArray(r.sparseTensors))return"sparseTensors: array expected";for(var s=0;s<r.sparseTensors.length;++s){var i=d.onnx.SparseTensorProto.verify(r.sparseTensors[s]);if(i)return"sparseTensors."+i}}if(r.typeProtos!=null&&r.hasOwnProperty("typeProtos")){if(!Array.isArray(r.typeProtos))return"typeProtos: array expected";for(var s=0;s<r.typeProtos.length;++s){var i=d.onnx.TypeProto.verify(r.typeProtos[s]);if(i)return"typeProtos."+i}}return null},a.fromObject=function(r){if(r instanceof d.onnx.AttributeProto)return r;var i=new d.onnx.AttributeProto;switch(r.name!=null&&(i.name=String(r.name)),r.refAttrName!=null&&(i.refAttrName=String(r.refAttrName)),r.docString!=null&&(i.docString=String(r.docString)),r.type){default:if(typeof r.type=="number"){i.type=r.type;break}break;case"UNDEFINED":case 0:i.type=0;break;case"FLOAT":case 1:i.type=1;break;case"INT":case 2:i.type=2;break;case"STRING":case 3:i.type=3;break;case"TENSOR":case 4:i.type=4;break;case"GRAPH":case 5:i.type=5;break;case"SPARSE_TENSOR":case 11:i.type=11;break;case"TYPE_PROTO":case 13:i.type=13;break;case"FLOATS":case 6:i.type=6;break;case"INTS":case 7:i.type=7;break;case"STRINGS":case 8:i.type=8;break;case"TENSORS":case 9:i.type=9;break;case"GRAPHS":case 10:i.type=10;break;case"SPARSE_TENSORS":case 12:i.type=12;break;case"TYPE_PROTOS":case 14:i.type=14;break}if(r.f!=null&&(i.f=Number(r.f)),r.i!=null&&(l.Long?(i.i=l.Long.fromValue(r.i)).unsigned=!1:typeof r.i=="string"?i.i=parseInt(r.i,10):typeof r.i=="number"?i.i=r.i:typeof r.i=="object"&&(i.i=new l.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber())),r.s!=null&&(typeof r.s=="string"?l.base64.decode(r.s,i.s=l.newBuffer(l.base64.length(r.s)),0):r.s.length>=0&&(i.s=r.s)),r.t!=null){if(typeof r.t!="object")throw TypeError(".onnx.AttributeProto.t: object expected");i.t=d.onnx.TensorProto.fromObject(r.t)}if(r.g!=null){if(typeof r.g!="object")throw TypeError(".onnx.AttributeProto.g: object expected");i.g=d.onnx.GraphProto.fromObject(r.g)}if(r.sparseTensor!=null){if(typeof r.sparseTensor!="object")throw TypeError(".onnx.AttributeProto.sparseTensor: object expected");i.sparseTensor=d.onnx.SparseTensorProto.fromObject(r.sparseTensor)}if(r.tp!=null){if(typeof r.tp!="object")throw TypeError(".onnx.AttributeProto.tp: object expected");i.tp=d.onnx.TypeProto.fromObject(r.tp)}if(r.floats){if(!Array.isArray(r.floats))throw TypeError(".onnx.AttributeProto.floats: array expected");i.floats=[];for(var s=0;s<r.floats.length;++s)i.floats[s]=Number(r.floats[s])}if(r.ints){if(!Array.isArray(r.ints))throw TypeError(".onnx.AttributeProto.ints: array expected");i.ints=[];for(var s=0;s<r.ints.length;++s)l.Long?(i.ints[s]=l.Long.fromValue(r.ints[s])).unsigned=!1:typeof r.ints[s]=="string"?i.ints[s]=parseInt(r.ints[s],10):typeof r.ints[s]=="number"?i.ints[s]=r.ints[s]:typeof r.ints[s]=="object"&&(i.ints[s]=new l.LongBits(r.ints[s].low>>>0,r.ints[s].high>>>0).toNumber())}if(r.strings){if(!Array.isArray(r.strings))throw TypeError(".onnx.AttributeProto.strings: array expected");i.strings=[];for(var s=0;s<r.strings.length;++s)typeof r.strings[s]=="string"?l.base64.decode(r.strings[s],i.strings[s]=l.newBuffer(l.base64.length(r.strings[s])),0):r.strings[s].length>=0&&(i.strings[s]=r.strings[s])}if(r.tensors){if(!Array.isArray(r.tensors))throw TypeError(".onnx.AttributeProto.tensors: array expected");i.tensors=[];for(var s=0;s<r.tensors.length;++s){if(typeof r.tensors[s]!="object")throw TypeError(".onnx.AttributeProto.tensors: object expected");i.tensors[s]=d.onnx.TensorProto.fromObject(r.tensors[s])}}if(r.graphs){if(!Array.isArray(r.graphs))throw TypeError(".onnx.AttributeProto.graphs: array expected");i.graphs=[];for(var s=0;s<r.graphs.length;++s){if(typeof r.graphs[s]!="object")throw TypeError(".onnx.AttributeProto.graphs: object expected");i.graphs[s]=d.onnx.GraphProto.fromObject(r.graphs[s])}}if(r.sparseTensors){if(!Array.isArray(r.sparseTensors))throw TypeError(".onnx.AttributeProto.sparseTensors: array expected");i.sparseTensors=[];for(var s=0;s<r.sparseTensors.length;++s){if(typeof r.sparseTensors[s]!="object")throw TypeError(".onnx.AttributeProto.sparseTensors: object expected");i.sparseTensors[s]=d.onnx.SparseTensorProto.fromObject(r.sparseTensors[s])}}if(r.typeProtos){if(!Array.isArray(r.typeProtos))throw TypeError(".onnx.AttributeProto.typeProtos: array expected");i.typeProtos=[];for(var s=0;s<r.typeProtos.length;++s){if(typeof r.typeProtos[s]!="object")throw TypeError(".onnx.AttributeProto.typeProtos: object expected");i.typeProtos[s]=d.onnx.TypeProto.fromObject(r.typeProtos[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.floats=[],s.ints=[],s.strings=[],s.tensors=[],s.graphs=[],s.typeProtos=[],s.sparseTensors=[]),i.defaults){if(s.name="",s.f=0,l.Long){var c=new l.Long(0,0,!1);s.i=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else s.i=i.longs===String?"0":0;i.bytes===String?s.s="":(s.s=[],i.bytes!==Array&&(s.s=l.newBuffer(s.s))),s.t=null,s.g=null,s.docString="",s.tp=null,s.type=i.enums===String?"UNDEFINED":0,s.refAttrName="",s.sparseTensor=null}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.f!=null&&r.hasOwnProperty("f")&&(s.f=i.json&&!isFinite(r.f)?String(r.f):r.f),r.i!=null&&r.hasOwnProperty("i")&&(typeof r.i=="number"?s.i=i.longs===String?String(r.i):r.i:s.i=i.longs===String?l.Long.prototype.toString.call(r.i):i.longs===Number?new l.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber():r.i),r.s!=null&&r.hasOwnProperty("s")&&(s.s=i.bytes===String?l.base64.encode(r.s,0,r.s.length):i.bytes===Array?Array.prototype.slice.call(r.s):r.s),r.t!=null&&r.hasOwnProperty("t")&&(s.t=d.onnx.TensorProto.toObject(r.t,i)),r.g!=null&&r.hasOwnProperty("g")&&(s.g=d.onnx.GraphProto.toObject(r.g,i)),r.floats&&r.floats.length){s.floats=[];for(var h=0;h<r.floats.length;++h)s.floats[h]=i.json&&!isFinite(r.floats[h])?String(r.floats[h]):r.floats[h]}if(r.ints&&r.ints.length){s.ints=[];for(var h=0;h<r.ints.length;++h)typeof r.ints[h]=="number"?s.ints[h]=i.longs===String?String(r.ints[h]):r.ints[h]:s.ints[h]=i.longs===String?l.Long.prototype.toString.call(r.ints[h]):i.longs===Number?new l.LongBits(r.ints[h].low>>>0,r.ints[h].high>>>0).toNumber():r.ints[h]}if(r.strings&&r.strings.length){s.strings=[];for(var h=0;h<r.strings.length;++h)s.strings[h]=i.bytes===String?l.base64.encode(r.strings[h],0,r.strings[h].length):i.bytes===Array?Array.prototype.slice.call(r.strings[h]):r.strings[h]}if(r.tensors&&r.tensors.length){s.tensors=[];for(var h=0;h<r.tensors.length;++h)s.tensors[h]=d.onnx.TensorProto.toObject(r.tensors[h],i)}if(r.graphs&&r.graphs.length){s.graphs=[];for(var h=0;h<r.graphs.length;++h)s.graphs[h]=d.onnx.GraphProto.toObject(r.graphs[h],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.tp!=null&&r.hasOwnProperty("tp")&&(s.tp=d.onnx.TypeProto.toObject(r.tp,i)),r.typeProtos&&r.typeProtos.length){s.typeProtos=[];for(var h=0;h<r.typeProtos.length;++h)s.typeProtos[h]=d.onnx.TypeProto.toObject(r.typeProtos[h],i)}if(r.type!=null&&r.hasOwnProperty("type")&&(s.type=i.enums===String?d.onnx.AttributeProto.AttributeType[r.type]===void 0?r.type:d.onnx.AttributeProto.AttributeType[r.type]:r.type),r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&(s.refAttrName=r.refAttrName),r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")&&(s.sparseTensor=d.onnx.SparseTensorProto.toObject(r.sparseTensor,i)),r.sparseTensors&&r.sparseTensors.length){s.sparseTensors=[];for(var h=0;h<r.sparseTensors.length;++h)s.sparseTensors[h]=d.onnx.SparseTensorProto.toObject(r.sparseTensors[h],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.AttributeProto"},a.AttributeType=(function(){var r={},i=Object.create(r);return i[r[0]="UNDEFINED"]=0,i[r[1]="FLOAT"]=1,i[r[2]="INT"]=2,i[r[3]="STRING"]=3,i[r[4]="TENSOR"]=4,i[r[5]="GRAPH"]=5,i[r[11]="SPARSE_TENSOR"]=11,i[r[13]="TYPE_PROTO"]=13,i[r[6]="FLOATS"]=6,i[r[7]="INTS"]=7,i[r[8]="STRINGS"]=8,i[r[9]="TENSORS"]=9,i[r[10]="GRAPHS"]=10,i[r[12]="SPARSE_TENSORS"]=12,i[r[14]="TYPE_PROTOS"]=14,i})(),a})(),p.ValueInfoProto=(function(){function a(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.name="",a.prototype.type=null,a.prototype.docString="",a.create=function(r){return new a(r)},a.encode=function(r,i){return i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.type!=null&&Object.hasOwnProperty.call(r,"type")&&d.onnx.TypeProto.encode(r.type,i.uint32(18).fork()).ldelim(),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(26).string(r.docString),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.ValueInfoProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.name=r.string();break}case 2:{c.type=d.onnx.TypeProto.decode(r,r.uint32());break}case 3:{c.docString=r.string();break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.type!=null&&r.hasOwnProperty("type")){var i=d.onnx.TypeProto.verify(r.type);if(i)return"type."+i}return r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString)?"docString: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.ValueInfoProto)return r;var i=new d.onnx.ValueInfoProto;if(r.name!=null&&(i.name=String(r.name)),r.type!=null){if(typeof r.type!="object")throw TypeError(".onnx.ValueInfoProto.type: object expected");i.type=d.onnx.TypeProto.fromObject(r.type)}return r.docString!=null&&(i.docString=String(r.docString)),i},a.toObject=function(r,i){i||(i={});var s={};return i.defaults&&(s.name="",s.type=null,s.docString=""),r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.type!=null&&r.hasOwnProperty("type")&&(s.type=d.onnx.TypeProto.toObject(r.type,i)),r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ValueInfoProto"},a})(),p.NodeProto=(function(){function a(r){if(this.input=[],this.output=[],this.attribute=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.input=l.emptyArray,a.prototype.output=l.emptyArray,a.prototype.name="",a.prototype.opType="",a.prototype.domain="",a.prototype.attribute=l.emptyArray,a.prototype.docString="",a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)i.uint32(10).string(r.input[s]);if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)i.uint32(18).string(r.output[s]);if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(26).string(r.name),r.opType!=null&&Object.hasOwnProperty.call(r,"opType")&&i.uint32(34).string(r.opType),r.attribute!=null&&r.attribute.length)for(var s=0;s<r.attribute.length;++s)d.onnx.AttributeProto.encode(r.attribute[s],i.uint32(42).fork()).ldelim();return r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(50).string(r.docString),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(58).string(r.domain),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.NodeProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.input&&c.input.length||(c.input=[]),c.input.push(r.string());break}case 2:{c.output&&c.output.length||(c.output=[]),c.output.push(r.string());break}case 3:{c.name=r.string();break}case 4:{c.opType=r.string();break}case 7:{c.domain=r.string();break}case 5:{c.attribute&&c.attribute.length||(c.attribute=[]),c.attribute.push(d.onnx.AttributeProto.decode(r,r.uint32()));break}case 6:{c.docString=r.string();break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i)if(!l.isString(r.input[i]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i)if(!l.isString(r.output[i]))return"output: string[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.opType!=null&&r.hasOwnProperty("opType")&&!l.isString(r.opType))return"opType: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain))return"domain: string expected";if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var i=0;i<r.attribute.length;++i){var s=d.onnx.AttributeProto.verify(r.attribute[i]);if(s)return"attribute."+s}}return r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString)?"docString: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.NodeProto)return r;var i=new d.onnx.NodeProto;if(r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.NodeProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s)i.input[s]=String(r.input[s])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.NodeProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s)i.output[s]=String(r.output[s])}if(r.name!=null&&(i.name=String(r.name)),r.opType!=null&&(i.opType=String(r.opType)),r.domain!=null&&(i.domain=String(r.domain)),r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.NodeProto.attribute: array expected");i.attribute=[];for(var s=0;s<r.attribute.length;++s){if(typeof r.attribute[s]!="object")throw TypeError(".onnx.NodeProto.attribute: object expected");i.attribute[s]=d.onnx.AttributeProto.fromObject(r.attribute[s])}}return r.docString!=null&&(i.docString=String(r.docString)),i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.input=[],s.output=[],s.attribute=[]),i.defaults&&(s.name="",s.opType="",s.docString="",s.domain=""),r.input&&r.input.length){s.input=[];for(var c=0;c<r.input.length;++c)s.input[c]=r.input[c]}if(r.output&&r.output.length){s.output=[];for(var c=0;c<r.output.length;++c)s.output[c]=r.output[c]}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.opType!=null&&r.hasOwnProperty("opType")&&(s.opType=r.opType),r.attribute&&r.attribute.length){s.attribute=[];for(var c=0;c<r.attribute.length;++c)s.attribute[c]=d.onnx.AttributeProto.toObject(r.attribute[c],i)}return r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.NodeProto"},a})(),p.TrainingInfoProto=(function(){function a(r){if(this.initializationBinding=[],this.updateBinding=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.initialization=null,a.prototype.algorithm=null,a.prototype.initializationBinding=l.emptyArray,a.prototype.updateBinding=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.initialization!=null&&Object.hasOwnProperty.call(r,"initialization")&&d.onnx.GraphProto.encode(r.initialization,i.uint32(10).fork()).ldelim(),r.algorithm!=null&&Object.hasOwnProperty.call(r,"algorithm")&&d.onnx.GraphProto.encode(r.algorithm,i.uint32(18).fork()).ldelim(),r.initializationBinding!=null&&r.initializationBinding.length)for(var s=0;s<r.initializationBinding.length;++s)d.onnx.StringStringEntryProto.encode(r.initializationBinding[s],i.uint32(26).fork()).ldelim();if(r.updateBinding!=null&&r.updateBinding.length)for(var s=0;s<r.updateBinding.length;++s)d.onnx.StringStringEntryProto.encode(r.updateBinding[s],i.uint32(34).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.TrainingInfoProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.initialization=d.onnx.GraphProto.decode(r,r.uint32());break}case 2:{c.algorithm=d.onnx.GraphProto.decode(r,r.uint32());break}case 3:{c.initializationBinding&&c.initializationBinding.length||(c.initializationBinding=[]),c.initializationBinding.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 4:{c.updateBinding&&c.updateBinding.length||(c.updateBinding=[]),c.updateBinding.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.initialization!=null&&r.hasOwnProperty("initialization")){var i=d.onnx.GraphProto.verify(r.initialization);if(i)return"initialization."+i}if(r.algorithm!=null&&r.hasOwnProperty("algorithm")){var i=d.onnx.GraphProto.verify(r.algorithm);if(i)return"algorithm."+i}if(r.initializationBinding!=null&&r.hasOwnProperty("initializationBinding")){if(!Array.isArray(r.initializationBinding))return"initializationBinding: array expected";for(var s=0;s<r.initializationBinding.length;++s){var i=d.onnx.StringStringEntryProto.verify(r.initializationBinding[s]);if(i)return"initializationBinding."+i}}if(r.updateBinding!=null&&r.hasOwnProperty("updateBinding")){if(!Array.isArray(r.updateBinding))return"updateBinding: array expected";for(var s=0;s<r.updateBinding.length;++s){var i=d.onnx.StringStringEntryProto.verify(r.updateBinding[s]);if(i)return"updateBinding."+i}}return null},a.fromObject=function(r){if(r instanceof d.onnx.TrainingInfoProto)return r;var i=new d.onnx.TrainingInfoProto;if(r.initialization!=null){if(typeof r.initialization!="object")throw TypeError(".onnx.TrainingInfoProto.initialization: object expected");i.initialization=d.onnx.GraphProto.fromObject(r.initialization)}if(r.algorithm!=null){if(typeof r.algorithm!="object")throw TypeError(".onnx.TrainingInfoProto.algorithm: object expected");i.algorithm=d.onnx.GraphProto.fromObject(r.algorithm)}if(r.initializationBinding){if(!Array.isArray(r.initializationBinding))throw TypeError(".onnx.TrainingInfoProto.initializationBinding: array expected");i.initializationBinding=[];for(var s=0;s<r.initializationBinding.length;++s){if(typeof r.initializationBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.initializationBinding: object expected");i.initializationBinding[s]=d.onnx.StringStringEntryProto.fromObject(r.initializationBinding[s])}}if(r.updateBinding){if(!Array.isArray(r.updateBinding))throw TypeError(".onnx.TrainingInfoProto.updateBinding: array expected");i.updateBinding=[];for(var s=0;s<r.updateBinding.length;++s){if(typeof r.updateBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.updateBinding: object expected");i.updateBinding[s]=d.onnx.StringStringEntryProto.fromObject(r.updateBinding[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.initializationBinding=[],s.updateBinding=[]),i.defaults&&(s.initialization=null,s.algorithm=null),r.initialization!=null&&r.hasOwnProperty("initialization")&&(s.initialization=d.onnx.GraphProto.toObject(r.initialization,i)),r.algorithm!=null&&r.hasOwnProperty("algorithm")&&(s.algorithm=d.onnx.GraphProto.toObject(r.algorithm,i)),r.initializationBinding&&r.initializationBinding.length){s.initializationBinding=[];for(var c=0;c<r.initializationBinding.length;++c)s.initializationBinding[c]=d.onnx.StringStringEntryProto.toObject(r.initializationBinding[c],i)}if(r.updateBinding&&r.updateBinding.length){s.updateBinding=[];for(var c=0;c<r.updateBinding.length;++c)s.updateBinding[c]=d.onnx.StringStringEntryProto.toObject(r.updateBinding[c],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TrainingInfoProto"},a})(),p.ModelProto=(function(){function a(r){if(this.opsetImport=[],this.metadataProps=[],this.trainingInfo=[],this.functions=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.irVersion=l.Long?l.Long.fromBits(0,0,!1):0,a.prototype.opsetImport=l.emptyArray,a.prototype.producerName="",a.prototype.producerVersion="",a.prototype.domain="",a.prototype.modelVersion=l.Long?l.Long.fromBits(0,0,!1):0,a.prototype.docString="",a.prototype.graph=null,a.prototype.metadataProps=l.emptyArray,a.prototype.trainingInfo=l.emptyArray,a.prototype.functions=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.irVersion!=null&&Object.hasOwnProperty.call(r,"irVersion")&&i.uint32(8).int64(r.irVersion),r.producerName!=null&&Object.hasOwnProperty.call(r,"producerName")&&i.uint32(18).string(r.producerName),r.producerVersion!=null&&Object.hasOwnProperty.call(r,"producerVersion")&&i.uint32(26).string(r.producerVersion),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(34).string(r.domain),r.modelVersion!=null&&Object.hasOwnProperty.call(r,"modelVersion")&&i.uint32(40).int64(r.modelVersion),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(50).string(r.docString),r.graph!=null&&Object.hasOwnProperty.call(r,"graph")&&d.onnx.GraphProto.encode(r.graph,i.uint32(58).fork()).ldelim(),r.opsetImport!=null&&r.opsetImport.length)for(var s=0;s<r.opsetImport.length;++s)d.onnx.OperatorSetIdProto.encode(r.opsetImport[s],i.uint32(66).fork()).ldelim();if(r.metadataProps!=null&&r.metadataProps.length)for(var s=0;s<r.metadataProps.length;++s)d.onnx.StringStringEntryProto.encode(r.metadataProps[s],i.uint32(114).fork()).ldelim();if(r.trainingInfo!=null&&r.trainingInfo.length)for(var s=0;s<r.trainingInfo.length;++s)d.onnx.TrainingInfoProto.encode(r.trainingInfo[s],i.uint32(162).fork()).ldelim();if(r.functions!=null&&r.functions.length)for(var s=0;s<r.functions.length;++s)d.onnx.FunctionProto.encode(r.functions[s],i.uint32(202).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.ModelProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.irVersion=r.int64();break}case 8:{c.opsetImport&&c.opsetImport.length||(c.opsetImport=[]),c.opsetImport.push(d.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 2:{c.producerName=r.string();break}case 3:{c.producerVersion=r.string();break}case 4:{c.domain=r.string();break}case 5:{c.modelVersion=r.int64();break}case 6:{c.docString=r.string();break}case 7:{c.graph=d.onnx.GraphProto.decode(r,r.uint32());break}case 14:{c.metadataProps&&c.metadataProps.length||(c.metadataProps=[]),c.metadataProps.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 20:{c.trainingInfo&&c.trainingInfo.length||(c.trainingInfo=[]),c.trainingInfo.push(d.onnx.TrainingInfoProto.decode(r,r.uint32()));break}case 25:{c.functions&&c.functions.length||(c.functions=[]),c.functions.push(d.onnx.FunctionProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&!l.isInteger(r.irVersion)&&!(r.irVersion&&l.isInteger(r.irVersion.low)&&l.isInteger(r.irVersion.high)))return"irVersion: integer|Long expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var i=0;i<r.opsetImport.length;++i){var s=d.onnx.OperatorSetIdProto.verify(r.opsetImport[i]);if(s)return"opsetImport."+s}}if(r.producerName!=null&&r.hasOwnProperty("producerName")&&!l.isString(r.producerName))return"producerName: string expected";if(r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&!l.isString(r.producerVersion))return"producerVersion: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain))return"domain: string expected";if(r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&!l.isInteger(r.modelVersion)&&!(r.modelVersion&&l.isInteger(r.modelVersion.low)&&l.isInteger(r.modelVersion.high)))return"modelVersion: integer|Long expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.graph!=null&&r.hasOwnProperty("graph")){var s=d.onnx.GraphProto.verify(r.graph);if(s)return"graph."+s}if(r.metadataProps!=null&&r.hasOwnProperty("metadataProps")){if(!Array.isArray(r.metadataProps))return"metadataProps: array expected";for(var i=0;i<r.metadataProps.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.metadataProps[i]);if(s)return"metadataProps."+s}}if(r.trainingInfo!=null&&r.hasOwnProperty("trainingInfo")){if(!Array.isArray(r.trainingInfo))return"trainingInfo: array expected";for(var i=0;i<r.trainingInfo.length;++i){var s=d.onnx.TrainingInfoProto.verify(r.trainingInfo[i]);if(s)return"trainingInfo."+s}}if(r.functions!=null&&r.hasOwnProperty("functions")){if(!Array.isArray(r.functions))return"functions: array expected";for(var i=0;i<r.functions.length;++i){var s=d.onnx.FunctionProto.verify(r.functions[i]);if(s)return"functions."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.ModelProto)return r;var i=new d.onnx.ModelProto;if(r.irVersion!=null&&(l.Long?(i.irVersion=l.Long.fromValue(r.irVersion)).unsigned=!1:typeof r.irVersion=="string"?i.irVersion=parseInt(r.irVersion,10):typeof r.irVersion=="number"?i.irVersion=r.irVersion:typeof r.irVersion=="object"&&(i.irVersion=new l.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber())),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.ModelProto.opsetImport: array expected");i.opsetImport=[];for(var s=0;s<r.opsetImport.length;++s){if(typeof r.opsetImport[s]!="object")throw TypeError(".onnx.ModelProto.opsetImport: object expected");i.opsetImport[s]=d.onnx.OperatorSetIdProto.fromObject(r.opsetImport[s])}}if(r.producerName!=null&&(i.producerName=String(r.producerName)),r.producerVersion!=null&&(i.producerVersion=String(r.producerVersion)),r.domain!=null&&(i.domain=String(r.domain)),r.modelVersion!=null&&(l.Long?(i.modelVersion=l.Long.fromValue(r.modelVersion)).unsigned=!1:typeof r.modelVersion=="string"?i.modelVersion=parseInt(r.modelVersion,10):typeof r.modelVersion=="number"?i.modelVersion=r.modelVersion:typeof r.modelVersion=="object"&&(i.modelVersion=new l.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber())),r.docString!=null&&(i.docString=String(r.docString)),r.graph!=null){if(typeof r.graph!="object")throw TypeError(".onnx.ModelProto.graph: object expected");i.graph=d.onnx.GraphProto.fromObject(r.graph)}if(r.metadataProps){if(!Array.isArray(r.metadataProps))throw TypeError(".onnx.ModelProto.metadataProps: array expected");i.metadataProps=[];for(var s=0;s<r.metadataProps.length;++s){if(typeof r.metadataProps[s]!="object")throw TypeError(".onnx.ModelProto.metadataProps: object expected");i.metadataProps[s]=d.onnx.StringStringEntryProto.fromObject(r.metadataProps[s])}}if(r.trainingInfo){if(!Array.isArray(r.trainingInfo))throw TypeError(".onnx.ModelProto.trainingInfo: array expected");i.trainingInfo=[];for(var s=0;s<r.trainingInfo.length;++s){if(typeof r.trainingInfo[s]!="object")throw TypeError(".onnx.ModelProto.trainingInfo: object expected");i.trainingInfo[s]=d.onnx.TrainingInfoProto.fromObject(r.trainingInfo[s])}}if(r.functions){if(!Array.isArray(r.functions))throw TypeError(".onnx.ModelProto.functions: array expected");i.functions=[];for(var s=0;s<r.functions.length;++s){if(typeof r.functions[s]!="object")throw TypeError(".onnx.ModelProto.functions: object expected");i.functions[s]=d.onnx.FunctionProto.fromObject(r.functions[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.opsetImport=[],s.metadataProps=[],s.trainingInfo=[],s.functions=[]),i.defaults){if(l.Long){var c=new l.Long(0,0,!1);s.irVersion=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else s.irVersion=i.longs===String?"0":0;if(s.producerName="",s.producerVersion="",s.domain="",l.Long){var c=new l.Long(0,0,!1);s.modelVersion=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else s.modelVersion=i.longs===String?"0":0;s.docString="",s.graph=null}if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&(typeof r.irVersion=="number"?s.irVersion=i.longs===String?String(r.irVersion):r.irVersion:s.irVersion=i.longs===String?l.Long.prototype.toString.call(r.irVersion):i.longs===Number?new l.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber():r.irVersion),r.producerName!=null&&r.hasOwnProperty("producerName")&&(s.producerName=r.producerName),r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&(s.producerVersion=r.producerVersion),r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&(typeof r.modelVersion=="number"?s.modelVersion=i.longs===String?String(r.modelVersion):r.modelVersion:s.modelVersion=i.longs===String?l.Long.prototype.toString.call(r.modelVersion):i.longs===Number?new l.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber():r.modelVersion),r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.graph!=null&&r.hasOwnProperty("graph")&&(s.graph=d.onnx.GraphProto.toObject(r.graph,i)),r.opsetImport&&r.opsetImport.length){s.opsetImport=[];for(var h=0;h<r.opsetImport.length;++h)s.opsetImport[h]=d.onnx.OperatorSetIdProto.toObject(r.opsetImport[h],i)}if(r.metadataProps&&r.metadataProps.length){s.metadataProps=[];for(var h=0;h<r.metadataProps.length;++h)s.metadataProps[h]=d.onnx.StringStringEntryProto.toObject(r.metadataProps[h],i)}if(r.trainingInfo&&r.trainingInfo.length){s.trainingInfo=[];for(var h=0;h<r.trainingInfo.length;++h)s.trainingInfo[h]=d.onnx.TrainingInfoProto.toObject(r.trainingInfo[h],i)}if(r.functions&&r.functions.length){s.functions=[];for(var h=0;h<r.functions.length;++h)s.functions[h]=d.onnx.FunctionProto.toObject(r.functions[h],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ModelProto"},a})(),p.StringStringEntryProto=(function(){function a(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.key="",a.prototype.value="",a.create=function(r){return new a(r)},a.encode=function(r,i){return i||(i=u.create()),r.key!=null&&Object.hasOwnProperty.call(r,"key")&&i.uint32(10).string(r.key),r.value!=null&&Object.hasOwnProperty.call(r,"value")&&i.uint32(18).string(r.value),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.StringStringEntryProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.key=r.string();break}case 2:{c.value=r.string();break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){return typeof r!="object"||r===null?"object expected":r.key!=null&&r.hasOwnProperty("key")&&!l.isString(r.key)?"key: string expected":r.value!=null&&r.hasOwnProperty("value")&&!l.isString(r.value)?"value: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.StringStringEntryProto)return r;var i=new d.onnx.StringStringEntryProto;return r.key!=null&&(i.key=String(r.key)),r.value!=null&&(i.value=String(r.value)),i},a.toObject=function(r,i){i||(i={});var s={};return i.defaults&&(s.key="",s.value=""),r.key!=null&&r.hasOwnProperty("key")&&(s.key=r.key),r.value!=null&&r.hasOwnProperty("value")&&(s.value=r.value),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.StringStringEntryProto"},a})(),p.TensorAnnotation=(function(){function a(r){if(this.quantParameterTensorNames=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.tensorName="",a.prototype.quantParameterTensorNames=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.tensorName!=null&&Object.hasOwnProperty.call(r,"tensorName")&&i.uint32(10).string(r.tensorName),r.quantParameterTensorNames!=null&&r.quantParameterTensorNames.length)for(var s=0;s<r.quantParameterTensorNames.length;++s)d.onnx.StringStringEntryProto.encode(r.quantParameterTensorNames[s],i.uint32(18).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.TensorAnnotation;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.tensorName=r.string();break}case 2:{c.quantParameterTensorNames&&c.quantParameterTensorNames.length||(c.quantParameterTensorNames=[]),c.quantParameterTensorNames.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.tensorName!=null&&r.hasOwnProperty("tensorName")&&!l.isString(r.tensorName))return"tensorName: string expected";if(r.quantParameterTensorNames!=null&&r.hasOwnProperty("quantParameterTensorNames")){if(!Array.isArray(r.quantParameterTensorNames))return"quantParameterTensorNames: array expected";for(var i=0;i<r.quantParameterTensorNames.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.quantParameterTensorNames[i]);if(s)return"quantParameterTensorNames."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.TensorAnnotation)return r;var i=new d.onnx.TensorAnnotation;if(r.tensorName!=null&&(i.tensorName=String(r.tensorName)),r.quantParameterTensorNames){if(!Array.isArray(r.quantParameterTensorNames))throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: array expected");i.quantParameterTensorNames=[];for(var s=0;s<r.quantParameterTensorNames.length;++s){if(typeof r.quantParameterTensorNames[s]!="object")throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: object expected");i.quantParameterTensorNames[s]=d.onnx.StringStringEntryProto.fromObject(r.quantParameterTensorNames[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.quantParameterTensorNames=[]),i.defaults&&(s.tensorName=""),r.tensorName!=null&&r.hasOwnProperty("tensorName")&&(s.tensorName=r.tensorName),r.quantParameterTensorNames&&r.quantParameterTensorNames.length){s.quantParameterTensorNames=[];for(var c=0;c<r.quantParameterTensorNames.length;++c)s.quantParameterTensorNames[c]=d.onnx.StringStringEntryProto.toObject(r.quantParameterTensorNames[c],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorAnnotation"},a})(),p.GraphProto=(function(){function a(r){if(this.node=[],this.initializer=[],this.sparseInitializer=[],this.input=[],this.output=[],this.valueInfo=[],this.quantizationAnnotation=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.node=l.emptyArray,a.prototype.name="",a.prototype.initializer=l.emptyArray,a.prototype.sparseInitializer=l.emptyArray,a.prototype.docString="",a.prototype.input=l.emptyArray,a.prototype.output=l.emptyArray,a.prototype.valueInfo=l.emptyArray,a.prototype.quantizationAnnotation=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.node!=null&&r.node.length)for(var s=0;s<r.node.length;++s)d.onnx.NodeProto.encode(r.node[s],i.uint32(10).fork()).ldelim();if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(18).string(r.name),r.initializer!=null&&r.initializer.length)for(var s=0;s<r.initializer.length;++s)d.onnx.TensorProto.encode(r.initializer[s],i.uint32(42).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(82).string(r.docString),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)d.onnx.ValueInfoProto.encode(r.input[s],i.uint32(90).fork()).ldelim();if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)d.onnx.ValueInfoProto.encode(r.output[s],i.uint32(98).fork()).ldelim();if(r.valueInfo!=null&&r.valueInfo.length)for(var s=0;s<r.valueInfo.length;++s)d.onnx.ValueInfoProto.encode(r.valueInfo[s],i.uint32(106).fork()).ldelim();if(r.quantizationAnnotation!=null&&r.quantizationAnnotation.length)for(var s=0;s<r.quantizationAnnotation.length;++s)d.onnx.TensorAnnotation.encode(r.quantizationAnnotation[s],i.uint32(114).fork()).ldelim();if(r.sparseInitializer!=null&&r.sparseInitializer.length)for(var s=0;s<r.sparseInitializer.length;++s)d.onnx.SparseTensorProto.encode(r.sparseInitializer[s],i.uint32(122).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.GraphProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.node&&c.node.length||(c.node=[]),c.node.push(d.onnx.NodeProto.decode(r,r.uint32()));break}case 2:{c.name=r.string();break}case 5:{c.initializer&&c.initializer.length||(c.initializer=[]),c.initializer.push(d.onnx.TensorProto.decode(r,r.uint32()));break}case 15:{c.sparseInitializer&&c.sparseInitializer.length||(c.sparseInitializer=[]),c.sparseInitializer.push(d.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 10:{c.docString=r.string();break}case 11:{c.input&&c.input.length||(c.input=[]),c.input.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 12:{c.output&&c.output.length||(c.output=[]),c.output.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 13:{c.valueInfo&&c.valueInfo.length||(c.valueInfo=[]),c.valueInfo.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 14:{c.quantizationAnnotation&&c.quantizationAnnotation.length||(c.quantizationAnnotation=[]),c.quantizationAnnotation.push(d.onnx.TensorAnnotation.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var i=0;i<r.node.length;++i){var s=d.onnx.NodeProto.verify(r.node[i]);if(s)return"node."+s}}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.initializer!=null&&r.hasOwnProperty("initializer")){if(!Array.isArray(r.initializer))return"initializer: array expected";for(var i=0;i<r.initializer.length;++i){var s=d.onnx.TensorProto.verify(r.initializer[i]);if(s)return"initializer."+s}}if(r.sparseInitializer!=null&&r.hasOwnProperty("sparseInitializer")){if(!Array.isArray(r.sparseInitializer))return"sparseInitializer: array expected";for(var i=0;i<r.sparseInitializer.length;++i){var s=d.onnx.SparseTensorProto.verify(r.sparseInitializer[i]);if(s)return"sparseInitializer."+s}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i){var s=d.onnx.ValueInfoProto.verify(r.input[i]);if(s)return"input."+s}}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i){var s=d.onnx.ValueInfoProto.verify(r.output[i]);if(s)return"output."+s}}if(r.valueInfo!=null&&r.hasOwnProperty("valueInfo")){if(!Array.isArray(r.valueInfo))return"valueInfo: array expected";for(var i=0;i<r.valueInfo.length;++i){var s=d.onnx.ValueInfoProto.verify(r.valueInfo[i]);if(s)return"valueInfo."+s}}if(r.quantizationAnnotation!=null&&r.hasOwnProperty("quantizationAnnotation")){if(!Array.isArray(r.quantizationAnnotation))return"quantizationAnnotation: array expected";for(var i=0;i<r.quantizationAnnotation.length;++i){var s=d.onnx.TensorAnnotation.verify(r.quantizationAnnotation[i]);if(s)return"quantizationAnnotation."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.GraphProto)return r;var i=new d.onnx.GraphProto;if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.GraphProto.node: array expected");i.node=[];for(var s=0;s<r.node.length;++s){if(typeof r.node[s]!="object")throw TypeError(".onnx.GraphProto.node: object expected");i.node[s]=d.onnx.NodeProto.fromObject(r.node[s])}}if(r.name!=null&&(i.name=String(r.name)),r.initializer){if(!Array.isArray(r.initializer))throw TypeError(".onnx.GraphProto.initializer: array expected");i.initializer=[];for(var s=0;s<r.initializer.length;++s){if(typeof r.initializer[s]!="object")throw TypeError(".onnx.GraphProto.initializer: object expected");i.initializer[s]=d.onnx.TensorProto.fromObject(r.initializer[s])}}if(r.sparseInitializer){if(!Array.isArray(r.sparseInitializer))throw TypeError(".onnx.GraphProto.sparseInitializer: array expected");i.sparseInitializer=[];for(var s=0;s<r.sparseInitializer.length;++s){if(typeof r.sparseInitializer[s]!="object")throw TypeError(".onnx.GraphProto.sparseInitializer: object expected");i.sparseInitializer[s]=d.onnx.SparseTensorProto.fromObject(r.sparseInitializer[s])}}if(r.docString!=null&&(i.docString=String(r.docString)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.GraphProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s){if(typeof r.input[s]!="object")throw TypeError(".onnx.GraphProto.input: object expected");i.input[s]=d.onnx.ValueInfoProto.fromObject(r.input[s])}}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.GraphProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s){if(typeof r.output[s]!="object")throw TypeError(".onnx.GraphProto.output: object expected");i.output[s]=d.onnx.ValueInfoProto.fromObject(r.output[s])}}if(r.valueInfo){if(!Array.isArray(r.valueInfo))throw TypeError(".onnx.GraphProto.valueInfo: array expected");i.valueInfo=[];for(var s=0;s<r.valueInfo.length;++s){if(typeof r.valueInfo[s]!="object")throw TypeError(".onnx.GraphProto.valueInfo: object expected");i.valueInfo[s]=d.onnx.ValueInfoProto.fromObject(r.valueInfo[s])}}if(r.quantizationAnnotation){if(!Array.isArray(r.quantizationAnnotation))throw TypeError(".onnx.GraphProto.quantizationAnnotation: array expected");i.quantizationAnnotation=[];for(var s=0;s<r.quantizationAnnotation.length;++s){if(typeof r.quantizationAnnotation[s]!="object")throw TypeError(".onnx.GraphProto.quantizationAnnotation: object expected");i.quantizationAnnotation[s]=d.onnx.TensorAnnotation.fromObject(r.quantizationAnnotation[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.node=[],s.initializer=[],s.input=[],s.output=[],s.valueInfo=[],s.quantizationAnnotation=[],s.sparseInitializer=[]),i.defaults&&(s.name="",s.docString=""),r.node&&r.node.length){s.node=[];for(var c=0;c<r.node.length;++c)s.node[c]=d.onnx.NodeProto.toObject(r.node[c],i)}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.initializer&&r.initializer.length){s.initializer=[];for(var c=0;c<r.initializer.length;++c)s.initializer[c]=d.onnx.TensorProto.toObject(r.initializer[c],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.input&&r.input.length){s.input=[];for(var c=0;c<r.input.length;++c)s.input[c]=d.onnx.ValueInfoProto.toObject(r.input[c],i)}if(r.output&&r.output.length){s.output=[];for(var c=0;c<r.output.length;++c)s.output[c]=d.onnx.ValueInfoProto.toObject(r.output[c],i)}if(r.valueInfo&&r.valueInfo.length){s.valueInfo=[];for(var c=0;c<r.valueInfo.length;++c)s.valueInfo[c]=d.onnx.ValueInfoProto.toObject(r.valueInfo[c],i)}if(r.quantizationAnnotation&&r.quantizationAnnotation.length){s.quantizationAnnotation=[];for(var c=0;c<r.quantizationAnnotation.length;++c)s.quantizationAnnotation[c]=d.onnx.TensorAnnotation.toObject(r.quantizationAnnotation[c],i)}if(r.sparseInitializer&&r.sparseInitializer.length){s.sparseInitializer=[];for(var c=0;c<r.sparseInitializer.length;++c)s.sparseInitializer[c]=d.onnx.SparseTensorProto.toObject(r.sparseInitializer[c],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.GraphProto"},a})(),p.TensorProto=(function(){function a(r){if(this.dims=[],this.floatData=[],this.int32Data=[],this.stringData=[],this.int64Data=[],this.externalData=[],this.doubleData=[],this.uint64Data=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.dims=l.emptyArray,a.prototype.dataType=0,a.prototype.segment=null,a.prototype.floatData=l.emptyArray,a.prototype.int32Data=l.emptyArray,a.prototype.stringData=l.emptyArray,a.prototype.int64Data=l.emptyArray,a.prototype.name="",a.prototype.docString="",a.prototype.rawData=l.newBuffer([]),a.prototype.externalData=l.emptyArray,a.prototype.dataLocation=0,a.prototype.doubleData=l.emptyArray,a.prototype.uint64Data=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.dims!=null&&r.dims.length){i.uint32(10).fork();for(var s=0;s<r.dims.length;++s)i.int64(r.dims[s]);i.ldelim()}if(r.dataType!=null&&Object.hasOwnProperty.call(r,"dataType")&&i.uint32(16).int32(r.dataType),r.segment!=null&&Object.hasOwnProperty.call(r,"segment")&&d.onnx.TensorProto.Segment.encode(r.segment,i.uint32(26).fork()).ldelim(),r.floatData!=null&&r.floatData.length){i.uint32(34).fork();for(var s=0;s<r.floatData.length;++s)i.float(r.floatData[s]);i.ldelim()}if(r.int32Data!=null&&r.int32Data.length){i.uint32(42).fork();for(var s=0;s<r.int32Data.length;++s)i.int32(r.int32Data[s]);i.ldelim()}if(r.stringData!=null&&r.stringData.length)for(var s=0;s<r.stringData.length;++s)i.uint32(50).bytes(r.stringData[s]);if(r.int64Data!=null&&r.int64Data.length){i.uint32(58).fork();for(var s=0;s<r.int64Data.length;++s)i.int64(r.int64Data[s]);i.ldelim()}if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(66).string(r.name),r.rawData!=null&&Object.hasOwnProperty.call(r,"rawData")&&i.uint32(74).bytes(r.rawData),r.doubleData!=null&&r.doubleData.length){i.uint32(82).fork();for(var s=0;s<r.doubleData.length;++s)i.double(r.doubleData[s]);i.ldelim()}if(r.uint64Data!=null&&r.uint64Data.length){i.uint32(90).fork();for(var s=0;s<r.uint64Data.length;++s)i.uint64(r.uint64Data[s]);i.ldelim()}if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(98).string(r.docString),r.externalData!=null&&r.externalData.length)for(var s=0;s<r.externalData.length;++s)d.onnx.StringStringEntryProto.encode(r.externalData[s],i.uint32(106).fork()).ldelim();return r.dataLocation!=null&&Object.hasOwnProperty.call(r,"dataLocation")&&i.uint32(112).int32(r.dataLocation),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.TensorProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{if(c.dims&&c.dims.length||(c.dims=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)c.dims.push(r.int64());else c.dims.push(r.int64());break}case 2:{c.dataType=r.int32();break}case 3:{c.segment=d.onnx.TensorProto.Segment.decode(r,r.uint32());break}case 4:{if(c.floatData&&c.floatData.length||(c.floatData=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)c.floatData.push(r.float());else c.floatData.push(r.float());break}case 5:{if(c.int32Data&&c.int32Data.length||(c.int32Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)c.int32Data.push(r.int32());else c.int32Data.push(r.int32());break}case 6:{c.stringData&&c.stringData.length||(c.stringData=[]),c.stringData.push(r.bytes());break}case 7:{if(c.int64Data&&c.int64Data.length||(c.int64Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)c.int64Data.push(r.int64());else c.int64Data.push(r.int64());break}case 8:{c.name=r.string();break}case 12:{c.docString=r.string();break}case 9:{c.rawData=r.bytes();break}case 13:{c.externalData&&c.externalData.length||(c.externalData=[]),c.externalData.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 14:{c.dataLocation=r.int32();break}case 10:{if(c.doubleData&&c.doubleData.length||(c.doubleData=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)c.doubleData.push(r.double());else c.doubleData.push(r.double());break}case 11:{if(c.uint64Data&&c.uint64Data.length||(c.uint64Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)c.uint64Data.push(r.uint64());else c.uint64Data.push(r.uint64());break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var i=0;i<r.dims.length;++i)if(!l.isInteger(r.dims[i])&&!(r.dims[i]&&l.isInteger(r.dims[i].low)&&l.isInteger(r.dims[i].high)))return"dims: integer|Long[] expected"}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&!l.isInteger(r.dataType))return"dataType: integer expected";if(r.segment!=null&&r.hasOwnProperty("segment")){var s=d.onnx.TensorProto.Segment.verify(r.segment);if(s)return"segment."+s}if(r.floatData!=null&&r.hasOwnProperty("floatData")){if(!Array.isArray(r.floatData))return"floatData: array expected";for(var i=0;i<r.floatData.length;++i)if(typeof r.floatData[i]!="number")return"floatData: number[] expected"}if(r.int32Data!=null&&r.hasOwnProperty("int32Data")){if(!Array.isArray(r.int32Data))return"int32Data: array expected";for(var i=0;i<r.int32Data.length;++i)if(!l.isInteger(r.int32Data[i]))return"int32Data: integer[] expected"}if(r.stringData!=null&&r.hasOwnProperty("stringData")){if(!Array.isArray(r.stringData))return"stringData: array expected";for(var i=0;i<r.stringData.length;++i)if(!(r.stringData[i]&&typeof r.stringData[i].length=="number"||l.isString(r.stringData[i])))return"stringData: buffer[] expected"}if(r.int64Data!=null&&r.hasOwnProperty("int64Data")){if(!Array.isArray(r.int64Data))return"int64Data: array expected";for(var i=0;i<r.int64Data.length;++i)if(!l.isInteger(r.int64Data[i])&&!(r.int64Data[i]&&l.isInteger(r.int64Data[i].low)&&l.isInteger(r.int64Data[i].high)))return"int64Data: integer|Long[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.rawData!=null&&r.hasOwnProperty("rawData")&&!(r.rawData&&typeof r.rawData.length=="number"||l.isString(r.rawData)))return"rawData: buffer expected";if(r.externalData!=null&&r.hasOwnProperty("externalData")){if(!Array.isArray(r.externalData))return"externalData: array expected";for(var i=0;i<r.externalData.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.externalData[i]);if(s)return"externalData."+s}}if(r.dataLocation!=null&&r.hasOwnProperty("dataLocation"))switch(r.dataLocation){default:return"dataLocation: enum value expected";case 0:case 1:break}if(r.doubleData!=null&&r.hasOwnProperty("doubleData")){if(!Array.isArray(r.doubleData))return"doubleData: array expected";for(var i=0;i<r.doubleData.length;++i)if(typeof r.doubleData[i]!="number")return"doubleData: number[] expected"}if(r.uint64Data!=null&&r.hasOwnProperty("uint64Data")){if(!Array.isArray(r.uint64Data))return"uint64Data: array expected";for(var i=0;i<r.uint64Data.length;++i)if(!l.isInteger(r.uint64Data[i])&&!(r.uint64Data[i]&&l.isInteger(r.uint64Data[i].low)&&l.isInteger(r.uint64Data[i].high)))return"uint64Data: integer|Long[] expected"}return null},a.fromObject=function(r){if(r instanceof d.onnx.TensorProto)return r;var i=new d.onnx.TensorProto;if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.TensorProto.dims: array expected");i.dims=[];for(var s=0;s<r.dims.length;++s)l.Long?(i.dims[s]=l.Long.fromValue(r.dims[s])).unsigned=!1:typeof r.dims[s]=="string"?i.dims[s]=parseInt(r.dims[s],10):typeof r.dims[s]=="number"?i.dims[s]=r.dims[s]:typeof r.dims[s]=="object"&&(i.dims[s]=new l.LongBits(r.dims[s].low>>>0,r.dims[s].high>>>0).toNumber())}if(r.dataType!=null&&(i.dataType=r.dataType|0),r.segment!=null){if(typeof r.segment!="object")throw TypeError(".onnx.TensorProto.segment: object expected");i.segment=d.onnx.TensorProto.Segment.fromObject(r.segment)}if(r.floatData){if(!Array.isArray(r.floatData))throw TypeError(".onnx.TensorProto.floatData: array expected");i.floatData=[];for(var s=0;s<r.floatData.length;++s)i.floatData[s]=Number(r.floatData[s])}if(r.int32Data){if(!Array.isArray(r.int32Data))throw TypeError(".onnx.TensorProto.int32Data: array expected");i.int32Data=[];for(var s=0;s<r.int32Data.length;++s)i.int32Data[s]=r.int32Data[s]|0}if(r.stringData){if(!Array.isArray(r.stringData))throw TypeError(".onnx.TensorProto.stringData: array expected");i.stringData=[];for(var s=0;s<r.stringData.length;++s)typeof r.stringData[s]=="string"?l.base64.decode(r.stringData[s],i.stringData[s]=l.newBuffer(l.base64.length(r.stringData[s])),0):r.stringData[s].length>=0&&(i.stringData[s]=r.stringData[s])}if(r.int64Data){if(!Array.isArray(r.int64Data))throw TypeError(".onnx.TensorProto.int64Data: array expected");i.int64Data=[];for(var s=0;s<r.int64Data.length;++s)l.Long?(i.int64Data[s]=l.Long.fromValue(r.int64Data[s])).unsigned=!1:typeof r.int64Data[s]=="string"?i.int64Data[s]=parseInt(r.int64Data[s],10):typeof r.int64Data[s]=="number"?i.int64Data[s]=r.int64Data[s]:typeof r.int64Data[s]=="object"&&(i.int64Data[s]=new l.LongBits(r.int64Data[s].low>>>0,r.int64Data[s].high>>>0).toNumber())}if(r.name!=null&&(i.name=String(r.name)),r.docString!=null&&(i.docString=String(r.docString)),r.rawData!=null&&(typeof r.rawData=="string"?l.base64.decode(r.rawData,i.rawData=l.newBuffer(l.base64.length(r.rawData)),0):r.rawData.length>=0&&(i.rawData=r.rawData)),r.externalData){if(!Array.isArray(r.externalData))throw TypeError(".onnx.TensorProto.externalData: array expected");i.externalData=[];for(var s=0;s<r.externalData.length;++s){if(typeof r.externalData[s]!="object")throw TypeError(".onnx.TensorProto.externalData: object expected");i.externalData[s]=d.onnx.StringStringEntryProto.fromObject(r.externalData[s])}}switch(r.dataLocation){default:if(typeof r.dataLocation=="number"){i.dataLocation=r.dataLocation;break}break;case"DEFAULT":case 0:i.dataLocation=0;break;case"EXTERNAL":case 1:i.dataLocation=1;break}if(r.doubleData){if(!Array.isArray(r.doubleData))throw TypeError(".onnx.TensorProto.doubleData: array expected");i.doubleData=[];for(var s=0;s<r.doubleData.length;++s)i.doubleData[s]=Number(r.doubleData[s])}if(r.uint64Data){if(!Array.isArray(r.uint64Data))throw TypeError(".onnx.TensorProto.uint64Data: array expected");i.uint64Data=[];for(var s=0;s<r.uint64Data.length;++s)l.Long?(i.uint64Data[s]=l.Long.fromValue(r.uint64Data[s])).unsigned=!0:typeof r.uint64Data[s]=="string"?i.uint64Data[s]=parseInt(r.uint64Data[s],10):typeof r.uint64Data[s]=="number"?i.uint64Data[s]=r.uint64Data[s]:typeof r.uint64Data[s]=="object"&&(i.uint64Data[s]=new l.LongBits(r.uint64Data[s].low>>>0,r.uint64Data[s].high>>>0).toNumber(!0))}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dims=[],s.floatData=[],s.int32Data=[],s.stringData=[],s.int64Data=[],s.doubleData=[],s.uint64Data=[],s.externalData=[]),i.defaults&&(s.dataType=0,s.segment=null,s.name="",i.bytes===String?s.rawData="":(s.rawData=[],i.bytes!==Array&&(s.rawData=l.newBuffer(s.rawData))),s.docString="",s.dataLocation=i.enums===String?"DEFAULT":0),r.dims&&r.dims.length){s.dims=[];for(var c=0;c<r.dims.length;++c)typeof r.dims[c]=="number"?s.dims[c]=i.longs===String?String(r.dims[c]):r.dims[c]:s.dims[c]=i.longs===String?l.Long.prototype.toString.call(r.dims[c]):i.longs===Number?new l.LongBits(r.dims[c].low>>>0,r.dims[c].high>>>0).toNumber():r.dims[c]}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&(s.dataType=r.dataType),r.segment!=null&&r.hasOwnProperty("segment")&&(s.segment=d.onnx.TensorProto.Segment.toObject(r.segment,i)),r.floatData&&r.floatData.length){s.floatData=[];for(var c=0;c<r.floatData.length;++c)s.floatData[c]=i.json&&!isFinite(r.floatData[c])?String(r.floatData[c]):r.floatData[c]}if(r.int32Data&&r.int32Data.length){s.int32Data=[];for(var c=0;c<r.int32Data.length;++c)s.int32Data[c]=r.int32Data[c]}if(r.stringData&&r.stringData.length){s.stringData=[];for(var c=0;c<r.stringData.length;++c)s.stringData[c]=i.bytes===String?l.base64.encode(r.stringData[c],0,r.stringData[c].length):i.bytes===Array?Array.prototype.slice.call(r.stringData[c]):r.stringData[c]}if(r.int64Data&&r.int64Data.length){s.int64Data=[];for(var c=0;c<r.int64Data.length;++c)typeof r.int64Data[c]=="number"?s.int64Data[c]=i.longs===String?String(r.int64Data[c]):r.int64Data[c]:s.int64Data[c]=i.longs===String?l.Long.prototype.toString.call(r.int64Data[c]):i.longs===Number?new l.LongBits(r.int64Data[c].low>>>0,r.int64Data[c].high>>>0).toNumber():r.int64Data[c]}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.rawData!=null&&r.hasOwnProperty("rawData")&&(s.rawData=i.bytes===String?l.base64.encode(r.rawData,0,r.rawData.length):i.bytes===Array?Array.prototype.slice.call(r.rawData):r.rawData),r.doubleData&&r.doubleData.length){s.doubleData=[];for(var c=0;c<r.doubleData.length;++c)s.doubleData[c]=i.json&&!isFinite(r.doubleData[c])?String(r.doubleData[c]):r.doubleData[c]}if(r.uint64Data&&r.uint64Data.length){s.uint64Data=[];for(var c=0;c<r.uint64Data.length;++c)typeof r.uint64Data[c]=="number"?s.uint64Data[c]=i.longs===String?String(r.uint64Data[c]):r.uint64Data[c]:s.uint64Data[c]=i.longs===String?l.Long.prototype.toString.call(r.uint64Data[c]):i.longs===Number?new l.LongBits(r.uint64Data[c].low>>>0,r.uint64Data[c].high>>>0).toNumber(!0):r.uint64Data[c]}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.externalData&&r.externalData.length){s.externalData=[];for(var c=0;c<r.externalData.length;++c)s.externalData[c]=d.onnx.StringStringEntryProto.toObject(r.externalData[c],i)}return r.dataLocation!=null&&r.hasOwnProperty("dataLocation")&&(s.dataLocation=i.enums===String?d.onnx.TensorProto.DataLocation[r.dataLocation]===void 0?r.dataLocation:d.onnx.TensorProto.DataLocation[r.dataLocation]:r.dataLocation),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorProto"},a.DataType=(function(){var r={},i=Object.create(r);return i[r[0]="UNDEFINED"]=0,i[r[1]="FLOAT"]=1,i[r[2]="UINT8"]=2,i[r[3]="INT8"]=3,i[r[4]="UINT16"]=4,i[r[5]="INT16"]=5,i[r[6]="INT32"]=6,i[r[7]="INT64"]=7,i[r[8]="STRING"]=8,i[r[9]="BOOL"]=9,i[r[10]="FLOAT16"]=10,i[r[11]="DOUBLE"]=11,i[r[12]="UINT32"]=12,i[r[13]="UINT64"]=13,i[r[14]="COMPLEX64"]=14,i[r[15]="COMPLEX128"]=15,i[r[16]="BFLOAT16"]=16,i[r[17]="FLOAT8E4M3FN"]=17,i[r[18]="FLOAT8E4M3FNUZ"]=18,i[r[19]="FLOAT8E5M2"]=19,i[r[20]="FLOAT8E5M2FNUZ"]=20,i})(),a.Segment=(function(){function r(i){if(i)for(var s=Object.keys(i),c=0;c<s.length;++c)i[s[c]]!=null&&(this[s[c]]=i[s[c]])}return r.prototype.begin=l.Long?l.Long.fromBits(0,0,!1):0,r.prototype.end=l.Long?l.Long.fromBits(0,0,!1):0,r.create=function(i){return new r(i)},r.encode=function(i,s){return s||(s=u.create()),i.begin!=null&&Object.hasOwnProperty.call(i,"begin")&&s.uint32(8).int64(i.begin),i.end!=null&&Object.hasOwnProperty.call(i,"end")&&s.uint32(16).int64(i.end),s},r.encodeDelimited=function(i,s){return this.encode(i,s).ldelim()},r.decode=function(i,s){i instanceof o||(i=o.create(i));for(var c=s===void 0?i.len:i.pos+s,h=new d.onnx.TensorProto.Segment;i.pos<c;){var m=i.uint32();switch(m>>>3){case 1:{h.begin=i.int64();break}case 2:{h.end=i.int64();break}default:i.skipType(m&7);break}}return h},r.decodeDelimited=function(i){return i instanceof o||(i=new o(i)),this.decode(i,i.uint32())},r.verify=function(i){return typeof i!="object"||i===null?"object expected":i.begin!=null&&i.hasOwnProperty("begin")&&!l.isInteger(i.begin)&&!(i.begin&&l.isInteger(i.begin.low)&&l.isInteger(i.begin.high))?"begin: integer|Long expected":i.end!=null&&i.hasOwnProperty("end")&&!l.isInteger(i.end)&&!(i.end&&l.isInteger(i.end.low)&&l.isInteger(i.end.high))?"end: integer|Long expected":null},r.fromObject=function(i){if(i instanceof d.onnx.TensorProto.Segment)return i;var s=new d.onnx.TensorProto.Segment;return i.begin!=null&&(l.Long?(s.begin=l.Long.fromValue(i.begin)).unsigned=!1:typeof i.begin=="string"?s.begin=parseInt(i.begin,10):typeof i.begin=="number"?s.begin=i.begin:typeof i.begin=="object"&&(s.begin=new l.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber())),i.end!=null&&(l.Long?(s.end=l.Long.fromValue(i.end)).unsigned=!1:typeof i.end=="string"?s.end=parseInt(i.end,10):typeof i.end=="number"?s.end=i.end:typeof i.end=="object"&&(s.end=new l.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber())),s},r.toObject=function(i,s){s||(s={});var c={};if(s.defaults){if(l.Long){var h=new l.Long(0,0,!1);c.begin=s.longs===String?h.toString():s.longs===Number?h.toNumber():h}else c.begin=s.longs===String?"0":0;if(l.Long){var h=new l.Long(0,0,!1);c.end=s.longs===String?h.toString():s.longs===Number?h.toNumber():h}else c.end=s.longs===String?"0":0}return i.begin!=null&&i.hasOwnProperty("begin")&&(typeof i.begin=="number"?c.begin=s.longs===String?String(i.begin):i.begin:c.begin=s.longs===String?l.Long.prototype.toString.call(i.begin):s.longs===Number?new l.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber():i.begin),i.end!=null&&i.hasOwnProperty("end")&&(typeof i.end=="number"?c.end=s.longs===String?String(i.end):i.end:c.end=s.longs===String?l.Long.prototype.toString.call(i.end):s.longs===Number?new l.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber():i.end),c},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TensorProto.Segment"},r})(),a.DataLocation=(function(){var r={},i=Object.create(r);return i[r[0]="DEFAULT"]=0,i[r[1]="EXTERNAL"]=1,i})(),a})(),p.SparseTensorProto=(function(){function a(r){if(this.dims=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.values=null,a.prototype.indices=null,a.prototype.dims=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.values!=null&&Object.hasOwnProperty.call(r,"values")&&d.onnx.TensorProto.encode(r.values,i.uint32(10).fork()).ldelim(),r.indices!=null&&Object.hasOwnProperty.call(r,"indices")&&d.onnx.TensorProto.encode(r.indices,i.uint32(18).fork()).ldelim(),r.dims!=null&&r.dims.length){i.uint32(26).fork();for(var s=0;s<r.dims.length;++s)i.int64(r.dims[s]);i.ldelim()}return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.SparseTensorProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.values=d.onnx.TensorProto.decode(r,r.uint32());break}case 2:{c.indices=d.onnx.TensorProto.decode(r,r.uint32());break}case 3:{if(c.dims&&c.dims.length||(c.dims=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)c.dims.push(r.int64());else c.dims.push(r.int64());break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.values!=null&&r.hasOwnProperty("values")){var i=d.onnx.TensorProto.verify(r.values);if(i)return"values."+i}if(r.indices!=null&&r.hasOwnProperty("indices")){var i=d.onnx.TensorProto.verify(r.indices);if(i)return"indices."+i}if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var s=0;s<r.dims.length;++s)if(!l.isInteger(r.dims[s])&&!(r.dims[s]&&l.isInteger(r.dims[s].low)&&l.isInteger(r.dims[s].high)))return"dims: integer|Long[] expected"}return null},a.fromObject=function(r){if(r instanceof d.onnx.SparseTensorProto)return r;var i=new d.onnx.SparseTensorProto;if(r.values!=null){if(typeof r.values!="object")throw TypeError(".onnx.SparseTensorProto.values: object expected");i.values=d.onnx.TensorProto.fromObject(r.values)}if(r.indices!=null){if(typeof r.indices!="object")throw TypeError(".onnx.SparseTensorProto.indices: object expected");i.indices=d.onnx.TensorProto.fromObject(r.indices)}if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.SparseTensorProto.dims: array expected");i.dims=[];for(var s=0;s<r.dims.length;++s)l.Long?(i.dims[s]=l.Long.fromValue(r.dims[s])).unsigned=!1:typeof r.dims[s]=="string"?i.dims[s]=parseInt(r.dims[s],10):typeof r.dims[s]=="number"?i.dims[s]=r.dims[s]:typeof r.dims[s]=="object"&&(i.dims[s]=new l.LongBits(r.dims[s].low>>>0,r.dims[s].high>>>0).toNumber())}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dims=[]),i.defaults&&(s.values=null,s.indices=null),r.values!=null&&r.hasOwnProperty("values")&&(s.values=d.onnx.TensorProto.toObject(r.values,i)),r.indices!=null&&r.hasOwnProperty("indices")&&(s.indices=d.onnx.TensorProto.toObject(r.indices,i)),r.dims&&r.dims.length){s.dims=[];for(var c=0;c<r.dims.length;++c)typeof r.dims[c]=="number"?s.dims[c]=i.longs===String?String(r.dims[c]):r.dims[c]:s.dims[c]=i.longs===String?l.Long.prototype.toString.call(r.dims[c]):i.longs===Number?new l.LongBits(r.dims[c].low>>>0,r.dims[c].high>>>0).toNumber():r.dims[c]}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.SparseTensorProto"},a})(),p.TensorShapeProto=(function(){function a(r){if(this.dim=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.dim=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.dim!=null&&r.dim.length)for(var s=0;s<r.dim.length;++s)d.onnx.TensorShapeProto.Dimension.encode(r.dim[s],i.uint32(10).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.TensorShapeProto;r.pos<s;){var h=r.uint32();h>>>3===1?(c.dim&&c.dim.length||(c.dim=[]),c.dim.push(d.onnx.TensorShapeProto.Dimension.decode(r,r.uint32()))):r.skipType(h&7)}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dim!=null&&r.hasOwnProperty("dim")){if(!Array.isArray(r.dim))return"dim: array expected";for(var i=0;i<r.dim.length;++i){var s=d.onnx.TensorShapeProto.Dimension.verify(r.dim[i]);if(s)return"dim."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.TensorShapeProto)return r;var i=new d.onnx.TensorShapeProto;if(r.dim){if(!Array.isArray(r.dim))throw TypeError(".onnx.TensorShapeProto.dim: array expected");i.dim=[];for(var s=0;s<r.dim.length;++s){if(typeof r.dim[s]!="object")throw TypeError(".onnx.TensorShapeProto.dim: object expected");i.dim[s]=d.onnx.TensorShapeProto.Dimension.fromObject(r.dim[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dim=[]),r.dim&&r.dim.length){s.dim=[];for(var c=0;c<r.dim.length;++c)s.dim[c]=d.onnx.TensorShapeProto.Dimension.toObject(r.dim[c],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorShapeProto"},a.Dimension=(function(){function r(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}r.prototype.dimValue=null,r.prototype.dimParam=null,r.prototype.denotation="";var i;return Object.defineProperty(r.prototype,"value",{get:l.oneOfGetter(i=["dimValue","dimParam"]),set:l.oneOfSetter(i)}),r.create=function(s){return new r(s)},r.encode=function(s,c){return c||(c=u.create()),s.dimValue!=null&&Object.hasOwnProperty.call(s,"dimValue")&&c.uint32(8).int64(s.dimValue),s.dimParam!=null&&Object.hasOwnProperty.call(s,"dimParam")&&c.uint32(18).string(s.dimParam),s.denotation!=null&&Object.hasOwnProperty.call(s,"denotation")&&c.uint32(26).string(s.denotation),c},r.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},r.decode=function(s,c){s instanceof o||(s=o.create(s));for(var h=c===void 0?s.len:s.pos+c,m=new d.onnx.TensorShapeProto.Dimension;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.dimValue=s.int64();break}case 2:{m.dimParam=s.string();break}case 3:{m.denotation=s.string();break}default:s.skipType(b&7);break}}return m},r.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},r.verify=function(s){if(typeof s!="object"||s===null)return"object expected";var c={};if(s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(c.value=1,!l.isInteger(s.dimValue)&&!(s.dimValue&&l.isInteger(s.dimValue.low)&&l.isInteger(s.dimValue.high))))return"dimValue: integer|Long expected";if(s.dimParam!=null&&s.hasOwnProperty("dimParam")){if(c.value===1)return"value: multiple values";if(c.value=1,!l.isString(s.dimParam))return"dimParam: string expected"}return s.denotation!=null&&s.hasOwnProperty("denotation")&&!l.isString(s.denotation)?"denotation: string expected":null},r.fromObject=function(s){if(s instanceof d.onnx.TensorShapeProto.Dimension)return s;var c=new d.onnx.TensorShapeProto.Dimension;return s.dimValue!=null&&(l.Long?(c.dimValue=l.Long.fromValue(s.dimValue)).unsigned=!1:typeof s.dimValue=="string"?c.dimValue=parseInt(s.dimValue,10):typeof s.dimValue=="number"?c.dimValue=s.dimValue:typeof s.dimValue=="object"&&(c.dimValue=new l.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber())),s.dimParam!=null&&(c.dimParam=String(s.dimParam)),s.denotation!=null&&(c.denotation=String(s.denotation)),c},r.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.denotation=""),s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(typeof s.dimValue=="number"?h.dimValue=c.longs===String?String(s.dimValue):s.dimValue:h.dimValue=c.longs===String?l.Long.prototype.toString.call(s.dimValue):c.longs===Number?new l.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber():s.dimValue,c.oneofs&&(h.value="dimValue")),s.dimParam!=null&&s.hasOwnProperty("dimParam")&&(h.dimParam=s.dimParam,c.oneofs&&(h.value="dimParam")),s.denotation!=null&&s.hasOwnProperty("denotation")&&(h.denotation=s.denotation),h},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TensorShapeProto.Dimension"},r})(),a})(),p.TypeProto=(function(){function a(i){if(i)for(var s=Object.keys(i),c=0;c<s.length;++c)i[s[c]]!=null&&(this[s[c]]=i[s[c]])}a.prototype.tensorType=null,a.prototype.sequenceType=null,a.prototype.mapType=null,a.prototype.optionalType=null,a.prototype.sparseTensorType=null,a.prototype.denotation="";var r;return Object.defineProperty(a.prototype,"value",{get:l.oneOfGetter(r=["tensorType","sequenceType","mapType","optionalType","sparseTensorType"]),set:l.oneOfSetter(r)}),a.create=function(i){return new a(i)},a.encode=function(i,s){return s||(s=u.create()),i.tensorType!=null&&Object.hasOwnProperty.call(i,"tensorType")&&d.onnx.TypeProto.Tensor.encode(i.tensorType,s.uint32(10).fork()).ldelim(),i.sequenceType!=null&&Object.hasOwnProperty.call(i,"sequenceType")&&d.onnx.TypeProto.Sequence.encode(i.sequenceType,s.uint32(34).fork()).ldelim(),i.mapType!=null&&Object.hasOwnProperty.call(i,"mapType")&&d.onnx.TypeProto.Map.encode(i.mapType,s.uint32(42).fork()).ldelim(),i.denotation!=null&&Object.hasOwnProperty.call(i,"denotation")&&s.uint32(50).string(i.denotation),i.sparseTensorType!=null&&Object.hasOwnProperty.call(i,"sparseTensorType")&&d.onnx.TypeProto.SparseTensor.encode(i.sparseTensorType,s.uint32(66).fork()).ldelim(),i.optionalType!=null&&Object.hasOwnProperty.call(i,"optionalType")&&d.onnx.TypeProto.Optional.encode(i.optionalType,s.uint32(74).fork()).ldelim(),s},a.encodeDelimited=function(i,s){return this.encode(i,s).ldelim()},a.decode=function(i,s){i instanceof o||(i=o.create(i));for(var c=s===void 0?i.len:i.pos+s,h=new d.onnx.TypeProto;i.pos<c;){var m=i.uint32();switch(m>>>3){case 1:{h.tensorType=d.onnx.TypeProto.Tensor.decode(i,i.uint32());break}case 4:{h.sequenceType=d.onnx.TypeProto.Sequence.decode(i,i.uint32());break}case 5:{h.mapType=d.onnx.TypeProto.Map.decode(i,i.uint32());break}case 9:{h.optionalType=d.onnx.TypeProto.Optional.decode(i,i.uint32());break}case 8:{h.sparseTensorType=d.onnx.TypeProto.SparseTensor.decode(i,i.uint32());break}case 6:{h.denotation=i.string();break}default:i.skipType(m&7);break}}return h},a.decodeDelimited=function(i){return i instanceof o||(i=new o(i)),this.decode(i,i.uint32())},a.verify=function(i){if(typeof i!="object"||i===null)return"object expected";var s={};if(i.tensorType!=null&&i.hasOwnProperty("tensorType")){s.value=1;{var c=d.onnx.TypeProto.Tensor.verify(i.tensorType);if(c)return"tensorType."+c}}if(i.sequenceType!=null&&i.hasOwnProperty("sequenceType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=d.onnx.TypeProto.Sequence.verify(i.sequenceType);if(c)return"sequenceType."+c}}if(i.mapType!=null&&i.hasOwnProperty("mapType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=d.onnx.TypeProto.Map.verify(i.mapType);if(c)return"mapType."+c}}if(i.optionalType!=null&&i.hasOwnProperty("optionalType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=d.onnx.TypeProto.Optional.verify(i.optionalType);if(c)return"optionalType."+c}}if(i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=d.onnx.TypeProto.SparseTensor.verify(i.sparseTensorType);if(c)return"sparseTensorType."+c}}return i.denotation!=null&&i.hasOwnProperty("denotation")&&!l.isString(i.denotation)?"denotation: string expected":null},a.fromObject=function(i){if(i instanceof d.onnx.TypeProto)return i;var s=new d.onnx.TypeProto;if(i.tensorType!=null){if(typeof i.tensorType!="object")throw TypeError(".onnx.TypeProto.tensorType: object expected");s.tensorType=d.onnx.TypeProto.Tensor.fromObject(i.tensorType)}if(i.sequenceType!=null){if(typeof i.sequenceType!="object")throw TypeError(".onnx.TypeProto.sequenceType: object expected");s.sequenceType=d.onnx.TypeProto.Sequence.fromObject(i.sequenceType)}if(i.mapType!=null){if(typeof i.mapType!="object")throw TypeError(".onnx.TypeProto.mapType: object expected");s.mapType=d.onnx.TypeProto.Map.fromObject(i.mapType)}if(i.optionalType!=null){if(typeof i.optionalType!="object")throw TypeError(".onnx.TypeProto.optionalType: object expected");s.optionalType=d.onnx.TypeProto.Optional.fromObject(i.optionalType)}if(i.sparseTensorType!=null){if(typeof i.sparseTensorType!="object")throw TypeError(".onnx.TypeProto.sparseTensorType: object expected");s.sparseTensorType=d.onnx.TypeProto.SparseTensor.fromObject(i.sparseTensorType)}return i.denotation!=null&&(s.denotation=String(i.denotation)),s},a.toObject=function(i,s){s||(s={});var c={};return s.defaults&&(c.denotation=""),i.tensorType!=null&&i.hasOwnProperty("tensorType")&&(c.tensorType=d.onnx.TypeProto.Tensor.toObject(i.tensorType,s),s.oneofs&&(c.value="tensorType")),i.sequenceType!=null&&i.hasOwnProperty("sequenceType")&&(c.sequenceType=d.onnx.TypeProto.Sequence.toObject(i.sequenceType,s),s.oneofs&&(c.value="sequenceType")),i.mapType!=null&&i.hasOwnProperty("mapType")&&(c.mapType=d.onnx.TypeProto.Map.toObject(i.mapType,s),s.oneofs&&(c.value="mapType")),i.denotation!=null&&i.hasOwnProperty("denotation")&&(c.denotation=i.denotation),i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")&&(c.sparseTensorType=d.onnx.TypeProto.SparseTensor.toObject(i.sparseTensorType,s),s.oneofs&&(c.value="sparseTensorType")),i.optionalType!=null&&i.hasOwnProperty("optionalType")&&(c.optionalType=d.onnx.TypeProto.Optional.toObject(i.optionalType,s),s.oneofs&&(c.value="optionalType")),c},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TypeProto"},a.Tensor=(function(){function i(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(s){return new i(s)},i.encode=function(s,c){return c||(c=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&c.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&d.onnx.TensorShapeProto.encode(s.shape,c.uint32(18).fork()).ldelim(),c},i.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},i.decode=function(s,c){s instanceof o||(s=o.create(s));for(var h=c===void 0?s.len:s.pos+c,m=new d.onnx.TypeProto.Tensor;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.elemType=s.int32();break}case 2:{m.shape=d.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!l.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var c=d.onnx.TensorShapeProto.verify(s.shape);if(c)return"shape."+c}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Tensor)return s;var c=new d.onnx.TypeProto.Tensor;if(s.elemType!=null&&(c.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.Tensor.shape: object expected");c.shape=d.onnx.TensorShapeProto.fromObject(s.shape)}return c},i.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.elemType=0,h.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(h.shape=d.onnx.TensorShapeProto.toObject(s.shape,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Tensor"},i})(),a.Sequence=(function(){function i(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}return i.prototype.elemType=null,i.create=function(s){return new i(s)},i.encode=function(s,c){return c||(c=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&d.onnx.TypeProto.encode(s.elemType,c.uint32(10).fork()).ldelim(),c},i.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},i.decode=function(s,c){s instanceof o||(s=o.create(s));for(var h=c===void 0?s.len:s.pos+c,m=new d.onnx.TypeProto.Sequence;s.pos<h;){var b=s.uint32();b>>>3===1?m.elemType=d.onnx.TypeProto.decode(s,s.uint32()):s.skipType(b&7)}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var c=d.onnx.TypeProto.verify(s.elemType);if(c)return"elemType."+c}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Sequence)return s;var c=new d.onnx.TypeProto.Sequence;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Sequence.elemType: object expected");c.elemType=d.onnx.TypeProto.fromObject(s.elemType)}return c},i.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=d.onnx.TypeProto.toObject(s.elemType,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Sequence"},i})(),a.Map=(function(){function i(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}return i.prototype.keyType=0,i.prototype.valueType=null,i.create=function(s){return new i(s)},i.encode=function(s,c){return c||(c=u.create()),s.keyType!=null&&Object.hasOwnProperty.call(s,"keyType")&&c.uint32(8).int32(s.keyType),s.valueType!=null&&Object.hasOwnProperty.call(s,"valueType")&&d.onnx.TypeProto.encode(s.valueType,c.uint32(18).fork()).ldelim(),c},i.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},i.decode=function(s,c){s instanceof o||(s=o.create(s));for(var h=c===void 0?s.len:s.pos+c,m=new d.onnx.TypeProto.Map;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.keyType=s.int32();break}case 2:{m.valueType=d.onnx.TypeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.keyType!=null&&s.hasOwnProperty("keyType")&&!l.isInteger(s.keyType))return"keyType: integer expected";if(s.valueType!=null&&s.hasOwnProperty("valueType")){var c=d.onnx.TypeProto.verify(s.valueType);if(c)return"valueType."+c}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Map)return s;var c=new d.onnx.TypeProto.Map;if(s.keyType!=null&&(c.keyType=s.keyType|0),s.valueType!=null){if(typeof s.valueType!="object")throw TypeError(".onnx.TypeProto.Map.valueType: object expected");c.valueType=d.onnx.TypeProto.fromObject(s.valueType)}return c},i.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.keyType=0,h.valueType=null),s.keyType!=null&&s.hasOwnProperty("keyType")&&(h.keyType=s.keyType),s.valueType!=null&&s.hasOwnProperty("valueType")&&(h.valueType=d.onnx.TypeProto.toObject(s.valueType,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Map"},i})(),a.Optional=(function(){function i(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}return i.prototype.elemType=null,i.create=function(s){return new i(s)},i.encode=function(s,c){return c||(c=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&d.onnx.TypeProto.encode(s.elemType,c.uint32(10).fork()).ldelim(),c},i.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},i.decode=function(s,c){s instanceof o||(s=o.create(s));for(var h=c===void 0?s.len:s.pos+c,m=new d.onnx.TypeProto.Optional;s.pos<h;){var b=s.uint32();b>>>3===1?m.elemType=d.onnx.TypeProto.decode(s,s.uint32()):s.skipType(b&7)}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var c=d.onnx.TypeProto.verify(s.elemType);if(c)return"elemType."+c}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Optional)return s;var c=new d.onnx.TypeProto.Optional;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Optional.elemType: object expected");c.elemType=d.onnx.TypeProto.fromObject(s.elemType)}return c},i.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=d.onnx.TypeProto.toObject(s.elemType,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Optional"},i})(),a.SparseTensor=(function(){function i(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(s){return new i(s)},i.encode=function(s,c){return c||(c=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&c.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&d.onnx.TensorShapeProto.encode(s.shape,c.uint32(18).fork()).ldelim(),c},i.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},i.decode=function(s,c){s instanceof o||(s=o.create(s));for(var h=c===void 0?s.len:s.pos+c,m=new d.onnx.TypeProto.SparseTensor;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.elemType=s.int32();break}case 2:{m.shape=d.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!l.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var c=d.onnx.TensorShapeProto.verify(s.shape);if(c)return"shape."+c}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.SparseTensor)return s;var c=new d.onnx.TypeProto.SparseTensor;if(s.elemType!=null&&(c.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.SparseTensor.shape: object expected");c.shape=d.onnx.TensorShapeProto.fromObject(s.shape)}return c},i.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.elemType=0,h.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(h.shape=d.onnx.TensorShapeProto.toObject(s.shape,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.SparseTensor"},i})(),a})(),p.OperatorSetIdProto=(function(){function a(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.domain="",a.prototype.version=l.Long?l.Long.fromBits(0,0,!1):0,a.create=function(r){return new a(r)},a.encode=function(r,i){return i||(i=u.create()),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(10).string(r.domain),r.version!=null&&Object.hasOwnProperty.call(r,"version")&&i.uint32(16).int64(r.version),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.OperatorSetIdProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.domain=r.string();break}case 2:{c.version=r.int64();break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){return typeof r!="object"||r===null?"object expected":r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain)?"domain: string expected":r.version!=null&&r.hasOwnProperty("version")&&!l.isInteger(r.version)&&!(r.version&&l.isInteger(r.version.low)&&l.isInteger(r.version.high))?"version: integer|Long expected":null},a.fromObject=function(r){if(r instanceof d.onnx.OperatorSetIdProto)return r;var i=new d.onnx.OperatorSetIdProto;return r.domain!=null&&(i.domain=String(r.domain)),r.version!=null&&(l.Long?(i.version=l.Long.fromValue(r.version)).unsigned=!1:typeof r.version=="string"?i.version=parseInt(r.version,10):typeof r.version=="number"?i.version=r.version:typeof r.version=="object"&&(i.version=new l.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber())),i},a.toObject=function(r,i){i||(i={});var s={};if(i.defaults)if(s.domain="",l.Long){var c=new l.Long(0,0,!1);s.version=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else s.version=i.longs===String?"0":0;return r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.version!=null&&r.hasOwnProperty("version")&&(typeof r.version=="number"?s.version=i.longs===String?String(r.version):r.version:s.version=i.longs===String?l.Long.prototype.toString.call(r.version):i.longs===Number?new l.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber():r.version),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.OperatorSetIdProto"},a})(),p.OperatorStatus=(function(){var a={},r=Object.create(a);return r[a[0]="EXPERIMENTAL"]=0,r[a[1]="STABLE"]=1,r})(),p.FunctionProto=(function(){function a(r){if(this.input=[],this.output=[],this.attribute=[],this.attributeProto=[],this.node=[],this.opsetImport=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.name="",a.prototype.input=l.emptyArray,a.prototype.output=l.emptyArray,a.prototype.attribute=l.emptyArray,a.prototype.attributeProto=l.emptyArray,a.prototype.node=l.emptyArray,a.prototype.docString="",a.prototype.opsetImport=l.emptyArray,a.prototype.domain="",a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)i.uint32(34).string(r.input[s]);if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)i.uint32(42).string(r.output[s]);if(r.attribute!=null&&r.attribute.length)for(var s=0;s<r.attribute.length;++s)i.uint32(50).string(r.attribute[s]);if(r.node!=null&&r.node.length)for(var s=0;s<r.node.length;++s)d.onnx.NodeProto.encode(r.node[s],i.uint32(58).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(66).string(r.docString),r.opsetImport!=null&&r.opsetImport.length)for(var s=0;s<r.opsetImport.length;++s)d.onnx.OperatorSetIdProto.encode(r.opsetImport[s],i.uint32(74).fork()).ldelim();if(r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(82).string(r.domain),r.attributeProto!=null&&r.attributeProto.length)for(var s=0;s<r.attributeProto.length;++s)d.onnx.AttributeProto.encode(r.attributeProto[s],i.uint32(90).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,c=new d.onnx.FunctionProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{c.name=r.string();break}case 4:{c.input&&c.input.length||(c.input=[]),c.input.push(r.string());break}case 5:{c.output&&c.output.length||(c.output=[]),c.output.push(r.string());break}case 6:{c.attribute&&c.attribute.length||(c.attribute=[]),c.attribute.push(r.string());break}case 11:{c.attributeProto&&c.attributeProto.length||(c.attributeProto=[]),c.attributeProto.push(d.onnx.AttributeProto.decode(r,r.uint32()));break}case 7:{c.node&&c.node.length||(c.node=[]),c.node.push(d.onnx.NodeProto.decode(r,r.uint32()));break}case 8:{c.docString=r.string();break}case 9:{c.opsetImport&&c.opsetImport.length||(c.opsetImport=[]),c.opsetImport.push(d.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 10:{c.domain=r.string();break}default:r.skipType(h&7);break}}return c},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i)if(!l.isString(r.input[i]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i)if(!l.isString(r.output[i]))return"output: string[] expected"}if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var i=0;i<r.attribute.length;++i)if(!l.isString(r.attribute[i]))return"attribute: string[] expected"}if(r.attributeProto!=null&&r.hasOwnProperty("attributeProto")){if(!Array.isArray(r.attributeProto))return"attributeProto: array expected";for(var i=0;i<r.attributeProto.length;++i){var s=d.onnx.AttributeProto.verify(r.attributeProto[i]);if(s)return"attributeProto."+s}}if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var i=0;i<r.node.length;++i){var s=d.onnx.NodeProto.verify(r.node[i]);if(s)return"node."+s}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var i=0;i<r.opsetImport.length;++i){var s=d.onnx.OperatorSetIdProto.verify(r.opsetImport[i]);if(s)return"opsetImport."+s}}return r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain)?"domain: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.FunctionProto)return r;var i=new d.onnx.FunctionProto;if(r.name!=null&&(i.name=String(r.name)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.FunctionProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s)i.input[s]=String(r.input[s])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.FunctionProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s)i.output[s]=String(r.output[s])}if(r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.FunctionProto.attribute: array expected");i.attribute=[];for(var s=0;s<r.attribute.length;++s)i.attribute[s]=String(r.attribute[s])}if(r.attributeProto){if(!Array.isArray(r.attributeProto))throw TypeError(".onnx.FunctionProto.attributeProto: array expected");i.attributeProto=[];for(var s=0;s<r.attributeProto.length;++s){if(typeof r.attributeProto[s]!="object")throw TypeError(".onnx.FunctionProto.attributeProto: object expected");i.attributeProto[s]=d.onnx.AttributeProto.fromObject(r.attributeProto[s])}}if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.FunctionProto.node: array expected");i.node=[];for(var s=0;s<r.node.length;++s){if(typeof r.node[s]!="object")throw TypeError(".onnx.FunctionProto.node: object expected");i.node[s]=d.onnx.NodeProto.fromObject(r.node[s])}}if(r.docString!=null&&(i.docString=String(r.docString)),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.FunctionProto.opsetImport: array expected");i.opsetImport=[];for(var s=0;s<r.opsetImport.length;++s){if(typeof r.opsetImport[s]!="object")throw TypeError(".onnx.FunctionProto.opsetImport: object expected");i.opsetImport[s]=d.onnx.OperatorSetIdProto.fromObject(r.opsetImport[s])}}return r.domain!=null&&(i.domain=String(r.domain)),i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.input=[],s.output=[],s.attribute=[],s.node=[],s.opsetImport=[],s.attributeProto=[]),i.defaults&&(s.name="",s.docString="",s.domain=""),r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.input&&r.input.length){s.input=[];for(var c=0;c<r.input.length;++c)s.input[c]=r.input[c]}if(r.output&&r.output.length){s.output=[];for(var c=0;c<r.output.length;++c)s.output[c]=r.output[c]}if(r.attribute&&r.attribute.length){s.attribute=[];for(var c=0;c<r.attribute.length;++c)s.attribute[c]=r.attribute[c]}if(r.node&&r.node.length){s.node=[];for(var c=0;c<r.node.length;++c)s.node[c]=d.onnx.NodeProto.toObject(r.node[c],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.opsetImport&&r.opsetImport.length){s.opsetImport=[];for(var c=0;c<r.opsetImport.length;++c)s.opsetImport[c]=d.onnx.OperatorSetIdProto.toObject(r.opsetImport[c],i)}if(r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.attributeProto&&r.attributeProto.length){s.attributeProto=[];for(var c=0;c<r.attributeProto.length;++c)s.attributeProto[c]=d.onnx.AttributeProto.toObject(r.attributeProto[c],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.FunctionProto"},a})(),p})(),t.exports=d});function ho(e,t){if(!e)throw new Error(typeof t=="string"?t:t())}function _u(e){return new TextDecoder().decode(e)}var Me,ni,mc,jt,I0,lt,Mt,he,wu,fo,mi,gi,ke=C(()=>{"use strict";zy(),Me=de(_i()),In(),ni=class{static arraysEqual(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}},mc=class{static preprocessInputShapes(e,t){let n=e.length===1?[1,e[0]]:e,o=t.length===1?[t[0],1]:t;return[n,o]}static postprocessOutputShape(e,t,n){t===1&&e.splice(e.length-2,1),n===1&&e.pop()}static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},jt=class ii{static calcShape(t,n,o=!1){let u=t.length,l=n.length;if(u===0)return n;if(l===0)return t;let d=Math.max(t.length,n.length),p=new Array(d);if(o){if(u<2||l<2)return;let a=mc.calcMatMulShape([t[u-2],t[u-1]],[n[l-2],n[l-1]]);if(a===void 0)return;[p[d-2],p[d-1]]=a}for(let a=o?3:1;a<=d;a++){let r=u-a<0?1:t[u-a],i=l-a<0?1:n[l-a];if(r!==i&&r>1&&i>1)return;p[d-a]=Math.max(r,i)}return p}static index(t,n){let o=new Array(n.length);return ii.fillIndex(t,n,o),o}static fillIndex(t,n,o){let u=t.length-n.length;for(let l=0;l<n.length;l++)o[l]=t[u+l]%n[l]}static calc(t,n,o,u,l){let d=ii.calcShape(t.dims,n.dims);if(d){if(u&&!he.areEqual(d,t.dims))return;let p=he.size(d),a=u?t:new pt(d,l||t.type);if(d.length===0)a.set([],o(t.get([]),n.get([])));else{let r=new Array(d.length),i=new Array(t.dims.length),s=new Array(n.dims.length),c=0,h=0,m=!1,b=!1;t.dims.length===0&&(c=t.get([]),m=!0),n.dims.length===0&&(h=n.get([]),b=!0);let x;for(let $=0;$<p;$++){x=$;for(let _=d.length-1;_>=0;_--)r[_]=x%d[_],x=Math.floor(x/d[_]);m||(ii.fillIndex(r,t.dims,i),c=t.get(i)),b||(ii.fillIndex(r,n.dims,s),h=n.get(s)),a.set(r,o(c,h))}}return a}}static isValidBroadcast(t,n){let o=t.length,u=n.length;if(o>u)return!1;for(let l=1;l<=o;l++)if(t[o-l]!==1&&t[o-l]!==n[u-l])return!1;return!0}static getBroadcastDims(t,n){let o=t.length,u=[];for(let l=0;l<o;l++){let d=o-1-l,p=t[d]||1;(n[n.length-1-l]||1)>1&&p===1&&u.unshift(d)}return u}},I0=class{static getShapeOfGemmResult(e,t,n,o,u){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let l,d,p;t?(l=e[1],d=e[0]):(l=e[0],d=e[1]);let a=-1;if(o?(p=n[0],a=1):(p=n[1],a=0),n[a]!==d)throw new Error("dimension mismatch");if(l<=0||p<=0||d<=0)throw new Error("invalid shape specified");if(u&&!jt.isValidBroadcast(u,[l,p]))throw new Error("gemm: invalid bias shape for broadcast");return[l,p,d]}},lt=class vu{static tensorDataTypeFromProto(t){switch(t){case Me.onnx.TensorProto.DataType.INT8:return"int8";case Me.onnx.TensorProto.DataType.UINT8:return"uint8";case Me.onnx.TensorProto.DataType.BOOL:return"bool";case Me.onnx.TensorProto.DataType.INT16:return"int16";case Me.onnx.TensorProto.DataType.UINT16:return"uint16";case Me.onnx.TensorProto.DataType.INT32:return"int32";case Me.onnx.TensorProto.DataType.UINT32:return"uint32";case Me.onnx.TensorProto.DataType.FLOAT:return"float32";case Me.onnx.TensorProto.DataType.DOUBLE:return"float64";case Me.onnx.TensorProto.DataType.STRING:return"string";case Me.onnx.TensorProto.DataType.INT64:return"int32";case Me.onnx.TensorProto.DataType.UINT64:return"uint32";default:throw new Error(`unsupported data type: ${Me.onnx.TensorProto.DataType[t]}`)}}static tensorDataTypeStringToEnum(t){switch(t){case"int8":return Me.onnx.TensorProto.DataType.INT8;case"uint8":return Me.onnx.TensorProto.DataType.UINT8;case"bool":return Me.onnx.TensorProto.DataType.BOOL;case"int16":return Me.onnx.TensorProto.DataType.INT16;case"uint16":return Me.onnx.TensorProto.DataType.UINT16;case"int32":return Me.onnx.TensorProto.DataType.INT32;case"uint32":return Me.onnx.TensorProto.DataType.UINT32;case"float32":return Me.onnx.TensorProto.DataType.FLOAT;case"float64":return Me.onnx.TensorProto.DataType.DOUBLE;case"string":return Me.onnx.TensorProto.DataType.STRING;case"int64":return Me.onnx.TensorProto.DataType.INT64;case"uint64":return Me.onnx.TensorProto.DataType.UINT64;default:throw new Error(`unsupported data type: ${t}`)}}static tensorDimsFromProto(t){return t.map(n=>Jr.isLong(n)?n.toNumber():n)}static tensorValueTypeFromProto(t){return{tensorType:vu.tensorDataTypeFromProto(t.elemType),shape:{dims:vu.tensorDimsFromProto(t.shape.dim.map(n=>n.dimValue))}}}static tensorDimsFromORTFormat(t){let n=[];for(let o=0;o<t.dimsLength();o++)n.push(Mt.longToNumber(t.dims(o)));return n}static tensorAttributesFromORTFormat(t){let n=[];for(let o=0;o<t.attributesLength();o++)n.push(t.attributes(o));return n}},Mt=class{static longToNumber(e){return Jr.isLong(e)?e.toNumber():typeof e=="bigint"?Number(e):e}static isLong(e){return Jr.isLong(e)||typeof e=="bigint"}},he=class dr{static size(t){return dr.getSizeFromDimensionRange(t,0,t.length)}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return dr.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return dr.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,o){let u=1;for(let l=n;l<o;l++){if(t[l]<=0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains 0 or negative values in them.");u*=t[l]}return u}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let o=new Array(n);o[n-1]=1,o[n-2]=t[n-1];for(let u=n-3;u>=0;--u)o[u]=o[u+1]*t[u+1];return o}static transpose(t){return t.slice().reverse()}static indicesToOffset(t,n,o){o===void 0&&(o=t.length);let u=0;for(let l=0;l<o;++l)u+=n[l]*t[l];return u}static offsetToIndices(t,n){let o=n.length;if(o===0)return[];if(o===1)return[t*n[0]];let u=new Array(n.length);for(let l=0;l<u.length-1;++l)u[l]=Math.floor(t/n[l]),t-=u[l]*n[l];return u[u.length-1]=t,u}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(o=>this.normalizeAxis(o,n))}static incrementIndex(t,n,o){if(n.length===0||t.length===0)throw new Error("Index incrementing unsupported for scalar Tensor");if(o===void 0)o=n.length;else if(o<=0||o>n.length)throw new Error("Incorrect axis to increment on");for(let u=o-1;u>=0&&(t[u]++,!(t[u]<n[u]));--u)t[u]=0}static calculateReshapedDims(t,n){if(n.length===0){if(t.length===0||dr.size(t)===1)return[];throw new Error("cannot reshape to a scalar Tensor")}let o=n.length,u=new Array(o),l=-1,d=1;for(let a=0;a<o;a++){if(n[a]<-1)throw new Error("a dimension in shape hints cannot be less than -1");if(n[a]===-1){if(l!==-1)throw new Error("at most one dimension in shape hints can be -1");l=a}else{if(n[a]===0){if(a>=t.length)throw new Error("the dimension with value zero exceeds the dimension size of the input tensor");u[a]=t[a]}else u[a]=n[a];d*=u[a]}}let p=dr.size(t);if(l!==-1){if(p%d!==0)throw new Error(`the input tensor cannot be reshaped to the requested shape. Input shape: [${t}] Output shape: [${n}]`);u[l]=p/d}else if(d!==p)throw new Error("reshapedDims and originalDims don't have matching sizes");return u}static sortBasedOnPerm(t,n){return n?n.map(o=>t[o]):t.slice().reverse()}static padShape(t,n){let o=t.length;return t.map((u,l)=>u+n[l]+n[l+o])}static areEqual(t,n){return t.length!==n.length?!1:t.every((o,u)=>o===n[u])}static validateDimsAndCalcSize(t){if(t.length>6)throw new TypeError("Only rank 0 to 6 is supported for tensor shape.");let n=1;for(let o of t){if(!Number.isInteger(o))throw new TypeError(`Invalid shape: ${o} is not an integer`);if(o<0||o>2147483647)throw new TypeError(`Invalid shape: length ${o} is not allowed`);n*=o}return n}static flattenShape(t,n){n<0&&(n+=t.length);let o=t.reduce((l,d)=>l*d,1),u=t.slice(n).reduce((l,d)=>l*d,1);return[o/u,u]}static squeezeShape(t,n){let o=new Array;n=dr.normalizeAxes(n,t.length);for(let u=0;u<t.length;u++){let l=n.indexOf(u)>=0;if(l&&t[u]!==1)throw new Error("squeeze an axis of size different than 1");(n.length===0&&t[u]>1||n.length>0&&!l)&&o.push(t[u])}return o}static unsqueezeShape(t,n){let o=new Array(t.length+n.length);o.fill(0);for(let l=0;l<n.length;l++){let d=dr.normalizeAxis(n[l],o.length);if(d>=o.length)throw new Error("'axes' has an out of range axis");if(o[d]!==0)throw new Error("'axes' has a duplicate axis");o[d]=1}let u=0;for(let l=0;l<o.length;l++)o[l]===0&&(o[l]=t[u++]);if(u!==t.length)throw new Error("the unsqueezed dimension could not be established");return o}},wu=class S0{static splitShape(t,n,o,u){if(o.length===0){if(!u)throw new Error("need to know number of outputs when the 'split' attribute is not specified");S0.determineSplit(t[n],u,o)}let l=[],d=[0];for(let p=0;p<o.length;++p){p!==0&&d.push(d[p-1]+o[p-1]);let a=t.slice();a[n]=o[p],l.push(a)}return[l,d]}static determineSplit(t,n,o){if(t%n!==0)throw new Error("cannot split tensor to equal sized parts");for(let u=0;u<n;++u)o.push(t/n)}},fo=class pr{static adjustPoolAttributes(t,n,o,u,l,d){if(!t&&o.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let p=0;p<n.length-2;p++)p>=o.length?o.push(n[p+2]):o[p]=n[p+2];for(let p=0;p<o.length;p++)if(p<u.length){if(u[p]<0)throw new Error("strides should be greater than or equal to 1")}else u.push(1);for(let p=0;p<o.length;p++)if(p<l.length){if(l[p]<0)throw new Error("dilations should be greater than or equal to 1")}else l.push(1);for(let p=0;p<o.length*2;p++)if(p<d.length){if(d[p]<0)throw new Error("pad should be greater than or equal to 1")}else d.push(0);for(let p=0;p<o.length;p++){if(o[p]<=0)throw new Error("kernel shapes need to be greater than 0");if(d[p]>=o[p]||d[p+o.length]>=o[p])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,o,u,l,d){if(d){if(l.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(u.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let p=0;p<t.length-2;p++)pr.adjustPadAndReturnShape(t[p+2],n[p],o[p],u[p],l,p,p+t.length-2,d)}}static computePoolOutputShape(t,n,o,u,l,d,p,a=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let r=[n[0],n[1]];return pr.computeShapeHelper(t,n,r,o,u,l,d,p,a),r}static computeConvOutputShape(t,n,o,u,l,d,p){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let a=[t[0],n[0]];return pr.computeShapeHelper(!1,t,a,o,u,l,d,p),a}static computeShapeHelper(t,n,o,u,l,d,p,a,r=0){if(t)for(let i=0;i<n.length-2;i++)o.push(1);else for(let i=0;i<n.length-2;i++)o.push(pr.adjustPadAndReturnShape(n[i+2],u[i],l[i],d[i],p,i,i+n.length-2,a,r))}static computeOutputSize(t,n,o,u,l){let d=Math.floor(t/n)+1;return l===1&&(d=Math.ceil(t/n)+1,(d-1)*n>=o+u&&(d-=1)),d}static adjustPadAndReturnShape(t,n,o,u,l,d,p,a,r=0){let i=o*(u-1)+1;if(a&&a!=="NOTSET")switch(a){case"VALID":return l[d]=0,l[p]=0,pr.computeOutputSize(t-i,n,t,0,r);case"SAME_LOWER":case"SAME_UPPER":if(o!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let s=(Math.floor((t+n-1)/n)-1)*n+u-t;return l[d]=Math.floor(a==="SAME_LOWER"?(s+1)/2:s/2),l[p]=s-l[d],pr.computeOutputSize(t+l[d]+l[p]-i,n,t,l[d],r)}default:throw new Error("Unsupported AutoPad type")}else return pr.computeOutputSize(t+l[d]+l[p]-i,n,t,l[d],r)}},mi=-34028234663852886e22,gi=34028234663852886e22});function HI(e){switch(e){case"bool":case"int8":case"uint8":return 1;case"int16":case"uint16":return 2;case"int32":case"uint32":case"float32":return 4;case"float64":return 8;default:throw new Error(`cannot calculate sizeof() on type ${e}`)}}function gc(e){switch(e){case ge.onnx.TensorProto.DataType.UINT8:case ge.onnx.TensorProto.DataType.INT8:case ge.onnx.TensorProto.DataType.BOOL:return 1;case ge.onnx.TensorProto.DataType.UINT16:case ge.onnx.TensorProto.DataType.INT16:return 2;case ge.onnx.TensorProto.DataType.FLOAT:case ge.onnx.TensorProto.DataType.INT32:case ge.onnx.TensorProto.DataType.UINT32:return 4;case ge.onnx.TensorProto.DataType.INT64:case ge.onnx.TensorProto.DataType.DOUBLE:case ge.onnx.TensorProto.DataType.UINT64:return 8;default:throw new Error(`cannot calculate sizeof() on type ${ge.onnx.TensorProto.DataType[e]}`)}}function KI(e,t){return new(O0(t))(e)}function O0(e){switch(e){case"bool":case"uint8":return Uint8Array;case"int8":return Int8Array;case"int16":return Int16Array;case"uint16":return Uint16Array;case"int32":return Int32Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"float32":return Float32Array;case"float64":return Float64Array;default:throw new Error("unspecified error")}}function xu(e,t){if(t===ge.onnx.TensorProto.DataType.INT64||t===so.TensorDataType.INT64){if(e.greaterThanOrEqual(2147483648)||e.lessThan(-2147483648))throw new TypeError("int64 is not supported")}else if(t===ge.onnx.TensorProto.DataType.UINT32||t===so.TensorDataType.UINT32||t===ge.onnx.TensorProto.DataType.UINT64||t===so.TensorDataType.UINT64){if(e.greaterThanOrEqual(4294967296)||e.lessThan(0))throw new TypeError("uint64 is not supported")}else throw new TypeError(`not a LONG type: ${ge.onnx.TensorProto.DataType[t]}`);return e.toNumber()}function bc(e,t,n){switch(t){case ge.onnx.TensorProto.DataType.BOOL:case ge.onnx.TensorProto.DataType.UINT8:return e.getUint8(n);case ge.onnx.TensorProto.DataType.INT8:return e.getInt8(n);case ge.onnx.TensorProto.DataType.UINT16:return e.getUint16(n,!0);case ge.onnx.TensorProto.DataType.INT16:return e.getInt16(n,!0);case ge.onnx.TensorProto.DataType.FLOAT:return e.getFloat32(n,!0);case ge.onnx.TensorProto.DataType.INT32:return e.getInt32(n,!0);case ge.onnx.TensorProto.DataType.UINT32:return e.getUint32(n,!0);case ge.onnx.TensorProto.DataType.INT64:return xu(Jr.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!1),t);case ge.onnx.TensorProto.DataType.DOUBLE:return e.getFloat64(n,!0);case ge.onnx.TensorProto.DataType.UINT64:return xu(Jr.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!0),t);default:throw new Error(`cannot read from DataView for type ${ge.onnx.TensorProto.DataType[t]}`)}}var yc,ge,pt,In=C(()=>{"use strict";yc=de(Y3()),zy(),Eo(),ge=de(_i()),ke(),pt=class uo{constructor(t,n,o,u,l,d=yc.Guid.create()){this.dims=t,this.type=n,this.dataProvider=o,this.asyncDataProvider=u,this.cache=l,this.dataId=d,this.size=he.validateDimsAndCalcSize(t);let p=this.size,a=o===void 0&&u===void 0&&l===void 0;if(l!==void 0&&l.length!==p)throw new RangeError("Input dims doesn't match data length.");if(n==="string"){if(l!==void 0&&(!Array.isArray(l)||!l.every(r=>typeof r=="string")))throw new TypeError("cache should be a string array");a&&(this.cache=new Array(p))}else{if(l!==void 0){let r=O0(n);if(!(l instanceof r))throw new TypeError(`cache should be type ${r.name}`)}if(a){let r=new ArrayBuffer(p*HI(n));this.cache=KI(r,n)}}}get data(){if(this.cache===void 0){let t=this.dataProvider(this.dataId);if(t.length!==this.size)throw new Error("Length of data provided by the Data Provider is inconsistent with the dims of this Tensor.");this.cache=t}return this.cache}get stringData(){if(this.type!=="string")throw new TypeError("data type is not string");return this.data}get integerData(){switch(this.type){case"uint8":case"int8":case"uint16":case"int16":case"int32":case"uint32":case"bool":return this.data;default:throw new TypeError("data type is not integer (uint8, int8, uint16, int16, int32, uint32, bool)")}}get floatData(){switch(this.type){case"float32":case"float64":return this.data;default:throw new TypeError("data type is not float (float32, float64)")}}get numberData(){if(this.type!=="string")return this.data;throw new TypeError("type cannot be non-number (string)")}get(t){return this.data[he.indicesToOffset(t,this.strides)]}set(t,n){this.data[he.indicesToOffset(t,this.strides)]=n}async getData(){return this.cache===void 0&&(this.cache=await this.asyncDataProvider(this.dataId)),this.cache}get strides(){return this._strides||(this._strides=he.computeStrides(this.dims)),this._strides}static fromProto(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=lt.tensorDataTypeFromProto(t.dataType),o=lt.tensorDimsFromProto(t.dims),u=new uo(o,n);if(n==="string")t.stringData.forEach((l,d)=>{u.data[d]=_u(l)});else if(t.rawData&&typeof t.rawData.byteLength=="number"&&t.rawData.byteLength>0){let l=u.data,d=new DataView(t.rawData.buffer,t.rawData.byteOffset,t.rawData.byteLength),p=gc(t.dataType),a=t.rawData.byteLength/p;if(t.rawData.byteLength%p!==0)throw new Error("invalid buffer length");if(l.length!==a)throw new Error("buffer length mismatch");for(let r=0;r<a;r++){let i=bc(d,t.dataType,r*p);l[r]=i}}else{let l;switch(t.dataType){case ge.onnx.TensorProto.DataType.FLOAT:l=t.floatData;break;case ge.onnx.TensorProto.DataType.INT32:case ge.onnx.TensorProto.DataType.INT16:case ge.onnx.TensorProto.DataType.UINT16:case ge.onnx.TensorProto.DataType.INT8:case ge.onnx.TensorProto.DataType.UINT8:case ge.onnx.TensorProto.DataType.BOOL:l=t.int32Data;break;case ge.onnx.TensorProto.DataType.INT64:l=t.int64Data;break;case ge.onnx.TensorProto.DataType.DOUBLE:l=t.doubleData;break;case ge.onnx.TensorProto.DataType.UINT32:case ge.onnx.TensorProto.DataType.UINT64:l=t.uint64Data;break;default:throw new Error("unspecific error")}if(l==null)throw new Error("failed to populate data from a tensorproto value");let d=u.data;if(d.length!==l.length)throw new Error("array length mismatch");for(let p=0;p<l.length;p++){let a=l[p];Jr.isLong(a)?d[p]=xu(a,t.dataType):d[p]=a}}return u}static fromData(t,n,o){return new uo(n,o,void 0,void 0,t)}static fromOrtTensor(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=lt.tensorDimsFromORTFormat(t),o=lt.tensorDataTypeFromProto(t.dataType()),u=new uo(n,o);if(o==="string")for(let l=0;l<t.stringDataLength();l++)u.data[l]=t.stringData(l);else if(t.rawDataArray()&&typeof t.rawDataLength()=="number"&&t.rawDataLength()>0){let l=u.data,d=new DataView(t.rawDataArray().buffer,t.rawDataArray().byteOffset,t.rawDataLength()),p=gc(t.dataType()),a=t.rawDataLength()/p;if(t.rawDataLength()%p!==0)throw new Error("invalid buffer length");if(l.length!==a)throw new Error("buffer length mismatch");for(let r=0;r<a;r++){let i=bc(d,t.dataType(),r*p);l[r]=i}}return u}}});function Te(e){return e===1?E0:A0}function XI(e){let t=Te(e);return`${t.version}
      precision highp float;
      ${t.attribute} vec3 position;
      ${t.attribute} vec2 textureCoord;

      ${t.varyingVertex} vec2 TexCoords;

      void main()
      {
          gl_Position = vec4(position, 1.0);
          TexCoords = textureCoord;
      }`}function ZI(e){let t=Te(e);return`${t.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${t.varyingFrag} vec2 TexCoords;
    ${t.outputDeclaration}
    const vec2 halfCR = vec2(0.5, 0.5);

    // Custom vector types to handle higher dimenalities.
    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    `}function YI(e,t){let n=Te(e);return`
  void main() {
    int indices[${t}];
    toVec(TexCoords, indices);
    vec4 result = vec4(process(indices));
    ${n.output} = result;
  }
  `}var E0,A0,qe=C(()=>{"use strict";E0={version:"",attribute:"attribute",varyingVertex:"varying",varyingFrag:"varying",texture2D:"texture2D",output:"gl_FragColor",outputDeclaration:""},A0={version:"#version 300 es",attribute:"in",varyingVertex:"out",varyingFrag:"in",texture2D:"texture",output:"outputColor",outputDeclaration:"out vec4 outputColor;"}}),Se=C(()=>{"use strict"});async function _c(e,t=o=>0,n){return new Promise((o,u)=>{let l=0,d=()=>{if(e()){o();return}l++;let p=t(l);if(n!=null&&l>=n){u();return}setTimeout(d,p)};d()})}function Da(e){return ho(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)}function JI(e){return ho(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)+"AtOutCoords"}function Ln(e,t){let n=JSON.parse(JSON.stringify(e));return n=t,n}function Un(e,t){return t.map(n=>e[n]).join(", ")}function fr(e){if(e<=1)return"int";if(e===2)return"ivec2";if(e===3)return"ivec3";if(e===4)return"ivec4";if(e===5)return"ivec5";if(e===6)return"ivec6";throw Error(`GPU for rank ${e} is not yet supported`)}function vn(e=6){return["x","y","z","w","u","v"].slice(0,e)}var Kt=C(()=>{"use strict";ke()});function QI(e,t){return vn(t).map(n=>`${e}.${n}`)}function dl(e,t){return t===1?[e]:QI(e,t)}function wi(){return`
    float getChannel(vec4 frag, int dim) {
      int modCoord = imod(dim, 2);
      return modCoord == 0 ? frag.r : frag.g;
    }

    float getChannel(vec4 frag, vec2 innerDims) {
      vec2 modCoord = mod(innerDims, 2.);
      return modCoord.x == 0. ?
        (modCoord.y == 0. ? frag.r : frag.g) :
        (modCoord.y == 0. ? frag.b : frag.a);
    }
  `}var Sn=C(()=>{"use strict";Kt()});function eS(e,t,n){if(e===0)return"false";if(e===1)return`rc > ${t[0]}`;let o="";for(let u=e-2;u<e;u++)o+=`${n[u]} >= ${t[u-e+2]}`,u<e-1&&(o+="||");return o}function tS(e,t){let n=e.length;if(n===0)return"getA(), 0, 0, 0";if(n===1)return`getA(rc),
            rc + 1 >= ${e[0]} ? 0. : getA(rc + 1),
            0, 0`;let o="r, c",u="r, cp1",l="rp1, c",d="rp1, cp1",p="";if(n>2)for(let a=0;a<n-2;++a)p=p+`${t[a]},`;return`getA(${p}${o}),
          rEdge ? 0. : getA(${p}${l}),
          cEdge ? 0. : getA(${p}${u}),
          rEdge || cEdge ? 0. : getA(${p}${d})`}function rS(e,t,n,o){return e===0||e===1?"":`
    int r = ${t[e-2]};
    int c = ${t[e-1]};
    int rp1 = ${t[e-2]} + 1;
    int cp1 = ${t[e-1]} + 1;
    bool rEdge = rp1 >= ${o};
    bool cEdge = cp1 >= ${n};
    `}var Ca,wc,P0,nS=C(()=>{"use strict";qe(),Se(),Kt(),Sn(),Ca={name:"pack",inputNames:["A"],inputTypes:[1]},wc=(e,t)=>{let n=Te(e.session.backend.glContext.version),o=t.dims,u=o.length,l=t.dims.length,d=fr(l),p=dl("rc",l),a=rS(l,p,o[o.length-2],o[o.length-1]),r;u===0?r=[1,1]:u===1?r=[o[0],1]:r=[o[l-1],o[l-2]];let i=eS(l,r,p),s=tS(o,p),c=`
        void main() {
          ${d} rc = getOutputCoords();

          if(${i}) {
            ${n.output} = vec4(0);
          } else {
            ${a}

            ${n.output} = vec4(${s});
          }
        }
      `;return{...Ca,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:2},shaderSource:c}},P0=(e,t)=>({...Ca,get:()=>wc(e,t)})});function vc(e){if(e.length===0)return[1,1,1];let t=1;for(let n=0;n<e.length-2;++n)t*=e[n];return[t,e.length>1?e[e.length-2]:1,e[e.length-1]]}function iS(e,t){let n=!1;return e.length===0||t.length===0?n=!0:e.length<2||t.length<2?n=e[e.length-1]===t[t.length-1]:n=e[e.length-1]===t[t.length-1]&&e[e.length-2]===t[t.length-2],n}function oS(e){let t=he.computeStrides(e),n=["b","r","c"],o="index";return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t.map((u,l)=>{let d=`int ${n[l]} = ${o} / ${u}`,p=l===t.length-1?`int ${n[l+1]} = ${o} - ${n[l]} * ${u}`:`index -= ${n[l]} * ${u}`;return`${d}; ${p};`}).join("")}
      return ivec3(b, r, c);
    }
  `}function aS(e){let t=he.computeStrides(e);return`
  int getFlattenedIndex(ivec3 coords) {
    // reverse y, z order
    return coords.x * ${t[0]} + coords.z * ${t[1]} + coords.y;
  }
`}var xc,$c,k0,sS=C(()=>{"use strict";ke(),qe(),Se(),Sn(),xc=e=>({name:"Reshape (packed)",inputTypes:[2],inputNames:["A"],cacheHint:`${e}`}),$c=(e,t,n,o)=>{let u=t.dims,l=o,d="";for(let r=0;r<4;r++){let i="";switch(r){case 0:i="outputCoords = rc;";break;case 1:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z);";break;case 2:i="outputCoords = ivec3(rc.x, rc.y, rc.z+1);";break;case 3:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z+1);";break;default:throw new Error}d+=`
        ${i}
        ${r>0?"if(outputCoords.y < rows && outputCoords.z < cols){":""}
          int flattenedIndex = getFlattenedIndex(outputCoords);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flattenedIndex);
          vec2 innerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${r}] = getChannel(getA(inputRC.x, inputRC.y, inputRC.z), innerDims);

        ${r>0?"}":""}
      `}let p=Te(e.session.backend.glContext.version),a=`
      ${oS(u)}
      ${aS(l)}
      ${wi()}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.0);

        ivec3 outputCoords;
        int rows = ${l[2]};
        int cols = ${l[1]};

        ${d}
        ${p.output} = result;
      }
    `;return{...n,output:{dims:l,type:t.type,textureType:2},shaderSource:a,hasMain:!0}},k0=(e,t,n)=>{let o=xc(n);return{...o,get:()=>$c(e,t,o,n)}}}),$u,uS=C(()=>{"use strict";qe(),Se(),$u=(e,t)=>{let n=t.shape,o=Te(e.session.backend.glContext.version),u=`
    const float FLOAT_MAX = 1.70141184e38;
    const float FLOAT_MIN = 1.17549435e-38;

    bool isNaN(float val) {
      return (val < 1.0 || 0.0 < val || val == 0.0) ? false : true;
    }

    highp vec4 encodeAsUint8(highp float v) {
      if (isNaN(v)) {
        return vec4(255, 255, 255, 255);
      }

      highp float av = abs(v);

      if(av < FLOAT_MIN) {
        return vec4(0.0, 0.0, 0.0, 0.0);
      } else if(v > FLOAT_MAX) {
        return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
      } else if(v < -FLOAT_MAX) {
        return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
      }

      highp vec4 c = vec4(0,0,0,0);

      highp float e = floor(log2(av));
      highp float m = exp2(fract(log2(av))) - 1.0;

      c[2] = floor(128.0 * m);
      m -= c[2] / 128.0;
      c[1] = floor(32768.0 * m);
      m -= c[1] / 32768.0;
      c[0] = floor(8388608.0 * m);

      highp float ebias = e + 127.0;
      c[3] = floor(ebias / 2.0);
      ebias -= c[3] * 2.0;
      c[2] += floor(ebias) * 128.0;

      c[3] += 128.0 * step(0.0, -v);

      return c / 255.0;
    }

    void main() {
      float value = ${o.texture2D}(X,TexCoords).r;
      ${o.output} = encodeAsUint8(value);
    }`,l={name:"Uint8Encode",inputTypes:[0],inputNames:["X"],output:{dims:n,type:t.tensor.type,textureType:3},shaderSource:u,hasMain:!0};return e.executeProgram(l,[t.tensor])}});function lS(e,t){if(e===1)return"rc";let n="";for(let o=0;o<e;o++)n+=t[o],o<e-1&&(n+=",");return n}var Na,Tc,D0,dS=C(()=>{"use strict";qe(),Se(),Kt(),Sn(),Na={name:"unpack",inputNames:["A"],inputTypes:[2]},Tc=(e,t)=>{let n=t.dims.length,o=dl("rc",n),u=o.slice(-2),l=fr(n),d=wi(),p=t.dims.length===0?"":lS(n,o),a=n<=1?"rc":`vec2(${u.join(",")})`,r=Te(e.session.backend.glContext.version),i=`
    ${d}
    void main() {
      ${l} rc = getOutputCoords();

       // Sample the texture with the coords to get the rgba channel value.
       vec4 packedInput = getA(${p});

       ${r.output} = vec4(getChannel(packedInput, ${a}), 0, 0, 0);
     }
   `;return{...Na,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:i}},D0=(e,t)=>({...Na,get:()=>Tc(e,t)})}),C0,Tu,N0,mo=C(()=>{"use strict";kt(),C0=class{constructor(e,t=1){if(t===1)this.internalFormat=e.R32F,this.format=e.RED,this.textureType=e.FLOAT,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA32F,this.format=e.RGBA,this.textureType=e.FLOAT,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){let n,o;return e.constructor!==Float32Array&&(We.warning("Encoder","data was not of type Float32; creating new Float32Array"),o=new Float32Array(e)),t*this.channelSize>e.length?(We.warning("Encoder","Source data too small. Allocating larger array"),o=e,n=this.allocate(t*this.channelSize),o.forEach((u,l)=>n[l]=u)):(o=e,n=o),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,o)=>o%4===0).subarray(0,t):e.subarray(0,t)}},Tu=class{constructor(e,t=1,n){if(t!==1&&t!==4)throw new Error(`Invalid number of channels: ${t}`);this.internalFormat=e.RGBA,this.format=e.RGBA,this.channelSize=t,this.textureType=n||e.FLOAT}encode(e,t){let n=e;return this.channelSize===1&&(We.verbose("Encoder","Exploding into a larger array"),n=this.allocate(t),e.forEach((o,u)=>n[u*4]=o)),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,o)=>o%4===0).subarray(0,t):e.subarray(0,t)}},N0=class{constructor(e,t=1){if(this.channelSize=4,t===1)this.internalFormat=e.ALPHA,this.format=e.ALPHA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA,this.format=e.RGBA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}allocate(e){return new Uint8Array(e*this.channelSize)}decode(e,t){if(e instanceof Uint8Array)return e.subarray(0,t);throw new Error(`Invalid array type: ${e.constructor}`)}}}),pi,z0,Iu,pS=C(()=>{"use strict";ke(),Se(),pi=(e,t,n)=>{let o=n===0||n===1?1:4,u=n===2,l=n===1||n===2,d=n===4?t.length-1:void 0,p=n===4?t.map((a,r)=>r===t.length-1?a*4:a):void 0;return Iu(e,t,o,p,{isPacked:u,reverseWH:l,breakAxis:d})},z0=(e,t,n)=>{let o=pi(e,t,n);return[o.width,o.height]},Iu=(e,t,n=1,o,u)=>{let l=!!(u&&u.isPacked),[d,p]=e.computeTextureWH(l&&o||t,u),a=t.length,r=t.slice(0);if(a===0&&(r=[1]),n===1)o=t;else if(l){if(n!==4)throw new Error("a packed texture must be 4-channel");o=t,a>0&&(r[a-1]=Math.ceil(r[a-1]/2)),a>1&&(r[a-2]=Math.ceil(r[a-2]/2))}else if(!o)throw new Error("Unpacked shape is needed when using channels > 1");return{width:d,height:p,channels:n,isPacked:l,shape:r,strides:he.computeStrides(r),unpackedShape:o,reversedWH:u&&u.reverseWH}}}),Ic,R0,cS=C(()=>{"use strict";kt(),In(),ke(),nS(),sS(),uS(),dS(),mo(),pS(),Se(),Ic=(e,t)=>{let n=t.map(u=>`${u.unpackedShape.join(",")};${u.width}x${u.height}`).join("_"),o=e.name;return e.cacheHint&&(o+="["+e.cacheHint+"]"),o+=":"+n,o},R0=class{constructor(e){this.session=e,this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map}calculateTextureWidthAndHeight(e,t){return z0(this.session.layoutStrategy,e,t)}executeProgram(e,t){if(t.length<e.inputNames.length)throw new Error(`Input size mustn't be less than ${e.inputNames.length}.`);if(e.inputNames.length!==e.inputTypes.length)throw new Error("input names size does not match input types");let n=[];for(let a=0;a<e.inputNames.length;++a)n[a]=this.getOrCreateTextureData(t[a],e.inputTypes[a]);let o=Ic(e,n),u=this.session.programManager.getArtifact(o),l=u?u.programInfo:typeof e.get=="function"?e.get():e,d=pi(this.session.layoutStrategy,l.output.dims,l.output.textureType),p=this.createTextureData(d,l.output.type);return u||(u=this.session.programManager.build(l,n,p),this.session.programManager.setArtifact(o,u)),this.runProgram(u,n,p),p}run(e,t){return this.executeProgram(e,t).tensor}runProgram(e,t,n){for(let o=0;o<t.length;++o)if(!!t[o].isPacked!=(e.programInfo.inputTypes[o]===2))throw new Error(`input[${o}] property packed inconsistent`);if(!!n.isPacked!=(e.programInfo.output.textureType===2))throw new Error("output property packed inconsistent");this.session.programManager.run(e,t,n)}getOrCreateTextureData(e,t){let n=this.getTextureData(e.dataId,t===2);if(!n&&(n=this.getTextureData(e.dataId,t!==2),n))return t===2?this.pack(n):this.unpack(n);if(!n){let o=pi(this.session.layoutStrategy,e.dims,t);if(t===4){let u=e.dims;if(u.length===4){let l=[u[0],Math.ceil(u[1]*u[2]*u[3]/4)],d=pi(this.session.layoutStrategy,l,t),p=e.numberData;if(u[1]*u[2]*u[3]%4!==0){let a=u[0],r=u[1]*u[2]*u[3],i=Math.ceil(r*1/4)*4,s=a*i;p=new Float32Array(s);for(let c=0;c<a;++c){let h=c*r,m=c*i+c%1*r;p.set(e.numberData.subarray(h,h+r),m)}}return this.createTextureData(d,e.type,p,e,1)}}if(t===2){let u=Iu(this.session.layoutStrategy,e.dims,1,[],{reverseWH:!0}),l=this.createTextureData(u,e.type,e.numberData,e,1);n=this.pack(l)}else n=this.createTextureData(o,e.type,e.numberData,e,1)}return n}createTextureDataFromLayoutBindTensor(e,t,n,o){return this.createTextureData(e,t,n,o,1)}createTextureData(e,t,n,o,u){We.verbose("InferenceHandler",`Creating TextureData: layout:[${JSON.stringify(e)}]`);let l=this.session.textureManager.createTextureFromLayout(t,e,n,u);return this.createTextureDataFromTexture(e,t,l,o)}reshapeUnpacked(e,t){let n=this.getOrCreateTextureData(e,0),o={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:he.computeStrides(t),unpackedShape:t};return this.createTextureDataFromTexture(o,e.type,n.texture).tensor}reshapePacked(e,t){let n=this.getOrCreateTextureData(e,2);if(iS(e.dims,t)){let p={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:he.computeStrides(t),unpackedShape:t,isPacked:!0};return this.createTextureDataFromTexture(p,e.type,n.texture).tensor}let o=vc(e.dims),u=vc(t),l=this.reshapePacked(e,o),d=this.run(k0(this,l,u),[l]);return this.reshapePacked(d,t)}cast(e,t){let n=this.getOrCreateTextureData(e,0);return this.createTextureDataFromTexture(n,t,n.texture).tensor}createTextureDataFromTexture(e,t,n,o,u){let l={...e,tensor:o||new pt(e.unpackedShape,t,d=>this.readTexture(l),async d=>this.readTextureAsync(l),void 0,u),texture:n};return this.setTextureData(l.tensor.dataId,l,e.isPacked),l}getTextureData(e,t=!1){return this.session.isInitializer(e)?this.session.getTextureData(e,t):t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){this.session.isInitializer(e)?this.session.setTextureData(e,t,n):(n?this.packedTextureDataCache:this.unpackedTextureDataCache).set(e,t)}isTextureLayoutCached(e,t=!1){return!!this.getTextureData(e.dataId,t)}dispose(){this.session.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.unpackedTextureDataCache=new Map}readTexture(e){return e.isPacked?this.readTexture(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTexture(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat($u(this,e))}async readTextureAsync(e){return e.isPacked?this.readTextureAsync(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTextureAsync(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat($u(this,e))}pack(e){return this.executeProgram(P0(this,e.tensor),[e.tensor])}unpack(e){return this.executeProgram(D0(this,e.tensor),[e.tensor])}}}),Sc,Fe,Qe=C(()=>{"use strict";Sc=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Fe=e=>new Sc(e)}),za,B0,M0,Oc,Ec,hS=C(()=>{"use strict";Qe(),qe(),Se(),za={name:"BatchNormalization",inputNames:["A","Scale","B","Mean","Variance"],inputTypes:[0,0,0,0,0]},B0=(e,t,n)=>(Ec(t),[e.run({...za,cacheHint:n.cacheKey,get:()=>Oc(e,t,n)},t)]),M0=e=>{let t=e.attributes.getFloat("epsilon",1e-5),n=e.attributes.getFloat("momentum",.9),o=e.attributes.getInt("spatial",1);return Fe({epsilon:t,momentum:n,spatial:o})},Oc=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),u=t[0].dims.length,[l,d]=e.calculateTextureWidthAndHeight(t[1].dims,0),p=`
  float process(int[${u}] indices) {
    vec2 position = offsetToCoords(indices[1], ${l}, ${d});
    float scale = getColorAsFloat(${o.texture2D}(Scale, position));
    float mean = getColorAsFloat(${o.texture2D}(Mean, position));
    float variance = getColorAsFloat(${o.texture2D}(Variance, position));
    float b = getColorAsFloat(${o.texture2D}(B, position));

    return scale * ( (_A(indices) - mean) / sqrt(variance + float(${n.epsilon})) ) + b;
  }`;return{...za,output:{dims:t[0].dims,type:t[0].type,textureType:0},shaderSource:p}},Ec=e=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs.");let t=e[0],n=e[1],o=e[2],u=e[3],l=e[4];if(t.dims.length<3||n.dims.length!==1||o.dims.length!==1||u.dims.length!==1||l.dims.length!==1)throw new Error("invalid input shape.");if(n.dims[0]!==t.dims[1]||o.dims[0]!==t.dims[1]||u.dims[0]!==t.dims[1]||l.dims[0]!==t.dims[1])throw new Error("invalid input shape.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||o.type!=="float32"&&o.type!=="float64"||u.type!=="float32"&&u.type!=="float64"||l.type!=="float32"&&l.type!=="float64")throw new Error("invalid input tensor types.")}}),F0,On,Y,Su,j0,gr=C(()=>{"use strict";F0=class{constructor(e,t,n,o){this.glContext=e,this.programInfo=t,this.inputTextureLayouts=n,this.outputTextureLayout=o}},On=class{constructor(e){this.context=e}},Y=class{constructor(e,t){this.routineBody=e,this.dependencies=t}},Su=class{constructor(e,t,n){this.name=e,n?this.dependencies=n:this.dependencies=[],t&&(this.routineBody=t)}addDependency(e){e&&this.dependencies.push(e)}},j0=class{static returnOrderedNodes(e){if(!e||e.length===0)return[];if(e.length===1)return e;let t=new Set,n=new Set,o=new Array;return this.createOrderedNodes(e,t,n,o),o}static createOrderedNodes(e,t,n,o){for(let u=0;u<e.length;++u)this.dfsTraverse(e[u],t,n,o)}static dfsTraverse(e,t,n,o){if(!e||n.has(e.name))return;if(t.has(e.name))throw new Error("Cyclic dependency detected. Can't topologically sort routines needed for shader.");t.add(e.name);let u=e.dependencies;if(u&&u.length>0)for(let l=0;l<u.length;++l)this.dfsTraverse(u[l],t,n,o);o.push(e),n.add(e.name),t.delete(e.name)}}});function fS(){let e="add_";return{body:`
  float ${e}(float a, float b) {
    return a + b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 + v2;
  }
  `,name:e,type:0}}function mS(){let e="div_";return{body:`
  float ${e}(float a, float b) {
    return a / b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 / v2;
  }
  `,name:e,type:0}}function gS(){let e="mul_";return{body:`
  float ${e}(float a, float b) {
    return a * b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 * v2;
  }
  `,name:e,type:0}}function bS(){let e="sub_";return{body:`
  float ${e}(float a, float b) {
    return a - b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 - v2;
  }
  `,name:e,type:0}}function yS(){let e="equal_";return{body:`
  float ${e}(float a, float b) {
    return float(a == b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(equal(v1, v2));
  }
  `,name:e,type:0}}function _S(){let e="greater_";return{body:`
  float ${e}(float a, float b) {
    return float(a > b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r > v2.r ,
      v1.g > v2.g,
      v1.b > v2.b,
      v1.a > v2.a );
  }
  `,name:e,type:0}}function wS(){let e="less_";return{body:`
  float ${e}(float a, float b) {
    return float(a < b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r < v2.r ,
                v1.g < v2.g,
                v1.b < v2.b,
                v1.a < v2.a );
  }
  `,name:e,type:0}}function vS(){let e="and_";return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) && bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r && b2.r ,
                b1.g && b2.g,
                b1.b && b2.b,
                b1.a && b2.a );
  }
  `,name:e,type:0}}function xS(){return{body:`
  float or_(float a, float b) {
    return float( bool(a) || bool(b) );
  }
  vec4 or_(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r || b2.r ,
                b1.g || b2.g,
                b1.b || b2.b,
                b1.a || b2.a );
  }
  `,name:"or_",type:0}}function $S(){let e="xor_";return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) ^^ bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r ^^ b2.r ,
                b1.g ^^ b2.g,
                b1.b ^^ b2.b,
                b1.a ^^ b2.a );
  }
  `,name:e,type:0}}function TS(){return SS("pow")}function IS(){let e="prelu_";return{body:`
  float ${e}(float a, float b) {
    return a < 0.0 ? a * b: a;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(
      v1.r < 0.0 ? v1.r * v2.r: v1.r,
      v1.g < 0.0 ? v1.g * v2.g: v1.g,
      v1.b < 0.0 ? v1.b * v2.b: v1.b,
      v1.a < 0.0 ? v1.a * v2.a: v1.a
      );
  }
  `,name:e,type:0}}function SS(e){let t=`${e}_`;return{body:`
  float ${t}(float a, float b) {
    return ${e}(a, b);
  }
  vec4 ${t}(vec4 v1, vec4 v2) {
    return ${e}(v1, v2);
  }
  `,name:t,type:0}}var st,Ac,L0,U0,V0,q0,G0,W0,H0,K0,X0,Z0,Y0,J0,OS=C(()=>{"use strict";ke(),gr(),qe(),Se(),st=(e,t,n,o=t[0].type,u)=>{let l=e.session.pack?2:0;return{name:n.name,inputNames:["A","B"],inputTypes:[l,l],cacheHint:u,get:()=>Ac(e,t,n,o)}},Ac=(e,t,n,o=t[0].type)=>{let u=e.session.pack?2:0,l=!he.areEqual(t[0].dims,t[1].dims),d=t[0].dims,p=e.session.pack;if(l){let i=jt.calcShape(t[0].dims,t[1].dims,!1);if(!i)throw new Error("Can't perform binary op on the given tensors");d=i;let s=d.length,c=t[0].dims.length!==0?t[0].dims.length:1,h=t[1].dims.length!==0?t[1].dims.length:1,m=t[0].dims.length!==0?"bcastIndices_A(indices, aindices);":"aindices[0] = 0;",b=t[1].dims.length!==0?"bcastIndices_B(indices, bindices);":"bindices[0] = 0;",x=Te(e.session.backend.glContext.version),$=p?`
      ${n.body}
      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();
        vec4 result = ${n.name}(a, b);
        ${x.output} = result;
      }`:`
      ${n.body}
      float process(int indices[${s}]) {
        int aindices[${c}];
        int bindices[${h}];
        ${m}
        ${b}
        return ${n.name}(_A(aindices), _B(bindices));
      }`;return{name:n.name,inputNames:["A","B"],inputTypes:[u,u],output:{dims:d,type:o,textureType:u},shaderSource:$,hasMain:p}}let a=Te(e.session.backend.glContext.version),r=`
    ${n.body}
    void main() {
      vec4 v1 = ${a.texture2D}(A, TexCoords);
      vec4 v2 = ${a.texture2D}(B, TexCoords);
      vec4 result = ${n.name}(v1, v2);
      ${a.output} = result;
    }
    `;return{name:n.name,inputNames:["A","B"],inputTypes:[u,u],output:{dims:t[0].dims,type:o,textureType:u},shaderSource:r,hasMain:!0}},L0=(e,t)=>[e.run(st(e,t,fS()),t)],U0=(e,t)=>[e.run(st(e,t,vS(),"bool"),t)],V0=(e,t)=>[e.run(st(e,t,mS()),t)],q0=(e,t)=>[e.run(st(e,t,yS(),"bool"),t)],G0=(e,t)=>[e.run(st(e,t,_S(),"bool"),t)],W0=(e,t)=>[e.run(st(e,t,wS(),"bool"),t)],H0=(e,t)=>[e.run(st(e,t,gS()),t)],K0=(e,t)=>[e.run(st(e,t,xS(),"bool"),t)],X0=(e,t)=>[e.run(st(e,t,TS()),t)],Z0=(e,t)=>[e.run(st(e,t,IS()),t)],Y0=(e,t)=>[e.run(st(e,t,bS()),t)],J0=(e,t)=>[e.run(st(e,t,$S(),"bool"),t)]}),Q0,e_,Pc,ES=C(()=>{"use strict";ke(),Q0=(e,t,n)=>(Pc(t),[e.cast(t[0],n)]),e_=e=>lt.tensorDataTypeFromProto(e.attributes.getInt("to")),Pc=e=>{if(!e||e.length!==1)throw new Error("Cast requires 1 input.");if(e[0].type==="string")throw new Error("Invalid input type.")}}),kc,Dc,t_,Vn,AS=C(()=>{"use strict";qe(),Se(),Kt(),Sn(),kc=(e,t)=>({name:"Concat (packed)",inputNames:Array.from({length:e},(n,o)=>`X${o}`),inputTypes:Array(e).fill(2),cacheHint:t}),Dc=(e,t,n,o)=>{let u=n[0].dims.slice();if(o>=u.length||o<-1*u.length)throw new Error("axis specified for concat doesn't match input dimensionality");o<0&&(o=u.length+o);let l=u.slice(0);for(let E=1;E<n.length;E++){let P=n[E].dims.slice();for(let k=0;k<u.length;k++)if(k===o)l[o]+=P[k];else if(u[k]!==P[k])throw new Error("non concat dimensions must match")}let d=l.length,p=dl("coords",d),a=fr(d),r=wi(),i=n.map(E=>E.dims),s=vn(d),c=new Array(i.length-1);c[0]=i[0][o];for(let E=1;E<c.length;E++)c[E]=c[E-1]+i[E][o];let h=s[o],m=s.slice(-2),b=s.join(),x=`if (${h} < ${c[0]}) {
        return getChannel(
            getX0(${b}), vec2(${m.join()}));
        }`;for(let E=1;E<c.length;E++){let P=c[E-1];x+=`
            if (${h} < ${c[E]}  && ${h} >= ${c[E-1]}) {
              return getChannel(
                getX${E}(${Vn(s,h,P)}),
                vec2(${Vn(m,h,P)}));
            }`}let $=c.length,_=c[c.length-1];x+=`
            return getChannel(
              getX${$}(${Vn(s,h,_)}),
              vec2(${Vn(m,h,_)}));`;let S=Te(e.session.backend.glContext.version),O=`
          ${r}
          float getValue(${s.map(E=>"int "+E)}) {
            ${x}
          }

          void main() {
            ${a} coords = getOutputCoords();
            int lastDim = coords.${s[d-1]};
            coords.${s[d-1]} = coords.${s[d-2]};
            coords.${s[d-2]} = lastDim;

            vec4 result = vec4(getValue(${p}), 0., 0., 0.);

            ${p[d-1]} = ${p[d-1]} + 1;
            if (${p[d-1]} < ${l[d-1]}) {
              result.g = getValue(${p});
            }

            ${p[d-2]} = ${p[d-2]} + 1;
            if (${p[d-2]} < ${l[d-2]}) {
              result.a = getValue(${p});
            }

            ${p[d-1]} = ${p[d-1]} - 1;
            if (${p[d-2]} < ${l[d-2]} &&
                ${p[d-1]} < ${l[d-1]}) {
              result.b = getValue(${p});
            }
            ${S.output} = result;
          }
        `;return{...t,output:{dims:l,type:n[0].type,textureType:2},shaderSource:O,hasMain:!0}},t_=(e,t,n)=>{let o=kc(t.length,n.cacheKey);return{...o,get:()=>Dc(e,o,t,n.axis)}},Vn=(e,t,n)=>{let o=e.indexOf(t);return e.map((u,l)=>l===o?`${u} - ${n}`:u).join()}}),r_,Cc,Nc,zc,Ra,Rc,Bc,Mc,n_,Fc,PS=C(()=>{"use strict";Qe(),Se(),AS(),r_=(e,t,n)=>(Fc(t),e.session.pack&&t[0].dims.length>1?[e.run(t_(e,t,n),t)]:[e.run(zc(e,t,n),t)]),Cc=(e,t)=>({name:"Concat",inputNames:Array.from({length:e},(n,o)=>`X${o}`),inputTypes:Array(e).fill(0),cacheHint:t}),Nc=(e,t,n,o)=>{let u=n[0].dims.slice();if(o>=u.length||o<-1*u.length)throw new Error("axis specified for concat doesn't match input dimensionality");o<0&&(o=u.length+o);let l=u.slice(0);for(let h=1;h<n.length;h++){let m=n[h].dims.slice();for(let b=0;b<u.length;b++)if(b===o)l[o]+=m[b];else if(u[b]!==m[b])throw new Error("non concat dimensions must match")}let d=l.length,p=new Array(n.length),a=0;for(let h=0;h<p.length;++h)a+=n[h].dims[o],p[h]=a;let r="";n.length<5?r=Ra(p):r=Rc(p);let i=Bc(n.length,d),s=Mc(p),c=`
        ${i}
        ${s}
        ${r}
        float process(int indices[${d}]) {
          int textureIndex = getTextureWhereDataResides (indices[${o}]);

          if(textureIndex != 0) {
            indices[${o}] = indices[${o}] - int(getSizeInConcatAxisValueFromIndex(textureIndex-int(1)));
          }

          return fetchDataFromCorrectTexture(textureIndex, indices);
        }`;return{...t,output:{dims:l,type:n[0].type,textureType:0},shaderSource:c}},zc=(e,t,n)=>{let o=Cc(t.length,n.cacheKey);return{...o,get:()=>Nc(e,o,t,n.axis)}},Ra=e=>`int getTextureWhereDataResides(int index) {
      ${e.map((t,n)=>`if(index<${t}) {return ${n};}
`).join("")}
    }`,Rc=e=>Ra(e),Bc=(e,t)=>{let n=[`float fetchDataFromCorrectTexture(int textureIndex, int indices[${t}]) {`];for(let o=0;o<e;++o)o===0?n.push(`	if (textureIndex == ${o}) { return _X${o}(indices); }`):o===e-1?n.push(`	else { return _X${o}(indices); }`):n.push(`	else if (textureIndex == ${o}) { return _X${o}(indices); }`);return n.push("	}"),n.join(`
`)},Mc=e=>{let t=["int getSizeInConcatAxisValueFromIndex(int index) {"];for(let n=0;n<e.length;++n)n===0?t.push(`	if (index == ${n}) { return ${e[n]}; }`):n===e.length-1?t.push(`	else { return ${e[n]}; }`):t.push(`	else if (index == ${n}) { return ${e[n]}; }`);return t.push("	}"),t.join(`
`)},n_=e=>Fe({axis:e.attributes.getInt("axis")}),Fc=e=>{if(!e||e.length<1)throw new Error("too few inputs");let t=e[0].type,n=e[0].dims.length;if(t==="string")throw new Error("string tensor is not supported yet");for(let o of e){if(o.type!==t)throw new Error("input tensors should be one type");if(o.dims.length!==n)throw new Error("input tensors should have the same shape")}}});function kS(){return vt("abs")}function DS(){return vt("acos")}function CS(){return vt("asin")}function NS(){return vt("atan")}function zS(){return vt("ceil")}function RS(){return vt("cos")}function BS(e){return{body:`
  const float alpha = float(${e});

  float elu_(float a) {
    return a >= 0.0 ? a: (exp(a) - 1.0) * alpha;
  }
  vec4 elu_(vec4 v) {
    return vec4(elu_(v.x), elu_(v.y), elu_(v.z), elu_(v.w));
  }
  `,name:"elu",type:0}}function MS(){return vt("exp")}function FS(){return vt("floor")}function i_(e,t){let n="clip";return{body:`
  const float min = float(${e});
  const float max = float(${t});

  float ${n}_(float a) {
    return clamp(a, min, max);
  }
  vec4 ${n}_(vec4 v) {
    return clamp(v, min, max);
  }
  `,name:n,type:0}}function jS(){let e="indentity";return{body:`
  float ${e}_(float a) {
    return a;
  }
  vec4 ${e}_(vec4 v) {
    return v;
  }
  `,name:e,type:0}}function LS(e){let t="leakyRelu";return{body:`
  const float alpha = float(${e});

  float ${t}_(float a) {
    return a < 0.0 ? a * alpha : a;
  }
  vec4 ${t}_(vec4 v) {
    return vec4(${t}_(v.x), ${t}_(v.y), ${t}_(v.z), ${t}_(v.w));
  }
  `,name:t,type:0}}function US(){return vt("log")}function VS(){return{body:`
  float neg_(float a) {
    return -a;
  }
  vec4 neg_(vec4 v) {
    return -v;
  }
  `,name:"neg",type:0}}function qS(){return{body:`
  float not_(float a) {
    return float( ! bool(a) );
  }
  bool not_(bool a) {
    return !a;
  }
  vec4 not_(vec4 v) {
    return vec4(!bool(v.x), !bool(v.y), !bool(v.z), !bool(v.w));
  }
  bvec4 not_(bvec4 v) {
    return bvec4(!v.x, !v.y, !v.z, !v.w);
  }
  `,name:"not",type:0}}function GS(){return vt("sin")}function o_(){let e="relu";return{body:`
  float ${e}_(float a) {
    return max( a, 0.0 );
  }
  vec4 ${e}_(vec4 v) {
    return max( v, 0.0 );
  }
  `,name:e,type:0}}function a_(){let e="sigmoid";return{body:`
  float ${e}_(float a) {
    return 1.0 / (1.0 + exp(-a));
  }
  vec4 ${e}_(vec4 v) {
    return 1.0 / (1.0 + exp(-v));
  }
  `,name:e,type:0}}function WS(){return vt("sqrt")}function HS(){return vt("tan")}function KS(){let e="tanh";return{body:`
  float ${e}_(float a) {
    a = clamp(a, -10., 10.);
    a = exp(2.*a);
    return (a - 1.) / (a + 1.);
  }
  vec4 ${e}_(vec4 v) {
    v = clamp(v, -10., 10.);
    v = exp(2.*v);
    return (v - 1.) / (v + 1.);
  }
  `,name:e,type:0}}function vt(e){return{body:`
  float ${e}_(float a) {
    return ${e}(a);
  }
  vec4 ${e}_(vec4 v) {
    return ${e}(v);
  }
  `,name:e,type:0}}var jc,Ge,s_,u_,l_,d_,Ou,p_,c_,Lc,h_,f_,m_,g_,b_,y_,Eu,__,w_,v_,x_,$_,T_,I_,S_,O_,E_,A_,P_=C(()=>{"use strict";Qe(),ke(),gr(),qe(),Se(),jc=(e,t,n,o)=>{let u=e.session.pack?2:0,l=Te(e.session.backend.glContext.version);return{...t,output:{dims:n.dims,type:n.type,textureType:u},shaderSource:`
     ${o.body}
     void main() {
       vec4 v = ${l.texture2D}(A, TexCoords);
       v = ${o.name}_(v);
       ${l.output} = v;
     }
     `,hasMain:!0}},Ge=(e,t,n,o)=>{let u=e.session.pack?2:0,l={name:n.name,inputTypes:[u],inputNames:["A"],cacheHint:o};return{...l,get:()=>jc(e,l,t,n)}},s_=(e,t)=>[e.run(Ge(e,t[0],kS()),t)],u_=(e,t)=>[e.run(Ge(e,t[0],DS()),t)],l_=(e,t)=>[e.run(Ge(e,t[0],CS()),t)],d_=(e,t)=>[e.run(Ge(e,t[0],NS()),t)],Ou=(e,t,n)=>[e.run(Ge(e,t[0],i_(n.min,n.max),n.cacheKey),t)],p_=e=>Fe({min:e.attributes.getFloat("min",mi),max:e.attributes.getFloat("max",gi)}),c_=(e,t)=>{let n=Lc(e,t);return Ou(e,[t[0]],n)},Lc=(e,t)=>{if(t.length>=3&&(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)))throw new Error("dynamic clip attributes are not allowed");let n=t.length>=3?t[1].numberData[0]:mi,o=t.length>=3?t[2].numberData[0]:gi;return Fe({min:n,max:o})},h_=(e,t)=>[e.run(Ge(e,t[0],zS()),t)],f_=(e,t)=>[e.run(Ge(e,t[0],RS()),t)],m_=(e,t,n)=>[e.run(Ge(e,t[0],BS(n.alpha),n.cacheKey),t)],g_=e=>Fe({alpha:e.attributes.getFloat("alpha",1)}),b_=(e,t)=>[e.run(Ge(e,t[0],MS()),t)],y_=(e,t)=>[e.run(Ge(e,t[0],FS()),t)],Eu=(e,t)=>[e.run(Ge(e,t[0],jS()),t)],__=(e,t,n)=>[e.run(Ge(e,t[0],LS(n.alpha),n.cacheKey),t)],w_=e=>Fe({alpha:e.attributes.getFloat("alpha",.01)}),v_=(e,t)=>[e.run(Ge(e,t[0],US()),t)],x_=(e,t)=>[e.run(Ge(e,t[0],VS()),t)],$_=(e,t)=>[e.run(Ge(e,t[0],qS()),t)],T_=(e,t)=>[e.run(Ge(e,t[0],o_()),t)],I_=(e,t)=>[e.run(Ge(e,t[0],a_()),t)],S_=(e,t)=>[e.run(Ge(e,t[0],GS()),t)],O_=(e,t)=>[e.run(Ge(e,t[0],WS()),t)],E_=(e,t)=>[e.run(Ge(e,t[0],HS()),t)],A_=(e,t)=>[e.run(Ge(e,t[0],KS()),t)]});function vi(e){let t;switch(e.activation){case"Relu":t=o_();break;case"Sigmoid":t=a_();break;case"Clip":t=i_(e.clipMin,e.clipMax);break;default:return{activationFunction:"",applyActivation:""}}let n=t.name,o=t.body,u=`value = ${n}_(value);`;return{activationFunction:o,applyActivation:u}}var Ao,En=C(()=>{"use strict";ke(),P_(),Ao=e=>{let t=e.getString("activation","");if(t==="Clip"){let[n,o]=e.getFloats("activation_params",[mi,gi]);return{activation:t,clipMax:o,clipMin:n,activationCacheKey:`${t}:${n},${o}`}}return{activation:t,activationCacheKey:t}}}),Uc,Vc,k_,XS=C(()=>{"use strict";kt(),qe(),Se(),hl(),En(),Uc=(e,t)=>({name:"GroupedConv",inputNames:e?["X","W","Bias"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),Vc=(e,t,n,o)=>{let u=t.length>2?"value += getBias(output_channel);":"",l=t[0].dims.slice(),d=t[1].dims.slice(),p=d[0]/o.group;We.verbose("GroupedConv",`autpPad:${o.autoPad}, dilations:${o.dilations}, group:${o.group}, kernelShape:${o.kernelShape}, pads:${o.pads}, strides:${o.strides}`);let a=ci(l,d,o.dilations,o.pads,o.strides),r=Te(e.session.backend.glContext.version),{activationFunction:i,applyActivation:s}=vi(o),c=`
  const ivec2 strides = ivec2(${o.strides[0]}, ${o.strides[1]});
  const ivec2 pads = ivec2(${o.pads[0]}, ${o.pads[1]});
  ${i}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;
    ivec2 xRCCorner = coords.zw * strides - pads;
    int group_id = output_channel / ${p};

    float value = 0.0;
    for (int wInChannel = 0; wInChannel < ${d[1]}; wInChannel++) {
      int input_channel = group_id * ${d[1]} + wInChannel;
      for (int wHeight = 0; wHeight < ${d[2]}; wHeight++) {
        int xHeight = xRCCorner.x + wHeight * ${o.dilations[0]};

        if (xHeight < 0 || xHeight >= ${l[2]}) {
          continue;
        }

        for (int wWidth = 0; wWidth < ${d[3]}; wWidth++) {
          int xWidth = xRCCorner.y + wWidth * ${o.dilations[1]};
          if (xWidth < 0 || xWidth >= ${l[3]}) {
            continue;
          }

          float xVal = getX(batch, input_channel, xWidth, xHeight);
          float wVal = getW(output_channel, wInChannel, wWidth, wHeight);
          value += xVal*wVal;
        }
      }
    }
    ${u}
    ${s}
    ${r.output} = vec4(value, .0, .0, .0);
  }
`;return{...n,output:{dims:a,type:t[0].type,textureType:0},shaderSource:c,hasMain:!0}},k_=(e,t,n)=>{let o=Uc(t.length>2,n.cacheKey);return{...o,get:()=>Vc(e,t,o,n)}}}),qc,Gc,D_,ZS=C(()=>{"use strict";qe(),Se(),Sn(),qc=e=>({name:"Im2Col (packed)",inputNames:["A"],inputTypes:[2],cacheHint:e}),Gc=(e,t,n,o,u,l)=>{let d=n.dims,p=o.dims,a=2,r=3,i=u.length,s=[p[1]*p[2]*p[3],u[2]*u[3]],c=p[2]*p[3],h=wi(),m=Te(e.session.backend.glContext.version),b="";for(let $=0;$<=1;$++)for(let _=0;_<=1;_++)b+=`
            blockIndex = rc.x + ${_};
            pos = rc.y + ${$};

            if(blockIndex < ${s[1]} && pos < ${s[0]}) {
              offsetY = int(blockIndex / (${u[i-1]})) * ${l.strides[0]} -
                ${l.pads[0]};
              d0 = offsetY + ${l.dilations[0]} * (imod(pos, ${c}) / ${p[2]});

              if(d0 < ${d[a]} && d0 >= 0) {
                offsetX = imod(blockIndex, ${u[i-1]}) * ${l.strides[1]} -
                  ${l.pads[1]};
                d1 = offsetX + ${l.dilations[1]} * imod(imod(pos, ${c}), ${p[2]});

                if(d1 < ${d[r]} && d1 >= 0) {

                  ch = int(float(pos)/ ${c}.);
                    innerDims = vec2(d0, d1);
                    result[${$*2+_}] = getChannel(
                      getA(0, ch, int(innerDims.x),
                      int(innerDims.y)), innerDims);
                }
              }
            }

          `;let x=`
      ${h}

      void main() {
        ivec2 rc = getOutputCoords();
          vec4 result = vec4(0.0);
          int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
          vec2 innerDims;
          ${b}
          ${m.output} = result;
      }
            `;return{...t,output:{dims:s,type:n.type,textureType:2},shaderSource:x,hasMain:!0}},D_=(e,t,n,o,u)=>{let l=qc(u.cacheKey);return{...l,get:()=>Gc(e,l,t,n,o,u)}}});function YS(e,t,n){let o=t[0].dims,u=t[1].dims,l=jt.calcShape(o,u,!0);if(!l)throw new Error("Can't use matmul on the given tensors");let d=fr(l.length),p=vn(),{activationFunction:a,applyActivation:r}=vi(n),i=t.length>2,s=i?"value += getBiasForMatmul();":"",c=i?`${N_(d,p,t[2].dims,l,!1)}`:"",h=l.length,m=o.length,b=u.length,x=o[o.length-1],$=`
    ${a}
    ${c}
    float process(int indices[${h}]) {
        int a[${m}];
        int b[${b}];
        bcastMatmulIndices_A(indices, a);
        bcastMatmulIndices_B(indices, b);

        float value;
        for (int k=0; k<${x}; ++k) {
            a[${m-1}] = k;
            b[${b-2}] = k;
            value += _A(a) * _B(b);
        }
        ${s}
        ${r}
        return value;
    }`;return{...e,output:{dims:l,type:t[0].type,textureType:0},shaderSource:$}}function C_(e,t){let n=B_(e.length>2,t.activationCacheKey);return{...n,get:()=>YS(n,e,t)}}function N_(e,t,n,o,u){let l="",d=n.length,p=o.length,a=p-d;p<2&&d>0?l="coords":l=n.map((c,h)=>`coords.${t[h+a]}`).join(", ");let r=jt.getBroadcastDims(n,o).map(c=>`coords.${t[c+a]} = 0;`).join(`
`),i=he.size(n)===1,s="vec4(outputValue.xx, outputValue.yy)";return i&&(s="vec4(outputValue.x)"),u?`
vec4 getBiasForMatmul() {
  ${e} coords = getOutputCoords();
  ${r}
  vec4 outputValue = getBias(${l});
  return ${s};
}`:`
float getBiasForMatmul() {
  ${e} coords = getOutputCoords();
  ${r}
  return getBias(coords.x);
}`}var z_,R_,B_,Wc,pl=C(()=>{"use strict";ke(),Se(),Kt(),En(),M_(),z_=(e,t,n)=>(Wc(t),e.session.pack?[e.run(cl(e,t,n),t)]:[e.run(C_(t,n),t)]),R_=e=>Ao(e.attributes),B_=(e,t)=>({name:"MatMul",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),Wc=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64")throw new Error("inputs should be float type");if(e[0].type!==e[1].type)throw new Error("inputs types should match")}});function JS(e,t,n,o){let u=[],l=[],d=n[0].dims,p=n[1].dims,a=d.length,r=p.length,i=o.length,s=i-a,c=i-r;u=d.map((_,S)=>`coords.${t[S+s]}`),u[a-1]="i*2",u.join(", "),l=p.map((_,S)=>`coords.${t[S+c]}`),l[r-2]="i*2",l.join(", ");let h=jt.getBroadcastDims(d,o),m=jt.getBroadcastDims(p,o),b=h.map(_=>`coords.${t[_+s]} = 0;`).join(`
`),x=m.map(_=>`coords.${t[_+c]} = 0;`).join(`
`),$=`int lastDim = coords.${t[i-1]};
  coords.${t[i-1]} = coords.${t[i-2]};
  coords.${t[i-2]} = lastDim;`;return`
vec4 getAAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${$}
  ${b}
  vec4 outputValue = getA(${u});
  return outputValue;
}

vec4 getBAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${$}
  ${x}
  vec4 outputValue = getB(${l});
  return outputValue;
}`}function QS(e,t){let n="";for(let o=0;o<t-2;o++)n+=`rc.${e[o]}, `;return n+=`rc.${e[t-2]}, i*2`,n}function eO(e,t){let n="";for(let o=0;o<t-2;o++)n+=`rc.${e[o]}, `;return n+=`i*2, rc.${e[t-1]}`,n}var Hc,Kc,cl,M_=C(()=>{"use strict";ke(),qe(),Se(),Kt(),En(),pl(),Hc=(e,t)=>({name:"MatMul (packed)",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[2,2,2]:[2,2],cacheHint:t}),Kc=(e,t,n,o)=>{let u=n.length>2,l=u?"value += getBiasForMatmul();":"",d=n[0].dims,p=n[1].dims,a=jt.calcShape(d,p,!0),r=!he.areEqual(n[0].dims,n[1].dims);if(!a)throw new Error("Can't use matmul on the given tensors");let i=d[d.length-1],s=Math.ceil(i/2),c=d.length,h=p.length,m=Te(e.session.backend.glContext.version),b=fr(a.length),x=a.length,$=vn(),{activationFunction:_,applyActivation:S}=vi(o),O=u?`${N_(b,$,n[2].dims,a,!0)}`:"",E=r?`${JS(b,$,n,a)}`:"",P=r?"getAAtOutCoordsMatmul(i)":`getA(${QS($,c)})`,k=r?"getBAtOutCoordsMatmul(i)":`getB(${eO($,h)})`,I=r?"":`${b} rc =
          getOutputCoords(); int lastDim = rc.${$[x-1]}; rc.${$[x-1]} =
          rc.${$[x-2]}; rc.${$[x-2]} = lastDim;
      `,j=`
            ${E}
            ${O}
            ${_}
            void main() {
              ${I}

              vec4 value = vec4(0);
              for (int i = 0; i < ${s}; i++) {
                vec4 a = ${P};
                vec4 b = ${k};

                value += (a.rrbb * b.rgrg);
                value += (a.ggaa * b.baba);
              }
              ${l}
              ${S}
              ${m.output} = value;
            }`;return{...t,output:{dims:a,type:n[0].type,textureType:2},shaderSource:j,hasMain:!0}},cl=(e,t,n)=>{let o=Hc(t.length>2,n.activationCacheKey);return{...o,get:()=>Kc(e,o,t,n)}}}),F_,tO=C(()=>{"use strict";hl(),ZS(),M_(),F_=(e,t,n)=>{let o=t[0].dims,u=t[1].dims,l=ci(o,u,n.dilations,n.pads,n.strides),d=e.run(D_(e,t[0],t[1],l,n),[t[0]]),p=e.reshapePacked(t[1],[u[0],u[1]*u[2]*u[3]]),a=t.length===3?[p,d,t[2]]:[p,d],r=e.run(cl(e,a,n),a);return e.reshapePacked(r,l)}}),Xc,Zc,j_,Au,L_=C(()=>{"use strict";Se(),Xc=e=>({name:"Im2Col",inputNames:["X"],inputTypes:[0],cacheHint:e}),Zc=(e,t,n,o,u,l)=>{let d=n.dims,p=o.dims,a=u.length,r=Au(d,p,u,4),i=`
        const int XC = ${d[1]};
        const int XH = ${d[2]};
        const int XW = ${d[3]};
        const int KH = ${l.kernelShape[0]};
        const int KW = ${l.kernelShape[1]};
        const int dilationH = ${l.dilations[0]};
        const int dilationW = ${l.dilations[1]};
        const int strideH = ${l.strides[0]};
        const int strideW = ${l.strides[1]};
        const int padH = ${l.pads[0]};
        const int padW = ${l.pads[1]};
        const int KHKW = KH*KW;
        const int XCKHKW = XC * KHKW;
        const int outputChannels = 4;
        vec4 process(int indices[${a}]) {
          int b  = indices[0]; // batch size
          int oh = indices[1] * strideH - padH; //output height
          int ow = indices[2] * strideW - padW; //output width
          int p = indices[3] * outputChannels; //patch
          vec4 value = vec4(0.0);
          for(int i=0; i < outputChannels; ++i) {
            if(p < XCKHKW) {
              int patchC = p / KHKW;
              int patchH = (p - patchC*KHKW) / KW;
              int patchW = (p - patchC*KHKW) - patchH * KW;
              int xh2 = oh + patchH * dilationH;
              int xw2 = ow + patchW * dilationW;
              int x[${d.length}];
              x[0] = b;
              x[1] = patchC;
              x[2] = xh2;
              x[3] = xw2;
              if(xh2 >= 0 &&
                  xh2 < XH &&
                  xw2 >= 0 &&
                  xw2 < XW) {
                value[i] = _X(x);
              }
            }
            ++p;
          }
          return value;
        }
        `;return{...t,output:{dims:r,type:n.type,textureType:4},shaderSource:i}},j_=(e,t,n,o,u)=>{let l=Xc(u.cacheKey);return{...l,get:()=>Zc(e,l,t,n,o,u)}},Au=(e,t,n,o=4)=>[n[0],n[2],n[3],Math.ceil(e[1]*t[2]*t[3]/o)]}),Yc,Jc,U_,rO=C(()=>{"use strict";ke(),qe(),Se(),En(),L_(),Yc=(e,t)=>({name:"ConvDotProduct",inputNames:e?["Im2Col","K","B"]:["Im2Col","K"],inputTypes:e?[0,4,0]:[0,4],cacheKey:t.activationCacheKey}),Jc=(e,t,n,o,u)=>{let l=n[0].dims,d=n[1].dims,p=[d[0],Math.ceil(l[1]*d[2]*d[3]/4)],a=Au(l,d,o),[r,i]=e.calculateTextureWidthAndHeight(p,4),s=he.computeStrides(a),[c,h]=e.calculateTextureWidthAndHeight(a,4),m=o.length,b=n.length<3?"0.0":"_B(b)",x=Math.ceil(l[1]*d[2]*d[3]/4),{activationFunction:$,applyActivation:_}=vi(u),S=Te(e.session.backend.glContext.version),O=`
${$}
float process(int indices[${m}]) {
  int b[1];
  b[0] = indices[1];
  int im2col[4];
  im2col[0] = indices[0];
  im2col[1] = indices[2];
  im2col[2] = indices[3];
  int im2colOffset = im2col[0] * ${s[0]} + im2col[1] * ${s[1]} + im2col[2] * ${s[2]};
  int kernelOffset = indices[1] * ${p[1]};
  float value = ${b};
  for (int i = 0; i < ${x}; ++i) {
    vec2 im2colCoords = offsetToCoords(im2colOffset, ${c}, ${h});
    vec2 kernelCoords = offsetToCoords(kernelOffset, ${r}, ${i});
    value += dot(${S.texture2D}(Im2Col, im2colCoords), ${S.texture2D}(K, kernelCoords));
    ++im2colOffset;
    ++kernelOffset;
  }
  ${_}
  return value;
}`;return{...t,output:{dims:o,type:n[0].type,textureType:0},shaderSource:O}},U_=(e,t,n,o)=>{let u=Yc(t.length>2,o);return{...u,get:()=>Jc(e,u,t,n,o)}}}),ci,Pu,Qc,eh,th,rh,ku,nh,hl=C(()=>{"use strict";Qe(),ke(),XS(),tO(),rO(),En(),L_(),pl(),ci=(e,t,n,o,u)=>{let l=e[0],d=e.slice(2),p=d.length,a=t[0],r=t.slice(2).map((s,c)=>s+(s-1)*(n[c]-1)),i=d.map((s,c)=>s+o[c]+o[c+p]).map((s,c)=>Math.floor((s-r[c]+u[c])/u[c]));return[l,a].concat(...i)},Pu=(e,t,n)=>(nh(t,n),Qc(e,t,n)),Qc=(e,t,n)=>{let o=rh(n,t),u=e.session.pack,l=o.kernelShape[0]===1&&o.kernelShape[1]===1;return o.group>1?[e.run(k_(e,t,o),t)]:l&&u?[eh(e,t,o)]:u&&t[0].dims.length===4&&t[0].dims[0]===1&&!l?[F_(e,t,o)]:[th(e,t,o)]},eh=(e,t,n)=>{let o=t[0].dims,u=t[1].dims,l=ci(o,u,n.dilations,n.pads,n.strides),d=e.reshapeUnpacked(t[0],[o[1],o[2]*o[3]]),p=e.reshapeUnpacked(t[1],[u[0],u[1]]),a=t.length>2?[p,d,t[2]]:[p,d],r=e.run(C_(a,n),a);return e.reshapeUnpacked(r,l)},th=(e,t,n)=>{let o=t[0].dims,u=t[1].dims,l=ci(o,u,n.dilations,n.pads,n.strides),d=e.run(j_(e,t[0],t[1],l,n),[t[0]]),p=t.length===3?[d,t[1],t[2]]:[d,t[1]];return e.run(U_(e,t,l,n),p)},rh=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let l=2;l<t[1].dims.length;++l)n.push(t[1].dims[l]);let o=e.pads.slice();fo.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,o,e.autoPad);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:o,cacheKey:e.cacheKey}),u},ku=e=>{let t=e.attributes,n=Ao(t),o=t.getString("auto_pad","NOTSET"),u=t.getInts("dilations",[1,1]),l=t.getInt("group",1),d=t.getInts("kernel_shape",[]),p=t.getInts("pads",[0,0,0,0]),a=t.getInts("strides",[1,1]);return Fe({autoPad:o,dilations:u,group:l,kernelShape:d,pads:p,strides:a,...n})},nh=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],o=e[1].dims[1]*t.group;if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("Conv input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("Conv input(bias) should be float tensor")}}),ih,oh,ah,V_,sh,uh,lh,dh,ph,ch,q_,hh,nO=C(()=>{"use strict";Qe(),qe(),Se(),En(),ih=(e,t,n,o,u,l)=>(e-1)*t+n+(o-1)*u+1-l,oh=(e,t,n,o,u)=>{let l=Math.floor(e/2);t==="SAME_UPPER"?(n[o]=l,n[u]=e-l):t==="SAME_LOWER"&&(n[o]=e-l,n[u]=l)},ah=(e,t,n,o,u,l,d,p)=>{let a=e.length-2,r=p.length===0;for(let i=0;i<a;++i){let s=r?e[i+2]*l[i]:p[i],c=ih(e[i+2],l[i],u[i],t[i],n[i],s);oh(c,o,u,i,i+a),r&&p.push(l[i]*(e[i+2]-1)+d[i]+(t[i]-1)*n[i]+1-u[i]-u[i+a])}},V_=(e,t,n)=>(hh(t,n),sh(e,t,n)),sh=(e,t,n)=>{let o=ch(n,t);return[ph(e,t,o)]},uh=(e,t)=>({name:"ConvTranspose",inputNames:e?["X","W","B"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),lh=(e,t,n,o)=>{let u=t.length>2?"getB(output_channel)":"0.0",l=t[0].dims,d=t[1].dims,p=d[1],a=d[0]/o.group,r=[t[0].dims[0],t[1].dims[1]*o.group,...o.outputShape],i=Te(e.session.backend.glContext.version),{activationFunction:s,applyActivation:c}=vi(o),h=`
  const ivec2 strides = ivec2(${o.strides[0]}, ${o.strides[1]});
  const ivec2 pads = ivec2(${o.pads[0]}, ${o.pads[1]});
  ${s}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;

    ivec2 loc = coords.zw + pads;

    int group_id = output_channel / ${p};
    int wOutChannel = output_channel - group_id * ${p};

    float value = ${u};
    for (int inChannelOffset = 0; inChannelOffset < ${a}; inChannelOffset++) {
      int input_channel = group_id * ${a} + inChannelOffset;
      for (int wWOff = 0; wWOff < ${d[2]}; wWOff++) {
        for (int wHOff = 0; wHOff < ${d[3]}; wHOff++) {
          ivec2 wOff = ivec2(wWOff * ${o.dilations[0]}, wHOff * ${o.dilations[1]});
          ivec2 wLoc = loc - wOff;
          ivec2 wLocIn = wLoc / strides;
          if (
            wLocIn * strides == wLoc &&
            wLocIn.x >= 0 && wLocIn.x < ${l[2]} &&
            wLocIn.y >= 0 && wLocIn.y < ${l[3]}
          ) {
            float xVal = getX(batch, input_channel, wLocIn.y, wLocIn.x);
            float wVal = getW(input_channel, wOutChannel, wHOff, wWOff);
            value += xVal * wVal;
          }
        }
      }
    }
    ${c}
    ${i.output} = vec4(value, .0, .0, .0);
  }
`;return{...n,output:{dims:r,type:t[0].type,textureType:0},shaderSource:h,hasMain:!0}},dh=(e,t,n)=>{let o=uh(t.length>2,n.cacheKey);return{...o,get:()=>lh(e,t,o,n)}},ph=(e,t,n)=>e.run(dh(e,t,n),t),ch=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let p=2;p<t[1].dims.length;++p)n.push(t[1].dims[p]);let o=e.pads.slice(),u=e.outputShape.slice(),l=t[0].dims;ah(l,n,e.dilations,e.autoPad,o,e.strides,e.outputPadding,u);let d=Object.assign({},e);return Object.assign(d,{kernelShape:n,pads:o,outputShape:u,cacheKey:e.cacheKey}),d},q_=e=>{let t=e.attributes,n=Ao(t),o=t.getString("auto_pad","NOTSET"),u=t.getInts("dilations",[1,1]),l=t.getInt("group",1),d=t.getInts("kernel_shape",[]),p=t.getInts("output_padding",[0,0]),a=t.getInts("output_shape",[]),r=t.getInts("pads",[0,0,0,0]),i=t.getInts("strides",[1,1]);return Fe({autoPad:o,dilations:u,group:l,kernelShape:d,outputPadding:p,outputShape:a,pads:r,strides:i,...n})},hh=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],o=e[1].dims[0];if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let u=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==u))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.outputPadding.length!==l)throw new Error(`output_padding should be ${l}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("ConvTranspose input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("ConvTranspose input(bias) should be float tensor")}}),Ba,bi,G_,fh,Ma,mh,gh,bh,fl=C(()=>{"use strict";Qe(),ke(),Se(),Ba={name:"Transpose",inputNames:["A"],inputTypes:[0]},bi=(e,t,n)=>(bh(t),[e.run({...Ba,cacheHint:n.cacheKey,get:()=>fh(e,t[0],n.perm)},t)]),G_=e=>Fe({perm:e.attributes.getInts("perm",[])}),fh=(e,t,n)=>{let o=t.dims;n=Ma(o,n);let u=mh(o,n),l=o.length,d=`
      ${gh("perm",n,l)}
      float process(int indices[${l}]) {
        int a[${l}];
        perm(a, indices);
        return _A(a);
      }`;return{...Ba,output:{dims:u,type:t.type,textureType:0},shaderSource:d}},Ma=(e,t)=>(t&&t.length!==e.length&&(t=[...e.keys()].reverse()),t),mh=(e,t)=>(t=Ma(e,t),he.sortBasedOnPerm(e,t)),gh=(e,t,n)=>{let o=[];o.push(`void ${e}(out int a[${n}], int src[${n}]) {`);for(let u=0;u<n;++u)o.push(`	a[${t[u]}]=src[${u}];`);return o.push("	}"),o.join(`
`)},bh=e=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("input should be float tensor")}}),W_,H_,yh,iO=C(()=>{"use strict";fl(),W_=(e,t,n)=>{yh(t);let o=n.blocksize,u=o*o,l=n.mode==="DCR"?[0,3,4,1,5,2]:[0,1,4,2,5,3],d=n.mode==="DCR"?[t[0].dims[0],o,o,t[0].dims[1]/u,t[0].dims[2],t[0].dims[3]]:[t[0].dims[0],t[0].dims[1]/u,o,o,t[0].dims[2],t[0].dims[3]],p=e.reshapeUnpacked(t[0],d),a={perm:l,cacheKey:`${l}`},[r]=bi(e,[p],a),i=[t[0].dims[0],t[0].dims[1]/u,t[0].dims[2]*o,t[0].dims[3]*o];return[e.reshapeUnpacked(r,i)]},H_=e=>{let t=e.attributes.getInt("blocksize");if(t<1)throw new Error(`blocksize must be >= 1, but got : ${t} for DepthToSpace`);let n=e.attributes.getString("mode","DCR");if(n!=="DCR"&&n!=="CRD")throw new Error(`unrecognized mode: ${n} for DepthToSpace`);return{mode:n,blocksize:t}},yh=e=>{if(e.length!==1)throw new Error(`DepthToSpace expect 1 inputs, but got ${e.length}`);if(e[0].type==="string"||e[0].dims.length!==4)throw new TypeError("DepthToSpace input should be a 4-D numeric tensor")}}),K_,X_,_h,oO=C(()=>{"use strict";ke(),K_=(e,t,n)=>{_h(t,n);let o=he.flattenShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],o)]},X_=e=>e.attributes.getInt("axis",1),_h=(e,t)=>{if(!e||e.length!==1)throw new Error("Flatten requires 1 input.");let n=e[0].dims.length;if(n===0)throw new Error("scalar tensor is not supported.");if(t<-n||t>n)throw new Error("Invalid axis");if(e[0].type==="string")throw new Error("string tensor is not supported.")}}),xi,Po=C(()=>{"use strict";xi=["float32","float64","int32","int16","int8","uint16","uint32","uint8"]}),Z_,Y_,wh,vh,xh,$h,aO=C(()=>{"use strict";Qe(),Po(),ke(),Se(),Z_=(e,t,n)=>($h(t,n.axis),[e.run(xh(e,t,n),t)]),Y_=e=>Fe({axis:e.attributes.getInt("axis",0)}),wh={name:"Gather",inputNames:["A","B"],inputTypes:[0,0]},vh=(e,t,n,o)=>{let u=n[0].dims.slice(),l=n[1].dims.slice(),d=new Array(u.length+l.length-1);o=he.normalizeAxis(o,u.length);let p=[];for(let c=0;c<d.length;c++)c<o?(d[c]=u[c],p.push(`inputIdx[${c}] = outputIdx[${c}];`)):c<o+l.length?(d[c]=l[c-o],p.push(`indexDataIdx[${c-o}] = outputIdx[${c}];`)):(d[c]=u[c-l.length+1],p.push(`inputIdx[${c-l.length+1}] = outputIdx[${c}];`));let a=d.length||1,r=u.length,i=l.length||1,s=`
      float process(int outputIdx[${a}]) {
        int inputIdx[${r}];
        int indexDataIdx[${i}];
        indexDataIdx[0] = 0;
        ${p.join(`
        `)}
        int idx = int(_B(indexDataIdx));
        inputIdx[${o}] = idx < 0 ? idx + ${u[o]} : idx;
        return _A(inputIdx);
      }`;return{...t,output:{dims:d,type:n[0].type,textureType:0},shaderSource:s}},xh=(e,t,n)=>{let o={...wh,cacheHint:n.cacheKey};return{...o,get:()=>vh(e,o,t,n.axis)}},$h=(e,t)=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.");let n=e[0].dims.length;if(n<1)throw new Error("Invalid input shape.");if(t<-n||t>n-1)throw new Error("Invalid axis.");if(xi.indexOf(e[0].type)===-1)throw new Error("Invaid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invaid input type.")}}),Du,Fa,J_,Q_,Th,Ih,Sh,sO=C(()=>{"use strict";Qe(),ke(),Se(),Du=(e,t,n)=>(Sh(t,n),[e.run(Th(t,n),t)]),Fa=(e,t)=>{let n=e.attributes.getInt("transA",0)!==0,o=e.attributes.getInt("transB",0)!==0,u=e.attributes.getFloat("alpha",1),l=e.attributes.getFloat("beta",1);return Fe({transA:n,transB:o,alpha:u,beta:l,isOptionalC:t})},J_=e=>Fa(e,!1),Q_=e=>Fa(e,!0),Th=(e,t)=>{let n={name:"Gemm",inputNames:e.length===3?["A","B","C"]:["A","B"],inputTypes:e.length===3?[0,0,0]:[0,0],key:t.cacheKey};return{...n,get:()=>Ih(n,e,t)}},Ih=(e,t,n)=>{let o=t[0].dims.slice(),u=t[1].dims.slice(),[l,d]=I0.getShapeOfGemmResult(o,n.transA,u,n.transB,t.length===3?t[2].dims:void 0),p=[l,d];if(!p)throw new Error("Can't use gemm on the given tensors");let a=o[o.length-1],r="";n.transA&&(a=o[0]),n.transA&&n.transB?r="value += _A_T(a) * _B_T(b);":n.transA&&!n.transB?r="value += _A_T(a) * _B(b);":!n.transA&&n.transB?r="value += _A(a) * _B_T(b);":!n.transA&&!n.transB&&(r="value += _A(a) * _B(b);");let i=p.length,s=t.length===3?`int c[${t[2].dims.length}];`:"",c=t.length===3?"bcastIndices_C(indices, c);":"",h=t.length===3?"value += beta * _C(c);":"",m=`
      float process(int indices[${i}]) {
          int a[${i}];
          int b[${i}];
          ${s}

          copyVec(indices, a);
          copyVec(indices, b);
          ${c}

          float value = 0.0;
          for (int k=0; k<${a}; ++k) {
              a[${i-1}] = k;
              b[${i-2}] = k;
              ${r}
          }

          value = value * alpha;
          ${h}
          return value;
      }`;return{...e,output:{dims:p,type:t[0].type,textureType:0},variables:[{name:"alpha",type:"float",data:n.alpha},{name:"beta",type:"float",data:n.beta}],shaderSource:m}},Sh=(e,t)=>{if(!e)throw new Error("Input is missing");if(t.isOptionalC&&(e.length<2||e.length>3))throw new Error("Invaid input shape.");if(!t.isOptionalC&&e.length!==3)throw new Error("Gemm requires 3 inputs");if(e.length===3&&e[2].dims.length!==1&&e[2].dims.length!==2)throw new Error("Invalid input shape of C");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64"||e.length===3&&e[2].type!=="float32"&&e[2].type!=="float64")throw new Error("Invalid input type.");if(e[0].type!==e[1].type||e.length===3&&e[0].type!==e[2].type)throw new Error("Input types are mismatched")}}),ew,tw,Oh,Eh,Ah,Ph,kh,uO=C(()=>{"use strict";Qe(),Se(),ew=(e,t,n)=>(kh(t),[e.run(Ah(e,t,n),t)]),tw=e=>{let t=e.attributes.getFloat("scale"),n=e.attributes.getFloats("bias");return Fe({scale:t,bias:n})},Oh={name:"ImageScaler",inputNames:["X"],inputTypes:[0]},Eh=(e,t,n,o)=>{let u=n[0].dims.slice(),l=u.length,d=`
      ${Ph(o.bias.length)}
      float process(int indices[${l}]) {
        return _X(indices) * scale + getBias(bias, indices[1]);
      }`;return{...t,output:{dims:u,type:n[0].type,textureType:0},variables:[{name:"bias",type:"float",arrayLength:o.bias.length,data:o.bias},{name:"scale",type:"float",data:o.scale}],shaderSource:d}},Ah=(e,t,n)=>{let o={...Oh,cacheHint:n.cacheKey};return{...o,get:()=>Eh(e,o,t,n)}},Ph=e=>{let t=[`float getBias(float bias[${e}], int channel) {`];for(let n=0;n<e;++n)n===0?t.push(`	if (channel == ${n}) { return bias[${n}]; }`):n===e-1?t.push(`	else { return bias[${n}]; }`):t.push(`	else if (channel == ${n}) { return bias[${n}]; }`);return t.push("	}"),t.join(`
`)},kh=e=>{if(!e||e.length!==1)throw new Error("ImageScaler requires 1 input.");if(e[0].dims.length!==4)throw new Error("Invalid input shape.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")}}),rw,nw,ja,Dh,Ch,Nh,zh,Rh,Bh,lO=C(()=>{"use strict";qe(),Se(),rw=(e,t,n)=>{Bh(t);let o=e.run(Ch(t[0]),t);return[e.run(Rh(e,t[0],n,o.dims),[t[0],o,t[1],t[2]])]},nw=e=>e.attributes.getFloat("epsilon",1e-5),ja={name:"InstanceNormalization_MeanAndVariance",inputNames:["X"],inputTypes:[0]},Dh=(e,t)=>{let n=t.dims.slice(),o=n[1],u=n[2]*n[3],l=[n[0],o],d=`
      vec4 process(int[2] indices) {
        vec4 v = vec4(0.0);
        int a[4];
        a[0] = indices[0];
        a[1] = indices[1];
        float temp = 0.0;
        for(int a2=0; a2<${n[2]}; a2++) {
          a[2] = a2;
          for(int a3=0; a3<${n[3]}; a3++) {
            a[3] = a3;
            float x = _X(a);
            temp += x;
          }
        }
        float mean = temp / float(${u});
        temp = 0.0;
        for(int a2=0; a2<${n[2]}; a2++) {
          a[2] = a2;
          for(int a3=0; a3<${n[3]}; a3++) {
            a[3] = a3;
            float x = _X(a);
            temp += (x - mean) * (x - mean);
          }
        }
        v.r = mean;
        v.g = temp / float(${u});

        return v;
      }`;return{...e,output:{dims:l,type:t.type,textureType:4},shaderSource:d}},Ch=e=>({...ja,get:()=>Dh(ja,e)}),Nh={name:"InstanceNormalization_ComputeOutput",inputNames:["X","MeanAndVariance","Scale","B"],inputTypes:[0,4,0,0]},zh=(e,t,n,o,u)=>{let l=Te(e.session.backend.glContext.version),[d,p]=e.calculateTextureWidthAndHeight(u,4),[a,r]=[d/4,p],i=`
      vec4 get_MeanAndVariance(int[2] mv) {
        int offset = indicesToOffset_MeanAndVariance(mv);
        vec2 coords = offsetToCoords(offset, ${a}, ${r});
        return ${l.texture2D}(MeanAndVariance, coords);
      }

      float process(int[4] indices) {
        int mv[2];
        mv[0] = indices[0];
        mv[1] = indices[1];
        vec4 mean_and_variance = get_MeanAndVariance(mv);
        float mean = mean_and_variance.r;
        float variance = mean_and_variance.g;

        int sb[1];
        sb[0] = indices[1];
        float scale = _Scale(sb);
        float b = _B(sb);

        return scale * (_X(indices) - mean) / sqrt(variance + epsilon) + b;
      }`;return{...t,output:{dims:n.dims,type:n.type,textureType:0},variables:[{name:"epsilon",type:"float",data:o}],shaderSource:i}},Rh=(e,t,n,o)=>{let u={...Nh,cacheHint:`${n}`};return{...u,get:()=>zh(e,u,t,n,o)}},Bh=e=>{if(!e||e.length!==3)throw new Error("InstanceNormalization requires 3 inputs.");let t=e[0],n=e[1],o=e[2];if(t.dims.length<3||n.dims.length!==1||o.dims.length!==1)throw new Error("Invalid input shape.");if(n.dims[0]!==t.dims[1]||o.dims[0]!==t.dims[1])throw new Error("Input shapes are mismatched.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||o.type!=="float32"&&o.type!=="float64")throw new Error("Invalid input type.");if(e[0].dims.length!==4)throw new Error("Only support 4-D input shape.")}});function dO(e,t){let n=e[0].dims[1],o=e[0].dims.length,u=-Math.floor((t.size-1)/2),l=Math.ceil((t.size-1)/2),d=`float(${t.alpha}) / float(${t.size})`,p=`float(${t.bias})`,a=`float(${t.beta})`,r=`
    float process(int indices[${o}]) {
        int c = indices[1];
        float x = _X(indices);
        float square_sum = 0.0;

        for (int i = ${u}; i <= ${l}; i++) {
          int idx = c + i;
          if (c >= 0 && c < ${n}) {
            indices[1] = idx;
            float j = _X(indices);
            square_sum += j * j;
          }
        }
        return x / pow(${p} + ${d} * square_sum, ${a});
    }`;return{...ml,cacheHint:t.cacheKey,output:{dims:e[0].dims,type:e[0].type,textureType:0},shaderSource:r}}function pO(e,t){return{...ml,cacheHint:t.cacheKey,get:()=>dO(e,t)}}var iw,ow,ml,Mh,cO=C(()=>{"use strict";Qe(),Se(),iw=(e,t,n)=>(Mh(t),[e.run(pO(t,n),t)]),ow=e=>{let t=e.attributes.getFloat("alpha",1e-4),n=e.attributes.getFloat("beta",.75),o=e.attributes.getFloat("bias",1),u=e.attributes.getInt("size");return Fe({alpha:t,beta:n,bias:o,size:u})},ml={name:"LRN",inputNames:["X"],inputTypes:[0]},Mh=e=>{if(!e||e.length!==1)throw new Error("LRN requires 1 input.");if(e[0].dims.length!==4)throw new Error('currently only support LRN for input with "NCHW" format');if(e[0].type!=="float32")throw new Error("input should be float type")}}),Fh,Cu,aw,sw,uw,jh,Lh,Uh,Vh,qh,Gh,Wh,Hh,hO=C(()=>{"use strict";Qe(),ke(),qe(),Se(),Fh={name:"Pad",inputNames:["A"],inputTypes:[0]},Cu=(e,t,n)=>(Uh(t),[e.run({...Fh,cacheHint:n.cacheKey,get:()=>Lh(e,t[0],n)},t)]),aw=e=>{let t=e.attributes.getString("mode","constant"),n=e.attributes.getFloat("value",0),o=e.attributes.getInts("pads");return Fe({mode:t,value:n,pads:o})},sw=(e,t,n)=>{Vh(t);let o=jh(e,t,n);return Cu(e,[t[0]],o)},uw=e=>e.attributes.getString("mode","constant"),jh=(e,t,n)=>{if(!e.session.isInitializer(t[1].dataId)||t.length>=3&&!e.session.isInitializer(t[2].dataId))throw new Error("dynamic pad attributes are not allowed");let o=Array.from(t[1].integerData),u=t.length>=3?t[2].floatData[0]:0;return Fe({mode:n,pads:o,value:u})},Lh=(e,t,n)=>{let o=he.padShape(t.dims.slice(),n.pads),u=o.length,l=`
      ${qh(e,t,n)}
      float process(int[${u}] indices) {
          return padA(indices);
      }`;return{name:"Pad",inputNames:["A"],inputTypes:[0],output:{dims:o,type:t.type,textureType:0},shaderSource:l}},Uh=e=>{if(!e||e.length!==1)throw new Error("Pad requires 1 input");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},Vh=e=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Pad requires 2 or 3 inputs");if(e[1].type!=="int32")throw new Error("Invalid input type.");if(e.length>=3&&e[2].type==="string")throw new Error("Invalid input type.")},qh=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),[u,l]=e.calculateTextureWidthAndHeight(t.dims,0),d=he.computeStrides(t.dims);switch(n.mode){case"constant":return Gh(o,t.dims,d,u,l,n.pads,n.value);case"reflect":return Wh(o,t.dims,d,u,l,n.pads);case"edge":return Hh(o,t.dims,d,u,l,n.pads);default:throw new Error("Invalid mode")}},Gh=(e,t,n,o,u,l,d)=>{let p=t.length,a="";for(let r=p-1;r>=0;--r)a+=`
        k = m[${r}] - ${l[r]};
        if (k < 0)  return constant;
        if (k >= ${t[r]}) return constant;
        offset += k * ${n[r]};
        `;return`
      float padA(int m[${p}]) {
        const float constant = float(${d});
        int offset = 0;
        int k = 0;
        ${a}
        vec2 coords = offsetToCoords(offset, ${o}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},Wh=(e,t,n,o,u,l)=>{let d=t.length,p="";for(let a=d-1;a>=0;--a)p+=`
        k = m[${a}] - ${l[a]};
        if (k < 0) { k = -k; }
        {
          const int _2n_1 = ${2*(t[a]-1)};
          k = int( mod( float(k), float(_2n_1) ) ) ;
          if(k >= ${t[a]}) { k = _2n_1 - k; }
        }
        offset += k * ${n[a]};
        `;return`
      float padA(int m[${d}]) {
        int offset = 0;
        int k = 0;
        ${p}
        vec2 coords = offsetToCoords(offset, ${o}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},Hh=(e,t,n,o,u,l)=>{let d=t.length,p="";for(let a=d-1;a>=0;--a)p+=`
        k = m[${a}] - ${l[a]};
        if (k < 0)  k = 0;
        if (k >= ${t[a]}) k = ${t[a]-1};
        offset += k * ${n[a]};
      `;return`
      float padA(int m[${d}]) {
        int offset = 0;
        int k = 0;
        ${p}
        vec2 coords = offsetToCoords(offset, ${o}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `}}),lw,dw,La,pw,cw,hw,fw,Ua,Va,Kh,qa,mw,qn,Ga,Gn,Xh,fO=C(()=>{"use strict";Qe(),ke(),Se(),lw=(e,t,n)=>{qn(t);let o={name:"AveragePool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...o,get:()=>La(t,o,!1,n)},t)]},dw=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),o=e.attributes.getInt("count_include_pad",0)!==0,u=e.attributes.getInts("kernel_shape"),l=e.attributes.getInts("strides",[]),d=e.attributes.getInts("pads",[]);if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");return Fe({autoPad:t,ceilMode:n,countIncludePad:o,kernelShape:u,strides:l,pads:d})},La=(e,t,n,o)=>{let[u,l]=Va(e,o,n),d=he.size(u.kernelShape),p="value += _X(x);",a="";u.countIncludePad?a+=`value /= float(${d});`:a+=`value /= float(${d} - pad);`;let r=`
        ${Ga(e[0].dims,u,p,a,"0.0")}
      `;return{...t,output:{dims:l,type:e[0].type,textureType:0},shaderSource:r}},pw=(e,t,n)=>{qn(t);let o={name:"GlobalAveragePool",inputNames:["X"],inputTypes:[0],cacheHint:`${n.countIncludePad}`};return[e.run({...o,get:()=>La(t,o,!0,n)},t)]},cw=e=>{let t=e.attributes.getInt("count_include_pad",0)!==0;return Fe({autoPad:"",ceilMode:0,countIncludePad:t,kernelShape:[],strides:[],pads:[]})},hw=(e,t,n)=>{qn(t);let o={name:"MaxPool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...o,get:()=>Ua(t,o,!1,n)},t)]},fw=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),o=e.attributes.getInts("kernel_shape"),u=e.attributes.getInts("strides",[]),l=e.attributes.getInts("pads",[]),d=e.attributes.getInt("storage_order",0),p=e.attributes.getInts("dilations",[]);if(d!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");return Fe({autoPad:t,ceilMode:n,countIncludePad:!1,kernelShape:o,strides:u,pads:l,storageOrder:d,dilations:p})},Ua=(e,t,n,o)=>{let[u,l]=Va(e,o,n),d=`
      ${Ga(e[0].dims,u,`
      value = max(_X(x), value);
    `,"","-1e5")}
    `;return{...t,output:{dims:l,type:e[0].type,textureType:0},shaderSource:d}},Va=(e,t,n)=>{let o=e[0].dims.slice(),u=Object.hasOwnProperty.call(t,"dilations"),l=t.kernelShape.slice(),d=t.strides.slice(),p=u?t.dilations.slice():[],a=t.pads.slice();fo.adjustPoolAttributes(n,o,l,d,p,a);let r=fo.computePoolOutputShape(n,o,d,p,l,a,t.autoPad),i=Object.assign({},t);return u?Object.assign(i,{kernelShape:l,strides:d,pads:a,dilations:p,cacheKey:t.cacheKey}):Object.assign(i,{kernelShape:l,strides:d,pads:a,cacheKey:t.cacheKey}),[i,r]},Kh={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[],cacheKey:""},qa={name:"GlobalMaxPool",inputNames:["X"],inputTypes:[0]},mw=(e,t)=>(qn(t),[e.run({...qa,get:()=>Ua(t,qa,!0,Kh)},t)]),qn=e=>{if(!e||e.length!==1)throw new Error("Pool ops requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},Ga=(e,t,n,o,u)=>{let l=e.length;if(t.kernelShape.length<=2){let d=t.kernelShape[t.kernelShape.length-1],p=t.strides[t.strides.length-1],a=t.pads[t.pads.length/2-1],r=t.pads[t.pads.length-1],i=e[l-1],s="",c="",h="";if(a+r!==0?s=`
          for (int i = 0; i < ${d}; i++) {
            x[${l} - 1] = indices[${l} - 1] * ${p} - ${a} + i;
            if (x[${l} - 1] < 0 || x[${l} - 1] >= ${i}) {
              pad++;
              continue;
            }
            ${n}
          }`:s=`
          for (int i = 0; i < ${d}; i++) {
            x[${l} - 1] = indices[${l} - 1] * ${p} - ${a} + i;
            ${n}
          }`,t.kernelShape.length===2){let m=t.kernelShape[t.kernelShape.length-2],b=t.strides[t.strides.length-2],x=t.pads[t.pads.length/2-2],$=t.pads[t.pads.length-2],_=e[l-2];x+$!==0?c=`
            for (int j = 0; j < ${m}; j++) {
              x[${l} - 2] = indices[${l} - 2] * ${b} - ${x} + j;
              if (x[${l} - 2] < 0 || x[${l} - 2] >= ${_}) {
                pad+= ${d};
                continue;
              }
          `:c=`
            for (int j = 0; j < ${m}; j++) {
              x[${l} - 2] = indices[${l} - 2] * ${b} - ${x} + j;
            `,h=`
          }
        `}return`
        float process(int indices[${l}]) {
          int x[${l}];
          copyVec(indices, x);

          float value = ${u};
          int pad = 0;
          ${c}
          ${s}
          ${h}
          ${o}
          return value;
        }
      `}else{let d=he.size(t.kernelShape),p=he.computeStrides(t.kernelShape),a=p.length,r=t.pads.length,i=Xh(a),s=Gn(e,"inputDims"),c=Gn(t.pads,"pads"),h=Gn(p,"kernelStrides"),m=Gn(t.strides,"strides"),b=t.pads.reduce(($,_)=>$+_),x="";return b?x=`
            if (x[j] >= inputDims[j] || x[j] < 0) {
              pad++;
              isPad = true;
              break;
            }
          }
          if (!isPad) {
            ${n}
          }`:x=`
          }
          ${n}
        `,`
        ${i}
        float process(int indices[${l}]) {
          int x[${l}];
          copyVec(indices, x);
          int offset[${a}];
          int pads[${r}];
          int inputDims[${l}];
          int kernelStrides[${a}];
          int strides[${a}];
          ${c}
          ${s}
          ${m}
          ${h}

          float value = ${u};
          int pad = 0;
          bool isPad = false;
          for (int i = 0; i < ${d}; i++) {
            offsetToIndices(i, kernelStrides, offset);
            isPad = false;
            for (int j = ${l} - ${a}; j < ${l}; j++) {
              x[j] = indices[j] * strides[j - ${l} + ${a}]
                + offset[j - ${l} + ${a}] - pads[j - 2];
              ${x}
          }
          ${o}

          return value;
        }
      `}},Gn=(e,t)=>{let n="";for(let o=0;o<e.length;o++)n+=`
      ${t}[${o}] = ${e[o]};
    `;return n},Xh=e=>`
  void offsetToIndices(int offset, int[${e}] strides, out int[${e}] indices) {
    if (${e} == 0) {
      return;
    }
    for (int i = 0; i < ${e} - 1; ++i) {
      indices[i] = offset / strides[i];
      offset -= indices[i] * strides[i];
    }
    indices[${e} - 1] = offset;
  }`}),nr,cr,Zh,Yh,gw,bw,yw,_w,ww,vw,xw,mO=C(()=>{"use strict";Qe(),Po(),ke(),Se(),nr=(e,t,n,o,u)=>{Yh(t);let l={name:o,inputNames:["A"],inputTypes:[0]};return[e.run({...l,cacheHint:n.cacheKey,get:()=>Zh(e,t,n,o,u,l)},t)]},cr=e=>{let t=e.attributes.getInts("axes",[]),n=e.attributes.getInt("keepdims",1)===1;return Fe({axes:t,keepDims:n})},Zh=(e,t,n,o,u,l)=>{let d=[],p=t[0].dims.length||1,a=[],r=he.normalizeAxes(n.axes,t[0].dims.length),i=u(t,r),s=i[1];for(let h=0;h<t[0].dims.length;h++)r.indexOf(h)>=0||r.length===0?(n.keepDims&&d.push(1),s=`
          for(int j${h} = 0; j${h} < ${t[0].dims[h]}; j${h}++) {
            inputIdx[${h}] = j${h};
            ${s}
          }`):(a.push(`inputIdx[${h}] = outputIdx[${d.length}];`),d.push(t[0].dims[h]));let c=`
      float process(int outputIdx[${d.length||1}]) {
        float value;                 // final result
        int inputIdx[${p}];      // addressing input data
        ${a.join(`
`)}
        ${i[0]}       // init ops for reduce max/min
        ${s}
        ${i[2]}       // final computation for reduce mean
        return value;
      }`;return{...l,output:{dims:d,type:t[0].type,textureType:0},shaderSource:c}},Yh=e=>{if(!e||e.length!==1)throw new Error("Reduce op requires 1 input.");if(xi.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},gw=(e,t,n)=>nr(e,t,n,"ReduceSum",()=>["value = 0.0;","value += _A(inputIdx);",""]),bw=(e,t,n)=>nr(e,t,n,"ReduceMean",(o,u)=>{let l=1;for(let d=0;d<o[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&(l*=o[0].dims[d]);return["value = 0.0;","value += _A(inputIdx);",`value /= ${l}.;`]}),yw=(e,t,n)=>nr(e,t,n,"ReduceMax",(o,u)=>{let l=[];for(let d=0;d<o[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`inputIdx[${d}] = 0;`);return[`${l.join(`
`)}
value = _A(inputIdx);`,"value = max(value, _A(inputIdx));",""]}),_w=(e,t,n)=>nr(e,t,n,"ReduceMin",(o,u)=>{let l=[];for(let d=0;d<o[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`inputIdx[${d}] = 0;`);return[`${l.join(`
`)}
value = _A(inputIdx);`,"value = min(value, _A(inputIdx));",""]}),ww=(e,t,n)=>nr(e,t,n,"ReduceProd",()=>["value = 1.0;","value *= _A(inputIdx);",""]),vw=(e,t,n)=>nr(e,t,n,"ReduceLogSum",()=>["value = 0.0;","value += _A(inputIdx);","value = log(value);"]),xw=(e,t,n)=>nr(e,t,n,"ReduceLogSumSquare",()=>["float t; value = 0.0;","t = _A(inputIdx); value += t * t;",""])}),$w,gO=C(()=>{"use strict";ke(),$w=(e,t)=>{let n=he.calculateReshapedDims(t[0].dims,t[1].integerData);return e.session.pack?[e.reshapePacked(t[0],n)]:[e.reshapeUnpacked(t[0],n)]}}),Wa,Nu,Tw,Iw,hi,Jh,zu,go,Sw=C(()=>{"use strict";Qe(),qe(),Se(),Wa={name:"Upsample",inputNames:["X"],inputTypes:[0]},Nu=(e,t,n)=>(zu(t,n),[e.run({...Wa,cacheHint:n.cacheKey,get:()=>Jh(e,t,n)},t)]),Tw=e=>hi(e,7),Iw=e=>hi(e,9),hi=(e,t)=>{let n=t>=10,o=e.attributes.getString("mode","nearest");if(o!=="nearest"&&o!=="linear"&&(t<11||o!=="cubic"))throw new Error(`unrecognized mode: ${o}`);let u=[];t<9&&(u=e.attributes.getFloats("scales"),go(u,o,n));let l=e.attributes.getFloat("extrapolation_value",0),d=t>10?e.attributes.getString("coordinate_transformation_mode","half_pixel"):"asymmetric";if(["asymmetric","pytorch_half_pixel","tf_half_pixel_for_nn","align_corners","tf_crop_and_resize","half_pixel"].indexOf(d)===-1)throw new Error(`coordinate_transform_mode '${d}' is not supported`);let p=d==="tf_crop_and_resize",a=p,r=o==="nearest"&&t>=11?e.attributes.getString("nearest_mode","round_prefer_floor"):"";if(["round_prefer_floor","round_prefer_ceil","floor","ceil",""].indexOf(r)===-1)throw new Error(`nearest_mode '${r}' is not supported`);let i=e.attributes.getFloat("cubic_coeff_a",-.75),s=e.attributes.getInt("exclude_outside",0)!==0;if(s&&o!=="cubic")throw new Error("exclude_outside can be set to 1 only when mode is CUBIC.");let c=t<11?!0:o==="nearest"&&d==="asymmetric"&&r==="floor",h=0,m=0,b=0;return t>10?e.inputs.length>2?(h=1,m=2,b=3):(m=1,b=2):t===9&&(m=1),Fe({opset:t,isResize:n,mode:o,scales:u,extrapolationValue:l,coordinateTransformMode:d,useExtrapolation:a,needRoiInput:p,nearestMode:r,cubicCoefficientA:i,excludeOutside:s,useNearest2xOptimization:c,roiInputIdx:h,scalesInputIdx:m,sizesInputIdx:b})},Jh=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),[u,l]=e.calculateTextureWidthAndHeight(t[0].dims,0),d=t[0].dims.map((b,x)=>Math.floor(b*n.scales[x])),[p,a]=e.calculateTextureWidthAndHeight(d,0),r=d.length,i=new Array(r),s=new Array(r),c=`
      int output_pitches[${r}];
      int input_pitches[${r}];
      `;for(let b=r-1;b>=0;b--)i[b]=b===r-1?1:i[b+1]*d[b+1],s[b]=b===r-1?1:s[b+1]*t[0].dims[b+1],c+=`
        output_pitches[${b}] = ${i[b]};
        input_pitches[${b}] = ${s[b]};
        `;let h=`
      float getInputFloat(int index) {
        vec2 coords = offsetToCoords(index, ${u}, ${l});
        float value = getColorAsFloat(${o.texture2D}(X, coords));
        return value;
      }
      `,m=n.mode==="nearest"?`
    ${h}
    float process(int indices[${r}]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${p}, ${a});

      ${c}

      int d, m;
      for (int dim = 0; dim < ${r}; ++dim) {
        d = output_index / output_pitches[dim];
        m = output_index - d * output_pitches[dim];
        output_index = m;

        if (scales[dim] != 1 && d > 0) {
          int d2 = d / scales[dim];
          m = d - d2 * scales[dim];
          d = d2;
        }
        input_index += input_pitches[dim] * d;
      }

      return getInputFloat(input_index);
    }`:r===4?`
    ${h}
    float process(int indices[4]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${p}, ${a});

      ${c}

      int m;
      int index_of_dim0, index_of_dim1, index_of_dim2, index_of_dim3;
      index_of_dim0 = output_index / output_pitches[0];
      m = output_index - index_of_dim0 * output_pitches[0];
      index_of_dim1 = m / output_pitches[1];
      m = m - index_of_dim1 * output_pitches[1];
      index_of_dim2 = m / output_pitches[2];
      m = m - index_of_dim2 * output_pitches[2];
      index_of_dim3 = m;

      int index_of_input_dim2, index_of_input_dim3, x_offset, y_offset;
      index_of_input_dim2 = index_of_dim2 / scales[2];
      y_offset = index_of_dim2 - index_of_input_dim2 * scales[2];
      index_of_input_dim3 = index_of_dim3 / scales[3];
      x_offset = index_of_dim3 - index_of_input_dim3 * scales[3];

      input_index = index_of_dim0 * input_pitches[0] +
            index_of_dim1 * input_pitches[1] +
            index_of_input_dim2 * input_pitches[2] +
            index_of_input_dim3;

      float x00 = getInputFloat(input_index);
      float x10, x01, x11;

      bool end_of_dim2 = false;
      if (index_of_input_dim2 == (${t[0].dims[2]} - 1)) {
        // It's the end in dimension 2
        x01 = x00;
        end_of_dim2 = true;
      } else {
        x01 = getInputFloat(input_index + input_pitches[2]);
      }

      if (index_of_input_dim3 == (input_pitches[2] - 1)) {
        // It's the end in dimension 3
        x10 = x00;
        x11 = x01;
      }
      else {
        x10 = getInputFloat(input_index + 1);
        x11 = end_of_dim2 ? x10 : getInputFloat(input_index + input_pitches[2] + 1);
      }

      float y0 = x00 + float(y_offset) * (x01 - x00) / float(scales[2]);
      float y1 = x10 + float(y_offset) * (x11 - x10) / float(scales[2]);
      return y0 + float(x_offset) * (y1 - y0) / float(scales[3]);
    }`:`
    ${h}
    float process(int indices[2]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${p}, ${a});

      ${c}

      int m;
      int index_of_dim0, index_of_dim1;
      index_of_dim0 = output_index / output_pitches[0];
      m = output_index - index_of_dim0 * output_pitches[0];
      index_of_dim1 = m;

      int index_of_input_dim0, index_of_input_dim1, x_offset, y_offset;
      index_of_input_dim0 = index_of_dim0 / scales[0];
      y_offset = index_of_dim0 - index_of_input_dim0 * scales[0];
      index_of_input_dim1 = index_of_dim1 / scales[1];
      x_offset = index_of_dim1 - index_of_input_dim1 * scales[1];

      input_index = index_of_input_dim0 * input_pitches[0] + index_of_input_dim1;

      float x00 = getInputFloat(input_index);
      float x10, x01, x11;

      bool end_of_dim0 = false;
      if (index_of_input_dim0 == (${t[0].dims[0]} - 1)) {
        // It's the end in dimension 0
        x01 = x00;
        end_of_dim0 = true;
      } else {
        x01 = getInputFloat(input_index + input_pitches[0]);
      }

      if (index_of_input_dim1 == (input_pitches[0] - 1)) {
        // It's the end in dimension 1
        x10 = x00;
        x11 = x01;
      }
      else {
        x10 = getInputFloat(input_index + 1);
        x11 = end_of_dim0 ? x10 : getInputFloat(input_index + input_pitches[0] + 1);
      }

      float y0 = x00 + float(y_offset) * (x01 - x00) / float(scales[0]);
      float y1 = x10 + float(y_offset) * (x11 - x10) / float(scales[0]);
      return y0 + float(x_offset) * (y1 - y0) / float(scales[1]);
    }`;return{...Wa,output:{dims:d,type:t[0].type,textureType:0},shaderSource:m,variables:[{name:"scales",type:"int",arrayLength:n.scales.length,data:n.scales.map(b=>Math.ceil(b))}]}},zu=(e,t)=>{if(!e||t.opset<9&&e.length!==1||t.opset>=9&&t.opset<11&&e.length!==2||t.opset>=11&&e.length<2)throw new Error("invalid inputs.");if(t.scales.length>0&&e[0].dims.length!==t.scales.length)throw new Error("Invalid input shape.");if(e[0].type==="string")throw new Error("Invalid input tensor types.")},go=(e,t,n)=>{if(n){for(let o of e)if(o<=0)throw new Error("Scale value should be greater than 0.")}else for(let o of e)if(o<1)throw new Error("Scale value should be greater than or equal to 1.");if((t==="linear"||t==="cubic")&&e.length!==2&&(e.length!==4||e[0]!==1||e[1]!==1))throw new Error(`'Linear' mode and 'Cubic' mode only support 2-D inputs ('Bilinear', 'Bicubic')         or 4-D inputs with the corresponding outermost 2 scale values being 1         in the ${n?"Resize":"Upsample"} opeartor.`)}}),Wi,Ru,Ow,Ew,Qh,ef,tf,rf,bO=C(()=>{"use strict";qe(),Se(),Kt(),Sn(),Sw(),Wi={name:"Resize",inputNames:["A"],inputTypes:[2]},Ru=(e,t,n)=>(zu(t,n),[e.run({...Wi,cacheHint:n.cacheKey,get:()=>Qh(e,t,n)},t)]),Ow=e=>hi(e,10),Ew=e=>hi(e,11),Qh=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),[u,l]=ef(t,n);if(u.every(_=>_===1)&&n.coordinateTransformMode!=="tf_crop_and_resize")return{...Wi,output:{dims:l,type:t[0].type,textureType:2},hasMain:!0,shaderSource:`void main() {
                    vec4 v = ${o.texture2D}(X, TexCoords);
                    ${o.output} = v;
                }`};let d=l.length;if(d<2)throw new Error(`output dimension should be at least 2, but got ${d}`);let p=l[d-2],a=l[d-1],r=t[0].dims;if(d!==r.length)throw new Error(`output dimension should match input ${r.length}, but got ${d}`);let i=r[d-2],s=r[d-1],c=u[d-2],h=u[d-1],m="";if(n.mode!=="linear")throw new Error(`resize (packed) does not support mode: '${n.mode}'`);switch(n.coordinateTransformMode){case"asymmetric":m=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        return vec4(coords) / scaleWHWH;
                    }
                `;break;case"half_pixel":m=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        return (vec4(coords) + 0.5) / scaleWHWH - 0.5;
                    }
                `;break;case"pytorch_half_pixel":m=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 fcoords = vec4(coords);
                        return vec4(
                            ${a}.0 > 1.0 ? (fcoords.x + 0.5) / scaleWHWH.x - 0.5 : 0.0,
                            ${p}.0 > 1.0 ? (fcoords.y + 0.5) / scaleWHWH.y - 0.5 : 0.0,
                            ${a}.0 > 1.0 ? (fcoords.z + 0.5) / scaleWHWH.z - 0.5 : 0.0,
                            ${p}.0 > 1.0 ? (fcoords.w + 0.5) / scaleWHWH.w - 0.5 : 0.0
                          );
                    }
                `;break;case"align_corners":m=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 resized = vec4(${a}.0 - 1.0, ${p}.0 - 1.0, ${a}.0 - 1.0,
                            ${p}.0 - 1.0);
                        vec4 original = vec4(${s}.0 - 1.0, ${i}.0 - 1.0, ${s}.0 - 1.0,
                            ${i}.0 - 1.0);
                        vec4 new_scale = original / resized;
                        return vec4(coords) * new_scale;
                    }
                `;break;default:throw new Error(`resize (packed) does not support coordinateTransformMode:                                 '${n.coordinateTransformMode}'`)}let b=fr(d),x=wi(),$=`
            const vec2 inputWH = vec2(${i}.0, ${s}.0);
            const vec4 scaleWHWH = vec4(float(${c}), float(${h}), float(${c}), float(${h}));
            ${x}
            ${m}
            float getAValue(int x10, int r, int c, int d) {
                return getChannel(getA(x10, r, c, d), vec2(c, d));
            }
            void main() {
                ${b} rc = getOutputCoords();

                int batch = rc[0];
                int depth = rc[1];

                // retrieve the 4 coordinates that is used in the 4 packed output values.
                ivec4 coords = ivec4(rc.wz, rc.w + 1, rc.z + 1);

                // calculate the source index in fraction
                vec4 sourceFrac = getSourceFracIndex(coords);

                // get the lower and upper bound of the 4 values that will be packed into one texel.
                ivec4 x00 = ivec4(max(sourceFrac.xy, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.xy)));
                ivec4 x01 = ivec4(max(sourceFrac.xw, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.xw)));
                ivec4 x10 = ivec4(max(sourceFrac.zy, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.zy)));
                ivec4 x11 = ivec4(max(sourceFrac.zw, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.zw)));

                bool hasNextRow = rc.w < ${p-1};
                bool hasNextCol = rc.z < ${a-1};

                // pack x00, x01, x10, x11's top-left corner into one vec4 structure
                vec4 topLeft = vec4(
                    getAValue(batch, depth, x00.x, x00.y),
                    hasNextCol ? getAValue(batch, depth, x01.x, x01.y) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.x, x10.y) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.x, x11.y) : 0.0);

                // pack x00, x01, x10, x11's top-right corner into one vec4 structure
                vec4 topRight = vec4(
                    getAValue(batch, depth, x00.x, x00.w),
                    hasNextCol ? getAValue(batch, depth, x01.x, x01.w) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.x, x10.w) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.x, x11.w) : 0.0);

                // pack x00, x01, x10, x11's bottom-left corner into one vec4 structure
                vec4 bottomLeft = vec4(
                    getAValue(batch, depth, x00.z, x00.y),
                    hasNextCol ? getAValue(batch, depth, x01.z, x01.y) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.z, x10.y) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.z, x11.y) : 0.0);

                // pack x00, x01, x10, x11's bottom-right corner into one vec4 structure
                vec4 bottomRight = vec4(
                    getAValue(batch, depth, x00.z, x00.w),
                    hasNextCol ? getAValue(batch, depth, x01.z, x01.w) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.z, x10.w) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.z, x11.w) : 0.0);

                // calculate the interpolation fraction on u and v direction
                vec4 frac = vec4(sourceFrac) - floor(sourceFrac);
                vec4 clampFrac = clamp(frac, vec4(0.0), vec4(1.0));

                vec4 top = mix(topLeft, topRight, clampFrac.ywyw);
                vec4 bottom = mix(bottomLeft, bottomRight, clampFrac.ywyw);
                vec4 newValue = mix(top, bottom, clampFrac.xxzz);

                ${o.output} = vec4(newValue);
            }
        `;return{...Wi,output:{dims:l,type:t[0].type,textureType:2},hasMain:!0,shaderSource:$}},ef=(e,t)=>{let n=e[0].dims,o=t.scales,u;if(o.length===0){let d=e[t.scalesInputIdx];if(d&&d.size!==0){if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");o=tf(d,t.mode,t.isResize)}else{let p=e[t.sizesInputIdx];if(!p||p.size===0)throw new Error("Either scales or sizes MUST be provided as input.");u=Array.from(p.integerData),o=rf(u,n,t.mode,t.isResize)}}else if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");let l=u||n.map((d,p)=>Math.floor(d*o[p]));return[o,l]},tf=(e,t,n)=>{let o=Array.from(e.floatData);return go(o,t,n),o},rf=(e,t,n,o)=>{let u=t.length,l=new Array(u);for(let d=0,p=u;d<p;d++)if(t[d]===0){if(e[d]!==0)throw new Error("Input dim is zero but required output dim is non-zero.");l[d]=1}else l[d]=e[d]/t[d];return go(l,n,o),l}}),Aw,nf,yO=C(()=>{"use strict";In(),Aw=(e,t)=>(nf(t),[new pt([t[0].dims.length],"int32",void 0,void 0,new Int32Array(t[0].dims))]),nf=e=>{if(!e||e.length!==1)throw new Error("Shape requires 1 input.")}}),Hi,Pw,kw,Ha,of,Dw,af,sf,_O=C(()=>{"use strict";Qe(),Po(),ke(),Se(),Hi={name:"Slice",inputNames:["A"],inputTypes:[0]},Pw=(e,t,n)=>(of(t),[e.run({...Hi,cacheHint:n.cacheKey,get:()=>Ha(e,t[0],n)},t)]),kw=e=>{let t=e.attributes.getInts("starts"),n=e.attributes.getInts("ends"),o=e.attributes.getInts("axes",[]);return Fe({starts:t,ends:n,axes:o})},Ha=(e,t,n)=>{let o=n.axes.length===0?t.dims.slice(0).map((i,s)=>s):n.axes,u=he.normalizeAxes(o,t.dims.length),l=n.starts.map((i,s)=>i>t.dims[u[s]]-1?t.dims[u[s]]:he.normalizeAxis(i,t.dims[u[s]])),d=n.ends.map((i,s)=>i>t.dims[u[s]]-1?t.dims[u[s]]:he.normalizeAxis(i,t.dims[u[s]])),p=t.dims.slice(),a=[];for(let i=0;i<u.length;i++)p[u[i]]=d[i]-l[i],l[i]>0&&a.push(`outputIdx[${u[i]}] += ${l[i]};`);let r=`
      float process(int outputIdx[${p.length}]) {
        ${a.join(`
      `)}
        return _A(outputIdx);
      }`;return{...Hi,output:{dims:p,type:t.type,textureType:0},shaderSource:r}},of=e=>{if(!e||e.length!==1)throw new Error("Slice requires 1 input.");if(xi.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},Dw=(e,t)=>{sf(t);let n=af(e,t);return[e.run({...Hi,cacheHint:n.cacheKey,get:()=>Ha(e,t[0],n)},[t[0]])]},af=(e,t)=>{if(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)||t.length>=4&&!e.session.isInitializer(t[3].dataId)||t.length>=5&&!e.session.isInitializer(t[4].dataId))throw new Error("dynamic slice attributes are not allowed");if(t.length>=5&&t[4].integerData.some(d=>d!==1))throw new Error("currently non-1 steps is not supported for Slice");let n=Array.from(t[1].integerData),o=Array.from(t[2].integerData),u=t.length>=4?Array.from(t[3].integerData):[],l=`${u};${n};${o}`;return{starts:n,ends:o,axes:u,cacheKey:l}},sf=e=>{if(!e||e.length<3||e.length>5)throw new Error("Invalid input number.");if(e[1].type!=="int32"||e[1].dims.length!==1)throw new Error("Invalid input type.");if(e[2].type!=="int32"||e[2].dims.length!==1)throw new Error("Invalid input type.");if(e.length>=4&&(e[3].type!=="int32"||e[3].dims.length!==1))throw new Error("Invalid input type.");if(e.length>=5&&(e[4].type!=="int32"||e[4].dims.length!==1))throw new Error("Invalid input type.")}}),Ka,Xa,Za,Cw,Nw,zw,Rw,Ya,uf,lf,df,Ja,wO=C(()=>{"use strict";Qe(),ke(),qe(),Se(),fl(),Ka={name:"SoftmaxComputeMax",inputNames:["A"],inputTypes:[0]},Xa={name:"SoftmaxComputeScale",inputNames:["A","Max"],inputTypes:[0,0]},Za={name:"SoftMax",inputNames:["A","Max","Norm"],inputTypes:[0,0,0]},Cw=(e,t,n)=>{Ja(t);let o=t[0].dims.slice(),u=he.normalizeAxis(n.axis,o.length),l=he.sizeToDimension(o,u),d=he.sizeFromDimension(o,u);return Ya(e,t,n,l,d)},Nw=e=>Fe({axis:e.attributes.getInt("axis",1)}),zw=e=>Fe({axis:e.attributes.getInt("axis",-1)}),Rw=(e,t,n)=>{Ja(t);let o=t[0].dims.slice(),u=he.normalizeAxis(n.axis,o.length),l=o.length,d=u!==l-1,p=[],a=[],r=[],i;d&&(a=Array.from({length:l}).map((m,b)=>b),a[u]=l-1,a[l-1]=u,a.map(m=>p.push(o[m])),i=Fe({perm:a}),r=bi(e,t,i));let s=d?he.sizeToDimension(p,l-1):he.sizeToDimension(o,l-1),c=d?he.sizeFromDimension(p,l-1):he.sizeFromDimension(o,l-1),h=Ya(e,d?r:t,n,s,c);return d?bi(e,h,i):h},Ya=(e,t,n,o,u)=>{let l=uf(e,t[0],o,u,[o]),d=e.run({...Ka,cacheHint:n.cacheKey,get:()=>l},t),p=lf(e,t[0],o,u,l.output.dims,[o]),a=e.run({...Xa,cacheHint:n.cacheKey,get:()=>p},[t[0],d]),r=df(e,t[0],o,u,l.output.dims,p.output.dims);return[e.run({...Za,cacheHint:n.cacheKey,get:()=>r},[t[0],d,a])]},uf=(e,t,n,o,u)=>{let[l,d]=e.calculateTextureWidthAndHeight(t.dims,0),p=u.length;if(n<1||o<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1)throw new Error("Dimensionality of the output should be 1");if(u[0]!==n)throw new Error("Shape of the output should be equal to logical row count");let a=Te(e.session.backend.glContext.version),r=`
      float process(int[${p}] indices) {
        int logical_row_start_offset = indices[0] * ${o};

        float max = getColorAsFloat(${a.texture2D}(A, offsetToCoords(logical_row_start_offset, ${l},
        ${d} )));
        for(int i=1; i<${o}; ++i)
        {
          float current = getColorAsFloat(${a.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${l}, ${d})));
          if(current > max)
          max = current;
        }

        return max;
      }`;return{...Ka,output:{dims:u,type:t.type,textureType:0},shaderSource:r}},lf=(e,t,n,o,u,l)=>{let[d,p]=e.calculateTextureWidthAndHeight(t.dims,0),a=l.length;if(n<1||o<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(l.length!==1)throw new Error("Dimensionality of the output should be 1");if(l[0]!==n)throw new Error("Shape of the output should be equal to logical row count");if(u.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(u[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=Te(e.session.backend.glContext.version),i=`
      float process(int[${a}] indices) {
        int logical_row_start_offset = indices[0] * ${o};

        float norm_factor = 0.0;
        float max = _Max(indices);
        for(int i=0; i<${o}; ++i)
        {
          norm_factor += exp(getColorAsFloat(${r.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${d}, ${p}))) - max);
        }

        return norm_factor;
      }`;return{...Xa,output:{dims:l,type:t.type,textureType:0},shaderSource:i}},df=(e,t,n,o,u,l)=>{let[d,p]=e.calculateTextureWidthAndHeight(t.dims,0),a=t.dims.length;if(n<1||o<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1||l.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(u[0]!==n||l[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=`
      float process(int[${a}] indices) {

      // get offset of current logical tensor index from the 2-D texture coordinates (TexCoords)
      int offset = coordsToOffset(TexCoords, ${d}, ${p});

      //determine the logical row for this index
      int logical_row_index[1];
      logical_row_index[0] = offset / ${o};

      float norm_factor = _Norm(logical_row_index);

      // avoid possible division by 0
      // if norm_facor is 0, all elements are zero
      // if so, return 0
      if(norm_factor == 0.0)
        return 0.0;

      return exp(_A(indices) - _Max(logical_row_index)) / norm_factor;
    }`;return{...Za,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:r}},Ja=e=>{if(!e||e.length!==1)throw new Error("Softmax requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type")}}),Qa,Bw,Mw,pf,cf,hf,vO=C(()=>{"use strict";Qe(),ke(),Se(),Qa={name:"Split",inputNames:["A"],inputTypes:[0]},Bw=(e,t,n)=>{hf(t);let o=he.normalizeAxis(n.axis,t[0].dims.length),u=pf(e,t,o,n),l=[];for(let d=0;d<u;++d)l.push(e.run({...Qa,cacheHint:`${n.cacheKey};${d}`,get:()=>cf(e,t[0],n,o,d)},t));return l},Mw=e=>{let t=e.attributes.getInt("axis",0),n=e.attributes.getInts("split",[]),o=e.outputs.length;return Fe({axis:t,split:n,numOutputs:o})},pf=(e,t,n,o)=>{let[,u]=wu.splitShape(t[0].dims,n,o.split,o.numOutputs);return u.length},cf=(e,t,n,o,u)=>{let[l,d]=wu.splitShape(t.dims,o,n.split,n.numOutputs),p=d[u],a=l[u],r=`
      float process(int indices[${a.length}]) {
        indices[${o}] += ${p};
        return _A(indices);
      }
    `;return{...Qa,cacheHint:`${n.cacheKey}:${u}`,output:{dims:a,type:t.type,textureType:0},shaderSource:r}},hf=e=>{if(!e||e.length!==1)throw new Error("Split requires one input.");if(e[0].type!=="int8"&&e[0].type!=="uint8"&&e[0].type!=="int16"&&e[0].type!=="uint16"&&e[0].type!=="int32"&&e[0].type!=="uint32"&&e[0].type!=="float32"&&e[0].type!=="float64"&&e[0].type!=="bool")throw new Error("Invalid input type.")}}),Bu,Fw,jw,ff,mf,xO=C(()=>{"use strict";ke(),Bu=(e,t,n)=>{ff(t);let o=he.squeezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],o)]},Fw=(e,t)=>(mf(t),Bu(e,[t[0]],Array.from(t[1].integerData))),jw=e=>e.attributes.getInts("axes"),ff=e=>{if(!e||e.length!==1)throw new Error("Squeeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},mf=e=>{if(!e||e.length!==2)throw new Error("Squeeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),Lw,gf,bf,$O=C(()=>{"use strict";qe(),Se(),Lw=(e,t)=>{bf(t);let n={name:"Sum",inputNames:t.map((o,u)=>`X${u}`),inputTypes:new Array(t.length).fill(0)};return[e.run({...n,get:()=>gf(e,t,n)},t)]},gf=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),u=t[0].dims.slice(),l=`
      void main() {
        vec4 result = ${t.map((d,p)=>`${o.texture2D}(X${p},TexCoords)`).join(" + ")};
        ${o.output} = result;
      }
    `;return{...n,output:{dims:u,type:t[0].type,textureType:0},hasMain:!0,shaderSource:l}},bf=e=>{if(!e||e.length===0)throw new Error("Sum requires inputs.");let t=e[0].dims.length;for(let n=1;n<e.length;n++){if(t!==e[n].dims.length)throw new Error("Input shapes are mismatched.");for(let o=0;o<t;o++)if(e[0].dims[o]!==e[n].dims[o])throw new Error("Input shapes are not matched.")}if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.");for(let n=1;n<e.length;n++)if(e[0].type!==e[n].type)throw new Error("Input types are not matched.")}}),Uw,yf,_f,TO=C(()=>{"use strict";Po(),Se(),Uw=(e,t)=>{_f(t);let n={name:"Tile",inputNames:["A"],inputTypes:[0]};return[e.run({...n,get:()=>yf(e,t,n)},t)]},yf=(e,t,n)=>{let o=t[0].dims.slice(),u=new Array(o.length),l=[];for(let a=0;a<o.length;a++)u[a]=o[a]*t[1].numberData[a],l.push(`inputIdx[${a}] = int(mod(float(outputIdx[${a}]), ${o[a]}.));`);let d=u.length,p=`
      float process(int outputIdx[${d}]) {
        int inputIdx[${d}];
        ${l.join(`
`)}
        return _A(inputIdx);
      }
    `;return{...n,output:{dims:u,type:t[0].type,textureType:0},shaderSource:p}},_f=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 input.");if(e[1].dims.length!==1)throw new Error("The second input shape must 1 dimension.");if(e[1].dims[0]!==e[0].dims.length)throw new Error("Invalid input shape.");if(xi.indexOf(e[0].type)===-1)throw new Error("Invalid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invalid repeat type.")}}),Mu,Vw,qw,wf,vf,IO=C(()=>{"use strict";ke(),Mu=(e,t,n)=>{wf(t);let o=he.unsqueezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],o)]},Vw=(e,t)=>(vf(t),Mu(e,[t[0]],Array.from(t[1].integerData))),qw=e=>e.attributes.getInts("axes"),wf=e=>{if(!e||e.length!==1)throw new Error("Unsqueeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},vf=e=>{if(!e||e.length!==2)throw new Error("Unsqueeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),Gw,SO=C(()=>{"use strict";hS(),OS(),ES(),PS(),hl(),nO(),iO(),oO(),aO(),sO(),uO(),lO(),cO(),pl(),hO(),fO(),mO(),gO(),bO(),yO(),_O(),wO(),vO(),xO(),$O(),TO(),fl(),P_(),IO(),Sw(),Gw=[["Abs","","6+",s_],["Acos","","7+",u_],["Add","","7+",L0],["And","","7+",U0],["Asin","","7+",l_],["Atan","","7+",d_],["AveragePool","","7+",lw,dw],["BatchNormalization","","7+",B0,M0],["Cast","","6+",Q0,e_],["Ceil","","6+",h_],["Clip","","6-10",Ou,p_],["Clip","","11+",c_],["Concat","","4+",r_,n_],["Conv","","1+",Pu,ku],["ConvTranspose","","1+",V_,q_],["Cos","","7+",f_],["Div","","7+",V0],["Dropout","","7+",Eu],["DepthToSpace","","1+",W_,H_],["Equal","","7+",q0],["Elu","","6+",m_,g_],["Exp","","6+",b_],["Flatten","","1+",K_,X_],["Floor","","6+",y_],["FusedConv","com.microsoft","1+",Pu,ku],["Gather","","1+",Z_,Y_],["Gemm","","7-10",Du,J_],["Gemm","","11+",Du,Q_],["GlobalAveragePool","","1+",pw,cw],["GlobalMaxPool","","1+",mw],["Greater","","7+",G0],["Identity","","1+",Eu],["ImageScaler","","1+",ew,tw],["InstanceNormalization","","6+",rw,nw],["LeakyRelu","","6+",__,w_],["Less","","7+",W0],["LRN","","1+",iw,ow],["Log","","6+",v_],["MatMul","","1+",z_,R_],["MaxPool","","1+",hw,fw],["Mul","","7+",H0],["Neg","","6+",x_],["Not","","1+",$_],["Or","","7+",K0],["Pad","","2-10",Cu,aw],["Pad","","11+",sw,uw],["Pow","","7+",X0],["PRelu","","7+",Z0],["ReduceLogSum","","1+",vw,cr],["ReduceMax","","1+",yw,cr],["ReduceMean","","1+",bw,cr],["ReduceMin","","1+",_w,cr],["ReduceProd","","1+",ww,cr],["ReduceSum","","1-12",gw,cr],["ReduceSumSquare","","1+",xw,cr],["Relu","","6+",T_],["Reshape","","5+",$w],["Resize","","10",Ru,Ow],["Resize","","11+",Ru,Ew],["Shape","","1+",Aw],["Sigmoid","","6+",I_],["Sin","","7+",S_],["Slice","","10+",Dw],["Slice","","1-9",Pw,kw],["Softmax","","1-12",Cw,Nw],["Softmax","","13+",Rw,zw],["Split","","2-12",Bw,Mw],["Sqrt","","6+",O_],["Squeeze","","1-12",Bu,jw],["Squeeze","","13+",Fw],["Sub","","7+",Y0],["Sum","","6+",Lw],["Tan","","7+",E_],["Tanh","","6+",A_],["Tile","","6+",Uw],["Transpose","","1+",bi,G_],["Upsample","","7-8",Nu,Tw],["Upsample","","9",Nu,Iw],["Unsqueeze","","1-12",Mu,qw],["Unsqueeze","","13+",Vw],["Xor","","7+",J0]]});function OO(e){let t={},n;for(;(n=Fu.exec(e))!==null;){let o=n[3].split(",").map(u=>{let l=u.trim().split(" ");return l&&l.length===2?{type:l[0],name:l[1]}:null}).filter(u=>u!==null);t[n[2]]={params:o,body:n[4]}}for(let o in t){let u=Ww.replace("__FUNC__",o),l=new RegExp(u,"gm");for(;(n=l.exec(e))!==null;){let d=n[1],p=n[2],a=n[3].split(","),r=d?`${d} ${p};`:"",i=t[o].body,s="";t[o].params.forEach((h,m)=>{h&&(s+=`${h.type} ${h.name} = ${a[m]};
`)}),i=`${s}
 ${i}`,i=i.replace("return",`${p} = `);let c=`
      ${r}
      {
        ${i}
      }
      `;e=e.replace(n[0],c)}}return e=e.replace(Fu,""),e}var Fu,Ww,EO=C(()=>{"use strict";Fu=/@inline[\s\n\r]+(\w+)[\s\n\r]+([0-9a-zA-Z_]+)\s*\(([^)]*)\)\s*{(([^}]|[\n\r])*)}/gm,Ww="(\\w+)?\\s+([_0-9a-zA-Z]+)\\s+=\\s+__FUNC__\\((.*)\\)\\s*;"});function oi(e,t){let n=[],o=[],u=t!=null&&Array.isArray(t)&&t.length===0,l=t==null||u?null:AO(t,e).sort(),d=0;for(let p=0;p<e.length;++p){if(l!=null){if(l[d]===p&&e[p]!==1)throw new Error(`Can't squeeze axis ${p} since its dim '${e[p]}' is not 1`);(l[d]==null||l[d]>p)&&e[p]===1&&(n.push(e[p]),o.push(p)),l[d]<=p&&d++}e[p]!==1&&(n.push(e[p]),o.push(p))}return{newShape:n,keptDims:o}}function AO(e,t){let n=t.length;return e=e==null?t.map((o,u)=>u):[].concat(e),ho(e.every(o=>o>=-n&&o<n),()=>`All values in axis param must be in range [-${n}, ${n}) but got axis ${e}`),ho(e.every(PO),()=>`All values in axis param must be integers but got axis ${e}`),e.map(o=>o<0?n+o:o)}function PO(e){return e%1===0}function kO(e){if(e.length===0)return 1;let t=e[0];for(let n=1;n<e.length;n++)t*=e[n];return t}function xf(e){let t=Math.ceil(Math.sqrt(e));return[t,Math.ceil(e/t)]}var Hw,Kw=C(()=>{"use strict";kt(),ke(),Hw=class{constructor(e){this.maxTextureSize=e}computeTextureWH(e,t){let n=this.computeTexture(e,t);return t&&t.isPacked&&(n[0]/=2,n[1]/=2),t&&t.reverseWH?[n[1],n[0]]:n}computeTexture(e,t){let n=t&&t.isPacked;if(e.length===0)return n?[2,2]:[1,1];let o=this.maxTextureSize;if(t&&t.breakAxis!==void 0){let d=t.breakAxis>=e.length?1:e.slice(t.breakAxis).reduce((a,r)=>a*r),p=t.breakAxis<=0?1:e.slice(0,t.breakAxis).reduce((a,r)=>a*r);if(d>o||p>o)We.verbose("TextureLayout",`Given width/height preferences were unattainable: shape:${e}, breakAxis:${t.breakAxis}`);else return[d,p]}let u=e.slice(0);n&&(o=o*2,u=u.map((d,p)=>p>=u.length-2?u[p]%2===0?u[p]:u[p]+1:u[p]),u.length===1&&(u=[2,u[0]])),u.length!==2&&(u=oi(u).newShape);let l=kO(u);return u.length<=1&&l<=o?[1,l]:u.length===2&&u[0]<=o&&u[1]<=o?u:u.length===3&&u[0]*u[1]<=o&&u[2]<=o?[u[0]*u[1],u[2]]:u.length===3&&u[0]<=o&&u[1]*u[2]<=o?[u[0],u[1]*u[2]]:u.length===4&&u[0]*u[1]*u[2]<=o&&u[3]<=o?[u[0]*u[1]*u[2],u[3]]:u.length===4&&u[0]<=o&&u[1]*u[2]*u[3]<=o?[u[0],u[1]*u[2]*u[3]]:n?xf(l/4).map(d=>d*2):xf(l)}}}),Xw,DO=C(()=>{"use strict";ke(),gr(),qe(),Kw(),Kt(),Xw=class extends On{constructor(e){super(e)}getFunctions(){return{...this.offsetToCoords(),...this.coordsToOffset(),...this.toVec(),...this.valueFrom(),...this.getCommonUtilFuncs(),...this.getInputsSamplingSnippets(),...this.getOutputSamplingSnippet()}}getCustomTypes(){return{}}offsetToCoords(){let e="offsetToCoords";return{offsetToCoords:new Y(`
      vec2 ${e}(int offset, int width, int height) {
        int t = offset / width;
        int s = offset - t*width;
        vec2 coords = (vec2(s,t) + vec2(0.5,0.5)) / vec2(width, height);
        return coords;
      }
      `)}}coordsToOffset(){let e="coordsToOffset";return{coordsToOffset:new Y(`
      int ${e}(vec2 coords, int width, int height) {
        float s = coords.s * float(width);
        float t = coords.t * float(height);
        int offset = int(t) * width + int(s);
        return offset;
      }
      `)}}getOutputSamplingSnippet(){let e=this.context.outputTextureLayout;return e.isPacked?this.getPackedOutputSamplingSnippet(e):this.getUnpackedOutputSamplingSnippet(e)}getPackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],o={},u="getOutputCoords";switch(t.length){case 0:o[u]=this.getOutputScalarCoords();break;case 1:o[u]=this.getOutputPacked1DCoords(t,n);break;case 2:o[u]=this.getOutputPacked2DCoords(t,n);break;case 3:o[u]=this.getOutputPacked3DCoords(t,n);break;default:o[u]=this.getOutputPackedNDCoords(t,n)}let l=`
      void setOutput(vec4 val) {
        ${Te(this.context.glContext.version).output} = val;
      }
    `,d="floatTextureSetRGBA";return o[d]=new Y(l),o}getUnpackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],o={},u="getOutputCoords";switch(t.length){case 0:o[u]=this.getOutputScalarCoords();break;case 1:o[u]=this.getOutputUnpacked1DCoords(t,n);break;case 2:o[u]=this.getOutputUnpacked2DCoords(t,n);break;case 3:o[u]=this.getOutputUnpacked3DCoords(t,n);break;case 4:o[u]=this.getOutputUnpacked4DCoords(t,n);break;case 5:o[u]=this.getOutputUnpacked5DCoords(t,n);break;case 6:o[u]=this.getOutputUnpacked6DCoords(t,n);break;default:throw new Error(`Unsupported output dimensionality: ${t.length}`)}let l=`
        void setOutput(float val) {
          ${Te(this.context.glContext.version).output} = vec4(val, 0, 0, 0);
        }
    `,d="floatTextureSetR";return o[d]=new Y(l),o}getOutputScalarCoords(){return new Y(`
      int getOutputCoords() {
        return 0;
      }
    `)}getOutputPacked1DCoords(e,t){let n=t,o="";return n[0]===1?(o=`
          int getOutputCoords() {
            return 2 * int(TexCoords.y * ${n[1]}.0);
          }
        `,new Y(o)):n[1]===1?(o=`
          int getOutputCoords() {
            return 2 * int(TexCoords.x * ${n[0]}.0);
          }
        `,new Y(o)):(o=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                 vec2(${n[0]}, ${n[1]}));
          return 2 * (resTexRC.y * ${n[0]} + resTexRC.x);
        }
      `,new Y(o))}getOutputPacked2DCoords(e,t){let n="";if(ni.arraysEqual(e,t))return n=`
        ivec2 getOutputCoords() {
          return 2 * ivec2(TexCoords.xy * vec2(${t[0]}, ${t[1]}));
        }
      `,new Y(n);let o=t,u=Math.ceil(e[1]/2);return n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${o[0]}, ${o[1]}));

          int index = resTexRC.y * ${o[0]} + resTexRC.x;

          // reverse r and c order for packed texture
          int r = imod(index, ${u}) * 2;
          int c = 2 * (index / ${u});

          return ivec2(r, c);
        }
      `,new Y(n)}getOutputPacked3DCoords(e,t){let n=[t[0],t[1]],o=Math.ceil(e[2]/2),u=o*Math.ceil(e[1]/2),l=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${n[0]}, ${n[1]}));
          int index = resTexRC.y * ${n[0]} + resTexRC.x;

          int b = index / ${u};
          index -= b * ${u};

          // reverse r and c order for packed texture
          int r = imod(index, ${o}) * 2;
          int c = 2 * (index / ${o});

          return ivec3(b, r, c);
        }
      `;return new Y(l)}getOutputPackedNDCoords(e,t){let n=[t[0],t[1]],o=Math.ceil(e[e.length-1]/2),u=o*Math.ceil(e[e.length-2]/2),l=u,d="",p="b, r, c";for(let r=2;r<e.length-1;r++)l*=e[e.length-r-1],d=`
      int b${r} = index / ${l};
      index -= b${r} * ${l};
    `+d,p=`b${r}, `+p;let a=`
      ivec${e.length} getOutputCoords() {
        ivec2 resTexRC = ivec2(TexCoords.xy *
                              vec2(${n[0]}, ${n[1]}));
        int index = resTexRC.y * ${n[0]} + resTexRC.x;

        ${d}

        int b = index / ${u};
        index -= b * ${u};

        // reverse r and c order for packed texture
        int r = imod(index, ${o}) * 2;
        int c = 2 * (index / ${o});

        return ivec${e.length}(${p});
      }
    `;return new Y(a)}getOutputUnpacked1DCoords(e,t){let n=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          return resTexRC.y * ${t[0]} + resTexRC.x;
        }
      `;return new Y(n)}getOutputUnpacked2DCoords(e,t){let n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          int r = index / ${e[1]};
          int c = index - r * ${e[1]};
          return ivec2(r, c);
        }
      `;return new Y(n)}getOutputUnpacked3DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let p=o-3;p>=0;--p)u[p]=u[p+1]*e[p+1];let l=["r","c","d"],d=u.map((p,a)=>{let r=`int ${l[a]} = index / ${p}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${p}`:`index -= ${l[a]} * ${p}`;return`${r}; ${i};`}).join("");return n=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec3(r, c, d);
        }
      `,new Y(n)}getOutputUnpacked4DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let p=o-3;p>=0;--p)u[p]=u[p+1]*e[p+1];let l=["r","c","d","d2"],d=u.map((p,a)=>{let r=`int ${l[a]} = index / ${p}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${p}`:`index -= ${l[a]} * ${p}`;return`${r}; ${i};`}).join("");return n=`
      ivec4 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec4(r, c, d, d2);
        }
      `,new Y(n)}getOutputUnpacked5DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let p=o-3;p>=0;--p)u[p]=u[p+1]*e[p+1];let l=["r","c","d","d2","d3"],d=u.map((p,a)=>{let r=`int ${l[a]} = index / ${p}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${p}`:`index -= ${l[a]} * ${p}`;return`${r}; ${i};`}).join("");return n=`
      ivec5 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec5(r, c, d, d2, d3);
        }
      `,new Y(n)}getOutputUnpacked6DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let p=o-3;p>=0;--p)u[p]=u[p+1]*e[p+1];let l=["r","c","d","d2","d3","d4"],d=u.map((p,a)=>{let r=`int ${l[a]} = index / ${p}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${p}`:`index -= ${l[a]} * ${p}`;return`${r}; ${i};`}).join("");return n=`
     ivec6 getOutputCoords() {
         ivec2 resTexRC = ivec2(TexCoords.xy *
                               vec2(${t[0]}, ${t[1]}));
         int index = resTexRC.y * ${t[0]} + resTexRC.x;
         ${d}
         return ivec6(r, c, d, d2, d3, d4);
       }
     `,new Y(n)}getCommonUtilFuncs(){let e={},t="uvFromFlat";e[t]=new Y(`
    vec2 uvFromFlat(int texNumR, int texNumC, int index) {
      int texC = index / texNumR;
      int texR = index - texC * texNumR;
      // TODO: swap texR, texC order in following function so row is corresponding to u and column is corresponding to
      //       v.
      return (vec2(texR, texC) + halfCR) / vec2(texNumR, texNumC);
    }
    `),t="packedUVfrom1D",e[t]=new Y(`
      vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
        int texelIndex = index / 2;
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="packedUVfrom2D",e[t]=new Y(`
      vec2 packedUVfrom2D(int texNumR, int texNumC, int texelsInLogicalRow, int row, int col) {
        int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="packedUVfrom3D",e[t]=new Y(`
      vec2 packedUVfrom3D(int texNumR, int texNumC,
          int texelsInBatch, int texelsInLogicalRow, int b,
          int row, int col) {
        int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = index / texNumC;
        int texC = index - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="sampleTexture";let n=Te(this.context.glContext.version);return e[t]=new Y(`
        float sampleTexture(sampler2D textureSampler, vec2 uv) {
            return ${n.texture2D}(textureSampler, uv).r;
        }`),e}getInputsSamplingSnippets(){let e={},t=this.context.outputTextureLayout;return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o],l=Da(n);u.isPacked?e[l]=this.getPackedSamplerFromInput(l,n,u):e[l]=this.getUnpackedSamplerFromInput(l,n,u);let d=JI(n);u.unpackedShape.length<=t.unpackedShape.length&&(u.isPacked?e[d]=this.getPackedSamplerAtOutputCoords(d,u,t,n):e[d]=this.getUnpackedSamplerAtOutputCoords(d,u,t,n))}),e}getPackedSamplerAtOutputCoords(e,t,n,o){let u=t.unpackedShape,l=n.unpackedShape,d=Da(o),p=u.length,a=l.length,r=jt.getBroadcastDims(u,l),i=fr(a),s=a-p,c,h=vn();p===0?c="":a<2&&r.length>=1?c="coords = 0;":c=r.map(O=>`coords.${h[O+s]} = 0;`).join(`
`);let m="";a<2&&p>0?m="coords":m=u.map((O,E)=>`coords.${h[E+s]}`).join(", ");let b="return outputValue;",x=he.size(u)===1,$=he.size(l)===1;if(p===1&&!x&&!$)b=`
        return vec4(outputValue.xy, outputValue.xy);
      `;else if(x&&!$)a===1?b=`
          return vec4(outputValue.x, outputValue.x, 0., 0.);
        `:b=`
          return vec4(outputValue.x);
        `;else if(r.length){let O=p-2,E=p-1;r.indexOf(O)>-1&&r.indexOf(E)>-1?b="return vec4(outputValue.x);":r.indexOf(O)>-1?b="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":r.indexOf(E)>-1&&(b="return vec4(outputValue.xx, outputValue.zz);")}let _=`
        int lastDim = coords.${h[a-1]};
        coords.${h[a-1]} = coords.${h[a-2]};
        coords.${h[a-2]} = lastDim;
      `,S=`
      vec4 ${e}() {
        ${i} coords = getOutputCoords();
        ${_}
        ${c}
        vec4 outputValue = ${d}(${m});
        ${b}
      }
    `;return new Y(S,["coordinates.getOutputCoords"])}getUnpackedSamplerAtOutputCoords(e,t,n,o){let u=[n.width,n.height],l=[t.width,t.height],d=t.unpackedShape.length,p=n.unpackedShape.length,a=t.unpackedShape,r=n.unpackedShape,i=Da(o);if(d===p&&ni.arraysEqual(l,u)){let _=`
          float ${e}() {
            return sampleTexture(${o}, TexCoords);
          }
        `;return new Y(_,["coordinates.sampleTexture"])}let s=fr(p),c=jt.getBroadcastDims(a,r),h=p-d,m,b=vn();d===0?m="":p<2&&c.length>=1?m="coords = 0;":m=c.map(_=>`coords.${b[_+h]} = 0;`).join(`
`);let x="";p<2&&d>0?x="coords":x=t.unpackedShape.map((_,S)=>`coords.${b[S+h]}`).join(", ");let $=`
        float ${e}() {
          ${s} coords = getOutputCoords();
          ${m}
          return ${i}(${x});
        }
      `;return new Y($,["coordinates.getOutputCoords"])}getPackedSamplerFromInput(e,t,n){switch(n.unpackedShape.length){case 0:return this.getPackedSamplerScalar(e,t);case 1:return this.getPackedSampler1D(e,t,n);case 2:return this.getPackedSampler2D(e,t,n);case 3:return this.getPackedSampler3D(e,t,n);default:return this.getPackedSamplerND(e,t,n)}}getUnpackedSamplerFromInput(e,t,n){let o=n.unpackedShape;switch(o.length){case 0:return this.getUnpackedSamplerScalar(e,t,n);case 1:return this.getUnpackedSampler1D(e,t,n);case 2:return this.getUnpackedSampler2D(e,t,n);case 3:return this.getUnpackedSampler3D(e,t,n);case 4:return this.getUnpackedSampler4D(e,t,n);case 5:return this.getUnpackedSampler5D(e,t,n);case 6:return this.getUnpackedSampler6D(e,t,n);default:throw new Error(`Unsupported dimension ${o.length}-D`)}}getPackedSamplerScalar(e,t){let n=Te(this.context.glContext.version),o=`
          vec4 ${e}() {
            return ${n.texture2D}(${t}, halfCR);
          }
        `;return new Y(o)}getPackedSampler1D(e,t,n){let o=[n.width,n.height],u=[o[1],o[0]],l=Te(this.context.glContext.version),d=`vec4 ${e}(int index) {
      vec2 uv = packedUVfrom1D(
      ${u[0]}, ${u[1]}, index);
      return ${l.texture2D}(${t}, uv);
    }`;return new Y(d,["coordinates.packedUVfrom1D"])}getPackedSampler2D(e,t,n){let o=n.unpackedShape,u=[n.width,n.height],l=Te(this.context.glContext.version),d=u[0],p=u[1];if(u!=null&&ni.arraysEqual(o,u)){let s=`vec4 ${e}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${p}.0, ${d}.0);
        return ${l.texture2D}(${t}, uv);
      }`;return new Y(s)}let a=u,r=Math.ceil(o[1]/2),i=`vec4 ${e}(int row, int col) {
      vec2 uv = packedUVfrom2D(${a[1]}, ${a[0]}, ${r}, row, col);
      return ${l.texture2D}(${t}, uv);
    }`;return new Y(i,["coordinates.packedUVfrom2D"])}getPackedSampler3D(e,t,n){let o=n.unpackedShape,u=[n.width,n.height],l=[u[0],u[1]],d=Te(this.context.glContext.version);if(o[0]===1){let c=o.slice(1),h=[1,2],m=Ln(o,c),b=["b","row","col"],x=JSON.parse(JSON.stringify(n));x.unpackedShape=m;let $=this.getPackedSamplerFromInput(e,t,x),_=`${$.routineBody}
      vec4 ${e}(int b, int row, int col) {
        return ${e}(${Un(b,h)});
      } `;return new Y(_,$.dependencies)}let p=l[0],a=l[1],r=Math.ceil(o[2]/2),i=r*Math.ceil(o[1]/2),s=`vec4 ${e}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${a}, ${p}, ${i}, ${r}, b, row, col);
      return ${d.texture2D}(${t}, uv);}`;return new Y(s,["coordinates.packedUVfrom3D"])}getPackedSamplerND(e,t,n){let o=n.unpackedShape,u=o.length,l=[n.width,n.height],d=Te(this.context.glContext.version),p=[l[0],l[1]],a=p[1],r=p[0],i=Math.ceil(o[u-1]/2),s=i*Math.ceil(o[u-2]/2),c="int b, int row, int col",h=`b * ${s} + (row / 2) * ${i} + (col / 2)`;for(let b=2;b<u-1;b++)c=`int b${b}, `+c,s*=o[u-b-1],h=`b${b} * ${s} + `+h;let m=`vec4 ${e}(${c}) {
      int index = ${h};
      int texR = index / ${r};
      int texC = index - texR * ${r};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}, ${a});
      return ${d.texture2D}(${t}, uv);
    }`;return new Y(m)}getUnpackedSamplerScalar(e,t,n){let[o,u]=[n.width,n.height];if(o===1&&u===1){let d=`
          float ${e}() {
            return sampleTexture(${t}, halfCR);
          }
        `;return new Y(d,["coordinates.sampleTexture"])}let l=`
        float ${e}() {
          int offset_${t} = coordsToOffset(TexCoords, ${o}, ${u});
          vec2 uv = uvFromFlat(${o}, ${u}, offset_${t});
          return sampleTexture(${t}, uv);
        }
      `;return new Y(l,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler1D(e,t,n){let o=n.width,u=n.height;if(u===1&&o===1){let d=`
        float ${e}(int index) {
          return sampleTexture(${t}, halfCR);
        }
      `;return new Y(d,["coordinates.sampleTexture"])}if(u===1){let d=`
          float ${e}(int index) {
            vec2 uv = vec2((float(index) + 0.5) / ${o}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(d,["coordinates.sampleTexture"])}if(o===1){let d=`
          float ${e}(int index) {
            vec2 uv = vec2(0.5, (float(index) + 0.5) / ${u}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(d,["coordinates.sampleTexture"])}let l=`
        float ${e}(int index) {
          vec2 uv = uvFromFlat(${o}, ${u}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new Y(l,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler2D(e,t,n){let o=n.unpackedShape,u=[n.height,n.width];if(u!=null&&ni.arraysEqual(o,u)){let s=u[1],c=u[0],h=`
          float ${e}(int row, int col) {
            vec2 uv = (vec2(row, col) + halfCR) / vec2(${s}.0, ${c}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(h,["coordinates.sampleTexture"])}let{newShape:l,keptDims:d}=oi(o),p=l;if(p.length<o.length){let s=Ln(o,p),c=JSON.parse(JSON.stringify(n));c.unpackedShape=s;let h=["col","row"],m=`
          ${this.getUnpackedSamplerFromInput(e,t,c).routineBody}
          float ${e}(int row, int col) {
            return ${e}(${Un(h,d)});
          }
        `;return new Y(m,["coordinates.sampleTexture"])}let a=u[1],r=u[0];if(r===1){let s=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${a}, ${r});
            float index = dot(vec3(row, col, offset_${t}), vec3(${o[1]}, 1, 1));
            vec2 uv = vec2(0.5, (index + 0.5) / ${a}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(s,["coordinates.sampleTexture","coordinates.coordsToOffset"])}if(a===1){let s=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${a}, ${r});
            float index = dot(vec3(row, col, offset_${t}), vec3(${o[1]}, 1, 1));
            vec2 uv = vec2((index + 0.5) / ${r}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(s,["coordinates.sampleTexture","coordinates.coordsToOffset"])}let i=`
        float ${e}(int row, int col) {
          int index = col * ${o[1]} + row;
          vec2 uv = uvFromFlat(${a}, ${r}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new Y(i,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler3D(e,t,n){let o=n.unpackedShape,u=o[1]*o[2],l=o[2],{newShape:d,keptDims:p}=oi(o),a=d;if(a.length<o.length){let c=Ln(o,a),h=["batch","col","row"],m=JSON.parse(JSON.stringify(n));m.unpackedShape=c;let b=this.getUnpackedSamplerFromInput(e,t,m),x=p.reverse(),$=`
          ${b.routineBody}
          float ${e}(int batch, int row, int col) {
            return ${e}(${Un(h,x)});
          }
        `;return new Y($,b.dependencies)}let r=n.width,i=n.height,s=`
          float ${e}(int depth, int row, int col) {
            // Explicitly use integer operations as dot() only works on floats.
            int index = depth * ${u} + col * ${l} + row;
            vec2 uv = uvFromFlat(${r}, ${i}, index);
            return sampleTexture(${t}, uv);
          }
      `;return new Y(s,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler4D(e,t,n){let o=n.unpackedShape,u=o[3],l=o[2]*u,d=o[1]*l,p=n.width,a=n.height,r=`
        float ${e}(int row, int col, int depth, int depth2) {
          int index = row * ${d} + col * ${l} +
              depth2 * ${u} + depth;
          vec2 uv = uvFromFlat(${p}, ${a}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new Y(r,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler5D(e,t,n){let o=n.unpackedShape,u=o[4],l=o[3]*u,d=o[2]*l,p=o[1]*d,{newShape:a,keptDims:r}=oi(o);if(a.length<o.length){let h=Ln(o,a),m=["row","col","depth","depth2","depth3"],b=JSON.parse(JSON.stringify(n));b.unpackedShape=h;let x=`
          ${this.getUnpackedSamplerFromInput(e,t,b).routineBody}
          float ${e}(int row, int col, int depth, int depth2, int depth3) {
            return ${e}(${Un(m,r)});
          }
        `;return new Y(x,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let i=n.width,s=n.height,c=`
        float ${e}(int row, int col, int depth, int depth2, int depth3) {
          int index = row * ${p} + col * ${d} + depth * ${l} +
          depth3 * ${u} + depth2;
          vec2 uv = uvFromFlat(${i}, ${s}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new Y(c,["coordinates.sampleTexture","coordinates.uvFromFlat"])}getUnpackedSampler6D(e,t,n){let o=n.unpackedShape,u=o[5],l=o[4]*u,d=o[3]*l,p=o[2]*d,a=o[1]*p,{newShape:r,keptDims:i}=oi(o);if(r.length<o.length){let m=Ln(o,r),b=["row","col","depth","depth2","depth3","depth4"],x=JSON.parse(JSON.stringify(n));x.unpackedShape=m;let $=`
            ${this.getUnpackedSamplerFromInput(e,t,x).routineBody}
            float ${e}(int row, int col, int depth,
              int depth2, int depth3, int depth4) {
              return ${e}(${Un(b,i)});
            }
          `;return new Y($,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let s=n.width,c=n.height,h=`
          float ${e}(int row, int col, int depth,
            int depth2, int depth3, int depth4) {
            int index = row * ${a} + col * ${p} + depth * ${d} +
            depth2 * ${l} + depth3 * ${u} + depth4;
            vec2 uv = uvFromFlat(${s}, ${c}, index);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(h,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}toVec(){let e=this.context.outputTextureLayout,t=e.shape.length,n=e.strides,o=e.width,u=e.height,l=[];for(let p=0;p<t-1;++p)l.push(`
        c[${p}] = offset / ${n[p]};`),l.push(`
        offset -= c[${p}] * ${n[p]};`);l.push(`
        c[${t-1}] = offset;`);let d=`
      void toVec(vec2 texCoords, out int c[${t}]) {
        int offset = coordsToOffset(texCoords, ${o}, ${u});
        ${l.join("")}
      }
      void toVec(int offset, out int c[${t}]) {
        ${l.join("")}
      }
    `;return{toVec:new Y(d,["coordinates.coordsToOffset"])}}valueFrom(){let e={};return this.context.programInfo.inputNames.forEach((t,n)=>{let o=this.context.inputTextureLayouts[n],u=(o.unpackedShape.length>0?o.unpackedShape:o.shape).length,l=`_${t}`;e[l]=new Y(this.getValueFromSingle(t,u,o.width,o.height,!1),[`shapeUtils.indicesToOffset${l}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"]),l=l+"_T",e[l]=new Y(this.getValueFromSingle(t,u,o.width,o.height,!0),[`shapeUtils.indicesToOffset${l}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"])}),e}getValueFromSingle(e,t,n,o,u){let l=`_${e}`;u&&(l=l+"_T");let d=Te(this.context.glContext.version);return`
        float ${l}(int m[${t}]) {
          int offset = indicesToOffset${l}(m);
          vec2 coords = offsetToCoords(offset, ${n}, ${o});
          float value = getColorAsFloat(${d.texture2D}(${e}, coords));
          return value;
        }
        `}getPackedValueFrom(e,t,n,o,u){let l=`_${e}_Pack`;u&&(l=l+"_T");let d=Te(this.context.glContext.version);return`
        vec4 ${l}(int m[${t}]) {
          int offset = indicesToOffset_${e}(m);
          vec2 coords = offsetToCoords(offset, ${n}, ${o});
          return ${d.texture2D}(${e}, coords);
        }
        `}}}),Zw,CO=C(()=>{"use strict";gr(),Zw=class ju extends On{constructor(t){super(t)}getFunctions(){return{...this.encodeFloat32(),...this.decodeFloat32()}}getCustomTypes(){return{}}encodeFloat32(){return{encode:new Y(`highp vec4 encode(highp float f) {
        return vec4(f, 0.0, 0.0, 0.0);
      }
        `)}}decodeFloat32(){return{decode:new Y(`highp float decode(highp vec4 rgba) {
        return rgba.r;
      }
        `)}}encodeUint8(){let t=ju.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{encode:new Y(`
      highp vec4 encode(highp float f) {
        highp float F = abs(f);
        highp float Sign = step(0.0,-f);
        highp float Exponent = floor(log2(F));
        highp float Mantissa = (exp2(- Exponent) * F);
        Exponent = floor(log2(F) + 127.0) + floor(log2(Mantissa));
        highp vec4 rgba;
        rgba[0] = 128.0 * Sign  + floor(Exponent*exp2(-1.0));
        rgba[1] = 128.0 * mod(Exponent,2.0) + mod(floor(Mantissa*128.0),128.0);
        rgba[2] = floor(mod(floor(Mantissa*exp2(23.0 -8.0)),exp2(8.0)));
        rgba[3] = floor(exp2(23.0)*mod(Mantissa,exp2(-15.0)));
        ${t}
        rgba = rgba / 255.0; // values need to be normalized to [0,1]
        return rgba;
    }
        `)}}decodeUint8(){let t=ju.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{decode:new Y(`
        highp float decode(highp vec4 rgba) {
          rgba = rgba * 255.0; // values need to be de-normalized from [0,1] to [0,255]
          ${t}
          highp float Sign = 1.0 - step(128.0,rgba[0])*2.0;
          highp float Exponent = 2.0 * mod(rgba[0],128.0) + step(128.0,rgba[1]) - 127.0;
          highp float Mantissa = mod(rgba[1],128.0)*65536.0 + rgba[2]*256.0 +rgba[3] + float(0x800000);
          highp float Result =  Sign * exp2(Exponent) * (Mantissa * exp2(-23.0 ));
          return Result;
      }
        `)}}static isLittleEndian(){let t=new ArrayBuffer(4),n=new Uint32Array(t),o=new Uint8Array(t);if(n[0]=3735928559,o[0]===239)return!0;if(o[0]===222)return!1;throw new Error("unknown endianness")}}}),Yw,NO=C(()=>{"use strict";gr(),qe(),Yw=class extends On{constructor(e){super(e)}getFunctions(){return{...this.setFragColor(),...this.getColorAsFloat()}}getCustomTypes(){return{}}setFragColor(){let e=Te(this.context.glContext.version);return{setFragColor:new Y(`
        void setFragColor(float value) {
            ${e.output} = encode(value);
        }
        `,["encoding.encode"])}}getColorAsFloat(){return{getColorAsFloat:new Y(`
        float getColorAsFloat(vec4 color) {
            return decode(color);
        }
        `,["encoding.decode"])}}}}),Jw,zO=C(()=>{"use strict";gr(),Jw=class ai extends On{constructor(t){super(t)}getFunctions(){return{...this.bcastIndex(),...this.bcastMatmulIndex(),...this.offsetToIndices(),...this.indicesToOffset(),...this.incrementIndices()}}getCustomTypes(){return{}}bcastIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((o,u)=>{let l=this.context.inputTextureLayouts[u].unpackedShape;if(l.length<=t){let d=l.length,p=t-d,a=`bcastIndices_${o}`,r="";for(let s=0;s<d;++s)r+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${p+s}]), ${l[s]}.0) );
          `;let i=`
        void ${a} (int bcastedIndices[${t}], out int realIndices[${d}]) {
          ${r}
        }
        `;n[a]=new Y(i)}}),n}bcastMatmulIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((o,u)=>{let l=this.context.inputTextureLayouts[u].shape;if(!(l.length<2||l.length>t)){let d=l.length,p=t-d,a=`bcastMatmulIndices_${o}`,r="";for(let s=0;s<d-2;++s)r+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${p+s}]), ${l[s]}.0) );
          `;let i=`
        void ${a}(int bcastedIndices[${t}], out int realIndices[${d}]) {
          ${r}
          realIndices[${d-1}] = bcastedIndices[${t-1}];
          realIndices[${d-2}] = bcastedIndices[${t-2}];
        }
        `;n[a]=new Y(i)}}),n}indicesToOffset(){let t={};return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o].shape,l=this.context.inputTextureLayouts[o].strides,d=u.length,p=`indicesToOffset_${n}`;t[p]=new Y(ai.indexToOffsetSingle(p,d,l)),p=`indicesToOffset_${n}_T`,t[p]=new Y(ai.indexToOffsetSingle(p,d,l.slice().reverse()))}),t}static indexToOffsetSingle(t,n,o){let u="";for(let l=n-1;l>=0;--l)u+=`
        offset += indices[${l}] * ${o[l]};
        `;return`
      int ${t}(int indices[${n}]) {
        int offset = 0;
        ${u}
        return offset;
      }
      `}offsetToIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o].shape,l=this.context.inputTextureLayouts[o].strides,d=u.length,p=`offsetToIndices_${n}`;t[p]=new Y(ai.offsetToIndicesSingle(p,d,l)),p=`offsetToIndices_${n}_T`,t[p]=new Y(ai.offsetToIndicesSingle(p,d,l.slice().reverse()))}),t}static offsetToIndicesSingle(t,n,o){let u=[];for(let l=0;l<n-1;++l)u.push(`
      indices[${l}] = offset / ${o[l]};`),u.push(`
        offset -= indices[${l}] * ${o[l]};`);return u.push(`
      indices[${n-1}] = offset;`),`
      void ${t}(int offset, out int indices[${n}]) {
        ${u.join("")}
      }
      `}incrementIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o].shape,l=u.length,d=`incrementIndices_${n}`,p="";for(let r=0;r<l;++r)p+=`
        shape[${r}] = ${u[r]};`;let a=`
        void ${d}(int axis, out int indices[${l}]) {
          int shape[${l}];
          ${p};
          for(int i = ${l} -1 ; i >= 0; --i) {
            if(i > axis) continue;
            indices[i] += 1;
            if(indices[i] < shape[i]) {
              break;
            }
            indices[i] = 0;
          }
        }
        `;t[d]=new Y(a)}),t}}}),Qw,RO=C(()=>{"use strict";gr(),Qw=class extends On{constructor(e){super(e)}getCustomTypes(){return{}}getFunctions(){return{...this.binaryVecFunctions(),...this.copyVec(),...this.setVecItem(),...this.getVecItem()}}binaryVecFunctions(){let e=this.context.outputTextureLayout.shape.length,t={add:"+=",sub:"-=",mul:"*=",div:"/="},n={};for(let o in t){let u=`${o}Vec`,l="";for(let p=0;p<e;++p)l+=`
          dest[${p}] ${t[o]} src[${p}];
          `;let d=`
        void ${u}(int src[${e}], out int dest[${e}]) {
          ${l}
        }
        `;n[u]=new Y(d)}return n}copyVec(){let e=this.context.outputTextureLayout.shape.length,t="";for(let o=0;o<e;++o)t+=`
        dest[${o}] = src[${o}];
        `;let n=`
      void copyVec(int src[${e}], out int dest[${e}]) {
        ${t}
      }
      `;return{copyVec:new Y(n)}}setVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index =${e} + index;
        if (index == 0)
            m[0] = value;
        `;for(let o=1;o<e-1;++o)t+=`
        else if (index == ${o})
            m[${o}] = value;
            `;t+=`
        else
            m[${e-1}] = value;
        `;let n=`
      void setVecItem(out int m[${e}], int index, int value) {
        ${t}
      }
        `;return{setVecItem:new Y(n)}}getVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index = ${e} + index;
        if (index == 0)
            return m[0];
      `;for(let o=1;o<e-1;++o)t+=`
        else if (index == ${o})
            return m[${o}];
      `;t+=`
        else
            return m[${e-1}];
        `;let n=`
      int getVecItem(int m[${e}], int index) {
        ${t}
      }
    `;return{getVecItem:new Y(n)}}}}),Lu,BO=C(()=>{"use strict";DO(),CO(),NO(),zO(),RO(),Lu={encoding:Zw,fragcolor:Yw,vec:Qw,shapeUtils:Jw,coordinates:Xw}}),e1,MO=C(()=>{"use strict";gr(),EO(),BO(),qe(),e1=class{constructor(e,t,n,o){this.libs={},this.glslLibRoutineDependencyGraph={},this.context=new F0(e,t,n,o),Object.keys(Lu).forEach(l=>{let d=new Lu[l](this.context);this.libs[l]=d});let u=this.glslLibRoutineDependencyGraph;for(let l in this.libs){let d=this.libs[l].getFunctions();for(let p in d){let a=l+"."+p,r;u[a]?(r=u[a],r.routineBody=d[p].routineBody):(r=new Su(a,d[p].routineBody),u[a]=r);let i=d[p].dependencies;if(i)for(let s=0;s<i.length;++s)if(u[i[s]])r.addDependency(u[i[s]]);else{let c=new Su(i[s]);u[i[s]]=c,r.addDependency(c)}}}}preprocess(){let e=this.context.programInfo,t=e.shaderSource;return this.context.programInfo.hasMain||(t=`${t}
      ${YI(this.context.glContext.version,this.context.outputTextureLayout.shape.length)}`),t=OO(t),`${ZI(this.context.glContext.version)}
    ${this.getUniforms(e.inputNames,e.variables)}
    ${this.getImports(t)}
    ${t}`}getImports(e){let t=this.selectGlslLibRoutinesToBeIncluded(e);if(t.length===0)return"";let n="";for(let o=0;o<t.length;++o)if(t[o].routineBody)n+=t[o].routineBody+`
`;else throw new Error(`Missing body for the Glsl Library routine: ${t[o].name}`);return n}selectGlslLibRoutinesToBeIncluded(e){let t=[];return Object.keys(this.glslLibRoutineDependencyGraph).forEach(n=>{let o=n.split(".")[1];e.indexOf(o)!==-1&&t.push(this.glslLibRoutineDependencyGraph[n])}),j0.returnOrderedNodes(t)}getUniforms(e,t){let n=[];if(e)for(let o of e)n.push(`uniform sampler2D ${o};`);if(t)for(let o of t)n.push(`uniform ${o.type} ${o.name}${o.arrayLength?`[${o.arrayLength}]`:""};`);return n.join(`
`)}}}),t1,FO=C(()=>{"use strict";tt(),kt(),MO(),qe(),t1=class{constructor(e,t,n){this.profiler=e,this.glContext=t,this.textureLayoutStrategy=n,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n){this.profiler.event("op",`ProgramManager.run ${e.programInfo.name??"unknown kernel"}`,()=>{let o=this.glContext.gl,u=e.program;o.useProgram(u);try{this.bindOutput(n),this.attributesBound||this.bindAttributes(e.attribLocations),this.bindUniforms(e.uniformLocations,e.programInfo.variables??[],t)}catch(l){throw We.error("ProgramManager",e.programInfo.shaderSource),l}this.profiler.event("backend","GlContext.draw()",()=>{this.glContext.draw()})},this.glContext)}dispose(){this.vertexShader&&this.glContext.deleteShader(this.vertexShader),this.repo.forEach(e=>this.glContext.deleteProgram(e.program))}build(e,t,n){return this.profiler.event("backend","ProgramManager.build",()=>{let o=new e1(this.glContext,e,t,n),u=o.preprocess(),l=this.compile(u);return{programInfo:e,program:l,uniformLocations:this.getUniformLocations(l,o.context.programInfo.inputNames,o.context.programInfo.variables),attribLocations:this.getAttribLocations(l)}})}compile(e){if(!this.vertexShader){We.verbose("ProrgramManager","Compiling and caching Vertex shader for the first time");let o=XI(this.glContext.version);this.vertexShader=this.glContext.compileShader(o,this.glContext.gl.VERTEX_SHADER)}pe.debug&&We.verbose("ProrgramManager",`FragShader:
${e}
`);let t=this.glContext.compileShader(e,this.glContext.gl.FRAGMENT_SHADER),n=this.glContext.createProgram(this.vertexShader,t);return this.glContext.deleteShader(t),n}bindOutput(e){let t=e.width,n=e.height;We.verbose("ProrgramManager",`Binding output texture to Framebuffer: w/h=${t}/${n}, shape=${e.shape}, type=${e.tensor.type}`),this.glContext.attachFramebuffer(e.texture,t,n)}bindAttributes(e){let t=e.position,n=e.textureCoord;this.glContext.setVertexAttributes(t,n),this.attributesBound=!0}bindUniforms(e,t,n){let o=this.glContext.gl,u=0;for(let{name:l,type:d,location:p,arrayLength:a}of e){let r=t.find(i=>i.name===l)?.data;if(d!=="sampler2D"&&!r)throw new Error(`variable '${l}' does not have data defined in program info`);switch(d){case"sampler2D":this.bindTexture(n[u],p,u),u++;break;case"float":a?o.uniform1fv(p,r):o.uniform1f(p,r);break;case"int":a?o.uniform1iv(p,r):o.uniform1i(p,r);break;default:throw new Error(`Uniform not implemented: ${d}`)}}}bindTexture(e,t,n){this.glContext.bindTextureToUniform(e.texture,n,t)}getAttribLocations(e){return{position:this.getAttribLocation(e,"position"),textureCoord:this.getAttribLocation(e,"textureCoord")}}getUniformLocations(e,t,n){let o=[];if(t)for(let u of t)o.push({name:u,type:"sampler2D",location:this.getUniformLocation(e,u)});if(n)for(let u of n)o.push({...u,location:this.getUniformLocation(e,u.name)});return o}getUniformLocation(e,t){let n=this.glContext.gl.getUniformLocation(e,t);if(n===null)throw new Error(`Uniform ${t} not found.`);return n}getAttribLocation(e,t){return this.glContext.gl.getAttribLocation(e,t)}}}),r1,jO=C(()=>{"use strict";kt(),mo(),r1=class{constructor(e,t,n,o){this.glContext=e,this.layoutStrategy=t,this.profiler=n,this.config=o,this.pendingRead=new Map,o.reuseTextures&&(this.inUseTextures=new Map,this.idleTextures=new Map,this.textureLookup=new Map)}createTextureFromLayout(e,t,n,o){let u=this.toEncoderType(e),l=this.glContext.getEncoder(u,t.channels||1,o);if(t.isPacked&&o===1)throw new Error("not implemented");let d=t.width,p=t.height,a,r;if(this.config.reuseTextures){a=`${d}x${p}_${l.format}_${l.internalFormat}_${l.textureType}`,r=this.inUseTextures.get(a),r||(r=[],this.inUseTextures.set(a,r));let s=this.idleTextures.get(a);if(s&&s.length>0){let c=s.pop();return r.push(c),o===1&&this.glContext.updateTexture(c,d,p,l,this.toTextureData(e,n)),c}}We.verbose("TextureManager",`Creating new texture of size ${t.width}x${t.height}`);let i=this.glContext.allocateTexture(d,p,l,this.toTextureData(e,n));return this.config.reuseTextures&&(r.push(i),this.textureLookup.set(i,a)),i}readTexture(e,t,n){return n||(n=1),this.profiler.event("backend","TextureManager.readTexture",()=>{let o=e.shape.reduce((l,d)=>l*d)*n,u=this.glContext.readTexture(e.texture,e.width,e.height,o,this.toEncoderType(t),n);return this.toTensorData(t,u)})}async readTextureAsync(e,t,n){let o=e.tensor.dataId;if(n||(n=1),this.pendingRead.has(o)){let u=this.pendingRead.get(o);return new Promise(l=>u?.push(l))}return this.profiler.event("backend","TextureManager.readTextureAsync",async()=>{this.pendingRead.set(o,[]);let u=e.shape.reduce((a,r)=>a*r)*n;await this.glContext.createAndWaitForFence();let l=this.glContext.readTexture(e.texture,e.width,e.height,u,this.toEncoderType(t),n),d=this.toTensorData(t,l),p=this.pendingRead.get(o);return this.pendingRead.delete(o),p?.forEach(a=>a(d)),d})}readUint8TextureAsFloat(e){return this.profiler.event("backend","TextureManager.readUint8TextureAsFloat",()=>{let t=e.shape.reduce((o,u)=>o*u),n=this.glContext.readTexture(e.texture,e.width,e.height,t*4,"byte",4);return new Float32Array(n.buffer,n.byteOffset,t)})}releaseTexture(e,t){let n;if(this.config.reuseTextures&&(n=this.textureLookup.get(e.texture),n)){t&&this.textureLookup.delete(n);let o=this.inUseTextures.get(n);if(o){let u=o.indexOf(e.texture);if(u!==-1){o.splice(u,1);let l=this.idleTextures.get(n);l||(l=[],this.idleTextures.set(n,l)),l.push(e.texture)}}}(!n||t)&&(We.verbose("TextureManager",`Deleting texture of size ${e.width}x${e.height}`),this.glContext.deleteTexture(e.texture))}toTensorData(e,t){switch(e){case"int16":return t instanceof Int16Array?t:Int16Array.from(t);case"int32":return t instanceof Int32Array?t:Int32Array.from(t);case"int8":return t instanceof Int8Array?t:Int8Array.from(t);case"uint16":return t instanceof Uint16Array?t:Uint16Array.from(t);case"uint32":return t instanceof Uint32Array?t:Uint32Array.from(t);case"uint8":case"bool":return t instanceof Uint8Array?t:Uint8Array.from(t);case"float32":return t instanceof Float32Array?t:Float32Array.from(t);case"float64":return t instanceof Float64Array?t:Float64Array.from(t);default:throw new Error(`TensorData type ${e} is not supported`)}}toTextureData(e,t){if(t)return t instanceof Float32Array?t:new Float32Array(t)}toEncoderType(e){return"float"}clearActiveTextures(){this.glContext.clearActiveTextures()}}}),n1,LO=C(()=>{"use strict";kt(),Z3(),cS(),SO(),FO(),Kw(),jO(),n1=class{constructor(e,t){this.backend=e,this.context=t,this.layoutStrategy=new Hw(e.glContext.maxTextureSize),this.programManager=new t1(this.context.profiler,e.glContext,this.layoutStrategy),this.textureManager=new r1(e.glContext,this.layoutStrategy,this.context.profiler,{reuseTextures:e.textureCacheMode==="full"}),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map,this.pack=e.pack,this.pack2unpackMap=new Map,this.unpack2packMap=new Map}createInferenceHandler(){return new R0(this)}onGraphInitialized(e){let t=e.getValues().filter(n=>n.from===-1&&n.tensor).map(n=>n.tensor.dataId);this.initializers=new Set(t)}isInitializer(e){return this.initializers?this.initializers.has(e):!1}addInitializer(e){this.initializers.add(e)}getTextureData(e,t){return t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){We.verbose("WebGLSessionHandler","Storing Texture data in cache"),n?this.packedTextureDataCache.set(e,t):this.unpackedTextureDataCache.set(e,t)}dispose(){this.programManager.dispose(),this.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.unpackedTextureDataCache=new Map}resolve(e,t,n){let o=K3(e,t,Gw);return{impl:o.opImpl,context:o.opInit?o.opInit(e,n):e}}}});function UO(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}var Uu,VO=C(()=>{"use strict";tt(),mo(),mo(),Kt(),Uu=class{constructor(e,t){this.frameBufferBound=!1,this.itemsToPoll=[],this.gl=e,this.version=t,this.getExtensions(),this.vertexbuffer=this.createVertexbuffer(),this.framebuffer=this.createFramebuffer(),this.queryVitalParameters()}allocateTexture(e,t,n,o){let u=this.gl,l=u.createTexture();u.bindTexture(u.TEXTURE_2D,l),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE);let d=o?n.encode(o,e*t):null;return u.texImage2D(u.TEXTURE_2D,0,n.internalFormat,e,t,0,n.format,n.textureType,d),this.checkError(),l}updateTexture(e,t,n,o,u){let l=this.gl;l.bindTexture(l.TEXTURE_2D,e);let d=o.encode(u,t*n);l.texSubImage2D(l.TEXTURE_2D,0,0,0,t,n,o.format,o.textureType,d),this.checkError()}attachFramebuffer(e,t,n){let o=this.gl;o.bindTexture(o.TEXTURE_2D,e),o.bindFramebuffer(o.FRAMEBUFFER,this.framebuffer),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0),this.checkError(),o.viewport(0,0,t,n),o.scissor(0,0,t,n)}readTexture(e,t,n,o,u,l){let d=this.gl;l||(l=1),this.frameBufferBound||this.attachFramebuffer(e,t,n);let p=this.getEncoder(u,l),a=p.allocate(t*n);return d.bindTexture(d.TEXTURE_2D,e),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,e,0),d.readPixels(0,0,t,n,d.RGBA,p.textureType,a),this.checkError(),p.decode(a,o)}isFramebufferReady(){return!0}getActiveTexture(){let e=this.gl;return`TEXTURE${e.getParameter(this.gl.ACTIVE_TEXTURE)-e.TEXTURE0}`}getTextureBinding(){return this.gl.getParameter(this.gl.TEXTURE_BINDING_2D)}getFramebufferBinding(){return this.gl.getParameter(this.gl.FRAMEBUFFER_BINDING)}setVertexAttributes(e,t){let n=this.gl;n.vertexAttribPointer(e,3,n.FLOAT,!1,20,0),n.enableVertexAttribArray(e),t!==-1&&(n.vertexAttribPointer(t,2,n.FLOAT,!1,20,12),n.enableVertexAttribArray(t)),this.checkError()}createProgram(e,t){let n=this.gl,o=n.createProgram();return n.attachShader(o,e),n.attachShader(o,t),n.linkProgram(o),o}compileShader(e,t){let n=this.gl,o=n.createShader(t);if(!o)throw new Error(`createShader() returned null with type ${t}`);if(n.shaderSource(o,e),n.compileShader(o),n.getShaderParameter(o,n.COMPILE_STATUS)===!1)throw new Error(`Failed to compile shader: ${n.getShaderInfoLog(o)}
Shader source:
${e}`);return o}deleteShader(e){this.gl.deleteShader(e)}bindTextureToUniform(e,t,n){let o=this.gl;o.activeTexture(o.TEXTURE0+t),this.checkError(),o.bindTexture(o.TEXTURE_2D,e),this.checkError(),o.uniform1i(n,t),this.checkError()}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4),this.checkError()}checkError(){if(pe.debug){let e=this.gl,t=e.getError(),n="";switch(t){case e.NO_ERROR:return;case e.INVALID_ENUM:n="INVALID_ENUM";break;case e.INVALID_VALUE:n="INVALID_VALUE";break;case e.INVALID_OPERATION:n="INVALID_OPERATION";break;case e.INVALID_FRAMEBUFFER_OPERATION:n="INVALID_FRAMEBUFFER_OPERATION";break;case e.OUT_OF_MEMORY:n="OUT_OF_MEMORY";break;case e.CONTEXT_LOST_WEBGL:n="CONTEXT_LOST_WEBGL";break;default:n=`Unknown WebGL Error: ${t.toString(16)}`}throw new Error(n)}}deleteTexture(e){this.gl.deleteTexture(e)}deleteProgram(e){this.gl.deleteProgram(e)}getEncoder(e,t,n=0){if(this.version===2)return new C0(this.gl,t);switch(e){case"float":return n===1||this.isRenderFloat32Supported?new Tu(this.gl,t):new Tu(this.gl,t,this.textureHalfFloatExtension.HALF_FLOAT_OES);case"int":throw new Error("not implemented");case"byte":return new N0(this.gl,t);default:throw new Error(`Invalid dataType: ${e}`)}}clearActiveTextures(){let e=this.gl;for(let t=0;t<this.maxTextureImageUnits;++t)e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,null)}dispose(){if(this.disposed)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(this.framebuffer),e.bindBuffer(e.ARRAY_BUFFER,null),e.deleteBuffer(this.vertexbuffer),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null),e.finish(),this.disposed=!0}createDefaultGeometry(){return new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0])}createVertexbuffer(){let e=this.gl,t=e.createBuffer();if(!t)throw new Error("createBuffer() returned null");let n=this.createDefaultGeometry();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),this.checkError(),t}createFramebuffer(){let e=this.gl.createFramebuffer();if(!e)throw new Error("createFramebuffer returned null");return e}queryVitalParameters(){let e=this.gl;if(this.isFloatTextureAttachableToFrameBuffer=this.checkFloatTextureAttachableToFrameBuffer(),this.isRenderFloat32Supported=this.checkRenderFloat32(),this.isFloat32DownloadSupported=this.checkFloat32Download(),this.version===1&&!this.textureHalfFloatExtension&&!this.isRenderFloat32Supported)throw new Error("both float32 and float16 TextureType are not supported");this.isBlendSupported=!this.isRenderFloat32Supported||this.checkFloat32Blend(),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.maxTextureImageUnits=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),this.version}getExtensions(){this.version===2?(this.colorBufferFloatExtension=this.gl.getExtension("EXT_color_buffer_float"),this.disjointTimerQueryWebgl2Extension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")):(this.textureFloatExtension=this.gl.getExtension("OES_texture_float"),this.textureHalfFloatExtension=this.gl.getExtension("OES_texture_half_float"))}checkFloatTextureAttachableToFrameBuffer(){let e=this.gl,t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t);let n=this.version===2?e.RGBA32F:e.RGBA;e.texImage2D(e.TEXTURE_2D,0,n,1,1,0,e.RGBA,e.FLOAT,null);let o=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let u=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(t),e.deleteFramebuffer(o),u}checkRenderFloat32(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension)return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Download(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension||!this.gl.getExtension("WEBGL_color_buffer_float"))return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Blend(){let e=this.gl,t,n,o,u,l;try{t=e.createTexture(),n=e.createFramebuffer(),e.bindTexture(e.TEXTURE_2D,t);let d=this.version===2?e.RGBA32F:e.RGBA;return e.texImage2D(e.TEXTURE_2D,0,d,1,1,0,e.RGBA,e.FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.enable(e.BLEND),o=e.createShader(e.VERTEX_SHADER),!o||(e.shaderSource(o,"void main(){}"),e.compileShader(o),u=e.createShader(e.FRAGMENT_SHADER),!u)||(e.shaderSource(u,"precision highp float;void main(){gl_FragColor=vec4(0.5);}"),e.compileShader(u),l=e.createProgram(),!l)?!1:(e.attachShader(l,o),e.attachShader(l,u),e.linkProgram(l),e.useProgram(l),e.drawArrays(e.POINTS,0,1),e.getError()===e.NO_ERROR)}finally{e.disable(e.BLEND),l&&e.deleteProgram(l),o&&e.deleteShader(o),u&&e.deleteShader(u),n&&(e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(n)),t&&(e.bindTexture(e.TEXTURE_2D,null),e.deleteTexture(t))}}beginTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension,n=e.createQuery();return e.beginQuery(t.TIME_ELAPSED_EXT,n),n}else throw new Error("WebGL1 profiling currently not supported.")}endTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension;e.endQuery(t.TIME_ELAPSED_EXT);return}else throw new Error("WebGL1 profiling currently not supported")}isTimerResultAvailable(e){let t=!1,n=!1;if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let o=this.gl,u=this.disjointTimerQueryWebgl2Extension;t=o.getQueryParameter(e,o.QUERY_RESULT_AVAILABLE),n=o.getParameter(u.GPU_DISJOINT_EXT)}else throw new Error("WebGL1 profiling currently not supported");return t&&!n}getTimerResult(e){let t=0;if(this.version===2){let n=this.gl;t=n.getQueryParameter(e,n.QUERY_RESULT),n.deleteQuery(e)}else throw new Error("WebGL1 profiling currently not supported");return t/1e6}async waitForQueryAndGetTime(e){return await _c(()=>this.isTimerResultAvailable(e)),this.getTimerResult(e)}async createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n=e,o=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),o===null?t=()=>!0:t=()=>{let u=n.clientWaitSync(o,0,0);return u===n.ALREADY_SIGNALED||u===n.CONDITION_SATISFIED},{query:o,isFencePassed:t}}async pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=UO(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}async addItemToPoll(e,t){this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),!(this.itemsToPoll.length>1)&&await _c(()=>(this.pollItems(),this.itemsToPoll.length===0))}}});function i1(e){let t;if((!e||e==="webgl2")&&"webgl2"in Vr?t=Vr.webgl2:(!e||e==="webgl")&&"webgl"in Vr&&(t=Vr.webgl),!t)try{let o=GO();t=$f(o,e)}catch{let o=qO();t=$f(o,e)}e=e||t.version===1?"webgl":"webgl2";let n=t.gl;return Vr[e]=t,n.isContextLost()?(delete Vr[e],i1(e)):(n.disable(n.DEPTH_TEST),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.disable(n.DITHER),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SAMPLE_COVERAGE),n.enable(n.SCISSOR_TEST),n.enable(n.CULL_FACE),n.cullFace(n.BACK),t)}function $f(e,t){let n={alpha:!1,depth:!1,antialias:!1,stencil:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!1,failIfMajorPerformanceCaveat:!1},o,u=n;if((!t||t==="webgl2")&&(o=e.getContext("webgl2",u),o))try{return new Uu(o,2)}catch(l){We.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl2'. Error: ${l}`)}if((!t||t==="webgl")&&(o=e.getContext("webgl",u)||e.getContext("experimental-webgl",u),o))try{return new Uu(o,1)}catch(l){We.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl' or 'experimental-webgl'. Error: ${l}`)}throw new Error("WebGL is not supported")}function qO(){if(typeof document>"u")throw new TypeError("failed to create canvas: document is not supported");let e=document.createElement("canvas");return e.width=1,e.height=1,e}function GO(){if(typeof OffscreenCanvas>"u")throw new TypeError("failed to create offscreen canvas: OffscreenCanvas is not supported");return new OffscreenCanvas(1,1)}var Vr,WO=C(()=>{"use strict";kt(),VO(),Vr={}}),o1,HO=C(()=>{"use strict";tt(),kt(),LO(),WO(),o1=class{get contextId(){return pe.webgl.contextId}set contextId(e){pe.webgl.contextId=e}get matmulMaxBatchSize(){return pe.webgl.matmulMaxBatchSize}set matmulMaxBatchSize(e){pe.webgl.matmulMaxBatchSize=e}get textureCacheMode(){return pe.webgl.textureCacheMode}set textureCacheMode(e){pe.webgl.textureCacheMode=e}get pack(){return pe.webgl.pack}set pack(e){pe.webgl.pack=e}get async(){return pe.webgl.async}set async(e){pe.webgl.async=e}initialize(){try{return this.glContext=i1(this.contextId),typeof this.matmulMaxBatchSize!="number"&&(this.matmulMaxBatchSize=16),typeof this.textureCacheMode!="string"&&(this.textureCacheMode="full"),typeof this.pack!="boolean"&&(this.pack=!1),typeof this.async!="boolean"&&(this.async=!1),We.setWithEnv(pe),pe.webgl.context||Object.defineProperty(pe.webgl,"context",{value:this.glContext.gl}),We.verbose("WebGLBackend",`Created WebGLContext: ${typeof this.glContext} with matmulMaxBatchSize: ${this.matmulMaxBatchSize}; textureCacheMode: ${this.textureCacheMode}; pack: ${this.pack}; async: ${this.async}.`),!0}catch(e){return We.warning("WebGLBackend",`Unable to initialize WebGLBackend. ${e}`),!1}}createSessionHandler(e){return new n1(this,e)}dispose(){this.glContext.dispose()}}});async function a1(e){if(e){let t=typeof e=="string"?[e]:e;for(let n of t){let o=gl.get(n);if(o)return o;let u=await KO(n);if(u)return u}}else return a1(["webgl"]);throw new Error("no available backend to use")}async function KO(e){let t=s1;if(typeof t[e]<"u"&&XO(t[e])){let n=t[e],o=n.initialize();if(typeof o=="object"&&"then"in o&&(o=await o),o)return gl.set(e,n),n}}function XO(e){let t=e;return"initialize"in t&&typeof t.initialize=="function"&&"createSessionHandler"in t&&typeof t.createSessionHandler=="function"&&"dispose"in t&&typeof t.dispose=="function"}var gl,s1,ZO=C(()=>{"use strict";HO(),gl=new Map,s1={webgl:new o1}}),Tf,u1,YO=C(()=>{"use strict";kt(),Tf=class{constructor(e,t){this.op=e,this.node=t}},u1=class{constructor(e,t,n){this.graph=e,this.profiler=n,this.initialize(t)}initialize(e){this.profiler.event("session","ExecutionPlan.initialize",()=>{let t=this.graph.getNodes();if(t.length!==e.length)throw new Error("The size of nodes and OPs do not match.");this._ops=e.map((n,o)=>new Tf(n,t[o])),this.reset(),this._starter=[],this._ops.forEach((n,o)=>{let u=!0;for(let l of n.node.inputs)if(!this._values[l]&&this.graph.getInputIndices().indexOf(l)===-1){u=!1;break}u&&this._starter.push(o)})})}reset(){this._values=this.graph.getValues().map(e=>e.tensor)}async execute(e,t){return this.profiler.event("session","ExecutionPlan.execute",async()=>{this.reset();let n=e.createInferenceHandler(),o=this.graph.getInputIndices();if(t.length!==o.length)throw new Error(`number of input tensors don't match the number of inputs to the model: actual: ${t.length} expected: ${o.length}`);t.forEach((r,i)=>{let s=o[i];this._values[s]=r});let u=this._starter.slice(0),l=this.graph.getValues(),d=this.graph.getNodes(),p=0;for(;p<u.length;){let r=u[p++],i=this._ops[r],s=i.node.inputs.map(b=>this._values[b]);if(s.indexOf(void 0)!==-1)throw new Error(`unresolved input detected: op: ${i.node}`);let c=s;We.verbose("ExecPlan",`Running op:${i.node.name} (${c.map((b,x)=>`'${i.node.inputs[x]}': ${b.type}[${b.dims.join(",")}]`).join(", ")})`);let h=await this.profiler.event("node",i.node.name,async()=>i.op.impl(n,c,i.op.context));if(h.length!==i.node.outputs.length)throw new Error("the size of output does not match model definition.");h.forEach((b,x)=>{let $=i.node.outputs[x];if(this._values[$])throw new Error(`output [${$}] already has value: op:${i.node.name}`);this._values[$]=b});let m=new Set;h.forEach((b,x)=>{let $=i.node.outputs[x];for(let _ of l[$].to){let S=d[_],O=!0;for(let E of S.inputs)if(!this._values[E]){O=!1;break}O&&m.add(_)}}),u.push(...m)}let a=[];for(let r=0;r<this.graph.getOutputIndices().length;r++){let i=this.graph.getOutputIndices()[r],s=this._values[i];if(s===void 0)throw new Error(`required output [${i}] does not have value`);i===0?await s.getData():s.data,a.push(s)}return We.verbose("ExecPlan","disposing of inferenceHandler"),n.dispose(),a})}}}),_e,Vu,JO=C(()=>{"use strict";Eo(),_e=de(_i()),In(),ke(),Vu=class si{constructor(t){if(this._attributes=new Map,t!=null){for(let n of t)n instanceof _e.onnx.AttributeProto?this._attributes.set(n.name,[si.getValue(n),si.getType(n)]):n instanceof yu.Attribute&&this._attributes.set(n.name(),[si.getValue(n),si.getType(n)]);if(this._attributes.size<t.length)throw new Error("duplicated attribute names")}}set(t,n,o){this._attributes.set(t,[o,n])}delete(t){this._attributes.delete(t)}getFloat(t,n){return this.get(t,"float",n)}getInt(t,n){return this.get(t,"int",n)}getString(t,n){return this.get(t,"string",n)}getTensor(t,n){return this.get(t,"tensor",n)}getFloats(t,n){return this.get(t,"floats",n)}getInts(t,n){return this.get(t,"ints",n)}getStrings(t,n){return this.get(t,"strings",n)}getTensors(t,n){return this.get(t,"tensors",n)}get(t,n,o){let u=this._attributes.get(t);if(u===void 0){if(o!==void 0)return o;throw new Error(`required attribute not found: ${t}`)}if(u[1]!==n)throw new Error(`type mismatch: expected ${n} but got ${u[1]}`);return u[0]}static getType(t){let n=t instanceof _e.onnx.AttributeProto?t.type:t.type();switch(n){case _e.onnx.AttributeProto.AttributeType.FLOAT:return"float";case _e.onnx.AttributeProto.AttributeType.INT:return"int";case _e.onnx.AttributeProto.AttributeType.STRING:return"string";case _e.onnx.AttributeProto.AttributeType.TENSOR:return"tensor";case _e.onnx.AttributeProto.AttributeType.FLOATS:return"floats";case _e.onnx.AttributeProto.AttributeType.INTS:return"ints";case _e.onnx.AttributeProto.AttributeType.STRINGS:return"strings";case _e.onnx.AttributeProto.AttributeType.TENSORS:return"tensors";default:throw new Error(`attribute type is not supported yet: ${_e.onnx.AttributeProto.AttributeType[n]}`)}}static getValue(t){let n=t instanceof _e.onnx.AttributeProto?t.type:t.type();if(n===_e.onnx.AttributeProto.AttributeType.GRAPH||n===_e.onnx.AttributeProto.AttributeType.GRAPHS)throw new Error("graph attribute is not supported yet");let o=this.getValueNoCheck(t);if(n===_e.onnx.AttributeProto.AttributeType.INT&&Mt.isLong(o))return Mt.longToNumber(o);if(n===_e.onnx.AttributeProto.AttributeType.INTS){let u=o,l=new Array(u.length);for(let d=0;d<u.length;d++){let p=u[d];l[d]=Mt.longToNumber(p)}return l}if(n===_e.onnx.AttributeProto.AttributeType.TENSOR)return t instanceof _e.onnx.AttributeProto?pt.fromProto(o):pt.fromOrtTensor(o);if(n===_e.onnx.AttributeProto.AttributeType.TENSORS){if(t instanceof _e.onnx.AttributeProto)return o.map(u=>pt.fromProto(u));if(t instanceof yu.Attribute)return o.map(u=>pt.fromOrtTensor(u))}return n===_e.onnx.AttributeProto.AttributeType.STRING&&t instanceof _e.onnx.AttributeProto?_u(o):n===_e.onnx.AttributeProto.AttributeType.STRINGS&&t instanceof _e.onnx.AttributeProto?o.map(_u):o}static getValueNoCheck(t){return t instanceof _e.onnx.AttributeProto?this.getValueNoCheckFromOnnxFormat(t):this.getValueNoCheckFromOrtFormat(t)}static getValueNoCheckFromOnnxFormat(t){switch(t.type){case _e.onnx.AttributeProto.AttributeType.FLOAT:return t.f;case _e.onnx.AttributeProto.AttributeType.INT:return t.i;case _e.onnx.AttributeProto.AttributeType.STRING:return t.s;case _e.onnx.AttributeProto.AttributeType.TENSOR:return t.t;case _e.onnx.AttributeProto.AttributeType.GRAPH:return t.g;case _e.onnx.AttributeProto.AttributeType.FLOATS:return t.floats;case _e.onnx.AttributeProto.AttributeType.INTS:return t.ints;case _e.onnx.AttributeProto.AttributeType.STRINGS:return t.strings;case _e.onnx.AttributeProto.AttributeType.TENSORS:return t.tensors;case _e.onnx.AttributeProto.AttributeType.GRAPHS:return t.graphs;default:throw new Error(`unsupported attribute type: ${_e.onnx.AttributeProto.AttributeType[t.type]}`)}}static getValueNoCheckFromOrtFormat(t){switch(t.type()){case Et.AttributeType.FLOAT:return t.f();case Et.AttributeType.INT:return t.i();case Et.AttributeType.STRING:return t.s();case Et.AttributeType.TENSOR:return t.t();case Et.AttributeType.GRAPH:return t.g();case Et.AttributeType.FLOATS:return t.floatsArray();case Et.AttributeType.INTS:{let n=[];for(let o=0;o<t.intsLength();o++)n.push(t.ints(o));return n}case Et.AttributeType.STRINGS:{let n=[];for(let o=0;o<t.stringsLength();o++)n.push(t.strings(o));return n}case Et.AttributeType.TENSORS:{let n=[];for(let o=0;o<t.tensorsLength();o++)n.push(t.tensors(o));return n}default:throw new Error(`unsupported attribute type: ${Et.AttributeType[t.type()]}`)}}}}),es,qu,qt,ts,If,QO=C(()=>{"use strict";JO(),Eo(),es=de(_i()),In(),ke(),qu={from:(e,t)=>new If(e,t)},qt=class{constructor(e){this._from=void 0,this._to=[],this.tensor=void 0,this.type=void 0,e&&(this.type=lt.tensorValueTypeFromProto(e.type.tensorType))}get from(){return this._from}get to(){return this._to}},ts=class{constructor(e,t){e instanceof es.onnx.NodeProto?(this.name=e.name,this.opType=e.opType,this.attributes=new Vu(e.attribute)):e instanceof w0.Node&&(this.name=t??e.name(),this.opType=e.opType(),this.attributes=new Vu(lt.tensorAttributesFromORTFormat(e))),this.inputs=[],this.outputs=[],this.executeNode=!0}},If=class{constructor(e,t){if(!e)throw new TypeError("graph is empty");this.buildGraph(e),this.transformGraph(t),this.checkIsAcyclic()}getInputIndices(){return this._allInputIndices}getInputNames(){return this._allInputNames}getOutputIndices(){return this._allOutputIndices}getOutputNames(){return this._allOutputNames}getValues(){return this._allData}getNodes(){return this._nodes}buildGraph(e){if(e instanceof es.onnx.GraphProto)this.buildGraphFromOnnxFormat(e);else if(e instanceof y0.Graph)this.buildGraphFromOrtFormat(e);else throw new TypeError("Graph type is not supported.")}buildGraphFromOnnxFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map;if(!e.input)throw new Error("missing information in graph: input");let o=[];for(let u of e.input){if(t.has(u.name))throw new Error(`duplicated input name: ${u.name}`);let l=this._allData.push(new qt(u))-1;t.set(u.name,l),o.push(u.name)}if(!e.initializer)throw new Error("missing information in graph: initializer");for(let u of e.initializer){let l=t.get(u.name);if(l===void 0){let d=new qt;d.type={shape:{dims:lt.tensorDimsFromProto(u.dims)},tensorType:lt.tensorDataTypeFromProto(u.dataType)},l=this._allData.push(d)-1,t.set(u.name,l)}this._allData[l]._from=-1,this._allData[l].tensor=pt.fromProto(u)}for(let u=0;u<this._allData.length;u++)this._allData[u].tensor||(this._allInputIndices.push(u),this._allInputNames.push(o[u]));if(!e.output)throw new Error("missing information in graph: output");for(let u of e.output){if(t.has(u.name))throw new Error(`duplicated output name: ${u.name}`);let l=this._allData.push(new qt(u))-1;t.set(u.name,l),this._allOutputIndices.push(l),this._allOutputNames.push(u.name)}if(!e.node)throw new Error("missing information in graph: node");for(let u of e.node){if(!u.name)for(let d=0;;d++){let p=`unnamed_${u.opType}_${d}`;if(!n.has(p)){u.name=p;break}}if(n.has(u.name))throw new Error(`duplicated node name: ${u.name}`);let l=this._nodes.push(new ts(u))-1;n.set(u.name,l)}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.node[u];if(!d.output)throw new Error(`missing output for node: ${d.name}`);for(let p of d.output){let a=t.get(p);if(typeof a>"u"&&(a=this._allData.push(new qt)-1,t.set(p,a)),l.outputs.push(a),this._allData[a]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${a}`);if(this._allData[a]._from=u,d.opType==="Constant"){if(!d.attribute||d.attribute.length!==1||!d.attribute[0].t)throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(!d.output||d.output.length!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");l.outputs.pop(),l.executeNode=!1,this._allData[a]._from=-1,this._allData[a].tensor=pt.fromProto(d.attribute[0].t)}}}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.node[u];if(!d.input)throw new Error(`missing input for node: ${d.name}`);for(let p of d.input){let a=t.get(p);if(typeof a>"u"){if(p===""&&(d.input.length===3||d.input.length===4)&&d.opType==="Resize")continue;throw new Error(`unrecognized input '${p}' for node: ${d.name}`)}l.inputs.push(a),this._allData[a]._to.push(u)}}return!0}buildGraphFromOrtFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map,o=[];for(let u=0;u<e.inputsLength();u++){let l=e.inputs(u);if(t.has(l))throw new Error(`duplicated input name: ${l}`);for(let d=0;d<e.nodeArgsLength();d++)if(e.nodeArgs(d)?.name()===l){let p=new qt;if(e.nodeArgs(d)?.type()?.valueType()!==x0.TypeInfoValue.tensor_type)throw new Error("Unexpected value type for the nodeArg.");let a=e.nodeArgs(d).type().value(new v0.TensorTypeAndShape),r=lt.tensorDataTypeFromProto(a.elemType()),i=a.shape(),s=[];for(let h=0;h<i.dimLength();h++)s.push(Mt.longToNumber(i.dim(h).value().dimValue()));p.type={shape:{dims:s},tensorType:r};let c=this._allData.push(p)-1;t.set(l,c),o.push(l)}}for(let u=0;u<e.initializersLength();u++){let l=e.initializers(u),d=t.get(l.name());if(d===void 0){let p=new qt,a=lt.tensorDimsFromORTFormat(l),r=lt.tensorDataTypeFromProto(l.dataType());p.type={shape:{dims:a},tensorType:r},d=this._allData.push(p)-1,t.set(l.name(),d)}this._allData[d]._from=-1,this._allData[d].tensor=pt.fromOrtTensor(l)}for(let u=0;u<this._allData.length;u++)this._allData[u].tensor||(this._allInputIndices.push(u),this._allInputNames.push(o[u]));for(let u=0;u<e.outputsLength();u++){let l=e.outputs(u);if(t.has(l))throw new Error(`duplicated output name: ${l}`);let d=this._allData.push(new qt)-1;t.set(l,d),this._allOutputIndices.push(d),this._allOutputNames.push(l)}if(!e.nodes)throw new Error("missing information in graph: node");for(let u=0;u<e.nodesLength();u++){let l=e.nodes(u),d=l.name();if(!d)for(let a=0;d=`unnamed_${l.opType()}_${a}`,!!n.has(d);a++);if(n.has(d))throw new Error(`duplicated node name: ${d}`);let p=this._nodes.push(new ts(l,d))-1;n.set(d,p)}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.nodes(u);if(d==null)throw new Error(`No node exists at index ${u}`);if(d?.outputsLength()===0)throw new Error(`missing output for node: ${d.name}`);for(let p=0;p<d?.outputsLength();p++){let a=d?.outputs(p),r=t.get(a);if(typeof r>"u"&&(r=this._allData.push(new qt)-1,t.set(a,r)),l.outputs.push(r),this._allData[r]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${r}`);if(this._allData[r]._from=u,d.opType()==="Constant"){if(d.attributesLength()!==1||!d.attributes(0).t())throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(d.outputsLength()!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");l.outputs.pop(),l.executeNode=!1,this._allData[r]._from=-1,this._allData[r].tensor=pt.fromOrtTensor(d.attributes(0).t())}}}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.nodes(u);if(d.inputsLength()===0)throw new Error(`missing input for node: ${d.name}`);for(let p=0;p<d.inputsLength();p++){let a=d.inputs(p),r=t.get(a);if(typeof r>"u")throw new Error(`unrecognized input '${a}' for node: ${d.name()}`);l.inputs.push(r),this._allData[r]._to.push(u)}}}checkIsAcyclic(){let e=new Set;this._allInputIndices.forEach(o=>{this._allData[o]._to.forEach(u=>{e.add(u)})});let t=Array.from(e),n=new Array(this._nodes.length).fill("white");for(;t.length>0;){let o=t.pop();n[o]==="gray"?n[o]="black":(t.push(o),n[o]="gray",this._nodes[o].outputs.forEach(u=>{let l=this._allData[u];if(typeof l.tensor<"u")throw new Error("node outputs should not be initialized");if(l._from!==o)throw new Error("from property of the Value object doesn't match index of Node being processed");l._to.forEach(d=>{if(n[d]==="gray")throw new Error("model graph is cyclic");n[d]==="white"&&t.push(d)})}))}}transformGraph(e){this.removeAllIdentityNodes(),this.removeAllDropoutNodes(),this.fuseConvActivationNodes(),e&&e.transformGraph(this),this.finalizeGraph()}finalizeGraph(){let e=0,t=new Array(this._nodes.length,0),n=0;for(let o=0;o<this._nodes.length;o++)t[o]=n,this._nodes[o].executeNode?(n!==o&&(this._nodes[n]=this._nodes[o]),n++):this._nodes[o].outputs.forEach(u=>{this._allData[u]._from=-2});this._nodes.splice(n,this._nodes.length-n);for(let o=0;o<this._allData.length;o++){let u=this._allData[o];u._from!==void 0&&u._from!==-1&&u._from!==-2&&(u._from=t[u._from]);for(let l=0;l<u._to.length;l++)if(u._to[l]>=0)u._to[l]=t[u._to[l]];else throw new Error("Trying to update a removed node")}e=0;for(let o=0;o<this._allData.length;o++){if(this._allData[o].from===-2&&this._allOutputIndices.indexOf(o+e)===-1){e++,this._allData.splice(o,1),o--;continue}if(e>0){let u=-1;this._allData[o].from!==void 0&&this._allData[o].from!==-1?(u=this._nodes[this._allData[o].from].outputs.indexOf(o+e),u!==-1&&(this._nodes[this._allData[o].from].outputs[u]=o)):(u=this._allInputIndices.indexOf(o+e),u!==-1&&(this._allInputIndices[u]=o)),this._allData[o].to.forEach(l=>{u=this._nodes[l].inputs.indexOf(o+e),u!==-1&&(this._nodes[l].inputs[u]=o)}),this._allData[o].to.length===0&&(u=this._allOutputIndices.indexOf(o+e),u!==-1&&(this._allOutputIndices[u]=o))}}}deleteNode(e){let t=this._nodes[e];if(t.outputs.length>1){for(let d=1;d<t.outputs.length;d++)if(this._allData[t.outputs[d]].to.length>0)throw new Error("Node deletion with more than one output connected to other nodes is not supported. ")}t.executeNode=!1;let n=t.inputs[0],o=t.outputs[0],u=this._allData[o].to;for(let d=0;d<t.inputs.length;d++){let p=this._allData[t.inputs[d]].to.indexOf(e);if(p===-1)throw new Error("The Value object doesn't have the current Node in it's 'to' property ");this._allData[t.inputs[d]].to.splice(p,1)}this._allData[o]._to=[];let l=this._allOutputIndices.indexOf(o);if(l!==-1&&(this._allOutputIndices[l]=n),u&&u.length>0)for(let d of u){let p=this._nodes[d].inputs.indexOf(o);if(p===-1)throw new Error("The Node object doesn't have the output Value in it's 'inputs' property ");this._nodes[d].inputs[p]=n,this._allData[n].to.push(d)}}removeAllDropoutNodes(){let e=0;for(let t of this._nodes){if(t.opType==="Dropout"){if(t.inputs.length!==1)throw new Error("Dropout nodes should only contain one input. ");if(t.outputs.length!==1&&t.outputs.length!==2)throw new Error("Dropout nodes should contain either 1 or 2 output(s)");if(t.outputs.length===2&&this._allData[t.outputs[1]]._to.length!==0)throw new Error("Dropout nodes's second output should not be referenced by other nodes");this.deleteNode(e)}e++}}removeAllIdentityNodes(){let e=0;for(let t of this._nodes)t.opType==="Identity"&&this.deleteNode(e),e++}isActivation(e){switch(e.opType){case"Relu":case"Sigmoid":case"Clip":return!0;default:return!1}}fuseConvActivationNodes(){for(let e of this._nodes)if(e.opType==="Conv"){let t=this._allData[e.outputs[0]]._to;if(t.length===1&&this.isActivation(this._nodes[t[0]])){let n=this._nodes[t[0]];if(n.opType==="Clip")if(n.inputs.length===1)try{e.attributes.set("activation_params","floats",[n.attributes.getFloat("min"),n.attributes.getFloat("max")])}catch{e.attributes.set("activation_params","floats",[mi,gi])}else if(n.inputs.length>=3&&this._allData[n.inputs[1]].tensor!==void 0&&this._allData[n.inputs[2]].tensor!==void 0)e.attributes.set("activation_params","floats",[this._allData[n.inputs[1]].tensor.floatData[0],this._allData[n.inputs[2]].tensor.floatData[0]]);else continue;e.attributes.set("activation","string",n.opType),this.deleteNode(t[0])}}}}}),Sf,Of,l1,eE=C(()=>{"use strict";Sf=de(Pe()),QO(),Eo(),Of=de(_i()),ke(),l1=class{constructor(){}load(e,t,n){let o;if(!n)try{this.loadFromOnnxFormat(e,t);return}catch(u){if(n!==void 0)throw u;o=u}try{this.loadFromOrtFormat(e,t)}catch(u){throw n!==void 0?u:new Error(`Failed to load model as ONNX format: ${o}
as ORT format: ${u}`)}}loadFromOnnxFormat(e,t){let n=Of.onnx.ModelProto.decode(e);if(Mt.longToNumber(n.irVersion)<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=n.opsetImport.map(o=>({domain:o.domain,version:Mt.longToNumber(o.version)})),this._graph=qu.from(n.graph,t)}loadFromOrtFormat(e,t){let n=new Sf.ByteBuffer(e),o=_0.InferenceSession.getRootAsInferenceSession(n).model();if(Mt.longToNumber(o.irVersion())<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=[];for(let u=0;u<o.opsetImportLength();u++){let l=o.opsetImport(u);this._opsets.push({domain:l?.domain(),version:Mt.longToNumber(l.version())})}this._graph=qu.from(o.graph(),t)}get graph(){return this._graph}get opsets(){return this._opsets}}}),d1,tE=C(()=>{"use strict";ZO(),YO(),kt(),eE(),d1=class{constructor(e={}){this._initialized=!1,this.backendHint=e.backendHint,this.profiler=Ny.create(e.profiler),this.context={profiler:this.profiler,graphInputTypes:[],graphInputDims:[]}}get inputNames(){return this._model.graph.getInputNames()}get outputNames(){return this._model.graph.getOutputNames()}startProfiling(){this.profiler.start()}endProfiling(){this.profiler.stop()}async loadModel(e,t,n){await this.profiler.event("session","Session.loadModel",async()=>{let o=await a1(this.backendHint);if(this.sessionHandler=o.createSessionHandler(this.context),this._model=new l1,typeof e=="string"){let u=e.endsWith(".ort");{let l=await(await fetch(e)).arrayBuffer();this.initialize(new Uint8Array(l),u)}}else if(ArrayBuffer.isView(e))this.initialize(e);else{let u=new Uint8Array(e,t||0,n||e.byteLength);this.initialize(u)}})}initialize(e,t){if(this._initialized)throw new Error("already initialized");this.profiler.event("session","Session.initialize",()=>{let n=this.sessionHandler.transformGraph?this.sessionHandler:void 0;this._model.load(e,n,t),this.sessionHandler.onGraphInitialized&&this.sessionHandler.onGraphInitialized(this._model.graph),this.initializeOps(this._model.graph),this._executionPlan=new u1(this._model.graph,this._ops,this.profiler)}),this._initialized=!0}async run(e){if(!this._initialized)throw new Error("session not initialized yet");return this.profiler.event("session","Session.run",async()=>{let t=this.normalizeAndValidateInputs(e),n=await this._executionPlan.execute(this.sessionHandler,t);return this.createOutput(n)})}normalizeAndValidateInputs(e){let t=this._model.graph.getInputNames();if(Array.isArray(e)){if(e.length!==t.length)throw new Error(`incorrect input array length: expected ${t.length} but got ${e.length}`)}else{if(e.size!==t.length)throw new Error(`incorrect input map size: expected ${t.length} but got ${e.size}`);let n=new Array(e.size),o=0;for(let u=0;u<t.length;++u){let l=e.get(t[u]);if(!l)throw new Error(`missing input tensor for: '${name}'`);n[o++]=l}e=n}if(!this.context.graphInputTypes||this.context.graphInputTypes.length===0||!this.context.graphInputDims||this.context.graphInputDims.length===0){let n=this._model.graph.getInputIndices(),o=this._model.graph.getValues(),u=new Array(n.length);for(let l=0;l<n.length;++l){let d=o[n[l]];u[l]=d.type.shape.dims,this.context.graphInputTypes.push(d.type.tensorType),this.context.graphInputDims.push(e[l].dims)}this.validateInputTensorDims(u,e,!0)}else this.validateInputTensorDims(this.context.graphInputDims,e,!1);return this.validateInputTensorTypes(this.context.graphInputTypes,e),e}validateInputTensorTypes(e,t){for(let n=0;n<t.length;n++){let o=e[n],u=t[n].type;if(o!==u)throw new Error(`input tensor[${n}] check failed: expected type '${o}' but got ${u}`)}}validateInputTensorDims(e,t,n){for(let o=0;o<t.length;o++){let u=e[o],l=t[o].dims;if(!this.compareTensorDims(u,l,n))throw new Error(`input tensor[${o}] check failed: expected shape '[${u.join(",")}]' but got [${l.join(",")}]`)}}compareTensorDims(e,t,n){if(e.length!==t.length)return!1;for(let o=0;o<e.length;++o)if(e[o]!==t[o]&&(!n||e[o]!==0))return!1;return!0}createOutput(e){let t=this._model.graph.getOutputNames();if(e.length!==t.length)throw new Error("expected number of outputs do not match number of generated outputs");let n=new Map;for(let o=0;o<t.length;++o)n.set(t[o],e[o]);return n}initializeOps(e){let t=e.getNodes();this._ops=new Array(t.length);for(let n=0;n<t.length;n++)this._ops[n]=this.sessionHandler.resolve(t[n],this._model.opsets,e)}}}),p1,rE=C(()=>{"use strict";tt(),In(),p1=class{constructor(e){this.session=e,this.inputNames=this.session.inputNames,this.outputNames=this.session.outputNames}get inputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}get outputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}async dispose(){}async run(e,t,n){let o=new Map;for(let d in e)if(Object.hasOwnProperty.call(e,d)){let p=e[d];o.set(d,new pt(p.dims,p.type,void 0,void 0,p.data))}let u=await this.session.run(o),l={};return u.forEach((d,p)=>{l[p]=new it(d.type,d.data,d.dims)}),l}startProfiling(){this.session.startProfiling()}endProfiling(){this.session.endProfiling()}}}),c1={};rn(c1,{onnxjsBackend:()=>h1});var Ef,h1,nE=C(()=>{"use strict";tE(),rE(),Ef=class{async init(){}async createInferenceSessionHandler(e,t){let n=new d1(t);return typeof e=="string"?await n.loadModel(e):await n.loadModel(e),new p1(n)}},h1=new Ef}),bl=C(()=>{"use strict"}),f1={};rn(f1,{default:()=>m1});var rs,ns,m1,iE=C(()=>{"use strict";$x(),on(),yl(),rs="ort-wasm-proxy-worker",ns=globalThis.self?.name===rs,ns&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case"init-wasm":_l(n.wasm).then(()=>{Rl(n).then(()=>{postMessage({type:t})},o=>{postMessage({type:t,err:o})})},o=>{postMessage({type:t,err:o})});break;case"init-ep":{let{epName:o,env:u}=n;Bl(u,o).then(()=>{postMessage({type:t})},l=>{postMessage({type:t,err:l})});break}case"copy-from":{let{buffer:o}=n,u=$o(o);postMessage({type:t,out:u});break}case"create":{let{model:o,options:u}=n;Ml(o,u).then(l=>{postMessage({type:t,out:l})},l=>{postMessage({type:t,err:l})});break}case"release":Fl(n),postMessage({type:t});break;case"run":{let{sessionId:o,inputIndices:u,inputs:l,outputIndices:d,options:p}=n;jl(o,u,l,d,new Array(d.length).fill(null),p).then(a=>{a.some(r=>r[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:a},Ul([...l,...a]))},a=>{postMessage({type:t,err:a})});break}case"end-profiling":Ll(n),postMessage({type:t});break;default:}}catch(o){postMessage({type:t,err:o})}}),m1=ns?null:e=>new Worker(e??ut,{type:"module",name:rs})}),g1={};rn(g1,{default:()=>b1});async function Af(e={}){var t=e,n=!!globalThis.window,o=!!globalThis.WorkerGlobalScope,u=o&&self.name?.startsWith("em-pthread");t.mountExternalData=(f,g)=>{f.startsWith("./")&&(f=f.substring(2)),(t.ad||(t.ad=new Map)).set(f,g)},t.unmountExternalData=()=>{delete t.ad,delete t.Yd,delete t.Xd,delete t.be},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let l=f=>async(...g)=>{try{if(t.$c)throw Error("Session already started");let w=t.$c={Nd:g[0],errors:[]},y=await f(...g);if(t.$c!==w)throw Error("Session mismatch");t.hd?.flush();let T=w.errors;if(0<T.length){let A=await Promise.all(T);if(A=A.filter(z=>z),0<A.length)throw Error(A.join(`
`))}return y}finally{t.$c=null}};t.jsepInit=(f,g)=>{if(f==="webgpu"){[t.hd,t.Dd,t.Hd,t.jd,t.Gd,t.bc,t.Id,t.Kd,t.Ed,t.Fd,t.Jd]=g;let w=t.hd;t.jsepRegisterBuffer=(y,T,A,z)=>w.registerBuffer(y,T,A,z),t.jsepGetBuffer=y=>w.getBuffer(y),t.jsepCreateDownloader=(y,T,A)=>w.createDownloader(y,T,A),t.jsepOnCreateSession=y=>{w.onCreateSession(y)},t.jsepOnReleaseSession=y=>{w.onReleaseSession(y)},t.jsepOnRunStart=y=>w.onRunStart(y),t.Ld=(y,T)=>{w.upload(y,T)}}else if(f==="webnn"){let w=g[0];[t.Vd,t.vd,t.webnnEnsureTensor,t.wd,t.webnnDownloadTensor,t.Ud,t.webnnEnableTraceEvent]=g.slice(1),t.webnnReleaseTensorId=t.vd,t.webnnUploadTensor=t.wd,t.webnnRegisterMLContext=t.Ud,t.webnnOnRunStart=y=>w.onRunStart(y),t.webnnOnRunEnd=w.onRunEnd.bind(w),t.webnnOnReleaseSession=y=>{w.onReleaseSession(y)},t.webnnCreateMLTensorDownloader=(y,T)=>w.createMLTensorDownloader(y,T),t.webnnRegisterMLTensor=(y,T,A,z)=>w.registerMLTensor(y,T,A,z),t.webnnCreateMLContext=y=>w.createMLContext(y),t.webnnRegisterGraphInput=w.registerGraphInput.bind(w),t.webnnIsGraphInput=w.isGraphInput.bind(w),t.webnnRegisterGraphOutput=w.registerGraphOutput.bind(w),t.webnnIsGraphOutput=w.isGraphOutput.bind(w),t.webnnCreateTemporaryTensor=w.createTemporaryTensor.bind(w),t.webnnIsGraphInputOutputTypeSupported=w.isGraphInputOutputTypeSupported.bind(w)}};let d=()=>{let f=g=>(...w)=>{let y=Nt;return w=g(...w),Nt!=y?new Promise((T,A)=>{da={resolve:T,reject:A}}):w};(()=>{for(let g of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])t[g]=f(t[g])})(),l!==void 0&&(t._OrtRun=l(t._OrtRun),t._OrtRunWithBinding=l(t._OrtRunWithBinding)),d=void 0};t.asyncInit=()=>{d?.()};var p,a,r=(f,g)=>{throw g},i=import.meta.url,s="";if(n||o){try{s=new URL(".",i).href}catch{}o&&(a=f=>{var g=new XMLHttpRequest;return g.open("GET",f,!1),g.responseType="arraybuffer",g.send(null),new Uint8Array(g.response)}),p=async f=>{if(k(f))return new Promise((w,y)=>{var T=new XMLHttpRequest;T.open("GET",f,!0),T.responseType="arraybuffer",T.onload=()=>{T.status==200||T.status==0&&T.response?w(T.response):y(T.status)},T.onerror=y,T.send(null)});var g=await fetch(f,{credentials:"same-origin"});if(g.ok)return g.arrayBuffer();throw Error(g.status+" : "+g.url)}}var c,h,m,b,x,$,_=console.log.bind(console),S=console.error.bind(console),O=_,E=S,P=!1,k=f=>f.startsWith("file://");function I(){Jt.buffer!=ee.buffer&&K()}if(u){let f=function(g){try{var w=g.data,y=w.Vc;if(y==="load"){let T=[];self.onmessage=A=>T.push(A),$=()=>{postMessage({Vc:"loaded"});for(let A of T)f(A);self.onmessage=f};for(let A of w.Ad)t[A]&&!t[A].proxy||(t[A]=(...z)=>{postMessage({Vc:"callHandler",yd:A,args:z})},A=="print"&&(O=t[A]),A=="printErr"&&(E=t[A]));Jt=w.Rd,K(),h=w.Sd,ye(),Ui()}else if(y==="run"){(function(T){var A=(I(),N)[T+52>>>2>>>0];T=(I(),N)[T+56>>>2>>>0],_p(A,A-T),ce(A)})(w.Uc),ma(w.Uc,0,0,1,0,0),_d(),sa(w.Uc),G||(hp(),G=!0);try{b$(w.Pd,w.ed)}catch(T){if(T!="unwind")throw T}}else w.target!=="setimmediate"&&(y==="checkMailbox"?G&&zi():y&&(E(`worker: received unknown command ${y}`),E(w)))}catch(T){throw fp(),T}};var j=f,G=!1;self.onunhandledrejection=g=>{throw g.reason||g},self.onmessage=f}var ee,V,D,se,v,N,L,X,W,te,F,J=!1;function K(){var f=Jt.buffer;t.HEAP8=ee=new Int8Array(f),D=new Int16Array(f),t.HEAPU8=V=new Uint8Array(f),se=new Uint16Array(f),t.HEAP32=v=new Int32Array(f),t.HEAPU32=N=new Uint32Array(f),L=new Float32Array(f),X=new Float64Array(f),W=new BigInt64Array(f),te=new BigUint64Array(f)}function q(){J=!0,u?$():Vt.ub()}function be(f){throw E(f="Aborted("+f+")"),P=!0,f=new WebAssembly.RuntimeError(f+". Build with -sASSERTIONS for more info."),x?.(f),f}function we(){return{a:{ma:UT,hb:LT,g:y$,J:_$,f:w$,o:v$,i:x$,$:$$,b:T$,S:I$,Ha:Id,n:S$,aa:Ad,Ya:Pd,Da:kd,Fa:Dd,Za:Cd,Wa:Nd,Pa:zd,Va:Rd,ka:Bd,Ea:Md,Ba:Fd,Xa:jd,Ca:Ld,cb:O$,fa:A$,wa:P$,ua:D$,ea:N$,N:z$,H:R$,va:B$,_:q$,xa:G$,Sa:W$,za:K$,Ia:X$,sa:Z$,ga:Y$,Ra:sa,$a:J$,Q:rT,r:sT,c:oa,ib:uT,y:lT,M:dT,D:pT,l:cT,s:Xd,jb:hT,I:fT,R:mT,j:gT,u:bT,q:yT,k:_T,Ma:wT,Na:vT,Oa:xT,Ka:Qd,La:ep,ta:tp,eb:TT,bb:OT,v:ET,ba:AT,ha:PT,ab:IT,V:kT,_a:DT,Aa:CT,F:$T,U:NT,la:ji,ya:RT,gb:zT,fb:BT,Ta:op,Ua:ap,Ga:ea,T:sp,Ja:up,ja:lp,Qa:dp,ia:pp,lb:I3,na:w3,mb:T3,oa:_3,G:u3,e:WT,t:qT,w:VT,B:r3,nb:g3,Z:m3,x:XT,pa:b3,X:v3,ca:f3,ob:h3,pb:c3,O:n3,qb:d3,qa:p3,rb:l3,L:a3,Y:y3,d:GT,A:KT,m:HT,kb:S3,p:YT,z:JT,C:ZT,E:QT,K:i3,ra:s3,P:x3,da:o3,W:$3,sb:t3,tb:e3,h:FT,a:Jt,db:Qo}}}async function ye(){function f(y,T){var A=Vt=y.exports;y={};for(let[z,M]of Object.entries(A))typeof M=="function"?(A=Q$(M),y[z]=A):y[z]=M;return Vt=y,Vt=(function(){var z=Vt,M=Z=>le=>Z(le)>>>0,H=Z=>()=>Z()>>>0;return(z=Object.assign({},z)).vb=M(z.vb),z.Zb=H(z.Zb),z.$b=M(z.$b),z.nc=M(z.nc),z.oc=H(z.oc),z.sc=M(z.sc),z})(),bd.push(Vt.ac),cp=(y=Vt).vb,hp=y.wb,t._OrtInit=y.xb,t._OrtGetLastError=y.yb,t._OrtCreateSessionOptions=y.zb,t._OrtAppendExecutionProvider=y.Ab,t._OrtAddFreeDimensionOverride=y.Bb,t._OrtAddSessionConfigEntry=y.Cb,t._OrtReleaseSessionOptions=y.Db,t._OrtCreateSession=y.Eb,t._OrtReleaseSession=y.Fb,t._OrtGetInputOutputCount=y.Gb,t._OrtGetInputOutputMetadata=y.Hb,t._OrtFree=y.Ib,t._OrtCreateTensor=y.Jb,t._OrtGetTensorData=y.Kb,t._OrtReleaseTensor=y.Lb,t._OrtCreateRunOptions=y.Mb,t._OrtAddRunConfigEntry=y.Nb,t._OrtReleaseRunOptions=y.Ob,t._OrtCreateBinding=y.Pb,t._OrtBindInput=y.Qb,t._OrtBindOutput=y.Rb,t._OrtClearBoundOutputs=y.Sb,t._OrtReleaseBinding=y.Tb,t._OrtRunWithBinding=y.Ub,t._OrtRun=y.Vb,t._OrtEndProfiling=y.Wb,t._JsepOutput=y.Xb,t._JsepGetNodeName=y.Yb,Li=y.Zb,zt=t._free=y._b,Bn=t._malloc=y.$b,ma=y.cc,fp=y.dc,mp=y.ec,gp=y.fc,ga=y.gc,bp=y.hc,yp=y.ic,me=y.jc,Mn=y.kc,_p=y.lc,ce=y.mc,ba=y.nc,fe=y.oc,wp=y.pc,ya=y.qc,vp=y.rc,xp=y.sc,$p=y.tc,_a=y.uc,Tp=y.vc,Ip=y.wc,Sp=y.xc,Op=y.yc,Ep=y.zc,Ap=y.Ac,Pp=y.Bc,kp=y.Cc,Dp=y.Dc,Cp=y.Ec,Np=y.Fc,zp=y.Gc,Rp=y.Hc,Bp=y.Ic,Mp=y.Jc,Fp=y.Kc,jp=y.Lc,Lp=y.Mc,Up=y.Nc,Vp=y.Oc,qp=y.Pc,Gp=y.Qc,Wp=y.Sc,Hp=y.Tc,Kp=y.cd,Xp=y.dd,Zp=y.id,Yp=y.nd,Jp=y.od,Qp=y.pd,ec=y.qd,tc=y.rd,rc=y.sd,nc=y.td,ic=y.ud,oc=y.zd,ac=y.Zd,sc=y._d,uc=y.$d,lc=y.ae,h=T,Vt}var g,w=we();return t.instantiateWasm?new Promise(y=>{t.instantiateWasm(w,(T,A)=>{y(f(T,A))})}):u?f(new WebAssembly.Instance(h,we()),h):(F??=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",s):s+"ort-wasm-simd-threaded.jsep.wasm":new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href,g=await(async function(y){var T=F;if(!c&&!k(T))try{var A=fetch(T,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(A,y)}catch(z){E(`wasm streaming compile failed: ${z}`),E("falling back to ArrayBuffer instantiation")}return(async function(z,M){try{var H=await(async function(Z){if(!c)try{var le=await p(Z);return new Uint8Array(le)}catch{}if(Z==F&&c)Z=new Uint8Array(c);else{if(!a)throw"both async and sync fetching of the wasm failed";Z=a(Z)}return Z})(z);return await WebAssembly.instantiate(H,M)}catch(Z){E(`failed to asynchronously prepare wasm: ${Z}`),be(Z)}})(T,y)})(w),f(g.instance,g.module))}class Ve{name="ExitStatus";constructor(g){this.message=`Program terminated with exit(${g})`,this.status=g}}var Ae=f=>{f.terminate(),f.onmessage=()=>{}},je=[],ot=0,vr=null,Pi=f=>{Yt.length==0&&(vd(),wd(Yt[0]));var g=Yt.pop();if(!g)return 6;zn.push(g),xr[f.Uc]=g,g.Uc=f.Uc;var w={Vc:"run",Pd:f.Od,ed:f.ed,Uc:f.Uc};return g.postMessage(w,f.md),0},Zt=0,Be=(f,g,...w)=>{var y,T=16*w.length,A=fe(),z=ba(T),M=z>>>3;for(y of w)typeof y=="bigint"?((I(),W)[M++>>>0]=1n,(I(),W)[M++>>>0]=y):((I(),W)[M++>>>0]=0n,(I(),X)[M++>>>0]=y);return f=mp(f,0,T,z,g),ce(A),f};function Qo(f){if(u)return Be(0,1,f);if(m=f,!(0<Zt)){for(var g of zn)Ae(g);for(g of Yt)Ae(g);Yt=[],zn=[],xr={},P=!0}r(0,new Ve(f))}function gd(f){if(u)return Be(1,0,f);ea(f)}var ea=f=>{if(m=f,u)throw gd(f),"unwind";Qo(f)},Yt=[],zn=[],bd=[],xr={},yd=f=>{var g=f.Uc;delete xr[g],Yt.push(f),zn.splice(zn.indexOf(f),1),f.Uc=0,gp(g)};function _d(){bd.forEach(f=>f())}var wd=f=>new Promise(g=>{f.onmessage=T=>{var A=T.data;if(T=A.Vc,A.bd&&A.bd!=Li()){var z=xr[A.bd];z?z.postMessage(A,A.md):E(`Internal error! Worker sent a message "${T}" to target pthread ${A.bd}, but that thread no longer exists!`)}else T==="checkMailbox"?zi():T==="spawnThread"?Pi(A):T==="cleanupThread"?Ni(()=>{yd(xr[A.Qd])}):T==="loaded"?(f.loaded=!0,g(f)):A.target==="setimmediate"?f.postMessage(A):T==="uncaughtException"?f.onerror(A.error):T==="callHandler"?t[A.yd](...A.args):T&&E(`worker sent an unknown command ${T}`)},f.onerror=T=>{throw E(`worker sent an error! ${T.filename}:${T.lineno}: ${T.message}`),T};var w,y=[];for(w of[])t.propertyIsEnumerable(w)&&y.push(w);f.postMessage({Vc:"load",Ad:y,Rd:Jt,Sd:h})});function vd(){var f=new Worker((()=>{let g=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new g("ort.all.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});Yt.push(f)}var Jt,b$=(f,g)=>{Zt=0,f=_a(f,g),0<Zt?m=f:ga(f)},ki=[],Di=0;function y$(f){var g=new ta(f>>>=0);return(I(),ee)[g.Wc+12>>>0]==0&&(xd(g,!0),Di--),$d(g,!1),ki.push(g),xp(f)}var pn=0,_$=()=>{me(0,0);var f=ki.pop();wp(f.gd),pn=0};function xd(f,g){g=g?1:0,(I(),ee)[f.Wc+12>>>0]=g}function $d(f,g){g=g?1:0,(I(),ee)[f.Wc+13>>>0]=g}class ta{constructor(g){this.gd=g,this.Wc=g-24}}var ra=f=>{var g=pn;if(!g)return Mn(0),0;var w=new ta(g);(I(),N)[w.Wc+16>>>2>>>0]=g;var y=(I(),N)[w.Wc+4>>>2>>>0];if(!y)return Mn(0),g;for(var T of f){if(T===0||T===y)break;if(vp(T,y,w.Wc+16))return Mn(T),g}return Mn(y),g};function w$(){return ra([])}function v$(f){return ra([f>>>0])}function x$(f,g,w,y){return ra([f>>>0,g>>>0,w>>>0,y>>>0])}var $$=()=>{var f=ki.pop();f||be("no exception to throw");var g=f.gd;throw(I(),ee)[f.Wc+13>>>0]==0&&(ki.push(f),$d(f,!0),xd(f,!1),Di++),ya(g),pn=g};function T$(f,g,w){var y=new ta(f>>>=0);throw g>>>=0,w>>>=0,(I(),N)[y.Wc+16>>>2>>>0]=0,(I(),N)[y.Wc+4>>>2>>>0]=g,(I(),N)[y.Wc+8>>>2>>>0]=w,ya(f),Di++,pn=f}var I$=()=>Di;function Td(f,g,w,y){return u?Be(2,1,f,g,w,y):Id(f,g,w,y)}function Id(f,g,w,y){if(f>>>=0,g>>>=0,w>>>=0,y>>>=0,!globalThis.SharedArrayBuffer)return 6;var T=[];return u&&T.length===0?Td(f,g,w,y):(f={Od:w,Uc:f,ed:y,md:T},u?(f.Vc="spawnThread",postMessage(f,T),0):Pi(f))}function S$(f){throw pn||=f>>>0,pn}var Sd=globalThis.TextDecoder&&new TextDecoder,Od=(f,g,w,y)=>{if(w=g+w,y)return w;for(;f[g]&&!(g>=w);)++g;return g},Ed=(f,g=0,w,y)=>{if(16<(w=Od(f,g>>>=0,w,y))-g&&f.buffer&&Sd)return Sd.decode(f.buffer instanceof ArrayBuffer?f.subarray(g,w):f.slice(g,w));for(y="";g<w;){var T=f[g++];if(128&T){var A=63&f[g++];if((224&T)==192)y+=String.fromCharCode((31&T)<<6|A);else{var z=63&f[g++];65536>(T=(240&T)==224?(15&T)<<12|A<<6|z:(7&T)<<18|A<<12|z<<6|63&f[g++])?y+=String.fromCharCode(T):(T-=65536,y+=String.fromCharCode(55296|T>>10,56320|1023&T))}}else y+=String.fromCharCode(T)}return y},He=(f,g,w)=>(f>>>=0)?Ed((I(),V),f,g,w):"";function Ad(f,g,w){return u?Be(3,1,f,g,w):0}function Pd(f,g){if(u)return Be(4,1,f,g)}function kd(f,g){if(u)return Be(5,1,f,g)}function Dd(f,g,w){if(u)return Be(6,1,f,g,w)}function Cd(f,g,w){return u?Be(7,1,f,g,w):0}function Nd(f,g){if(u)return Be(8,1,f,g)}function zd(f,g,w){if(u)return Be(9,1,f,g,w)}function Rd(f,g,w,y){if(u)return Be(10,1,f,g,w,y)}function Bd(f,g,w,y){if(u)return Be(11,1,f,g,w,y)}function Md(f,g,w,y){if(u)return Be(12,1,f,g,w,y)}function Fd(f){if(u)return Be(13,1,f)}function jd(f,g){if(u)return Be(14,1,f,g)}function Ld(f,g,w){if(u)return Be(15,1,f,g,w)}var O$=()=>be(""),Ct=f=>{f>>>=0;for(var g="";;){var w=(I(),V)[f++>>>0];if(!w)return g;g+=String.fromCharCode(w)}},na={},ia={},E$={},cn=class extends Error{constructor(f){super(f),this.name="BindingError"}};function Ut(f,g,w={}){return(function(y,T,A={}){var z=T.name;if(!y)throw new cn(`type "${z}" must have a positive integer typeid pointer`);if(ia.hasOwnProperty(y)){if(A.Bd)return;throw new cn(`Cannot register type '${z}' twice`)}ia[y]=T,delete E$[y],na.hasOwnProperty(y)&&(T=na[y],delete na[y],T.forEach(M=>M()))})(f,g,w)}var Ud=(f,g,w)=>{switch(g){case 1:return w?y=>(I(),ee)[y>>>0]:y=>(I(),V)[y>>>0];case 2:return w?y=>(I(),D)[y>>>1>>>0]:y=>(I(),se)[y>>>1>>>0];case 4:return w?y=>(I(),v)[y>>>2>>>0]:y=>(I(),N)[y>>>2>>>0];case 8:return w?y=>(I(),W)[y>>>3>>>0]:y=>(I(),te)[y>>>3>>>0];default:throw new TypeError(`invalid integer width (${g}): ${f}`)}};function A$(f,g,w,y,T){f>>>=0,w>>>=0,g=Ct(g>>>0);let A=z=>z;if(y=y===0n){let z=8*w;A=M=>BigInt.asUintN(z,M),T=A(T)}Ut(f,{name:g,Rc:A,Yc:(z,M)=>(typeof M=="number"&&(M=BigInt(M)),M),Xc:Ud(g,w,!y),Zc:null})}function P$(f,g,w,y){Ut(f>>>=0,{name:g=Ct(g>>>0),Rc:function(T){return!!T},Yc:function(T,A){return A?w:y},Xc:function(T){return this.Rc((I(),V)[T>>>0])},Zc:null})}var Vd=[],$r=[0,1,,1,null,1,!0,1,!1,1];function oa(f){9<(f>>>=0)&&--$r[f+1]===0&&($r[f]=void 0,Vd.push(f))}var ft=f=>{if(!f)throw new cn(`Cannot use deleted val. handle = ${f}`);return $r[f]},xt=f=>{switch(f){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let g=Vd.pop()||$r.length;return $r[g]=f,$r[g+1]=1,g}};function aa(f){return this.Rc((I(),N)[f>>>2>>>0])}var k$={name:"emscripten::val",Rc:f=>{var g=ft(f);return oa(f),g},Yc:(f,g)=>xt(g),Xc:aa,Zc:null};function D$(f){return Ut(f>>>0,k$)}var C$=(f,g)=>{switch(g){case 4:return function(w){return this.Rc((I(),L)[w>>>2>>>0])};case 8:return function(w){return this.Rc((I(),X)[w>>>3>>>0])};default:throw new TypeError(`invalid float width (${g}): ${f}`)}};function N$(f,g,w){w>>>=0,Ut(f>>>=0,{name:g=Ct(g>>>0),Rc:y=>y,Yc:(y,T)=>T,Xc:C$(g,w),Zc:null})}function z$(f,g,w,y,T){f>>>=0,w>>>=0,g=Ct(g>>>0);let A=M=>M;if(y===0){var z=32-8*w;A=M=>M<<z>>>z,T=A(T)}Ut(f,{name:g,Rc:A,Yc:(M,H)=>H,Xc:Ud(g,w,y!==0),Zc:null})}function R$(f,g,w){function y(A){var z=(I(),N)[A>>>2>>>0];return A=(I(),N)[A+4>>>2>>>0],new T((I(),ee).buffer,A,z)}var T=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][g];Ut(f>>>=0,{name:w=Ct(w>>>0),Rc:y,Xc:y},{Bd:!0})}var Qt=(f,g,w)=>{var y=(I(),V);if(g>>>=0,0<w){var T=g;w=g+w-1;for(var A=0;A<f.length;++A){var z=f.codePointAt(A);if(127>=z){if(g>=w)break;y[g++>>>0]=z}else if(2047>=z){if(g+1>=w)break;y[g++>>>0]=192|z>>6,y[g++>>>0]=128|63&z}else if(65535>=z){if(g+2>=w)break;y[g++>>>0]=224|z>>12,y[g++>>>0]=128|z>>6&63,y[g++>>>0]=128|63&z}else{if(g+3>=w)break;y[g++>>>0]=240|z>>18,y[g++>>>0]=128|z>>12&63,y[g++>>>0]=128|z>>6&63,y[g++>>>0]=128|63&z,A++}}y[g>>>0]=0,f=g-T}else f=0;return f},Ci=f=>{for(var g=0,w=0;w<f.length;++w){var y=f.charCodeAt(w);127>=y?g++:2047>=y?g+=2:55296<=y&&57343>=y?(g+=4,++w):g+=3}return g};function B$(f,g){Ut(f>>>=0,{name:g=Ct(g>>>0),Rc(w){var y=(I(),N)[w>>>2>>>0];return y=He(w+4,y,!0),zt(w),y},Yc(w,y){y instanceof ArrayBuffer&&(y=new Uint8Array(y));var T=typeof y=="string";if(!(T||ArrayBuffer.isView(y)&&y.BYTES_PER_ELEMENT==1))throw new cn("Cannot pass non-string to std::string");var A=T?Ci(y):y.length,z=Bn(4+A+1),M=z+4;return(I(),N)[z>>>2>>>0]=A,T?Qt(y,M,A+1):(I(),V).set(y,M>>>0),w!==null&&w.push(zt,z),z},Xc:aa,Zc(w){zt(w)}})}var qd=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,M$=(f,g,w)=>{if(f>>>=1,16<(g=Od((I(),se),f,g/2,w))-f&&qd)return qd.decode((I(),se).slice(f,g));for(w="";f<g;++f){var y=(I(),se)[f>>>0];w+=String.fromCharCode(y)}return w},F$=(f,g,w)=>{if(w??=2147483647,2>w)return 0;var y=g;w=(w-=2)<2*f.length?w/2:f.length;for(var T=0;T<w;++T){var A=f.charCodeAt(T);(I(),D)[g>>>1>>>0]=A,g+=2}return(I(),D)[g>>>1>>>0]=0,g-y},j$=f=>2*f.length,L$=(f,g,w)=>{var y="";f>>>=2;for(var T=0;!(T>=g/4);T++){var A=(I(),N)[f+T>>>0];if(!A&&!w)break;y+=String.fromCodePoint(A)}return y},U$=(f,g,w)=>{if(g>>>=0,w??=2147483647,4>w)return 0;var y=g;w=y+w-4;for(var T=0;T<f.length;++T){var A=f.codePointAt(T);if(65535<A&&T++,(I(),v)[g>>>2>>>0]=A,(g+=4)+4>w)break}return(I(),v)[g>>>2>>>0]=0,g-y},V$=f=>{for(var g=0,w=0;w<f.length;++w)65535<f.codePointAt(w)&&w++,g+=4;return g};function q$(f,g,w){if(f>>>=0,g>>>=0,w=Ct(w>>>=0),g===2)var y=M$,T=F$,A=j$;else y=L$,T=U$,A=V$;Ut(f,{name:w,Rc:z=>{var M=(I(),N)[z>>>2>>>0];return M=y(z+4,M*g,!0),zt(z),M},Yc:(z,M)=>{if(typeof M!="string")throw new cn(`Cannot pass non-string to C++ string type ${w}`);var H=A(M),Z=Bn(4+H+g);return(I(),N)[Z>>>2>>>0]=H/g,T(M,Z+4,H+g),z!==null&&z.push(zt,Z),Z},Xc:aa,Zc(z){zt(z)}})}function G$(f,g){Ut(f>>>=0,{Cd:!0,name:g=Ct(g>>>0),Rc:()=>{},Yc:()=>{}})}function W$(f){ma(f>>>0,!o,1,!n,131072,!1),_d()}var Ni=f=>{if(!P)try{if(f(),!(0<Zt))try{u?Li()&&ga(m):ea(m)}catch(g){g instanceof Ve||g=="unwind"||r(0,g)}}catch(g){g instanceof Ve||g=="unwind"||r(0,g)}},H$=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function sa(f){f>>>=0,H$||(Atomics.waitAsync((I(),v),f>>>2,f).value.then(zi),f+=128,Atomics.store((I(),v),f>>>2,1))}var zi=()=>Ni(()=>{var f=Li();f&&(sa(f),yp())});function K$(f,g){(f>>>=0)==g>>>0?setTimeout(zi):u?postMessage({bd:f,Vc:"checkMailbox"}):(f=xr[f])&&f.postMessage({Vc:"checkMailbox"})}var ua=[];function X$(f,g,w,y,T){for(g>>>=0,T>>>=0,ua.length=0,w=T>>>3,y=T+y>>>3;w<y;){var A;A=(I(),W)[w++>>>0]?(I(),W)[w++>>>0]:(I(),X)[w++>>>0],ua.push(A)}return(g?wa[g]:jT[f])(...ua)}var Z$=()=>{Zt=0};function Y$(f){f>>>=0,u?postMessage({Vc:"cleanupThread",Qd:f}):yd(xr[f])}function J$(f){}var Ri=f=>{try{f()}catch(g){be(g)}};function Q$(f){var g=(...w)=>{Bi.push(f);try{return f(...w)}finally{P||(Bi.pop(),Nt&&er===1&&Bi.length===0&&(er=0,Zt+=1,Ri(sc),typeof Fibers<"u"&&Fibers.de()))}};return Hd.set(f,g),g}var er=0,Nt=null,Gd=0,Bi=[],la=new Map,Wd=new Map,Hd=new Map,eT=0,da=null,tT=[],Kd=f=>(function(g){if(!P){if(er===0){var w=!1,y=!1;g((T=0)=>{if(!P&&(Gd=T,w=!0,y)){er=2,Ri(()=>uc(Nt)),typeof MainLoop<"u"&&MainLoop.xd&&MainLoop.resume(),T=!1;try{var A=(function(){var H=(I(),v)[Nt+8>>>2>>>0];return H=Wd.get(H),H=Hd.get(H),--Zt,H()})()}catch(H){A=H,T=!0}var z=!1;if(!Nt){var M=da;M&&(da=null,(T?M.reject:M.resolve)(A),z=!0)}if(T&&!z)throw A}}),y=!0,w||(er=1,Nt=(function(){var T=Bn(65548),A=T+12;if((I(),N)[T>>>2>>>0]=A,(I(),N)[T+4>>>2>>>0]=A+65536,A=Bi[0],!la.has(A)){var z=eT++;la.set(A,z),Wd.set(z,A)}return A=la.get(A),(I(),v)[T+8>>>2>>>0]=A,T})(),typeof MainLoop<"u"&&MainLoop.xd&&MainLoop.pause(),Ri(()=>ac(Nt)))}else er===2?(er=0,Ri(lc),zt(Nt),Nt=null,tT.forEach(Ni)):be(`invalid state: ${er}`);return Gd}})(g=>{f().then(g)});function rT(f){return f>>>=0,Kd(async()=>{var g=await ft(f);return xt(g)})}var pa=[],nT=f=>{var g=pa.length;return pa.push(f),g},iT=(f,g)=>{for(var w=Array(f),y=0;y<f;++y){var T=y,A=(I(),N)[g+4*y>>>2>>>0],z=ia[A];if(z===void 0)throw f=`parameter ${y}`,A=cp(A),g=Ct(A),zt(A),new cn(`${f} has unknown type ${g}`);w[T]=z}return w},oT=(f,g,w)=>{var y=[];return f=f(y,w),y.length&&((I(),N)[g>>>2>>>0]=xt(y)),f},aT={},Mi=f=>{var g=aT[f];return g===void 0?Ct(f):g};function sT(f,g,w){var[y,...T]=iT(f,g>>>0);g=y.Yc.bind(y);var A=T.map(H=>H.Xc.bind(H));f--;var z={toValue:ft};switch(f=A.map((H,Z)=>{var le=`argFromPtr${Z}`;return z[le]=H,`${le}(args${Z?"+"+8*Z:""})`}),w){case 0:var M="toValue(handle)";break;case 2:M="new (toValue(handle))";break;case 3:M="";break;case 1:z.getStringOrSymbol=Mi,M="toValue(handle)[getStringOrSymbol(methodName)]"}return M+=`(${f})`,y.Cd||(z.toReturnWire=g,z.emval_returnValue=oT,M=`return emval_returnValue(toReturnWire, destructorsRef, ${M})`),M=`return function (handle, methodName, destructorsRef, args) {
  ${M}
  }`,w=new Function(Object.keys(z),M)(...Object.values(z)),M=`methodCaller<(${T.map(H=>H.name)}) => ${y.name}>`,nT(Object.defineProperty(w,"name",{value:M}))}function uT(f,g){return g>>>=0,(f=ft(f>>>0))==ft(g)}function lT(f){return(f>>>=0)?(f=Mi(f),xt(globalThis[f])):xt(globalThis)}function dT(f){return f=Mi(f>>>0),xt(t[f])}function pT(f,g){return g>>>=0,f=ft(f>>>0),g=ft(g),xt(f[g])}function cT(f){9<(f>>>=0)&&($r[f+1]+=1)}function Xd(f,g,w,y,T){return pa[f>>>0](g>>>0,w>>>0,y>>>0,T>>>0)}function hT(f,g,w,y,T){return Xd(f>>>0,g>>>0,w>>>0,y>>>0,T>>>0)}function fT(){return xt([])}function mT(f){f=ft(f>>>0);for(var g=Array(f.length),w=0;w<f.length;w++)g[w]=f[w];return xt(g)}function gT(f){return xt(Mi(f>>>0))}function bT(){return xt({})}function yT(f){for(var g=ft(f>>>=0);g.length;){var w=g.pop();g.pop()(w)}oa(f)}function _T(f,g,w){g>>>=0,w>>>=0,f=ft(f>>>0),g=ft(g),w=ft(w),f[g]=w}function wT(f,g){f=-9007199254740992>f||9007199254740992<f?NaN:Number(f),g>>>=0,f=new Date(1e3*f),(I(),v)[g>>>2>>>0]=f.getUTCSeconds(),(I(),v)[g+4>>>2>>>0]=f.getUTCMinutes(),(I(),v)[g+8>>>2>>>0]=f.getUTCHours(),(I(),v)[g+12>>>2>>>0]=f.getUTCDate(),(I(),v)[g+16>>>2>>>0]=f.getUTCMonth(),(I(),v)[g+20>>>2>>>0]=f.getUTCFullYear()-1900,(I(),v)[g+24>>>2>>>0]=f.getUTCDay(),f=(f.getTime()-Date.UTC(f.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(I(),v)[g+28>>>2>>>0]=f}var Zd=f=>f%4==0&&(f%100!=0||f%400==0),Yd=[0,31,60,91,121,152,182,213,244,274,305,335],Jd=[0,31,59,90,120,151,181,212,243,273,304,334];function vT(f,g){f=-9007199254740992>f||9007199254740992<f?NaN:Number(f),g>>>=0,f=new Date(1e3*f),(I(),v)[g>>>2>>>0]=f.getSeconds(),(I(),v)[g+4>>>2>>>0]=f.getMinutes(),(I(),v)[g+8>>>2>>>0]=f.getHours(),(I(),v)[g+12>>>2>>>0]=f.getDate(),(I(),v)[g+16>>>2>>>0]=f.getMonth(),(I(),v)[g+20>>>2>>>0]=f.getFullYear()-1900,(I(),v)[g+24>>>2>>>0]=f.getDay();var w=(Zd(f.getFullYear())?Yd:Jd)[f.getMonth()]+f.getDate()-1|0;(I(),v)[g+28>>>2>>>0]=w,(I(),v)[g+36>>>2>>>0]=-60*f.getTimezoneOffset(),w=new Date(f.getFullYear(),6,1).getTimezoneOffset();var y=new Date(f.getFullYear(),0,1).getTimezoneOffset();f=0|(w!=y&&f.getTimezoneOffset()==Math.min(y,w)),(I(),v)[g+32>>>2>>>0]=f}function xT(f){f>>>=0;var g=new Date((I(),v)[f+20>>>2>>>0]+1900,(I(),v)[f+16>>>2>>>0],(I(),v)[f+12>>>2>>>0],(I(),v)[f+8>>>2>>>0],(I(),v)[f+4>>>2>>>0],(I(),v)[f>>>2>>>0],0),w=(I(),v)[f+32>>>2>>>0],y=g.getTimezoneOffset(),T=new Date(g.getFullYear(),6,1).getTimezoneOffset(),A=new Date(g.getFullYear(),0,1).getTimezoneOffset(),z=Math.min(A,T);return 0>w?(I(),v)[f+32>>>2>>>0]=+(T!=A&&z==y):0<w!=(z==y)&&(T=Math.max(A,T),g.setTime(g.getTime()+6e4*((0<w?z:T)-y))),(I(),v)[f+24>>>2>>>0]=g.getDay(),w=(Zd(g.getFullYear())?Yd:Jd)[g.getMonth()]+g.getDate()-1|0,(I(),v)[f+28>>>2>>>0]=w,(I(),v)[f>>>2>>>0]=g.getSeconds(),(I(),v)[f+4>>>2>>>0]=g.getMinutes(),(I(),v)[f+8>>>2>>>0]=g.getHours(),(I(),v)[f+12>>>2>>>0]=g.getDate(),(I(),v)[f+16>>>2>>>0]=g.getMonth(),(I(),v)[f+20>>>2>>>0]=g.getYear(),f=g.getTime(),BigInt(isNaN(f)?-1:f/1e3)}function Qd(f,g,w,y,T,A,z){return u?Be(16,1,f,g,w,y,T,A,z):-52}function ep(f,g,w,y,T,A){if(u)return Be(17,1,f,g,w,y,T,A)}var Rn={},$T=()=>performance.timeOrigin+performance.now();function tp(f,g){if(u)return Be(18,1,f,g);if(Rn[f]&&(clearTimeout(Rn[f].id),delete Rn[f]),!g)return 0;var w=setTimeout(()=>{delete Rn[f],Ni(()=>bp(f,performance.timeOrigin+performance.now()))},g);return Rn[f]={id:w,ce:g},0}function TT(f,g,w,y){f>>>=0,g>>>=0,w>>>=0,y>>>=0;var T=new Date().getFullYear(),A=new Date(T,0,1).getTimezoneOffset();T=new Date(T,6,1).getTimezoneOffset();var z=Math.max(A,T);(I(),N)[f>>>2>>>0]=60*z,(I(),v)[g>>>2>>>0]=+(A!=T),f=(g=M=>{var H=Math.abs(M);return`UTC${0<=M?"-":"+"}${String(Math.floor(H/60)).padStart(2,"0")}${String(H%60).padStart(2,"0")}`})(A),g=g(T),T<A?(Qt(f,w,17),Qt(g,y,17)):(Qt(f,y,17),Qt(g,w,17))}var IT=()=>Date.now(),ST=1;function OT(f,g,w){if(w>>>=0,!(0<=f&&3>=f))return 28;if(f===0)f=Date.now();else{if(!ST)return 52;f=performance.timeOrigin+performance.now()}return f=Math.round(1e6*f),(I(),W)[w>>>3>>>0]=BigInt(f),0}var ca=[],rp=(f,g)=>{ca.length=0;for(var w;w=(I(),V)[f++>>>0];){var y=w!=105;g+=(y&=w!=112)&&g%8?4:0,ca.push(w==112?(I(),N)[g>>>2>>>0]:w==106?(I(),W)[g>>>3>>>0]:w==105?(I(),v)[g>>>2>>>0]:(I(),X)[g>>>3>>>0]),g+=y?8:4}return ca};function ET(f,g,w){return f>>>=0,g=rp(g>>>0,w>>>0),wa[f](...g)}function AT(f,g,w){return f>>>=0,g=rp(g>>>0,w>>>0),wa[f](...g)}var PT=()=>{};function kT(f,g){return E(He(f>>>0,g>>>0))}var DT=()=>{throw Zt+=1,"unwind"};function CT(){return 4294901760}var NT=()=>navigator.hardwareConcurrency,Tr={},Fi=f=>{var g;return(g=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(f))?+g[1]:(g=/:(\d+):\d+(?:\)|$)/.exec(f))?2147483648|+g[1]:0},np=f=>{for(var g of f)(f=Fi(g))&&(Tr[f]=g)};function zT(){var f=Error().stack.toString().split(`
`);return f[0]=="Error"&&f.shift(),np(f),Tr.kd=Fi(f[3]),Tr.Md=f,Tr.kd}function ji(f){if(!(f=Tr[f>>>0]))return 0;var g;if(g=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(f))f=g[1];else if(g=/^\s+at (.*) \(.*\)$/.exec(f))f=g[1];else{if(!(g=/^(.+?)@/.exec(f)))return 0;f=g[1]}zt(ji.ld??0),g=Ci(f)+1;var w=Bn(g);return w&&Qt(f,w,g),ji.ld=w,ji.ld}function RT(f){f>>>=0;var g=(I(),V).length;if(f<=g||4294901760<f)return!1;for(var w=1;4>=w;w*=2){var y=g*(1+.2/w);y=Math.min(y,f+100663296);e:{y=(Math.min(4294901760,65536*Math.ceil(Math.max(f,y)/65536))-Jt.buffer.byteLength+65535)/65536|0;try{Jt.grow(y),K();var T=1;break e}catch{}T=void 0}if(T)return!0}return!1}function BT(f,g,w){if(f>>>=0,g>>>=0,Tr.kd==f)var y=Tr.Md;else(y=Error().stack.toString().split(`
`))[0]=="Error"&&y.shift(),np(y);for(var T=3;y[T]&&Fi(y[T])!=f;)++T;for(f=0;f<w&&y[f+T];++f)(I(),v)[g+4*f>>>2>>>0]=Fi(y[f+T]);return f}var ha,fa={},ip=()=>{if(!ha){var f,g={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(f in fa)fa[f]===void 0?delete g[f]:g[f]=fa[f];var w=[];for(f in g)w.push(`${f}=${g[f]}`);ha=w}return ha};function op(f,g){if(u)return Be(19,1,f,g);f>>>=0,g>>>=0;var w,y=0,T=0;for(w of ip()){var A=g+y;(I(),N)[f+T>>>2>>>0]=A,y+=Qt(w,A,1/0)+1,T+=4}return 0}function ap(f,g){if(u)return Be(20,1,f,g);f>>>=0,g>>>=0;var w=ip();for(var y of((I(),N)[f>>>2>>>0]=w.length,f=0,w))f+=Ci(y)+1;return(I(),N)[g>>>2>>>0]=f,0}function sp(f){return u?Be(21,1,f):52}function up(f,g,w,y,T){return u?Be(22,1,f,g,w,y,T):52}function lp(f,g,w,y){return u?Be(23,1,f,g,w,y):52}function dp(f,g,w,y){return u?Be(24,1,f,g,w,y):70}var MT=[null,[],[]];function pp(f,g,w,y){if(u)return Be(25,1,f,g,w,y);g>>>=0,w>>>=0,y>>>=0;for(var T=0,A=0;A<w;A++){var z=(I(),N)[g>>>2>>>0],M=(I(),N)[g+4>>>2>>>0];g+=8;for(var H=0;H<M;H++){var Z=f,le=(I(),V)[z+H>>>0],xe=MT[Z];le===0||le===10?((Z===1?O:E)(Ed(xe)),xe.length=0):xe.push(le)}T+=M}return(I(),N)[y>>>2>>>0]=T,0}function FT(f){return f>>>0}u||(function(){for(var f=t.numThreads-1;f--;)vd();je.push(async()=>{var g=(async function(){if(!u)return Promise.all(Yt.map(wd))})();ot++,await g,--ot==0&&vr&&(g=vr,vr=null,g())})})(),u||(Jt=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),K()),t.wasmBinary&&(c=t.wasmBinary),t.stackSave=()=>fe(),t.stackRestore=f=>ce(f),t.stackAlloc=f=>ba(f),t.setValue=function(f,g,w="i8"){switch(w.endsWith("*")&&(w="*"),w){case"i1":case"i8":(I(),ee)[f>>>0]=g;break;case"i16":(I(),D)[f>>>1>>>0]=g;break;case"i32":(I(),v)[f>>>2>>>0]=g;break;case"i64":(I(),W)[f>>>3>>>0]=BigInt(g);break;case"float":(I(),L)[f>>>2>>>0]=g;break;case"double":(I(),X)[f>>>3>>>0]=g;break;case"*":(I(),N)[f>>>2>>>0]=g;break;default:be(`invalid type for setValue: ${w}`)}},t.getValue=function(f,g="i8"){switch(g.endsWith("*")&&(g="*"),g){case"i1":case"i8":return(I(),ee)[f>>>0];case"i16":return(I(),D)[f>>>1>>>0];case"i32":return(I(),v)[f>>>2>>>0];case"i64":return(I(),W)[f>>>3>>>0];case"float":return(I(),L)[f>>>2>>>0];case"double":return(I(),X)[f>>>3>>>0];case"*":return(I(),N)[f>>>2>>>0];default:be(`invalid type for getValue: ${g}`)}},t.UTF8ToString=He,t.stringToUTF8=Qt,t.lengthBytesUTF8=Ci;var cp,hp,Li,zt,Bn,ma,fp,mp,gp,ga,bp,yp,me,Mn,_p,ce,ba,fe,wp,ya,vp,xp,$p,_a,Tp,Ip,Sp,Op,Ep,Ap,Pp,kp,Dp,Cp,Np,zp,Rp,Bp,Mp,Fp,jp,Lp,Up,Vp,qp,Gp,Wp,Hp,Kp,Xp,Zp,Yp,Jp,Qp,ec,tc,rc,nc,ic,oc,ac,sc,uc,lc,Vt,jT=[Qo,gd,Td,Ad,Pd,kd,Dd,Cd,Nd,zd,Rd,Bd,Md,Fd,jd,Ld,Qd,ep,tp,op,ap,sp,up,lp,dp,pp],wa={1086876:(f,g,w,y,T)=>{if(t===void 0||!t.ad)return 1;if((f=He(Number(f>>>0))).startsWith("./")&&(f=f.substring(2)),!(f=t.ad.get(f)))return 2;if(g=Number(g>>>0),w=Number(w>>>0),y=Number(y>>>0),g+w>f.byteLength)return 3;try{let A=f.subarray(g,g+w);switch(T){case 0:(I(),V).set(A,y>>>0);break;case 1:t.Td?t.Td(y,A):t.Ld(y,A);break;default:return 4}return 0}catch{return 4}},1087700:(f,g,w)=>{t.wd(f,(I(),V).subarray(g>>>0,g+w>>>0))},1087764:()=>t.Vd(),1087806:f=>{t.vd(f)},1087843:()=>{t.Ed()},1087874:()=>{t.Fd()},1087903:()=>{t.Jd()},1087928:f=>t.Dd(f),1087961:f=>t.Hd(f),1087993:(f,g,w)=>{t.jd(Number(f),Number(g),Number(w),!0)},1088056:(f,g,w)=>{t.jd(Number(f),Number(g),Number(w))},1088113:()=>typeof wasmOffsetConverter<"u",1088170:f=>{t.bc("Abs",f,void 0)},1088221:f=>{t.bc("Neg",f,void 0)},1088272:f=>{t.bc("Floor",f,void 0)},1088325:f=>{t.bc("Ceil",f,void 0)},1088377:f=>{t.bc("Reciprocal",f,void 0)},1088435:f=>{t.bc("Sqrt",f,void 0)},1088487:f=>{t.bc("Exp",f,void 0)},1088538:f=>{t.bc("Erf",f,void 0)},1088589:f=>{t.bc("Sigmoid",f,void 0)},1088644:(f,g,w)=>{t.bc("HardSigmoid",f,{alpha:g,beta:w})},1088723:f=>{t.bc("HardSwish",f,void 0)},1088780:f=>{t.bc("Log",f,void 0)},1088831:f=>{t.bc("Sin",f,void 0)},1088882:f=>{t.bc("Cos",f,void 0)},1088933:f=>{t.bc("Tan",f,void 0)},1088984:f=>{t.bc("Asin",f,void 0)},1089036:f=>{t.bc("Acos",f,void 0)},1089088:f=>{t.bc("Atan",f,void 0)},1089140:f=>{t.bc("Sinh",f,void 0)},1089192:f=>{t.bc("Cosh",f,void 0)},1089244:f=>{t.bc("Asinh",f,void 0)},1089297:f=>{t.bc("Acosh",f,void 0)},1089350:f=>{t.bc("Atanh",f,void 0)},1089403:f=>{t.bc("Tanh",f,void 0)},1089455:f=>{t.bc("Not",f,void 0)},1089506:(f,g,w)=>{t.bc("Clip",f,{min:g,max:w})},1089575:f=>{t.bc("Clip",f,void 0)},1089627:(f,g)=>{t.bc("Elu",f,{alpha:g})},1089685:f=>{t.bc("Gelu",f,void 0)},1089737:f=>{t.bc("Relu",f,void 0)},1089789:(f,g)=>{t.bc("LeakyRelu",f,{alpha:g})},1089853:(f,g)=>{t.bc("ThresholdedRelu",f,{alpha:g})},1089923:(f,g)=>{t.bc("Cast",f,{to:g})},1089981:f=>{t.bc("Add",f,void 0)},1090032:f=>{t.bc("Sub",f,void 0)},1090083:f=>{t.bc("Mul",f,void 0)},1090134:f=>{t.bc("Div",f,void 0)},1090185:f=>{t.bc("Pow",f,void 0)},1090236:f=>{t.bc("Equal",f,void 0)},1090289:f=>{t.bc("Greater",f,void 0)},1090344:f=>{t.bc("GreaterOrEqual",f,void 0)},1090406:f=>{t.bc("Less",f,void 0)},1090458:f=>{t.bc("LessOrEqual",f,void 0)},1090517:(f,g,w,y,T)=>{t.bc("ReduceMean",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1090692:(f,g,w,y,T)=>{t.bc("ReduceMax",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1090866:(f,g,w,y,T)=>{t.bc("ReduceMin",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091040:(f,g,w,y,T)=>{t.bc("ReduceProd",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091215:(f,g,w,y,T)=>{t.bc("ReduceSum",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091389:(f,g,w,y,T)=>{t.bc("ReduceL1",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091562:(f,g,w,y,T)=>{t.bc("ReduceL2",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091735:(f,g,w,y,T)=>{t.bc("ReduceLogSum",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091912:(f,g,w,y,T)=>{t.bc("ReduceSumSquare",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1092092:(f,g,w,y,T)=>{t.bc("ReduceLogSumExp",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1092272:f=>{t.bc("Where",f,void 0)},1092325:(f,g,w)=>{t.bc("Transpose",f,{perm:g?Array.from((I(),v).subarray(Number(g)>>>0,Number(w)>>>0)):[]})},1092449:(f,g,w,y)=>{t.bc("DepthToSpace",f,{blocksize:g,mode:He(w),format:y?"NHWC":"NCHW"})},1092582:(f,g,w,y)=>{t.bc("DepthToSpace",f,{blocksize:g,mode:He(w),format:y?"NHWC":"NCHW"})},1092715:(f,g,w,y)=>{t.bc("DFT",f,{axis:g,inverse:w,onesided:y})},1092807:(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re,tr)=>{t.bc("ConvTranspose",f,{format:H?"NHWC":"NCHW",autoPad:g,dilations:[w],group:y,kernelShape:[T],pads:[A,z],strides:[M],wIsConst:()=>!!(I(),ee)[Z>>>0],outputPadding:le?Array.from((I(),v).subarray(Number(le)>>>0,Number(xe)>>>0)):[],outputShape:De?Array.from((I(),v).subarray(Number(De)>>>0,Number(Re)>>>0)):[],activation:He(tr)})},1093240:(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re)=>{t.bc("ConvTranspose",f,{format:M?"NHWC":"NCHW",autoPad:g,dilations:Array.from((I(),v).subarray(Number(w)>>>0,(Number(w)>>>0)+2>>>0)),group:y,kernelShape:Array.from((I(),v).subarray(Number(T)>>>0,(Number(T)>>>0)+2>>>0)),pads:Array.from((I(),v).subarray(Number(A)>>>0,(Number(A)>>>0)+4>>>0)),strides:Array.from((I(),v).subarray(Number(z)>>>0,(Number(z)>>>0)+2>>>0)),wIsConst:()=>!!(I(),ee)[H>>>0],outputPadding:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(le)>>>0)):[],outputShape:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[],activation:He(Re)})},1093901:(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re,tr)=>{t.bc("ConvTranspose",f,{format:H?"NHWC":"NCHW",autoPad:g,dilations:[w],group:y,kernelShape:[T],pads:[A,z],strides:[M],wIsConst:()=>!!(I(),ee)[Z>>>0],outputPadding:le?Array.from((I(),v).subarray(Number(le)>>>0,Number(xe)>>>0)):[],outputShape:De?Array.from((I(),v).subarray(Number(De)>>>0,Number(Re)>>>0)):[],activation:He(tr)})},1094334:(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re)=>{t.bc("ConvTranspose",f,{format:M?"NHWC":"NCHW",autoPad:g,dilations:Array.from((I(),v).subarray(Number(w)>>>0,(Number(w)>>>0)+2>>>0)),group:y,kernelShape:Array.from((I(),v).subarray(Number(T)>>>0,(Number(T)>>>0)+2>>>0)),pads:Array.from((I(),v).subarray(Number(A)>>>0,(Number(A)>>>0)+4>>>0)),strides:Array.from((I(),v).subarray(Number(z)>>>0,(Number(z)>>>0)+2>>>0)),wIsConst:()=>!!(I(),ee)[H>>>0],outputPadding:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(le)>>>0)):[],outputShape:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[],activation:He(Re)})},1094995:(f,g)=>{t.bc("GlobalAveragePool",f,{format:g?"NHWC":"NCHW"})},1095086:(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re)=>{t.bc("AveragePool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:w,count_include_pad:y,storage_order:T,dilations:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:M?Array.from((I(),v).subarray(Number(M)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(le)>>>0)):[],strides:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[]})},1095565:(f,g)=>{t.bc("GlobalAveragePool",f,{format:g?"NHWC":"NCHW"})},1095656:(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re)=>{t.bc("AveragePool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:w,count_include_pad:y,storage_order:T,dilations:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:M?Array.from((I(),v).subarray(Number(M)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(le)>>>0)):[],strides:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[]})},1096135:(f,g)=>{t.bc("GlobalMaxPool",f,{format:g?"NHWC":"NCHW"})},1096222:(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re)=>{t.bc("MaxPool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:w,count_include_pad:y,storage_order:T,dilations:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:M?Array.from((I(),v).subarray(Number(M)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(le)>>>0)):[],strides:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[]})},1096697:(f,g)=>{t.bc("GlobalMaxPool",f,{format:g?"NHWC":"NCHW"})},1096784:(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re)=>{t.bc("MaxPool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:w,count_include_pad:y,storage_order:T,dilations:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:M?Array.from((I(),v).subarray(Number(M)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(le)>>>0)):[],strides:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[]})},1097259:(f,g,w,y,T)=>{t.bc("Gemm",f,{alpha:g,beta:w,transA:y,transB:T})},1097363:f=>{t.bc("MatMul",f,void 0)},1097417:(f,g,w,y)=>{t.bc("ArgMax",f,{keepDims:!!g,selectLastIndex:!!w,axis:y})},1097525:(f,g,w,y)=>{t.bc("ArgMin",f,{keepDims:!!g,selectLastIndex:!!w,axis:y})},1097633:(f,g)=>{t.bc("Softmax",f,{axis:g})},1097696:(f,g)=>{t.bc("Concat",f,{axis:g})},1097756:(f,g,w,y,T)=>{t.bc("Split",f,{axis:g,numOutputs:w,splitSizes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1097912:f=>{t.bc("Expand",f,void 0)},1097966:(f,g)=>{t.bc("Gather",f,{axis:Number(g)})},1098037:(f,g)=>{t.bc("GatherElements",f,{axis:Number(g)})},1098116:(f,g)=>{t.bc("GatherND",f,{batch_dims:Number(g)})},1098195:(f,g,w,y,T,A,z,M,H,Z,le)=>{t.bc("Resize",f,{antialias:g,axes:w?Array.from((I(),v).subarray(Number(w)>>>0,Number(y)>>>0)):[],coordinateTransformMode:He(T),cubicCoeffA:A,excludeOutside:z,extrapolationValue:M,keepAspectRatioPolicy:He(H),mode:He(Z),nearestMode:He(le)})},1098557:(f,g,w,y,T,A,z)=>{t.bc("Slice",f,{starts:g?Array.from((I(),v).subarray(Number(g)>>>0,Number(w)>>>0)):[],ends:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[],axes:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[]})},1098821:f=>{t.bc("Tile",f,void 0)},1098873:(f,g,w)=>{t.bc("InstanceNormalization",f,{epsilon:g,format:w?"NHWC":"NCHW"})},1098987:(f,g,w)=>{t.bc("InstanceNormalization",f,{epsilon:g,format:w?"NHWC":"NCHW"})},1099101:f=>{t.bc("Range",f,void 0)},1099154:(f,g)=>{t.bc("Einsum",f,{equation:He(g)})},1099235:(f,g,w,y,T)=>{t.bc("Pad",f,{mode:g,value:w,pads:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1099378:(f,g,w,y,T,A)=>{t.bc("BatchNormalization",f,{epsilon:g,momentum:w,spatial:!!T,trainingMode:!!y,format:A?"NHWC":"NCHW"})},1099547:(f,g,w,y,T,A)=>{t.bc("BatchNormalization",f,{epsilon:g,momentum:w,spatial:!!T,trainingMode:!!y,format:A?"NHWC":"NCHW"})},1099716:(f,g,w)=>{t.bc("CumSum",f,{exclusive:Number(g),reverse:Number(w)})},1099813:(f,g,w)=>{t.bc("DequantizeLinear",f,{axis:g,blockSize:w})},1099903:(f,g,w,y,T)=>{t.bc("GridSample",f,{align_corners:g,mode:He(w),padding_mode:He(y),format:T?"NHWC":"NCHW"})},1100073:(f,g,w,y,T)=>{t.bc("GridSample",f,{align_corners:g,mode:He(w),padding_mode:He(y),format:T?"NHWC":"NCHW"})},1100243:(f,g)=>{t.bc("ScatterND",f,{reduction:He(g)})},1100328:(f,g,w,y,T,A,z,M,H)=>{t.bc("Attention",f,{numHeads:g,isUnidirectional:w,maskFilterValue:y,scale:T,doRotary:A,qkvHiddenSizes:z?Array.from((I(),v).subarray(Number(M)>>>0,Number(M)+z>>>0)):[],pastPresentShareBuffer:!!H})},1100600:f=>{t.bc("BiasAdd",f,void 0)},1100655:f=>{t.bc("BiasSplitGelu",f,void 0)},1100716:f=>{t.bc("FastGelu",f,void 0)},1100772:(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re,tr,va)=>{t.bc("Conv",f,{format:xe?"NHWC":"NCHW",auto_pad:g,dilations:w?Array.from((I(),v).subarray(Number(w)>>>0,Number(y)>>>0)):[],group:T,kernel_shape:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[],pads:M?Array.from((I(),v).subarray(Number(M)>>>0,Number(H)>>>0)):[],strides:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(le)>>>0)):[],w_is_const:()=>!!(I(),ee)[Number(De)>>>0],activation:He(Re),activation_params:tr?Array.from((I(),L).subarray(Number(tr)>>>0,Number(va)>>>0)):[]})},1101356:f=>{t.bc("Gelu",f,void 0)},1101408:(f,g,w,y,T,A,z,M,H)=>{t.bc("GroupQueryAttention",f,{numHeads:g,kvNumHeads:w,scale:y,softcap:T,doRotary:A,rotaryInterleaved:z,smoothSoftmax:M,localWindowSize:H})},1101625:(f,g,w,y)=>{t.bc("LayerNormalization",f,{axis:g,epsilon:w,simplified:!!y})},1101736:(f,g,w,y)=>{t.bc("LayerNormalization",f,{axis:g,epsilon:w,simplified:!!y})},1101847:(f,g,w,y,T,A)=>{t.bc("MatMulNBits",f,{k:g,n:w,accuracyLevel:y,bits:T,blockSize:A})},1101974:(f,g,w,y,T,A)=>{t.bc("MultiHeadAttention",f,{numHeads:g,isUnidirectional:w,maskFilterValue:y,scale:T,doRotary:A})},1102133:(f,g)=>{t.bc("QuickGelu",f,{alpha:g})},1102197:(f,g,w,y,T)=>{t.bc("RotaryEmbedding",f,{interleaved:!!g,numHeads:w,rotaryEmbeddingDim:y,scale:T})},1102336:(f,g,w)=>{t.bc("SkipLayerNormalization",f,{epsilon:g,simplified:!!w})},1102438:(f,g,w)=>{t.bc("SkipLayerNormalization",f,{epsilon:g,simplified:!!w})},1102540:(f,g,w,y)=>{t.bc("GatherBlockQuantized",f,{gatherAxis:g,quantizeAxis:w,blockSize:y})},1102661:f=>{t.Id(f)},1102695:(f,g)=>t.Kd(Number(f),Number(g),t.$c.Nd,t.$c.errors)};function LT(f,g,w){return Kd(async()=>{await t.Gd(Number(f),Number(g),Number(w))})}function UT(){return typeof wasmOffsetConverter<"u"}function VT(f,g,w,y){var T=fe();try{return kp(f,g,w,y)}catch(A){if(ce(T),A!==A+0)throw A;me(1,0)}}function qT(f,g,w){var y=fe();try{return Op(f,g,w)}catch(T){if(ce(y),T!==T+0)throw T;me(1,0)}}function GT(f){var g=fe();try{Tp(f)}catch(w){if(ce(g),w!==w+0)throw w;me(1,0)}}function WT(f,g){var w=fe();try{return _a(f,g)}catch(y){if(ce(w),y!==y+0)throw y;me(1,0)}}function HT(f,g,w){var y=fe();try{$p(f,g,w)}catch(T){if(ce(y),T!==T+0)throw T;me(1,0)}}function KT(f,g){var w=fe();try{Dp(f,g)}catch(y){if(ce(w),y!==y+0)throw y;me(1,0)}}function XT(f,g,w,y,T,A,z){var M=fe();try{return Ap(f,g,w,y,T,A,z)}catch(H){if(ce(M),H!==H+0)throw H;me(1,0)}}function ZT(f,g,w,y,T,A){var z=fe();try{Ip(f,g,w,y,T,A)}catch(M){if(ce(z),M!==M+0)throw M;me(1,0)}}function YT(f,g,w,y){var T=fe();try{Pp(f,g,w,y)}catch(A){if(ce(T),A!==A+0)throw A;me(1,0)}}function JT(f,g,w,y,T){var A=fe();try{Sp(f,g,w,y,T)}catch(z){if(ce(A),z!==z+0)throw z;me(1,0)}}function QT(f,g,w,y,T,A,z){var M=fe();try{Np(f,g,w,y,T,A,z)}catch(H){if(ce(M),H!==H+0)throw H;me(1,0)}}function e3(f,g,w,y,T,A,z){var M=fe();try{zp(f,g,w,y,T,A,z)}catch(H){if(ce(M),H!==H+0)throw H;me(1,0)}}function t3(f,g,w,y,T,A,z,M){var H=fe();try{Fp(f,g,w,y,T,A,z,M)}catch(Z){if(ce(H),Z!==Z+0)throw Z;me(1,0)}}function r3(f,g,w,y,T){var A=fe();try{return Cp(f,g,w,y,T)}catch(z){if(ce(A),z!==z+0)throw z;me(1,0)}}function n3(f,g,w){var y=fe();try{return jp(f,g,w)}catch(T){if(ce(y),T!==T+0)throw T;me(1,0)}}function i3(f,g,w,y,T,A,z,M){var H=fe();try{Lp(f,g,w,y,T,A,z,M)}catch(Z){if(ce(H),Z!==Z+0)throw Z;me(1,0)}}function o3(f,g,w,y,T,A,z,M,H,Z,le,xe){var De=fe();try{Rp(f,g,w,y,T,A,z,M,H,Z,le,xe)}catch(Re){if(ce(De),Re!==Re+0)throw Re;me(1,0)}}function a3(f,g,w){var y=fe();try{return Up(f,g,w)}catch(T){if(ce(y),T!==T+0)throw T;return me(1,0),0n}}function s3(f,g,w,y,T,A,z,M,H){var Z=fe();try{Ep(f,g,w,y,T,A,z,M,H)}catch(le){if(ce(Z),le!==le+0)throw le;me(1,0)}}function u3(f){var g=fe();try{return Vp(f)}catch(w){if(ce(g),w!==w+0)throw w;me(1,0)}}function l3(f,g){var w=fe();try{return oc(f,g)}catch(y){if(ce(w),y!==y+0)throw y;return me(1,0),0n}}function d3(f,g,w,y){var T=fe();try{return qp(f,g,w,y)}catch(A){if(ce(T),A!==A+0)throw A;me(1,0)}}function p3(f){var g=fe();try{return Gp(f)}catch(w){if(ce(g),w!==w+0)throw w;return me(1,0),0n}}function c3(f,g,w,y){var T=fe();try{return Yp(f,g,w,y)}catch(A){if(ce(T),A!==A+0)throw A;me(1,0)}}function h3(f,g,w,y,T){var A=fe();try{return Jp(f,g,w,y,T)}catch(z){if(ce(A),z!==z+0)throw z;me(1,0)}}function f3(f,g,w,y,T,A){var z=fe();try{return Qp(f,g,w,y,T,A)}catch(M){if(ce(z),M!==M+0)throw M;me(1,0)}}function m3(f,g,w,y,T,A){var z=fe();try{return Bp(f,g,w,y,T,A)}catch(M){if(ce(z),M!==M+0)throw M;me(1,0)}}function g3(f,g,w,y,T,A){var z=fe();try{return ec(f,g,w,y,T,A)}catch(M){if(ce(z),M!==M+0)throw M;me(1,0)}}function b3(f,g,w,y,T,A,z,M){var H=fe();try{return Mp(f,g,w,y,T,A,z,M)}catch(Z){if(ce(H),Z!==Z+0)throw Z;me(1,0)}}function y3(f,g,w,y,T){var A=fe();try{return tc(f,g,w,y,T)}catch(z){if(ce(A),z!==z+0)throw z;return me(1,0),0n}}function _3(f,g,w,y){var T=fe();try{return rc(f,g,w,y)}catch(A){if(ce(T),A!==A+0)throw A;me(1,0)}}function w3(f,g,w,y){var T=fe();try{return nc(f,g,w,y)}catch(A){if(ce(T),A!==A+0)throw A;me(1,0)}}function v3(f,g,w,y,T,A,z,M,H,Z,le,xe){var De=fe();try{return ic(f,g,w,y,T,A,z,M,H,Z,le,xe)}catch(Re){if(ce(De),Re!==Re+0)throw Re;me(1,0)}}function x3(f,g,w,y,T,A,z,M,H,Z,le){var xe=fe();try{Xp(f,g,w,y,T,A,z,M,H,Z,le)}catch(De){if(ce(xe),De!==De+0)throw De;me(1,0)}}function $3(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re,tr,va){var O3=fe();try{Zp(f,g,w,y,T,A,z,M,H,Z,le,xe,De,Re,tr,va)}catch(xa){if(ce(O3),xa!==xa+0)throw xa;me(1,0)}}function T3(f,g,w){var y=fe();try{return Wp(f,g,w)}catch(T){if(ce(y),T!==T+0)throw T;me(1,0)}}function I3(f,g,w){var y=fe();try{return Hp(f,g,w)}catch(T){if(ce(y),T!==T+0)throw T;me(1,0)}}function S3(f,g,w,y){var T=fe();try{Kp(f,g,w,y)}catch(A){if(ce(T),A!==A+0)throw A;me(1,0)}}function Ui(){if(0<ot)vr=Ui;else if(u)b?.(t),q();else{for(var f=je;0<f.length;)f.shift()(t);0<ot?vr=Ui:(t.calledRun=!0,P||(q(),b?.(t)))}}return u||(Vt=await ye(),Ui()),t.PTR_SIZE=4,J?t:new Promise((f,g)=>{b=f,x=g})}var b1,Pf,oE=C(()=>{"use strict";b1=Af,Pf=globalThis.self?.name?.startsWith("em-pthread"),Pf&&Af()}),is,Gu,kf,ut,y1,Ki,Df,Cf,os,Nf,as,_1,ss,w1,yl=C(()=>{"use strict";bl(),is=typeof location>"u"?void 0:location.origin,Gu=import.meta.url>"file:"&&import.meta.url<"file;",kf=()=>{if(Gu){let e=URL;return new URL(new e("ort.all.bundle.min.mjs",import.meta.url).href,is).href}return import.meta.url},ut=kf(),y1=()=>{if(ut&&!ut.startsWith("blob:"))return ut.substring(0,ut.lastIndexOf("/")+1)},Ki=(e,t)=>{try{let n=t??ut;return(n?new URL(e,n):new URL(e)).origin===is}catch{return!1}},Df=(e,t)=>{let n=t??ut;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},Cf=(e,t)=>`${t??"./"}${e}`,os=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Nf=async e=>(await import(e)).default,as=(iE(),wn(f1)).default,_1=async()=>{if(!ut)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Ki(ut))return[void 0,as()];let e=await os(ut);return[e,as(e)]},ss=(oE(),wn(g1)).default,w1=async(e,t,n,o)=>{let u=ss&&!(e||t);if(u)if(ut)u=Ki(ut)||o&&!n;else if(o&&!n)u=!0;else throw new Error("cannot determine the script source URL.");if(u)return[void 0,ss];{let l="ort-wasm-simd-threaded.jsep.mjs",d=e??Df(l,t),p=n&&d&&!Ki(d,t),a=p?await os(d):d??Cf(l,t);return[p?a:void 0,await Nf(a)]}}}),us,Xi,Wn,ls,zf,Rf,Bf,_l,ze,on=C(()=>{"use strict";yl(),Xi=!1,Wn=!1,ls=!1,zf=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Rf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Bf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},_l=async e=>{if(Xi)return Promise.resolve();if(Wn)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(ls)throw new Error("previous call to 'initializeWebAssembly()' failed.");Wn=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Bf())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Rf())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let o=zf();n>1&&!o&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+n+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=n=1);let u=e.wasmPaths,l=typeof u=="string"?u:void 0,d=u?.mjs,p=d?.href??d,a=u?.wasm,r=a?.href??a,i=e.wasmBinary,[s,c]=await w1(p,l,n>1,!!i||!!r),h=!1,m=[];if(t>0&&m.push(new Promise(b=>{setTimeout(()=>{h=!0,b()},t)})),m.push(new Promise((b,x)=>{let $={numThreads:n};if(i)$.wasmBinary=i,$.locateFile=_=>_;else if(r||l)$.locateFile=_=>r??l+_;else if(p&&p.indexOf("blob:")!==0)$.locateFile=_=>new URL(_,p).href;else if(s){let _=y1();_&&($.locateFile=S=>_+S)}c($).then(_=>{Wn=!1,Xi=!0,us=_,b(),s&&URL.revokeObjectURL(s)},_=>{Wn=!1,ls=!0,x(_)})})),await Promise.race(m),h)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ze=()=>{if(Xi&&us)return us;throw new Error("WebAssembly is not initialized yet.")}}),At,bo,Ee,wl=C(()=>{"use strict";on(),At=(e,t)=>{let n=ze(),o=n.lengthBytesUTF8(e)+1,u=n._malloc(o);return n.stringToUTF8(e,u,o),t.push(u),u},bo=(e,t,n,o)=>{if(typeof e=="object"&&e!==null){if(n.has(e))throw new Error("Circular reference in options");n.add(e)}Object.entries(e).forEach(([u,l])=>{let d=t?t+u:u;if(typeof l=="object")bo(l,d+".",n,o);else if(typeof l=="string"||typeof l=="number")o(d,l.toString());else if(typeof l=="boolean")o(d,l?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof l}`)})},Ee=e=>{let t=ze(),n=t.stackSave();try{let o=t.PTR_SIZE,u=t.stackAlloc(2*o);t._OrtGetLastError(u,u+o);let l=Number(t.getValue(u,o===4?"i32":"i64")),d=t.getValue(u+o,"*"),p=d?t.UTF8ToString(d):"";throw new Error(`${e} ERROR_CODE: ${l}, ERROR_MESSAGE: ${p}`)}finally{t.stackRestore(n)}}}),v1,aE=C(()=>{"use strict";on(),wl(),v1=e=>{let t=ze(),n=0,o=[],u=e||{};try{if(e?.logSeverityLevel===void 0)u.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)u.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(u.terminate=!1);let l=0;return e?.tag!==void 0&&(l=At(e.tag,o)),n=t._OrtCreateRunOptions(u.logSeverityLevel,u.logVerbosityLevel,!!u.terminate,l),n===0&&Ee("Can't create run options."),e?.extra!==void 0&&bo(e.extra,"",new WeakSet,(d,p)=>{let a=At(d,o),r=At(p,o);t._OrtAddRunConfigEntry(n,a,r)!==0&&Ee(`Can't set a run config entry: ${d} - ${p}.`)}),[n,o]}catch(l){throw n!==0&&t._OrtReleaseRunOptions(n),o.forEach(d=>t._free(d)),l}}}),Mf,Ff,jf,Er,Lf,x1,sE=C(()=>{"use strict";on(),wl(),Mf=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Ff=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},jf=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(n=>(typeof n=="string"?n:n.name)==="webgpu")&&(e.enableMemPattern=!1)},Er=(e,t,n,o)=>{let u=At(t,o),l=At(n,o);ze()._OrtAddSessionConfigEntry(e,u,l)!==0&&Ee(`Can't set a session config entry: ${t} - ${n}.`)},Lf=async(e,t,n)=>{let o=t.executionProviders;for(let u of o){let l=typeof u=="string"?u:u.name,d=[];switch(l){case"webnn":if(l="WEBNN",Er(e,"session.disable_quant_qdq","1",n),Er(e,"session.disable_qdq_constant_folding","1",n),typeof u!="string"){let s=u?.deviceType;s&&Er(e,"deviceType",s,n)}break;case"webgpu":if(l="JS",typeof u!="string"){let s=u;if(s?.preferredLayout){if(s.preferredLayout!=="NCHW"&&s.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${s.preferredLayout}`);Er(e,"preferredLayout",s.preferredLayout,n)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${l}`)}let p=At(l,n),a=d.length,r=0,i=0;if(a>0){r=ze()._malloc(a*ze().PTR_SIZE),n.push(r),i=ze()._malloc(a*ze().PTR_SIZE),n.push(i);for(let s=0;s<a;s++)ze().setValue(r+s*ze().PTR_SIZE,d[s][0],"*"),ze().setValue(i+s*ze().PTR_SIZE,d[s][1],"*")}await ze()._OrtAppendExecutionProvider(e,p,r,i,a)!==0&&Ee(`Can't append execution provider: ${l}.`)}},x1=async e=>{let t=ze(),n=0,o=[],u=e||{};jf(u);try{let l=Mf(u.graphOptimizationLevel??"all"),d=Ff(u.executionMode??"sequential"),p=typeof u.logId=="string"?At(u.logId,o):0,a=u.logSeverityLevel??2;if(!Number.isInteger(a)||a<0||a>4)throw new Error(`log severity level is not valid: ${a}`);let r=u.logVerbosityLevel??0;if(!Number.isInteger(r)||r<0||r>4)throw new Error(`log verbosity level is not valid: ${r}`);let i=typeof u.optimizedModelFilePath=="string"?At(u.optimizedModelFilePath,o):0;if(n=t._OrtCreateSessionOptions(l,!!u.enableCpuMemArena,!!u.enableMemPattern,d,!!u.enableProfiling,0,p,a,r,i),n===0&&Ee("Can't create session options."),u.executionProviders&&await Lf(n,u,o),u.enableGraphCapture!==void 0){if(typeof u.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${u.enableGraphCapture}`);Er(n,"enableGraphCapture",u.enableGraphCapture.toString(),o)}if(u.freeDimensionOverrides)for(let[s,c]of Object.entries(u.freeDimensionOverrides)){if(typeof s!="string")throw new Error(`free dimension override name must be a string: ${s}`);if(typeof c!="number"||!Number.isInteger(c)||c<0)throw new Error(`free dimension override value must be a non-negative integer: ${c}`);let h=At(s,o);t._OrtAddFreeDimensionOverride(n,h,c)!==0&&Ee(`Can't set a free dimension override: ${s} - ${c}.`)}return u.extra!==void 0&&bo(u.extra,"",new WeakSet,(s,c)=>{Er(n,s,c,o)}),[n,o]}catch(l){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&Ee("Can't release session options."),o.forEach(d=>t._free(d)),l}}}),Hr,Ht,Kr,ko,yo,vl,xl,Wu,oe=C(()=>{"use strict";Hr=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Ht=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Kr=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],o=typeof t=="number"?t:t.reduce((u,l)=>u*l,1);return n>0?Math.ceil(o*n):void 0},ko=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},yo=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},vl=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",xl=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Wu=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),$l,$1=C(()=>{"use strict";bl(),$l=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let n=t.headers.get("Content-Length"),o=n?parseInt(n,10):0;if(o<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let u=t.body.getReader(),l;try{l=new ArrayBuffer(o)}catch(p){if(p instanceof RangeError){let a=Math.ceil(o/65536);l=new WebAssembly.Memory({initial:a,maximum:a}).buffer}else throw p}let d=0;for(;;){let{done:p,value:a}=await u.read();if(p)break;let r=a.byteLength;new Uint8Array(l,d,r).set(a),d+=r}return new Uint8Array(l,0,o)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Uf,Vf,qf,Gf,Tl,Wf,ve,Xt=C(()=>{"use strict";oe(),Uf=["V","I","W","E","F"],Vf=(e,t)=>{console.log(`[${Uf[e]},${new Date().toISOString()}]${t}`)},Tl=(e,t)=>{qf=e,Gf=t},Wf=(e,t)=>{let n=yo(e),o=yo(qf);n>=o&&Vf(n,typeof t=="function"?t():t)},ve=(...e)=>{Gf&&Wf(...e)}}),Hf,xn,R,_o,T1,I1,S1,ae=C(()=>{"use strict";Hf=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},xn=class{static calcShape(e,t,n=!1){let o=e.length,u=t.length;if(o===0)return t;if(u===0)return e;let l=Math.max(e.length,t.length),d=new Array(l);if(n){if(o<2||u<2)return;let p=Hf.calcMatMulShape([e[o-2],e[o-1]],[t[u-2],t[u-1]]);if(p===void 0)return;[d[l-2],d[l-1]]=p}for(let p=n?3:1;p<=l;p++){let a=o-p<0?1:e[o-p],r=u-p<0?1:t[u-p];if(a!==r&&a>1&&r>1)return;let i=Math.max(a,r);if(a&&r)d[l-p]=Math.max(a,r);else{if(i>1)return;d[l-p]=0}}return d}static isValidBroadcast(e,t){let n=e.length,o=t.length;if(n>o)return!1;for(let u=1;u<=n;u++)if(e[n-u]!==1&&e[n-u]!==t[o-u])return!1;return!0}},R=class lo{static size(t){return lo.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,n=4){let o=t.length;if(o===0)return[];let u=new Array(o),l=o-1;for(;l>=0;){if(t[l]%n===0){u[l]=t[l]/n;break}if(n%t[l]!==0)throw new Error("cannot convert shape");u[l]=1,n/=t[l],l--}for(l--;l>=0;l--)u[l]=t[l];return u}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return lo.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return lo.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,o){let u=1;for(let l=n;l<o;l++){if(t[l]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");u*=Number(t[l])}return u}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let o=new Array(n);o[n-1]=1,o[n-2]=t[n-1];for(let u=n-3;u>=0;--u)o[u]=o[u+1]*t[u+1];return o}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(o=>this.normalizeAxis(o,n??t.length))}static sortBasedOnPerm(t,n){return n?n.map(o=>t[o]):t.slice().reverse()}static padShape(t,n){let o=t.length;return t.map((u,l)=>u+n[l]+n[l+o])}static areEqual(t,n){return t.length!==n.length?!1:t.every((o,u)=>o===n[u])}},_o=class hr{static adjustPoolAttributes(t,n,o,u,l,d){if(!t&&o.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let p=0;p<n.length-2;p++)p>=o.length?o.push(n[p+2]):o[p]=n[p+2];for(let p=0;p<o.length;p++)if(p<u.length){if(u[p]<0)throw new Error("strides should be greater than or equal to 1")}else u.push(1);for(let p=0;p<o.length;p++)if(p<l.length){if(l[p]<0)throw new Error("dilations should be greater than or equal to 1")}else l.push(1);for(let p=0;p<o.length*2;p++)if(p<d.length){if(d[p]<0)throw new Error("pad should be greater than or equal to 1")}else d.push(0);for(let p=0;p<o.length;p++){if(o[p]<=0)throw new Error("kernel shapes need to be greater than 0");if(d[p]>=o[p]||d[p+o.length]>=o[p])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,o,u,l,d,p){if(p){if(l.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(u.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let a=0;a<t.length-2;a++)hr.adjustPadAndReturnShape(t[a+(d?1:2)],n[a],o[a],u[a],l,a,a+t.length-2,p)}}static computePoolOutputShape(t,n,o,u,l,d,p,a=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let r=[n[0],n[1]];return hr.computeShapeHelper(t,n,r,o,u,l,d,p,a),r}static computeConvOutputShape(t,n,o,u,l,d,p){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let a=[t[0],n[0]];return hr.computeShapeHelper(!1,t,a,o,u,l,d,p),a}static computeShapeHelper(t,n,o,u,l,d,p,a,r=0){if(t)for(let i=0;i<n.length-2;i++)o.push(1);else for(let i=0;i<n.length-2;i++)o.push(hr.adjustPadAndReturnShape(n[i+2],u[i],l[i],d[i],p,i,i+n.length-2,a,r))}static computeOutputSize(t,n,o,u,l){let d=Math.floor(t/n)+1;return l===1&&(d=Math.ceil(t/n)+1,(d-1)*n>=o+u&&(d-=1)),d}static adjustPadAndReturnShape(t,n,o,u,l,d,p,a,r=0){let i=o*(u-1)+1;if(a&&a!=="NOTSET")switch(a){case"VALID":return l[d]=0,l[p]=0,hr.computeOutputSize(t-i,n,t,0,r);case"SAME_LOWER":case"SAME_UPPER":if(o!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let s=(Math.floor((t+n-1)/n)-1)*n+u-t;return l[d]=Math.floor(a==="SAME_LOWER"?(s+1)/2:s/2),l[p]=s-l[d],hr.computeOutputSize(t+l[d]+l[p]-i,n,t,l[d],r)}default:throw new Error("Unsupported AutoPad type")}else return hr.computeOutputSize(t+l[d]+l[p]-i,n,t,l[d],r)}},T1=class{static getShapeOfGemmResult(e,t,n,o,u){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let l,d,p;t?(l=e[1],d=e[0]):(l=e[0],d=e[1]);let a=-1;if(o?(p=n[0],a=1):(p=n[1],a=0),n[a]!==d)throw new Error("dimension mismatch");if(l<=0||p<=0||d<=0)throw new Error("invalid shape specified");if(u&&!xn.isValidBroadcast(u,[l,p]))throw new Error("gemm: invalid bias shape for broadcast");return[l,p,d]}},I1=-34028234663852886e22,S1=34028234663852886e22}),Il,O1=C(()=>{"use strict";oe(),Il=(e,t)=>new(ko(t))(e)}),ds,Kf,ps,Xf,cs,Zf,hs,fs,ms,Yf,E1,uE=C(()=>{"use strict";oe(),Xt(),ds=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Kf=(e,t)=>{if(t==="int32")return e;let n=ds.get(t);if(!n)throw new Error(`WebNN backend does not support data type: ${t}`);let o=n/8;if(e.byteLength%o!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${o}.`);let u=e.byteLength/o,l=new(ko(t))(e.buffer,e.byteOffset,u);switch(t){case"int64":case"uint64":{let d=new Int32Array(u);for(let p=0;p<u;p++){let a=l[p];if(a>2147483647n||a<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");d[p]=Number(a)}return new Uint8Array(d.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&l.some(p=>p>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let d=Int32Array.from(l,Number);return new Uint8Array(d.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},ps=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let n=e.byteLength/4,o=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case"int64":{let u=BigInt64Array.from(o,BigInt);return new Uint8Array(u.buffer)}case"uint64":{if(o.some(l=>l<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let u=BigUint64Array.from(o,BigInt);return new Uint8Array(u.buffer)}case"int8":{if(o.some(l=>l<-128||l>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let u=Int8Array.from(o,Number);return new Uint8Array(u.buffer)}case"uint8":{if(o.some(u=>u<0||u>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(o,Number)}case"uint32":{if(o.some(l=>l<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let u=Uint32Array.from(o,Number);return new Uint8Array(u.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Xf=1,cs=()=>Xf++,Zf=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),hs=(e,t)=>{let n=ds.get(e);if(!n)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((o,u)=>o*u)*n/8):0},fs=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:o,dataType:u,shape:l,fallbackDataType:d}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=o,this.dataType=u,this.tensorShape=l,this.fallbackDataType=d}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return hs(this.dataType,this.tensorShape)}destroy(){ve("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=ps(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}else return new Uint8Array(n).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((o,u)=>o===n[u])}setIsDataConverted(e){this.isDataConverted=e}},ms=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,o){let u=this.tensorManager.getMLContext(e),l=this.tensorManager.getMLOpSupportLimits(e),d;if(!l?.input.dataTypes.includes(t)){if(d=Zf.get(t),!d||!l?.input.dataTypes.includes(d))throw new Error(`WebNN backend does not support data type: ${t}`);ve("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${d}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(u,t,n))return this.wrapper.tensor;if(o){if(this.wrapper.byteLength!==hs(t,n))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let p=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,p,!0,!0,d),o&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Kf(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ve("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?ps(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Yf=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=cs();return this.tensorTrackersById.set(e,new ms(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,o,u){ve("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${o}, copyOld: ${u}}`);let l=this.tensorTrackersById.get(t);if(!l)throw new Error("Tensor not found.");return l.ensureTensor(e,n,o,u)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");n.upload(t)}async download(e,t){ve("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,o){let u=this.getMLContext(e),l=cs(),d=new fs({sessionId:e,context:u,tensor:t,dataType:n,shape:o});return this.tensorTrackersById.set(l,new ms(this,d)),this.externalTensors.add(d),l}async getCachedTensor(e,t,n,o,u,l,d){let p=this.getMLContext(e);for(let[r,i]of this.freeTensors.entries())if(i.canReuseTensor(p,t,n)){ve("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${d?`fallbackDataType: ${d},`:""} shape: ${n}`);let s=this.freeTensors.splice(r,1)[0];return s.sessionId=e,s}ve("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${d?`fallbackDataType: ${d},`:""} shape: ${n}}`);let a=await p.createTensor({dataType:d??t,shape:n,dimensions:n,usage:o,writable:u,readable:l});return new fs({sessionId:e,context:p,tensor:a,dataType:t,shape:n,fallbackDataType:d})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},E1=(...e)=>new Yf(...e)}),Hn,Jf,A1,lE=C(()=>{"use strict";oe(),on(),O1(),uE(),Xt(),Hn=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Jf=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),o=Object.keys(t).sort();return n.length===o.length&&n.every((u,l)=>u===o[l]&&e[u]===t[u])},A1=class{constructor(e){this.tensorManager=E1(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Tl(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ve("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ve("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let n of t)ve("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${n}}`),this.tensorManager.releaseTensorId(n);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let n=this.mlContextCache.findIndex(o=>o.gpuDevice===e);if(n!==-1)return this.mlContextCache[n].mlContext;{let o=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:o}),o}}else if(e===void 0){let n=this.mlContextCache.findIndex(o=>o.options===void 0&&o.gpuDevice===void 0);if(n!==-1)return this.mlContextCache[n].mlContext;{let o=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:o}),o}}let t=this.mlContextCache.findIndex(n=>Jf(n.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:n}),n}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let o=this.mlContextCache.findIndex(u=>u.mlContext===t);o!==-1&&this.mlContextCache.splice(o,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ve("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,o,u){let l=Hn.get(n);if(!l)throw new Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,l,o,u)}async createTemporaryTensor(e,t,n){ve("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let o=Hn.get(t);if(!o)throw new Error(`Unsupported ONNX data type: ${t}`);let u=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,u,o,n,!1);let l=this.temporarySessionTensorIds.get(e);return l?l.push(u):this.temporarySessionTensorIds.set(e,[u]),u}uploadTensor(e,t){if(!ze().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ve("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return Il(n,t)}}registerMLTensor(e,t,n,o){let u=Hn.get(n);if(!u)throw new Error(`Unsupported ONNX data type: ${n}`);let l=this.tensorManager.registerTensor(e,t,u,o);return ve("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${u}, dimensions: ${o}} -> {tensorId: ${l}}`),l}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let o=Hn.get(Hr(t)),u=this.mlOpSupportLimitsBySessionId.get(e);return typeof o>"u"?!1:n?!!u?.input.dataTypes.includes(o):!!u?.output.dataTypes.includes(o)}flush(){}}}),Sl=C(()=>{"use strict"}),gs,Zi,Yi,Qf,em,bs,Hu,tm,P1,dE=C(()=>{"use strict";Xt(),Sl(),gs=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Zi=[],Yi=e=>Math.ceil(Number(e)/16)*16,Qf=e=>{for(let t=0;t<Zi.length;t++){let n=Zi[t];if(e<=n)return n}return Math.ceil(e/16)*16},em=1,bs=()=>em++,Hu=async(e,t,n,o)=>{let u=Yi(n),l=e.device.createBuffer({size:u,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let d=e.getCommandEncoder();e.endComputePass(),d.copyBufferToBuffer(t,0,l,0,u),e.flush(),await l.mapAsync(GPUMapMode.READ);let p=l.getMappedRange();if(o){let a=o();return a.set(new Uint8Array(p,0,n)),a}else return new Uint8Array(p.slice(0,n))}finally{l.destroy()}},tm=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of gs)Zi.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let n=t.buffer,o=t.byteOffset,u=t.byteLength,l=Yi(u),d=this.storageCache.get(e);if(!d)throw new Error("gpu data for uploading does not exist");if(Number(d.originalSize)!==u)throw new Error(`inconsistent data size. gpu data size=${d.originalSize}, data size=${u}`);if(l===u&&o%4===0)this.backend.device.queue.writeBuffer(d.gpuData.buffer,0,n,o,u);else{let p=new Uint8Array(l);p.set(t),this.backend.device.queue.writeBuffer(d.gpuData.buffer,0,p,0,l)}ve("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let n=this.storageCache.get(e);if(!n)throw new Error("source gpu data for memcpy does not exist");let o=this.storageCache.get(t);if(!o)throw new Error("destination gpu data for memcpy does not exist");if(n.originalSize!==o.originalSize)throw new Error("inconsistent source and destination gpu data size");let u=Yi(n.originalSize),l=this.backend.getCommandEncoder();this.backend.endComputePass(),l.copyBufferToBuffer(n.gpuData.buffer,0,o.gpuData.buffer,0,u)}registerExternalBuffer(e,t,n){let o;if(n){if(o=n[0],e===n[1])return ve("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${o}, buffer is the same, skip.`),o;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else o=bs();return this.storageCache.set(o,{gpuData:{id:o,type:0,buffer:e},originalSize:t}),ve("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${o}, registered.`),o}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ve("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=Qf(e),o,u=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,l=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(u||l){let p=(u?this.freeBuffers:this.freeUniformBuffers).get(n);p?p.length>0?o=p.pop():o=this.backend.device.createBuffer({size:n,usage:t}):o=this.backend.device.createBuffer({size:n,usage:t})}else o=this.backend.device.createBuffer({size:n,usage:t});let d={id:bs(),type:0,buffer:o};return this.storageCache.set(d.id,{gpuData:d,originalSize:Number(e)}),ve("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${d.id}`),d}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,n=this.storageCache.get(t);if(!n){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ve("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${n.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(n.gpuData.buffer),n.originalSize}async download(e,t){let n=this.storageCache.get(Number(e));if(!n)throw new Error("data does not exist");await Hu(this.backend,n.gpuData.buffer,n.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=gs.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let n=this.freeBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let n=this.freeUniformBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(n=>{n.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ve("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(n=>{n.gpuData.buffer.destroy()}),this.storageCache=new Map)}},P1=(...e)=>new tm(...e)}),rm,Ie,Ue=C(()=>{"use strict";rm=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Ie=e=>new rm(e)}),$n,Ji,Xe,Ke,ie,Le,Ku,_n,mr,re,Kn,B,Q,k1,Ol,nm,D1,ue=C(()=>{"use strict";oe(),ae(),$n=64,Ji=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Xe=(e,t=1)=>{let n=Ji(e,t);return typeof n=="string"?n:n[0]},Ke=(e,t=1)=>{let n=Ji(e,t);return typeof n=="string"?n:n[1]},ie=(...e)=>{let t=[];return e.forEach(n=>{n.length!==0&&t.push({type:12,data:n},{type:12,data:R.computeStrides(n)})}),t},Le=e=>e%4===0?4:e%2===0?2:1,Ku=(e="f32",t,n="0")=>!t||t===1?`${e}(${n})`:`vec${t}<${e}>(${n})`,_n=(e,t,n)=>e==="f32"?n:t===1?`f32(${n})`:`vec${t}<f32>(${n})`,mr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,re=(e,t,n,o)=>e.startsWith("uniforms.")&&n>4?typeof t=="string"?o==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:o==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:n>1?`${e}[${t}]`:e,Kn=(e,t,n,o,u)=>{let l=typeof n=="number",d=l?n:n.length,p=[...new Array(d).keys()],a=d<2?"u32":d<=4?`vec${d}<u32>`:`array<u32, ${d}>`,r=Ji(t,u),i=typeof r=="string"?r:r[1],s=typeof r=="string"?r:r[0],c={indices:a,value:i,storage:s,tensor:t},h=F=>typeof F=="string"?F:`${F}u`,m={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=l?"uniforms.":"",x=`${b}${e}_shape`,$=`${b}${e}_strides`,_="";for(let F=0;F<d-1;F++)_+=`
    let dim${F} = current / ${re($,F,d)};
    let rest${F} = current % ${re($,F,d)};
    indices[${F}] = dim${F};
    current = rest${F};
    `;_+=`indices[${d-1}] = current;`;let S=d<2?"":`
  fn o2i_${e}(offset: u32) -> ${c.indices} {
    var indices: ${c.indices};
    var current = offset;
    ${_}
    return indices;
  }`,O=F=>(m.offsetToIndices=!0,d<2?F:`o2i_${e}(${F})`),E=[];if(d>=2)for(let F=d-1;F>=0;F--)E.push(`${re($,F,d)} * (indices[${F}])`);let P=d<2?"":`
  fn i2o_${e}(indices: ${c.indices}) -> u32 {
    return ${E.join("+")};
  }`,k=F=>(m.indicesToOffset=!0,d<2?F:`i2o_${e}(${F})`),I=(...F)=>d===0?"0u":`${c.indices}(${F.map(h).join(",")})`,j=(F,J)=>d<2?`${F}`:`${re(F,J,d)}`,G=(F,J,K)=>d<2?`${F}=${K};`:`${re(F,J,d)}=${K};`,ee={},V=(F,J)=>{m.broadcastedIndicesToOffset=!0;let K=`${J.name}broadcastedIndicesTo${e}Offset`;if(K in ee)return`${K}(${F})`;let q=[];for(let be=d-1;be>=0;be--){let we=J.indicesGet("outputIndices",be+J.rank-d);q.push(`${j($,be)} * (${we} % ${j(x,be)})`)}return ee[K]=`fn ${K}(outputIndices: ${J.type.indices}) -> u32 {
             return ${q.length>0?q.join("+"):"0u"};
           }`,`${K}(${F})`},D=(F,J)=>(()=>{if(c.storage===c.value)return`${e}[${F}]=${J};`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`${e}[${F}]=vec2<u32>(u32(${J}), select(0u, 0xFFFFFFFFu, ${J} < 0));`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`${e}[${F}]=vec2<u32>(u32(${J}), 0u);`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`${e}[${F}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${J}));`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),se=F=>(()=>{if(c.storage===c.value)return`${e}[${F}]`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`i32(${e}[${F}].x)`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`u32(${e}[${F}].x)`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${F}] & 0xFFu), bool(${e}[${F}] & 0xFF00u), bool(${e}[${F}] & 0xFF0000u), bool(${e}[${F}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),v=d<2?"":`
  fn get_${e}ByIndices(indices: ${c.indices}) -> ${i} {
    return ${se(`i2o_${e}(indices)`)};
  }`,N=d<2?"":(()=>{let F=p.map(K=>`d${K}: u32`).join(", "),J=p.map(K=>`d${K}`).join(", ");return`
  fn get_${e}(${F}) -> ${i} {
    return get_${e}ByIndices(${I(J)});
  }`})(),L=(...F)=>{if(F.length!==d)throw new Error(`indices length must be ${d}`);let J=F.map(h).join(",");return d===0?se("0u"):d===1?se(J[0]):(m.get=!0,m.getByIndices=!0,m.indicesToOffset=!0,`get_${e}(${J})`)},X=F=>d<2?se(F):(m.getByIndices=!0,m.indicesToOffset=!0,`get_${e}ByIndices(${F})`),W=d<2?"":`
  fn set_${e}ByIndices(indices: ${c.indices}, value: ${i}) {
    ${D(`i2o_${e}(indices)`,"value")}
  }`,te=d<2?"":(()=>{let F=p.map(K=>`d${K}: u32`).join(", "),J=p.map(K=>`d${K}`).join(", ");return`
  fn set_${e}(${F}, value: ${i}) {
    set_${e}ByIndices(${I(J)}, value);
  }`})();return{impl:()=>{let F=[],J=!1;return m.offsetToIndices&&(F.push(S),J=!0),m.indicesToOffset&&(F.push(P),J=!0),m.broadcastedIndicesToOffset&&(Object.values(ee).forEach(K=>F.push(K)),J=!0),m.set&&(F.push(te),J=!0),m.setByIndices&&(F.push(W),J=!0),m.get&&(F.push(N),J=!0),m.getByIndices&&(F.push(v),J=!0),!l&&J&&F.unshift(`const ${x} = ${c.indices}(${n.join(",")});`,`const ${$} = ${c.indices}(${R.computeStrides(n).join(",")});`),F.join(`
`)},type:c,offsetToIndices:O,indicesToOffset:k,broadcastedIndicesToOffset:V,indices:I,indicesGet:j,indicesSet:G,set:(...F)=>{if(F.length!==d+1)throw new Error(`indices length must be ${d}`);let J=F[d];if(typeof J!="string")throw new Error("value must be string");let K=F.slice(0,d).map(h).join(",");return d===0?D("0u",J):d===1?D(K[0],J):(m.set=!0,m.setByIndices=!0,m.indicesToOffset=!0,`set_${e}(${K}, ${J})`)},setByOffset:D,setByIndices:(F,J)=>d<2?D(F,J):(m.setByIndices=!0,m.indicesToOffset=!0,`set_${e}ByIndices(${F}, ${J});`),get:L,getByOffset:se,getByIndices:X,usage:o,name:e,strides:$,shape:x,rank:d}},B=(e,t,n,o=1)=>Kn(e,t,n,"input",o),Q=(e,t,n,o=1)=>Kn(e,t,n,"output",o),k1=(e,t,n)=>Kn(e,t,n,"atomicOutput",1),Ol=(e,t,n,o=1)=>Kn(e,t,n,"internal",o),nm=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=$n){let t=typeof e=="number"?e:e[0],n=typeof e=="number"?1:e[1],o=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||n>this.limits.maxComputeWorkgroupSizeY||o>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${n}, ${o}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*n*o>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${n}, ${o}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let u=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,l=u?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,d=u?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*n*o}u + local_idx;`;return`@compute @workgroup_size(${t}, ${n}, ${o})
  fn main(${l}) {
    ${d}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let n=e.usage==="input"?"read":"read_write",o=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${n}> ${e.name}: array<${o}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,n=1){return this.uniforms.push({name:e,type:t,length:n}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:n,length:o}of this.uniforms)if(o&&o>4)n==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${n}>, ${Math.ceil(o/8)}>`):e.push(`${t}:array<vec4<${n}>, ${Math.ceil(o/4)}>`);else{let u=o==null||o===1?n:`vec${o}<${n}>`;e.push(`${t}:${u}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},D1=(e,t)=>new nm(e,t)}),im,ys,om,am,sm,um,ct,C1,N1,br=C(()=>{"use strict";oe(),ae(),Ue(),ue(),im=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},ys=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),om=(e,t)=>R.sortBasedOnPerm(e,ys(e.length,t)),am=(e,t,n,o)=>{let u=`fn perm(i: ${o.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`;for(let l=0;l<t;++l)u+=`a[${e[l]}]=i[${l}];`;return u+="return a;}"},sm=(e,t)=>{let n=[],o=[];for(let u=0;u<e.length;++u)e[u]!==1&&n.push(e[u]),e[t[u]]!==1&&o.push(t[u]);return{newShape:n,newPerm:o}},um=(e,t)=>{let n=0;for(let o=0;o<e.length;++o)if(t[e[o]]!==1){if(e[o]<n)return!1;n=e[o]}return!0},ct=(e,t)=>{let n=e.dataType,o=e.dims.length,u=ys(o,t),l=om(e.dims,u),d=e.dims,p=l,a=o<2||um(u,e.dims),r;if(a)return r=m=>{let b=B("input",n,d,4),x=Q("output",n,p,4);return`
  ${m.registerUniform("output_size","u32").declareVariables(b,x)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let m=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(m/4)}]}},getShaderSource:r};let{newShape:i,newPerm:s}=sm(e.dims,u),c=R.areEqual(s,[2,3,1]),h=R.areEqual(s,[3,1,2]);if(i.length===2||c||h){d=c?[i[0],i[1]*i[2]]:h?[i[0]*i[1],i[2]]:i,p=[d[1],d[0]];let m=16;return r=b=>{let x=B("a",n,d.length),$=Q("output",n,p.length);return`
  ${b.registerUniform("output_size","u32").declareVariables(x,$)}
  var<workgroup> tile : array<array<${$.type.value}, ${m+1}>, ${m}>;
  ${b.mainStart([m,m,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${m} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${m}u + local_id.x;
    let input_row = workgroup_id_x * ${m}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${x.getByIndices(`${x.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${m}u + local_id.x;
    let output_row = workgroup_id_y * ${m}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${$.setByIndices(`${$.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(p[1]/m),y:Math.ceil(p[0]/m)},programUniforms:[{type:12,data:b},...ie(d,p)]}},getShaderSource:r}}return r=m=>{let b=B("a",n,d.length),x=Q("output",n,p.length);return`
  ${m.registerUniform("output_size","u32").declareVariables(b,x)}

  ${am(u,o,b,x)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let m=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...ie(d,p)]}},getShaderSource:r}},C1=(e,t)=>{im(e.inputs,t.perm),e.compute(ct(e.inputs[0],t.perm))},N1=e=>Ie({perm:e.perm})}),lm,dm,pm,cm,hm,fm,mm,gm,bm,ym,$t,z1,R1,B1,M1,F1,j1,L1,U1,V1,q1,pE=C(()=>{"use strict";oe(),ae(),ue(),El(),br(),lm={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},dm={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},pm={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},cm={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},hm=(e,t)=>{let n=[];for(let o=t-e;o<t;++o)n.push(o);return n},fm=(e,t)=>{let n=[],o=e.length;for(let l=0;l<o;l++)t.indexOf(l)===-1&&n.push(e[l]);let u=t.map(l=>e[l]);return[n,u]},mm=(e,t)=>{let n=e.length+t.length,o=[],u=0;for(let l=0;l<n;l++)t.indexOf(l)===-1?o.push(e[u++]):o.push(1);return o},gm=(e,t)=>{for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0},bm=(e,t)=>{let n=[];if(!gm(e,t)){for(let o=0;o<t;++o)e.indexOf(o)===-1&&n.push(o);e.forEach(o=>n.push(o))}return n},ym=(e,t,n,o,u,l,d)=>{let p=n[0].dims,a=R.size(l),r=R.size(d),i=B("_A",n[0].dataType,p),s=Q("output",u,l),c=64;a===1&&(c=256);let h=`
          var<workgroup> aBestValues : array<f32, ${c}>;
       `,m=b=>`
        ${b.registerUniform("reduceSize","u32").declareVariables(i,s)}
        ${h}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${b.mainStart(c)}

          let outputIndex = global_idx / ${c};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${pm[o]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${c}) {
           let candidate = f32(${i.getByOffset("offset + k")});
           bestValue = ${lm[o]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${c}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${dm[o]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${s.setByOffset("outputIndex",`${o==="mean"?`${s.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${s.type.storage}(${cm[o]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${c}`,inputDependencies:["type"]},getShaderSource:m,getRunData:()=>({outputs:[{dims:l,dataType:u}],dispatchGroup:{x:a},programUniforms:[{type:12,data:r}]})}},$t=(e,t,n,o)=>{let u=e.inputs.length===1?n:Xu(e.inputs,n),l=u.axes;l.length===0&&!u.noopWithEmptyAxes&&(l=e.inputs[0].dims.map((h,m)=>m));let d=R.normalizeAxes(l,e.inputs[0].dims.length),p=d,a=e.inputs[0],r=bm(p,e.inputs[0].dims.length);r.length>0&&(a=e.compute(ct(e.inputs[0],r),{inputs:[0],outputs:[-1]})[0],p=hm(p.length,a.dims.length));let[i,s]=fm(a.dims,p),c=i;u.keepDims&&(c=mm(i,d)),e.compute(ym(t,u.cacheKey,[a],o,e.inputs[0].dataType,c,s),{inputs:[a]})},z1=(e,t)=>{$t(e,"ReduceMeanShared",t,"mean")},R1=(e,t)=>{$t(e,"ReduceL1Shared",t,"l1")},B1=(e,t)=>{$t(e,"ReduceL2Shared",t,"l2")},M1=(e,t)=>{$t(e,"ReduceLogSumExpShared",t,"logSumExp")},F1=(e,t)=>{$t(e,"ReduceMaxShared",t,"max")},j1=(e,t)=>{$t(e,"ReduceMinShared",t,"min")},L1=(e,t)=>{$t(e,"ReduceProdShared",t,"prod")},U1=(e,t)=>{$t(e,"ReduceSumShared",t,"sum")},V1=(e,t)=>{$t(e,"ReduceSumSquareShared",t,"sumSquare")},q1=(e,t)=>{$t(e,"ReduceLogSumShared",t,"logSum")}}),Tt,_m,wo,Xu,It,wm,vm,xm,$m,Tm,Im,Sm,Om,Em,Am,St,G1,W1,H1,K1,X1,Z1,Y1,J1,Q1,ev,El=C(()=>{"use strict";oe(),ae(),Ue(),ue(),pE(),Tt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},_m=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],wo=(e,t,n,o,u,l,d=!1,p=!1)=>{let a=[],r=n[0].dims,i=r.length,s=R.normalizeAxes(u,i),c=!p&&s.length===0;r.forEach((b,x)=>{c||s.indexOf(x)>=0?d&&a.push(1):a.push(b)});let h=a.length,m=R.size(a);return{name:e,shaderCache:t,getShaderSource:b=>{let x=[],$=B("_A",n[0].dataType,i),_=Q("output",l,h),S=o($,_,s),O=S[2];for(let E=0,P=0;E<i;E++)c||s.indexOf(E)>=0?(d&&P++,O=`for(var j${E}: u32 = 0; j${E} < ${r[E]}; j${E}++) {
                  ${S[2].includes("last_index")?`let last_index = j${E};`:""}
                  ${$.indicesSet("input_indices",E,`j${E}`)}
                  ${O}
                }`):(x.push(`${$.indicesSet("input_indices",E,_.indicesGet("output_indices",P))};`),P++);return`

        ${b.registerUniform("output_size","u32").declareVariables($,_)}

        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${$.type.indices};
          let output_indices = ${_.offsetToIndices("global_idx")};

          ${x.join(`
`)}
          ${S[0]}       // init ops for reduce max/min
          ${S[1]}
          ${O}
          ${S[3]}
          ${S.length===4?_.setByOffset("global_idx","value"):S.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:a,dataType:l}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...ie(r,a)]})}},Xu=(e,t)=>{let n=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(o=>n.push(Number(o))),Ie({axes:n,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},It=(e,t,n,o)=>{let u=e.inputs,l=u.length===1?n:Xu(u,n);e.compute(wo(t,{hint:l.cacheKey,inputDependencies:["rank"]},[u[0]],l.noopWithEmptyAxes&&l.axes.length===0?_m:o,l.axes,u[0].dataType,l.keepDims,l.noopWithEmptyAxes),{inputs:[0]})},wm=(e,t)=>{Tt(e.inputs),It(e,"ReduceLogSum",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,"value = log(value);"])},vm=(e,t)=>{Tt(e.inputs),It(e,"ReduceL1",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += abs(${n.getByIndices("input_indices")});`,""])},xm=(e,t)=>{Tt(e.inputs),It(e,"ReduceL2",t,(n,o)=>[`var t = ${o.type.value}(0); var value = ${o.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},$m=(e,t)=>{Tt(e.inputs),It(e,"ReduceLogSumExp",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += exp(${n.getByIndices("input_indices")});`,"value = log(value);"])},Tm=(e,t)=>{Tt(e.inputs),It(e,"ReduceMax",t,(n,o,u)=>{let l=[];for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(n.indicesSet("input_indices",d,0));return[`${l.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = max(value, ${n.getByIndices("input_indices")});`,""]})},Im=(e,t)=>{Tt(e.inputs),It(e,"ReduceMean",t,(n,o,u)=>{let l=1;for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&(l*=e.inputs[0].dims[d]);return["var sum = f32(0);","",`sum += f32(${n.getByIndices("input_indices")});`,`let value = ${o.type.value}(sum / ${l});`]})},Sm=(e,t)=>{Tt(e.inputs),It(e,"ReduceMin",t,(n,o,u)=>{let l=[];for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`input_indices[${d}] = 0;`);return[`${l.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = min(value, ${n.getByIndices("input_indices")});`,""]})},Om=(e,t)=>{Tt(e.inputs),It(e,"ReduceProd",t,(n,o)=>[`var value = ${o.type.storage}(1);`,"",`value *= ${n.getByIndices("input_indices")};`,""])},Em=(e,t)=>{Tt(e.inputs),It(e,"ReduceSum",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,""])},Am=(e,t)=>{Tt(e.inputs),It(e,"ReduceSumSquare",t,(n,o)=>[`var t = ${o.type.value}(0); var value = ${o.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += t * t;`,""])},St=(e,t,n)=>{if(t.length===0)return n;let o=1,u=1;for(let l=0;l<t.length;l++)t.indexOf(l)===-1?o*=e[l]:u*=e[l];return u<32&&o>1024},G1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Im(e,t):z1(e,t)},W1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?vm(e,t):R1(e,t)},H1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?xm(e,t):B1(e,t)},K1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?$m(e,t):M1(e,t)},X1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Tm(e,t):F1(e,t)},Z1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Sm(e,t):j1(e,t)},Y1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Om(e,t):L1(e,t)},J1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Em(e,t):U1(e,t)},Q1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Am(e,t):V1(e,t)},ev=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?wm(e,t):q1(e,t)}}),_s,tv,rv,Zu,cE=C(()=>{"use strict";oe(),Ue(),El(),_s=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},tv=(e,t)=>{_s(e.inputs);let n=(o,u,l)=>{let d=[];for(let p=0;p<o.rank;p++)(l.indexOf(p)>=0||l.length===0)&&d.push(`input_indices[${p}] = 0;`);return[`${d.join(`
`)}`,`var value = ${o.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${o.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${o.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",u.setByOffset("global_idx","best_index")]};e.compute(wo("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},rv=(e,t)=>{_s(e.inputs);let n=(o,u,l)=>{let d=[];for(let p=0;p<o.rank;p++)(l.indexOf(p)>=0||l.length===0)&&d.push(`input_indices[${p}] = 0;`);return[`${d.join(`
`)}`,`var value = ${o.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${o.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${o.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",u.setByOffset("global_idx","best_index")]};e.compute(wo("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},Zu=e=>Ie(e)}),Pm,Qi,km,Dm,Cm,yi,Nm,nv,Al=C(()=>{"use strict";oe(),ae(),Sl(),ue(),Pm=(e,t)=>{let n=e[0],o=e[1],u=e[2],l=e[3],d=e[4],p=e[5];if(d&&p)throw new Error("Attention cannot have both past and attention_bias");if(n.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let a=n.dims[0],r=n.dims[1],i=n.dims[2];if(u.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(o.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(o.dims[0]!==i)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(u.dims[0]!==o.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let s=u.dims[0]/3,c=s,h=c;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let S of t.qkvHiddenSizes)if(S%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");s=t.qkvHiddenSizes[0],c=t.qkvHiddenSizes[1],h=t.qkvHiddenSizes[2]}let m=r;if(s!==c)throw new Error("qkv_hidden_sizes first element should be same as the second");if(u.dims[0]!==s+c+h)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(d){if(c!==h)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(d.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(d.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(d.dims[1]!==a)throw new Error('Input "past" second dimension must be batch_size');if(d.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(d.dims[4]!==c/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=d.dims[3])}let x=m+b,$=-1,_=0;if(l)throw new Error("Mask not supported");if(d)throw new Error("past is not supported");if(p){if(p.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(p.dims[0]!==a||p.dims[1]!==t.numHeads||p.dims[2]!==r||p.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:a,sequenceLength:r,pastSequenceLength:b,kvSequenceLength:m,totalSequenceLength:x,maxSequenceLength:$,inputHiddenSize:i,hiddenSize:s,vHiddenSize:h,headSize:Math.floor(s/t.numHeads),vHeadSize:Math.floor(h/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Qi=(e,t,n)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${n?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,km=(e,t,n,o,u,l,d,p)=>{let a=Le(d?1:l),r=64,i=l/a;i<r&&(r=32);let s=Math.ceil(l/a/r),c=[{type:12,data:t},{type:12,data:n},{type:12,data:o},{type:12,data:u},{type:12,data:i},{type:12,data:s}],h=Xe(e.dataType,a),m=Ke(1,a),b=["type"];d&&b.push("type"),p&&b.push("type");let x=$=>{let _=Q("x",e.dataType,e.dims,a),S=[_],O=d?B("seq_lens",d.dataType,d.dims):void 0;O&&S.push(O);let E=p?B("total_sequence_length_input",p.dataType,p.dims):void 0;E&&S.push(E);let P=Ke(e.dataType),k=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${r}>;
  var<workgroup> thread_sum: array<f32, ${r}>;
  ${$.registerUniforms(k).declareVariables(...S)}
  ${$.mainStart([r,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Qi(O,E,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${r}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${d?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${m}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${m}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(a){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${a}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${r}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${m}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${m}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(a){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${a}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${r}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${_.type.value}(${P}(1.0) / ${P}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${m}(x[offset + i]);
        x[offset + i] = ${_.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${d?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${_.type.value}(${P}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${r};${h};${a}`,inputDependencies:b},getShaderSource:x,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:u,z:t*n},programUniforms:c})}},Dm=(e,t,n,o,u,l,d,p,a)=>{let r=d+l.kvSequenceLength,i=[l.batchSize,l.numHeads,l.sequenceLength,r],s=e>1&&o,c=l.kvNumHeads?l.kvNumHeads:l.numHeads,h=s?[l.batchSize,c,r,l.headSize]:void 0,m=l.nReps?l.nReps:1,b=l.scale===0?1/Math.sqrt(l.headSize):l.scale,x=Le(l.headSize),$=l.headSize/x,_=12,S={x:Math.ceil(r/_),y:Math.ceil(l.sequenceLength/_),z:l.batchSize*l.numHeads},O=[{type:12,data:l.sequenceLength},{type:12,data:$},{type:12,data:r},{type:12,data:l.numHeads},{type:12,data:l.headSize},{type:1,data:b},{type:12,data:d},{type:12,data:l.kvSequenceLength},{type:12,data:m}],E=s&&o&&R.size(o.dims)>0,P=["type","type"];E&&P.push("type"),u&&P.push("type"),p&&P.push("type"),a&&P.push("type");let k=[{dims:i,dataType:t.dataType,gpuDataType:0}];s&&k.push({dims:h,dataType:t.dataType,gpuDataType:0});let I=j=>{let G=B("q",t.dataType,t.dims,x),ee=B("key",n.dataType,n.dims,x),V=[G,ee];if(E){let W=B("past_key",o.dataType,o.dims,x);V.push(W)}u&&V.push(B("attention_bias",u.dataType,u.dims));let D=p?B("seq_lens",p.dataType,p.dims):void 0;D&&V.push(D);let se=a?B("total_sequence_length_input",a.dataType,a.dims):void 0;se&&V.push(se);let v=Q("output",t.dataType,i),N=[v];s&&N.push(Q("present_key",t.dataType,h,x));let L=Ke(1,x),X=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${_}u;

  var<workgroup> tileQ: array<${G.type.storage}, ${_*_}>;
  var<workgroup> tileK: array<${G.type.storage}, ${_*_}>;
  ${j.registerUniforms(X).declareVariables(...V,...N)}
  ${j.mainStart([_,_,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${m===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${m===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Qi(D,se,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${E&&s?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${s?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${L}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${E&&s?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${s?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${L}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(x){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${x}`)}})()};
        output[outputIdx] = ${v.type.value} (sum * uniforms.alpha) + ${u?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${x};${u!==void 0};${o!==void 0};${e}`,inputDependencies:P},getRunData:()=>({outputs:k,dispatchGroup:S,programUniforms:O}),getShaderSource:I}},Cm=(e,t,n,o,u,l,d=void 0,p=void 0)=>{let a=l+u.kvSequenceLength,r=u.nReps?u.nReps:1,i=u.vHiddenSize*r,s=e>1&&o,c=u.kvNumHeads?u.kvNumHeads:u.numHeads,h=s?[u.batchSize,c,a,u.headSize]:void 0,m=[u.batchSize,u.sequenceLength,i],b=12,x={x:Math.ceil(u.vHeadSize/b),y:Math.ceil(u.sequenceLength/b),z:u.batchSize*u.numHeads},$=[{type:12,data:u.sequenceLength},{type:12,data:a},{type:12,data:u.vHeadSize},{type:12,data:u.numHeads},{type:12,data:u.headSize},{type:12,data:i},{type:12,data:l},{type:12,data:u.kvSequenceLength},{type:12,data:r}],_=s&&o&&R.size(o.dims)>0,S=["type","type"];_&&S.push("type"),d&&S.push("type"),p&&S.push("type");let O=[{dims:m,dataType:t.dataType,gpuDataType:0}];s&&O.push({dims:h,dataType:t.dataType,gpuDataType:0});let E=P=>{let k=B("probs",t.dataType,t.dims),I=B("v",n.dataType,n.dims),j=[k,I];_&&j.push(B("past_value",o.dataType,o.dims));let G=d?B("seq_lens",d.dataType,d.dims):void 0;d&&j.push(G);let ee=p?B("total_sequence_length_input",p.dataType,p.dims):void 0;p&&j.push(ee);let V=[Q("output",t.dataType,m)];s&&V.push(Q("present_value",t.dataType,h));let D=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${k.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${k.type.value}, ${b*b}>;
  ${P.registerUniforms(D).declareVariables(...j,...V)}
  ${P.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${r===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${r===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Qi(G,ee,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${_&&s?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${s?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${k.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${_&&s?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${s?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${o!==void 0};${e}`,inputDependencies:S},getRunData:()=>({outputs:O,dispatchGroup:x,programUniforms:$}),getShaderSource:E}},yi=(e,t,n,o,u,l,d,p,a,r,i=void 0,s=void 0)=>{let c=Math.min(e.outputCount,1+(d?1:0)+(p?1:0)),h=c>1?d:void 0,m=c>1?p:void 0,b=c>1?r.pastSequenceLength:0,x=b+r.kvSequenceLength,$=a&&R.size(a.dims)>0?a:void 0,_=[t,n];h&&R.size(h.dims)>0&&_.push(h),$&&_.push($),i&&_.push(i),s&&_.push(s);let S=e.compute(Dm(c,t,n,h,$,r,b,i,s),{inputs:_,outputs:c>1?[-1,1]:[-1]})[0];e.compute(km(S,r.batchSize,r.numHeads,b,r.sequenceLength,x,i,s),{inputs:i&&s?[S,i,s]:[S],outputs:[]});let O=[S,o];m&&R.size(m.dims)>0&&O.push(m),i&&O.push(i),s&&O.push(s),e.compute(Cm(c,S,o,m,r,b,i,s),{inputs:O,outputs:c>1?[0,2]:[0]})},Nm=(e,t)=>{let n=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],o=t.sequenceLength,u=t.inputHiddenSize,l=t.headSize,d=12,p={x:Math.ceil(t.headSize/d),y:Math.ceil(t.sequenceLength/d),z:t.batchSize*t.numHeads},a=[e.inputs[0],e.inputs[1],e.inputs[2]],r=[{type:12,data:o},{type:12,data:u},{type:12,data:l},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],i=s=>{let c=Q("output_q",a[0].dataType,n),h=Q("output_k",a[0].dataType,n),m=Q("output_v",a[0].dataType,n),b=B("input",a[0].dataType,a[0].dims),x=B("weight",a[1].dataType,a[1].dims),$=B("bias",a[2].dataType,a[2].dims),_=b.type.storage,S=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${d}u;
  var<workgroup> tileInput: array<${_}, ${d*d}>;
  var<workgroup> tileWeightQ: array<${_}, ${d*d}>;
  var<workgroup> tileWeightK: array<${_}, ${d*d}>;
  var<workgroup> tileWeightV: array<${_}, ${d*d}>;
  ${s.registerUniforms(S).declareVariables(b,x,$,c,h,m)}
  ${s.mainStart([d,d,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${_}(0);
    var valueK = ${_}(0);
    var valueV = ${_}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:p,programUniforms:r}),getShaderSource:i},{inputs:a,outputs:[-1,-1,-1]})},nv=(e,t)=>{let n=Pm(e.inputs,t),[o,u,l]=Nm(e,n);return yi(e,o,u,l,e.inputs[4],void 0,void 0,void 0,e.inputs[5],n)}}),zm,Rm,Bm,iv,hE=C(()=>{"use strict";tt(),oe(),ae(),Ue(),ue(),zm=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let n=(o,u,l)=>{let d=u.length;if(d!==o.length)throw new Error(`${l}: num dimensions != ${d}`);u.forEach((p,a)=>{if(p!==o[a])throw new Error(`${l}: dim[${a}] do not match`)})};if(e[0].dims.length>1){let o=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);n(e[1].dims,o,"Invalid input scale"),n(e[2].dims,o,"Invalid input B"),n(e[3].dims,o,"Invalid input mean"),n(e[4].dims,o,"Invalid input var")}else n(e[1].dims,[1],"Invalid input scale"),n(e[2].dims,[1],"Invalid input B"),n(e[3].dims,[1],"Invalid input mean"),n(e[4].dims,[1],"Invalid input var")},Rm=(e,t)=>{let{epsilon:n,spatial:o,format:u}=t,l=e[0].dims,d=o?Le(l[l.length-1]):1,p=u==="NHWC"&&l.length>1?d:1,a=R.size(l)/d,r=o,i=r?l.length:l,s=B("x",e[0].dataType,e[0].dims,d),c=B("scale",e[1].dataType,e[1].dims,p),h=B("bias",e[2].dataType,e[2].dims,p),m=B("inputMean",e[3].dataType,e[3].dims,p),b=B("inputVar",e[4].dataType,e[4].dims,p),x=Q("y",e[0].dataType,i,d),$=()=>{let S="";if(o)S=`let cOffset = ${l.length===1?"0u":u==="NHWC"?`outputIndices[${l.length-1}] / ${d}`:"outputIndices[1]"};`;else if(u==="NCHW")S=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{S=`var cIndices = ${c.type.indices}(0);
                       cIndices[0] = outputIndices[${l.length-1}];`;for(let O=1;O<c.rank;O++)S+=`cIndices[${O}] = outputIndices[${O}];`;S+=`let cOffset = ${c.indicesToOffset("cIndices")};`}return S},_=S=>`
  const epsilon = ${n};
  ${S.registerUniform("outputSize","u32").declareVariables(s,c,h,m,b,x)}
  ${S.mainStart()}
  ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${x.offsetToIndices(`global_idx * ${d}`)};
    ${$()}
    let scale = ${c.getByOffset("cOffset")};
    let bias = ${h.getByOffset("cOffset")};
    let inputMean = ${m.getByOffset("cOffset")};
    let inputVar = ${b.getByOffset("cOffset")};
    let x = ${s.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${x.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${o}_${d}`,inputDependencies:r?["rank","type","type","type","type"]:void 0},getShaderSource:_,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:r?[{type:12,data:a},...ie(l)]:[{type:12,data:a}]})}},Bm=e=>Ie(e),iv=(e,t)=>{let{inputs:n,outputCount:o}=e,u=Bm({...t,outputCount:o});if(pe.webgpu.validateInputContent&&zm(n,u),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Rm(n,u))}}),Mm,Fm,ov,fE=C(()=>{"use strict";ae(),ue(),Mm=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Fm=e=>{let t=e[0].dims,n=e[0].dims[2],o=R.size(t)/4,u=e[0].dataType,l=B("input",u,t,4),d=B("bias",u,[n],4),p=B("residual",u,t,4),a=Q("output",u,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)}}),getShaderSource:r=>`
  const channels = ${n}u / 4;
  ${r.declareVariables(l,d,p,a)}

  ${r.mainStart()}
    ${r.guardAgainstOutOfBoundsWorkgroupSizes(o)}
    let value = ${l.getByOffset("global_idx")}
      + ${d.getByOffset("global_idx % channels")} + ${p.getByOffset("global_idx")};
    ${a.setByOffset("global_idx","value")}
  }`}},ov=e=>{Mm(e.inputs),e.compute(Fm(e.inputs))}}),jm,$e,av,sv,uv,lv,dv,pv,cv,hv,fv,Lm,mv,gv,bv,yv,ui,_v,po,wv,vv,xv,$v,Tv,Iv,Sv,Ov,Ev,Av,Pv,kv,Dv,Cv,Nv,zv,Rv,ws,Bv,Yu,Ju,Mv,Fv,jv,Um,Vm,Lv,Pl=C(()=>{"use strict";oe(),ae(),Ue(),ue(),jm=(e,t,n,o,u,l,d)=>{let p=Math.ceil(t/4),a="";typeof u=="string"?a=`${u}(a)`:a=u("a");let r=B("inputData",n,[p],4),i=Q("outputData",o,[p],4),s=[{name:"vec_size",type:"u32"}];return d&&s.push(...d),`
      ${e.registerUniforms(s).declareVariables(r,i)}

  ${l??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${r.getByOffset("global_idx")};
    ${i.setByOffset("global_idx",a)}
  }`},$e=(e,t,n,o,u,l=e.dataType,d,p)=>{let a=[{type:12,data:Math.ceil(R.size(e.dims)/4)}];return d&&a.push(...d),{name:t,shaderCache:{hint:u,inputDependencies:["type"]},getShaderSource:r=>jm(r,R.size(e.dims),e.dataType,l,n,o,p),getRunData:r=>({outputs:[{dims:e.dims,dataType:l}],dispatchGroup:{x:Math.ceil(R.size(r[0].dims)/64/4)},programUniforms:a})}},av=e=>{e.compute($e(e.inputs[0],"Abs","abs"))},sv=e=>{e.compute($e(e.inputs[0],"Acos","acos"))},uv=e=>{e.compute($e(e.inputs[0],"Acosh","acosh"))},lv=e=>{e.compute($e(e.inputs[0],"Asin","asin"))},dv=e=>{e.compute($e(e.inputs[0],"Asinh","asinh"))},pv=e=>{e.compute($e(e.inputs[0],"Atan","atan"))},cv=e=>{e.compute($e(e.inputs[0],"Atanh","atanh"))},hv=e=>Ie(e),fv=(e,t)=>{let n;switch(t.to){case 10:n="vec4<f16>";break;case 1:n="vec4<f32>";break;case 12:n="vec4<u32>";break;case 6:n="vec4<i32>";break;case 9:n="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute($e(e.inputs[0],"Cast",n,void 0,t.cacheKey,t.to))},Lm=e=>{let t,n,o=e.length>=2&&e[1].data!==0,u=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=o?e[1].getFloat32Array()[0]:-34028234663852886e22,n=u?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=o?e[1].getUint16Array()[0]:64511,n=u?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Ie({min:t,max:n})},mv=(e,t)=>{let n=t||Lm(e.inputs),o=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Clip",u=>`clamp(${u}, vec4<${o}>(uniforms.min), vec4<${o}>(uniforms.max))`,void 0,n.cacheKey,void 0,[{type:e.inputs[0].dataType,data:n.min},{type:e.inputs[0].dataType,data:n.max}],[{name:"min",type:o},{name:"max",type:o}]),{inputs:[0]})},gv=e=>{e.compute($e(e.inputs[0],"Ceil","ceil"))},bv=e=>{e.compute($e(e.inputs[0],"Cos","cos"))},yv=e=>{e.compute($e(e.inputs[0],"Cosh","cosh"))},ui=e=>Ie(e),_v=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Elu",o=>`elu_vf32(${o})`,`
  const elu_alpha_ = ${n}(${t.alpha});

  fn elu_f32(a: ${n}) -> ${n} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${n}>) -> vec4<${n}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},po=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,wv=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Erf",n=>`erf_vf32(${n})`,po(t)))},vv=e=>{e.compute($e(e.inputs[0],"Exp","exp"))},xv=e=>{e.compute($e(e.inputs[0],"Floor","floor"))},$v=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Gelu",n=>`0.5 * ${n} * (1.0 + erf_vf32(${n} * 0.7071067811865475))`,po(t)))},Tv=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"LeakyRelu",o=>`select(leaky_relu_alpha_ * ${o}, ${o}, ${o} >= vec4<${n}>(0.0))`,`const leaky_relu_alpha_ = ${n}(${t.alpha});`,t.cacheKey))},Iv=e=>{e.compute($e(e.inputs[0],"Not",t=>`!${t}`))},Sv=e=>{e.compute($e(e.inputs[0],"Neg",t=>`-${t}`))},Ov=e=>{e.compute($e(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Ev=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Relu",n=>`select(vec4<${t}>(0.0), ${n}, ${n} > vec4<${t}>(0.0))`))},Av=e=>{e.compute($e(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Pv=e=>Ie(e),kv=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSigmoid",o=>`max(vec4<${n}>(0.0), min(vec4<${n}>(1.0), ${t.alpha} * ${o} + vec4<${n}>(${t.beta})))`,void 0,t.cacheKey))},Dv=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSwish",n=>`${n} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${n} + vec4<${t}>(0.5)))`))},Cv=e=>{e.compute($e(e.inputs[0],"Sin","sin"))},Nv=e=>{e.compute($e(e.inputs[0],"Sinh","sinh"))},zv=e=>{e.compute($e(e.inputs[0],"Sqrt","sqrt"))},Rv=e=>{e.compute($e(e.inputs[0],"Tan","tan"))},ws=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Bv=e=>{e.compute($e(e.inputs[0],"Tanh",ws))},Yu=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${ws("v")};
}
`,Ju=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Mv=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"FastGelu",Ju,Yu(t),void 0,e.inputs[0].dataType))},Fv=(e,t)=>{let n=Ke(e.inputs[0].dataType);return e.compute($e(e.inputs[0],"ThresholdedRelu",o=>`select(vec4<${n}>(0.0), ${o}, ${o} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${n}>(${t.alpha});`,t.cacheKey)),0},jv=e=>{e.compute($e(e.inputs[0],"Log","log"))},Um=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,Vm=e=>`quick_gelu_impl(${e})`,Lv=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"QuickGelu",Vm,Um(n,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),qm,Gm,Uv,mE=C(()=>{"use strict";ae(),ue(),Pl(),qm=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Gm=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let n=B("input",e[0].dataType,e[0].dims,4),o=B("bias",e[0].dataType,[e[0].dims[2]],4),u=Q("output",e[0].dataType,t,4),l=R.size(t)/4,d=Xe(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)}}),getShaderSource:p=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${p.declareVariables(n,o,u)}

  ${po(d)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes(l)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${u.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Uv=e=>{qm(e.inputs),e.compute(Gm(e.inputs))}}),Wm,Hm,Ot,Vv,qv,Gv,Wv,Hv,Kv,Xv,Zv,Yv,Jv,gE=C(()=>{"use strict";oe(),ae(),ue(),Wm=(e,t,n,o,u,l,d,p,a,r,i,s)=>{let c,h;typeof p=="string"?c=h=(_,S)=>`${p}((${_}),(${S}))`:typeof p=="function"?c=h=p:(c=p.scalar,h=p.vector);let m=Q("outputData",i,o.length,4),b=B("aData",a,t.length,4),x=B("bData",r,n.length,4),$;if(u)if(l){let _=R.size(t)===1,S=R.size(n)===1,O=t.length>0&&t[t.length-1]%4===0,E=n.length>0&&n[n.length-1]%4===0;_||S?$=m.setByOffset("global_idx",h(_?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),S?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):$=`
            let outputIndices = ${m.offsetToIndices("global_idx * 4u")};
            let offsetA = ${b.broadcastedIndicesToOffset("outputIndices",m)};
            let offsetB = ${x.broadcastedIndicesToOffset("outputIndices",m)};
            ${m.setByOffset("global_idx",h(d||O?b.getByOffset("offsetA / 4u"):`${b.type.value}(${b.getByOffset("offsetA / 4u")}[offsetA % 4u])`,d||E?x.getByOffset("offsetB / 4u"):`${x.type.value}(${x.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else $=m.setByOffset("global_idx",h(b.getByOffset("global_idx"),x.getByOffset("global_idx")));else{if(!l)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let _=(S,O,E="")=>{let P=`aData[indexA${O}][componentA${O}]`,k=`bData[indexB${O}][componentB${O}]`;return`
            let outputIndices${O} = ${m.offsetToIndices(`global_idx * 4u + ${O}u`)};
            let offsetA${O} = ${b.broadcastedIndicesToOffset(`outputIndices${O}`,m)};
            let offsetB${O} = ${x.broadcastedIndicesToOffset(`outputIndices${O}`,m)};
            let indexA${O} = offsetA${O} / 4u;
            let indexB${O} = offsetB${O} / 4u;
            let componentA${O} = offsetA${O} % 4u;
            let componentB${O} = offsetB${O} % 4u;
            ${S}[${O}] = ${E}(${c(P,k)});
          `};i===9?$=`
            var data = vec4<u32>(0);
            ${_("data",0,"u32")}
            ${_("data",1,"u32")}
            ${_("data",2,"u32")}
            ${_("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:$=`
            ${_("outputData[global_idx]",0)}
            ${_("outputData[global_idx]",1)}
            ${_("outputData[global_idx]",2)}
            ${_("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(b,x,m)}

        ${s??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${$}
      }`},Hm=(e,t,n,o,u,l,d=n.dataType)=>{let p=n.dims.map(Number),a=o.dims.map(Number),r=!R.areEqual(p,a),i=p,s=R.size(p),c=!1,h=!1,m=[r];if(r){let b=xn.calcShape(p,a,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");i=b.slice(),s=R.size(i);let x=R.size(p)===1,$=R.size(a)===1,_=p.length>0&&p[p.length-1]%4===0,S=a.length>0&&a[a.length-1]%4===0;m.push(x),m.push($),m.push(_),m.push(S);let O=1;for(let E=1;E<i.length;E++){let P=p[p.length-E],k=a[a.length-E];if(P===k)O*=P;else break}O%4===0?(h=!0,c=!0):(x||$||_||S)&&(c=!0)}else c=!0;return m.push(c),{name:e,shaderCache:{hint:t+m.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>Wm(b,p,a,i,c,r,h,u,n.dataType,o.dataType,d,l),getRunData:()=>({outputs:[{dims:i,dataType:d}],dispatchGroup:{x:Math.ceil(s/64/4)},programUniforms:[{type:12,data:Math.ceil(R.size(i)/4)},...ie(p,a,i)]})}},Ot=(e,t,n,o,u,l)=>{e.compute(Hm(t,u??"",e.inputs[0],e.inputs[1],n,o,l))},Vv=e=>{Ot(e,"Add",(t,n)=>`${t}+${n}`)},qv=e=>{Ot(e,"Div",(t,n)=>`${t}/${n}`)},Gv=e=>{Ot(e,"Equal",{scalar:(t,n)=>`u32(${t}==${n})`,vector:(t,n)=>`vec4<u32>(${t}==${n})`},void 0,void 0,9)},Wv=e=>{Ot(e,"Mul",(t,n)=>`${t}*${n}`)},Hv=e=>{let t=B("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Ot(e,"Pow",{scalar:(n,o)=>`pow_custom(${n},${o})`,vector:(n,o)=>`pow_vector_custom(${n},${o})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Kv=e=>{Ot(e,"Sub",(t,n)=>`${t}-${n}`)},Xv=e=>{Ot(e,"Greater",{scalar:(t,n)=>`u32(${t}>${n})`,vector:(t,n)=>`vec4<u32>(${t}>${n})`},void 0,void 0,9)},Zv=e=>{Ot(e,"Less",{scalar:(t,n)=>`u32(${t}<${n})`,vector:(t,n)=>`vec4<u32>(${t}<${n})`},void 0,void 0,9)},Yv=e=>{Ot(e,"GreaterOrEqual",{scalar:(t,n)=>`u32(${t}>=${n})`,vector:(t,n)=>`vec4<u32>(${t}>=${n})`},void 0,void 0,9)},Jv=e=>{Ot(e,"LessOrEqual",{scalar:(t,n)=>`u32(${t}<=${n})`,vector:(t,n)=>`vec4<u32>(${t}<=${n})`},void 0,void 0,9)}}),Km,Xm,Zm,Ym,Qv,e2,bE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Km=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let n=0,o=e[n],u=o.dataType,l=o.dims.length;e.forEach((d,p)=>{if(p!==n){if(d.dataType!==u)throw new Error("input tensors should be one type");if(d.dims.length!==l)throw new Error("input tensors should have the same shape");d.dims.forEach((a,r)=>{if(r!==t&&a!==o.dims[r])throw new Error("non concat dimensions must match")})}})},Xm=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Zm=(e,t)=>{let n=e.length,o=[];for(let u=0;u<n;++u){let l=t.setByOffset("global_idx",e[u].getByIndices("indices"));n===1?o.push(l):u===0?o.push(`if (inputIndex == ${u}u) { ${l} }`):u===n-1?o.push(`else { ${l} }`):o.push(`else if (inputIndex == ${u}) { ${l} }`)}return o.join(`
`)},Ym=(e,t,n,o)=>{let u=R.size(n),l=new Array(e.length),d=new Array(e.length),p=0,a=[],r=[],i=[{type:12,data:u}];for(let b=0;b<e.length;++b)p+=e[b].dims[t],l[b]=p,r.push(e[b].dims.length),d[b]=B(`input${b}`,o,r[b]),a.push("rank"),i.push({type:12,data:l[b]});for(let b=0;b<e.length;++b)i.push(...ie(e[b].dims));i.push(...ie(n));let s=Q("output",o,n.length),c=s.indicesGet("indices",t),h=Array.from(Array(l.length).keys()).map(b=>`uniforms.sizeInConcatAxis${b}`).join(","),m=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)b.registerUniform(`sizeInConcatAxis${x}`,"u32");return b.declareVariables(...d,s)})()}

  ${Xm(l.length,h)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${s.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${c});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${l.length}u>(${h});
      ${c} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Zm(d,s)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:n,dataType:o}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:i}),getShaderSource:m}},Qv=(e,t)=>{let n=e.inputs,o=n[0].dims,u=R.normalizeAxis(t.axis,o.length);Km(n,u);let l=o.slice();l[u]=n.reduce((p,a)=>p+(a.dims.length>u?a.dims[u]:0),0);let d=n.filter(p=>R.size(p.dims)>0);e.compute(Ym(d,u,l,n[0].dataType),{inputs:d})},e2=e=>Ie({axis:e.axis})}),Qr,en,tn,kl,an=C(()=>{"use strict";oe(),ae(),Qr=(e,t,n="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${n}(uniforms.clip_min)), ${t}(${n}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${n}(uniforms.alpha) * value + ${n}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${n}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},en=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},tn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},kl=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[n,o]=e?.activation_params||[.2,.5];return{activation:t,alpha:n,beta:o}}else if(t==="Clip"){let[n,o]=e?.activation_params||[I1,S1];return{activation:t,clipMax:o,clipMin:n}}else if(t==="LeakyRelu"){let[n]=e?.activation_params||[.01];return{activation:t,alpha:n}}return{activation:t}}}),Je,t2,Dl=C(()=>{"use strict";Je=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},t2=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),r2,yE=C(()=>{"use strict";r2=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),fi,Cl,Nl=C(()=>{"use strict";oe(),ae(),ue(),an(),fi=(e,t,n,o,u)=>{let l=o-n;return`
      ${Array.from({length:n}).map((d,p)=>`
      if (${re(t.shape,p,t.rank)} != 1) {
        ${t.indicesSet(e,p,re(u,p+l,o))}
      } else {
        ${t.indicesSet(e,p,0)}
      }`).join("")}
`},Cl=(e,t,n,o,u=!1,l)=>{let d=e[0].dims,p=e[1].dims,a=d[d.length-2],r=p[p.length-1],i=d[d.length-1],s=Le(r),c=Le(i),h=Le(a),m=R.size(n)/s/h,b=e.length>2,x=o?o.slice(0,-2):n.slice(0,-2),$=[R.size(x),a,r],_=[{type:12,data:m},{type:12,data:a},{type:12,data:r},{type:12,data:i}];en(t,_),_.push(...ie(x,d,p)),b&&_.push(...ie(e[2].dims)),_.push(...ie($));let S=O=>{let E=Ol("batch_dims",e[0].dataType,x.length),P=B("a",e[0].dataType,d.length,c),k=B("b",e[1].dataType,p.length,s),I=Q("output",e[0].dataType,$.length,s),j=Xe(I.type.tensor),G=Qr(t,I.type.value,j),ee=[P,k],V="";if(b){let v=u?s:1;ee.push(B("bias",e[2].dataType,e[2].dims.length,v)),V=`${u?`value += bias[col / ${v}];`:`value += ${I.type.value}(bias[row + i]);`}`}let D=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];tn(t,D);let se=()=>{let v=`var a_data: ${P.type.value};`;for(let N=0;N<c;N++)v+=`
              let b_data${N} = b[(b_offset + (k + ${N}) * uniforms.N + col) / ${s}];`;for(let N=0;N<h;N++){v+=`a_data = a[(a_offset + (row + ${N}) * uniforms.K + k) / ${c}];`;for(let L=0;L<c;L++)v+=`
            values[${N}] = fma(${k.type.value}(a_data${c===1?"":`[${L}]`}), b_data${L}, values[${N}]);
`}return v};return`
  ${O.registerUniforms(D).registerInternalVariables(E).declareVariables(...ee,I)}
  ${O.mainStart()}
    ${O.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${s})) * ${s};
    var index1 = global_idx / (uniforms.N / ${s});
    let stride1 = uniforms.M / ${h};
    let row = (index1 % stride1) * ${h};
    let batch = index1 / stride1;

    ${n.length===2?"":`let batch_indices = ${E.offsetToIndices("batch")};`}

    var a_indices: ${P.type.indices};
    ${fi("a_indices",P,P.rank-2,E.rank,"batch_indices")}
    ${P.indicesSet("a_indices",P.rank-2,0)}
    ${P.indicesSet("a_indices",P.rank-1,0)}
    let a_offset = ${P.indicesToOffset("a_indices")};

    var b_indices: ${k.type.indices};
    ${fi("b_indices",k,k.rank-2,E.rank,"batch_indices")}
    ${k.indicesSet("b_indices",k.rank-2,0)}
    ${k.indicesSet("b_indices",k.rank-1,0)}
    let b_offset = ${k.indicesToOffset("b_indices")};
    var values: array<${I.type.value}, ${h}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${c}) {
      ${se()}
    }
    for (var i = 0u; i < ${h}u; i++) {
      var value = values[i];
      ${V}
      ${G}
      let cur_indices = ${I.type.indices}(batch, row + i, col);
      let offset = ${I.indicesToOffset("cur_indices")};
      ${I.setByOffset(`offset / ${s}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${s};${c};${h};${u}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:l?l(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:_}),getShaderSource:S}}}),Jm,Qm,Qu,vs,eg,el,tg,vo,zl=C(()=>{"use strict";oe(),ae(),ue(),an(),Nl(),Dl(),Jm=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Qm=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Qu=(e,t,n="f32",o,u=!1,l=32,d=!1,p=32)=>{let a=t[1]*e[1],r=t[0]*e[0],i=u?a:l,s=u?l:a,c=i/t[0],h=l/t[1];if(!((u&&c===4&&e[1]===4||!u&&(c===3||c===4))&&i%t[0]===0&&l%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${u} is true, innerElementSize ${c} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${c} must be 3 or 4.
  tileAWidth ${i} must be divisible by workgroupSize[0]${t[0]}. tileInner ${l} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${c}<${n}>, ${i/c}>, ${s}>;
var<workgroup> mm_Bsub: array<array<vec4<${n}>, ${r/e[0]}>, ${l}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${c};
const tileInner = ${l};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${d?"0":"i32(globalId.z)"};
  ${o?`let batchIndices = ${o.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${a};

  let num_tiles = ${d?`${Math.ceil(p/l)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${d?`i32(globalId.z) * ${p}`:"0"};

  var acc: array<vec4<${n}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${h};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Jm(u,o)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${h}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${o?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${c===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Qm(u,c)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},vs=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,eg=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",el=(e,t,n="f32",o,u=!1,l=32,d=!1,p=32,a=!1)=>{let r=e[1]*t[1],i=e[0]*t[0],s=u?r:l,c=u?l:r;if(!(c%t[1]===0&&s%t[0]===0&&l%t[1]===0))throw new Error(`tileAHight ${c} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${s} must be divisible by workgroupSize[0]${t[0]}, tileInner ${l} must be divisible by workgroupSize[1]${t[1]}`);let h=c/t[1],m=s/t[0],b=l/t[1],x=a?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${r};
    let globalColStart = i32(workgroupId.x) * ${i};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${c}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${s}; inputCol = inputCol + ${t[0]}) {
          ${vs(u,o)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${l}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${i}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${o?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${n}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${u?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${r};

let tileRowA = i32(localId.y) * ${h};
let tileColA = i32(localId.x) * ${m};
let tileRowB = i32(localId.y) * ${b};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${h}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${m}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${vs(u,o)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${b}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${o?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${n}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${eg(u)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${n}, ${s}>, ${c}>;
  var<workgroup> mm_Bsub : array<array<${n}, ${i}>, ${l}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${l};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${d?"0":"i32(globalId.z)"};
    ${o?`let batchIndices = ${o.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${d?`${Math.ceil(p/l)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${d?`i32(globalId.z) * ${p}`:"0"};

    var acc : array<array<${n}, colPerThread>, rowPerThread>;
    ${x}
  }
`},tg=(e,t,n,o,u=!1)=>{let[l,d,p,a]=o,r=Xe(o[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${l.type.indices}) -> ${Je(e,r)} {
      var value = ${Je(e,r)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${d.type.indices};
        ${fi("aIndices",d,d.rank-2,l.rank,"batchIndices")}
        ${d.indicesSet("aIndices",d.rank-2,"u32(row)")}
        ${d.indicesSet("aIndices",d.rank-1,"u32(colIn)")}
        value = ${d.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${l.type.indices}) -> ${Je(e,r)} {
      var value = ${Je(e,r)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${p.type.indices};
        ${fi("bIndices",p,p.rank-2,l.rank,"batchIndices")}
        ${p.indicesSet("bIndices",p.rank-2,"u32(row)")}
        ${p.indicesSet("bIndices",p.rank-1,"u32(colIn)")}
        value = ${p.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Je(e,r)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${u?"bias[colIn]":`${Je(e,r)}(bias[row])`};`:""}
        ${n}
        ${a.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},vo=(e,t,n,o,u=!1,l)=>{let d=e[0].dims,p=e[1].dims,a=d.slice(0,-2),r=p.slice(0,-2),i=o?o.slice(0,-2):n.slice(0,-2),s=R.size(i),c=d[d.length-2],h=d[d.length-1],m=p[p.length-1],b=h%4===0&&m%4===0,x=c<=8?[4,1,1]:[4,4,1],$=[8,8,1],_=[Math.ceil(m/$[0]/x[0]),Math.ceil(c/$[1]/x[1]),Math.ceil(s/$[2]/x[2])],S=b?4:1,O=[...a,c,h/S],E=O.length,P=[...r,h,m/S],k=P.length,I=[s,c,m/S],j=[{type:6,data:c},{type:6,data:m},{type:6,data:h}];en(t,j),j.push(...ie(i,O,P));let G=["rank","rank"],ee=e.length>2;ee&&(j.push(...ie(e[2].dims)),G.push("rank")),j.push(...ie(I));let V=D=>{let se=i.length,v=Ol("batchDims",e[0].dataType,se,1),N=Xe(e[0].dataType),L=B("a",e[0].dataType,E,S),X=B("b",e[1].dataType,k,S),W=Q("result",e[0].dataType,I.length,S),te=[L,X];if(ee){let be=u?S:1;te.push(B("bias",e[2].dataType,e[2].dims.length,be))}let F=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];tn(t,F);let J=Xe(W.type.tensor),K=Qr(t,W.type.value,J),q=tg(S,ee,K,[v,L,X,W],u);return`
  ${D.registerUniforms(F).registerInternalVariables(v).declareVariables(...te,W)}
  ${q}
  ${b?Qu(x,$,N,v):el(x,$,N,v)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${b};${u}`,inputDependencies:G},getRunData:()=>({outputs:[{dims:l?l(n):n,dataType:e[0].dataType}],dispatchGroup:{x:_[0],y:_[1],z:_[2]},programUniforms:j}),getShaderSource:V}}}),rg,n2,_E=C(()=>{"use strict";oe(),Xt(),ue(),an(),Dl(),yE(),zl(),rg=(e,t,n,o,u=!1,l,d=4,p=4,a=4,r="f32")=>{let i=j=>{switch(j){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${r}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${j} is not supported.`)}},s=j=>{switch(j){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${j} is not supported.`)}},c=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,h=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,m=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",b=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",x=e?"row":"col",$=e?"col":"row",_=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${x} / outWidth;
    let outCol = ${x} % outWidth;

    let WRow = ${$} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${$} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${$} % inChannels;
    var resData = ${Je(d,r)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${m} && xCol >= 0 && xCol < ${b}) {
      ${c}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${i(d)}
    }
    return resData;`,S=e?t&&o?`
    let col = colIn * ${d};
    ${_}`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${_}
    }
    return ${Je(d,r)}(0.0);`:o&&n?`
    let col = colIn * ${d};
    ${_}`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${_}
    }
    return ${Je(d,r)}(0.0);`,O=e?o&&n?s(p):`
    let col = colIn * ${p};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${s(p)}
    }
    return ${Je(p,r)}(0.0);`:`
    let col = colIn * ${p};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${s(p)}
    }
    return ${Je(p,r)}(0.0);`,E=Je(a,r),P=Je(e?d:p,r),k=Je(e?p:d,r),I=Qr(l,E,r);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${P} {
      ${e?S:O}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${k} {
      ${e?O:S}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${E}) {
      let col = colIn * ${a};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${h}
      ${t2(u)}
      ${I}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},n2=(e,t,n,o,u,l,d,p,a)=>{let r=t.format==="NHWC",i=r?e[0].dims[3]:e[0].dims[1],s=n[0],c=r?n[2]:n[3],h=r?n[1]:n[2],m=r?n[3]:n[1],b=r&&(i%4===0||i%3===0)&&m%4===0,x=r?m:c*h,$=r?c*h:m,_=[8,8,1],S=o<=8?[4,1,1]:[4,4,1],O=[Math.ceil(x/_[0]/S[0]),Math.ceil($/_[1]/S[1]),Math.ceil(s/_[2]/S[2])];ve("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${O}`);let E=b?r&&i%4!==0?3:4:1,P=_[1]*S[1],k=_[0]*S[0],I=Math.max(_[0]*E,_[1]),j=o%P===0,G=u%k===0,ee=l%I===0,V=b?[E,4,4]:[1,1,1],D=[{type:6,data:o},{type:6,data:u},{type:6,data:l},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];en(t,D),D.push(...ie(e[0].dims,e[1].dims));let se=["rank","rank"];d&&(D.push(...ie(e[2].dims)),se.push("rank")),D.push(...ie(n));let v=N=>{let L=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];tn(t,L);let X=b?4:1,W=Xe(e[0].dataType),te=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${W}>`:W}) {
        result[flatIndex] = ${b?`vec4<${W}>`:W}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${W}>`:W}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,F=B("x",e[0].dataType,e[0].dims.length,E===3?1:E),J=B("w",e[1].dataType,e[1].dims.length,X),K=[F,J],q=Q("result",e[0].dataType,n.length,X);if(d){let be=B("bias",e[2].dataType,e[2].dims.length,X);K.push(be),te+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${W}>`:W} {
          return bias[coords.${r?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${r2("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${N.registerUniforms(L).declareVariables(...K,q)}
        ${te}
        ${rg(r,j,G,ee,d,t,V[0],V[1],V[2],W)}
        ${b?Qu(S,_,W,void 0,!r,I):el(S,_,W,void 0,!r,I,!1,void 0,p)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${E};${b};${j};${G};${ee};${P};${k};${I}`,inputDependencies:se},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:O[0],y:O[1],z:O[2]},programUniforms:D}),getShaderSource:v}}}),ng,xs,Xn,ig,$s,og,i2,o2,wE=C(()=>{"use strict";oe(),Xt(),ae(),ue(),an(),Dl(),ng=e=>{let t=1;for(let n=0;n<e.length;n++)t*=e[n];return t},xs=e=>typeof e=="number"?[e,e,e]:e,Xn=(e,t)=>t<=1?e:e+(e-1)*(t-1),ig=(e,t,n,o=1)=>{let u=Xn(t,o);return Math.floor((e[0]*(n-1)-n+u)/2)},$s=(e,t,n,o,u)=>{u==null&&(u=ig(e,t[0],o[0]));let l=[0,0,0,n];for(let d=0;d<3;d++)e[d]+2*u>=t[d]&&(l[d]=Math.trunc((e[d]-t[d]+2*u)/o[d]+1));return l},og=(e,t,n,o,u,l,d,p,a,r)=>{let i,s,c,h;if(e==="VALID"&&(e=0),typeof e=="number"){i={top:e,bottom:e,left:e,right:e,front:e,back:e};let m=$s([t,n,o,1],[p,a,r],1,[u,l,d],e);s=m[0],c=m[1],h=m[2]}else if(Array.isArray(e)){if(!e.every((b,x,$)=>b===$[0]))throw Error(`Unsupported padding parameter: ${e}`);i={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let m=$s([t,n,o,1],[p,a,r],1,[u,l,d],e[0]);s=m[0],c=m[1],h=m[2]}else if(e==="SAME_UPPER"){s=Math.ceil(t/u),c=Math.ceil(n/l),h=Math.ceil(o/d);let m=(s-1)*u+p-t,b=(c-1)*l+a-n,x=(h-1)*d+r-o,$=Math.floor(m/2),_=m-$,S=Math.floor(b/2),O=b-S,E=Math.floor(x/2),P=x-E;i={top:S,bottom:O,left:E,right:P,front:$,back:_}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:i,outDepth:s,outHeight:c,outWidth:h}},i2=(e,t,n,o,u,l=!1,d="channelsLast")=>{let p,a,r,i,s;if(d==="channelsLast")[p,a,r,i,s]=e;else if(d==="channelsFirst")[p,s,a,r,i]=e;else throw new Error(`Unknown dataFormat ${d}`);let[c,,h,m,b]=t,[x,$,_]=xs(n),[S,O,E]=xs(o),P=Xn(h,S),k=Xn(m,O),I=Xn(b,E),{padInfo:j,outDepth:G,outHeight:ee,outWidth:V}=og(u,a,r,i,x,$,_,P,k,I),D=l?c*s:c,se=[0,0,0,0,0];return d==="channelsFirst"?se=[p,D,G,ee,V]:d==="channelsLast"&&(se=[p,G,ee,V,D]),{batchSize:p,dataFormat:d,inDepth:a,inHeight:r,inWidth:i,inChannels:s,outDepth:G,outHeight:ee,outWidth:V,outChannels:D,padInfo:j,strideDepth:x,strideHeight:$,strideWidth:_,filterDepth:h,filterHeight:m,filterWidth:b,effectiveFilterDepth:P,effectiveFilterHeight:k,effectiveFilterWidth:I,dilationDepth:S,dilationHeight:O,dilationWidth:E,inShape:e,outShape:se,filterShape:t}},o2=(e,t,n,o,u,l)=>{let d=l==="channelsLast",p=d?e[0].dims[3]:e[0].dims[1],a=!1,r=[64,1,1],i={x:n.map((_,S)=>S)},s=[Math.ceil(ng(i.x.map(_=>n[_]))/r[0]),1,1];ve("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${s}`);let c=a?d&&p%4!==0?3:4:1,h=R.size(n),m=[{type:12,data:h},{type:12,data:o},{type:12,data:u},{type:12,data:t.strides},{type:12,data:t.dilations}];en(t,m),m.push(...ie(e[0].dims,e[1].dims));let b=["rank","rank"],x=e.length===3;x&&(m.push(...ie(e[2].dims)),b.push("rank")),m.push(...ie(n));let $=_=>{let S=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:o.length},{name:"pads",type:"u32",length:u.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];tn(t,S);let O=a?4:1,E=Xe(e[0].dataType),P=B("x",e[0].dataType,e[0].dims.length,c===3?1:c),k=B("W",e[1].dataType,e[1].dims.length,O),I=[P,k],j=Q("result",e[0].dataType,n.length,O),G="";if(x){let D=B("bias",e[2].dataType,e[2].dims.length,O);I.push(D),G+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${a?`vec4<${E}>`:E} {
          return bias[${d?re("coords",4,5):re("coords",1,5)}${a?"/ 4":""}];
        }`}let ee=Je(c,E),V=Qr(t,ee,E);return`
            ${G}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${E} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${P.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${E} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${k.getByIndices("aIndices")};
            }
          ${_.registerUniforms(S).declareVariables(...I,j)}
          ${_.mainStart()}
          ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${j.offsetToIndices("global_idx")};
              let batch = ${re("coords",0,P.rank)};
              let d2 = ${d?re("coords",P.rank-1,P.rank):re("coords",1,P.rank)};
              let xFRCCorner = vec3<u32>(${d?re("coords",1,P.rank):re("coords",2,P.rank)},
              ${d?re("coords",2,P.rank):re("coords",3,P.rank)},
              ${d?re("coords",3,P.rank):re("coords",4,P.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${d?re("uniforms.x_shape",1,P.rank):re("uniforms.x_shape",2,P.rank)};
              let xShapeZ = ${d?re("uniforms.x_shape",2,P.rank):re("uniforms.x_shape",3,P.rank)};
              let xShapeW = ${d?re("uniforms.x_shape",3,P.rank):re("uniforms.x_shape",4,P.rank)};
              let xShapeU = ${d?re("uniforms.x_shape",4,P.rank):re("uniforms.x_shape",1,P.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${E}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${d?`let xValues = vec4<${E}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${E}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${E}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${d?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${d?`let xValues = vec2<${E}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${E}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${E}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${d?`let xValues = vec3<${E}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${E}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${E}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${x?"value = value + getBiasByOutputCoords(coords)":""};
              ${V}
              result[global_idx] = ${E}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${d};${c};${x}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:s[0],y:s[1],z:s[2]},programUniforms:m}),getShaderSource:$}}}),a2,s2,vE=C(()=>{"use strict";oe(),ae(),ue(),an(),a2=(e,t,n,o)=>{let u=e.length>2,l=u?"value += b[output_channel];":"",d=e[0].dims,p=e[1].dims,a=t.format==="NHWC",r=a?n[3]:n[1],i=r/t.group,s=a&&i>=4?Le(r):1,c=R.size(n)/s,h=[{type:12,data:c},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:i}];en(t,h),h.push(...ie(d,[p[0],p[1],p[2],p[3]/s]));let m=u?["rank","rank","rank"]:["rank","rank"];h.push(...ie([n[0],n[1],n[2],n[3]/s]));let b=x=>{let $=Q("output",e[0].dataType,n.length,s),_=Xe($.type.tensor),S=Qr(t,$.type.value,_),O=B("x",e[0].dataType,d.length),E=B("w",e[1].dataType,p.length,s),P=[O,E];u&&P.push(B("b",e[2].dataType,e[2].dims,s));let k=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];tn(t,k);let I=a?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${O.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${E.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${O.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${E.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${x.registerUniforms(k).declareVariables(...P,$)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${$.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${a?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${a?1:2}], outputIndices[${a?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${s} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${a?2:1}];

    var value: ${$.type.value} = ${$.type.value}(0);
    ${I}
    ${l}
    ${S}
    ${$.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${s}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:o?o(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:b}},s2=(e,t,n,o)=>{let u=e.length>2,l=Le(n[3]),d=Le(n[2]),p=R.size(n)/l/d,a=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/l],r=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/l],i=[n[0],n[1],n[2],n[3]/l],s=[{type:12,data:p},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];en(t,s),s.push(...ie(a,r,i));let c=(d-1)*t.strides[1]+r[1],h=m=>{let b=Q("output",e[0].dataType,i.length,l),x=Xe(b.type.tensor),$=Qr(t,b.type.value,x),_=B("x",e[0].dataType,a.length,l),S=B("w",e[1].dataType,r.length,l),O=[_,S];u&&O.push(B("b",e[2].dataType,e[2].dims,l));let E=u?"value += b[output_channel];":"",P=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return tn(t,P),`
  ${m.registerUniforms(P).declareVariables(...O,b)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${d}u;
    let col = (index1 % width1) * ${d}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${_.type.value}, ${c}>;
    var values: array<${b.type.value}, ${d}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${r[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${c}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${_.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${_.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${r[1]}; w_width++) {
          let w_val = ${S.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${d}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${d}u; i++) {
      var value = values[i];
      ${E}
      ${$}
      ${b.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${l};${d};${c};${r[0]};${r[1]}`,inputDependencies:u?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:o?o(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:s}),getShaderSource:h}}}),ag,eo,sg,to,tl,Ts,ug,lg,rl,xE=C(()=>{"use strict";ae(),_E(),wE(),zl(),vE(),an(),Nl(),br(),ag=(e,t,n,o,u,l)=>{let d=e[0],p=e.slice(l?1:2,l?3:4),a=p.length,r=t[0],i=t.slice(2).map((c,h)=>c+(c-1)*(n[h]-1)),s=p.map((c,h)=>c+o[h]+o[h+a]).map((c,h)=>Math.floor((c-i[h]+u[h])/u[h]));return s.splice(0,0,d),s.splice(l?3:1,0,r),s},eo=[2,3,1,0],sg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],o=e[1].dims[1]*t.group;if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},to=(e,t)=>{let n=e.kernelShape.slice();n.length<t[1].dims.length-2&&n.push(...Array(t[1].dims.length-2-n.length).fill(0));for(let l=2;l<t[1].dims.length;++l)n[l-2]===0&&(n[l-2]=t[1].dims[l]);let o=e.pads.slice();_o.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,o,e.format==="NHWC",e.autoPad);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:o}),u},tl=e=>{let t=kl(e),n=e.format,o=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],u=e.dilations,l=e.group,d=e.kernel_shape,p=e.pads,a=e.strides,r=e.w_is_const();return{autoPad:o,format:n,dilations:u,group:l,kernelShape:d,pads:p,strides:a,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},Ts=(e,t,n,o)=>{let u=n.format==="NHWC",l=ag(t[0].dims,t[1].dims,n.dilations,n.pads,n.strides,u);if(n.group!==1){let P=[t[0]];if(u){let k=e.kernelCustomData.wT??e.compute(ct(t[1],eo),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=k),P.push(k)}else P.push(t[1]);t.length===3&&P.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&u&&t[1].dims[0]===n.group&&t[1].dims[1]===1&&n.dilations[0]===1&&n.dilations[1]===1?e.compute(s2(P,n,l,o),{inputs:P}):e.compute(a2(P,n,l,o),{inputs:P});return}let d=t.length===3,p=t[0].dims[u?1:2],a=t[0].dims[u?2:3],r=t[0].dims[u?3:1],i=t[1].dims[2],s=t[1].dims[3],c=l[u?1:2],h=l[u?2:3],m=l[u?3:1],b=u&&i===p&&s===a&&n.pads[0]===0&&n.pads[1]===0;if(b||i===1&&s===1&&n.dilations[0]===1&&n.dilations[1]===1&&n.strides[0]===1&&n.strides[1]===1&&n.pads[0]===0&&n.pads[1]===0){let P=l[0],k,I,j,G=[];if(u){let D=e.kernelCustomData.wT??e.compute(ct(t[1],eo),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];if(n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=D),b){let se=p*a*r;k=t[0].reshape([1,P,se]),I=D.reshape([1,se,m]),j=[1,P,m]}else k=t[0].reshape([P,p*a,r]),I=D.reshape([1,r,m]),j=[P,c*h,m];G.push(k),G.push(I)}else k=t[0].reshape([P,r,p*a]),I=t[1].reshape([1,m,r]),j=[P,m,c*h],G.push(I),G.push(k);d&&G.push(t[2]);let ee=j[2],V=G[0].dims[G[0].dims.length-1];ee<8&&V<8?e.compute(Cl(G,n,l,j,u,o),{inputs:G}):e.compute(vo(G,n,l,j,u,o),{inputs:G});return}let x=!0,$=e.kernelCustomData.wT??e.compute(ct(t[1],eo),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=$);let _=[t[0],$];d&&_.push(t[2]);let S=u?c*h:m,O=u?m:c*h,E=i*s*r;e.compute(n2(_,n,l,S,O,E,d,x,o),{inputs:_})},ug=(e,t)=>{let n=t.format==="NHWC",o=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&o.push(e.inputs[2]);let u=[0,t.pads[0],0,t.pads[1]],l=[1].concat(t.strides),d=[1].concat(t.dilations),p=[1].concat(t.kernelShape),a=to({...t,pads:u,strides:l,dilations:d,kernelShape:p},o);Ts(e,o,a,r=>n?[r[0],r[2],r[3]]:[r[0],r[1],r[3]])},lg=(e,t,n)=>{let o=n.format==="NHWC"?"channelsLast":"channelsFirst",u=to(n,t),l=n.autoPad==="NOTSET"?n.pads:n.autoPad,d=i2(t[0].dims,t[1].dims,n.strides,n.dilations,l,!1,o);e.compute(o2(t,u,d.outShape,[d.filterDepth,d.filterHeight,d.filterWidth],[d.padInfo.front,d.padInfo.top,d.padInfo.left],o))},rl=(e,t)=>{if(sg(e.inputs,t),e.inputs[0].dims.length===3)ug(e,t);else if(e.inputs[0].dims.length===5)lg(e,e.inputs,t);else{let n=to(t,e.inputs);Ts(e,e.inputs,n)}}}),u2,$E=C(()=>{"use strict";oe(),Xt(),ae(),ue(),u2=(e,t,n)=>{let o=e.length>2,u=t.outputShape,l=t.format==="NHWC",d=t.group,p=e[1].dims,a=p[2]/d,r=p[3],i=l?Le(a):1,s=l&&r===1&&a>=4,c=s?Math.floor(a/4)*4:Math.floor(a/i)*i,h=a-c,m=l?Le(r):1,b=l?r===1?i:m:1,x=R.size(u)/m,$=[Math.ceil(x/64),1,1];ve("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${$}`);let _=["rank","rank"],S=[t.strides[0],t.strides[1]],O=[t.kernelShape[l?1:2],t.kernelShape[l?2:3]],E=[t.dilations[0],t.dilations[1]],P=[O[0]+(t.dilations[0]<=1?0:(t.kernelShape[l?1:2]-1)*(t.dilations[0]-1)),O[1]+(t.dilations[1]<=1?0:(t.kernelShape[l?2:3]-1)*(t.dilations[1]-1))],k=[P[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),P[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],I=[{type:12,data:x},{type:12,data:S},{type:12,data:O},{type:12,data:E},{type:12,data:P},{type:6,data:k},{type:12,data:c},{type:12,data:a},{type:12,data:r},...ie(e[0].dims,e[1].dims)];o&&(I.push(...ie(e[2].dims)),_.push("rank")),I.push(...ie(u));let j=G=>{let ee=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:S.length},{name:"filter_dims",type:"u32",length:O.length},{name:"dilations",type:"u32",length:O.length},{name:"effective_filter_dims",type:"u32",length:P.length},{name:"pads",type:"i32",length:k.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],V=Xe(e[0].dataType),D=l?1:2,se=l?2:3,v=l?3:1,N=B("W",e[1].dataType,e[1].dims.length,b),L=B("Dy",e[0].dataType,e[0].dims.length,i),X=[L,N];o&&X.push(B("bias",e[2].dataType,[u[v]].length,m));let W=Q("result",e[0].dataType,u.length,m),te=()=>{let K="";if(s)i===4?K+=`
        let xValue = ${L.getByOffset("x_offset")};
        let wValue = ${N.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:i===2?K+=`
          dotProd = dotProd + dot(vec4<${V}>(${L.getByOffset("x_offset")}, ${L.getByOffset("x_offset + 1u")}), vec4<${V}>(${N.getByOffset("w_offset")}, ${N.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:i===1&&(K+=`
          dotProd = dotProd + dot(vec4<${V}>(${L.getByOffset("x_offset")}, ${L.getByOffset("x_offset + 1u")}, ${L.getByOffset("x_offset + 2u")}, ${L.getByOffset("x_offset + 3u")}), vec4<${V}>(${N.getByOffset("w_offset")}, ${N.getByOffset("w_offset + 1u")}, ${N.getByOffset("w_offset + 2u")}, ${N.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(K+=`
                  let xValue = ${l?L.getByOffset(`${L.indicesToOffset(`${L.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i}`):L.get("batch","inputChannel","idyR","idyC")};
        `,i===1)K+=`
          let w_offset = ${N.indicesToOffset(`${N.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${N.getByOffset(`w_offset / ${b}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let q=0;q<i;q++)K+=`
            let wValue${q} = ${N.getByOffset(`${N.indicesToOffset(`${N.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${q}, wOutChannel)`)} / ${b}`)};
            dotProd = dotProd + xValue[${q}] * wValue${q};`;return K},F=()=>{if(h===0)return"";if(!s)throw new Error(`packInputAs4 ${s} is not true.`);let K="";if(i===1){K+="dotProd = dotProd";for(let q=0;q<h;q++)K+=`
            + ${L.getByOffset(`x_offset + ${q}`)} * ${N.getByOffset(`w_offset + ${q}`)}`;K+=";"}else if(i===2){if(h!==2)throw new Error(`Invalid inputChannelsRemainder ${h}.`);K+=`
          let xValue = ${L.getByOffset("x_offset")};
          let wValue = ${N.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return K},J=`
            let outputIndices = ${W.offsetToIndices(`global_idx * ${m}`)};
            let batch = ${W.indicesGet("outputIndices",0)};
            let d1 = ${W.indicesGet("outputIndices",v)};
            let r = ${W.indicesGet("outputIndices",D)};
            let c = ${W.indicesGet("outputIndices",se)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${W.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${V}(dyRCorner) + ${V}(wR)) / ${V}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${V}(uniforms.Dy_shape[${D}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${V}(dyCCorner) + ${V}(wC)) / ${V}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${V}(uniforms.Dy_shape[${se}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${s?`
                var x_offset = ${L.indicesToOffset(`${L.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i};
                var w_offset = ${N.indicesToOffset(`${N.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${b};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${s?4:i}) {
                  ${te()}
                  inputChannel = inputChannel + ${s?4:i};
                }
                ${F()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${o?` + bias[d1 / ${m}]`:""};
            ${W.setByOffset("global_idx","value")};
          `;return`
    ${G.registerUniforms(ee).declareVariables(...X,W)}
      ${G.mainStart()}
      ${G.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${J}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${i}${b}${m}${s}${h}`,inputDependencies:_},getRunData:()=>({dispatchGroup:{x:$[0],y:$[1],z:$[2]},outputs:[{dims:n?n(u):u,dataType:e[0].dataType}],programUniforms:I}),getShaderSource:j}}}),dg,pg,cg,Is,l2,hg,Ss,fg,d2,TE=C(()=>{"use strict";$E(),an(),br(),dg=(e,t,n,o,u,l)=>(e-1)*t+n+(o-1)*u+1-l,pg=(e,t,n,o,u)=>{let l=Math.floor(e/2);t==="SAME_UPPER"?(n[o]=l,n[u]=e-l):t==="SAME_LOWER"&&(n[o]=e-l,n[u]=l)},cg=(e,t,n,o,u,l,d,p,a,r)=>{let i=e.length-2,s=r.length===0;a.length<i&&a.push(...Array(i-a.length).fill(0));let c=e[0],h=t[p?3:1]*u;for(let m=0,b=e.length-i-(p?1:0);m<i;++m,++b){let x=e[b],$=s?x*d[m]:r[m],_=dg(x,d[m],l[m],t[b],n[m],$);pg(_,o,l,m,m+i),s&&r.push(d[m]*(x-1)+a[m]+(t[b]-1)*n[m]+1-l[m]-l[m+i])}r.splice(0,0,c),r.splice(p?3:1,0,h)},Is=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((s,c)=>s*c,1)===0){n.length=0;for(let s=2;s<t[1].dims.length;++s)n.push(t[1].dims[s])}let o=e.format==="NHWC";n.splice(0,0,t[1].dims[0]),n.splice(o?3:1,0,t[1].dims[1]);let u=e.pads.slice(),l=e.outputShape.slice(),d=e.outputPadding.slice(),p=t[0].dims,a=e.dilations.slice();if(a.reduce((s,c)=>s+c,0)===0){let s=t[0].dims.length-2;a=new Array(s).fill(1)}let r=e.strides.slice();if(r.reduce((s,c)=>s+c,0)===0){let s=t[0].dims.length-2;r=new Array(s).fill(1)}cg(p,n,a,e.autoPad,e.group,u,r,o,d,l);let i=Object.assign({},e);return Object.assign(i,{kernelShape:n,pads:u,outputPadding:d,outputShape:l,dilations:a,strides:r}),i},l2=e=>{let t=kl(e),n=e.format,o=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],u=e.dilations,l=e.group??1,d=e.kernelShape,p=e.pads,a=e.strides,r=e.wIsConst(),i=e.outputPadding,s=e.outputShape;return{autoPad:o,format:n,dilations:u,group:l,kernelShape:d,outputPadding:i,outputShape:s,pads:p,strides:a,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},hg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],o=e[1].dims[0];if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let u=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==u))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.reduce((d,p)=>d+p,0)>0&&t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.reduce((d,p)=>d+p,0)>0&&t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.reduce((d,p)=>d+p,0)>0&&t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.outputPadding.length!==l&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${l}D`);if(t.kernelShape.reduce((d,p)=>d+p,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Ss=(e,t,n,o)=>{let u=e.kernelCustomData.wT??e.compute(ct(t[1],[2,3,0,1]),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=u);let l=[t[0],u];t.length===3&&l.push(t[2]),e.compute(u2(l,n,o),{inputs:l})},fg=(e,t)=>{let n=t.format==="NHWC",o=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&o.push(e.inputs[2]);let u=t.kernelShape;(u.length===0||u[0]===0)&&(u=[e.inputs[1].dims[2]]);let l=t.dilations;(l.length===0||l[0]===0)&&(l=[1]);let d=t.strides;(d.length===0||d[0]===0)&&(d=[1]);let p=t.pads;p.length===0&&(p=[0,0]),p=[0,p[0],0,p[1]],d=[1].concat(d),l=[1].concat(l),u=[1].concat(u);let a=t.outputPadding;a=[0].concat(a);let r=Is({...t,pads:p,strides:d,dilations:l,kernelShape:u,outputPadding:a},o);Ss(e,o,r,i=>n?[i[0],i[2],i[3]]:[i[0],i[1],i[3]])},d2=(e,t)=>{if(hg(e.inputs,t),e.inputs[0].dims.length===3)fg(e,t);else{let n=Is(t,e.inputs);Ss(e,e.inputs,n)}}}),mg,p2,c2,IE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),mg=(e,t,n,o)=>{let u=R.size(t),l=t.length,d=B("input",e,l),p=Q("output",e,l),a=n.dataType===6?n.getInt32Array()[0]:Number(n.getBigInt64Array()[0]),r=R.normalizeAxis(a,l),i=s=>{let c=` i32(${d.indicesGet("inputIndices","uniforms.axis")}) `,h=re("uniforms.input_shape","uniforms.axis",l),m=o.reverse?c+(o.exclusive?" + 1":""):"0",b=o.reverse?h:c+(o.exclusive?"":" + 1");return`
                ${s.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(d,p)}
                ${s.mainStart()}
                  ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${p.offsetToIndices("global_idx")};
                  var sum = ${p.type.value}(0);
                  let first : i32 = ${m};
                  let last : i32 = ${b};
                  for (var i : i32 = first; i < last; i++) {
                    ${d.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${d.getByIndices("inputIndices")};
                  }
                  ${p.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:o.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:[{type:12,data:u},{type:12,data:r},...ie(t,t)]}),getShaderSource:i}},p2=(e,t)=>{let n=e.inputs[0].dims,o=e.inputs[0].dataType,u=e.inputs[1];e.compute(mg(o,n,u,t),{inputs:[0]})},c2=e=>{let t=e.exclusive===1,n=e.reverse===1;return Ie({exclusive:t,reverse:n})}}),gg,bg,yg,h2,f2,SE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),gg=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},bg=(e,t,n,o)=>{let u=[];u.push(`fn perm(i: ${o.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`);for(let l=0;l<t;++l)u.push(n.indicesSet("a",e[l],`i[${l}]`));return u.push("return a;}"),u.join(`
`)},yg=(e,t)=>{let n,o,u,l,d,p,a=t.format==="NHWC",r=t.blocksize,i=t.mode==="DCR";a?([n,o,u,l]=e.dims,d=i?[n,o,u,r,r,l/r**2]:[n,o,u,l/r**2,r,r],p=i?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([n,o,u,l]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],d=i?[n,r,r,l/r**2,o,u]:[n,l/r**2,r,r,o,u],p=i?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let s=e.reshape(d),c=s.dims.length,h=e.dataType,m=B("a",h,c),b=Q("output",h,c),x=$=>`
  ${$.registerUniform("output_size","u32").declareVariables(m,b)}

  ${bg(p,c,m,b)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",m.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:$=>{let _=a?[n,o*r,u*r,l/r**2]:[n,l/r**2,o*r,u*r],S=R.size(_),O=s.dims,E=R.sortBasedOnPerm(O,p);return{outputs:[{dims:_,dataType:$[0].dataType}],dispatchGroup:{x:Math.ceil(S/64)},programUniforms:[{type:12,data:S},...ie(O,E)]}},getShaderSource:x}},h2=(e,t)=>{gg(e.inputs),e.compute(yg(e.inputs[0],t))},f2=e=>Ie({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Gt,Zn,ro,Os,ir,_g,wg,vg,Es,As,Ps,xg,$g,ks,Tg,m2,g2,OE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Gt=256,Zn=512,ro=2*Math.PI,Os=e=>{let t=[],n=e;for(let o of[4,2,3,5])for(;n%o===0;)t.push(o),n/=o;return n===1?t:void 0},ir=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},_g=(e,t,n,o,u)=>{let l=n/e,d=Zn-o,p=r=>`smem[${d}u + base + ${r*t}u]`,a=`  for (var t = local_idx; t < ${l}u; t += ${Gt}u) {
`;a+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,a+=`    var leg: array<vec2<f32>, 5>;
`;for(let r=0;r<e;r++){let i=`${o}u + t + ${r*l}u`;if(r===0)a+=`    leg[0] = smem[${i}];
`;else{let s=u*ro*r/(e*t);a+=`    { let a = ${ir(s)} * angleUnit; leg[${r}] = cmul(smem[${i}], vec2<f32>(cos(a), sin(a))); }
`}}if(a+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)a+=`    ${p(0)} = leg[0] + leg[1];
    ${p(1)} = leg[0] - leg[1];
`;else if(e===4){let r=u<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";a+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,a+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,a+=`    let oddRot = ${r};
`,a+=`    ${p(0)} = evenSum + oddSum;
    ${p(1)} = evenDiff + oddRot;
`,a+=`    ${p(2)} = evenSum - oddSum;
    ${p(3)} = evenDiff - oddRot;
`}else for(let r=0;r<e;r++){let i=["leg[0]"];for(let s=1;s<e;s++){let c=u*ro*(s*r)/e,h=ir(Math.cos(c)),m=ir(Math.sin(c));i.push(`vec2<f32>(leg[${s}].x*${h} - leg[${s}].y*${m}, leg[${s}].x*${m} + leg[${s}].y*${h})`)}a+=`    ${p(r)} = ${i.join(" + ")};
`}return`${a}  }
  workgroupBarrier();
`},wg=(e,t,n)=>{let o="",u=1,l=0;for(let d of e)o+=_g(d,u,t,l,n),u*=d,l=Zn-l;return{code:o,resultOffset:l}},vg=(e,t,n,o,u)=>{let l=e.dims,d=l.length,p=l[d-1],a=l[t],r=n&&o?(a-1)*2:a;u!==void 0&&(r=u);let i=n&&o?1:2,s=o&&!n?Math.floor(r/2)+1:r,c=l.slice();c[t]=s,c[d-1]=i;let h=1;for(let b=t+1;b<d-1;b++)h*=l[b];let m=R.size(l)/p/a;return{dataType:e.dataType,outputDims:c,length:r,signalLength:a,inner:h,batch:m,inputComponents:p,outputComponents:i,outputLength:s,inverse:n,onesided:o}},Es=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),As=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],Ps=(e,t,n)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,n),xg=e=>{let{dataType:t,length:n,inputComponents:o,outputComponents:u,inverse:l,onesided:d}=e,p=Ke(t),a=l?1:-1,r=l?1/n:1,i=Os(n),s=c=>{let h=B("x",t,[1]),m=Q("y",t,[1]),b=E=>{let P=`inBase + (${E}) * uniforms.inner * ${o}u`,k=`f32(${h.getByOffset(P)})`,I=o===2?`f32(${h.getByOffset(`${P} + 1u`)})`:"0.0";return`vec2<f32>(${k}, ${I})`},x;if(l&&d){let E=Math.floor(n/2)+1,P=n%2===0?`select(provided, provided - 1u, provided == ${E}u)`:"provided";x=`
    let provided = min(uniforms.signalLength, ${E}u);
    for (var i = local_idx; i < ${n}u; i += ${Gt}u) {
      if (i < provided) { smem[i] = ${b("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${P}; k += ${Gt}u) {
      let h = smem[k];
      smem[${n}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else x=`
    let loadCount = min(uniforms.signalLength, ${n}u);
    for (var i = local_idx; i < ${n}u; i += ${Gt}u) {
      if (i < loadCount) { smem[i] = ${b("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:$,resultOffset:_}=wg(i,n,a),S=r===1?`smem[${_}u + i]`:`smem[${_}u + i] * ${ir(r)}`,O=u===2?m.setByOffset("off + 1u",`${p}(v.y)`):"";return`
  ${Ps(c,h,m)}
  var<workgroup> smem: array<vec2<f32>, ${2*Zn}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${c.mainStart(Gt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${o}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${u}u;
    ${x}
${$}    for (var i = local_idx; i < uniforms.outputLength; i += ${Gt}u) {
      let v = ${S};
      let off = outBase + i * uniforms.inner * ${u}u;
      ${m.setByOffset("off",`${p}(v.x)`)}
      ${O}
    }
  }`};return{name:"DFT",shaderCache:{hint:Es(e,"fft"),inputDependencies:["type"]},getShaderSource:s,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:As(e),dispatchGroup:{x:e.batch}})}},$g=e=>{let{dataType:t,length:n,inputComponents:o,outputComponents:u,inverse:l,onesided:d}=e,p=Ke(t),a=l?1:-1,r=l?1/n:1,i=s=>{let c=B("x",t,[1]),h=Q("y",t,[1]),m=S=>{let O=`inBase + (${S}) * uniforms.inner * ${o}u`,E=`f32(${c.getByOffset(O)})`,P=o===2?`f32(${c.getByOffset(`${O} + 1u`)})`:"0.0";return`vec2<f32>(${E}, ${P})`},b=l&&d?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(n/2)+1}u);
    if (k < provided) { return ${m("k")}; }
    let m = ${n}u - k;
    if (m < provided) {
      let h = ${m("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${m("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,x=`
      let angle = ${ir(a*ro)} * f32(knMod) / ${ir(n)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${n}u) { knMod -= ${n}u; }`,$=u===2?h.setByOffset("off + 1u",`${p}(v.y)`):"",_=r===1?"acc":`acc * ${ir(r)}`;return`
  ${Ps(s,c,h)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${b}
  ${s.mainStart(Gt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${o}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${u}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${Gt}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${n}u; n++) {${x}
      }
      let v = ${_};
      let off = outBase + k * uniforms.inner * ${u}u;
      ${h.setByOffset("off",`${p}(v.x)`)}
      ${$}
    }
  }`};return{name:"DFT",shaderCache:{hint:Es(e,"direct"),inputDependencies:["type"]},getShaderSource:i,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:As(e),dispatchGroup:{x:e.batch}})}},ks=e=>{if(!e||e.dataType===0)return;if(R.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},Tg=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let n=t[t.length-1];if(n!==1&&n!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},m2=(e,t)=>{Tg(e.inputs);let n=e.inputs[0],o=n.dims.length,u=t.inverse!==0,l=t.onesided!==0,d=ks(e.inputs[1]);if(d!==void 0&&d<=0)throw new Error("dft_length must be greater than zero.");let p=R.normalizeAxis(ks(e.inputs[2])??t.axis,o);if(p===o-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(u&&l&&n.dims[o-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let a=vg(n,p,u,l,d);if(a.length<=0)throw new Error(`Invalid DFT length: ${a.length}`);let r=a.length<=Zn&&Os(a.length)!==void 0?xg(a):$g(a);e.compute(r,{inputs:[0]})},g2=e=>Ie({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),no,Yn,Ds,Ig,Sg,Og,Eg,Cs,Ag,b2,y2,EE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),no="[a-zA-Z]|\\.\\.\\.",Yn="("+no+")+",Ds="^"+Yn+"$",Ig="("+Yn+",)*"+Yn,Sg="^"+Ig+"$",Og=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let n=this.symbolToIndices.get(e);n===void 0?n=[t]:n.push(t),this.symbolToIndices.set(e,n)}},Eg=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[n,o]=t.includes("->")?t.split("->",2):[t,""];if(!n.match(RegExp(Sg)))throw new Error("Invalid LHS term");if(n.split(",").forEach((u,l)=>{let d=e[l].dims.slice();if(!u.match(RegExp(Ds)))throw new Error("Invalid LHS term");let p=this.processTerm(u,!0,d,l);this.lhs.push(p)}),o==="")o+=[...this.symbolToInfo.entries()].filter(([u,l])=>l.count===1||u==="...").map(([u])=>u).join("");else if(!o.match(RegExp(Yn)))throw new Error("Invalid RHS");o.match(RegExp(no,"g"))?.forEach(u=>{if(u==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let l=this.symbolToInfo.get(u);if(l===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(l.dimValue)}}),this.rhs=this.processTerm(o,!1,this.outputDims)}addSymbol(e,t,n){let o=this.symbolToInfo.get(e);if(o!==void 0){if(o.dimValue!==t&&o.count!==1)throw new Error("Dimension mismatch");o.count++,o.inputIndices.push(n)}else o={count:1,dimValue:t,inputIndices:[n]};this.symbolToInfo.set(e,o)}processTerm(e,t,n,o=-1){let u=n.length,l=!1,d=[],p=0;if(!e.match(RegExp(Ds))&&!t&&e!=="")throw new Error("Invalid LHS term");let a=e.match(RegExp(no,"g")),r=new Og(o);return a?.forEach((i,s)=>{if(i==="..."){if(l)throw new Error("Only one ellipsis is allowed per input term");l=!0;let c=u-a.length+1;if(c<0)throw new Error("Ellipsis out of bounds");if(d=n.slice(p,p+c),this.hasEllipsis){if(this.ellipsisDims.length!==d.length||this.ellipsisDims.toString()!==d.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=d;else throw new Error("Ellipsis must be specified in the LHS");for(let h=0;h<d.length;h++){let m=String.fromCharCode(48+h);r.addSymbol(m,s+h),this.addSymbol(m,n[p++],o)}}else r.addSymbol(i,s+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(i,n[p++],o)}),r}},Cs=e=>e+"_max",Ag=(e,t,n,o)=>{let u=e.map(r=>r.length).map((r,i)=>B(`input${i}`,t,r)),l=R.size(o),d=Q("output",t,o.length),p=[...n.symbolToInfo.keys()].filter(r=>!n.rhs.symbolToIndices.has(r)),a=r=>{let i=[],s="var prod = 1.0;",c="var sum = 0.0;",h="sum += prod;",m=[],b=[],x=[],$=[],_=n.symbolToInfo.size===n.rhs.symbolToIndices.size;n.symbolToInfo.forEach((O,E)=>{if(n.rhs.symbolToIndices.has(E)){let P=n.rhs.symbolToIndices.get(E)?.[0];P!==void 0&&n.lhs.forEach((k,I)=>{if(O.inputIndices.includes(I)){let j=k.symbolToIndices.get(E);if(j===void 0)throw new Error("Invalid symbol error");j.forEach(G=>{i.push(`${u[I].indicesSet(`input${I}Indices`,G,d.indicesGet("outputIndices",P))}`)})}})}else n.lhs.forEach((P,k)=>{if(O.inputIndices.includes(k)){let I=P.symbolToIndices.get(E);if(I===void 0)throw new Error("Invalid symbol error");I.forEach(j=>{m.push(`${u[k].indicesSet(`input${k}Indices`,j,`${E}`)}`)}),$.push(`prod *= ${u[k].getByIndices(`input${k}Indices`)};`)}}),b.push(`for(var ${E}: u32 = 0; ${E} < uniforms.${Cs(E)}; ${E}++) {`),x.push("}")});let S=_?[...i,`let sum = ${u.map((O,E)=>O.getByIndices(`input${E}Indices`)).join(" * ")};`]:[...i,c,...b,...m,s,...$,h,...x];return`
            ${r.registerUniforms(p.map(O=>({name:`${Cs(O)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...u,d)}

            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${d.offsetToIndices("global_idx")};
            ${u.map((O,E)=>`var input${E}Indices: ${u[E].type.indices};`).join(`
`)}
            ${S.join(`
`)};
            ${d.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:n.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let r=p.filter(s=>n.symbolToInfo.has(s)).map(s=>({type:12,data:n.symbolToInfo.get(s)?.dimValue||0}));r.push({type:12,data:l});let i=e.map((s,c)=>[...ie(s)]).reduce((s,c)=>s.concat(c),r);return i.push(...ie(o)),{outputs:[{dims:o,dataType:t}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:i}},getShaderSource:a}},b2=(e,t)=>{let n=new Eg(e.inputs,t.equation),o=n.outputDims,u=e.inputs.map((l,d)=>l.dims);e.compute(Ag(u,e.inputs[0].dataType,n,o))},y2=e=>{let t=e.equation.replace(/\s+/g,"");return Ie({equation:t})}}),Pg,Ns,kg,Dg,_2,AE=C(()=>{"use strict";oe(),ae(),ue(),Pg=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),o=n.length<t.length?0:n.length-t.length,u=t.length<n.length?0:t.length-n.length;for(;o<n.length&&u<t.length;++o,++u)if(n[o]!==t[u]&&n[o]!==1&&t[u]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Ns=(e,t)=>{let n=e.length-t.length,o=[];for(let u=0;u<n;++u)o.push(e[u]);for(let u=0;u<t.length;++u)o.push(t[u]===1?e[u+n]:t[u]);return o},kg=(e,t)=>e.length>t.length?Ns(e,t):Ns(t,e),Dg=e=>{let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),o=kg(t,n),u=e[0].dataType,l=u===9||R.size(t)===1,d=u===9||t.length>0&&t[t.length-1]%4===0?4:1,p=l||o.length>0&&o[o.length-1]%4===0?4:1,a=Math.ceil(R.size(o)/p),r=s=>{let c=B("input",u,t.length,d),h=Q("output",u,o.length,p),m;if(u===9){let b=(x,$,_="")=>`
          let outputIndices${$} = ${h.offsetToIndices(`outputOffset + ${$}u`)};
          let offset${$} = ${c.broadcastedIndicesToOffset(`outputIndices${$}`,h)};
          let index${$} = offset${$} / 4u;
          let component${$} = offset${$} % 4u;
          ${x}[${$}] = ${_}(${c.getByOffset(`index${$}`)}[component${$}]);
        `;m=`
        let outputOffset = global_idx * ${p};
        var data = vec4<u32>(0);
        ${b("data",0,"u32")}
        ${b("data",1,"u32")}
        ${b("data",2,"u32")}
        ${b("data",3,"u32")}
        ${h.setByOffset("global_idx","data")}
      }`}else m=`
        let outputIndices = ${h.offsetToIndices(`global_idx * ${p}`)};
        let inputOffset = ${c.broadcastedIndicesToOffset("outputIndices",h)};
        let data = ${h.type.value}(${c.getByOffset(`inputOffset / ${d}`)});
        ${h.setByOffset("global_idx","data")}
      }`;return`
    ${s.registerUniform("vec_size","u32").declareVariables(c,h)}
    ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${m}`},i=[{type:12,data:a},...ie(t,o)];return{name:"Expand",shaderCache:{hint:`${o.length};${d}${p}`,inputDependencies:["rank"]},getShaderSource:r,getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:i})}},_2=e=>{Pg(e.inputs),e.compute(Dg(e.inputs),{inputs:[0]})}}),Cg,w2,PE=C(()=>{"use strict";oe(),ae(),ue(),Pl(),Cg=e=>{let t=e[0].dataType,n=R.size(e[0].dims),o=R.size(e[1].dims),u=o%4===0,l=d=>{let p=B("x",t,[1],4),a=B("bias",t,[1],4),r=Q("y",t,[1],4),i=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],s=h=>`
      let bias${h}_offset: u32 = (global_idx * 4 + ${h}) % uniforms.bias_size;
      let bias${h} = ${a.getByOffset(`bias${h}_offset / 4`)}[bias${h}_offset % 4];`,c=u?`
      let bias = ${a.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${s(0)}${s(1)}${s(2)}${s(3)}
      let bias = ${p.type.value}(bias0, bias1, bias2, bias3);`;return`${d.registerUniforms(i).declareVariables(p,a,r)}

    ${Yu(Ke(t))}

    ${d.mainStart($n)}
      ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${p.getByOffset("global_idx")};
      ${c}
      let x_in = x + bias;
      ${r.setByOffset("global_idx",Ju("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${u}`,inputDependencies:["type","type"]},getShaderSource:l,getRunData:d=>({outputs:[{dims:d[0].dims,dataType:d[0].dataType}],programUniforms:[{type:12,data:Math.ceil(n/4)},{type:12,data:o}],dispatchGroup:{x:Math.ceil(n/$n/4)}})}},w2=e=>{e.inputs.length<2||R.size(e.inputs[1].dims)===0?Mv(e):e.compute(Cg(e.inputs))}}),Ng,zg,v2,x2,kE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Ng=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},zg=(e,t)=>{let n=e[0].dims,o=e[1].dims,u=n.length,l=R.normalizeAxis(t.axis,u),d=n.slice(0);d.splice(l,1,...o);let p=n[l],a=e[0].dataType===9?4:1,r=Math.ceil(R.size(d)/a),i=[{type:12,data:r},{type:6,data:p},{type:12,data:l},...ie(e[0].dims,e[1].dims,d)],s=c=>{let h=B("data",e[0].dataType,e[0].dims.length,a),m=B("inputIndices",e[1].dataType,e[1].dims.length),b=Q("output",e[0].dataType,d.length,a),x=_=>{let S=o.length,O=`var indicesIndices${_}  = ${m.type.indices}(0);`;for(let E=0;E<S;E++)O+=`${S>1?`indicesIndices${_}[${E}]`:`indicesIndices${_}`} = ${d.length>1?`outputIndices${_}[uniforms.axis + ${E}]`:`outputIndices${_}`};`;O+=`
          var idx${_} = ${m.getByIndices(`indicesIndices${_}`)};
          if (idx${_} < 0) {
            idx${_} = idx${_} + uniforms.axisDimLimit;
          }
          var dataIndices${_} : ${h.type.indices};
        `;for(let E=0,P=0;E<u;E++)E===l?(O+=`${u>1?`dataIndices${_}[${E}]`:`dataIndices${_}`} = u32(idx${_});`,P+=S):(O+=`${u>1?`dataIndices${_}[${E}]`:`dataIndices${_}`} = ${d.length>1?`outputIndices${_}[${P}]`:`outputIndices${_}`};`,P++);return O},$;if(e[0].dataType===9){let _=(S,O,E="")=>`
          let outputIndices${O} = ${b.offsetToIndices(`outputOffset + ${O}u`)};
          ${x(O)};
          let offset${O} = ${h.indicesToOffset(`dataIndices${O}`)};
          let index${O} = offset${O} / 4u;
          let component${O} = offset${O} % 4u;
          ${S}[${O}] = ${E}(${h.getByOffset(`index${O}`)}[component${O}]);
        `;$=`
        let outputOffset = global_idx * ${a};
        var value = vec4<u32>(0);
        ${_("value",0,"u32")}
        ${_("value",1,"u32")}
        ${_("value",2,"u32")}
        ${_("value",3,"u32")}
        ${b.setByOffset("global_idx","value")}
      `}else $=`
      let outputIndices = ${b.offsetToIndices("global_idx")};
      ${x("")};
      let value = ${h.getByIndices("dataIndices")};
      ${b.setByOffset("global_idx","value")};
      `;return`
      ${c.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(h,m,b)}
      ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${$}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:i}),getShaderSource:s}},v2=e=>Ie({axis:e.axis}),x2=(e,t)=>{let n=e.inputs;Ng(n),e.compute(zg(e.inputs,t))}}),Rg,$2,T2,DE=C(()=>{"use strict";oe(),ae(),ue(),Rg=(e,t,n,o,u,l,d,p,a)=>{let r=[{type:12,data:l},{type:12,data:o},{type:12,data:u},{type:12,data:n},{type:12,data:d},{type:12,data:p},{type:12,data:a}],i=[l];r.push(...ie(t.dims,i));let s=c=>{let h=B("indices_data",t.dataType,t.dims.length),m=Q("input_slice_offsets_data",12,1,1),b=[h,m],x=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:u.length},{name:"sizes_from_slice_dims_data",type:"u32",length:n.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${c.registerUniforms(x).declareVariables(...b)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${u.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${n.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${u.length}_${n.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:r}),getShaderSource:s},{inputs:[t],outputs:[-1]})[0]},$2=(e,t)=>{let n=e.inputs,o=n[0].dims,u=n[0].dataType,l=n[1].dims,d=l[l.length-1],p=R.sizeToDimension(l,l.length-1),a=R.sizeFromDimension(o,t.batchDims+d),r=R.sizeToDimension(o,t.batchDims),i=R.sizeFromDimension(o,t.batchDims),s=p/r,c=new Array(d),h=a;for(let O=0;O<d;++O)c[d-1-O]=h,h*=o[t.batchDims+d-1-O];let m=Rg(e,n[1],c,t.batchDims,o,p,s,i,d),b=t.batchDims+d;if(b>o.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let x=l.slice(0,-1).concat(o.slice(b)),$=R.size(x),_=[{type:12,data:$},{type:12,data:a},...ie(n[0].dims,m.dims,x)],S=O=>{let E=B("data",n[0].dataType,n[0].dims.length),P=B("slice_offsets",12,m.dims.length),k=Q("output",n[0].dataType,x.length);return`
          ${O.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(E,P,k)}
            ${O.mainStart()}
            ${O.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:u}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:_}),getShaderSource:S},{inputs:[n[0],m]})},T2=e=>({batchDims:e.batch_dims,cacheKey:""})}),Bg,Mg,I2,S2,CE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Bg=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let n=R.normalizeAxis(t.quantizeAxis,e[0].dims.length),o=t.blockSize,u=e[0],l=e[2],d=e.length===4?e[3]:void 0;if(l.dims.length!==u.dims.length||!u.dims.map((p,a)=>a===n?Math.ceil(p/o)===l.dims[a]:p===l.dims[a]).reduce((p,a)=>p&&a,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(d){if(d.dataType!==u.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(d.dims.length!==l.dims.length||!d.dims.map((p,a)=>p===l.dims[a]).reduce((p,a)=>p&&a,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Mg=(e,t)=>{let n=e[0].dims,o=e[1].dims,u=n.length,l=R.normalizeAxis(t.gatherAxis,u),d=R.normalizeAxis(t.quantizeAxis,u),p=n.slice(0);p.splice(l,1,...o);let a=R.size(p),r=e[2].dataType,i=e[0].dataType===22,s=[{type:12,data:a},{type:12,data:d},{type:12,data:l},{type:12,data:t.blockSize},...ie(...e.map((h,m)=>h.dims),p)],c=h=>{let m=B("data",e[0].dataType,e[0].dims.length),b=B("inputIndices",e[1].dataType,e[1].dims.length),x=B("scales",e[2].dataType,e[2].dims.length),$=e.length>3?B("zeroPoint",e[3].dataType,e[3].dims.length):void 0,_=Q("output",r,p.length),S=[m,b,x];$&&S.push($);let O=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${h.registerUniforms(O).declareVariables(...S,_)}
        ${h.mainStart()}
        let output_indices = ${_.offsetToIndices("global_idx")};
        var indices_indices = ${b.type.indices}(0);
        ${o.length>1?`
          for (var i: u32 = 0; i < ${o.length}; i++) {
            let index = ${_.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${b.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${_.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${m.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${_.indicesGet("output_indices","i")};
          ${m.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${b.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${n[l]};
        }
        ${m.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${p.length}; i++) {
          let index = ${_.indicesGet("output_indices",`i + ${o.length} - 1`)};
          ${m.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${m.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${m.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${i?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${x.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${x.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${x.getByIndices("scale_indices")};
        ${$?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${$.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${$.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${i?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Ke(r)}(quantized_data - zero_point) * scale;
        ${_.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((h,m)=>m!==1).map(h=>h.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(h,m)=>"rank")},getRunData:()=>({outputs:[{dims:p,dataType:r}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:s}),getShaderSource:c}},I2=(e,t)=>{let n=e.inputs;Bg(n,t),e.compute(Mg(e.inputs,t))},S2=e=>Ie({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Fg,jg,O2,E2,NE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Fg=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},jg=(e,t)=>{let n=e[0].dims,o=e[0].dataType,u=n.length,l=e[1].dims,d=e[1].dataType,p=R.normalizeAxis(t.axis,u),a=n[p],r=l.slice(0),i=R.size(r),s=B("input",o,u),c=B("indicesInput",d,l.length),h=Q("output",o,r.length),m=[{type:12,data:i},{type:6,data:a},{type:12,data:p}];return m.push(...ie(n,l,r)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:m}),getShaderSource:b=>`
      ${b.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(s,c,h)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${h.offsetToIndices("global_idx")};

      var idx = ${c.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${s.type.indices}(outputIndices);
      ${s.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${s.getByIndices("inputIndices")};

      ${h.setByOffset("global_idx","value")};
  }`}},O2=e=>Ie({axis:e.axis}),E2=(e,t)=>{let n=e.inputs;Fg(n),e.compute(jg(e.inputs,t))}}),Lg,Ug,A2,P2,zE=C(()=>{"use strict";oe(),ae(),ue(),Lg=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Ug=(e,t)=>{let n=e[0].dims.slice(),o=e[1].dims.slice(),[u,l,d]=T1.getShapeOfGemmResult(n,t.transA,o,t.transB,e.length===3?e[2].dims:void 0),p=[u,l];if(!p)throw new Error("Can't use gemm on the given tensors");let a=16,r=Math.ceil(l/a),i=Math.ceil(u/a),s=!0,c=R.size(p),h=[{type:12,data:s?r:c},{type:12,data:u},{type:12,data:l},{type:12,data:d},{type:1,data:t.alpha},{type:1,data:t.beta}],m=["type","type"];e.length===3&&(h.push(...ie(e[2].dims)),m.push("rank")),h.push(...ie(p));let b=$=>{let _="";t.transA&&t.transB?_="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?_="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?_="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(_="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let S=t.alpha===1?"":"value *= uniforms.alpha;",O=B("a",e[0].dataType,e[0].dims),E=B("b",e[1].dataType,e[1].dims),P=O.type.value,k=null,I=[O,E];e.length===3&&(k=B("c",e[2].dataType,e[2].dims.length),I.push(k));let j=Q("output",e[0].dataType,p.length);I.push(j);let G=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${$.registerUniforms(G).declareVariables(...I)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${P}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${_}
    }

    ${S}
    ${k!=null?`let cOffset = ${k.broadcastedIndicesToOffset("vec2(m, n)",j)}; value += ${P}(uniforms.beta) * ${k.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},x=$=>{let _=B("a",e[0].dataType,e[0].dims),S=B("b",e[1].dataType,e[1].dims),O=null,E=[_,S];e.length===3&&(O=B("c",e[2].dataType,e[2].dims.length),E.push(O));let P=Q("output",e[0].dataType,p.length);E.push(P);let k=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],I="",j="";t.transA&&t.transB?(j=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,I="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(j=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,I="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(j=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,I="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(j=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,I="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let G=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${$.registerUniforms(k).declareVariables(...E)}
  var<workgroup> tile_a: array<array<${_.type.storage}, ${a}>, ${a}>;
  var<workgroup> tile_b: array<array<${S.type.storage}, ${a}>, ${a}>;
  ${$.mainStart([a,a,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${a};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${a};
    let num_tiles = (uniforms.K - 1) / ${a} + 1;
    var k_start = 0u;
    var value = ${P.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${j}
      k_start = k_start + ${a};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${a}; k++) {
        ${I}
      }
      workgroupBarrier();
    }

    ${G}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${O!=null?`let cOffset = ${O.broadcastedIndicesToOffset("vec2(m, n)",P)}; value += ${P.type.value}(uniforms.beta) * ${O.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return s?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:r*i},programUniforms:h}),getShaderSource:x}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:b}},A2=e=>{let t=e.transA,n=e.transB,o=e.alpha,u=e.beta;return{transA:t,transB:n,alpha:o,beta:u,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},P2=(e,t)=>{Lg(e.inputs),e.compute(Ug(e.inputs,t))}}),Rt,Wt,Ar,Pr,Vg,qg,Gg,Wg,Hg,Kg,Xg,Zg,k2,D2,RE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),[Rt,Wt,Ar,Pr]=[0,1,2,3],Vg=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},qg=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Gg=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Wg=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Hg=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Kg=(e,t,n)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Rt}] = batch;
     indices[${Wt}] = channel;`+(()=>{switch(n.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Ar}] = u32(r);
            indices[${Pr}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Ar}] = u32(clamp(r, 0, H - 1));
          indices[${Pr}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Ar}] = gs_reflect(r, border[1], border[3]);
          indices[${Pr}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${n.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Xg=(e,t,n)=>(()=>{switch(n.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Rt}], indices[${Wt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Rt}], indices[${Wt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Rt}], indices[${Wt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Rt}], indices[${Wt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Rt}], indices[${Wt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Rt}], indices[${Wt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${n.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Zg=(e,t)=>{let n=B("x",e[0].dataType,e[0].dims.length),o=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],u=B("grid",e[1].dataType,o.length,2),l=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(l=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Rt,Wt,Ar,Pr]=[0,3,1,2]);let d=Q("output",e[0].dataType,l.length),p=n.type.value,a=R.size(l),r=[{type:12,data:a},...ie(e[0].dims,o,l)],i=s=>`
  ${s.registerUniform("output_size","u32").declareVariables(n,u,d)}
  ${qg}
  ${Gg(p)}
  ${Wg(t)}
  ${Hg(t)}
  ${Kg(n,p,t)}

  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Ar}]);
      let W_in = i32(uniforms.x_shape[${Pr}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${d.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${Rt}], indices[${Ar}], indices[${Pr}]);
      let nxy = ${u.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Xg(d,p,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:s=>{let c=R.size(l);return{outputs:[{dims:l,dataType:s[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:r}},getShaderSource:i}},k2=(e,t)=>{Vg(e.inputs),e.compute(Zg(e.inputs,t))},D2=e=>Ie({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),rt,Yg,C2,zs,Jg,li,N2,z2=C(()=>{"use strict";oe(),ae(),Ue(),Sl(),Al(),ue(),br(),rt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Yg=(e,t)=>{let n=e[0],o=rt(e,1),u=rt(e,2),l=rt(e,3),d=rt(e,4),p=rt(e,5),a=rt(e,6),r=rt(e,7);if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let i=n.dims[0],s=n.dims[1],c=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],h=s,m=0,b=0,x=Math.floor(c/t.numHeads);if(a&&r&&R.size(a.dims)&&R.size(r.dims)){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(a.dims[0]!==i||a.dims[1]!==t.numHeads||a.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(r.dims[0]!==i||r.dims[1]!==t.numHeads||r.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(a.dims[2]!==r.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(r.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');m=a.dims[2],b=a.dims[2]}else if(a&&R.size(a.dims)||r&&R.size(r.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $;if(o&&R.size(o.dims)>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(o.dims.length<3||o.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==o.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(o.dims.length===3){if(o.dims[2]!==n.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');$=2,h=o.dims[1]}else if(o.dims.length===5){if(o.dims[2]!==t.numHeads||o.dims[3]!==2||o.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(u)throw new Error('Expect "value" be none when "key" has packed kv format.');$=5,h=o.dims[1]}else{if(o.dims[1]!==t.numHeads||o.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');$=0,h=o.dims[2]}}else{if(n.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(n.dims[2]!==t.numHeads||n.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}if(l&&R.size(l.dims)>0){if(l.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(o&&o.dims.length===5&&o.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let _=m+h,S=0;if(d&&R.size(d.dims)>0){S=8;let k=d.dims;throw k.length===1?k[0]===i?S=1:k[0]===3*i+2&&(S=3):k.length===2&&k[0]===i&&k[1]===_&&(S=5),S===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let O=!1,E=c;if(u&&R.size(u.dims)>0){if(u.dims.length!==3&&u.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==u.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(u.dims.length===3){if(h!==u.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');E=u.dims[2]}else{if(h!==u.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');E=u.dims[1]*u.dims[3],O=!0}}let P=!1;if(d&&R.size(d.dims)>0)throw new Error("Key padding mask is not supported");if(p&&R.size(p.dims)>0){if(p.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(p.dims[0]!==i||p.dims[1]!==t.numHeads||p.dims[2]!==s||p.dims[3]!==_)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:i,sequenceLength:s,pastSequenceLength:m,kvSequenceLength:h,totalSequenceLength:_,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:c,vHiddenSize:E,headSize:x,vHeadSize:Math.floor(E/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:S,scale:t.scale,broadcastResPosBias:P,passPastInKv:O,qkvFormat:$}},C2=e=>Ie({...e}),zs=Ie({perm:[0,2,1,3]}),Jg=(e,t,n,o,u,l,d)=>{let p=[o,u,l],a=R.size(p),r=[{type:12,data:a},{type:12,data:d},{type:12,data:l}],i=s=>{let c=Q("qkv_with_bias",t.dataType,p),h=B("qkv",t.dataType,p),m=B("bias",n.dataType,p),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${s.registerUniforms(b).declareVariables(h,m,c)}
  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:p,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:r}),getShaderSource:i},{inputs:[t,n],outputs:[-1]})[0]},li=(e,t,n,o,u,l,d,p)=>{let a=l;if(d&&R.size(d.dims)>0){if(o===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return a=Jg(e,l,d,t,o,n*u,p),a=a.reshape([t,o,n,u]),n===1||o===1?a:e.compute(ct(a,zs.perm),{inputs:[a],outputs:[-1]})[0]}else return l.dims.length===3&&(a=l.reshape([t,o,n,u])),n===1||o===1?a:e.compute(ct(a,zs.perm),{inputs:[a],outputs:[-1]})[0]},N2=(e,t)=>{let n=Yg(e.inputs,t),o=e.inputs[0],u=rt(e.inputs,1),l=rt(e.inputs,2),d=rt(e.inputs,3),p=rt(e.inputs,4),a=rt(e.inputs,5),r=rt(e.inputs,6),i=rt(e.inputs,7);if(o.dims.length===5)throw new Error("Packed QKV is not implemented");if(u?.dims.length===5)throw new Error("Packed KV is not implemented");let s=u&&l&&u.dims.length===4&&l.dims.length===4,c=li(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,o,d,0);if(s)return yi(e,c,u,l,p,void 0,r,i,a,n);if(!u||!l)throw new Error("key and value must be provided");let h=li(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.headSize,u,d,n.hiddenSize),m=li(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.vHeadSize,l,d,2*n.hiddenSize);yi(e,c,h,m,p,void 0,r,i,a,n)}}),Qg,eb,tb,rb,nl,R2,B2,M2=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Qg=e=>{if(!e||e.length<1)throw new Error("too few inputs")},eb=(e,t)=>{let n=[],o=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(u=>n.push(Number(u))),o=n.length),Ie({numOutputs:o,axis:t.axis,splitSizes:n})},tb=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${re("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,rb=e=>{let t=e.length,n=[];for(let o=0;o<t;++o){let u=e[o].setByIndices("indices","input[global_idx]");t===1?n.push(u):o===0?n.push(`if (output_number == ${o}u) { ${u} }`):o===t-1?n.push(`else { ${u} }`):n.push(`else if (output_number == ${o}) { ${u} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${n.join(`
`)}
      }`},nl=(e,t)=>{let n=e[0].dims,o=R.size(n),u=e[0].dataType,l=R.normalizeAxis(t.axis,n.length),d=new Array(t.numOutputs),p=B("input",u,n.length),a=new Array(t.numOutputs),r=[],i=[],s=0,c=[{type:12,data:o}];for(let m=0;m<t.numOutputs;m++){s+=t.splitSizes[m],a[m]=s;let b=n.slice();b[l]=t.splitSizes[m],i.push(b),d[m]=Q(`output${m}`,u,b.length),r.push({dims:i[m],dataType:e[0].dataType})}c.push({type:12,data:a},...ie(n,...i));let h=m=>`
  ${m.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",a.length).declareVariables(p,...d)}
  ${tb(a.length)}
  ${rb(d)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${p.offsetToIndices("global_idx")};
    var index = ${p.indicesGet("indices",l)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${re("uniforms.size_in_split_axis","output_number - 1u",a.length)};
      ${p.indicesSet("indices",l,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:h,getRunData:()=>({outputs:r,dispatchGroup:{x:Math.ceil(o/64)},programUniforms:c})}},R2=(e,t)=>{Qg(e.inputs);let n=e.inputs.length===1?t:eb(e.inputs,t);e.compute(nl(e.inputs,n),{inputs:[0]})},B2=e=>{let t=e.axis,n=e.splitSizes,o=e.numOutputs<0?n.length:e.numOutputs;if(o!==n.length)throw new Error("numOutputs and splitSizes length must be equal");return Ie({axis:t,numOutputs:o,splitSizes:n})}}),nb,xo,F2,j2=C(()=>{"use strict";oe(),ae(),Ue(),ue(),nb=(e,t)=>{let[n,o,u,l]=e,{numHeads:d,rotaryEmbeddingDim:p}=t;if(n.dims.length!==3&&n.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${n.dims.length}`);if(!R.areEqual(o.dims,[])&&!R.areEqual(o.dims,[1])&&o.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${o.dims.length}`);if(u.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${u.dims.length}`);if(l.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${l.dims.length}`);if(!R.areEqual(u.dims,l.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(p>0&&d===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let a=n.dims[0],r=n.dims[n.dims.length-2],i=u.dims[0],s=R.sizeFromDimension(n.dims,1)/r,c=p===0?u.dims[1]*2:s/d;if(p>c)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(o.dims.length===2){if(a!==o.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${o.dims[0]}`);if(r!==o.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${o.dims[1]}`)}if(r>i)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(c/2!==u.dims[1]&&p/2!==u.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${u.dims[1]}`)},xo=(e,t)=>{let{interleaved:n,numHeads:o,rotaryEmbeddingDim:u,scale:l}=t,d=e[0].dims[0],p=R.sizeFromDimension(e[0].dims,1),a=e[0].dims[e[0].dims.length-2],r=p/a,i=e[2].dims[1],s=u===0?i*2:r/o,c=new Array(d,a,r/s,s-i),h=R.computeStrides(c),m=[{type:1,data:l},{type:12,data:c},{type:12,data:h},...e[0].dims.length===3?new Array({type:12,data:[p,r,s,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[p,s,a*s,1]}):[],...ie(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=x=>{let $=B("input",e[0].dataType,e[0].dims.length),_=B("position_ids",e[1].dataType,e[1].dims.length),S=B("cos_cache",e[2].dataType,e[2].dims.length),O=B("sin_cache",e[3].dataType,e[3].dims.length),E=Q("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:c.length},{name:"global_strides",type:"u32",length:h.length},{name:"input_output_strides",type:"u32",length:h.length}]),`
        ${x.declareVariables($,_,S,O,E)}

        ${x.mainStart($n)}
          let half_rotary_emb_dim = uniforms.${S.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${_.broadcastedIndicesToOffset("bsnh.xy",Q("",_.type.tensor,2))};
            let position_id =
                u32(${_.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${n});
            let j = i + select(half_rotary_emb_dim, 1, ${n});
            let re = ${$.getByOffset("i")} * ${S.get("position_id","bsnh[3]")} -
                ${$.getByOffset("j")} * ${O.get("position_id","bsnh[3]")};
            ${E.setByOffset("i","re")}
            let im = ${$.getByOffset("i")} * ${O.get("position_id","bsnh[3]")} +
                ${$.getByOffset("j")} * ${S.get("position_id","bsnh[3]")};
            ${E.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${E.setByOffset("k",$.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Ie({interleaved:n}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(R.size(c)/$n)},programUniforms:m})}},F2=(e,t)=>{nb(e.inputs,t),e.compute(xo(e.inputs,t))}}),ib,ob,Rs,ab,L2,BE=C(()=>{"use strict";Ue(),oe(),Al(),z2(),M2(),br(),j2(),ue(),ib=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let n=e[0],o=e[1],u=e[2],l=e[3],d=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let p=!1,a=n.dims[0],r=n.dims[1],i=n.dims.length===3?p?n.dims[2]/3:n.dims[2]:t.numHeads*n.dims[4],s=r,c=0,h=!o||o.dims.length===0,m=Math.floor(h?i/(t.numHeads+2*t.kvNumHeads):i/t.numHeads);h&&(i=m*t.numHeads);let b=l&&l.dims.length!==0,x=d&&d.dims.length!==0;if(b&&l.dims.length===4&&l.dims[0]===a&&l.dims[1]!==t.kvNumHeads&&l.dims[2]===t.kvNumHeads&&l.dims[3]===m)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&x){if(l.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');c=l.dims[2]}else if(b||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $=1;if(o&&o.dims.length>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(o.dims.length<3||o.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==o.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(o.dims.length===3){if(n.dims[2]%o.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');s=o.dims[1]}else if(o.dims.length===5){if(o.dims[2]!==t.numHeads||o.dims[3]!==2||o.dims[4]!==m)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(u)throw new Error('Expect "value" be none when "key" has packed kv format.');s=o.dims[1]}else{if(o.dims[1]!==t.numHeads||o.dims[3]!==m)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');s=o.dims[2]}}else{if(n.dims.length!==3&&n.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(n.dims.length===5&&(n.dims[2]!==t.numHeads||n.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}let _=0,S=!1,O=t.kvNumHeads?m*t.kvNumHeads:i;if(u&&u.dims.length>0){if(u.dims.length!==3&&u.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==u.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(u.dims.length===3){if(s!==u.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');O=u.dims[2]}else{if(s!==u.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');O=u.dims[1]*u.dims[3],S=!0}}let E=e.length>4?e[5]:void 0;if(E){if(E.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let P=E.dims.reduce((k,I)=>k*I,1);if(P!==a)throw new Error(`seqlens_k must have batch_size (${a}) elements, got ${P}.`);for(let k=0;k<E.dims.length;k++)if(E.dims[k]!==1&&E.dims[k]!==a)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${a}), got dims[${k}] = ${E.dims[k]}.`)}return{batchSize:a,sequenceLength:r,pastSequenceLength:c,kvSequenceLength:s,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:i,vHiddenSize:O,headSize:m,vHeadSize:Math.floor(O/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:S,qkvFormat:$}},ob=Ie({perm:[0,2,1,3]}),Rs=(e,t,n)=>{let o=t,u=n.kvNumHeads;return t.dims.length===3&&n.kvSequenceLength!==0&&(o=t.reshape([n.batchSize,n.kvSequenceLength,u,n.headSize]),o=e.compute(ct(o,ob.perm),{inputs:[o],outputs:[-1]})[0]),o},ab=(e,t,n,o)=>{let u=7,l=["type","type"],d=[e*t],p=e*t,a=[{type:12,data:p},{type:12,data:t},{type:12,data:e}],r=i=>{let s=B("seq_lens",n.dataType,n.dims),c=B("total_seq_lens",o.dataType,o.dims),h=Q("pos_ids",u,d),m=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${i.registerUniforms(m).declareVariables(s,c,h)}
  ${i.mainStart()}
    ${i.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${c.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${s.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${h.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${h.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${h.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:d,dataType:u}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:a}),getShaderSource:r}},L2=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let n=ib(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let o=e.inputs[0],u=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,l=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,d=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,p=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,a=e.inputs.length>4?e.inputs[5]:void 0,r=e.inputs.length>5?e.inputs[6]:void 0,i=n.kvNumHeads?n.kvNumHeads:n.numHeads,s=Ie({axis:2,numOutputs:3,splitSizes:[n.numHeads*n.headSize,i*n.headSize,i*n.headSize]}),[c,h,m]=!u&&!l?e.compute(nl([o],s),{inputs:[o],outputs:[-1,-1,-1]}):[o,u,l],b,x;if(t.doRotary){let O=e.compute(ab(n.batchSize,n.sequenceLength,a,r),{inputs:[a,r],outputs:[-1]})[0],E=e.inputs[7],P=e.inputs[8],k=Ie({interleaved:t.rotaryInterleaved!==0,numHeads:n.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),I=[c,O,E,P],j=[-1];b=e.compute(xo(I,k),{inputs:I,outputs:j})[0],I.splice(0,1,h);let G=Ie({interleaved:t.rotaryInterleaved!==0,numHeads:n.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});x=e.compute(xo(I,G),{inputs:I,outputs:j})[0]}let $=li(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,t.doRotary?b:c,void 0,0),_=Rs(e,t.doRotary?x:h,n),S=Rs(e,m,n);yi(e,$,_,S,void 0,void 0,d,p,void 0,n,a,r)}}),Bs,sb,ub,U2,ME=C(()=>{"use strict";oe(),ae(),br(),ue(),Bs=(e,t,n,o,u,l,d,p)=>{let a=Le(l),r=a===1?"f32":`vec${a}f`,i=a===1?"vec2f":`mat2x${a}f`,s=u*d,c=64;s===1&&(c=256);let h=[u,d,l/a],m=[u,d,2],b=["rank","type","type"],x=[];x.push(...ie(h,m));let $=_=>{let S=B("x",t.dataType,3,a),O=B("scale",n.dataType,n.dims),E=B("bias",o.dataType,o.dims),P=Q("output",1,3,2),k=[S,O,E,P];return`
  var<workgroup> workgroup_shared : array<${i}, ${c}>;
  const workgroup_size = ${c}u;
  ${_.declareVariables(...k)}
  ${_.mainStart(c)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${r}(0);
    var squared_sum = ${r}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${r}(${S.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${i}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${mr("workgroup_shared[0][0]",a)} / f32(hight * ${a});
      let squared_sum_final = ${mr("workgroup_shared[0][1]",a)} / f32(hight * ${a});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${p}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${a};${p};${c}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:m,dataType:1}],dispatchGroup:{x:s},programUniforms:x}),getShaderSource:$},{inputs:[t,n,o],outputs:[-1]})[0]},sb=(e,t,n)=>{let o=t[0].dims,u=o,l=2,d=o[0],p=o[1],a=R.sizeFromDimension(o,l),r=Le(a),i=R.size(u)/r,s=Bs(e,t[0],t[1],t[2],d,a,p,n.epsilon),c=[d,p,a/r],h=[d,p],m=["type","none"],b=x=>{let $=B("x",t[0].dataType,c.length,r),_=B("scale_shift",1,h.length,2),S=Q("output",t[0].dataType,c.length,r),O=[$,_,S];return`
  ${x.registerUniform("output_size","u32").declareVariables(...O)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${S.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${_.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${$.getByOffset("global_idx")} * ${S.type.value}(scale_shift.x) + ${S.type.value}(scale_shift.y);
      ${S.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${r}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:u,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},...ie(c,h,c)]}),getShaderSource:b},{inputs:[t[0],s]})},ub=(e,t,n)=>{let o=t[0].dims,u=o,l=o[0],d=o[o.length-1],p=R.sizeFromDimension(o,1)/d,a=Le(d),r=R.size(u)/a,i=[{type:12,data:p},{type:12,data:Math.floor(d/a)}],s=["type","type"],c=!1,h=[0,o.length-1];for(let $=0;$<o.length-2;$++)c=c||o[$+1]!==1,h.push($+1);c=c&&o[o.length-1]!==1;let m=c?e.compute(ct(e.inputs[0],h),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:o.length},($,_)=>o[h[_]])),b=Bs(e,m,t[1],t[2],l,p,d,n.epsilon),x=$=>{let _=Xe(t[0].dataType),S=a===1?"vec2f":`mat${a}x2f`,O=k=>{let I=k===0?"x":"y",j=a===1?"f32":`vec${a}f`;switch(a){case 1:return`${_}(${j}(scale.${I}))`;case 2:return`vec2<${_}>(${j}(scale[0].${I}, scale[1].${I}))`;case 4:return`vec4<${_}>(${j}(scale[0].${I}, scale[1].${I}, scale[2].${I}, scale[3].${I}))`;default:throw new Error(`Not supported compoents ${a}`)}},E=B("input",t[0].dataType,t[0].dims,a),P=Q("output",t[0].dataType,u,a);return`
  @group(0) @binding(0) var<storage, read> input : array<${E.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${S}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${P.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${$.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${O(0)}, ${O(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${a}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:u,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:i}),getShaderSource:x},{inputs:[t[0],b]})},U2=(e,t)=>{t.format==="NHWC"?ub(e,e.inputs,t):sb(e,e.inputs,t)}}),lb,db,V2,FE=C(()=>{"use strict";oe(),ae(),ue(),lb=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},db=(e,t,n)=>{let o=t.simplified,u=e[0].dims,l=e[1],d=!o&&e[2],p=u,a=R.normalizeAxis(t.axis,u.length),r=R.sizeToDimension(u,a),i=R.sizeFromDimension(u,a),s=R.size(l.dims),c=d?R.size(d.dims):0;if(s!==i||d&&c!==i)throw new Error(`Size of X.shape()[axis:] == ${i}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${s} and bias size of ${c}`);let h=[];for(let E=0;E<u.length;++E)E<a?h.push(u[E]):h.push(1);let m=Le(i),b=["type","type"],x=[{type:12,data:r},{type:1,data:i},{type:12,data:Math.floor(i/m)},{type:1,data:t.epsilon}];d&&b.push("type");let $=n>1,_=n>2,S=E=>{let P=Xe(e[0].dataType),k=[B("x",e[0].dataType,e[0].dims,m),B("scale",l.dataType,l.dims,m)];d&&k.push(B("bias",d.dataType,d.dims,m)),k.push(Q("output",e[0].dataType,p,m)),$&&k.push(Q("mean_data_output",1,h)),_&&k.push(Q("inv_std_output",1,h));let I=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${E.registerUniforms(I).declareVariables(...k)}
  ${E.mainStart()}
    ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Ku("f32",m)};
    var mean_square_vector = ${Ku("f32",m)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${_n(P,m,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${mr("mean_vector",m)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${mr("mean_square_vector",m)} / uniforms.norm_size ${o?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${_n(P,m,"x[j + offset]")};
      let f32scale = ${_n(P,m,"scale[j]")};
      output[j + offset] = ${k[0].type.value}((f32input ${o?"":"- mean"}) * inv_std_dev * f32scale
        ${d?`+ ${_n(P,m,"bias[j]")}`:""}
      );
    }

    ${$?"mean_data_output[global_idx] = mean":""};
    ${_?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},O=[{dims:p,dataType:e[0].dataType}];return $&&O.push({dims:h,dataType:1}),_&&O.push({dims:h,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${m};${n};${o}`,inputDependencies:b},getRunData:()=>({outputs:O,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:x}),getShaderSource:S}},V2=(e,t)=>{lb(e.inputs),e.compute(db(e.inputs,t,e.outputCount))}}),pb,q2,jE=C(()=>{"use strict";ae(),Nl(),zl(),pb=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},q2=e=>{pb(e.inputs);let t=xn.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let n=t[t.length-1],o=e.inputs[0].dims[e.inputs[0].dims.length-1];if(n<8&&o<8)e.compute(Cl(e.inputs,{activation:""},t));else{let u=t[t.length-2],l=R.size(e.inputs[0].dims.slice(0,-2)),d=R.size(e.inputs[1].dims.slice(0,-2));if(l!==1&&u===1&&d===1){let p=e.inputs[0].reshape([1,l,o]),a=e.inputs[1].reshape([1,o,n]),r=[1,l,n],i=[p,a];e.compute(vo(i,{activation:""},t,r),{inputs:i})}else e.compute(vo(e.inputs,{activation:""},t))}}}),cb,hb,fb,G2,W2,LE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),cb=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let n=e[0],o=n.dims.length;if(n.dims[o-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let u=Math.floor((t.k+t.blockSize-1)/t.blockSize),l=t.blockSize/8*t.bits,d=e[1];if(!R.areEqual(d.dims,[t.n,u,l]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let p=e[2].dims;if(R.size(p)!==t.n*u)throw new Error("scales input size error.");if(e.length===4){let a=e[3].dims,r=t.n*(t.bits===8?u:Math.floor((u*t.bits+7)/8));if(R.size(a)!==r)throw new Error("zeroPoints input size error.")}},hb=(e,t)=>{let n=e[0].dims,o=n.length,u=n[o-2],l=t.k,d=t.n,p=n.slice(0,o-2),a=R.size(p),r=e[1].dims[2]/4,i=e[0].dataType,s=Le(t.k),c=Le(r),h=Le(d),m=p.concat([u,d]),b=u>1&&d/h%2===0?2:1,x=R.size(m)/h/b,$=64,_=[],S=[a,u,l/s],O=R.convertShape(e[1].dims).slice();O.splice(-1,1,r/c),_.push(...ie(S)),_.push(...ie(O)),_.push(...ie(e[2].dims)),e.length===4&&_.push(...ie(R.convertShape(e[3].dims)));let E=[a,u,d/h];_.push(...ie(E));let P=k=>{let I=S.length,j=B("a",e[0].dataType,I,s),G=B("b",12,O.length,c),ee=B("scales",e[2].dataType,e[2].dims.length),V=[j,G,ee],D=e.length===4?B("zero_points",12,e[3].dims.length):void 0;D&&V.push(D);let se=E.length,v=Q("output",e[0].dataType,se,h),N=Xe(e[0].dataType),L=(()=>{switch(s){case 1:return`array<${N}, 8>`;case 2:return`mat4x2<${N}>`;case 4:return`mat2x4<${N}>`;default:throw new Error(`${s}-component is not supported.`)}})(),X=Math.floor(32/t.bits),W=Math.floor(X/8),te=()=>{let K="";for(let q=0;q<W;q++){let be=q*t.bits*4,we=be+t.bits;K+=`
          // reuse a data (pass ${q})
            var input_offset${q>0?q:""} = ${q===0?j.indicesToOffset(`${j.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${q>0?q:""}: ${L};
            for (var j${q>0?q:""}: u32 = 0; j${q>0?q:""} < ${8/s}; j${q>0?q:""}++) {
              a_data${q>0?q:""}[j${q>0?q:""}] = ${j.getByOffset(`input_offset${q>0?q:""}`)};
              input_offset${q>0?q:""}++;
            }
          `;for(let ye=0;ye<h*b;ye++)K+=`
            b_value = ${c===1?`b${ye}_data`:`b${ye}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${q*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${be}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${we}u) & b_mask);`}
            b_quantized_values = ${L}(${Array.from({length:4},(Ve,Ae)=>`${N}(b_value_lower[${Ae}]), ${N}(b_value_upper[${Ae}])`).join(", ")});
            b_dequantized_values = ${s===1?`${L}(${Array.from({length:8},(Ve,Ae)=>`(b_quantized_values[${Ae}] - ${D?`zero_point${ye}`:"zero_point"}) * scale${ye}`).join(", ")});`:`(b_quantized_values - ${L}(${Array(8).fill(`${D?`zero_point${ye}`:"zero_point"}`).join(",")})) * scale${ye};`};
            workgroup_shared[local_id.x * ${b} + ${Math.floor(ye/h)}]${h>1?`[${ye%h}]`:""} += ${Array.from({length:8/s},(Ve,Ae)=>`${s===1?`a_data${q>0?q:""}[${Ae}] * b_dequantized_values[${Ae}]`:`dot(a_data${q>0?q:""}[${Ae}], b_dequantized_values[${Ae}])`}`).join(" + ")};
          `}return K},F=()=>{let K=`
            var col_index = col * ${h};
            ${D?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${N}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let q=0;q<h*b;q++)K+=`
            let scale${q} = ${ee.getByOffset("col_index * nBlocksPerCol + block")};
            ${D?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${D.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${q} = ${N}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return K},J=()=>{let K=`col_index = col * ${h};`;for(let q=0;q<h*b;q++)K+=`
            let b${q}_data = ${G.getByIndices(`${G.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return K+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${L};
            var b_dequantized_values: ${L};`,K};return`
        var<workgroup> workgroup_shared: array<${v.type.value}, ${b*$}>;
        ${k.declareVariables(...V,v)}
        ${k.mainStart([$,1,1])}
          let output_indices = ${v.offsetToIndices(`(global_idx / ${$}) * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${$}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/s};
            ${F()}
            for (var word: u32 = 0; word < ${r}; word += ${c}) {
              ${J()}
              for (var i: u32 = 0; i < ${c}; i++) {
                ${te()}
                word_offset += ${X/s};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${b}) {
            var output_value: ${v.type.value} = ${v.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${$}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${b};
            }
            ${v.setByIndices(`${v.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${s};${c};${h};${b};${$}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:m,dataType:i}],dispatchGroup:{x},programUniforms:_}),getShaderSource:P}},fb=(e,t)=>{let n=e[0].dims,o=n.length,u=n[o-2],l=t.k,d=t.n,p=n.slice(0,o-2),a=R.size(p),r=e[1].dims[2]/4,i=e[0].dataType,s=Le(t.k),c=Le(r),h=p.concat([u,d]),m=128,b=d%8===0?8:d%4===0?4:1,x=m/b,$=Math.floor(32/t.bits),_=x*c*$,S=_/s,O=_/t.blockSize,E=R.size(h)/b,P=[],k=[a,u,l/s],I=R.convertShape(e[1].dims).slice();I.splice(-1,1,r/c),P.push(...ie(k)),P.push(...ie(I)),P.push(...ie(e[2].dims)),e.length===4&&P.push(...ie(R.convertShape(e[3].dims)));let j=[a,u,d];P.push(...ie(j));let G=ee=>{let V=k.length,D=B("a",e[0].dataType,V,s),se=B("b",12,I.length,c),v=B("scales",e[2].dataType,e[2].dims.length),N=[D,se,v],L=e.length===4?B("zero_points",12,e[3].dims.length):void 0;L&&N.push(L);let X=j.length,W=Q("output",e[0].dataType,X),te=Xe(e[0].dataType),F=()=>{switch(s){case 1:return`
          let a_data0 = vec4<${te}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${te}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${te}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${te}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${s}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${D.type.value}, ${S}>;
        var<workgroup> inter_results: array<array<${W.type.value}, ${x}>, ${b}>;
        ${ee.declareVariables(...N,W)}
        ${ee.mainStart([x,b,1])}
          let output_indices = ${W.offsetToIndices(`workgroup_index * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${O} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${S};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${S}; a_offset += ${m})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${D.getByIndices(`${D.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${D.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${O} + local_id.x;
            ${L?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${L.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${te}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${te}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${v.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${se.getByIndices(`${se.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/s};
            for (var i: u32 = 0; i < ${c}; i++) {
              let b_value = ${c===1?"b_data":"b_data[i]"};
              ${(()=>{let J=Math.floor($/8),K="";for(let q=0;q<J;q++){let be=q*t.bits*4,we=be+t.bits;K+=`
              ${F()}
              {${t.bits===2?`
                let half_word = b_value >> ${q*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${be}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${we}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${te}>(${Array.from({length:4},(ye,Ve)=>`${te}(b_value_lower[${Ve}]), ${te}(b_value_upper[${Ve}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${te}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(ye,Ve)=>`${`dot(a_data${Ve}, b_dequantized_values[${Ve}])`}`).join(" + ")};
              }
              word_offset += ${8/s};`}return K})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${b}) {
            var output_value: ${W.type.value} = ${W.type.value}(0);
            for (var b = 0u; b < ${x}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${W.setByIndices(`${W.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${s};${c};${x};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:h,dataType:i}],dispatchGroup:{x:E},programUniforms:P}),getShaderSource:G}},G2=(e,t)=>{cb(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(fb(e.inputs,t)):e.compute(hb(e.inputs,t))},W2=e=>Ie(e)}),mb,gb,bb,yb,_b,wb,vb,xb,H2,UE=C(()=>{"use strict";oe(),ae(),ue(),mb=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},gb=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
            k = i32(${e.indicesGet("indices",u)}) - ${re("uniforms.pads",u,n)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${re("uniforms.x_shape",u,t)})) {
              break;
            }
            offset += k * i32(${re("uniforms.x_strides",u,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${o}
            value = x[offset];
          }
      `},bb=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
                k = i32(${e.indicesGet("indices",u)}) - ${re("uniforms.pads",u,n)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${re("uniforms.x_shape",u,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${re("uniforms.x_shape",u,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${re("uniforms.x_strides",u,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${o}
              value = x[offset];
          `},yb=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
                k = i32(${e.indicesGet("indices",u)}) - ${re("uniforms.pads",u,n)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${re("uniforms.x_shape",u,t)})) {
                  k = i32(${re("uniforms.x_shape",u,t)}) - 1;
                }
                offset += k * i32(${re("uniforms.x_strides",u,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${o}
              value = x[offset];
          `},_b=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
                k = i32(${e.indicesGet("indices",u)}) - ${re("uniforms.pads",u,n)};
                if (k < 0)  {
                  k += i32(${re("uniforms.x_shape",u,t)}]);
                }
                if (k >= i32(${re("uniforms.x_shape",u,t)})) {
                  k -= i32(${re("uniforms.x_shape",u,t)});
                }
                offset += k * i32(${re("uniforms.x_strides",u,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${o}
              value = x[offset];
          `},wb=(e,t,n)=>{switch(n.mode){case 0:return gb(e,t,n.pads.length);case 1:return bb(e,t,n.pads.length);case 2:return yb(e,t,n.pads.length);case 3:return _b(e,t,n.pads.length);default:throw new Error("Invalid mode")}},vb=(e,t)=>{let n=R.padShape(e[0].dims.slice(),t.pads),o=e[0].dims,u=R.size(n),l=[{type:12,data:u},{type:6,data:t.pads}],d=e.length>=3&&e[2].data;t.mode===0&&l.push({type:d?e[2].dataType:1,data:t.value}),l.push(...ie(e[0].dims,n));let p=["rank"],a=r=>{let i=Q("output",e[0].dataType,n.length),s=B("x",e[0].dataType,o.length),c=s.type.value,h=wb(i,o.length,t),m=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&m.push({name:"constant_value",type:d?c:"f32"}),`
            ${r.registerUniforms(m).declareVariables(s,i)}
            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${i.offsetToIndices("global_idx")};

            var value = ${c}(0);
            ${h}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${d}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(R.size(n)/64)},programUniforms:l}),getShaderSource:a}},xb=(e,t)=>{if(e.length>1){let n=e[1].getBigInt64Array(),o=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,u=e[0].dims.length,l=new Int32Array(2*u).fill(0);if(e.length>=4){let p=e[3].getBigInt64Array();for(let a=0;a<p.length;a++)l[Number(p[a])]=Number(n[a]),l[Number(p[a])+u]=Number(n[a+p.length])}else n.forEach((p,a)=>l[Number(a)]=Number(p));let d=[];return l.forEach(p=>d.push(p)),{mode:t.mode,value:o,pads:d}}else return t},H2=(e,t)=>{mb(e.inputs);let n=xb(e.inputs,t);e.compute(vb(e.inputs,n),{inputs:[0]})}}),Jn,Ms,Fs,js,Ls,$b,Tb,Us,Vs,K2,X2,qs,Z2,Y2,Gs,J2,Q2,ex,tx,VE=C(()=>{"use strict";tt(),oe(),ae(),ue(),Jn=e=>{if(pe.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Ms=(e,t,n)=>{let o=t.format==="NHWC",u=e.dims.slice();o&&u.splice(1,0,u.pop());let l=Object.hasOwnProperty.call(t,"dilations"),d=t.kernelShape.slice(),p=t.strides.slice(),a=l?t.dilations.slice():[],r=t.pads.slice();_o.adjustPoolAttributes(n,u,d,p,a,r);let i=_o.computePoolOutputShape(n,u,p,a,d,r,t.autoPad,t.ceilMode),s=Object.assign({},t);l?Object.assign(s,{kernelShape:d,strides:p,pads:r,dilations:a,cacheKey:t.cacheKey}):Object.assign(s,{kernelShape:d,strides:p,pads:r,cacheKey:t.cacheKey});let c=i.slice();return c.push(c.splice(1,1)[0]),[s,o?c:i]},Fs=(e,t)=>{let n=t.format==="NHWC",o=R.size(e),u=R.size(t.kernelShape),l=[{type:12,data:o},{type:12,data:u}],d=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let p=t.kernelShape[t.kernelShape.length-1],a=t.strides[t.strides.length-1],r=t.pads[t.pads.length/2-1],i=t.pads[t.pads.length-1],s=!!(r+i);l.push({type:12,data:p},{type:12,data:a},{type:12,data:r},{type:12,data:i}),d.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let c=!1;if(t.kernelShape.length===2){let h=t.kernelShape[t.kernelShape.length-2],m=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];c=!!(b+x),l.push({type:12,data:h},{type:12,data:m},{type:12,data:b},{type:12,data:x}),d.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[l,d,!0,s,c]}else{if(n)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let p=R.computeStrides(t.kernelShape);l.push({type:12,data:p},{type:12,data:t.pads},{type:12,data:t.strides}),d.push({name:"kernelStrides",type:"u32",length:p.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let a=t.pads.reduce((r,i)=>r+i);return[l,d,!!a,!1,!1]}},js=(e,t,n,o,u,l,d,p,a,r,i,s)=>{let c=u.format==="NHWC",h=t.type.value,m=Q("output",t.type.tensor,o);if(u.kernelShape.length<=2){let b="",x="",$="",_=n-(c?2:1);if(i?b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${_}] < 0 || xIndices[${_}]
                      >= uniforms.x_shape[${_}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${l}
                }`:b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${l}
                }`,u.kernelShape.length===2){let S=n-(c?3:2);s?x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${S}] = indices[${S}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${S}] < 0 || xIndices[${S}] >= uniforms.x_shape[${S}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${S}] = indices[${S}] * uniforms.sh - uniforms.phStart + j;
                `,$=`
              }
            `}return`
            ${e.registerUniforms(a).declareVariables(t,m)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${m.offsetToIndices("global_idx")};
              var xIndices = ${m.offsetToIndices("global_idx")};

              var value = ${h}(${p});
              var pad = 0;
              ${x}
              ${b}
              ${$}
              ${d}

              output[global_idx] = value;
            }`}else{if(c)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let b=u.kernelShape.length,x=u.pads.length,$="";return r?$=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${l}
              }`:$=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${l}
            `,`
            ${e.registerUniforms(a).declareVariables(t,m)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${m.offsetToIndices("global_idx")};
              var xIndices = ${m.offsetToIndices("global_idx")};

              var offsets: array<u32, ${b}>;

              var value = ${h}(${p});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${b-1}u; j++) {
                  offsets[j] = offset / ${re("uniforms.kernelStrides","j",b)};
                  offset -= offsets[j] * ${re("uniforms.kernelStrides","j",b)};
                }
                offsets[${b-1}] = offset;

                isPad = false;
                for (var j = ${n-b}u; j < ${n}u; j++) {
                  xIndices[j] = indices[j] * ${re("uniforms.strides",`j - ${n-b}u`,b)}
                    + offsets[j - ${n-b}u] - ${re("uniforms.pads","j - 2u",x)};
                  ${$}
              }
              ${d}

              output[global_idx] = value;
            }`}},Ls=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,$b=e=>`${Ls(e)};${e.countIncludePad}`,Tb=e=>`${Ls(e)};${e.storageOrder};${e.dilations}`,Us=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Vs=(e,t,n,o)=>{let[u,l]=Ms(t,o,n),d=B("x",t.dataType,t.dims.length),p=d.type.value,a="value += x_val;",r="";u.countIncludePad?r+=`value /= ${p}(uniforms.kernelSize);`:r+=`value /= ${p}(i32(uniforms.kernelSize) - pad);`;let[i,s,c,h,m]=Fs(l,u);i.push(...ie(t.dims,l));let b=["rank"];return{name:e,shaderCache:{hint:`${o.cacheKey};${c};${h};${m}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(R.size(l)/64)},programUniforms:i}),getShaderSource:x=>js(x,d,t.dims.length,l.length,u,a,r,0,s,c,h,m)}},K2=e=>{let t=e.count_include_pad!==0,n=Us(e);if(n.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let o={countIncludePad:t,...n,cacheKey:""};return{...o,cacheKey:$b(o)}},X2=(e,t)=>{Jn(e.inputs),e.compute(Vs("AveragePool",e.inputs[0],!1,t))},qs={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Z2=e=>{let t=e.format;return{format:t,...qs,cacheKey:t}},Y2=(e,t)=>{Jn(e.inputs),e.compute(Vs("GlobalAveragePool",e.inputs[0],!0,t))},Gs=(e,t,n,o)=>{let[u,l]=Ms(t,o,n),d=`
      value = max(x_val, value);
    `,p="",a=B("x",t.dataType,t.dims.length),r=["rank"],[i,s,c,h,m]=Fs(l,u);return i.push(...ie(t.dims,l)),{name:e,shaderCache:{hint:`${o.cacheKey};${c};${h};${m}`,inputDependencies:r},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(R.size(l)/64)},programUniforms:i}),getShaderSource:b=>js(b,a,t.dims.length,l.length,u,d,p,t.dataType===10?-65504:-1e5,s,c,h,m)}},J2=(e,t)=>{Jn(e.inputs),e.compute(Gs("MaxPool",e.inputs[0],!1,t))},Q2=e=>{let t=e.storage_order,n=e.dilations,o=Us(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(o.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let u={storageOrder:t,dilations:n,...o,cacheKey:""};return{...u,cacheKey:Tb(u)}},ex=e=>{let t=e.format;return{format:t,...qs,cacheKey:t}},tx=(e,t)=>{Jn(e.inputs),e.compute(Gs("GlobalMaxPool",e.inputs[0],!0,t))}}),Ib,Sb,rx,nx,qE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Ib=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((n,o)=>n===e[2].dims[o]).reduce((n,o)=>n&&o,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((u,l)=>l===t.axis||u===e[0].dims[l]).reduce((u,l)=>u&&l,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let n=e[0].dims[t.axis],o=e[1].dims[t.axis];if(t.blockSize<Math.ceil(n/o)||t.blockSize>Math.ceil(n/(o-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Sb=(e,t)=>{let n=R.normalizeAxis(t.axis,e[0].dims.length),o=e[0].dataType,u=o===3,l=e[0].dims,d=e[1].dataType,p=R.size(l),a=o===3||o===2,r=a?[Math.ceil(R.size(e[0].dims)/4)]:e[0].dims,i=e[1].dims,s=e.length>2?e[2]:void 0,c=s?a?[Math.ceil(R.size(s.dims)/4)]:s.dims:void 0,h=i.length===0||i.length===1&&i[0]===1,m=h===!1&&i.length===1,b=Le(p),x=h&&(!a||b===4),$=x?b:1,_=x&&!a?b:1,S=B("input",a?12:o,r.length,_),O=B("scale",d,i.length),E=s?B("zero_point",a?12:o,c.length):void 0,P=Q("output",d,l.length,$),k=[S,O];E&&k.push(E);let I=[r,i];s&&I.push(c);let j=[{type:12,data:p/$},{type:12,data:n},{type:12,data:t.blockSize},...ie(...I,l)],G=ee=>{let V=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${ee.registerUniforms(V).declareVariables(...k,P)}
      ${ee.mainStart()}
          ${ee.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${P.offsetToIndices("global_idx")};

          // Set input x
          ${a?`
            let input = ${S.getByOffset("global_idx / 4")};
            let x_vec = ${u?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${$===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${S.getByOffset("global_idx")};`};

          // Set scale input
          ${h?`let scale_value= ${O.getByOffset("0")}`:m?`
            let scale_index = ${P.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${O.getByOffset("scale_index")};`:`
            var scale_indices: ${O.type.indices} = output_indices;
            let index = ${O.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${O.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${O.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${E?h?a?`
                let zero_point_input = ${E.getByOffset("0")};
                let zero_point_vec =  ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${E.getByOffset("0")}`:m?a?`
                let zero_point_index = ${P.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${E.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${P.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${E.getByOffset("zero_point_index")};`:a?`
                let zero_point_offset = ${O.indicesToOffset("scale_indices")};
                let zero_point_input = ${E.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${E.getByIndices("scale_indices")};`:`let zero_point_value = ${a?u?"i32":"u32":S.type.value}(0);`};
      // Compute and write output
      ${P.setByOffset("global_idx",`${P.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:E?["rank","rank","rank"]:["rank","rank"]},getShaderSource:G,getRunData:()=>({outputs:[{dims:l,dataType:d}],dispatchGroup:{x:Math.ceil(p/$/64),y:1,z:1},programUniforms:j})}},rx=(e,t)=>{Ib(e.inputs,t),e.compute(Sb(e.inputs,t))},nx=e=>Ie({axis:e.axis,blockSize:e.blockSize})}),Ob,Eb,ix,GE=C(()=>{"use strict";tt(),oe(),ue(),Ob=(e,t,n)=>{let o=e===t,u=e<t&&n<0,l=e>t&&n>0;if(o||u||l)throw new Error("Range these inputs' contents are invalid.")},Eb=(e,t,n,o)=>{let u=Math.abs(Math.ceil((t-e)/n)),l=[u],d=u,p=[{type:12,data:d},{type:o,data:e},{type:o,data:n},...ie(l)],a=r=>{let i=Q("output",o,l.length),s=i.type.value,c=[{name:"outputSize",type:"u32"},{name:"start",type:s},{name:"delta",type:s}];return`
        ${r.registerUniforms(c).declareVariables(i)}
        ${r.mainStart()}
        ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${s}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${o}`},getShaderSource:a,getRunData:()=>({outputs:[{dims:l,dataType:o}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p})}},ix=e=>{let t=0,n=0,o=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],n=e.inputs[1].getInt32Array()[0],o=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],n=e.inputs[1].getFloat32Array()[0],o=e.inputs[2].getFloat32Array()[0]),pe.webgpu.validateInputContent&&Ob(t,n,o),e.compute(Eb(t,n,o,e.inputs[0].dataType),{inputs:[]})}}),Ab,Pb,ox,ax,WE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Ab=(e,t,n,o)=>{if(e!=="none"&&o!=="i32"&&o!=="u32"&&o!=="f32")throw new Error(`Input ${o} is not supported with reduction ${e}.`);let u=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,l=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${n};`;case"add":return o==="i32"||o==="u32"?`atomicAdd(&${t}, bitcast<${o}>(${n}));`:`
              ${u}bitcast<${o}>(oldValue) + (${n})${l}`;case"max":return o==="i32"||o==="u32"?`atomicMax(&${t}, bitcast<${o}>(${n}));`:`
                ${u}max(bitcast<f32>(oldValue), (${n}))${l}`;case"min":return o==="i32"||o==="u32"?`atomicMin(&${t}, bitcast<${o}>(${n}));`:`${u}min(bitcast<${o}>(oldValue), (${n}))${l}`;case"mul":return`${u}(bitcast<${o}>(oldValue) * (${n}))${l}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Pb=(e,t)=>{let n=e[0].dims,o=e[1].dims,u=n,l=1,d=Math.ceil(R.sizeToDimension(o,o.length-1)/l),p=o[o.length-1],a=R.sizeFromDimension(n,p),r=[{type:12,data:d},{type:12,data:p},{type:12,data:a},...ie(e[1].dims,e[2].dims,u)],i=s=>{let c=B("indices",e[1].dataType,e[1].dims.length),h=B("updates",e[2].dataType,e[2].dims.length,l),m=t.reduction!=="none"&&t.reduction!==""?k1("output",e[0].dataType,u.length):Q("output",e[0].dataType,u.length,l);return`
      ${s.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(c,h,m)}
      ${s.mainStart()}
        ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Ab(t.reduction,"output[data_offset + i]","value",m.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:r}),getShaderSource:i}},ox=e=>Ie({reduction:e.reduction}),ax=(e,t)=>{e.compute(Pb(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),kb,Db,Cb,Ws,Nb,zb,Rb,Bb,Mb,Fb,jb,Lb,Hs,Ub,Vb,qb,Gb,Wb,sx,ux,HE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),kb=(e,t)=>{if(e.every(n=>n>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Db=(e,t,n)=>{t.every(u=>u>=0&&u<n||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let o=new Array(n).fill(1);return t.forEach((u,l)=>o[u]=e[l]),o},Cb=(e,t,n,o,u,l)=>{let[d,p,a]=n>10?[1,2,3]:[-1,e.length>1?1:-1,-1],r=e[0].dims.length;if(d>0&&e.length>d&&e[d].dims.length>0)e[d].getFloat32Array().forEach(i=>l.push(i));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(p>0&&e.length>p&&e[p].dims.length===1&&e[p].dims[0]>0){if(e[p].getFloat32Array().forEach(i=>o.push(i)),o.length!==0&&o.length!==r&&n>=18&&o.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");kb(o,t),t.axes.length>0&&Db(o,t.axes,r).forEach((i,s)=>o[s]=i)}if(a>0&&e.length>a&&e[a].dims.length===1&&e[a].dims[0]>0&&(e[a].getBigInt64Array().forEach(i=>u.push(Number(i))),u.length!==0&&u.length!==r&&n>=18&&u.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(o.length!==0&&o.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(u.length!==0&&u.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof o<"u"&&typeof u<"u"&&o.length>0&&u.length>r)throw new Error("Resize requires only of scales or sizes to be specified")},Ws=(e,t,n,o)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${o}(big / (${n}));
  let fract = ${o}(big % (${n})) / ${o}(${n});
  return whole + fract;
`,Nb=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Ws("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Ws("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",zb=(e,t,n)=>`fn getNearestPixelFromOriginal(xOriginal: ${n}, isDownSample: bool) -> ${n} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Rb=(e,t,n)=>{let o=new Array(n).fill(0).concat(new Array(n).fill(1)),u=e.length===0?o:e.slice();return t.length>0?(t.forEach((l,d)=>{o[l]=u[d],o[d+n]=u[t.length+d]}),o):u},Bb=(e,t,n,o)=>{let u=[];if(n.length>0)if(o.length>0){if(e.forEach(l=>u.push(l)),Math.max(...o)>e.length)throw new Error("axes is out of bound");o.forEach((l,d)=>u[l]=n[d])}else n.forEach(l=>u.push(l));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");u=e.map((l,d)=>Math.round(l*t[d]))}return u},Mb=(e,t,n)=>{let o=(()=>{switch(n.keepAspectRatioPolicy){case"not_larger":return n.axes.length>0?Math.min(...n.axes.map(l=>t[l]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return n.axes.length>0?Math.max(...n.axes.map(l=>t[l]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let u=e.slice();return n.axes.length>0?(n.axes.forEach(l=>t[l]=o),n.axes.forEach(l=>u[l]=Math.round(e[l]*t[l]))):(t.fill(o,0,t.length),u.forEach((l,d)=>u[d]=Math.round(l*t[d]))),u},Fb=(e,t,n,o,u)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${n.length}> {
      var original_indices: array<${e.type.value}, ${n.length}>;
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${re("uniforms.scales","i",o)};
        var roi_low = ${re("uniforms.roi","i",u)};
        var roi_hi = ${re("uniforms.roi",`i + ${t.length}`,u)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${re("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${re("uniforms.output_shape","i",n.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,jb=(e,t,n,o,u,l,d)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${o.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${re("uniforms.scales","i",u)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${re("uniforms.roi","i",l)};
          var roi_hi = ${re("uniforms.roi",`i + ${n.length}`,l)};
          var input_shape_i = ${re("uniforms.input_shape","i",n.length)};
          var output_shape_i = ${re("uniforms.output_shape","i",o.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${d} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Lb=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${re("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Hs=(e,t,n,o)=>e.rank>o?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",n,"batch")};
`:"",Ub=(e,t,n,o,u)=>{let[l,d,p,a]=n.length===2?[-1,0,1,-1]:[0,2,3,1],r=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${r} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",d,`max(0, min(row, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",p,`max(0, min(col, ${n[p]} - 1))`)};
      ${Hs(e,a,l,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${r} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${r} = originalIndices[${d}];
      var col:${r} = originalIndices[${p}];
      ${o?`if (row < 0 || row > (${n[d]} - 1) || col < 0 || col > (${n[p]} - 1)) {
        return ${u};
      }`:""};
      row = max(0, min(row, ${n[d]} - 1));
      col = max(0, min(col, ${n[p]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${n.length>2?`u32(originalIndices[${a}])`:"0"};
      var batch: u32 =  ${n.length>2?`u32(originalIndices[${l}])`:"0"};
      var x11: ${r} = getInputValue(batch, channel, row1, col1);
      var x12: ${r} = getInputValue(batch, channel, row1, col2);
      var x21: ${r} = getInputValue(batch, channel, row2, col1);
      var x22: ${r} = getInputValue(batch, channel, row2, col2);
      var dx1: ${r} = abs(row - ${r}(row1));
      var dx2: ${r} = abs(${r}(row2) - row);
      var dy1: ${r} = abs(col - ${r}(col1));
      var dy2: ${r} = abs(${r}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},Vb=(e,t,n,o,u,l,d,p,a,r)=>{let i=n.length===2,s=!0,[c,h]=i?[0,1]:s?[2,3]:[1,2],m=e.type.value,b=x=>{let $=x===c?"row":"col";return`
      fn ${$}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${m} {
        var output_index = ${t.indicesGet("output_indices",x)};
        var originalIdx: ${m} = getOriginalCoordinateFromResizedCoordinate(output_index, ${u[x]},
        ${o[x]}, ${n[x]}, ${l[x]}, ${l[x]} + ${n.length});
        var fractOriginalIdx: ${m} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${p} && (originalIdx < 0 || originalIdx > (${n[x]} - 1))) {
          return ${a};
        }
        var data: array<${m}, 4> = array<${m}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${$}: ${m} = originalIdx + ${m}(i);
          if (${$} < 0 || ${$} >= ${n[x]}) {
            ${r?`coefs[i + 1] = 0.0;
                        continue;`:p?`return ${a};`:`${$} = max(0, min(${$}, ${n[x]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",x,`u32(${$})`)};
          data[i + 1] = ${x===c?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${b(c)};
    ${b(h)};
  fn getCubicInterpolationCoefs(s: ${m}) -> array<${m}, 4> {
    var absS = abs(s);
    var coeffs: array<${m}, 4> = array<${m}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${m} = 1.0 - absS;
    var twoMinusAbsS: ${m} = 2.0 - absS;
    var onePlusAbsS: ${m} = 1.0 + absS;
    coeffs[0] = ((${d} * onePlusAbsS - 5 * ${d}) * onePlusAbsS + 8 * ${d}) * onePlusAbsS - 4 * ${d};
    coeffs[1] = ((${d} + 2) * absS - (${d} + 3)) * absS * absS + 1;
    coeffs[2] = ((${d} + 2) * oneMinusAbsS - (${d} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${d} * twoMinusAbsS - 5 * ${d}) * twoMinusAbsS + 8 * ${d}) * twoMinusAbsS - 4 * ${d};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${m}, 4>, coefs: array<${m}, 4>) -> ${m} {
    var coefsSum: ${m} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${m} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},qb=(e,t,n,o,u)=>{let[l,d,p,a,r]=n.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],i=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${i} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",d,`max(0, min(depth, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",p,`max(0, min(height, ${n[p]} - 1))`)};
      ${e.indicesSet("input_indices",a,`max(0, min(width, ${n[a]} - 1))`)};
      ${Hs(e,r,l,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${i} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${i} = originalIndices[${d}];
      var height:${i} = originalIndices[${p}];
      var width:${i} = originalIndices[${a}];
      ${o?`if (depth < 0 || depth > (${n[d]} - 1) || height < 0 || height > (${n[p]} - 1) || width < 0 || (width > ${n[a]} - 1)) {
      return ${u};
        }`:""};

    depth = max(0, min(depth, ${n[d]} - 1));
      height = max(0, min(height, ${n[p]} - 1));
      width = max(0, min(width, ${n[a]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${n.length>3?`u32(originalIndices[${r}])`:"0"};
      var batch: u32 =  ${n.length>3?`u32(originalIndices[${l}])`:"0"};

      var x111: ${i} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${i} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${i} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${i} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${i} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${i} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${i} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${i} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${i} = abs(depth - ${i}(depth1));
      var dx2: ${i} = abs(${i}(depth2) - depth);
      var dy1: ${i} = abs(height - ${i}(height1));
      var dy2: ${i} = abs(${i}(height2) - height);
      var dz1: ${i} = abs(width - ${i}(width1));
      var dz2: ${i} = abs(${i}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},Gb=(e,t,n,o,u,l)=>{let d=e.dims,p=Rb(l,t.axes,d.length),a=Bb(d,o,u,t.axes),r=o.slice();o.length===0&&(r=d.map((_,S)=>_===0?1:a[S]/_),t.keepAspectRatioPolicy!=="stretch"&&(a=Mb(d,r,t)));let i=Q("output",e.dataType,a.length),s=B("input",e.dataType,d.length),c=R.size(a),h=d.length===a.length&&d.every((_,S)=>_===a[S]),m=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,x=s.type.value,$=_=>`
      ${h?"":`
      ${Nb(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Lb(s,d)};
              ${zb(t.nearestMode,n,x)};
              ${jb(s,i,d,a,r.length,p.length,m)};
              `;case"linear":return`
              ${Fb(i,d,a,r.length,p.length)};
              ${(()=>{if(d.length===2||d.length===4)return`${Ub(s,i,d,m,b)}`;if(d.length===3||d.length===5)return`${qb(s,i,d,m,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(d.length===2||d.length===4)return`${Vb(s,i,d,a,r,p,t.cubicCoeffA,m,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${_.registerUniform("output_size","u32").registerUniform("scales","f32",r.length).registerUniform("roi","f32",p.length).declareVariables(s,i)}
      ${_.mainStart()}
        ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${h?"output[global_idx] = input[global_idx];":`
        let output_indices = ${i.offsetToIndices("global_idx")};
        var input_indices: ${s.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${s.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${d.length===2||d.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${n}|${r.length>0?t.mode==="cubic"?r:r.length:""}|${u.length>0?u:""}|${p.length>0?p:""}|${h}|${t.mode==="nearest"?d.length:d}`,inputDependencies:["rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},{type:1,data:r},{type:1,data:p},...ie(d,a)]})}},Wb=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},sx=(e,t)=>{let n=[],o=[],u=[],l=Wb(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Cb(e.inputs,t,l,n,o,u),e.compute(Gb(e.inputs[0],t,l,n,o,u),{inputs:[0]})},ux=e=>{let t=e.antialias,n=e.axes,o=e.coordinateTransformMode,u=e.cubicCoeffA,l=e.excludeOutside!==0,d=e.extrapolationValue,p=e.keepAspectRatioPolicy,a=e.mode,r=e.nearestMode===""?"simple":e.nearestMode;return Ie({antialias:t,axes:n,coordinateTransformMode:o,cubicCoeffA:u,excludeOutside:l,extrapolationValue:d,keepAspectRatioPolicy:p,mode:a,nearestMode:r})}}),Hb,Kb,lx,KE=C(()=>{"use strict";oe(),ae(),ue(),Hb=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],n=e[1],o=e[2];if(t.dataType!==n.dataType||t.dataType!==o.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(n.dims.length!==3&&n.dims.length!==2)throw new Error("Skip must be 2D or 3D");let u=t.dims[t.dims.length-1],l=t.dims[t.dims.length-2];if(n.dims[n.dims.length-1]!==u)throw new Error("Skip must have the same hidden size as input");if(n.dims[n.dims.length-2]!==l)throw new Error("Skip must have the same sequence length as input");if(o.dims.length!==1)throw new Error("Gamma must be 1D");if(o.dims[o.dims.length-1]!==u)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let d=e[3];if(d.dims.length!==1)throw new Error("Beta must be 1D");if(d.dims[d.dims.length-1]!==u)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let d=e[4];if(d.dims.length!==1)throw new Error("Bias must be 1D");if(d.dims[d.dims.length-1]!==u)throw new Error("Bias must have the same hidden size as input")}},Kb=(e,t,n,o)=>{let u=t.simplified,l=e[0].dims,d=R.size(l),p=l,a=d,r=l.slice(-1)[0],i=o?l.slice(0,-1).concat(1):[],s=!u&&e.length>3,c=e.length>4,h=o&&n>1,m=o&&n>2,b=n>3,x=64,$=Le(r),_=[{type:12,data:a},{type:12,data:$},{type:12,data:r},{type:1,data:t.epsilon}],S=E=>{let P=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],k=[B("x",e[0].dataType,e[0].dims,$),B("skip",e[1].dataType,e[1].dims,$),B("gamma",e[2].dataType,e[2].dims,$)];s&&k.push(B("beta",e[3].dataType,e[3].dims,$)),c&&k.push(B("bias",e[4].dataType,e[4].dims,$)),k.push(Q("output",e[0].dataType,p,$)),h&&k.push(Q("mean_output",1,i)),m&&k.push(Q("inv_std_output",1,i)),b&&k.push(Q("input_skip_bias_sum",e[0].dataType,p,$));let I=Xe(e[0].dataType),j=Xe(1,$);return`

      ${E.registerUniforms(P).declareVariables(...k)}
      var<workgroup> sum_shared : array<${j}, ${x}>;
      var<workgroup> sum_squared_shared : array<${j}, ${x}>;

      ${E.mainStart([x,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${x};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${x};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${x-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${c?"bias[offset1d + i]":I+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${b?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${_n(I,$,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${x};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${mr("sum",$)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${mr("square_sum",$)} / f32(uniforms.hidden_size) ${u?"":"- mean * mean"} + uniforms.epsilon);
        ${h?"mean_output[global_idx] = mean;":""}
        ${m?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${u?"":`- ${I}(mean)`}) *
            ${I}(inv_std_dev) * gamma[offset1d + i]
            ${s?"+ beta[offset1d + i]":""};
        }
      }`},O=[{dims:p,dataType:e[0].dataType}];return n>1&&O.push({dims:i,dataType:1}),n>2&&O.push({dims:i,dataType:1}),n>3&&O.push({dims:l,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${$};${h};${m};${b}`,inputDependencies:e.map((E,P)=>"type")},getShaderSource:S,getRunData:()=>({outputs:O,dispatchGroup:{x:Math.ceil(a/r)},programUniforms:_})}},lx=(e,t)=>{Hb(e.inputs);let n=[0];e.outputCount>1&&n.push(-3),e.outputCount>2&&n.push(-3),e.outputCount>3&&n.push(3),e.compute(Kb(e.inputs,t,e.outputCount,!1),{outputs:n})}}),Xb,Qn,Zb,Ks,Yb,Jb,dx,px,XE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Xb=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((n,o)=>{if(e[o+1].dataType!==6&&e[o+1].dataType!==7)throw new Error(`Input ${o} must be an array of int32 or int64`)})},Qn=(e,t)=>{let n=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(o=>n.push(Number(o)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(o=>n.push(Number(o)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return n},Zb=(e,t)=>{if(e.length>1){let n=Qn(e,1),o=Qn(e,2),u=Qn(e,3);return u.length===0&&(u=[...Array(e[0].dims.length).keys()]),Ie({starts:n,ends:o,axes:u})}else return t},Ks=(e,t,n,o,u)=>{let l=e;return e<0&&(l+=n[o[t]]),u[t]<0?Math.max(0,Math.min(l,n[o[t]]-1)):Math.max(0,Math.min(l,n[o[t]]))},Yb=(e,t,n)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${n.length-1}; i >= 0; i--) {
            let input_shape_i = ${re("uniforms.input_shape","i",n.length)};
            let steps_i = ${re("uniforms.steps","i",n.length)};
            let signs_i = ${re("uniforms.signs","i",n.length)};
            let starts_i = ${re("uniforms.starts","i",n.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Jb=(e,t)=>{let n=e[0].dims,o=R.size(n),u=t.axes.length>0?R.normalizeAxes(t.axes,n.length):[...Array(n.length).keys()],l=Qn(e,4);l.forEach($=>$!==0||(()=>{throw new Error("step cannot be 0")})),l.length===0&&(l=Array(u.length).fill(1));let d=t.starts.map(($,_)=>Ks($,_,n,u,l)),p=t.ends.map(($,_)=>Ks($,_,n,u,l));if(u.length!==d.length||u.length!==p.length)throw new Error("start, ends and axes should have the same number of elements");if(u.length!==n.length)for(let $=0;$<n.length;++$)u.includes($)||(d.splice($,0,0),p.splice($,0,n[$]),l.splice($,0,1));let a=l.map($=>Math.sign($));l.forEach(($,_,S)=>{if($<0){let O=(p[_]-d[_])/$,E=d[_],P=E+O*l[_];d[_]=P,p[_]=E,S[_]=-$}});let r=n.slice(0);u.forEach(($,_)=>{r[$]=Math.ceil((p[$]-d[$])/l[$])});let i={dims:r,dataType:e[0].dataType},s=Q("output",e[0].dataType,r.length),c=B("input",e[0].dataType,e[0].dims.length),h=R.size(r),m=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:d.length},{name:"signs",type:"i32",length:a.length},{name:"steps",type:"u32",length:l.length}],b=[{type:12,data:h},{type:12,data:d},{type:6,data:a},{type:12,data:l},...ie(e[0].dims,r)],x=$=>`
      ${$.registerUniforms(m).declareVariables(c,s)}
        ${Yb(c,s,n)}
        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${s.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${s.setByOffset("global_idx",c.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${a.length}_${d.length}_${l.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[i],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:b})}},dx=(e,t)=>{Xb(e.inputs,t);let n=Zb(e.inputs,t);e.compute(Jb(e.inputs,n),{inputs:[0]})},px=e=>{let t=e.starts,n=e.ends,o=e.axes;return Ie({starts:t,ends:n,axes:o})}}),Qb,ey,cx,hx,ZE=C(()=>{"use strict";oe(),ae(),Ue(),br(),ue(),Qb=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},ey=(e,t)=>{let n=e.inputs[0],o=n.dims,u=R.size(o),l=o.length,d=R.normalizeAxis(t.axis,l),p=d<o.length-1,a,r=[];p?(r=Array.from({length:l},(k,I)=>I),r[d]=l-1,r[l-1]=d,a=e.compute(ct(n,r),{inputs:[n],outputs:[-1]})[0]):a=n;let i=a.dims,s=i[l-1],c=u/s,h=Le(s),m=s/h,b=64;c===1&&(b=256);let x=(k,I)=>I===4?`max(max(${k}.x, ${k}.y), max(${k}.z, ${k}.w))`:I===2?`max(${k}.x, ${k}.y)`:I===3?`max(max(${k}.x, ${k}.y), ${k}.z)`:k,$=B("x",a.dataType,a.dims,h),_=Q("result",a.dataType,a.dims,h),S=$.type.value,O=Xe(a.dataType)==="f32"?`var threadMax = ${S}(-3.4028234663852886e+38f);`:`var threadMax = ${S}(-65504.0h);`,E=k=>`
      var<workgroup> rowMaxShared : ${S};
      var<workgroup> rowSumShared : ${S};
      var<workgroup> threadShared : array<${S}, ${b}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${S} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${S}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${k.registerUniform("packedCols","i32").declareVariables($,_)}
      ${k.mainStart(b)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${b};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${O}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${S}(${x("threadShared[0]",h)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${S}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${S}(${mr("threadShared[0]",h)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${S}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,P=e.compute({name:"Softmax",shaderCache:{hint:`${h};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:i,dataType:a.dataType}],dispatchGroup:{x:c},programUniforms:[{type:6,data:m}]}),getShaderSource:E},{inputs:[a],outputs:[p?-1:0]})[0];p&&e.compute(ct(P,r),{inputs:[P]})},cx=(e,t)=>{Qb(e.inputs),ey(e,t)},hx=e=>Ie({axis:e.axis})}),Xs,ty,ry,ny,fx,YE=C(()=>{"use strict";oe(),ae(),ue(),Xs=e=>Array.from(e.getBigInt64Array(),Number),ty=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Xs(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},ry=(e,t)=>{let n=[];for(let o=0;o<e.length;++o)n.push(e[o]*t[o]);return n},ny=(e,t)=>{let n=e[0].dims,o=t??Xs(e[1]),u=ry(n,o),l=R.size(u),d=e[0].dataType,p=B("input",d,n.length),a=Q("output",d,u.length),r=i=>`
      const inputShape = ${p.indices(...n)};
      ${i.registerUniform("output_size","u32").declareVariables(p,a)}
      ${i.mainStart()}
      ${i.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${a.offsetToIndices("global_idx")};
      var input_indices: ${p.type.indices};
      for (var i = 0; i < ${n.length}; i++) {
        let input_dim_i = ${p.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${a.indicesGet("output_indices","i")}  % input_dim_i;

        ${p.indicesSet("input_indices","i","input_dim_value")}
      }
      ${a.setByOffset("global_idx",p.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${o}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:[{type:12,data:l},...ie(e[0].dims,u)]}),getShaderSource:r}},fx=e=>{ty(e.inputs),e.compute(ny(e.inputs),{inputs:[0]})}}),iy,oy,mx,JE=C(()=>{"use strict";oe(),ae(),ue(),iy=(e,t,n,o,u)=>{let l=Q("output_data",u,n.length,4),d=B("a_data",t[1].dataType,t[1].dims.length,4),p=B("b_data",t[2].dataType,t[2].dims.length,4),a=B("c_data",t[0].dataType,t[0].dims.length,4),r,i=(s,c,h)=>`select(${c}, ${s}, ${h})`;if(!o)r=l.setByOffset("global_idx",i(d.getByOffset("global_idx"),p.getByOffset("global_idx"),a.getByOffset("global_idx")));else{let s=(c,h,m="")=>{let b=`a_data[index_a${h}][component_a${h}]`,x=`b_data[index_b${h}][component_b${h}]`,$=`bool(c_data[index_c${h}] & (0xffu << (component_c${h} * 8)))`;return`
            let output_indices${h} = ${l.offsetToIndices(`global_idx * 4u + ${h}u`)};
            let offset_a${h} = ${d.broadcastedIndicesToOffset(`output_indices${h}`,l)};
            let offset_b${h} = ${p.broadcastedIndicesToOffset(`output_indices${h}`,l)};
            let offset_c${h} = ${a.broadcastedIndicesToOffset(`output_indices${h}`,l)};
            let index_a${h} = offset_a${h} / 4u;
            let index_b${h} = offset_b${h} / 4u;
            let index_c${h} = offset_c${h} / 4u;
            let component_a${h} = offset_a${h} % 4u;
            let component_b${h} = offset_b${h} % 4u;
            let component_c${h} = offset_c${h} % 4u;
            ${c}[${h}] = ${m}(${i(b,x,$)});
          `};u===9?r=`
            var data = vec4<u32>(0);
            ${s("data",0,"u32")}
            ${s("data",1,"u32")}
            ${s("data",2,"u32")}
            ${s("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:r=`
            ${s("output_data[global_idx]",0)}
            ${s("output_data[global_idx]",1)}
            ${s("output_data[global_idx]",2)}
            ${s("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(a,d,p,l)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${r}
      }`},oy=e=>{let t=e[1].dims,n=e[2].dims,o=e[0].dims,u=e[1].dataType,l=!(R.areEqual(t,n)&&R.areEqual(n,o)),d=t,p=R.size(t);if(l){let r=xn.calcShape(xn.calcShape(t,n,!1),o,!1);if(!r)throw new Error("Can't perform where op on the given tensors");d=r,p=R.size(d)}let a=Math.ceil(p/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:r=>iy(r,e,d,l,u),getRunData:()=>({outputs:[{dims:d,dataType:u}],dispatchGroup:{x:Math.ceil(p/64/4)},programUniforms:[{type:12,data:a},...ie(o,t,n,d)]})}},mx=e=>{e.compute(oy(e.inputs))}}),gx,QE=C(()=>{"use strict";cE(),Al(),hE(),fE(),mE(),gE(),bE(),xE(),TE(),IE(),SE(),OE(),EE(),AE(),PE(),kE(),DE(),CE(),NE(),zE(),RE(),BE(),ME(),FE(),jE(),LE(),z2(),UE(),VE(),qE(),GE(),WE(),El(),HE(),j2(),KE(),XE(),ZE(),M2(),YE(),br(),Pl(),JE(),gx=new Map([["Abs",[av]],["Acos",[sv]],["Acosh",[uv]],["Add",[Vv]],["ArgMax",[rv,Zu]],["ArgMin",[tv,Zu]],["Asin",[lv]],["Asinh",[dv]],["Atan",[pv]],["Atanh",[cv]],["Attention",[nv]],["AveragePool",[X2,K2]],["BatchNormalization",[iv]],["BiasAdd",[ov]],["BiasSplitGelu",[Uv]],["Cast",[fv,hv]],["Ceil",[gv]],["Clip",[mv]],["Concat",[Qv,e2]],["Conv",[rl,tl]],["ConvTranspose",[d2,l2]],["Cos",[bv]],["Cosh",[yv]],["CumSum",[p2,c2]],["DepthToSpace",[h2,f2]],["DequantizeLinear",[rx,nx]],["DFT",[m2,g2]],["Div",[qv]],["Einsum",[b2,y2]],["Elu",[_v,ui]],["Equal",[Gv]],["Erf",[wv]],["Exp",[vv]],["Expand",[_2]],["FastGelu",[w2]],["Floor",[xv]],["FusedConv",[rl,tl]],["Gather",[x2,v2]],["GatherElements",[E2,O2]],["GatherBlockQuantized",[I2,S2]],["GatherND",[$2,T2]],["Gelu",[$v]],["Gemm",[P2,A2]],["GlobalAveragePool",[Y2,Z2]],["GlobalMaxPool",[tx,ex]],["Greater",[Xv]],["GreaterOrEqual",[Yv]],["GridSample",[k2,D2]],["GroupQueryAttention",[L2]],["HardSigmoid",[kv,Pv]],["HardSwish",[Dv]],["InstanceNormalization",[U2]],["LayerNormalization",[V2]],["LeakyRelu",[Tv,ui]],["Less",[Zv]],["LessOrEqual",[Jv]],["Log",[jv]],["MatMul",[q2]],["MatMulNBits",[G2,W2]],["MaxPool",[J2,Q2]],["Mul",[Wv]],["MultiHeadAttention",[N2,C2]],["Neg",[Sv]],["Not",[Iv]],["Pad",[H2]],["Pow",[Hv]],["QuickGelu",[Lv,ui]],["Range",[ix]],["Reciprocal",[Ov]],["ReduceMin",[Z1]],["ReduceMean",[G1]],["ReduceMax",[X1]],["ReduceSum",[J1]],["ReduceProd",[Y1]],["ReduceL1",[W1]],["ReduceL2",[H1]],["ReduceLogSum",[ev]],["ReduceLogSumExp",[K1]],["ReduceSumSquare",[Q1]],["Relu",[Ev]],["Resize",[sx,ux]],["RotaryEmbedding",[F2]],["ScatterND",[ax,ox]],["Sigmoid",[Av]],["Sin",[Cv]],["Sinh",[Nv]],["Slice",[dx,px]],["SkipLayerNormalization",[lx]],["Split",[R2,B2]],["Sqrt",[zv]],["Softmax",[cx,hx]],["Sub",[Kv]],["Tan",[Rv]],["Tanh",[Bv]],["ThresholdedRelu",[Fv,ui]],["Tile",[fx]],["Transpose",[C1,N1]],["Where",[mx]]])}),bx,eA=C(()=>{"use strict";tt(),Xt(),ue(),bx=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n,o,u){Ft(e.programInfo.name);let l=this.backend.device,d=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let p=[];for(let r of t)p.push({binding:p.length,resource:{buffer:r.buffer}});for(let r of n)p.push({binding:p.length,resource:{buffer:r.buffer}});u&&p.push({binding:p.length,resource:u});let a=l.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:p,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let r={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:a,dispatchGroup:o};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(r)}d.setPipeline(e.computePipeline),d.setBindGroup(0,a),d.dispatchWorkgroups(...o),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Pt(e.programInfo.name)}dispose(){}build(e,t){Ft(e.name);let n=this.backend.device,o=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(r=>{n.features.has(r.feature)&&o.push(`enable ${r.extension};`)});let u=D1(t,this.backend.device.limits),l=e.getShaderSource(u),d=`${o.join(`
`)}
${u.additionalImplementations}
${l}`,p=n.createShaderModule({code:d,label:e.name});ve("verbose",()=>`[WebGPU] ${e.name} shader code: ${d}`);let a=n.createComputePipeline({compute:{module:p,entryPoint:"main"},layout:"auto",label:e.name});return Pt(e.name),{programInfo:e,computePipeline:a,uniformVariablesInfo:u.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,n=typeof e=="number"?1:e.y||1,o=typeof e=="number"?1:e.z||1,u=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=u&&n<=u&&o<=u)return[t,n,o];let l=t*n*o,d=Math.ceil(Math.sqrt(l));if(d>u){if(d=Math.ceil(Math.cbrt(l)),d>u)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[d,d,d]}else return[d,d,1]}}}),yx={};rn(yx,{WebGpuBackend:()=>_x});var ay,sy,uy,_x,tA=C(()=>{"use strict";tt(),oe(),Xt(),O1(),dE(),QE(),eA(),ay=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let n=[];for(let o=0;o<e.length;++o){let u=e[o].dataType;switch(t[o]){case"none":{n.push("");break}case"type":{n.push(`${u}`);break}case"rank":{let l=e[o].dims.length;n.push(`${u};${l}`);break}case"dims":{let l=e[o].dims.join(",");n.push(`${u};${l}`);break}default:throw new Error(`unsupported input dependency: ${t[o]}`)}}return n.join("|")},sy=(e,t,n)=>{let o=e.name;return e.shaderCache?.hint&&(o+="["+e.shaderCache.hint+"]"),o+=":"+n+`:${ay(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,o},uy=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},_x=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let n=[],o={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:n},u=p=>t.features.has(p)&&n.push(p)&&!0;u("chromium-experimental-timestamp-query-inside-passes")||u("timestamp-query"),u("shader-f16"),u("subgroups"),this.device=await t.requestDevice(o);let l=t,d=t.info??(typeof l.requestAdapterInfo=="function"?await l.requestAdapterInfo():void 0);this.adapterInfo=new uy(d),this.gpuDataManager=P1(this),this.programManager=new bx(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Tl(e.logLevel,!!e.debug),this.device.onuncapturederror=p=>{p.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${p.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Ft(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),n=this.pendingQueries.get(e);for(let o=0;o<t.length/2;o++){let u=n[o],l=u.kernelId,d=this.kernels.get(l),p=d.kernelType,a=d.kernelName,r=u.programName,i=u.inputTensorViews,s=u.outputTensorViews,c=t[o*2],h=t[o*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=c);let m=Number(c-this.queryTimeBase),b=Number(h-this.queryTimeBase);if(!Number.isSafeInteger(m)||!Number.isSafeInteger(b))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:i.map(x=>({dims:x.dims,dataType:Ht(x.dataType)})),outputsMetadata:s.map(x=>({dims:x.dims,dataType:Ht(x.dataType)})),kernelId:l,kernelType:p,kernelName:a,programName:r,startTime:m,endTime:b});else{let x="";i.forEach((_,S)=>{x+=`input[${S}]: [${_.dims}] | ${Ht(_.dataType)}, `});let $="";s.forEach((_,S)=>{$+=`output[${S}]: [${_.dims}] | ${Ht(_.dataType)}, `}),console.log(`[profiling] kernel "${l}|${p}|${a}|${r}" ${x}${$}start time: ${m} ns, execution time: ${b-m} ns`)}co("GPU",`${r}::${c}::${h}`)}e.unmap(),this.pendingQueries.delete(e)}),Pt()}run(e,t,n,o,u,l){Ft(e.name);let d=[];for(let _=0;_<t.length;++_){let S=t[_].data;if(S===0)continue;let O=this.gpuDataManager.get(S);if(!O)throw new Error(`no GPU data for input: ${S}`);d.push(O)}let{outputs:p,dispatchGroup:a,programUniforms:r}=e.getRunData(t),i=n.length===0?p.map((_,S)=>S):n;if(i.length!==p.length)throw new Error(`Output size ${i.length} must be equal to ${p.length}.`);let s=[],c=[];for(let _=0;_<p.length;++_){if(!Number.isInteger(i[_])||i[_]<-3||i[_]>=l)throw new Error(`Invalid output index: ${i[_]}`);if(i[_]===-3)continue;let S=i[_]===-1,O=i[_]===-2,E=S||O?u(p[_].dataType,p[_].dims):o(i[_],p[_].dataType,p[_].dims);if(s.push(E),E.data===0)continue;let P=this.gpuDataManager.get(E.data);if(!P)throw new Error(`no GPU data for output: ${E.data}`);if(S&&this.temporaryData.push(P),O){let k=this.kernelPersistentData.get(this.currentKernelId);k||(k=[],this.kernelPersistentData.set(this.currentKernelId,k)),k.push(P)}c.push(P)}if(d.length!==t.length||c.length!==s.length){if(c.length===0)return Pt(e.name),s;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let h;if(r){let _=0,S=[];r.forEach(k=>{let I=typeof k.data=="number"?[k.data]:k.data;if(I.length===0)return;let j=k.type===10?2:4,G,ee;k.type===10?(ee=I.length>4?16:I.length>2?8:I.length*j,G=I.length>4?16:j*I.length):(ee=I.length<=2?I.length*j:16,G=16),_=Math.ceil(_/ee)*ee,S.push(_);let V=k.type===10?8:4;_+=I.length>4?Math.ceil(I.length/V)*G:I.length*j});let O=16;_=Math.ceil(_/O)*O;let E=new ArrayBuffer(_);r.forEach((k,I)=>{let j=S[I],G=typeof k.data=="number"?[k.data]:k.data;if(k.type===6)new Int32Array(E,j,G.length).set(G);else if(k.type===12)new Uint32Array(E,j,G.length).set(G);else if(k.type===10)new Uint16Array(E,j,G.length).set(G);else if(k.type===1)new Float32Array(E,j,G.length).set(G);else throw new Error(`Unsupported uniform type: ${Ht(k.type)}`)});let P=this.gpuDataManager.create(_,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(P.buffer,0,E,0,_),this.gpuDataManager.release(P.id),h={offset:0,size:_,buffer:P.buffer}}let m=this.programManager.normalizeDispatchGroupSize(a),b=m[1]===1&&m[2]===1,x=sy(e,t,b),$=this.programManager.getArtifact(x);if($||($=this.programManager.build(e,m),this.programManager.setArtifact(x,$),ve("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),r&&$.uniformVariablesInfo){if(r.length!==$.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${$.uniformVariablesInfo.length}, got ${r.length} in program "${$.programInfo.name}".`);for(let _=0;_<r.length;_++){let S=r[_],O=S.type,E=typeof S.data=="number"?1:S.data.length,[P,k]=$.uniformVariablesInfo[_];if(O!==P||E!==k)throw new Error(`Uniform variable ${_} mismatch: expect type ${P} with size ${k}, got type ${O} with size ${E} in program "${$.programInfo.name}".`)}}if(ve("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${m[0]}x${m[1]}x${m[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let _={kernelId:this.currentKernelId,programName:$.programInfo.name,inputTensorViews:t,outputTensorViews:s};this.pendingKernels.push(_),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(_)}return this.programManager.run($,d,c,m,h),Pt(e.name),s}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,n,o){let u=gx.get(e);if(!u)throw new Error(`kernel not implemented: ${e}`);let l={kernelType:e,kernelName:o,kernelEntry:u[0],attributes:[u[1],n]};this.kernels.set(t,l)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let n of t)this.gpuDataManager.release(n.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,n){let o=this.kernels.get(e);if(!o)throw new Error(`kernel not created: ${e}`);let u=o.kernelType,l=o.kernelName,d=o.kernelEntry,p=o.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${u}] ${l}" is not allowed to be called recursively`);this.currentKernelId=e,p[0]&&(p[1]=p[0](p[1]),p[0]=void 0),ve("info",()=>`[WebGPU] Start to run kernel "[${u}] ${l}"...`);let a=this.env.debug;this.temporaryData=[];try{return a&&this.device.pushErrorScope("validation"),d(t,p[1]),0}catch(r){return n.push(Promise.resolve(`[WebGPU] Kernel "[${u}] ${l}" failed. ${r}`)),1}finally{a&&n.push(this.device.popErrorScope().then(r=>r?`GPU validation error for kernel "[${u}] ${l}": ${r.message}`:null));for(let r of this.temporaryData)this.gpuDataManager.release(r.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,n,o){let u=this.sessionExternalDataMapping.get(e);u||(u=new Map,this.sessionExternalDataMapping.set(e,u));let l=u.get(t),d=this.gpuDataManager.registerExternalBuffer(n,o,l);return u.set(t,[d,n]),d}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(n=>this.gpuDataManager.unregisterExternalBuffer(n[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,n){return async()=>{let o=await Hu(this,e,t);return Il(o.buffer,n)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ve("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ve("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ve("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),n=e.length;this.pendingKernels=[];for(let o=0;o<n;o++){let u=this.getComputePassEncoder(),l=e[o];this.writeTimestamp(this.pendingDispatchNumber*2),u.setPipeline(l.computePipeline),u.setBindGroup(0,l.bindGroup),u.dispatchWorkgroups(...l.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[o]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),wx={};rn(wx,{init:()=>vx});var io,ly,vx,rA=C(()=>{"use strict";oe(),Xt(),ae(),lE(),io=class xx{constructor(t,n,o,u){this.module=t,this.dataType=n,this.data=o,this.dims=u}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(R.size(t)!==R.size(this.dims))throw new Error("Invalid new shape");return new xx(this.module,this.dataType,this.data,t)}},ly=class{constructor(e,t,n){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let o=e.PTR_SIZE,u=n/e.PTR_SIZE,l=o===4?"i32":"i64";this.opKernelContext=Number(e.getValue(o*u++,l));let d=Number(e.getValue(o*u++,l));this.outputCount=Number(e.getValue(o*u++,l)),this.customDataOffset=Number(e.getValue(o*u++,"*")),this.customDataSize=Number(e.getValue(o*u++,l));let p=[];for(let a=0;a<d;a++){let r=Number(e.getValue(o*u++,l)),i=Number(e.getValue(o*u++,"*")),s=Number(e.getValue(o*u++,l)),c=[];for(let h=0;h<s;h++)c.push(Number(e.getValue(o*u++,l)));p.push(new io(e,r,i,c))}this.inputs=p}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let n=t?.inputs?.map(d=>typeof d=="number"?this.inputs[d]:d)??this.inputs,o=t?.outputs??[],u=(d,p,a)=>new io(this.module,p,this.output(d,a),a),l=(d,p)=>{let a=Kr(d,p);if(!a)throw new Error(`Unsupported data type: ${d}`);let r=a>0?this.backend.gpuDataManager.create(a).id:0;return new io(this.module,d,r,p)};return this.backend.run(e,n,o,u,l,this.outputCount)}output(e,t){let n=this.module.stackSave();try{let o=this.module.PTR_SIZE,u=o===4?"i32":"i64",l=this.module.stackAlloc((1+t.length)*o);this.module.setValue(l,t.length,u);for(let d=0;d<t.length;d++)this.module.setValue(l+o*(d+1),t[d],u);return this.module._JsepOutput(this.opKernelContext,e,l)}catch(o){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${o}`)}finally{this.module.stackRestore(n)}}},vx=async(e,t,n,o)=>{let u=t.jsepInit;if(!u)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let l=(tA(),wn(yx)).WebGpuBackend,d=new l;await d.initialize(n,o),u("webgpu",[d,p=>d.alloc(Number(p)),p=>d.free(p),(p,a,r,i=!1)=>{if(i)ve("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(p)}, dst=${Number(a)}, size=${Number(r)}`),d.memcpy(Number(p),Number(a));else{ve("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(p)}, gpuDataId=${Number(a)}, size=${Number(r)}`);let s=t.HEAPU8.subarray(Number(p>>>0),Number(p>>>0)+Number(r));d.upload(Number(a),s)}},async(p,a,r)=>{ve("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${p}, dataOffset=${a}, size=${r}`),await d.download(Number(p),()=>t.HEAPU8.subarray(Number(a)>>>0,Number(a+r)>>>0))},(p,a,r)=>d.createKernel(p,Number(a),r,t.UTF8ToString(t._JsepGetNodeName(Number(a)))),p=>d.releaseKernel(p),(p,a,r,i)=>{ve("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${r}, kernel=${p}, contextDataOffset=${a}`);let s=new ly(t,d,Number(a));return d.computeKernel(Number(p),s,i)},()=>d.captureBegin(),()=>d.captureEnd(),()=>d.replay()])}else{let l=new A1(n);u("webnn",[l,()=>l.reserveTensorId(),d=>l.releaseTensorId(d),async(d,p,a,r,i)=>l.ensureTensor(d,p,a,r,i),(d,p)=>{l.uploadTensor(d,p)},async(d,p)=>l.downloadTensor(d,p),(d,p)=>l.registerMLContext(d,p),!!n.trace])}}}),dy,Rl,Bl,or,py,Zs,$o,Ml,Fl,Ys,jl,Ll,Ul,$x=C(()=>{"use strict";tt(),aE(),sE(),oe(),on(),wl(),$1(),dy=(e,t)=>{ze()._OrtInit(e,t)!==0&&Ee("Can't initialize onnxruntime.")},Rl=async e=>{dy(e.wasm.numThreads,yo(e.logLevel))},Bl=async(e,t)=>{ze().asyncInit?.();let n=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(n){if(typeof n.limits!="object"||typeof n.features!="object"||typeof n.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let o=e.webgpu.powerPreference;if(o!==void 0&&o!=="low-power"&&o!=="high-performance")throw new Error(`Invalid powerPreference setting: "${o}"`);let u=e.webgpu.forceFallbackAdapter;if(u!==void 0&&typeof u!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${u}"`);if(n=await navigator.gpu.requestAdapter({powerPreference:o,forceFallbackAdapter:u}),!n)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let o=(rA(),wn(wx)).init;t==="webgpu"&&await o("webgpu",ze(),e,n),t==="webnn"&&await o("webnn",ze(),e)}},or=new Map,py=e=>{let t=ze(),n=t.stackSave();try{let o=t.PTR_SIZE,u=t.stackAlloc(2*o);t._OrtGetInputOutputCount(e,u,u+o)!==0&&Ee("Can't get session input/output count.");let l=o===4?"i32":"i64";return[Number(t.getValue(u,l)),Number(t.getValue(u+o,l))]}finally{t.stackRestore(n)}},Zs=(e,t)=>{let n=ze(),o=n.stackSave(),u=0;try{let l=n.PTR_SIZE,d=n.stackAlloc(2*l);n._OrtGetInputOutputMetadata(e,t,d,d+l)!==0&&Ee("Can't get session input/output metadata.");let p=Number(n.getValue(d,"*"));u=Number(n.getValue(d+l,"*"));let a=n.HEAP32[u/4];if(a===0)return[p,0];let r=n.HEAPU32[u/4+1],i=[];for(let s=0;s<r;s++){let c=Number(n.getValue(u+8+s*l,"*"));i.push(c!==0?n.UTF8ToString(c):Number(n.getValue(u+8+(s+r)*l,"*")))}return[p,a,i]}finally{n.stackRestore(o),u!==0&&n._OrtFree(u)}},$o=e=>{let t=ze(),n=t._malloc(e.byteLength);if(n===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},Ml=async(e,t)=>{let n,o,u=ze();Array.isArray(e)?[n,o]=e:e.buffer===u.HEAPU8.buffer?[n,o]=[e.byteOffset,e.byteLength]:[n,o]=$o(e);let l=0,d=0,p=0,a=[],r=[],i=[];try{if([d,a]=await x1(t),t?.externalData&&u.mountExternalData){let O=[];for(let E of t.externalData){let P=typeof E=="string"?E:E.path,k=typeof E=="string"?E:E.data;O.push($l(k).then(I=>{u.mountExternalData(P,I)}))}await Promise.all(O)}for(let O of t?.executionProviders??[])if((typeof O=="string"?O:O.name)==="webnn"){if(u.shouldTransferToMLTensor=!1,typeof O!="string"){let E=O,P=E?.context,k=E?.gpuDevice,I=E?.deviceType,j=E?.powerPreference;P?u.currentContext=P:k?u.currentContext=await u.webnnCreateMLContext(k):u.currentContext=await u.webnnCreateMLContext({deviceType:I,powerPreference:j})}else u.currentContext=await u.webnnCreateMLContext();break}l=await u._OrtCreateSession(n,o,d),u.webgpuOnCreateSession?.(l),l===0&&Ee("Can't create a session."),u.jsepOnCreateSession?.(),u.currentContext&&(u.webnnRegisterMLContext(l,u.currentContext),u.currentContext=void 0,u.shouldTransferToMLTensor=!0);let[s,c]=py(l),h=!!t?.enableGraphCapture,m=[],b=[],x=[],$=[],_=[];for(let O=0;O<s;O++){let[E,P,k]=Zs(l,O);E===0&&Ee("Can't get an input name."),r.push(E);let I=u.UTF8ToString(E);m.push(I),x.push(P===0?{name:I,isTensor:!1}:{name:I,isTensor:!0,type:Ht(P),shape:k})}for(let O=0;O<c;O++){let[E,P,k]=Zs(l,O+s);E===0&&Ee("Can't get an output name."),i.push(E);let I=u.UTF8ToString(E);b.push(I),$.push(P===0?{name:I,isTensor:!1}:{name:I,isTensor:!0,type:Ht(P),shape:k});{if(h&&t?.preferredOutputLocation===void 0){_.push("gpu-buffer");continue}let j=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[I]??"cpu",G=u.webnnIsGraphOutput;if(j==="cpu"&&G&&G(l,I)){_.push("ml-tensor-cpu-output");continue}if(j!=="cpu"&&j!=="cpu-pinned"&&j!=="gpu-buffer"&&j!=="ml-tensor")throw new Error(`Not supported preferred output location: ${j}.`);if(h&&j!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${j}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);_.push(j)}}let S=null;return _.some(O=>O==="gpu-buffer"||O==="ml-tensor"||O==="ml-tensor-cpu-output")&&(p=u._OrtCreateBinding(l),p===0&&Ee("Can't create IO binding."),S={handle:p,outputPreferredLocations:_,outputPreferredLocationsEncoded:_.map(O=>O==="ml-tensor-cpu-output"?"ml-tensor":O).map(O=>Wu(O))}),or.set(l,[l,r,i,S,h,!1]),[l,m,b,x,$]}catch(s){throw r.forEach(c=>u._OrtFree(c)),i.forEach(c=>u._OrtFree(c)),p!==0&&u._OrtReleaseBinding(p)!==0&&Ee("Can't release IO binding."),l!==0&&u._OrtReleaseSession(l)!==0&&Ee("Can't release session."),s}finally{u._free(n),d!==0&&u._OrtReleaseSessionOptions(d)!==0&&Ee("Can't release session options."),a.forEach(s=>u._free(s)),u.unmountExternalData?.()}},Fl=e=>{let t=ze(),n=or.get(e);if(!n)throw new Error(`cannot release session. invalid session id: ${e}`);let[o,u,l,d,p]=n;d&&(p&&t._OrtClearBoundOutputs(d.handle)!==0&&Ee("Can't clear bound outputs."),t._OrtReleaseBinding(d.handle)!==0&&Ee("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),u.forEach(a=>t._OrtFree(a)),l.forEach(a=>t._OrtFree(a)),t._OrtReleaseSession(o)!==0&&Ee("Can't release session."),or.delete(e)},Ys=async(e,t,n,o,u,l,d=!1)=>{if(!e){t.push(0);return}let p=ze(),a=p.PTR_SIZE,r=e[0],i=e[1],s=e[3],c=s,h,m;if(r==="string"&&(s==="gpu-buffer"||s==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(d&&s!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${l} when enableGraphCapture is true.`);if(s==="gpu-buffer"){let $=e[2].gpuBuffer;m=Kr(Hr(r),i);{let _=p.jsepRegisterBuffer;if(!_)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');h=_(o,l,$,m)}}else if(s==="ml-tensor"){let $=e[2].mlTensor;m=Kr(Hr(r),i);let _=p.webnnRegisterMLTensor;if(!_)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');h=_(o,$,Hr(r),i)}else{let $=e[2];if(Array.isArray($)){m=a*$.length,h=p._malloc(m),n.push(h);for(let _=0;_<$.length;_++){if(typeof $[_]!="string")throw new TypeError(`tensor data at index ${_} is not a string`);p.setValue(h+_*a,At($[_],n),"*")}}else{let _=p.webnnIsGraphInput,S=p.webnnIsGraphOutput;if(r!=="string"&&_&&S){let O=p.UTF8ToString(u);if(_(o,O)||S(o,O)){let E=Hr(r);m=Kr(E,i),c="ml-tensor";let P=p.webnnCreateTemporaryTensor,k=p.webnnUploadTensor;if(!P||!k)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let I=await P(o,E,i);k(I,new Uint8Array($.buffer,$.byteOffset,$.byteLength)),h=I}else m=$.byteLength,h=p._malloc(m),n.push(h),p.HEAPU8.set(new Uint8Array($.buffer,$.byteOffset,m),h)}else m=$.byteLength,h=p._malloc(m),n.push(h),p.HEAPU8.set(new Uint8Array($.buffer,$.byteOffset,m),h)}}let b=p.stackSave(),x=p.stackAlloc(4*i.length);try{i.forEach((_,S)=>p.setValue(x+S*a,_,a===4?"i32":"i64"));let $=p._OrtCreateTensor(Hr(r),h,m,x,i.length,Wu(c));$===0&&Ee(`Can't create tensor for input/output. session=${o}, index=${l}.`),t.push($)}finally{p.stackRestore(b)}},jl=async(e,t,n,o,u,l)=>{let d=ze(),p=d.PTR_SIZE,a=or.get(e);if(!a)throw new Error(`cannot run inference. invalid session id: ${e}`);let r=a[0],i=a[1],s=a[2],c=a[3],h=a[4],m=a[5],b=t.length,x=o.length,$=0,_=[],S=[],O=[],E=[],P=[],k=d.stackSave(),I=d.stackAlloc(b*p),j=d.stackAlloc(b*p),G=d.stackAlloc(x*p),ee=d.stackAlloc(x*p);try{[$,_]=v1(l),Zr("wasm prepareInputOutputTensor");for(let v=0;v<b;v++)await Ys(n[v],S,E,e,i[t[v]],t[v],h);for(let v=0;v<x;v++)await Ys(u[v],O,E,e,s[o[v]],b+o[v],h);Yr("wasm prepareInputOutputTensor");for(let v=0;v<b;v++)d.setValue(I+v*p,S[v],"*"),d.setValue(j+v*p,i[t[v]],"*");for(let v=0;v<x;v++)d.setValue(G+v*p,O[v],"*"),d.setValue(ee+v*p,s[o[v]],"*");if(c&&!m){let{handle:v,outputPreferredLocations:N,outputPreferredLocationsEncoded:L}=c;if(i.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${i.length}).`);Zr("wasm bindInputsOutputs");for(let X=0;X<b;X++){let W=t[X];await d._OrtBindInput(v,i[W],S[X])!==0&&Ee(`Can't bind input[${X}] for session=${e}.`)}for(let X=0;X<x;X++){let W=o[X];u[X]?.[3]?(P.push(O[X]),d._OrtBindOutput(v,s[W],O[X],0)!==0&&Ee(`Can't bind pre-allocated output[${X}] for session=${e}.`)):d._OrtBindOutput(v,s[W],0,L[W])!==0&&Ee(`Can't bind output[${X}] to ${N[X]} for session=${e}.`)}Yr("wasm bindInputsOutputs"),or.set(e,[r,i,s,c,h,!0])}d.jsepOnRunStart?.(r),d.webnnOnRunStart?.(r);let V;c?V=await d._OrtRunWithBinding(r,c.handle,x,G,$):V=await d._OrtRun(r,j,I,b,ee,x,G,$),V!==0&&Ee("failed to call OrtRun().");let D=[],se=[];Zr("wasm ProcessOutputTensor");for(let v=0;v<x;v++){let N=Number(d.getValue(G+v*p,"*"));if(N===O[v]||P.includes(O[v])){D.push(u[v]),N!==O[v]&&d._OrtReleaseTensor(N)!==0&&Ee("Can't release tensor.");continue}let L=d.stackSave(),X=d.stackAlloc(4*p),W=!1,te,F=0;try{d._OrtGetTensorData(N,X,X+p,X+2*p,X+3*p)!==0&&Ee(`Can't access output tensor data on index ${v}.`);let J=p===4?"i32":"i64",K=Number(d.getValue(X,J));F=d.getValue(X+p,"*");let q=d.getValue(X+p*2,"*"),be=Number(d.getValue(X+p*3,J)),we=[];for(let Ae=0;Ae<be;Ae++)we.push(Number(d.getValue(q+Ae*p,J)));d._OrtFree(q)!==0&&Ee("Can't free memory for tensor dims.");let ye=we.reduce((Ae,je)=>Ae*je,1);te=Ht(K);let Ve=c?.outputPreferredLocations[o[v]];if(te==="string"){if(Ve==="gpu-buffer"||Ve==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ae=[];for(let je=0;je<ye;je++){let ot=d.getValue(F+je*p,"*"),vr=d.getValue(F+(je+1)*p,"*"),Pi=je===ye-1?void 0:vr-ot;Ae.push(d.UTF8ToString(ot,Pi))}D.push([te,we,Ae,"cpu"])}else if(Ve==="gpu-buffer"&&ye>0){let Ae=d.jsepGetBuffer;if(!Ae)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let je=Ae(F),ot=Kr(K,ye);if(ot===void 0||!vl(te))throw new Error(`Unsupported data type: ${te}`);W=!0,D.push([te,we,{gpuBuffer:je,download:d.jsepCreateDownloader(je,ot,te),dispose:()=>{d._OrtReleaseTensor(N)!==0&&Ee("Can't release tensor.")}},"gpu-buffer"])}else if(Ve==="ml-tensor"&&ye>0){let Ae=d.webnnEnsureTensor,je=d.webnnIsGraphInputOutputTypeSupported;if(!Ae||!je)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Kr(K,ye)===void 0||!xl(te))throw new Error(`Unsupported data type: ${te}`);if(!je(e,te,!1))throw new Error(`preferredLocation "ml-tensor" for ${te} output is not supported by current WebNN Context.`);let ot=await Ae(e,F,K,we,!1);W=!0,D.push([te,we,{mlTensor:ot,download:d.webnnCreateMLTensorDownloader(F,te),dispose:()=>{d.webnnReleaseTensorId(F),d._OrtReleaseTensor(N)}},"ml-tensor"])}else if(Ve==="ml-tensor-cpu-output"&&ye>0){let Ae=d.webnnCreateMLTensorDownloader(F,te)(),je=D.length;W=!0,se.push((async()=>{let ot=[je,await Ae];return d.webnnReleaseTensorId(F),d._OrtReleaseTensor(N),ot})()),D.push([te,we,[],"cpu"])}else{let Ae=ko(te),je=new Ae(ye);new Uint8Array(je.buffer,je.byteOffset,je.byteLength).set(d.HEAPU8.subarray(F,F+je.byteLength)),D.push([te,we,je,"cpu"])}}finally{d.stackRestore(L),te==="string"&&F&&d._free(F),W||d._OrtReleaseTensor(N)}}c&&!h&&(d._OrtClearBoundOutputs(c.handle)!==0&&Ee("Can't clear bound outputs."),or.set(e,[r,i,s,c,h,!1]));for(let[v,N]of await Promise.all(se))D[v][2]=N;return Yr("wasm ProcessOutputTensor"),D}finally{d.webnnOnRunEnd?.(r),d.stackRestore(k),S.forEach(V=>d._OrtReleaseTensor(V)),O.forEach(V=>d._OrtReleaseTensor(V)),E.forEach(V=>d._free(V)),$!==0&&d._OrtReleaseRunOptions($),_.forEach(V=>d._free(V))}},Ll=e=>{let t=ze(),n=or.get(e);if(!n)throw new Error("invalid session id");let o=n[0],u=t._OrtEndProfiling(o);u===0&&Ee("Can't get an profile file name."),t._OrtFree(u)},Ul=e=>{let t=[];for(let n of e){let o=n[2];!Array.isArray(o)&&"buffer"in o&&t.push(o.buffer)}return t}}),ar,gt,hn,ei,ti,oo,Js,ao,kr,Dr,cy,Tx,Ix,Sx,Ox,Ex,Ax,Px,kx=C(()=>{"use strict";tt(),$x(),on(),yl(),ar=()=>!!pe.wasm.proxy&&typeof document<"u",hn=!1,ei=!1,ti=!1,ao=new Map,kr=(e,t)=>{let n=ao.get(e);n?n.push(t):ao.set(e,[t])},Dr=()=>{if(hn||!ei||ti||!gt)throw new Error("worker not ready")},cy=e=>{switch(e.data.type){case"init-wasm":hn=!1,e.data.err?(ti=!0,Js[1](e.data.err)):(ei=!0,Js[0]()),oo&&(URL.revokeObjectURL(oo),oo=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=ao.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},Tx=async()=>{if(!ei){if(hn)throw new Error("multiple calls to 'initWasm()' detected.");if(ti)throw new Error("previous call to 'initWasm()' failed.");if(hn=!0,ar())return new Promise((e,t)=>{gt?.terminate(),_1().then(([n,o])=>{try{gt=o,gt.onerror=l=>t(l),gt.onmessage=cy,Js=[e,t];let u={type:"init-wasm",in:pe};!u.in.wasm.wasmPaths&&(n||Gu)&&(u.in.wasm.wasmPaths={wasm:new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href}),gt.postMessage(u),oo=n}catch(u){t(u)}},t)});try{await _l(pe.wasm),await Rl(pe),ei=!0}catch(e){throw ti=!0,e}finally{hn=!1}}},Ix=async e=>{if(ar())return Dr(),new Promise((t,n)=>{kr("init-ep",[t,n]);let o={type:"init-ep",in:{epName:e,env:pe}};gt.postMessage(o)});await Bl(pe,e)},Sx=async e=>ar()?(Dr(),new Promise((t,n)=>{kr("copy-from",[t,n]);let o={type:"copy-from",in:{buffer:e}};gt.postMessage(o,[e.buffer])})):$o(e),Ox=async(e,t)=>{if(ar()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Dr(),new Promise((n,o)=>{kr("create",[n,o]);let u={type:"create",in:{model:e,options:{...t}}},l=[];e instanceof Uint8Array&&l.push(e.buffer),gt.postMessage(u,l)})}else return Ml(e,t)},Ex=async e=>{if(ar())return Dr(),new Promise((t,n)=>{kr("release",[t,n]);let o={type:"release",in:e};gt.postMessage(o)});Fl(e)},Ax=async(e,t,n,o,u,l)=>{if(ar()){if(n.some(d=>d[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(u.some(d=>d))throw new Error("pre-allocated output tensor is not supported for proxy.");return Dr(),new Promise((d,p)=>{kr("run",[d,p]);let a=n,r={type:"run",in:{sessionId:e,inputIndices:t,inputs:a,outputIndices:o,options:l}};gt.postMessage(r,Ul(a))})}else return jl(e,t,n,o,u,l)},Px=async e=>{if(ar())return Dr(),new Promise((t,n)=>{kr("end-profiling",[t,n]);let o={type:"end-profiling",in:e};gt.postMessage(o)});Ll(e)}}),Qs,hy,Dx,nA=C(()=>{"use strict";tt(),kx(),oe(),bl(),$1(),Qs=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},hy=e=>{switch(e[3]){case"cpu":return new it(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!vl(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:o,dispose:u}=e[2];return it.fromGpuBuffer(n,{dataType:t,dims:e[1],download:o,dispose:u})}case"ml-tensor":{let t=e[0];if(!xl(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:o,dispose:u}=e[2];return it.fromMLTensor(n,{dataType:t,dims:e[1],download:o,dispose:u})}default:throw new Error(`invalid data location: ${e[3]}`)}},Dx=class{async fetchModelAndCopyToWasmMemory(e){return Sx(await $l(e))}async loadModel(e,t){Ft();let n;typeof e=="string"?n=await this.fetchModelAndCopyToWasmMemory(e):n=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Ox(n,t),Pt()}async dispose(){return Ex(this.sessionId)}async run(e,t,n){Ft();let o=[],u=[];Object.entries(e).forEach(s=>{let c=s[0],h=s[1],m=this.inputNames.indexOf(c);if(m===-1)throw new Error(`invalid input '${c}'`);o.push(h),u.push(m)});let l=[],d=[];Object.entries(t).forEach(s=>{let c=s[0],h=s[1],m=this.outputNames.indexOf(c);if(m===-1)throw new Error(`invalid output '${c}'`);l.push(h),d.push(m)});let p=o.map((s,c)=>Qs(s,()=>`input "${this.inputNames[u[c]]}"`)),a=l.map((s,c)=>s?Qs(s,()=>`output "${this.outputNames[d[c]]}"`):null),r=await Ax(this.sessionId,u,p,d,a,n),i={};for(let s=0;s<r.length;s++)i[this.outputNames[d[s]]]=l[s]??hy(r[s]);return Pt(),i}startProfiling(){}endProfiling(){Px(this.sessionId)}}}),Cx={};rn(Cx,{OnnxruntimeWebAssemblyBackend:()=>ol,initializeFlags:()=>il,wasmBackend:()=>Nx});var il,ol,Nx,iA=C(()=>{"use strict";tt(),kx(),nA(),il=()=>{(typeof pe.wasm.initTimeout!="number"||pe.wasm.initTimeout<0)&&(pe.wasm.initTimeout=0);let e=pe.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),pe.wasm.simd=!1),typeof pe.wasm.proxy!="boolean"&&(pe.wasm.proxy=!1),typeof pe.wasm.trace!="boolean"&&(pe.wasm.trace=!1),typeof pe.wasm.numThreads!="number"||!Number.isInteger(pe.wasm.numThreads)||pe.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)pe.wasm.numThreads=1;else{let t=typeof navigator>"u"?eu("node:os").cpus().length:navigator.hardwareConcurrency;pe.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},ol=class{async init(e){il(),await Tx(),await Ix(e)}async createInferenceSessionHandler(e,t){let n=new Dx;return await n.loadModel(e,t),n}},Nx=new ol});tt();tt();tt();var oA="1.30.0";{let e=(nE(),wn(c1)).onnxjsBackend;Xr("webgl",e,-10)}{let e=(iA(),wn(Cx)).wasmBackend;Xr("webgpu",e,5),Xr("webnn",e,5),Xr("cpu",e,10),Xr("wasm",e,10)}Object.defineProperty(pe.versions,"web",{value:oA,enumerable:!0});function sA(e,t){let n=e.triangles,o=new Float32Array(n.length/3);for(let u=0;u<o.length;u++){let l=n[u*3]*2,d=n[u*3+1]*2,p=n[u*3+2]*2;o[u]=(t[d]-t[l])*(t[p+1]-t[l+1])-(t[d+1]-t[l+1])*(t[p]-t[l])}return o}function Do(e,t){let n=sA(e,t),o=e.triangles,u=n.length,l=n.reduce((i,s)=>i+s,0)>=0?1:-1,d=n.map(i=>i*l<0?1:0),p=new Uint8Array(e.weights.length),a=!0;for(let i=0;i<u;i++)d[i]&&(e.contour[o[i*3]]||e.contour[o[i*3+1]]||e.contour[o[i*3+2]])&&(p[o[i*3]]=p[o[i*3+1]]=p[o[i*3+2]]=1);for(;a;){a=!1;for(let i=0;i<u;i++){if(!d[i])continue;let[s,c,h]=[o[i*3],o[i*3+1],o[i*3+2]];(p[s]||p[c]||p[h])&&!(p[s]&&p[c]&&p[h])&&(p[s]=p[c]=p[h]=1,a=!0)}}let r=e.weights.slice();for(let i=0;i<u;i++){if(d[i])continue;let s=[o[i*3],o[i*3+1],o[i*3+2]];if(s.some(c=>p[c]))for(let c of s)r[c]=p[c]?0:Math.min(r[c],.5)}return{front:l,away:d,weights:r}}var uA=[[38.2946,51.6963],[73.5318,51.5014],[56.0252,71.7366],[41.5493,92.3655],[70.7299,92.2041]];function Vl(e){let t=e%112===0?e/112:e/128,n=e%112===0?0:8*t;return uA.map(([o,u])=>[o*t+n,u*t])}function $i(e,t){let n=e.length,o=0,u=0,l=0,d=0;for(let c=0;c<n;c++)o+=e[c][0],u+=e[c][1],l+=t[c][0],d+=t[c][1];o/=n,u/=n,l/=n,d/=n;let p=0,a=0,r=0;for(let c=0;c<n;c++){let h=e[c][0]-o,m=e[c][1]-u,b=t[c][0]-l,x=t[c][1]-d;p+=h*b+m*x,a+=h*x-m*b,r+=h*h+m*m}let i=r?p/r:1,s=r?a/r:0;return[i,-s,l-(i*o-s*u),s,i,d-(s*o+i*u)]}function Bx([e,t,n,o,u,l]){let d=e*u-t*o;return[u/d,-t/d,(t*l-n*u)/d,-o/d,e/d,(n*o-e*l)/d]}var Co=([e,t,n,o,u,l],[d,p])=>[e*d+t*p+n,o*d+u*p+l],Mx=([e,t,n,o,u,l])=>[e,o,t,u,n,l],lA=[468,473],zx=[[33,133],[362,263]],dA=1,Rx=[61,291];function No(e,t,n,o=3){let u=i=>[e[i*o]*t,e[i*o+1]*n],l=(i,s)=>{let c=u(i),h=u(s);return[(c[0]+h[0])/2,(c[1]+h[1])/2]},d=e.length>=478*o,p=i=>{let s=l(zx[i][0],zx[i][1]);if(!d)return s;let c=u(lA[i]);return[c[0]*.6+s[0]*.4,c[1]*.6+s[1]*.4]},a=[p(0),p(1)].sort((i,s)=>i[0]-s[0]),r=[u(Rx[0]),u(Rx[1])].sort((i,s)=>i[0]-s[0]);return[a[0],a[1],u(dA),r[0],r[1]]}var Fx=[{center:468,rim:[33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7]},{center:473,rim:[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249]}],ql={upper:[78,191,80,81,82,13,312,311,310,415,308],lower:[78,95,88,178,87,14,317,402,318,324,308]},jx=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];var pA=70,cA=Object.freeze({eyes:12,mouth:16,skin:90,contour:120});function Lx(e,t){let n=Math.max(0,e),o=a=>Math.min(1,n/a);if(!t){let a=o(pA);return[a,a,a,a]}let{eyes:u,mouth:l,skin:d,contour:p}=cA;return[o(u),o(l),o(d),o(p)]}function Ux(e){let t=e.weights.length,n=Array.from({length:t},()=>new Set);for(let r=0;r<e.triangles.length;r+=3){let[i,s,c]=e.triangles.subarray(r,r+3);n[i].add(s).add(c),n[s].add(i).add(c),n[c].add(i).add(s)}let o=r=>{let i=new Int32Array(t).fill(-1),s=[];for(let c of r)c<t&&i[c]===-1&&(i[c]=0,s.push(c));for(let c=0;c<s.length;c++){let h=s[c];if(!(i[h]>=2))for(let m of n[h])i[m]===-1&&(i[m]=i[h]+1,s.push(m))}return i},u=o(Fx.flatMap(({center:r,rim:i})=>[r,...i])),l=o([...ql.upper,...ql.lower,61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185]),d=o(Array.from(e.contour.keys()).filter(r=>e.contour[r])),p=r=>r===0?1:r===1?.75:r===2?.25:0,a=new Float32Array(t*4);for(let r=0;r<t;r++){let i=p(u[r]),s=p(l[r]),c=i+s,h=i/Math.max(1,c),m=s/Math.max(1,c),b=Math.max(0,1-h-m),x=b*p(d[r]);a.set([h,m,b-x,x],r*4)}return a}var hA=`#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,fA=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D frame;
out vec4 color;
void main() { color = texture(frame, uv); }`,mA=`#version 300 es
in vec2 pos;      // pixels, this frame
in vec2 tex;      // 0..1 in the swapped face
in vec2 previousTex; // the same landmark in the previous result's own crop
in float weight;  // 0 at the contour, 1 inside
in vec4 region;   // continuous weights: eyes, mouth, skin, contour (sum = 1)
uniform vec2 size;
out vec2 uv;
out vec2 previousUv;
out float w;
out vec4 regionWeights;
void main() {
  uv = tex; previousUv = previousTex; w = weight; regionWeights = region;
  gl_Position = vec4(pos.x / size.x * 2.0 - 1.0, 1.0 - pos.y / size.y * 2.0, 0.0, 1.0);
}`,gA=`#version 300 es
precision highp float;
in vec2 uv;
in vec2 previousUv;
in float w;
in vec4 regionWeights;
uniform sampler2D face;
uniform sampler2D previousFace;
uniform bool hasPrevious;
uniform sampler2D skin;   // 0 where something is in front of the face, over the whole frame (white when occlusion is off)
uniform mat3 ride;        // from this frame's pixels to where they were when that mask was made
uniform vec2 size;
uniform float strength;
uniform vec4 fades;       // independent compositing clocks, not independent AI generators
out vec4 color;
float cropWeight(vec2 p) {
  vec2 e = smoothstep(0.0, 0.06, p) * smoothstep(0.0, 0.06, 1.0 - p);
  return e.x * e.y;
}
void main() {
  // Fade near the crop's border too, where the model has no face to draw.
  vec3 rgb = texture(face, uv).rgb;
  float coverage = cropWeight(uv);
  if (hasPrevious) {
    float t = clamp(dot(regionWeights, fades), 0.0, 1.0);
    float previousCoverage = cropWeight(previousUv) * (1.0 - t);
    float currentCoverage = coverage * t;
    coverage = previousCoverage + currentCoverage;
    // Interpolate premultiplied samples, then apply the shared mask and opacity exactly once.
    // Successive source-over draws could make a 50% mask approach 75%, then pop back to 50%.
    rgb = (texture(previousFace, previousUv).rgb * previousCoverage + rgb * currentCoverage) / max(coverage, 0.00001);
  }
  // A hand or mic in front of the face stays in front, its edge given a little extra room (the mask is low resolution).
  float s = smoothstep(0.45, 0.85, texture(skin, (ride * vec3(gl_FragCoord.x, size.y - gl_FragCoord.y, 1.0)).xy / size).r);
  color = vec4(rgb, w * coverage * s * strength);
}`;function Vx(e,t,n){let o=e.createProgram();for(let[u,l]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let d=e.createShader(u);if(e.shaderSource(d,l),e.compileShader(d),!e.getShaderParameter(d,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(d)??"shader");e.attachShader(o,d)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(o)??"program");return o}function Gl(e){let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}var Ti=class{canvas;gl;frameProg;faceProg;previousTexLocation;frameTex;skinTex;posBuf;weightBuf;mesh;slots;current=-1;hasPrevious=!1;regionalUpdates=!1;count;constructor(t){this.canvas=new OffscreenCanvas(2,2);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!n)throw new Error("WebGL2 is needed to draw the swapped face.");this.gl=n,this.frameProg=Vx(n,hA,fA),this.faceProg=Vx(n,mA,gA),this.previousTexLocation=n.getAttribLocation(this.faceProg,"previousTex"),this.frameTex=Gl(n),this.skinTex=Gl(n),n.pixelStorei(n.UNPACK_ALIGNMENT,1),this.setSkin(null);let o=t.weights.length,u=(r,i,s)=>{let c=n.createBuffer();return n.bindBuffer(i,c),n.bufferData(i,r,s),c};this.posBuf=u(new Float32Array(o*2),n.ARRAY_BUFFER,n.DYNAMIC_DRAW),this.mesh=t;let l=this.weightBuf=u(t.weights,n.ARRAY_BUFFER,n.DYNAMIC_DRAW),d=u(Ux(t),n.ARRAY_BUFFER,n.STATIC_DRAW),p=u(t.triangles,n.ELEMENT_ARRAY_BUFFER,n.STATIC_DRAW),a=(r,i,s)=>{let c=n.getAttribLocation(this.faceProg,r);n.bindBuffer(n.ARRAY_BUFFER,i),n.enableVertexAttribArray(c),n.vertexAttribPointer(c,s,n.FLOAT,!1,0,0)};this.slots=[0,1].map(()=>{let r=u(new Float32Array(o*2),n.ARRAY_BUFFER,n.DYNAMIC_DRAW),i=n.createVertexArray();return n.bindVertexArray(i),a("pos",this.posBuf,2),a("tex",r,2),a("previousTex",r,2),a("weight",l,1),a("region",d,4),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,p),n.bindVertexArray(null),{tex:Gl(n),texBuf:r,vao:i,since:0}}),this.count=t.triangles.length}setFace(t,n){let o=this.gl;this.hasPrevious=this.current>=0,this.current=(this.current+1)%2;let u=this.slots[this.current];o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,u.tex),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,t),o.bindBuffer(o.ARRAY_BUFFER,u.texBuf),o.bufferSubData(o.ARRAY_BUFFER,0,n),u.since=performance.now()}clearFace(){this.current=-1,this.hasPrevious=!1}setRegionalUpdates(t){this.regionalUpdates=t}setSkin(t){let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.skinTex),t?n.texImage2D(n.TEXTURE_2D,0,n.R8,t.width,t.height,0,n.RED,n.UNSIGNED_BYTE,t.data):n.texImage2D(n.TEXTURE_2D,0,n.R8,1,1,0,n.RED,n.UNSIGNED_BYTE,new Uint8Array([255]))}drawFrame(t,n,o){let u=this.gl;(this.canvas.width!==n||this.canvas.height!==o)&&(this.canvas.width=n,this.canvas.height=o),u.viewport(0,0,n,o),u.disable(u.BLEND),u.disable(u.CULL_FACE),u.useProgram(this.frameProg),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,this.frameTex),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,t),u.drawArrays(u.TRIANGLES,0,3)}place(t){let n=this.gl,{front:o,weights:u}=Do(this.mesh,t);n.bindBuffer(n.ARRAY_BUFFER,this.posBuf),n.bufferSubData(n.ARRAY_BUFFER,0,t),n.bindBuffer(n.ARRAY_BUFFER,this.weightBuf),n.bufferSubData(n.ARRAY_BUFFER,0,u),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.frontFace(o>0?n.CW:n.CCW)}beginFaces(t,n,o,[u,l,d,p,a,r]=[1,0,0,0,1,0]){let i=this.gl;i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.useProgram(this.faceProg),i.uniform2f(i.getUniformLocation(this.faceProg,"size"),t,n),i.uniform1i(i.getUniformLocation(this.faceProg,"hasPrevious"),0),i.uniform4f(i.getUniformLocation(this.faceProg,"fades"),1,1,1,1),i.uniformMatrix3fv(i.getUniformLocation(this.faceProg,"ride"),!1,[u,p,0,l,a,0,d,r,1]),i.activeTexture(i.TEXTURE1),this.setSkin(o),i.uniform1i(i.getUniformLocation(this.faceProg,"skin"),1),i.uniform1i(i.getUniformLocation(this.faceProg,"face"),0),i.uniform1i(i.getUniformLocation(this.faceProg,"previousFace"),2)}drawFace(t,n=t){let o=this.gl;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,t.tex),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,n.tex),o.bindVertexArray(t.vao),o.bindBuffer(o.ARRAY_BUFFER,n.texBuf),o.vertexAttribPointer(this.previousTexLocation,2,o.FLOAT,!1,0,0),o.drawElements(o.TRIANGLES,this.count,o.UNSIGNED_SHORT,0)}drawStill(t,n,o,u,l){let d=this.gl;if(this.drawFrame(t,n,o),!!u.length){this.beginFaces(n,o,l);for(let p of u)this.current=-1,this.setFace(p.image,p.uv),this.hasPrevious=!1,this.place(p.points),d.uniform1f(d.getUniformLocation(this.faceProg,"strength"),1),this.drawFace(this.slots[this.current]);d.bindVertexArray(null)}}draw(t,n,o,u,l,d=null,p){let a=this.gl;if(this.drawFrame(t,n,o),!u||this.current<0||l<=.001)return!1;this.beginFaces(n,o,d,p),this.place(u);let r=this.slots[this.current],i=Lx(performance.now()-r.since,this.regionalUpdates),s=this.hasPrevious&&i.some(c=>c<1);return a.uniform1f(a.getUniformLocation(this.faceProg,"strength"),l),a.uniform4f(a.getUniformLocation(this.faceProg,"fades"),...i),a.uniform1i(a.getUniformLocation(this.faceProg,"hasPrevious"),s?1:0),this.drawFace(r,s?this.slots[(this.current+1)%2]:r),a.bindVertexArray(null),!0}};function qx(e){let t=[];return e.webgpu.available&&t.push("webgpu"),e.webnn&&t.push("webnn"),t.push("wasm"),t}function zo(e,t){let n={graphOptimizationLevel:e==="wasm"?"all":"basic",enableCpuMemArena:!1};return e==="webgpu"?{...n,executionProviders:[{name:"webgpu",preferredLayout:"NHWC"}]}:e==="webnn"?{...n,executionProviders:[{name:"webnn",deviceType:"gpu",powerPreference:"high-performance"}]}:{...n,executionProviders:["wasm"],intraOpNumThreads:t.wasmThreads?Math.max(1,Math.min(8,t.cores-1)):1}}var Ro=class{y=null;filter(t,n){return this.y=this.y===null?t:n*t+(1-n)*this.y,this.y}last(){return this.y}reset(){this.y=null}},Gx=(e,t)=>1/(1+1/(2*Math.PI*e*t)),Bo=class{x=new Ro;dx=new Ro;t=null;minCutoff;beta;dCutoff;constructor(t=1.2,n=.02,o=1){this.minCutoff=t,this.beta=n,this.dCutoff=o}filter(t,n){let o=this.t===null?.03333333333333333:Math.max(.001,(n-this.t)/1e3);this.t=n;let u=this.x.last(),l=u===null?0:(t-u)/o,d=this.dx.filter(l,Gx(this.dCutoff,o));return this.x.filter(t,Gx(this.minCutoff+this.beta*Math.abs(d),o))}reset(){this.x.reset(),this.dx.reset(),this.t=null}},Wl=class{filters=[];minCutoff;beta;constructor(t=1.2,n=.02){this.minCutoff=t,this.beta=n}filter(t,n){for(;this.filters.length<t.length;)this.filters.push(new Bo(this.minCutoff,this.beta));return t.map((o,u)=>this.filters[u].filter(o,n))}reset(){this.filters=[]}},Mo=class{pose=[0,1,2,3].map(()=>new Bo(1.5,.2,5));shape;ref=null;radius=1;constructor(t=3,n=.02){this.shape=new Wl(t,n)}filter(t,n){let o=t.length/2,u=0,l=0;for(let D=0;D<t.length;D+=2)u+=t[D],l+=t[D+1];u/=o,l/=o;let d=Array.from(t,(D,se)=>D-(se%2?l:u));this.ref||(this.ref=d,this.radius=Math.sqrt(d.reduce((D,se)=>D+se*se,0)/o)||1);let p=this.ref,a=0,r=0,i=0;for(let D=0;D<d.length;D+=2)a+=p[D]*d[D]+p[D+1]*d[D+1],r+=p[D]*d[D+1]-p[D+1]*d[D],i+=p[D]**2+p[D+1]**2;let s=Math.hypot(a,r)/i||1,c=Math.atan2(r,a),h=Math.cos(-c)/s,m=Math.sin(-c)/s,b=[];for(let D=0;D<d.length;D+=2)b.push(h*d[D]-m*d[D+1],m*d[D]+h*d[D+1]);let x=this.radius,[$,_,S,O]=this.pose,E=$.filter(u,n),P=_.filter(l,n),k=Math.exp(S.filter(Math.log(s)*x,n)/x),I=O.filter(c*x,n)/x,j=this.shape.filter(b,n),G=Math.cos(I)*k,ee=Math.sin(I)*k,V=[];for(let D=0;D<j.length;D+=2)V.push(E+G*j[D]-ee*j[D+1],P+ee*j[D]+G*j[D+1]);return V}reset(){this.pose.forEach(t=>t.reset()),this.shape.reset(),this.ref=null}};var Wx=200,Hl=1e3;var Hx=(e,t)=>t-e<=Hl;function Kx(e,t,n){let o=e.get(t),u=e.get(n);return o&&u?$i(o,u):[1,0,0,0,1,0]}function Fo(e,t){let n=0,o=0,u;do u=e[t++],n+=(u&127)*2**o,o+=7;while(u&128);return[n,t]}function*Kl(e,t,n){let o=t;for(;o<n;){let u;[u,o]=Fo(e,o);let l=Math.floor(u/8),d=u&7;if(d===0){let[p,a]=Fo(e,o);yield{field:l,wire:d,start:o,end:a,value:p},o=a}else if(d===2){let[p,a]=Fo(e,o);yield{field:l,wire:d,start:a,end:a+p,value:p},o=a+p}else if(d===5)yield{field:l,wire:d,start:o,end:o+4,value:0},o+=4;else if(d===1)yield{field:l,wire:d,start:o,end:o+8,value:0},o+=8;else throw new Error(`Unsupported protobuf wire type ${d}`)}}function Xx(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n;for(let u of Kl(t,0,t.length))u.field===7&&u.wire===2&&(n=u);if(!n)throw new Error("Not an ONNX model (no graph).");let o=null;for(let u of Kl(t,n.start,n.end)){if(u.field!==5||u.wire!==2)continue;let l=[],d=0,p,a;for(let i of Kl(t,u.start,u.end))if(i.field===1&&i.wire===0)l.push(i.value);else if(i.field===1&&i.wire===2)for(let s=i.start;s<i.end;){let[c,h]=Fo(t,s);l.push(c),s=h}else i.field===2?d=i.value:i.field===9?p=i:i.field===4&&i.wire===2&&(a=i);if(l.length!==2||l[0]!==512||l[1]!==512)continue;let r=p??a;if(r){if(d===1)o=new Float32Array(new Uint8Array(t.subarray(r.start,r.end)).buffer);else if(d===10){let i=new Uint16Array(new Uint8Array(t.subarray(r.start,r.end)).buffer);o=Float32Array.from(i,bA)}}}if(!o||o.length!==512*512)throw new Error("No 512\xD7512 identity projection found in the swap model.");return o}function bA(e){let t=e&32768?-1:1,n=e>>10&31,o=e&1023;return n===0?t*2**-14*(o/1024):n===31?o?NaN:t*(1/0):t*2**(n-15)*(1+o/1024)}function Zx(e,t){let n=Ii(e),o=new Float32Array(512);for(let u=0;u<512;u++){let l=0;for(let d=0;d<512;d++)l+=n[d]*t[d*512+u];o[u]=l}return Ii(o)}function Ii(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return t=Math.sqrt(t)||1,e.map(n=>n/t)}function Xl(e,t,n){let o=new Float32Array(e.length);for(let u=0;u<e.length;u++)o[u]=e[u]*(1-n)+t[u]*n;return Ii(o)}function jo(e,t){if(e.length===1||t<=e[0].yaw)return e[0].latent;for(let n=1;n<e.length;n++){let o=e[n-1],u=e[n];if(t<=u.yaw)return Xl(o.latent,u.latent,(t-o.yaw)/(u.yaw-o.yaw||1))}return e[e.length-1].latent}var Lo={yaw:6,pitch:.045,mouthOpen:.045,mouthWidth:.065,leftEye:.04,rightEye:.04},Uo=Object.keys(Lo),Si=e=>!!e&&Uo.every(t=>Number.isFinite(e[t]));function Jx(e,t,n,o){if(e.length<468*3||t<=0||n<=0||!Number.isFinite(o))return null;let u=_=>[e[_*3]*t,e[_*3+1]*n],l=(_,S)=>{let O=u(_),E=u(S);return Math.hypot(O[0]-E[0],O[1]-E[1])},d=u(33),p=u(263),a=u(1),r=u(152),i=l(33,263),s=l(10,152),c=l(61,291);if(i<4||s<4||c<2||l(33,133)<1||l(263,362)<1)return null;let h=-(p[1]-d[1])/i,m=(p[0]-d[0])/i,b=(d[0]+p[0])/2,x=(d[1]+p[1])/2;(r[0]-b)*h+(r[1]-x)*m<0&&(h*=-1,m*=-1);let $={yaw:o,pitch:((a[0]-b)*h+(a[1]-x)*m)/s,mouthOpen:l(13,14)/c,mouthWidth:c/i,leftEye:(l(159,145)+l(158,153))/(2*l(33,133)),rightEye:(l(386,374)+l(385,380))/(2*l(263,362))};return Si($)?$:null}function Yx(e,t){return!Si(e)||!Si(t)||e.mouthOpen>=.1!=t.mouthOpen>=.1||e.leftEye<.11!=t.leftEye<.11||e.rightEye<.11!=t.rightEye<.11?!1:Uo.every(n=>Math.abs(e[n]-t[n])<=Lo[n])}var Vo=class{maxEntries;maxBytes;maxAgeMs;refreshAfterMs;entries=[];identityEpoch=0;nextId=0;hits=0;misses=0;evictions=0;generated=0;bytes=0;constructor({maxEntries:t=24,maxBytes:n=8*1024*1024,maxAgeMs:o=800,refreshAfterMs:u=250}={}){this.maxEntries=Math.max(1,t),this.maxBytes=Math.max(1,n),this.maxAgeMs=Math.max(1,o),this.refreshAfterMs=Math.min(this.maxAgeMs,Math.max(0,u))}clear(t=this.identityEpoch){this.entries=[],this.bytes=0,this.identityEpoch=t}put(t,n){if(t.provenance!=="neural")throw new Error("The atlas only accepts generated neural face patches.");let{image:o,uv:u,signature:l,capturedAtMs:d}=t;if(t.identityEpoch!==this.identityEpoch||!Si(l)||!Number.isFinite(n)||!Number.isFinite(d)||n<d||n-d>this.maxAgeMs)return null;if(o.width<1||o.height<1||o.data.length!==o.width*o.height*4)throw new Error("Invalid neural patch dimensions.");if(!u.length||u.length%2||!u.every(Number.isFinite))throw new Error("Invalid neural patch UVs.");let p=o.data.byteLength+u.byteLength;if(p>this.maxBytes)return null;this.prune(n);let a=this.entries.findIndex(i=>Yx(i.signature,l)&&Uo.every(s=>Math.abs(i.signature[s]-l[s])<=Lo[s]*.25));for(a>=0&&this.removeAt(a);this.entries.length>=this.maxEntries||this.bytes+p>this.maxBytes;)this.evictOldest();let r={id:++this.nextId,identityEpoch:t.identityEpoch,signature:{...l},pixels:o.data.slice(),width:o.width,height:o.height,uv:u.slice(),capturedAtMs:d,lastUsedAtMs:n,bytes:p};return this.entries.push(r),this.bytes+=p,this.generated++,r}lookup(t,n,o,u=!0){this.prune(o);let l=null,d=1/0;if(t===this.identityEpoch&&Si(n))for(let p of this.entries){if(!Yx(p.signature,n))continue;let a=Uo.reduce((r,i)=>r+((p.signature[i]-n[i])/Lo[i])**2,0)+(o-p.capturedAtMs)/this.maxAgeMs*.1;a<d&&(d=a,l=p)}return l?(l.lastUsedAtMs=o,u&&this.hits++):u&&this.misses++,l}fresh(t,n){return n-t.capturedAtMs<=this.refreshAfterMs}snapshot(){return{atlasHits:this.hits,atlasMisses:this.misses,atlasEntries:this.entries.length,atlasBytes:this.bytes,atlasEvictions:this.evictions,atlasGenerated:this.generated,atlasMaxAgeMs:this.maxAgeMs,atlasRefreshAfterMs:this.refreshAfterMs}}prune(t){for(let n=this.entries.length-1;n>=0;n--)(t<this.entries[n].capturedAtMs||t-this.entries[n].capturedAtMs>this.maxAgeMs)&&(this.removeAt(n),this.evictions++)}evictOldest(){let t=0;for(let n=1;n<this.entries.length;n++)this.entries[n].lastUsedAtMs<this.entries[t].lastUsedAtMs&&(t=n);this.removeAt(t),this.evictions++}removeAt(t){this.bytes-=this.entries[t].bytes,this.entries.splice(t,1)}};var Ne=128,td=0,rd=255,yA=.3,cd=null,An=null,ln=null,Ai="wasm",dn,nd=null,Pn=null,Ei=null,Ho=0,sn=null,o$=0,a$=0,Yo=0,Ko=0,id=0,od=0,ad=new Mo,qo=!1,sd=new Map,Lt,Zl=null,yr,Xo=null,Yl=0,Go=0,Oi=new Map,Jo=new OffscreenCanvas(Ne,Ne),s$=Jo.getContext("2d"),Zo=new OffscreenCanvas(Ne,Ne),Wo=Zo.getContext("2d",{willReadFrequently:!0}),un=384,hd=()=>{let e=new OffscreenCanvas(un,un);return{canvas:e,ctx:e.getContext("2d",{willReadFrequently:!0}),ox:0,oy:0,k:1}},u$=hd(),Qx=hd(),e$=hd(),l$=new OffscreenCanvas(Ne,Ne),Dt=l$.getContext("2d",{willReadFrequently:!0}),kn=[],d$=0,_r=0,wr=new Vo,Dn=!1,ud=!1,t$=0,ld=0,Cn=null,Nn=null,Jl=0,Ql=0,r$=Promise.resolve(),fd=e=>{let t=r$.then(e);return r$=t.catch(()=>{}),t},ht=(e,t=[])=>self.postMessage(e,t),p$=e=>e<=0?0:e>=1?1:e*e*(3-2*e),c$=(e,t)=>t<=0?1:(performance.now()-e)/t;function dd(e){if(!Ei)return null;let t=jo(Ei,e);if(!Pn)return t;let n=p$(c$(o$,a$));return n>=1?(Pn=null,t):Xl(jo(Pn,e),t,n)}var n$=e=>e.map(t=>({latent:nd?Zx(t.embedding,nd):Ii(t.embedding),yaw:t.yaw})).sort((t,n)=>t.yaw-n.yaw),_A=.3,pd=()=>Yo+(Ko-Yo)*p$(c$(id,od));async function wA(e,t){let n=await Tn.create(new Uint8Array(e),zo(t,dn));return{run:async(o,u)=>(await n.run({target:new it("float32",o,[1,3,Ne,Ne]),source:new it("float32",u,[1,512])})).output.data,release:()=>n.release()}}async function ed(e,t){let n=null,o=new Float32Array(3*Ne*Ne).fill(.5),u=new Float32Array(512).fill(.04),l=t.filter(d=>d!=="wasm").length>1;for(let d of t){if(d==="wasm"&&n)break;try{let p=performance.now(),a=await wA(e,d);await a.run(o,u),ht({type:"log",message:`${d}: ready in ${Math.round(performance.now()-p)} ms`});let r=1/0;if(l&&d!=="wasm"){for(let i=0;i<5;i++){let s=performance.now();await a.run(o,u),r=Math.min(r,performance.now()-s)}ht({type:"log",message:`${d}: ${r.toFixed(1)} ms per swap`})}!n||r<n.ms?(await n?.s.release(),n={s:a,b:d,ms:r}):await a.release()}catch(p){ht({type:"log",message:`${d} unavailable: ${p instanceof Error?p.message:p}`})}}if(!n)throw new Error("No way to run the face model on this device.");return n}function h$(e,t,n){return Zo.width!==n&&(Zo.width=n,Zo.height=n),Wo.setTransform(...Mx(t)),Wo.drawImage(e,0,0),Wo.setTransform(1,0,0,1,0,0),Wo.getImageData(0,0,n,n)}function md(e,t,n){let o=1/0,u=1/0,l=-1/0,d=-1/0;for(let c of jx){let h=n[c*2],m=n[c*2+1];o=Math.min(o,h),u=Math.min(u,m),l=Math.max(l,h),d=Math.max(d,m)}let p=1.6*Math.max(l-o,d-u),a=(o+l-p)/2,r=(u+d-p)/2,i=un/p;e.ctx.clearRect(0,0,un,un),e.ctx.drawImage(t,a,r,p,p,0,0,un,un),e.ox=a,e.oy=r,e.k=i;let s=new Float32Array(n.length);for(let c=0;c<n.length;c+=2)s[c]=(n[c]-a)*i,s[c+1]=(n[c+1]-r)*i;return s}function vA(e,t,n){return new it("float32",f$(e,t,n),[1,3,e.height,e.width])}function f$(e,t,n){let o=e.width*e.height,u=e.data,l=new Float32Array(3*o);for(let d=0;d<o;d++)l[d]=(u[d*4]-t)/n,l[o+d]=(u[d*4+1]-t)/n,l[2*o+d]=(u[d*4+2]-t)/n;return l}function xA(e){let t=e.map(u=>u*Ne),{away:n}=Do(yr,t);Dt.clearRect(0,0,Ne,Ne),Dt.filter="blur(3px)",Dt.fillStyle="#fff",Dt.beginPath();let o=yr.triangles;for(let u=0;u<n.length;u++){let[l,d,p]=[o[u*3],o[u*3+1],o[u*3+2]];u>=yr.skin||n[u]||yr.weights[l]<1||yr.weights[d]<1||yr.weights[p]<1||(Dt.moveTo(t[l*2],t[l*2+1]),Dt.lineTo(t[d*2],t[d*2+1]),Dt.lineTo(t[p*2],t[p*2+1]),Dt.closePath())}return Dt.fill("nonzero"),Dt.filter="none",Dt.getImageData(0,0,Ne,Ne).data}async function $A(e,t,n,o){let u=performance.now(),l=await fd(()=>cd.run(f$(e,td,rd),n));d$++;for(let x=0;x<l.length;x++)l[x]=(l[x]*rd+td)/255;let d=Ne*Ne,p=e.data,a=[0,0,0],r=[0,0,0],i=0;for(let x=0;x<d;x++)if(!(t[x*4+3]/255<.5)){i++;for(let _=0;_<3;_++)a[_]+=p[x*4+_],r[_]+=l[_*d+x]*255}let s=i?[0,1,2].map(x=>(a[x]-r[x])/i*yA):[0,0,0],c=sd.get(o),h=c?c.map((x,$)=>x+(s[$]-x)*.4):s;sd.set(o,h);let m=new ImageData(Ne,Ne),b=m.data;for(let x=0;x<d;x++)b[x*4]=l[x]*255+h[0],b[x*4+1]=l[d+x]*255+h[1],b[x*4+2]=l[2*d+x]*255+h[2],b[x*4+3]=255;return kn.push(performance.now()-u),kn.length>30&&kn.shift(),m}async function m$(e,t,n,o,u=null){let l=$i(No(t,1,1,2),Vl(Ne)),d=h$(e.canvas,l,Ne),p=t.length/2,a=new Float32Array(p*2);for(let i=0;i<p;i++){let[s,c]=Co(l,[t[i*2],t[i*2+1]]);a[i*2]=s/Ne,a[i*2+1]=c/Ne}let r=xA(a);if(u){let{mask:i,w:s,h:c,ride:h=[1,0,0,0,1,0]}=u,m=Bx(l),b=i.width/s,x=i.height/c;for(let $=0;$<Ne;$++)for(let _=0;_<Ne;_++){let[S,O]=Co(m,[_+.5,$+.5]),[E,P]=Co(h,[S/e.k+e.ox,O/e.k+e.oy]),k=Math.floor(E*b),I=Math.floor(P*x);k>=0&&I>=0&&k<i.width&&I<i.height&&i.data[I*i.width+k]<128&&(r[($*Ne+_)*4+3]=0)}}return{image:await $A(d,r,n,o),uv:a}}async function i$(e,t){if(!An){if(!ln)throw new Error("The identity model isn\u2019t loaded.");An=await Tn.create(new Uint8Array(ln),zo(Ai==="webnn"?"webgpu":Ai,dn)).catch(()=>Tn.create(new Uint8Array(ln),zo("wasm",dn))),ln=null}let n=new Float32Array(t.length/3*2);for(let p=0;p<n.length/2;p++)n[p*2]=t[p*3]*e.width,n[p*2+1]=t[p*3+1]*e.height;let o=md(Qx,e,n),u=h$(Qx.canvas,$i(No(o,1,1,2),Vl(112)),112),l=An,d=await fd(()=>l.run({[l.inputNames[0]]:vA(u,127.5,127.5)}));return new Float32Array(d[l.outputNames[0]].data)}function g$(e){e.id!==Nn&&(s$.putImageData(new ImageData(e.pixels,e.width,e.height),0,0),Lt.setFace(Jo,e.uv),Nn=e.id)}async function TA(e,t,n,o,u,l,d,p){let a=_r,r=ld,{image:i,uv:s}=await m$(u$,e,t,"live",u&&{mask:u,w:n,h:o,ride:l});if(!(a!==_r||r!==ld)){if(Dn){wr.put({provenance:"neural",identityEpoch:a,signature:d,image:i,uv:s,capturedAtMs:p},performance.now());let c=wr.lookup(_r,Cn,performance.now(),!1);c&&g$(c);return}s$.putImageData(i,0,0),Lt.setFace(Jo,s)}}function IA(e,t,n,o){let u="displayWidth"in e?e.displayWidth:e.width,l="displayHeight"in e?e.displayHeight:e.height,d=pd();Cn=t?Jx(t,u,l,n):null;let p=Xo&&Hx(Xo.ts,o)?Xo:null,a=null,r=o;if(!t&&sn&&o-sn.ts<Wx)a=sn.points,r=sn.ts;else if(t){let c=t.length/3,h=new Array(c*2);for(let m=0;m<c;m++)h[m*2]=t[m*3]*u,h[m*2+1]=t[m*3+1]*l;a=Float32Array.from(ad.filter(h,o)),sn={points:a,ts:o},Oi.set(o,No(a,1,1,2));for(let m of Oi.keys()){if(o-m<=Hl)break;Oi.delete(m)}}else ad.reset(),sn=null,Oi.clear(),Lt.clearFace(),Nn=null;let i=Kx(Oi,r,p?.ts??r);if(t&&a){Ho+=(n-Ho)*_A;let c=dd(Ho),h=performance.now(),m=Dn&&d>.001&&c?wr.lookup(_r,Cn,h):null;Dn&&d>.001&&c&&(m?g$(m):(Lt.clearFace(),Nn=null));let b=!!m&&wr.fresh(m,h);if(b&&!qo&&t$++,d>.001&&!qo&&c&&cd&&!b){qo=!0;let x=md(u$,e,a);TA(x,c,u,l,p,i,Cn,h).catch($=>ht({type:"log",message:`swap failed: ${$}`})).finally(()=>{qo=!1})}}Lt.draw(e,u,l,a,d,p,i)&&p&&(Yl+=o-p.ts,Go++),Jl++;let s=performance.now();return s-Ql>1e3&&(ht({type:"stats",neuralRuns:d$,fps:Jl*1e3/(s-Ql||1),inferMs:kn.length?kn.reduce((c,h)=>c+h,0)/kn.length:0,backend:Ai,maskAgeMs:Go?Math.round(Yl/Go):null,experiments:{atlasEnabled:Dn,regionalUpdates:ud,...wr.snapshot(),atlasRefreshSkips:t$}}),Jl=0,Ql=s,Yl=0,Go=0),Lt.canvas}self.onmessage=async e=>{let t=e.data;try{if(t.type==="init"){dn=t.caps,t.wasmPaths&&(pe.wasm.wasmPaths=t.wasmPaths),pe.wasm.numThreads=dn.wasmThreads?Math.max(1,Math.min(8,dn.cores-1)):1;let n=t.model==="hyperswap";[Ne,td,rd]=n?[256,127.5,127.5]:[128,0,255];for(let a of[Jo,l$])a.width=Ne,a.height=Ne;nd=n?null:Xx(t.swapper);let o=qx(dn).filter(a=>!(n&&a==="webnn")),u=t.swapper,{backend:l,fallback:d}=t,p=l==="auto"?await ed(u,o):await ed(u,[l]).catch(a=>{if(!d)throw a;return ed(u,o.filter(r=>r!==l))});cd=p.s,Ai=p.b,ln=t.arcface??null,yr=t.mesh,Lt=new Ti(t.mesh),wr.clear(_r),t.masks&&(t.masks.onmessage=a=>{Xo=a.data}),ht({type:"ready",backend:Ai})}else if(t.type==="experiments"){let n=Dn!==t.atlas;Dn=t.atlas,ud=t.regions,Lt.setRegionalUpdates(ud),(n||t.clearAtlas)&&(ld++,wr.clear(_r),Nn=null,Cn=null,Lt.clearFace())}else if(t.type==="release-arcface")await fd(async()=>{An&&(await An.release(),An=null),ln=null}),ht({type:"released",id:t.id});else if(t.type==="arcface")ln=t.bytes;else if(t.type==="identity"){_r++,wr.clear(_r),Nn=null,Cn=null,Lt?.clearFace(),sn=null,ad.reset(),sd.clear();let n=t.views?null:t.embedding??(t.image&&t.landmarks?await i$(t.image,t.landmarks):null);t.image?.close();let o=t.views??(n?[{embedding:n,yaw:0}]:null);if(!o?.length)throw new Error("No face found in that picture.");Pn=Ei?Pn?[{latent:dd(Ho),yaw:0}]:Ei:null,Ei=n$(o),o$=performance.now(),a$=Pn?t.morphMs:0,Ko===0&&(Yo=pd(),Ko=1,id=performance.now(),od=t.morphMs||300);let u=o.reduce((l,d)=>Math.abs(d.yaw)<Math.abs(l.yaw)?d:l).embedding.slice();ht({type:"identity",id:t.id,embedding:u},[u.buffer])}else if(t.type==="embed"){let n=[];for(let o of t.faces)n.push(await i$(t.image,o));t.image.close(),ht({type:"embeddings",id:t.id,embeddings:n},n.map(o=>o.buffer))}else if(t.type==="still"){let n=t.frame.width,o=t.frame.height,u=[];for(let d of t.faces){let p=d.identity?jo(n$(d.identity),d.yaw):dd(d.yaw);if(!p)continue;let a=md(e$,t.frame,d.points),{image:r,uv:i}=await m$(e$,a,p,d.key,t.mask&&{mask:t.mask,w:n,h:o});u.push({image:r,uv:i,points:d.points})}Zl??=new Ti(yr),Zl.drawStill(t.frame,n,o,u,t.mask),t.frame.close();let l=Zl.canvas.transferToImageBitmap();ht({type:"frame",id:t.id,frame:l},[l])}else if(t.type==="strength")Yo=pd(),Ko=t.value,id=performance.now(),od=t.ms;else if(t.type==="frame"){let n=IA(t.frame,t.landmarks,t.yaw,t.ts);if(typeof VideoFrame<"u"&&t.frame instanceof VideoFrame){let u=new VideoFrame(n,{timestamp:t.frame.timestamp});t.frame.close(),ht({type:"frame",id:t.id,frame:u},[u])}else{t.frame.close();let u=n.transferToImageBitmap();ht({type:"frame",id:t.id,frame:u},[u])}}}catch(n){t.type==="frame"&&t.frame.close?.(),ht({type:"error",id:"id"in t?t.id:void 0,message:n instanceof Error?n.message:String(n)})}};
/*! Bundled license information:

onnxruntime-web/dist/ort.all.bundle.min.mjs:
  (*!
   * ONNX Runtime Web v1.30.0
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)

onnxruntime-web/dist/ort.all.bundle.min.mjs:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (*! Bundled license information:
  
  long/index.js:
  long/umd/index.js:
    (**
     * @license
     * Copyright 2009 The Closure Library Authors
     * Copyright 2020 Daniel Wirtz / The long.js Authors.
     *
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     *     http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     *
     * SPDX-License-Identifier: Apache-2.0
     *)
  *)
*/
