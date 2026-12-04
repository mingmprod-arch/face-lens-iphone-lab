var Pr=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var hI=Object.create,Fo=Object.defineProperty,fI=Object.getOwnPropertyDescriptor,mI=Object.getOwnPropertyNames,gI=Object.getPrototypeOf,bI=Object.prototype.hasOwnProperty,_u=(e=>typeof Pr<"u"?Pr:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof Pr<"u"?Pr:t)[n]}):e)(function(e){if(typeof Pr<"u")return Pr.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),C=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(o){throw n=[o],o}},ne=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},un=(e,t)=>{for(var n in t)Fo(e,n,{get:t[n],enumerable:!0})},Ly=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let u of mI(t))!bI.call(e,u)&&u!==n&&Fo(e,u,{get:()=>t[u],enumerable:!(o=fI(t,u))||o.enumerable});return e},ce=(e,t,n)=>(n=e!=null?hI(gI(e)):{},Ly(t||!e||!e.__esModule?Fo(n,"default",{value:e,enumerable:!0}):n,e)),On=e=>Ly(Fo({},"__esModule",{value:!0}),e),Xn,ur,en,Rp,jy,Uy=C(()=>{"use strict";Xn=new Map,ur=[],en=(e,t,n)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let o=Xn.get(e);if(o===void 0)Xn.set(e,{backend:t,priority:n});else{if(o.priority>n)return;if(o.priority===n&&o.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let u=ur.indexOf(e);u!==-1&&ur.splice(u,1);for(let l=0;l<ur.length;l++)if(Xn.get(ur[l]).priority<=n){ur.splice(l,0,e);return}ur.push(e)}return}throw new TypeError("not a valid backend")},Rp=async e=>{let t=Xn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{return n||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(o){return n||(t.error=`${o}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},jy=async e=>{let t=e.executionProviders||[],n=t.map(a=>typeof a=="string"?a:a.name),o=n.length===0?ur:n,u,l=[],d=new Set;for(let a of o){let r=await Rp(a);typeof r=="string"?l.push({name:a,err:r}):(u||(u=r),u===r&&d.add(a))}if(!u)throw new Error(`no available backend found. ERR: ${l.map(a=>`[${a.name}] ${a.err}`).join(", ")}`);for(let{name:a,err:r}of l)n.includes(a)&&console.warn(`removing requested execution provider "${a}" from session options because it is not available: ${r}`);let c=t.filter(a=>d.has(typeof a=="string"?a:a.name));return[u,new Proxy(e,{get:(a,r)=>r==="executionProviders"?c:Reflect.get(a,r)})]}}),yI=C(()=>{"use strict";Uy()}),Vy,_I=C(()=>{"use strict";Vy="1.30.0"}),Ua,Ye,qy=C(()=>{"use strict";_I(),Ua="warning",Ye={wasm:{},webgl:{},webgpu:{},versions:{common:Vy},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Ua=e}},get logLevel(){return Ua}},Object.defineProperty(Ye,"logLevel",{enumerable:!0})}),le,wI=C(()=>{"use strict";qy(),le=Ye}),Gy,Wy,vI=C(()=>{"use strict";Gy=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let o=n.getContext("2d");if(o!=null){let u,l;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],l=e.dims[3]):(u=e.dims[3],l=e.dims[2]);let d=t?.format!==void 0?t.format:"RGB",c=t?.norm,a,r;c===void 0||c.mean===void 0?a=[255,255,255,255]:typeof c.mean=="number"?a=[c.mean,c.mean,c.mean,c.mean]:(a=[c.mean[0],c.mean[1],c.mean[2],0],c.mean[3]!==void 0&&(a[3]=c.mean[3])),c===void 0||c.bias===void 0?r=[0,0,0,0]:typeof c.bias=="number"?r=[c.bias,c.bias,c.bias,c.bias]:(r=[c.bias[0],c.bias[1],c.bias[2],0],c.bias[3]!==void 0&&(r[3]=c.bias[3]));let i=l*u,s=0,p=i,h=i*2,m=-1;d==="RGBA"?(s=0,p=i,h=i*2,m=i*3):d==="RGB"?(s=0,p=i,h=i*2):d==="RBG"&&(s=0,h=i,p=i*2);for(let b=0;b<l;b++)for(let x=0;x<u;x++){let w=(e.data[s++]-r[0])*a[0],y=(e.data[p++]-r[1])*a[1],T=(e.data[h++]-r[2])*a[2],I=m===-1?255:(e.data[m++]-r[3])*a[3];o.fillStyle="rgba("+w+","+y+","+T+","+I+")",o.fillRect(x,b,1,1)}if("toDataURL"in n)return n.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},Wy=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),o;if(n!=null){let u,l,d;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],l=e.dims[1],d=e.dims[3]):(u=e.dims[3],l=e.dims[2],d=e.dims[1]);let c=t!==void 0&&t.format!==void 0?t.format:"RGB",a=t?.norm,r,i;a===void 0||a.mean===void 0?r=[255,255,255,255]:typeof a.mean=="number"?r=[a.mean,a.mean,a.mean,a.mean]:(r=[a.mean[0],a.mean[1],a.mean[2],255],a.mean[3]!==void 0&&(r[3]=a.mean[3])),a===void 0||a.bias===void 0?i=[0,0,0,0]:typeof a.bias=="number"?i=[a.bias,a.bias,a.bias,a.bias]:(i=[a.bias[0],a.bias[1],a.bias[2],0],a.bias[3]!==void 0&&(i[3]=a.bias[3]));let s=l*u;if(t!==void 0&&(t.format!==void 0&&d===4&&t.format!=="RGBA"||d===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let p=4,h=0,m=1,b=2,x=3,w=0,y=s,T=s*2,I=-1;c==="RGBA"?(w=0,y=s,T=s*2,I=s*3):c==="RGB"?(w=0,y=s,T=s*2):c==="RBG"&&(w=0,T=s,y=s*2),o=n.createImageData(u,l);for(let O=0;O<l*u;h+=p,m+=p,b+=p,x+=p,O++)o.data[h]=(e.data[w++]-i[0])*r[0],o.data[m]=(e.data[y++]-i[1])*r[1],o.data[b]=(e.data[T++]-i[2])*r[2],o.data[x]=I===-1?255:(e.data[I++]-i[3])*r[3]}else throw new Error("Can not access image data");return o}}),no,Hy,Ky,Xy,Zy,Yy,xI=C(()=>{"use strict";Il(),no=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:n,width:o}=t,u=t.norm??{mean:255,bias:0},l,d;typeof u.mean=="number"?l=[u.mean,u.mean,u.mean,u.mean]:l=[u.mean[0],u.mean[1],u.mean[2],u.mean[3]??255],typeof u.bias=="number"?d=[u.bias,u.bias,u.bias,u.bias]:d=[u.bias[0],u.bias[1],u.bias[2],u.bias[3]??0];let c=t.format!==void 0?t.format:"RGBA",a=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",r=n*o,i=a==="RGBA"?new Float32Array(r*4):new Float32Array(r*3),s=4,p=0,h=1,m=2,b=3,x=0,w=r,y=r*2,T=-1;c==="RGB"&&(s=3,p=0,h=1,m=2,b=-1),a==="RGBA"?T=r*3:a==="RBG"?(x=0,y=r,w=r*2):a==="BGR"&&(y=0,w=r,x=r*2);for(let I=0;I<r;I++,p+=s,m+=s,h+=s,b+=s)i[x++]=(e[p]+d[0])/l[0],i[w++]=(e[h]+d[1])/l[1],i[y++]=(e[m]+d[2])/l[2],T!==-1&&b!==-1&&(i[T++]=(e[b]+d[3])/l[3]);return a==="RGBA"?new ct("float32",i,[1,4,n,o]):new ct("float32",i,[1,3,n,o])},Hy=async(e,t)=>{let n=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,o=typeof ImageData<"u"&&e instanceof ImageData,u=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,l=typeof e=="string",d,c=t??{},a=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},r=i=>typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||i instanceof OffscreenCanvas?i.getContext("2d"):null;if(n){let i=a();i.width=e.width,i.height=e.height;let s=r(i);if(s!=null){let p=e.height,h=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(p=t.resizedHeight,h=t.resizedWidth),t!==void 0){if(c=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");c.tensorFormat="RGBA",c.height=p,c.width=h}else c.tensorFormat="RGBA",c.height=p,c.width=h;s.drawImage(e,0,0),d=s.getImageData(0,0,h,p).data}else throw new Error("Can not access image data")}else if(o){let i,s;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(i=t.resizedHeight,s=t.resizedWidth):(i=e.height,s=e.width),t!==void 0&&(c=t),c.format="RGBA",c.height=i,c.width=s,t!==void 0){let p=a();p.width=s,p.height=i;let h=r(p);if(h!=null)h.putImageData(e,0,0),d=h.getImageData(0,0,s,i).data;else throw new Error("Can not access image data")}else d=e.data}else if(u){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let i=a();i.width=e.width,i.height=e.height;let s=r(i);if(s!=null){let p=e.height,h=e.width;return s.drawImage(e,0,0,h,p),d=s.getImageData(0,0,h,p).data,c.height=p,c.width=h,no(d,c)}else throw new Error("Can not access image data")}else{if(l)return new Promise((i,s)=>{let p=a(),h=r(p);if(!e||!h)return s();let m=new Image;m.crossOrigin="Anonymous",m.src=e,m.onload=()=>{p.width=m.width,p.height=m.height,h.drawImage(m,0,0,p.width,p.height);let b=h.getImageData(0,0,p.width,p.height);c.height=p.height,c.width=p.width,i(no(b.data,c))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(d!==void 0)return no(d,c);throw new Error("Input data provided is not supported - aborted tensor creation")},Ky=(e,t)=>{let{width:n,height:o,download:u,dispose:l}=t,d=[1,o,n,4];return new ct({location:"texture",type:"float32",texture:e,dims:d,download:u,dispose:l})},Xy=(e,t)=>{let{dataType:n,dims:o,download:u,dispose:l}=t;return new ct({location:"gpu-buffer",type:n??"float32",gpuBuffer:e,dims:o,download:u,dispose:l})},Zy=(e,t)=>{let{dataType:n,dims:o,download:u,dispose:l}=t;return new ct({location:"ml-tensor",type:n??"float32",mlTensor:e,dims:o,download:u,dispose:l})},Yy=(e,t,n)=>new ct({location:"cpu-pinned",type:e,data:t,dims:n??[t.length]})}),Xr,pi,Va,Jy,$I=C(()=>{"use strict";Xr=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),pi=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Va=!1,Jy=()=>{if(!Va){Va=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,n=globalThis.Float16Array,o=typeof n<"u"&&n.from;e&&(Xr.set("int64",BigInt64Array),pi.set(BigInt64Array,"int64")),t&&(Xr.set("uint64",BigUint64Array),pi.set(BigUint64Array,"uint64")),o?(Xr.set("float16",n),pi.set(n,"float16")):Xr.set("float16",Uint16Array)}}}),Qy,e0,TI=C(()=>{"use strict";Il(),Qy=e=>{let t=1;for(let n=0;n<e.length;n++){let o=e[n];if(typeof o!="number"||!Number.isSafeInteger(o))throw new TypeError(`dims[${n}] must be an integer, got: ${o}`);if(o<0)throw new RangeError(`dims[${n}] must be a non-negative integer, got: ${o}`);t*=o}return t},e0=(e,t)=>{switch(e.location){case"cpu":return new ct(e.type,e.data,t);case"cpu-pinned":return new ct({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new ct({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new ct({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new ct({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),ct,Il=C(()=>{"use strict";vI(),xI(),$I(),TI(),ct=class{constructor(e,t,n){Jy();let o,u;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,o=e.type,u=e.dims,e.location){case"cpu-pinned":{let d=Xr.get(o);if(!d)throw new TypeError(`unsupported type "${o}" to create tensor from pinned buffer`);if(!(e.data instanceof d))throw new TypeError(`buffer should be of type ${d.name}`);this.cpuData=e.data;break}case"texture":{if(o!=="float32")throw new TypeError(`unsupported type "${o}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(o!=="float32"&&o!=="float16"&&o!=="int32"&&o!=="int64"&&o!=="uint32"&&o!=="uint8"&&o!=="bool"&&o!=="uint4"&&o!=="int4")throw new TypeError(`unsupported type "${o}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(o!=="float32"&&o!=="float16"&&o!=="int32"&&o!=="int64"&&o!=="uint32"&&o!=="uint64"&&o!=="int8"&&o!=="uint8"&&o!=="bool"&&o!=="uint4"&&o!=="int4")throw new TypeError(`unsupported type "${o}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let d,c;if(typeof e=="string")if(o=e,c=n,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");d=t}else{let a=Xr.get(e);if(a===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&a===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${a.name} as data.`);e==="uint64"||e==="int64"?d=a.from(t,BigInt):d=a.from(t)}else if(t instanceof a)d=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")d=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&a!==Uint16Array)d=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${o} tensor's data must be type of ${a}`)}else if(c=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let a=typeof e[0];if(a==="string")o="string",d=e;else if(a==="boolean")o="bool",d=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${a}.`)}else if(e instanceof Uint8ClampedArray)o="uint8",d=Uint8Array.from(e);else{let a=pi.get(e.constructor);if(a===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);o=a,d=e}if(c===void 0)c=[d.length];else if(!Array.isArray(c))throw new TypeError("A tensor's dims must be a number array");u=c,this.cpuData=d,this.dataLocation="cpu"}let l=Qy(u);if(this.cpuData&&l!==this.cpuData.length&&!((o==="uint4"||o==="int4")&&Math.ceil(l/2)===this.cpuData.length))throw new Error(`Tensor's size(${l}) does not match data length(${this.cpuData.length}).`);this.type=o,this.dims=u,this.size=l}static async fromImage(e,t){return Hy(e,t)}static fromTexture(e,t){return Ky(e,t)}static fromGpuBuffer(e,t){return Xy(e,t)}static fromMLTensor(e,t){return Zy(e,t)}static fromPinnedBuffer(e,t,n){return Yy(e,t,n)}toDataURL(e){return Gy(this,e)}toImageData(e){return Wy(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return e0(this,e)}}}),ot,t0=C(()=>{"use strict";Il(),ot=ct}),So,qa,Vt,Dt,tn,rn,r0=C(()=>{"use strict";qy(),So=(e,t)=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||console.timeStamp(`${e}::ORT::${t}`)},qa=(e,t)=>{let n=new Error().stack?.split(/\r\n|\r|\n/g)||[],o=!1;for(let u=0;u<n.length;u++){if(o&&!n[u].includes("TRACE_FUNC")){let l=`FUNC_${e}::${n[u].trim().split(" ")[1]}`;t&&(l+=`::${t}`),So("CPU",l);return}n[u].includes("TRACE_FUNC")&&(o=!0)}},Vt=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||qa("BEGIN",e)},Dt=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||qa("END",e)},tn=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||console.time(`ORT::${e}`)},rn=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||console.timeEnd(`ORT::${e}`)}}),n0,II=C(()=>{"use strict";Uy(),t0(),r0(),n0=class i0{constructor(t){this.handler=t}async run(t,n,o){Vt(),tn("InferenceSession.run");let u={},l={};if(typeof t!="object"||t===null||t instanceof ot||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let d=!0;if(typeof n=="object"){if(n===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(n instanceof ot)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(n)){if(n.length===0)throw new TypeError("'fetches' cannot be an empty array.");d=!1;for(let r of n){if(typeof r!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(r)===-1)throw new RangeError(`'fetches' contains invalid output name: ${r}.`);u[r]=null}if(typeof o=="object"&&o!==null)l=o;else if(typeof o<"u")throw new TypeError("'options' must be an object.")}else{let r=!1,i=Object.getOwnPropertyNames(n);for(let s of this.outputNames)if(i.indexOf(s)!==-1){let p=n[s];(p===null||p instanceof ot)&&(r=!0,d=!1,u[s]=p)}if(r){if(typeof o=="object"&&o!==null)l=o;else if(typeof o<"u")throw new TypeError("'options' must be an object.")}else l=n}}else if(typeof n<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let r of this.inputNames)if(typeof t[r]>"u")throw new Error(`input '${r}' is missing in 'feeds'.`);if(d)for(let r of this.outputNames)u[r]=null;let c=await this.handler.run(t,u,l),a={};for(let r in c)if(Object.hasOwnProperty.call(c,r)){let i=c[r];i instanceof ot?a[r]=i:a[r]=new ot(i.type,i.data,i.dims)}return rn("InferenceSession.run"),Dt(),a}async release(){return this.handler.dispose()}static async create(t,n,o,u){Vt(),tn("InferenceSession.create");let l,d={};if(typeof t=="string"){if(l=t,typeof n=="object"&&n!==null)d=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(l=t,typeof n=="object"&&n!==null)d=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let i=t,s=0,p=t.byteLength;if(typeof n=="object"&&n!==null)d=n;else if(typeof n=="number"){if(s=n,!Number.isSafeInteger(s))throw new RangeError("'byteOffset' must be an integer.");if(s<0||s>=i.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${i.byteLength}).`);if(p=t.byteLength-s,typeof o=="number"){if(p=o,!Number.isSafeInteger(p))throw new RangeError("'byteLength' must be an integer.");if(p<=0||s+p>i.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${i.byteLength-s}].`);if(typeof u=="object"&&u!==null)d=u;else if(typeof u<"u")throw new TypeError("'options' must be an object.")}else if(typeof o<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof n<"u")throw new TypeError("'options' must be an object.");l=new Uint8Array(i,s,p)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[c,a]=await jy(d),r=await c.createInferenceSessionHandler(l,a);return rn("InferenceSession.create"),Dt(),new i0(r)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),kn,SI=C(()=>{"use strict";II(),kn=n0}),OI=C(()=>{"use strict"}),EI=C(()=>{"use strict"}),AI=C(()=>{"use strict"}),PI=C(()=>{"use strict"}),kI={};un(kI,{InferenceSession:()=>kn,TRACE:()=>So,TRACE_EVENT_BEGIN:()=>tn,TRACE_EVENT_END:()=>rn,TRACE_FUNC_BEGIN:()=>Vt,TRACE_FUNC_END:()=>Dt,Tensor:()=>ot,env:()=>le,registerBackend:()=>en});var tt=C(()=>{"use strict";yI(),wI(),SI(),t0(),OI(),EI(),r0(),AI(),PI()});function Zr(e,t,n,o){if(t===void 0)return DI(e);if(n===void 0)io(e,t,1);else if(typeof n=="number"&&o===void 0)io(e,t,n);else if(typeof n=="string"&&o===void 0)io(e,n,1,t);else if(typeof n=="string"&&typeof o=="number")io(e,n,o,t);else throw new TypeError("input is valid")}function DI(e){return{verbose:Zr.verbose.bind(null,e),info:Zr.info.bind(null,e),warning:Zr.warning.bind(null,e),error:Zr.error.bind(null,e),fatal:Zr.fatal.bind(null,e)}}function io(e,t,n,o){let u=In[o||""]||In[""];wu[e]<wu[u.minimalSeverity]||(u.logDateTime&&(t=`${new Date().toISOString()}|${t}`),u.logSourceLocation,o0[u.provider].log(e,t,o))}var Mp,Fp,wu,o0,Ga,In,We,Wa,Ha,a0,Zn,Ct=C(()=>{"use strict";Mp=class{log(e,t,n){}},Fp=class{log(e,t,n){console.log(`${this.color(e)} ${n?"\x1B[35m"+n+"\x1B[0m ":""}${t}`)}color(e){switch(e){case"verbose":return"\x1B[34;40mv\x1B[0m";case"info":return"\x1B[32mi\x1B[0m";case"warning":return"\x1B[30;43mw\x1B[0m";case"error":return"\x1B[31;40me\x1B[0m";case"fatal":return"\x1B[101mf\x1B[0m";default:throw new Error(`unsupported severity: ${e}`)}}},wu={verbose:1e3,info:2e3,warning:4e3,error:5e3,fatal:6e3},o0={none:new Mp,console:new Fp},Ga={provider:"console",minimalSeverity:"warning",logDateTime:!0,logSourceLocation:!1},In={"":Ga},(e=>{function t(r,i){e("verbose",r,i)}e.verbose=t;function n(r,i){e("info",r,i)}e.info=n;function o(r,i){e("warning",r,i)}e.warning=o;function u(r,i){e("error",r,i)}e.error=u;function l(r,i){e("fatal",r,i)}e.fatal=l;function d(r){In={},c("",r||{})}e.reset=d;function c(r,i){if(r==="*")d(i);else{let s=In[r]||Ga;In[r]={provider:i.provider||s.provider,minimalSeverity:i.minimalSeverity||s.minimalSeverity,logDateTime:i.logDateTime===void 0?s.logDateTime:i.logDateTime,logSourceLocation:i.logSourceLocation===void 0?s.logSourceLocation:i.logSourceLocation}}}e.set=c;function a(r){let i={};r.logLevel&&(i.minimalSeverity=r.logLevel),c("",i)}e.setWithEnv=a})(Zr||={}),We=Zr,Wa=class{constructor(e,t,n,o,u,l){this.category=e,this.name=t,this.startTime=n,this.endCallback=o,this.timer=u,this.ctx=l}async end(){return this.endCallback(this)}async checkTimer(){if(this.ctx===void 0||this.timer===void 0)throw new Error("No webgl timer found");return this.ctx.endTimer(),this.ctx.waitForQueryAndGetTime(this.timer)}},Ha=class{constructor(e,t,n,o){this.category=e,this.name=t,this.startTime=n,this.endTime=o}},a0=class{constructor(e,t,n){this._started=!1,this._flushPointer=0,this._started=!1,this._maxNumberEvents=e===void 0?1e4:e,this._flushBatchSize=t===void 0?10:t,this._flushIntervalInMilliseconds=n===void 0?5e3:n}static create(e){return e===void 0?new this:new this(e.maxNumberEvents,e.flushBatchSize,e.flushIntervalInMilliseconds)}start(){this._started=!0,this._timingEvents=[],this._flushTime=Zn(),this._flushPointer=0}stop(){for(this._started=!1;this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer])}event(e,t,n,o){let u=this._started?this.begin(e,t,o):void 0,l=!1,d=n();if(d&&typeof d.then=="function")return l=!0,new Promise((c,a)=>{d.then(async r=>{u&&await u.end(),c(r)},async r=>{u&&await u.end(),a(r)})});if(!l&&u){let c=u.end();if(c&&typeof c.then=="function")return new Promise((a,r)=>{c.then(()=>{a(d)},i=>{r(i)})})}return d}begin(e,t,n){if(!this._started)throw new Error("profiler is not started yet");if(n===void 0){let o=Zn();return this.flush(o),new Wa(e,t,o,u=>this.endSync(u))}else{let o=n.beginTimer();return new Wa(e,t,0,async u=>this.end(u),o,n)}}async end(e){let t=await e.checkTimer();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new Ha(e.category,e.name,e.startTime,t)),this.flush(t))}endSync(e){let t=Zn();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new Ha(e.category,e.name,e.startTime,t)),this.flush(t))}logOneEvent(e){We.verbose(`Profiler.${e.category}`,`${(e.endTime-e.startTime).toFixed(2)}ms on event '${e.name}' at ${e.endTime.toFixed(2)}`)}flush(e){if(this._timingEvents.length-this._flushPointer>=this._flushBatchSize||e-this._flushTime>=this._flushIntervalInMilliseconds){for(let t=this._flushPointer;this._flushPointer<t+this._flushBatchSize&&this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer]);this._flushTime=Zn()}}get started(){return this._started}},Zn=typeof performance<"u"&&performance.now?()=>performance.now():Date.now});function CI(e,t,n){for(let o of n){let u=o[0],l=o[1],d=o[2],c=o[3],a=o[4];if(e.opType===u){for(let r of t)if((r.domain===l||r.domain==="ai.onnx"&&l==="")&&NI(r.version,d))return{opImpl:c,opInit:a}}}throw new TypeError(`cannot resolve operator '${e.opType}' with opsets: ${t.map(o=>`${o.domain||"ai.onnx"} v${o.version}`).join(", ")}`)}function NI(e,t){if(t.endsWith("+")){let n=Number.parseInt(t.substring(0,t.length-1),10);return!isNaN(n)&&n<=e}else if(t.split("-").length===2){let n=t.split("-"),o=Number.parseInt(n[0],10),u=Number.parseInt(n[1],10);return!isNaN(o)&&!isNaN(u)&&o<=e&&e<=u}else return Number.parseInt(t,10)===e}var zI=C(()=>{"use strict"}),RI=ne(e=>{"use strict";e.__esModule=!0;var t=(function(){function n(o){if(!o)throw new TypeError("Invalid argument; `value` has no value.");this.value=n.EMPTY,o&&n.isGuid(o)&&(this.value=o)}return n.isGuid=function(o){var u=o.toString();return o&&(o instanceof n||n.validator.test(u))},n.create=function(){return new n([n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-"))},n.createEmpty=function(){return new n("emptyguid")},n.parse=function(o){return new n(o)},n.raw=function(){return[n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-")},n.gen=function(o){for(var u="",l=0;l<o;l++)u+=((1+Math.random())*65536|0).toString(16).substring(1);return u},n.prototype.equals=function(o){return n.isGuid(o)&&this.value===o.toString()},n.prototype.isEmpty=function(){return this.value===n.EMPTY},n.prototype.toString=function(){return this.value},n.prototype.toJSON=function(){return{value:this.value}},n.validator=new RegExp("^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$","i"),n.EMPTY="00000000-0000-0000-0000-000000000000",n})();e.Guid=t});function Ne(e,t,n){this.low=e|0,this.high=t|0,this.unsigned=!!n}function et(e){return(e&&e.__isLong__)===!0}function Bp(e){var t=Math.clz32(e&-e);return e?31-t:t}function kr(e,t){var n,o,u;return t?(e>>>=0,(u=0<=e&&e<256)&&(o=xu[e],o)?o:(n=Oe(e,0,!0),u&&(xu[e]=n),n)):(e|=0,(u=-128<=e&&e<128)&&(o=vu[e],o)?o:(n=Oe(e,e<0?-1:0,!1),u&&(vu[e]=n),n))}function xt(e,t){if(isNaN(e))return t?jt:vt;if(t){if(e<0)return jt;if(e>=$u)return Su}else{if(e<=-Tu)return it;if(e+1>=Tu)return Iu}return e<0?xt(-e,t).neg():Oe(e%Yr|0,e/Yr|0,t)}function Oe(e,t,n){return new Ne(e,t,n)}function Sl(e,t,n){if(e.length===0)throw Error("empty string");if(typeof t=="number"?(n=t,t=!1):t=!!t,e==="NaN"||e==="Infinity"||e==="+Infinity"||e==="-Infinity")return t?jt:vt;if(n=n||10,n<2||36<n)throw RangeError("radix");var o;if((o=e.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return Sl(e.substring(1),t,n).neg();for(var u=xt(wi(n,8)),l=vt,d=0;d<e.length;d+=8){var c=Math.min(8,e.length-d),a=parseInt(e.substring(d,d+c),n);if(c<8){var r=xt(wi(n,c));l=l.mul(r).add(xt(a))}else l=l.mul(u),l=l.add(xt(a))}return l.unsigned=t,l}function bt(e,t){return typeof e=="number"?xt(e,t):typeof e=="string"?Sl(e,t):Oe(e.low,e.high,typeof t=="boolean"?t:e.unsigned)}var st,vu,xu,wi,Ka,Lp,Yr,$u,Tu,Xa,vt,jt,Dr,Za,oo,Iu,Su,it,V,nn,s0=C(()=>{st=null;try{st=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}Ne.prototype.__isLong__,Object.defineProperty(Ne.prototype,"__isLong__",{value:!0}),Ne.isLong=et,vu={},xu={},Ne.fromInt=kr,Ne.fromNumber=xt,Ne.fromBits=Oe,wi=Math.pow,Ne.fromString=Sl,Ne.fromValue=bt,Ka=65536,Lp=1<<24,Yr=Ka*Ka,$u=Yr*Yr,Tu=$u/2,Xa=kr(Lp),vt=kr(0),Ne.ZERO=vt,jt=kr(0,!0),Ne.UZERO=jt,Dr=kr(1),Ne.ONE=Dr,Za=kr(1,!0),Ne.UONE=Za,oo=kr(-1),Ne.NEG_ONE=oo,Iu=Oe(-1,2147483647,!1),Ne.MAX_VALUE=Iu,Su=Oe(-1,-1,!0),Ne.MAX_UNSIGNED_VALUE=Su,it=Oe(0,-2147483648,!1),Ne.MIN_VALUE=it,V=Ne.prototype,V.toInt=function(){return this.unsigned?this.low>>>0:this.low},V.toNumber=function(){return this.unsigned?(this.high>>>0)*Yr+(this.low>>>0):this.high*Yr+(this.low>>>0)},V.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(it)){var t=xt(e),n=this.div(t),o=n.mul(t).sub(this);return n.toString(e)+o.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var u=xt(wi(e,6),this.unsigned),l=this,d="";;){var c=l.div(u),a=l.sub(c.mul(u)).toInt()>>>0,r=a.toString(e);if(l=c,l.isZero())return r+d;for(;r.length<6;)r="0"+r;d=""+r+d}},V.getHighBits=function(){return this.high},V.getHighBitsUnsigned=function(){return this.high>>>0},V.getLowBits=function(){return this.low},V.getLowBitsUnsigned=function(){return this.low>>>0},V.getNumBitsAbs=function(){if(this.isNegative())return this.eq(it)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1},V.isSafeInteger=function(){var e=this.high>>21;return e?this.unsigned?!1:e===-1&&!(this.low===0&&this.high===-2097152):!0},V.isZero=function(){return this.high===0&&this.low===0},V.eqz=V.isZero,V.isNegative=function(){return!this.unsigned&&this.high<0},V.isPositive=function(){return this.unsigned||this.high>=0},V.isOdd=function(){return(this.low&1)===1},V.isEven=function(){return(this.low&1)===0},V.equals=function(e){return et(e)||(e=bt(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low},V.eq=V.equals,V.notEquals=function(e){return!this.eq(e)},V.neq=V.notEquals,V.ne=V.notEquals,V.lessThan=function(e){return this.comp(e)<0},V.lt=V.lessThan,V.lessThanOrEqual=function(e){return this.comp(e)<=0},V.lte=V.lessThanOrEqual,V.le=V.lessThanOrEqual,V.greaterThan=function(e){return this.comp(e)>0},V.gt=V.greaterThan,V.greaterThanOrEqual=function(e){return this.comp(e)>=0},V.gte=V.greaterThanOrEqual,V.ge=V.greaterThanOrEqual,V.compare=function(e){if(et(e)||(e=bt(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1},V.comp=V.compare,V.negate=function(){return!this.unsigned&&this.eq(it)?it:this.not().add(Dr)},V.neg=V.negate,V.add=function(e){et(e)||(e=bt(e));var t=this.high>>>16,n=this.high&65535,o=this.low>>>16,u=this.low&65535,l=e.high>>>16,d=e.high&65535,c=e.low>>>16,a=e.low&65535,r=0,i=0,s=0,p=0;return p+=u+a,s+=p>>>16,p&=65535,s+=o+c,i+=s>>>16,s&=65535,i+=n+d,r+=i>>>16,i&=65535,r+=t+l,r&=65535,Oe(s<<16|p,r<<16|i,this.unsigned)},V.subtract=function(e){return et(e)||(e=bt(e)),this.add(e.neg())},V.sub=V.subtract,V.multiply=function(e){if(this.isZero())return this;if(et(e)||(e=bt(e)),st){var t=st.mul(this.low,this.high,e.low,e.high);return Oe(t,st.get_high(),this.unsigned)}if(e.isZero())return this.unsigned?jt:vt;if(this.eq(it))return e.isOdd()?it:vt;if(e.eq(it))return this.isOdd()?it:vt;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(Xa)&&e.lt(Xa))return xt(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,o=this.high&65535,u=this.low>>>16,l=this.low&65535,d=e.high>>>16,c=e.high&65535,a=e.low>>>16,r=e.low&65535,i=0,s=0,p=0,h=0;return h+=l*r,p+=h>>>16,h&=65535,p+=u*r,s+=p>>>16,p&=65535,p+=l*a,s+=p>>>16,p&=65535,s+=o*r,i+=s>>>16,s&=65535,s+=u*a,i+=s>>>16,s&=65535,s+=l*c,i+=s>>>16,s&=65535,i+=n*r+o*a+u*c+l*d,i&=65535,Oe(p<<16|h,i<<16|s,this.unsigned)},V.mul=V.multiply,V.divide=function(e){if(et(e)||(e=bt(e)),e.isZero())throw Error("division by zero");if(st){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?st.div_u:st.div_s)(this.low,this.high,e.low,e.high);return Oe(t,st.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?jt:vt;var n,o,u;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return jt;if(e.gt(this.shru(1)))return Za;u=jt}else{if(this.eq(it)){if(e.eq(Dr)||e.eq(oo))return it;if(e.eq(it))return Dr;var l=this.shr(1);return n=l.div(e).shl(1),n.eq(vt)?e.isNegative()?Dr:oo:(o=this.sub(e.mul(n)),u=n.add(o.div(e)),u)}else if(e.eq(it))return this.unsigned?jt:vt;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();u=vt}for(o=this;o.gte(e);){n=Math.max(1,Math.floor(o.toNumber()/e.toNumber()));for(var d=Math.ceil(Math.log(n)/Math.LN2),c=d<=48?1:wi(2,d-48),a=xt(n),r=a.mul(e);r.isNegative()||r.gt(o);)n-=c,a=xt(n,this.unsigned),r=a.mul(e);a.isZero()&&(a=Dr),u=u.add(a),o=o.sub(r)}return u},V.div=V.divide,V.modulo=function(e){if(et(e)||(e=bt(e)),st){var t=(this.unsigned?st.rem_u:st.rem_s)(this.low,this.high,e.low,e.high);return Oe(t,st.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))},V.mod=V.modulo,V.rem=V.modulo,V.not=function(){return Oe(~this.low,~this.high,this.unsigned)},V.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},V.clz=V.countLeadingZeros,V.countTrailingZeros=function(){return this.low?Bp(this.low):Bp(this.high)+32},V.ctz=V.countTrailingZeros,V.and=function(e){return et(e)||(e=bt(e)),Oe(this.low&e.low,this.high&e.high,this.unsigned)},V.or=function(e){return et(e)||(e=bt(e)),Oe(this.low|e.low,this.high|e.high,this.unsigned)},V.xor=function(e){return et(e)||(e=bt(e)),Oe(this.low^e.low,this.high^e.high,this.unsigned)},V.shiftLeft=function(e){return et(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):Oe(0,this.low<<e-32,this.unsigned)},V.shl=V.shiftLeft,V.shiftRight=function(e){return et(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):Oe(this.high>>e-32,this.high>=0?0:-1,this.unsigned)},V.shr=V.shiftRight,V.shiftRightUnsigned=function(e){return et(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low>>>e|this.high<<32-e,this.high>>>e,this.unsigned):e===32?Oe(this.high,0,this.unsigned):Oe(this.high>>>e-32,0,this.unsigned)},V.shru=V.shiftRightUnsigned,V.shr_u=V.shiftRightUnsigned,V.rotateLeft=function(e){var t;return et(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?Oe(this.high,this.low,this.unsigned):e<32?(t=32-e,Oe(this.low<<e|this.high>>>t,this.high<<e|this.low>>>t,this.unsigned)):(e-=32,t=32-e,Oe(this.high<<e|this.low>>>t,this.low<<e|this.high>>>t,this.unsigned))},V.rotl=V.rotateLeft,V.rotateRight=function(e){var t;return et(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?Oe(this.high,this.low,this.unsigned):e<32?(t=32-e,Oe(this.high<<t|this.low>>>e,this.low<<t|this.high>>>e,this.unsigned)):(e-=32,t=32-e,Oe(this.low<<t|this.high>>>e,this.high<<t|this.low>>>e,this.unsigned))},V.rotr=V.rotateRight,V.toSigned=function(){return this.unsigned?Oe(this.low,this.high,!1):this},V.toUnsigned=function(){return this.unsigned?this:Oe(this.low,this.high,!0)},V.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()},V.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]},V.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]},Ne.fromBytes=function(e,t,n){return n?Ne.fromBytesLE(e,t):Ne.fromBytesBE(e,t)},Ne.fromBytesLE=function(e,t){return new Ne(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)},Ne.fromBytesBE=function(e,t){return new Ne(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)},typeof BigInt=="function"&&(Ne.fromBigInt=function(e,t){var n=Number(BigInt.asIntN(32,e)),o=Number(BigInt.asIntN(32,e>>BigInt(32)));return Oe(n,o,t)},Ne.fromValue=function(e,t){return typeof e=="bigint"?Ne.fromBigInt(e,t):bt(e,t)},V.toBigInt=function(){var e=BigInt(this.low>>>0),t=BigInt(this.unsigned?this.high>>>0:this.high);return t<<BigInt(32)|e}),nn=Ne}),u0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ArgType=void 0;var t;(function(n){n[n.INPUT=0]="INPUT",n[n.OUTPUT=1]="OUTPUT"})(t||(e.ArgType=t={}))}),Ol=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.SIZE_PREFIX_LENGTH=e.FILE_IDENTIFIER_LENGTH=e.SIZEOF_INT=e.SIZEOF_SHORT=void 0,e.SIZEOF_SHORT=2,e.SIZEOF_INT=4,e.FILE_IDENTIFIER_LENGTH=4,e.SIZE_PREFIX_LENGTH=4}),l0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.isLittleEndian=e.float64=e.float32=e.int32=void 0,e.int32=new Int32Array(2),e.float32=new Float32Array(e.int32.buffer),e.float64=new Float64Array(e.int32.buffer),e.isLittleEndian=new Uint16Array(new Uint8Array([1,0]).buffer)[0]===1}),d0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=void 0;var t;(function(n){n[n.UTF8_BYTES=1]="UTF8_BYTES",n[n.UTF16_STRING=2]="UTF16_STRING"})(t||(e.Encoding=t={}))}),c0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ByteBuffer=void 0;var t=Ol(),n=d0(),o=l0(),u=class p0{constructor(d){this.bytes_=d,this.position_=0,this.text_decoder_=new TextDecoder}static allocate(d){return new p0(new Uint8Array(d))}clear(){this.position_=0}bytes(){return this.bytes_}position(){return this.position_}setPosition(d){this.position_=d}capacity(){return this.bytes_.length}readInt8(d){return this.readUint8(d)<<24>>24}readUint8(d){return this.bytes_[d]}readInt16(d){return this.readUint16(d)<<16>>16}readUint16(d){return this.bytes_[d]|this.bytes_[d+1]<<8}readInt32(d){return this.bytes_[d]|this.bytes_[d+1]<<8|this.bytes_[d+2]<<16|this.bytes_[d+3]<<24}readUint32(d){return this.readInt32(d)>>>0}readInt64(d){return BigInt.asIntN(64,BigInt(this.readUint32(d))+(BigInt(this.readUint32(d+4))<<BigInt(32)))}readUint64(d){return BigInt.asUintN(64,BigInt(this.readUint32(d))+(BigInt(this.readUint32(d+4))<<BigInt(32)))}readFloat32(d){return o.int32[0]=this.readInt32(d),o.float32[0]}readFloat64(d){return o.int32[o.isLittleEndian?0:1]=this.readInt32(d),o.int32[o.isLittleEndian?1:0]=this.readInt32(d+4),o.float64[0]}writeInt8(d,c){this.bytes_[d]=c}writeUint8(d,c){this.bytes_[d]=c}writeInt16(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8}writeUint16(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8}writeInt32(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8,this.bytes_[d+2]=c>>16,this.bytes_[d+3]=c>>24}writeUint32(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8,this.bytes_[d+2]=c>>16,this.bytes_[d+3]=c>>24}writeInt64(d,c){this.writeInt32(d,Number(BigInt.asIntN(32,c))),this.writeInt32(d+4,Number(BigInt.asIntN(32,c>>BigInt(32))))}writeUint64(d,c){this.writeUint32(d,Number(BigInt.asUintN(32,c))),this.writeUint32(d+4,Number(BigInt.asUintN(32,c>>BigInt(32))))}writeFloat32(d,c){o.float32[0]=c,this.writeInt32(d,o.int32[0])}writeFloat64(d,c){o.float64[0]=c,this.writeInt32(d,o.int32[o.isLittleEndian?0:1]),this.writeInt32(d+4,o.int32[o.isLittleEndian?1:0])}getBufferIdentifier(){if(this.bytes_.length<this.position_+t.SIZEOF_INT+t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: ByteBuffer is too short to contain an identifier.");let d="";for(let c=0;c<t.FILE_IDENTIFIER_LENGTH;c++)d+=String.fromCharCode(this.readInt8(this.position_+t.SIZEOF_INT+c));return d}__offset(d,c){let a=d-this.readInt32(d);return c<this.readInt16(a)?this.readInt16(a+c):0}__union(d,c){return d.bb_pos=c+this.readInt32(c),d.bb=this,d}__string(d,c){d+=this.readInt32(d);let a=this.readInt32(d);d+=t.SIZEOF_INT;let r=this.bytes_.subarray(d,d+a);return c===n.Encoding.UTF8_BYTES?r:this.text_decoder_.decode(r)}__union_with_string(d,c){return typeof d=="string"?this.__string(c):this.__union(d,c)}__indirect(d){return d+this.readInt32(d)}__vector(d){return d+this.readInt32(d)+t.SIZEOF_INT}__vector_len(d){return this.readInt32(d+this.readInt32(d))}__has_identifier(d){if(d.length!=t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: file identifier must be length "+t.FILE_IDENTIFIER_LENGTH);for(let c=0;c<t.FILE_IDENTIFIER_LENGTH;c++)if(d.charCodeAt(c)!=this.readInt8(this.position()+t.SIZEOF_INT+c))return!1;return!0}createScalarList(d,c){let a=[];for(let r=0;r<c;++r){let i=d(r);i!==null&&a.push(i)}return a}createObjList(d,c){let a=[];for(let r=0;r<c;++r){let i=d(r);i!==null&&a.push(i.unpack())}return a}};e.ByteBuffer=u}),MI=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Builder=void 0;var t=c0(),n=Ol(),o=class h0{constructor(l){this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null,this.text_encoder=new TextEncoder;let d;l?d=l:d=1024,this.bb=t.ByteBuffer.allocate(d),this.space=d}clear(){this.bb.clear(),this.space=this.bb.capacity(),this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null}forceDefaults(l){this.force_defaults=l}dataBuffer(){return this.bb}asUint8Array(){return this.bb.bytes().subarray(this.bb.position(),this.bb.position()+this.offset())}prep(l,d){l>this.minalign&&(this.minalign=l);let c=~(this.bb.capacity()-this.space+d)+1&l-1;for(;this.space<c+l+d;){let a=this.bb.capacity();this.bb=h0.growByteBuffer(this.bb),this.space+=this.bb.capacity()-a}this.pad(c)}pad(l){for(let d=0;d<l;d++)this.bb.writeInt8(--this.space,0)}writeInt8(l){this.bb.writeInt8(this.space-=1,l)}writeInt16(l){this.bb.writeInt16(this.space-=2,l)}writeInt32(l){this.bb.writeInt32(this.space-=4,l)}writeInt64(l){this.bb.writeInt64(this.space-=8,l)}writeFloat32(l){this.bb.writeFloat32(this.space-=4,l)}writeFloat64(l){this.bb.writeFloat64(this.space-=8,l)}addInt8(l){this.prep(1,0),this.writeInt8(l)}addInt16(l){this.prep(2,0),this.writeInt16(l)}addInt32(l){this.prep(4,0),this.writeInt32(l)}addInt64(l){this.prep(8,0),this.writeInt64(l)}addFloat32(l){this.prep(4,0),this.writeFloat32(l)}addFloat64(l){this.prep(8,0),this.writeFloat64(l)}addFieldInt8(l,d,c){(this.force_defaults||d!=c)&&(this.addInt8(d),this.slot(l))}addFieldInt16(l,d,c){(this.force_defaults||d!=c)&&(this.addInt16(d),this.slot(l))}addFieldInt32(l,d,c){(this.force_defaults||d!=c)&&(this.addInt32(d),this.slot(l))}addFieldInt64(l,d,c){(this.force_defaults||d!==c)&&(this.addInt64(d),this.slot(l))}addFieldFloat32(l,d,c){(this.force_defaults||d!=c)&&(this.addFloat32(d),this.slot(l))}addFieldFloat64(l,d,c){(this.force_defaults||d!=c)&&(this.addFloat64(d),this.slot(l))}addFieldOffset(l,d,c){(this.force_defaults||d!=c)&&(this.addOffset(d),this.slot(l))}addFieldStruct(l,d,c){d!=c&&(this.nested(d),this.slot(l))}nested(l){if(l!=this.offset())throw new TypeError("FlatBuffers: struct must be serialized inline.")}notNested(){if(this.isNested)throw new TypeError("FlatBuffers: object serialization must not be nested.")}slot(l){this.vtable!==null&&(this.vtable[l]=this.offset())}offset(){return this.bb.capacity()-this.space}static growByteBuffer(l){let d=l.capacity();if(d&3221225472)throw new Error("FlatBuffers: cannot grow buffer beyond 2 gigabytes.");let c=d<<1,a=t.ByteBuffer.allocate(c);return a.setPosition(c-d),a.bytes().set(l.bytes(),c-d),a}addOffset(l){this.prep(n.SIZEOF_INT,0),this.writeInt32(this.offset()-l+n.SIZEOF_INT)}startObject(l){this.notNested(),this.vtable==null&&(this.vtable=[]),this.vtable_in_use=l;for(let d=0;d<l;d++)this.vtable[d]=0;this.isNested=!0,this.object_start=this.offset()}endObject(){if(this.vtable==null||!this.isNested)throw new Error("FlatBuffers: endObject called without startObject");this.addInt32(0);let l=this.offset(),d=this.vtable_in_use-1;for(;d>=0&&this.vtable[d]==0;d--);let c=d+1;for(;d>=0;d--)this.addInt16(this.vtable[d]!=0?l-this.vtable[d]:0);let a=2;this.addInt16(l-this.object_start);let r=(c+a)*n.SIZEOF_SHORT;this.addInt16(r);let i=0,s=this.space;e:for(d=0;d<this.vtables.length;d++){let p=this.bb.capacity()-this.vtables[d];if(r==this.bb.readInt16(p)){for(let h=n.SIZEOF_SHORT;h<r;h+=n.SIZEOF_SHORT)if(this.bb.readInt16(s+h)!=this.bb.readInt16(p+h))continue e;i=this.vtables[d];break}}return i?(this.space=this.bb.capacity()-l,this.bb.writeInt32(this.space,i-l)):(this.vtables.push(this.offset()),this.bb.writeInt32(this.bb.capacity()-l,this.offset()-l)),this.isNested=!1,l}finish(l,d,c){let a=c?n.SIZE_PREFIX_LENGTH:0;if(d){let r=d;if(this.prep(this.minalign,n.SIZEOF_INT+n.FILE_IDENTIFIER_LENGTH+a),r.length!=n.FILE_IDENTIFIER_LENGTH)throw new TypeError("FlatBuffers: file identifier must be length "+n.FILE_IDENTIFIER_LENGTH);for(let i=n.FILE_IDENTIFIER_LENGTH-1;i>=0;i--)this.writeInt8(r.charCodeAt(i))}this.prep(this.minalign,n.SIZEOF_INT+a),this.addOffset(l),a&&this.addInt32(this.bb.capacity()-this.space),this.bb.setPosition(this.space)}finishSizePrefixed(l,d){this.finish(l,d,!0)}requiredField(l,d){let c=this.bb.capacity()-l,a=c-this.bb.readInt32(c);if(!(d<this.bb.readInt16(a)&&this.bb.readInt16(a+d)!=0))throw new TypeError("FlatBuffers: field "+d+" must be set")}startVector(l,d,c){this.notNested(),this.vector_num_elems=d,this.prep(n.SIZEOF_INT,l*d),this.prep(c,l*d)}endVector(){return this.writeInt32(this.vector_num_elems),this.offset()}createSharedString(l){if(!l)return 0;if(this.string_maps||(this.string_maps=new Map),this.string_maps.has(l))return this.string_maps.get(l);let d=this.createString(l);return this.string_maps.set(l,d),d}createString(l){if(l==null)return 0;let d;return l instanceof Uint8Array?d=l:d=this.text_encoder.encode(l),this.addInt8(0),this.startVector(1,d.length,1),this.bb.setPosition(this.space-=d.length),this.bb.bytes().set(d,this.space),this.endVector()}createByteVector(l){return l==null?0:(this.startVector(1,l.length,1),this.bb.setPosition(this.space-=l.length),this.bb.bytes().set(l,this.space),this.endVector())}createObjectOffset(l){return l===null?0:typeof l=="string"?this.createString(l):l.pack(this)}createObjectOffsetList(l){let d=[];for(let c=0;c<l.length;++c){let a=l[c];if(a!==null)d.push(this.createObjectOffset(a));else throw new TypeError("FlatBuffers: Argument for createObjectOffsetList cannot contain null.")}return d}createStructOffsetList(l,d){return d(this,l.length),this.createObjectOffsetList(l.slice().reverse()),this.endVector()}};e.Builder=o}),ke=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=e.ByteBuffer=e.Builder=e.isLittleEndian=e.int32=e.float64=e.float32=e.SIZE_PREFIX_LENGTH=e.SIZEOF_SHORT=e.SIZEOF_INT=e.FILE_IDENTIFIER_LENGTH=void 0;var t=Ol();Object.defineProperty(e,"FILE_IDENTIFIER_LENGTH",{enumerable:!0,get:function(){return t.FILE_IDENTIFIER_LENGTH}}),Object.defineProperty(e,"SIZEOF_INT",{enumerable:!0,get:function(){return t.SIZEOF_INT}}),Object.defineProperty(e,"SIZEOF_SHORT",{enumerable:!0,get:function(){return t.SIZEOF_SHORT}}),Object.defineProperty(e,"SIZE_PREFIX_LENGTH",{enumerable:!0,get:function(){return t.SIZE_PREFIX_LENGTH}});var n=l0();Object.defineProperty(e,"float32",{enumerable:!0,get:function(){return n.float32}}),Object.defineProperty(e,"float64",{enumerable:!0,get:function(){return n.float64}}),Object.defineProperty(e,"int32",{enumerable:!0,get:function(){return n.int32}}),Object.defineProperty(e,"isLittleEndian",{enumerable:!0,get:function(){return n.isLittleEndian}});var o=MI();Object.defineProperty(e,"Builder",{enumerable:!0,get:function(){return o.Builder}});var u=c0();Object.defineProperty(e,"ByteBuffer",{enumerable:!0,get:function(){return u.ByteBuffer}});var l=d0();Object.defineProperty(e,"Encoding",{enumerable:!0,get:function(){return l.Encoding}})}),f0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ArgTypeAndIndex=void 0;var u=o(ke()),l=u0(),d=class Fr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsArgTypeAndIndex(a,r){return(r||new Fr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsArgTypeAndIndex(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Fr).__init(a.readInt32(a.position())+a.position(),a)}argType(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readInt8(this.bb_pos+a):l.ArgType.INPUT}index(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readUint32(this.bb_pos+a):0}static startArgTypeAndIndex(a){a.startObject(2)}static addArgType(a,r){a.addFieldInt8(0,r,l.ArgType.INPUT)}static addIndex(a,r){a.addFieldInt32(1,r,0)}static endArgTypeAndIndex(a){return a.endObject()}static createArgTypeAndIndex(a,r,i){return Fr.startArgTypeAndIndex(a),Fr.addArgType(a,r),Fr.addIndex(a,i),Fr.endArgTypeAndIndex(a)}};e.ArgTypeAndIndex=d}),m0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.AttributeType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.INT=2]="INT",n[n.STRING=3]="STRING",n[n.TENSOR=4]="TENSOR",n[n.GRAPH=5]="GRAPH",n[n.FLOATS=6]="FLOATS",n[n.INTS=7]="INTS",n[n.STRINGS=8]="STRINGS",n[n.TENSORS=9]="TENSORS",n[n.GRAPHS=10]="GRAPHS",n[n.SPARSE_TENSOR=11]="SPARSE_TENSOR",n[n.SPARSE_TENSORS=12]="SPARSE_TENSORS"})(t||(e.AttributeType=t={}))}),g0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.NodeType=void 0;var t;(function(n){n[n.Primitive=0]="Primitive",n[n.Fused=1]="Fused"})(t||(e.NodeType=t={}))}),b0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,p)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Node=void 0;var u=o(ke()),l=N0(),d=g0(),c=class Ze{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsNode(r,i){return(i||new Ze).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsNode(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Ze).__init(r.readInt32(r.position())+r.position(),r)}name(r){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,r):null}docString(r){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__string(this.bb_pos+i,r):null}domain(r){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.__string(this.bb_pos+i,r):null}sinceVersion(){let r=this.bb.__offset(this.bb_pos,10);return r?this.bb.readInt32(this.bb_pos+r):0}index(){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint32(this.bb_pos+r):0}opType(r){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb_pos+i,r):null}type(){let r=this.bb.__offset(this.bb_pos,16);return r?this.bb.readInt32(this.bb_pos+r):d.NodeType.Primitive}executionProviderType(r){let i=this.bb.__offset(this.bb_pos,18);return i?this.bb.__string(this.bb_pos+i,r):null}inputs(r,i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}inputsLength(){let r=this.bb.__offset(this.bb_pos,20);return r?this.bb.__vector_len(this.bb_pos+r):0}outputs(r,i){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}outputsLength(){let r=this.bb.__offset(this.bb_pos,22);return r?this.bb.__vector_len(this.bb_pos+r):0}attributes(r,i){let s=this.bb.__offset(this.bb_pos,24);return s?(i||new l.Attribute).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+r*4),this.bb):null}attributesLength(){let r=this.bb.__offset(this.bb_pos,24);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCounts(r){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.readInt32(this.bb.__vector(this.bb_pos+i)+r*4):0}inputArgCountsLength(){let r=this.bb.__offset(this.bb_pos,26);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCountsArray(){let r=this.bb.__offset(this.bb_pos,26);return r?new Int32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+r),this.bb.__vector_len(this.bb_pos+r)):null}implicitInputs(r,i){let s=this.bb.__offset(this.bb_pos,28);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}implicitInputsLength(){let r=this.bb.__offset(this.bb_pos,28);return r?this.bb.__vector_len(this.bb_pos+r):0}static startNode(r){r.startObject(13)}static addName(r,i){r.addFieldOffset(0,i,0)}static addDocString(r,i){r.addFieldOffset(1,i,0)}static addDomain(r,i){r.addFieldOffset(2,i,0)}static addSinceVersion(r,i){r.addFieldInt32(3,i,0)}static addIndex(r,i){r.addFieldInt32(4,i,0)}static addOpType(r,i){r.addFieldOffset(5,i,0)}static addType(r,i){r.addFieldInt32(6,i,d.NodeType.Primitive)}static addExecutionProviderType(r,i){r.addFieldOffset(7,i,0)}static addInputs(r,i){r.addFieldOffset(8,i,0)}static createInputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startInputsVector(r,i){r.startVector(4,i,4)}static addOutputs(r,i){r.addFieldOffset(9,i,0)}static createOutputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startOutputsVector(r,i){r.startVector(4,i,4)}static addAttributes(r,i){r.addFieldOffset(10,i,0)}static createAttributesVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startAttributesVector(r,i){r.startVector(4,i,4)}static addInputArgCounts(r,i){r.addFieldOffset(11,i,0)}static createInputArgCountsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addInt32(i[s]);return r.endVector()}static startInputArgCountsVector(r,i){r.startVector(4,i,4)}static addImplicitInputs(r,i){r.addFieldOffset(12,i,0)}static createImplicitInputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startImplicitInputsVector(r,i){r.startVector(4,i,4)}static endNode(r){return r.endObject()}static createNode(r,i,s,p,h,m,b,x,w,y,T,I,O,P){return Ze.startNode(r),Ze.addName(r,i),Ze.addDocString(r,s),Ze.addDomain(r,p),Ze.addSinceVersion(r,h),Ze.addIndex(r,m),Ze.addOpType(r,b),Ze.addType(r,x),Ze.addExecutionProviderType(r,w),Ze.addInputs(r,y),Ze.addOutputs(r,T),Ze.addAttributes(r,I),Ze.addInputArgCounts(r,O),Ze.addImplicitInputs(r,P),Ze.endNode(r)}};e.Node=c}),y0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.EdgeEnd=void 0;var t=class{constructor(){this.bb=null,this.bb_pos=0}__init(n,o){return this.bb_pos=n,this.bb=o,this}nodeIndex(){return this.bb.readUint32(this.bb_pos)}srcArgIndex(){return this.bb.readInt32(this.bb_pos+4)}dstArgIndex(){return this.bb.readInt32(this.bb_pos+8)}static sizeOf(){return 12}static createEdgeEnd(n,o,u,l){return n.prep(4,12),n.writeInt32(l),n.writeInt32(u),n.writeInt32(o),n.offset()}};e.EdgeEnd=t}),_0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodeEdge=void 0;var u=o(ke()),l=y0(),d=class hr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsNodeEdge(a,r){return(r||new hr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsNodeEdge(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new hr).__init(a.readInt32(a.position())+a.position(),a)}nodeIndex(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readUint32(this.bb_pos+a):0}inputEdges(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+a*12,this.bb):null}inputEdgesLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}outputEdges(a,r){let i=this.bb.__offset(this.bb_pos,8);return i?(r||new l.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+a*12,this.bb):null}outputEdgesLength(){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__vector_len(this.bb_pos+a):0}static startNodeEdge(a){a.startObject(3)}static addNodeIndex(a,r){a.addFieldInt32(0,r,0)}static addInputEdges(a,r){a.addFieldOffset(1,r,0)}static startInputEdgesVector(a,r){a.startVector(12,r,4)}static addOutputEdges(a,r){a.addFieldOffset(2,r,0)}static startOutputEdgesVector(a,r){a.startVector(12,r,4)}static endNodeEdge(a){return a.endObject()}static createNodeEdge(a,r,i,s){return hr.startNodeEdge(a),hr.addNodeIndex(a,r),hr.addInputEdges(a,i),hr.addOutputEdges(a,s),hr.endNodeEdge(a)}};e.NodeEdge=d}),w0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(c,a);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[a]}}),Object.defineProperty(d,r,i)}:function(d,c,a,r){r===void 0&&(r=a),d[r]=c[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),o=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var a={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(a,c,r[i]);return n(a,c),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodesToOptimizeIndices=void 0;var u=o(ke()),l=class _t{constructor(){this.bb=null,this.bb_pos=0}__init(c,a){return this.bb_pos=c,this.bb=a,this}static getRootAsNodesToOptimizeIndices(c,a){return(a||new _t).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsNodesToOptimizeIndices(c,a){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(a||new _t).__init(c.readInt32(c.position())+c.position(),c)}nodeIndices(c){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readUint32(this.bb.__vector(this.bb_pos+a)+c*4):0}nodeIndicesLength(){let c=this.bb.__offset(this.bb_pos,4);return c?this.bb.__vector_len(this.bb_pos+c):0}nodeIndicesArray(){let c=this.bb.__offset(this.bb_pos,4);return c?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+c),this.bb.__vector_len(this.bb_pos+c)):null}numInputs(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.readUint32(this.bb_pos+c):0}numOutputs(){let c=this.bb.__offset(this.bb_pos,8);return c?this.bb.readUint32(this.bb_pos+c):0}hasVariadicInput(){let c=this.bb.__offset(this.bb_pos,10);return c?!!this.bb.readInt8(this.bb_pos+c):!1}hasVariadicOutput(){let c=this.bb.__offset(this.bb_pos,12);return c?!!this.bb.readInt8(this.bb_pos+c):!1}numVariadicInputs(){let c=this.bb.__offset(this.bb_pos,14);return c?this.bb.readUint32(this.bb_pos+c):0}numVariadicOutputs(){let c=this.bb.__offset(this.bb_pos,16);return c?this.bb.readUint32(this.bb_pos+c):0}static startNodesToOptimizeIndices(c){c.startObject(7)}static addNodeIndices(c,a){c.addFieldOffset(0,a,0)}static createNodeIndicesVector(c,a){c.startVector(4,a.length,4);for(let r=a.length-1;r>=0;r--)c.addInt32(a[r]);return c.endVector()}static startNodeIndicesVector(c,a){c.startVector(4,a,4)}static addNumInputs(c,a){c.addFieldInt32(1,a,0)}static addNumOutputs(c,a){c.addFieldInt32(2,a,0)}static addHasVariadicInput(c,a){c.addFieldInt8(3,+a,0)}static addHasVariadicOutput(c,a){c.addFieldInt8(4,+a,0)}static addNumVariadicInputs(c,a){c.addFieldInt32(5,a,0)}static addNumVariadicOutputs(c,a){c.addFieldInt32(6,a,0)}static endNodesToOptimizeIndices(c){return c.endObject()}static createNodesToOptimizeIndices(c,a,r,i,s,p,h,m){return _t.startNodesToOptimizeIndices(c),_t.addNodeIndices(c,a),_t.addNumInputs(c,r),_t.addNumOutputs(c,i),_t.addHasVariadicInput(c,s),_t.addHasVariadicOutput(c,p),_t.addNumVariadicInputs(c,h),_t.addNumVariadicOutputs(c,m),_t.endNodesToOptimizeIndices(c)}};e.NodesToOptimizeIndices=l}),v0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecord=void 0;var u=o(ke()),l=w0(),d=class Ou{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsRuntimeOptimizationRecord(a,r){return(r||new Ou).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsRuntimeOptimizationRecord(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Ou).__init(a.readInt32(a.position())+a.position(),a)}actionId(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}nodesToOptimizeIndices(a){let r=this.bb.__offset(this.bb_pos,6);return r?(a||new l.NodesToOptimizeIndices).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}producedOpIds(a,r){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+a*4,r):null}producedOpIdsLength(){let a=this.bb.__offset(this.bb_pos,10);return a?this.bb.__vector_len(this.bb_pos+a):0}static startRuntimeOptimizationRecord(a){a.startObject(4)}static addActionId(a,r){a.addFieldOffset(0,r,0)}static addNodesToOptimizeIndices(a,r){a.addFieldOffset(1,r,0)}static addProducedOpIds(a,r){a.addFieldOffset(3,r,0)}static createProducedOpIdsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startProducedOpIdsVector(a,r){a.startVector(4,r,4)}static endRuntimeOptimizationRecord(a){return a.endObject()}};e.RuntimeOptimizationRecord=d}),x0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecordContainerEntry=void 0;var u=o(ke()),l=v0(),d=class Br{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsRuntimeOptimizationRecordContainerEntry(a,r){return(r||new Br).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsRuntimeOptimizationRecordContainerEntry(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Br).__init(a.readInt32(a.position())+a.position(),a)}optimizerName(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}runtimeOptimizationRecords(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.RuntimeOptimizationRecord).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}runtimeOptimizationRecordsLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}static startRuntimeOptimizationRecordContainerEntry(a){a.startObject(2)}static addOptimizerName(a,r){a.addFieldOffset(0,r,0)}static addRuntimeOptimizationRecords(a,r){a.addFieldOffset(1,r,0)}static createRuntimeOptimizationRecordsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startRuntimeOptimizationRecordsVector(a,r){a.startVector(4,r,4)}static endRuntimeOptimizationRecordContainerEntry(a){let r=a.endObject();return a.requiredField(r,4),r}static createRuntimeOptimizationRecordContainerEntry(a,r,i){return Br.startRuntimeOptimizationRecordContainerEntry(a),Br.addOptimizerName(a,r),Br.addRuntimeOptimizationRecords(a,i),Br.endRuntimeOptimizationRecordContainerEntry(a)}};e.RuntimeOptimizationRecordContainerEntry=d}),$0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizations=void 0;var u=o(ke()),l=x0(),d=class vn{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsRuntimeOptimizations(a,r){return(r||new vn).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsRuntimeOptimizations(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new vn).__init(a.readInt32(a.position())+a.position(),a)}records(a,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.RuntimeOptimizationRecordContainerEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}recordsLength(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__vector_len(this.bb_pos+a):0}static startRuntimeOptimizations(a){a.startObject(1)}static addRecords(a,r){a.addFieldOffset(0,r,0)}static createRecordsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startRecordsVector(a,r){a.startVector(4,r,4)}static endRuntimeOptimizations(a){return a.endObject()}static createRuntimeOptimizations(a,r){return vn.startRuntimeOptimizations(a),vn.addRecords(a,r),vn.endRuntimeOptimizations(a)}};e.RuntimeOptimizations=d}),Bo=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TensorDataType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.UINT8=2]="UINT8",n[n.INT8=3]="INT8",n[n.UINT16=4]="UINT16",n[n.INT16=5]="INT16",n[n.INT32=6]="INT32",n[n.INT64=7]="INT64",n[n.STRING=8]="STRING",n[n.BOOL=9]="BOOL",n[n.FLOAT16=10]="FLOAT16",n[n.DOUBLE=11]="DOUBLE",n[n.UINT32=12]="UINT32",n[n.UINT64=13]="UINT64",n[n.COMPLEX64=14]="COMPLEX64",n[n.COMPLEX128=15]="COMPLEX128",n[n.BFLOAT16=16]="BFLOAT16",n[n.FLOAT8E4M3FN=17]="FLOAT8E4M3FN",n[n.FLOAT8E4M3FNUZ=18]="FLOAT8E4M3FNUZ",n[n.FLOAT8E5M2=19]="FLOAT8E5M2",n[n.FLOAT8E5M2FNUZ=20]="FLOAT8E5M2FNUZ"})(t||(e.TensorDataType=t={}))}),Lo=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Tensor=void 0;var u=o(ke()),l=Bo(),d=class wt{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsTensor(a,r){return(r||new wt).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsTensor(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new wt).__init(a.readInt32(a.position())+a.position(),a)}name(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}docString(a){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,a):null}dims(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+a*8):BigInt(0)}dimsLength(){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__vector_len(this.bb_pos+a):0}dataType(){let a=this.bb.__offset(this.bb_pos,10);return a?this.bb.readInt32(this.bb_pos+a):l.TensorDataType.UNDEFINED}rawData(a){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint8(this.bb.__vector(this.bb_pos+r)+a):0}rawDataLength(){let a=this.bb.__offset(this.bb_pos,12);return a?this.bb.__vector_len(this.bb_pos+a):0}rawDataArray(){let a=this.bb.__offset(this.bb_pos,12);return a?new Uint8Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+a),this.bb.__vector_len(this.bb_pos+a)):null}stringData(a,r){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+a*4,r):null}stringDataLength(){let a=this.bb.__offset(this.bb_pos,14);return a?this.bb.__vector_len(this.bb_pos+a):0}externalDataOffset(){let a=this.bb.__offset(this.bb_pos,16);return a?this.bb.readInt64(this.bb_pos+a):BigInt("-1")}static startTensor(a){a.startObject(7)}static addName(a,r){a.addFieldOffset(0,r,0)}static addDocString(a,r){a.addFieldOffset(1,r,0)}static addDims(a,r){a.addFieldOffset(2,r,0)}static createDimsVector(a,r){a.startVector(8,r.length,8);for(let i=r.length-1;i>=0;i--)a.addInt64(r[i]);return a.endVector()}static startDimsVector(a,r){a.startVector(8,r,8)}static addDataType(a,r){a.addFieldInt32(3,r,l.TensorDataType.UNDEFINED)}static addRawData(a,r){a.addFieldOffset(4,r,0)}static createRawDataVector(a,r){a.startVector(1,r.length,1);for(let i=r.length-1;i>=0;i--)a.addInt8(r[i]);return a.endVector()}static startRawDataVector(a,r){a.startVector(1,r,1)}static addStringData(a,r){a.addFieldOffset(5,r,0)}static createStringDataVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startStringDataVector(a,r){a.startVector(4,r,4)}static addExternalDataOffset(a,r){a.addFieldInt64(6,r,BigInt("-1"))}static endTensor(a){return a.endObject()}static createTensor(a,r,i,s,p,h,m,b){return wt.startTensor(a),wt.addName(a,r),wt.addDocString(a,i),wt.addDims(a,s),wt.addDataType(a,p),wt.addRawData(a,h),wt.addStringData(a,m),wt.addExternalDataOffset(a,b),wt.endTensor(a)}};e.Tensor=d}),T0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SparseTensor=void 0;var u=o(ke()),l=Lo(),d=class Eu{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsSparseTensor(a,r){return(r||new Eu).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsSparseTensor(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Eu).__init(a.readInt32(a.position())+a.position(),a)}values(a){let r=this.bb.__offset(this.bb_pos,4);return r?(a||new l.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}indices(a){let r=this.bb.__offset(this.bb_pos,6);return r?(a||new l.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}dims(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+a*8):BigInt(0)}dimsLength(){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__vector_len(this.bb_pos+a):0}static startSparseTensor(a){a.startObject(3)}static addValues(a,r){a.addFieldOffset(0,r,0)}static addIndices(a,r){a.addFieldOffset(1,r,0)}static addDims(a,r){a.addFieldOffset(2,r,0)}static createDimsVector(a,r){a.startVector(8,r.length,8);for(let i=r.length-1;i>=0;i--)a.addInt64(r[i]);return a.endVector()}static startDimsVector(a,r){a.startVector(8,r,8)}static endSparseTensor(a){return a.endObject()}};e.SparseTensor=d}),I0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,p)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.MapType=void 0;var u=o(ke()),l=Bo(),d=jo(),c=class Au{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsMapType(r,i){return(i||new Au).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsMapType(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Au).__init(r.readInt32(r.position())+r.position(),r)}keyType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):l.TensorDataType.UNDEFINED}valueType(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new d.TypeInfo).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startMapType(r){r.startObject(2)}static addKeyType(r,i){r.addFieldInt32(0,i,l.TensorDataType.UNDEFINED)}static addValueType(r,i){r.addFieldOffset(1,i,0)}static endMapType(r){return r.endObject()}};e.MapType=c}),S0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SequenceType=void 0;var u=o(ke()),l=jo(),d=class xn{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsSequenceType(a,r){return(r||new xn).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsSequenceType(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new xn).__init(a.readInt32(a.position())+a.position(),a)}elemType(a){let r=this.bb.__offset(this.bb_pos,4);return r?(a||new l.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startSequenceType(a){a.startObject(1)}static addElemType(a,r){a.addFieldOffset(0,r,0)}static endSequenceType(a){return a.endObject()}static createSequenceType(a,r){return xn.startSequenceType(a),xn.addElemType(a,r),xn.endSequenceType(a)}};e.SequenceType=d}),O0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValueType=void 0;var t;(function(n){n[n.UNKNOWN=0]="UNKNOWN",n[n.VALUE=1]="VALUE",n[n.PARAM=2]="PARAM"})(t||(e.DimensionValueType=t={}))}),E0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValue=void 0;var u=o(ke()),l=O0(),d=class fr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsDimensionValue(a,r){return(r||new fr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsDimensionValue(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new fr).__init(a.readInt32(a.position())+a.position(),a)}dimType(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readInt8(this.bb_pos+a):l.DimensionValueType.UNKNOWN}dimValue(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readInt64(this.bb_pos+a):BigInt("0")}dimParam(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__string(this.bb_pos+r,a):null}static startDimensionValue(a){a.startObject(3)}static addDimType(a,r){a.addFieldInt8(0,r,l.DimensionValueType.UNKNOWN)}static addDimValue(a,r){a.addFieldInt64(1,r,BigInt("0"))}static addDimParam(a,r){a.addFieldOffset(2,r,0)}static endDimensionValue(a){return a.endObject()}static createDimensionValue(a,r,i,s){return fr.startDimensionValue(a),fr.addDimType(a,r),fr.addDimValue(a,i),fr.addDimParam(a,s),fr.endDimensionValue(a)}};e.DimensionValue=d}),A0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Dimension=void 0;var u=o(ke()),l=E0(),d=class Lr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsDimension(a,r){return(r||new Lr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsDimension(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Lr).__init(a.readInt32(a.position())+a.position(),a)}value(a){let r=this.bb.__offset(this.bb_pos,4);return r?(a||new l.DimensionValue).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}denotation(a){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,a):null}static startDimension(a){a.startObject(2)}static addValue(a,r){a.addFieldOffset(0,r,0)}static addDenotation(a,r){a.addFieldOffset(1,r,0)}static endDimension(a){return a.endObject()}static createDimension(a,r,i){return Lr.startDimension(a),Lr.addValue(a,r),Lr.addDenotation(a,i),Lr.endDimension(a)}};e.Dimension=d}),P0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Shape=void 0;var u=o(ke()),l=A0(),d=class $n{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsShape(a,r){return(r||new $n).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsShape(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new $n).__init(a.readInt32(a.position())+a.position(),a)}dim(a,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.Dimension).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}dimLength(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__vector_len(this.bb_pos+a):0}static startShape(a){a.startObject(1)}static addDim(a,r){a.addFieldOffset(0,r,0)}static createDimVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startDimVector(a,r){a.startVector(4,r,4)}static endShape(a){return a.endObject()}static createShape(a,r){return $n.startShape(a),$n.addDim(a,r),$n.endShape(a)}};e.Shape=d}),k0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,p)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TensorTypeAndShape=void 0;var u=o(ke()),l=P0(),d=Bo(),c=class Pu{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsTensorTypeAndShape(r,i){return(i||new Pu).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsTensorTypeAndShape(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Pu).__init(r.readInt32(r.position())+r.position(),r)}elemType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):d.TensorDataType.UNDEFINED}shape(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.Shape).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startTensorTypeAndShape(r){r.startObject(2)}static addElemType(r,i){r.addFieldInt32(0,i,d.TensorDataType.UNDEFINED)}static addShape(r,i){r.addFieldOffset(1,i,0)}static endTensorTypeAndShape(r){return r.endObject()}};e.TensorTypeAndShape=c}),D0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfoValue=void 0,e.unionToTypeInfoValue=l,e.unionListToTypeInfoValue=d;var t=I0(),n=S0(),o=k0(),u;(function(c){c[c.NONE=0]="NONE",c[c.tensor_type=1]="tensor_type",c[c.sequence_type=2]="sequence_type",c[c.map_type=3]="map_type"})(u||(e.TypeInfoValue=u={}));function l(c,a){switch(u[c]){case"NONE":return null;case"tensor_type":return a(new o.TensorTypeAndShape);case"sequence_type":return a(new n.SequenceType);case"map_type":return a(new t.MapType);default:return null}}function d(c,a,r){switch(u[c]){case"NONE":return null;case"tensor_type":return a(r,new o.TensorTypeAndShape);case"sequence_type":return a(r,new n.SequenceType);case"map_type":return a(r,new t.MapType);default:return null}}}),jo=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfo=void 0;var u=o(ke()),l=D0(),d=class mr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsTypeInfo(a,r){return(r||new mr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsTypeInfo(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new mr).__init(a.readInt32(a.position())+a.position(),a)}denotation(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}valueType(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readUint8(this.bb_pos+a):l.TypeInfoValue.NONE}value(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__union(a,this.bb_pos+r):null}static startTypeInfo(a){a.startObject(3)}static addDenotation(a,r){a.addFieldOffset(0,r,0)}static addValueType(a,r){a.addFieldInt8(1,r,l.TypeInfoValue.NONE)}static addValue(a,r){a.addFieldOffset(2,r,0)}static endTypeInfo(a){return a.endObject()}static createTypeInfo(a,r,i,s){return mr.startTypeInfo(a),mr.addDenotation(a,r),mr.addValueType(a,i),mr.addValue(a,s),mr.endTypeInfo(a)}};e.TypeInfo=d}),C0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ValueInfo=void 0;var u=o(ke()),l=jo(),d=class ku{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsValueInfo(a,r){return(r||new ku).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsValueInfo(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new ku).__init(a.readInt32(a.position())+a.position(),a)}name(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}docString(a){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,a):null}type(a){let r=this.bb.__offset(this.bb_pos,8);return r?(a||new l.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startValueInfo(a){a.startObject(3)}static addName(a,r){a.addFieldOffset(0,r,0)}static addDocString(a,r){a.addFieldOffset(1,r,0)}static addType(a,r){a.addFieldOffset(2,r,0)}static endValueInfo(a){return a.endObject()}};e.ValueInfo=d}),El=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,h,m,b){b===void 0&&(b=m);var x=Object.getOwnPropertyDescriptor(h,m);(!x||("get"in x?!h.__esModule:x.writable||x.configurable))&&(x={enumerable:!0,get:function(){return h[m]}}),Object.defineProperty(p,b,x)}:function(p,h,m,b){b===void 0&&(b=m),p[b]=h[m]}),n=e&&e.__setModuleDefault||(Object.create?function(p,h){Object.defineProperty(p,"default",{enumerable:!0,value:h})}:function(p,h){p.default=h}),o=e&&e.__importStar||(function(){var p=function(h){return p=Object.getOwnPropertyNames||function(m){var b=[];for(var x in m)Object.prototype.hasOwnProperty.call(m,x)&&(b[b.length]=x);return b},p(h)};return function(h){if(h&&h.__esModule)return h;var m={};if(h!=null)for(var b=p(h),x=0;x<b.length;x++)b[x]!=="default"&&t(m,h,b[x]);return n(m,h),m}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Graph=void 0;var u=o(ke()),l=b0(),d=_0(),c=$0(),a=T0(),r=Lo(),i=C0(),s=class Du{constructor(){this.bb=null,this.bb_pos=0}__init(h,m){return this.bb_pos=h,this.bb=m,this}static getRootAsGraph(h,m){return(m||new Du).__init(h.readInt32(h.position())+h.position(),h)}static getSizePrefixedRootAsGraph(h,m){return h.setPosition(h.position()+u.SIZE_PREFIX_LENGTH),(m||new Du).__init(h.readInt32(h.position())+h.position(),h)}initializers(h,m){let b=this.bb.__offset(this.bb_pos,4);return b?(m||new r.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}initializersLength(){let h=this.bb.__offset(this.bb_pos,4);return h?this.bb.__vector_len(this.bb_pos+h):0}nodeArgs(h,m){let b=this.bb.__offset(this.bb_pos,6);return b?(m||new i.ValueInfo).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodeArgsLength(){let h=this.bb.__offset(this.bb_pos,6);return h?this.bb.__vector_len(this.bb_pos+h):0}nodes(h,m){let b=this.bb.__offset(this.bb_pos,8);return b?(m||new l.Node).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodesLength(){let h=this.bb.__offset(this.bb_pos,8);return h?this.bb.__vector_len(this.bb_pos+h):0}maxNodeIndex(){let h=this.bb.__offset(this.bb_pos,10);return h?this.bb.readUint32(this.bb_pos+h):0}nodeEdges(h,m){let b=this.bb.__offset(this.bb_pos,12);return b?(m||new d.NodeEdge).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodeEdgesLength(){let h=this.bb.__offset(this.bb_pos,12);return h?this.bb.__vector_len(this.bb_pos+h):0}inputs(h,m){let b=this.bb.__offset(this.bb_pos,14);return b?this.bb.__string(this.bb.__vector(this.bb_pos+b)+h*4,m):null}inputsLength(){let h=this.bb.__offset(this.bb_pos,14);return h?this.bb.__vector_len(this.bb_pos+h):0}outputs(h,m){let b=this.bb.__offset(this.bb_pos,16);return b?this.bb.__string(this.bb.__vector(this.bb_pos+b)+h*4,m):null}outputsLength(){let h=this.bb.__offset(this.bb_pos,16);return h?this.bb.__vector_len(this.bb_pos+h):0}sparseInitializers(h,m){let b=this.bb.__offset(this.bb_pos,18);return b?(m||new a.SparseTensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}sparseInitializersLength(){let h=this.bb.__offset(this.bb_pos,18);return h?this.bb.__vector_len(this.bb_pos+h):0}runtimeOptimizations(h){let m=this.bb.__offset(this.bb_pos,20);return m?(h||new c.RuntimeOptimizations).__init(this.bb.__indirect(this.bb_pos+m),this.bb):null}static startGraph(h){h.startObject(9)}static addInitializers(h,m){h.addFieldOffset(0,m,0)}static createInitializersVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startInitializersVector(h,m){h.startVector(4,m,4)}static addNodeArgs(h,m){h.addFieldOffset(1,m,0)}static createNodeArgsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodeArgsVector(h,m){h.startVector(4,m,4)}static addNodes(h,m){h.addFieldOffset(2,m,0)}static createNodesVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodesVector(h,m){h.startVector(4,m,4)}static addMaxNodeIndex(h,m){h.addFieldInt32(3,m,0)}static addNodeEdges(h,m){h.addFieldOffset(4,m,0)}static createNodeEdgesVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodeEdgesVector(h,m){h.startVector(4,m,4)}static addInputs(h,m){h.addFieldOffset(5,m,0)}static createInputsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startInputsVector(h,m){h.startVector(4,m,4)}static addOutputs(h,m){h.addFieldOffset(6,m,0)}static createOutputsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startOutputsVector(h,m){h.startVector(4,m,4)}static addSparseInitializers(h,m){h.addFieldOffset(7,m,0)}static createSparseInitializersVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startSparseInitializersVector(h,m){h.startVector(4,m,4)}static addRuntimeOptimizations(h,m){h.addFieldOffset(8,m,0)}static endGraph(h){return h.endObject()}};e.Graph=s}),N0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,i,s,p){p===void 0&&(p=s);var h=Object.getOwnPropertyDescriptor(i,s);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[s]}}),Object.defineProperty(r,p,h)}:function(r,i,s,p){p===void 0&&(p=s),r[p]=i[s]}),n=e&&e.__setModuleDefault||(Object.create?function(r,i){Object.defineProperty(r,"default",{enumerable:!0,value:i})}:function(r,i){r.default=i}),o=e&&e.__importStar||(function(){var r=function(i){return r=Object.getOwnPropertyNames||function(s){var p=[];for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(p[p.length]=h);return p},r(i)};return function(i){if(i&&i.__esModule)return i;var s={};if(i!=null)for(var p=r(i),h=0;h<p.length;h++)p[h]!=="default"&&t(s,i,p[h]);return n(s,i),s}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Attribute=void 0;var u=o(ke()),l=m0(),d=El(),c=Lo(),a=class Cu{constructor(){this.bb=null,this.bb_pos=0}__init(i,s){return this.bb_pos=i,this.bb=s,this}static getRootAsAttribute(i,s){return(s||new Cu).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsAttribute(i,s){return i.setPosition(i.position()+u.SIZE_PREFIX_LENGTH),(s||new Cu).__init(i.readInt32(i.position())+i.position(),i)}name(i){let s=this.bb.__offset(this.bb_pos,4);return s?this.bb.__string(this.bb_pos+s,i):null}docString(i){let s=this.bb.__offset(this.bb_pos,6);return s?this.bb.__string(this.bb_pos+s,i):null}type(){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.readInt32(this.bb_pos+i):l.AttributeType.UNDEFINED}f(){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.readFloat32(this.bb_pos+i):0}i(){let i=this.bb.__offset(this.bb_pos,12);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}s(i){let s=this.bb.__offset(this.bb_pos,14);return s?this.bb.__string(this.bb_pos+s,i):null}t(i){let s=this.bb.__offset(this.bb_pos,16);return s?(i||new c.Tensor).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}g(i){let s=this.bb.__offset(this.bb_pos,18);return s?(i||new d.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}floats(i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.readFloat32(this.bb.__vector(this.bb_pos+s)+i*4):0}floatsLength(){let i=this.bb.__offset(this.bb_pos,20);return i?this.bb.__vector_len(this.bb_pos+i):0}floatsArray(){let i=this.bb.__offset(this.bb_pos,20);return i?new Float32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+i),this.bb.__vector_len(this.bb_pos+i)):null}ints(i){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.readInt64(this.bb.__vector(this.bb_pos+s)+i*8):BigInt(0)}intsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}strings(i,s){let p=this.bb.__offset(this.bb_pos,24);return p?this.bb.__string(this.bb.__vector(this.bb_pos+p)+i*4,s):null}stringsLength(){let i=this.bb.__offset(this.bb_pos,24);return i?this.bb.__vector_len(this.bb_pos+i):0}tensors(i,s){let p=this.bb.__offset(this.bb_pos,26);return p?(s||new c.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}tensorsLength(){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.__vector_len(this.bb_pos+i):0}graphs(i,s){let p=this.bb.__offset(this.bb_pos,28);return p?(s||new d.Graph).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}graphsLength(){let i=this.bb.__offset(this.bb_pos,28);return i?this.bb.__vector_len(this.bb_pos+i):0}static startAttribute(i){i.startObject(13)}static addName(i,s){i.addFieldOffset(0,s,0)}static addDocString(i,s){i.addFieldOffset(1,s,0)}static addType(i,s){i.addFieldInt32(2,s,l.AttributeType.UNDEFINED)}static addF(i,s){i.addFieldFloat32(3,s,0)}static addI(i,s){i.addFieldInt64(4,s,BigInt("0"))}static addS(i,s){i.addFieldOffset(5,s,0)}static addT(i,s){i.addFieldOffset(6,s,0)}static addG(i,s){i.addFieldOffset(7,s,0)}static addFloats(i,s){i.addFieldOffset(8,s,0)}static createFloatsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addFloat32(s[p]);return i.endVector()}static startFloatsVector(i,s){i.startVector(4,s,4)}static addInts(i,s){i.addFieldOffset(9,s,0)}static createIntsVector(i,s){i.startVector(8,s.length,8);for(let p=s.length-1;p>=0;p--)i.addInt64(s[p]);return i.endVector()}static startIntsVector(i,s){i.startVector(8,s,8)}static addStrings(i,s){i.addFieldOffset(10,s,0)}static createStringsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startStringsVector(i,s){i.startVector(4,s,4)}static addTensors(i,s){i.addFieldOffset(11,s,0)}static createTensorsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startTensorsVector(i,s){i.startVector(4,s,4)}static addGraphs(i,s){i.addFieldOffset(12,s,0)}static createGraphsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startGraphsVector(i,s){i.startVector(4,s,4)}static endAttribute(i){return i.endObject()}};e.Attribute=a}),z0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(c,a);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[a]}}),Object.defineProperty(d,r,i)}:function(d,c,a,r){r===void 0&&(r=a),d[r]=c[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),o=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var a={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(a,c,r[i]);return n(a,c),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedKernelCreateInfos=void 0;var u=o(ke()),l=class jr{constructor(){this.bb=null,this.bb_pos=0}__init(c,a){return this.bb_pos=c,this.bb=a,this}static getRootAsDeprecatedKernelCreateInfos(c,a){return(a||new jr).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsDeprecatedKernelCreateInfos(c,a){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(a||new jr).__init(c.readInt32(c.position())+c.position(),c)}nodeIndices(c){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readUint32(this.bb.__vector(this.bb_pos+a)+c*4):0}nodeIndicesLength(){let c=this.bb.__offset(this.bb_pos,4);return c?this.bb.__vector_len(this.bb_pos+c):0}nodeIndicesArray(){let c=this.bb.__offset(this.bb_pos,4);return c?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+c),this.bb.__vector_len(this.bb_pos+c)):null}kernelDefHashes(c){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readUint64(this.bb.__vector(this.bb_pos+a)+c*8):BigInt(0)}kernelDefHashesLength(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.__vector_len(this.bb_pos+c):0}static startDeprecatedKernelCreateInfos(c){c.startObject(2)}static addNodeIndices(c,a){c.addFieldOffset(0,a,0)}static createNodeIndicesVector(c,a){c.startVector(4,a.length,4);for(let r=a.length-1;r>=0;r--)c.addInt32(a[r]);return c.endVector()}static startNodeIndicesVector(c,a){c.startVector(4,a,4)}static addKernelDefHashes(c,a){c.addFieldOffset(1,a,0)}static createKernelDefHashesVector(c,a){c.startVector(8,a.length,8);for(let r=a.length-1;r>=0;r--)c.addInt64(a[r]);return c.endVector()}static startKernelDefHashesVector(c,a){c.startVector(8,a,8)}static endDeprecatedKernelCreateInfos(c){return c.endObject()}static createDeprecatedKernelCreateInfos(c,a,r){return jr.startDeprecatedKernelCreateInfos(c),jr.addNodeIndices(c,a),jr.addKernelDefHashes(c,r),jr.endDeprecatedKernelCreateInfos(c)}};e.DeprecatedKernelCreateInfos=l}),FI=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(c,a);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[a]}}),Object.defineProperty(d,r,i)}:function(d,c,a,r){r===void 0&&(r=a),d[r]=c[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),o=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var a={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(a,c,r[i]);return n(a,c),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedNodeIndexAndKernelDefHash=void 0;var u=o(ke()),l=class Ur{constructor(){this.bb=null,this.bb_pos=0}__init(c,a){return this.bb_pos=c,this.bb=a,this}static getRootAsDeprecatedNodeIndexAndKernelDefHash(c,a){return(a||new Ur).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsDeprecatedNodeIndexAndKernelDefHash(c,a){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(a||new Ur).__init(c.readInt32(c.position())+c.position(),c)}nodeIndex(){let c=this.bb.__offset(this.bb_pos,4);return c?this.bb.readUint32(this.bb_pos+c):0}kernelDefHash(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.readUint64(this.bb_pos+c):BigInt("0")}static startDeprecatedNodeIndexAndKernelDefHash(c){c.startObject(2)}static addNodeIndex(c,a){c.addFieldInt32(0,a,0)}static addKernelDefHash(c,a){c.addFieldInt64(1,a,BigInt("0"))}static endDeprecatedNodeIndexAndKernelDefHash(c){return c.endObject()}static createDeprecatedNodeIndexAndKernelDefHash(c,a,r){return Ur.startDeprecatedNodeIndexAndKernelDefHash(c),Ur.addNodeIndex(c,a),Ur.addKernelDefHash(c,r),Ur.endDeprecatedNodeIndexAndKernelDefHash(c)}};e.DeprecatedNodeIndexAndKernelDefHash=l}),R0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSubGraphSessionState=void 0;var u=o(ke()),l=M0(),d=class Nu{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsDeprecatedSubGraphSessionState(a,r){return(r||new Nu).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsDeprecatedSubGraphSessionState(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Nu).__init(a.readInt32(a.position())+a.position(),a)}graphId(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}sessionState(a){let r=this.bb.__offset(this.bb_pos,6);return r?(a||new l.DeprecatedSessionState).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startDeprecatedSubGraphSessionState(a){a.startObject(2)}static addGraphId(a,r){a.addFieldOffset(0,r,0)}static addSessionState(a,r){a.addFieldOffset(1,r,0)}static endDeprecatedSubGraphSessionState(a){let r=a.endObject();return a.requiredField(r,4),r}};e.DeprecatedSubGraphSessionState=d}),M0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,p)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSessionState=void 0;var u=o(ke()),l=z0(),d=R0(),c=class Vr{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsDeprecatedSessionState(r,i){return(i||new Vr).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsDeprecatedSessionState(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Vr).__init(r.readInt32(r.position())+r.position(),r)}kernels(r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.DeprecatedKernelCreateInfos).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}subGraphSessionStates(r,i){let s=this.bb.__offset(this.bb_pos,6);return s?(i||new d.DeprecatedSubGraphSessionState).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+r*4),this.bb):null}subGraphSessionStatesLength(){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__vector_len(this.bb_pos+r):0}static startDeprecatedSessionState(r){r.startObject(2)}static addKernels(r,i){r.addFieldOffset(0,i,0)}static addSubGraphSessionStates(r,i){r.addFieldOffset(1,i,0)}static createSubGraphSessionStatesVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startSubGraphSessionStatesVector(r,i){r.startVector(4,i,4)}static endDeprecatedSessionState(r){return r.endObject()}static createDeprecatedSessionState(r,i,s){return Vr.startDeprecatedSessionState(r),Vr.addKernels(r,i),Vr.addSubGraphSessionStates(r,s),Vr.endDeprecatedSessionState(r)}};e.DeprecatedSessionState=c}),F0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrArgsEntry=void 0;var u=o(ke()),l=f0(),d=class qr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsKernelTypeStrArgsEntry(a,r){return(r||new qr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsKernelTypeStrArgsEntry(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new qr).__init(a.readInt32(a.position())+a.position(),a)}kernelTypeStr(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}args(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.ArgTypeAndIndex).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}argsLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}static startKernelTypeStrArgsEntry(a){a.startObject(2)}static addKernelTypeStr(a,r){a.addFieldOffset(0,r,0)}static addArgs(a,r){a.addFieldOffset(1,r,0)}static createArgsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startArgsVector(a,r){a.startVector(4,r,4)}static endKernelTypeStrArgsEntry(a){let r=a.endObject();return a.requiredField(r,4),r}static createKernelTypeStrArgsEntry(a,r,i){return qr.startKernelTypeStrArgsEntry(a),qr.addKernelTypeStr(a,r),qr.addArgs(a,i),qr.endKernelTypeStrArgsEntry(a)}};e.KernelTypeStrArgsEntry=d}),B0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OpIdKernelTypeStrArgsEntry=void 0;var u=o(ke()),l=F0(),d=class Gr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsOpIdKernelTypeStrArgsEntry(a,r){return(r||new Gr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsOpIdKernelTypeStrArgsEntry(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Gr).__init(a.readInt32(a.position())+a.position(),a)}opId(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}kernelTypeStrArgs(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.KernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}kernelTypeStrArgsLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}static startOpIdKernelTypeStrArgsEntry(a){a.startObject(2)}static addOpId(a,r){a.addFieldOffset(0,r,0)}static addKernelTypeStrArgs(a,r){a.addFieldOffset(1,r,0)}static createKernelTypeStrArgsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startKernelTypeStrArgsVector(a,r){a.startVector(4,r,4)}static endOpIdKernelTypeStrArgsEntry(a){let r=a.endObject();return a.requiredField(r,4),r}static createOpIdKernelTypeStrArgsEntry(a,r,i){return Gr.startOpIdKernelTypeStrArgsEntry(a),Gr.addOpId(a,r),Gr.addKernelTypeStrArgs(a,i),Gr.endOpIdKernelTypeStrArgsEntry(a)}};e.OpIdKernelTypeStrArgsEntry=d}),L0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrResolver=void 0;var u=o(ke()),l=B0(),d=class Tn{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsKernelTypeStrResolver(a,r){return(r||new Tn).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsKernelTypeStrResolver(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Tn).__init(a.readInt32(a.position())+a.position(),a)}opKernelTypeStrArgs(a,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.OpIdKernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}opKernelTypeStrArgsLength(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__vector_len(this.bb_pos+a):0}static startKernelTypeStrResolver(a){a.startObject(1)}static addOpKernelTypeStrArgs(a,r){a.addFieldOffset(0,r,0)}static createOpKernelTypeStrArgsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startOpKernelTypeStrArgsVector(a,r){a.startVector(4,r,4)}static endKernelTypeStrResolver(a){return a.endObject()}static createKernelTypeStrResolver(a,r){return Tn.startKernelTypeStrResolver(a),Tn.addOpKernelTypeStrArgs(a,r),Tn.endKernelTypeStrResolver(a)}};e.KernelTypeStrResolver=d}),j0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(c,a);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[a]}}),Object.defineProperty(d,r,i)}:function(d,c,a,r){r===void 0&&(r=a),d[r]=c[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),o=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var a={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(a,c,r[i]);return n(a,c),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OperatorSetId=void 0;var u=o(ke()),l=class Wr{constructor(){this.bb=null,this.bb_pos=0}__init(c,a){return this.bb_pos=c,this.bb=a,this}static getRootAsOperatorSetId(c,a){return(a||new Wr).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsOperatorSetId(c,a){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(a||new Wr).__init(c.readInt32(c.position())+c.position(),c)}domain(c){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__string(this.bb_pos+a,c):null}version(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.readInt64(this.bb_pos+c):BigInt("0")}static startOperatorSetId(c){c.startObject(2)}static addDomain(c,a){c.addFieldOffset(0,a,0)}static addVersion(c,a){c.addFieldInt64(1,a,BigInt("0"))}static endOperatorSetId(c){return c.endObject()}static createOperatorSetId(c,a,r){return Wr.startOperatorSetId(c),Wr.addDomain(c,a),Wr.addVersion(c,r),Wr.endOperatorSetId(c)}};e.OperatorSetId=l}),U0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(c,a);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[a]}}),Object.defineProperty(d,r,i)}:function(d,c,a,r){r===void 0&&(r=a),d[r]=c[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),o=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var a={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(a,c,r[i]);return n(a,c),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.StringStringEntry=void 0;var u=o(ke()),l=class Hr{constructor(){this.bb=null,this.bb_pos=0}__init(c,a){return this.bb_pos=c,this.bb=a,this}static getRootAsStringStringEntry(c,a){return(a||new Hr).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsStringStringEntry(c,a){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(a||new Hr).__init(c.readInt32(c.position())+c.position(),c)}key(c){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__string(this.bb_pos+a,c):null}value(c){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__string(this.bb_pos+a,c):null}static startStringStringEntry(c){c.startObject(2)}static addKey(c,a){c.addFieldOffset(0,a,0)}static addValue(c,a){c.addFieldOffset(1,a,0)}static endStringStringEntry(c){return c.endObject()}static createStringStringEntry(c,a,r){return Hr.startStringStringEntry(c),Hr.addKey(c,a),Hr.addValue(c,r),Hr.endStringStringEntry(c)}};e.StringStringEntry=l}),V0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,i,s,p){p===void 0&&(p=s);var h=Object.getOwnPropertyDescriptor(i,s);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[s]}}),Object.defineProperty(r,p,h)}:function(r,i,s,p){p===void 0&&(p=s),r[p]=i[s]}),n=e&&e.__setModuleDefault||(Object.create?function(r,i){Object.defineProperty(r,"default",{enumerable:!0,value:i})}:function(r,i){r.default=i}),o=e&&e.__importStar||(function(){var r=function(i){return r=Object.getOwnPropertyNames||function(s){var p=[];for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(p[p.length]=h);return p},r(i)};return function(i){if(i&&i.__esModule)return i;var s={};if(i!=null)for(var p=r(i),h=0;h<p.length;h++)p[h]!=="default"&&t(s,i,p[h]);return n(s,i),s}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Model=void 0;var u=o(ke()),l=El(),d=j0(),c=U0(),a=class zu{constructor(){this.bb=null,this.bb_pos=0}__init(i,s){return this.bb_pos=i,this.bb=s,this}static getRootAsModel(i,s){return(s||new zu).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsModel(i,s){return i.setPosition(i.position()+u.SIZE_PREFIX_LENGTH),(s||new zu).__init(i.readInt32(i.position())+i.position(),i)}irVersion(){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}opsetImport(i,s){let p=this.bb.__offset(this.bb_pos,6);return p?(s||new d.OperatorSetId).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}opsetImportLength(){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__vector_len(this.bb_pos+i):0}producerName(i){let s=this.bb.__offset(this.bb_pos,8);return s?this.bb.__string(this.bb_pos+s,i):null}producerVersion(i){let s=this.bb.__offset(this.bb_pos,10);return s?this.bb.__string(this.bb_pos+s,i):null}domain(i){let s=this.bb.__offset(this.bb_pos,12);return s?this.bb.__string(this.bb_pos+s,i):null}modelVersion(){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}docString(i){let s=this.bb.__offset(this.bb_pos,16);return s?this.bb.__string(this.bb_pos+s,i):null}graph(i){let s=this.bb.__offset(this.bb_pos,18);return s?(i||new l.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}graphDocString(i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb_pos+s,i):null}metadataProps(i,s){let p=this.bb.__offset(this.bb_pos,22);return p?(s||new c.StringStringEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}metadataPropsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}static startModel(i){i.startObject(10)}static addIrVersion(i,s){i.addFieldInt64(0,s,BigInt("0"))}static addOpsetImport(i,s){i.addFieldOffset(1,s,0)}static createOpsetImportVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startOpsetImportVector(i,s){i.startVector(4,s,4)}static addProducerName(i,s){i.addFieldOffset(2,s,0)}static addProducerVersion(i,s){i.addFieldOffset(3,s,0)}static addDomain(i,s){i.addFieldOffset(4,s,0)}static addModelVersion(i,s){i.addFieldInt64(5,s,BigInt("0"))}static addDocString(i,s){i.addFieldOffset(6,s,0)}static addGraph(i,s){i.addFieldOffset(7,s,0)}static addGraphDocString(i,s){i.addFieldOffset(8,s,0)}static addMetadataProps(i,s){i.addFieldOffset(9,s,0)}static createMetadataPropsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startMetadataPropsVector(i,s){i.startVector(4,s,4)}static endModel(i){return i.endObject()}};e.Model=a}),BI=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,p)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.InferenceSession=void 0;var u=o(ke()),l=L0(),d=V0(),c=class Ru{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsInferenceSession(r,i){return(i||new Ru).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsInferenceSession(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Ru).__init(r.readInt32(r.position())+r.position(),r)}static bufferHasIdentifier(r){return r.__has_identifier("ORTM")}ortVersion(r){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,r):null}model(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new d.Model).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}kernelTypeStrResolver(r){let i=this.bb.__offset(this.bb_pos,10);return i?(r||new l.KernelTypeStrResolver).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startInferenceSession(r){r.startObject(4)}static addOrtVersion(r,i){r.addFieldOffset(0,i,0)}static addModel(r,i){r.addFieldOffset(1,i,0)}static addKernelTypeStrResolver(r,i){r.addFieldOffset(3,i,0)}static endInferenceSession(r){return r.endObject()}static finishInferenceSessionBuffer(r,i){r.finish(i,"ORTM")}static finishSizePrefixedInferenceSessionBuffer(r,i){r.finish(i,"ORTM",!0)}};e.InferenceSession=c}),LI,jI,Mu,Pt,UI,VI,qI,GI,WI,HI,KI,XI,q0,G0,ZI,YI,JI,QI,W0,eS,tS,rS,nS,iS,oS,aS,sS,uS,lS,dS,cS,pS,xo,H0,hS,K0,fS,mS=C(()=>{"use strict";LI=ce(u0()),jI=ce(f0()),Mu=ce(N0()),Pt=ce(m0()),UI=ce(z0()),VI=ce(FI()),qI=ce(M0()),GI=ce(R0()),WI=ce(A0()),HI=ce(E0()),KI=ce(O0()),XI=ce(y0()),q0=ce(El()),G0=ce(BI()),ZI=ce(F0()),YI=ce(L0()),JI=ce(I0()),QI=ce(V0()),W0=ce(b0()),eS=ce(_0()),tS=ce(g0()),rS=ce(w0()),nS=ce(B0()),iS=ce(j0()),oS=ce(v0()),aS=ce(x0()),sS=ce($0()),uS=ce(S0()),lS=ce(P0()),dS=ce(T0()),cS=ce(U0()),pS=ce(Lo()),xo=ce(Bo()),H0=ce(k0()),hS=ce(jo()),K0=ce(D0()),fS=ce(C0())}),Uo=C(()=>{"use strict";mS()}),gS=ne((e,t)=>{"use strict";t.exports=n;function n(o,u){for(var l=new Array(arguments.length-1),d=0,c=2,a=!0;c<arguments.length;)l[d++]=arguments[c++];return new Promise(function(r,i){l[d]=function(s){if(a)if(a=!1,s)i(s);else{for(var p=new Array(arguments.length-1),h=0;h<p.length;)p[h++]=arguments[h];r.apply(null,p)}};try{o.apply(u||null,l)}catch(s){a&&(a=!1,i(s))}})}}),bS=ne(e=>{"use strict";var t=e;t.length=function(d){var c=d.length;if(!c)return 0;for(var a=0;--c%4>1&&d.charAt(c)==="=";)++a;return Math.ceil(d.length*3)/4-a};var n=new Array(64),o=new Array(123);for(u=0;u<64;)o[n[u]=u<26?u+65:u<52?u+71:u<62?u-4:u-59|43]=u++;var u;t.encode=function(d,c,a){for(var r=null,i=[],s=0,p=0,h;c<a;){var m=d[c++];switch(p){case 0:i[s++]=n[m>>2],h=(m&3)<<4,p=1;break;case 1:i[s++]=n[h|m>>4],h=(m&15)<<2,p=2;break;case 2:i[s++]=n[h|m>>6],i[s++]=n[m&63],p=0;break}s>8191&&((r||(r=[])).push(String.fromCharCode.apply(String,i)),s=0)}return p&&(i[s++]=n[h],i[s++]=61,p===1&&(i[s++]=61)),r?(s&&r.push(String.fromCharCode.apply(String,i.slice(0,s))),r.join("")):String.fromCharCode.apply(String,i.slice(0,s))};var l="invalid encoding";t.decode=function(d,c,a){for(var r=a,i=0,s,p=0;p<d.length;){var h=d.charCodeAt(p++);if(h===61&&i>1)break;if((h=o[h])===void 0)throw Error(l);switch(i){case 0:s=h,i=1;break;case 1:c[a++]=s<<2|(h&48)>>4,s=h,i=2;break;case 2:c[a++]=(s&15)<<4|(h&60)>>2,s=h,i=3;break;case 3:c[a++]=(s&3)<<6|h,i=0;break}}if(i===1)throw Error(l);return a-r},t.test=function(d){return/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(d)}}),yS=ne((e,t)=>{"use strict";t.exports=n;function n(){this._listeners=Object.create(null)}n.prototype.on=function(o,u,l){return(this._listeners[o]||(this._listeners[o]=[])).push({fn:u,ctx:l||this}),this},n.prototype.off=function(o,u){if(o===void 0)this._listeners=Object.create(null);else if(u===void 0)this._listeners[o]=[];else{var l=this._listeners[o];if(!l)return this;for(var d=0;d<l.length;)l[d].fn===u?l.splice(d,1):++d}return this},n.prototype.emit=function(o){var u=this._listeners[o];if(u){for(var l=[],d=1;d<arguments.length;)l.push(arguments[d++]);for(d=0;d<u.length;)u[d].fn.apply(u[d++].ctx,l)}return this}}),_S=ne((e,t)=>{"use strict";t.exports=n(n);function n(c){return typeof Float32Array<"u"?(function(){var a=new Float32Array([-0]),r=new Uint8Array(a.buffer),i=r[3]===128;function s(b,x,w){a[0]=b,x[w]=r[0],x[w+1]=r[1],x[w+2]=r[2],x[w+3]=r[3]}function p(b,x,w){a[0]=b,x[w]=r[3],x[w+1]=r[2],x[w+2]=r[1],x[w+3]=r[0]}c.writeFloatLE=i?s:p,c.writeFloatBE=i?p:s;function h(b,x){return r[0]=b[x],r[1]=b[x+1],r[2]=b[x+2],r[3]=b[x+3],a[0]}function m(b,x){return r[3]=b[x],r[2]=b[x+1],r[1]=b[x+2],r[0]=b[x+3],a[0]}c.readFloatLE=i?h:m,c.readFloatBE=i?m:h})():(function(){function a(i,s,p,h){var m=s<0?1:0;if(m&&(s=-s),s===0)i(1/s>0?0:2147483648,p,h);else if(isNaN(s))i(2143289344,p,h);else if(s>34028234663852886e22)i((m<<31|2139095040)>>>0,p,h);else if(s<11754943508222875e-54)i((m<<31|Math.round(s/1401298464324817e-60))>>>0,p,h);else{var b=Math.floor(Math.log(s)/Math.LN2),x=Math.round(s*Math.pow(2,-b)*8388608)&8388607;i((m<<31|b+127<<23|x)>>>0,p,h)}}c.writeFloatLE=a.bind(null,o),c.writeFloatBE=a.bind(null,u);function r(i,s,p){var h=i(s,p),m=(h>>31)*2+1,b=h>>>23&255,x=h&8388607;return b===255?x?NaN:m*(1/0):b===0?m*1401298464324817e-60*x:m*Math.pow(2,b-150)*(x+8388608)}c.readFloatLE=r.bind(null,l),c.readFloatBE=r.bind(null,d)})(),typeof Float64Array<"u"?(function(){var a=new Float64Array([-0]),r=new Uint8Array(a.buffer),i=r[7]===128;function s(b,x,w){a[0]=b,x[w]=r[0],x[w+1]=r[1],x[w+2]=r[2],x[w+3]=r[3],x[w+4]=r[4],x[w+5]=r[5],x[w+6]=r[6],x[w+7]=r[7]}function p(b,x,w){a[0]=b,x[w]=r[7],x[w+1]=r[6],x[w+2]=r[5],x[w+3]=r[4],x[w+4]=r[3],x[w+5]=r[2],x[w+6]=r[1],x[w+7]=r[0]}c.writeDoubleLE=i?s:p,c.writeDoubleBE=i?p:s;function h(b,x){return r[0]=b[x],r[1]=b[x+1],r[2]=b[x+2],r[3]=b[x+3],r[4]=b[x+4],r[5]=b[x+5],r[6]=b[x+6],r[7]=b[x+7],a[0]}function m(b,x){return r[7]=b[x],r[6]=b[x+1],r[5]=b[x+2],r[4]=b[x+3],r[3]=b[x+4],r[2]=b[x+5],r[1]=b[x+6],r[0]=b[x+7],a[0]}c.readDoubleLE=i?h:m,c.readDoubleBE=i?m:h})():(function(){function a(i,s,p,h,m,b){var x=h<0?1:0;if(x&&(h=-h),h===0)i(0,m,b+s),i(1/h>0?0:2147483648,m,b+p);else if(isNaN(h))i(0,m,b+s),i(2146959360,m,b+p);else if(h>17976931348623157e292)i(0,m,b+s),i((x<<31|2146435072)>>>0,m,b+p);else{var w;if(h<22250738585072014e-324)w=h/5e-324,i(w>>>0,m,b+s),i((x<<31|w/4294967296)>>>0,m,b+p);else{var y=Math.floor(Math.log(h)/Math.LN2);y===1024&&(y=1023),w=h*Math.pow(2,-y),i(w*4503599627370496>>>0,m,b+s),i((x<<31|y+1023<<20|w*1048576&1048575)>>>0,m,b+p)}}}c.writeDoubleLE=a.bind(null,o,0,4),c.writeDoubleBE=a.bind(null,u,4,0);function r(i,s,p,h,m){var b=i(h,m+s),x=i(h,m+p),w=(x>>31)*2+1,y=x>>>20&2047,T=4294967296*(x&1048575)+b;return y===2047?T?NaN:w*(1/0):y===0?w*5e-324*T:w*Math.pow(2,y-1075)*(T+4503599627370496)}c.readDoubleLE=r.bind(null,l,0,4),c.readDoubleBE=r.bind(null,d,4,0)})(),c}function o(c,a,r){a[r]=c&255,a[r+1]=c>>>8&255,a[r+2]=c>>>16&255,a[r+3]=c>>>24}function u(c,a,r){a[r]=c>>>24,a[r+1]=c>>>16&255,a[r+2]=c>>>8&255,a[r+3]=c&255}function l(c,a){return(c[a]|c[a+1]<<8|c[a+2]<<16|c[a+3]<<24)>>>0}function d(c,a){return(c[a]<<24|c[a+1]<<16|c[a+2]<<8|c[a+3])>>>0}}),wS=ne((e,t)=>{"use strict";t.exports=n;function n(o){try{if(typeof _u!="function")return null;var u=_u(o);return u&&(u.length||Object.keys(u).length)?u:null}catch{return null}}}),vS=ne(e=>{"use strict";var t=e,n="\uFFFD";t.length=function(o){for(var u=0,l=0,d=0;d<o.length;++d)l=o.charCodeAt(d),l<128?u+=1:l<2048?u+=2:(l&64512)===55296&&(o.charCodeAt(d+1)&64512)===56320?(++d,u+=4):u+=3;return u},t.read=function(o,u,l){if(l-u<1)return"";for(var d="",c=u;c<l;){var a=o[c++];if(a<=127)d+=String.fromCharCode(a);else if(a>=192&&a<224){var r=(a&31)<<6|o[c++]&63;d+=r>=128?String.fromCharCode(r):n}else if(a>=224&&a<240){var i=(a&15)<<12|(o[c++]&63)<<6|o[c++]&63;d+=i>=2048?String.fromCharCode(i):n}else if(a>=240){var s=(a&7)<<18|(o[c++]&63)<<12|(o[c++]&63)<<6|o[c++]&63;s<65536||s>1114111?d+=n:(s-=65536,d+=String.fromCharCode(55296+(s>>10)),d+=String.fromCharCode(56320+(s&1023)))}}return d},t.write=function(o,u,l){for(var d=l,c,a,r=0;r<o.length;++r)c=o.charCodeAt(r),c<128?u[l++]=c:c<2048?(u[l++]=c>>6|192,u[l++]=c&63|128):(c&64512)===55296&&((a=o.charCodeAt(r+1))&64512)===56320?(c=65536+((c&1023)<<10)+(a&1023),++r,u[l++]=c>>18|240,u[l++]=c>>12&63|128,u[l++]=c>>6&63|128,u[l++]=c&63|128):(u[l++]=c>>12|224,u[l++]=c>>6&63|128,u[l++]=c&63|128);return l-d}}),xS=ne((e,t)=>{"use strict";t.exports=n;function n(o,u,l){var d=l||8192,c=d>>>1,a=null,r=d;return function(i){if(i<1||i>c)return o(i);r+i>d&&(a=o(d),r=0);var s=u.call(a,r,r+=i);return r&7&&(r=(r|7)+1),s}}}),$S=ne((e,t)=>{"use strict";t.exports=o;var n=ln();function o(c,a){this.lo=c>>>0,this.hi=a>>>0}var u=o.zero=new o(0,0);u.toNumber=function(){return 0},u.zzEncode=u.zzDecode=function(){return this},u.length=function(){return 1};var l=o.zeroHash="\0\0\0\0\0\0\0\0";o.fromNumber=function(c){if(c===0)return u;var a=c<0;a&&(c=-c);var r=c>>>0,i=(c-r)/4294967296>>>0;return a&&(i=~i>>>0,r=~r>>>0,++r>4294967295&&(r=0,++i>4294967295&&(i=0))),new o(r,i)},o.from=function(c){if(typeof c=="number")return o.fromNumber(c);if(n.isString(c))if(n.Long)c=n.Long.fromString(c);else return o.fromNumber(parseInt(c,10));return c.low||c.high?new o(c.low>>>0,c.high>>>0):u},o.prototype.toNumber=function(c){if(!c&&this.hi>>>31){var a=~this.lo+1>>>0,r=~this.hi>>>0;return a||(r=r+1>>>0),-(a+r*4294967296)}return this.lo+this.hi*4294967296},o.prototype.toLong=function(c){return n.Long?new n.Long(this.lo|0,this.hi|0,!!c):{low:this.lo|0,high:this.hi|0,unsigned:!!c}};var d=String.prototype.charCodeAt;o.fromHash=function(c){return c===l?u:new o((d.call(c,0)|d.call(c,1)<<8|d.call(c,2)<<16|d.call(c,3)<<24)>>>0,(d.call(c,4)|d.call(c,5)<<8|d.call(c,6)<<16|d.call(c,7)<<24)>>>0)},o.prototype.toHash=function(){return String.fromCharCode(this.lo&255,this.lo>>>8&255,this.lo>>>16&255,this.lo>>>24,this.hi&255,this.hi>>>8&255,this.hi>>>16&255,this.hi>>>24)},o.prototype.zzEncode=function(){var c=this.hi>>31;return this.hi=((this.hi<<1|this.lo>>>31)^c)>>>0,this.lo=(this.lo<<1^c)>>>0,this},o.prototype.zzDecode=function(){var c=-(this.lo&1);return this.lo=((this.lo>>>1|this.hi<<31)^c)>>>0,this.hi=(this.hi>>>1^c)>>>0,this},o.prototype.length=function(){var c=this.lo,a=(this.lo>>>28|this.hi<<4)>>>0,r=this.hi>>>24;return r===0?a===0?c<16384?c<128?1:2:c<2097152?3:4:a<16384?a<128?5:6:a<2097152?7:8:r<128?9:10}}),TS=ne((e,t)=>{(function(n,o){function u(l){return l.default||l}typeof define=="function"&&define.amd?define([],function(){var l={};return o(l),u(l)}):typeof e=="object"?(o(e),typeof t=="object"&&(t.exports=u(e))):(function(){var l={};o(l),n.Long=u(l)})()})(typeof globalThis<"u"?globalThis:typeof self<"u"?self:e,function(n){"use strict";Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o=null;try{o=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function u($,N,j){this.low=$|0,this.high=N|0,this.unsigned=!!j}u.prototype.__isLong__,Object.defineProperty(u.prototype,"__isLong__",{value:!0});function l($){return($&&$.__isLong__)===!0}function d($){var N=Math.clz32($&-$);return $?31-N:N}u.isLong=l;var c={},a={};function r($,N){var j,X,W;return N?($>>>=0,(W=0<=$&&$<256)&&(X=a[$],X)?X:(j=s($,0,!0),W&&(a[$]=j),j)):($|=0,(W=-128<=$&&$<128)&&(X=c[$],X)?X:(j=s($,$<0?-1:0,!1),W&&(c[$]=j),j))}u.fromInt=r;function i($,N){if(isNaN($))return N?P:O;if(N){if($<0)return P;if($>=y)return J}else{if($<=-T)return U;if($+1>=T)return q}return $<0?i(-$,N).neg():s($%w|0,$/w|0,N)}u.fromNumber=i;function s($,N,j){return new u($,N,j)}u.fromBits=s;var p=Math.pow;function h($,N,j){if($.length===0)throw Error("empty string");if(typeof N=="number"?(j=N,N=!1):N=!!N,$==="NaN"||$==="Infinity"||$==="+Infinity"||$==="-Infinity")return N?P:O;if(j=j||10,j<2||36<j)throw RangeError("radix");var X;if((X=$.indexOf("-"))>0)throw Error("interior hyphen");if(X===0)return h($.substring(1),N,j).neg();for(var W=i(p(j,8)),te=O,L=0;L<$.length;L+=8){var Q=Math.min(8,$.length-L),K=parseInt($.substring(L,L+Q),j);if(Q<8){var G=i(p(j,Q));te=te.mul(G).add(i(K))}else te=te.mul(W),te=te.add(i(K))}return te.unsigned=N,te}u.fromString=h;function m($,N){return typeof $=="number"?i($,N):typeof $=="string"?h($,N):s($.low,$.high,typeof N=="boolean"?N:$.unsigned)}u.fromValue=m;var b=65536,x=1<<24,w=b*b,y=w*w,T=y/2,I=r(x),O=r(0);u.ZERO=O;var P=r(0,!0);u.UZERO=P;var k=r(1);u.ONE=k;var S=r(1,!0);u.UONE=S;var B=r(-1);u.NEG_ONE=B;var q=s(-1,2147483647,!1);u.MAX_VALUE=q;var J=s(-1,-1,!0);u.MAX_UNSIGNED_VALUE=J;var U=s(0,-2147483648,!1);u.MIN_VALUE=U;var D=u.prototype;D.toInt=function(){return this.unsigned?this.low>>>0:this.low},D.toNumber=function(){return this.unsigned?(this.high>>>0)*w+(this.low>>>0):this.high*w+(this.low>>>0)},D.toString=function($){if($=$||10,$<2||36<$)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(U)){var N=i($),j=this.div(N),X=j.mul(N).sub(this);return j.toString($)+X.toInt().toString($)}else return"-"+this.neg().toString($);for(var W=i(p($,6),this.unsigned),te=this,L="";;){var Q=te.div(W),K=te.sub(Q.mul(W)).toInt()>>>0,G=K.toString($);if(te=Q,te.isZero())return G+L;for(;G.length<6;)G="0"+G;L=""+G+L}},D.getHighBits=function(){return this.high},D.getHighBitsUnsigned=function(){return this.high>>>0},D.getLowBits=function(){return this.low},D.getLowBitsUnsigned=function(){return this.low>>>0},D.getNumBitsAbs=function(){if(this.isNegative())return this.eq(U)?64:this.neg().getNumBitsAbs();for(var $=this.high!=0?this.high:this.low,N=31;N>0&&($&1<<N)==0;N--);return this.high!=0?N+33:N+1},D.isSafeInteger=function(){var $=this.high>>21;return $?this.unsigned?!1:$===-1&&!(this.low===0&&this.high===-2097152):!0},D.isZero=function(){return this.high===0&&this.low===0},D.eqz=D.isZero,D.isNegative=function(){return!this.unsigned&&this.high<0},D.isPositive=function(){return this.unsigned||this.high>=0},D.isOdd=function(){return(this.low&1)===1},D.isEven=function(){return(this.low&1)===0},D.equals=function($){return l($)||($=m($)),this.unsigned!==$.unsigned&&this.high>>>31===1&&$.high>>>31===1?!1:this.high===$.high&&this.low===$.low},D.eq=D.equals,D.notEquals=function($){return!this.eq($)},D.neq=D.notEquals,D.ne=D.notEquals,D.lessThan=function($){return this.comp($)<0},D.lt=D.lessThan,D.lessThanOrEqual=function($){return this.comp($)<=0},D.lte=D.lessThanOrEqual,D.le=D.lessThanOrEqual,D.greaterThan=function($){return this.comp($)>0},D.gt=D.greaterThan,D.greaterThanOrEqual=function($){return this.comp($)>=0},D.gte=D.greaterThanOrEqual,D.ge=D.greaterThanOrEqual,D.compare=function($){if(l($)||($=m($)),this.eq($))return 0;var N=this.isNegative(),j=$.isNegative();return N&&!j?-1:!N&&j?1:this.unsigned?$.high>>>0>this.high>>>0||$.high===this.high&&$.low>>>0>this.low>>>0?-1:1:this.sub($).isNegative()?-1:1},D.comp=D.compare,D.negate=function(){return!this.unsigned&&this.eq(U)?U:this.not().add(k)},D.neg=D.negate,D.add=function($){l($)||($=m($));var N=this.high>>>16,j=this.high&65535,X=this.low>>>16,W=this.low&65535,te=$.high>>>16,L=$.high&65535,Q=$.low>>>16,K=$.low&65535,G=0,be=0,we=0,ye=0;return ye+=W+K,we+=ye>>>16,ye&=65535,we+=X+Q,be+=we>>>16,we&=65535,be+=j+L,G+=be>>>16,be&=65535,G+=N+te,G&=65535,s(we<<16|ye,G<<16|be,this.unsigned)},D.subtract=function($){return l($)||($=m($)),this.add($.neg())},D.sub=D.subtract,D.multiply=function($){if(this.isZero())return this;if(l($)||($=m($)),o){var N=o.mul(this.low,this.high,$.low,$.high);return s(N,o.get_high(),this.unsigned)}if($.isZero())return this.unsigned?P:O;if(this.eq(U))return $.isOdd()?U:O;if($.eq(U))return this.isOdd()?U:O;if(this.isNegative())return $.isNegative()?this.neg().mul($.neg()):this.neg().mul($).neg();if($.isNegative())return this.mul($.neg()).neg();if(this.lt(I)&&$.lt(I))return i(this.toNumber()*$.toNumber(),this.unsigned);var j=this.high>>>16,X=this.high&65535,W=this.low>>>16,te=this.low&65535,L=$.high>>>16,Q=$.high&65535,K=$.low>>>16,G=$.low&65535,be=0,we=0,ye=0,Ve=0;return Ve+=te*G,ye+=Ve>>>16,Ve&=65535,ye+=W*G,we+=ye>>>16,ye&=65535,ye+=te*K,we+=ye>>>16,ye&=65535,we+=X*G,be+=we>>>16,we&=65535,we+=W*K,be+=we>>>16,we&=65535,we+=te*Q,be+=we>>>16,we&=65535,be+=j*G+X*K+W*Q+te*L,be&=65535,s(ye<<16|Ve,be<<16|we,this.unsigned)},D.mul=D.multiply,D.divide=function($){if(l($)||($=m($)),$.isZero())throw Error("division by zero");if(o){if(!this.unsigned&&this.high===-2147483648&&$.low===-1&&$.high===-1)return this;var N=(this.unsigned?o.div_u:o.div_s)(this.low,this.high,$.low,$.high);return s(N,o.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?P:O;var j,X,W;if(this.unsigned){if($.unsigned||($=$.toUnsigned()),$.gt(this))return P;if($.gt(this.shru(1)))return S;W=P}else{if(this.eq(U)){if($.eq(k)||$.eq(B))return U;if($.eq(U))return k;var te=this.shr(1);return j=te.div($).shl(1),j.eq(O)?$.isNegative()?k:B:(X=this.sub($.mul(j)),W=j.add(X.div($)),W)}else if($.eq(U))return this.unsigned?P:O;if(this.isNegative())return $.isNegative()?this.neg().div($.neg()):this.neg().div($).neg();if($.isNegative())return this.div($.neg()).neg();W=O}for(X=this;X.gte($);){j=Math.max(1,Math.floor(X.toNumber()/$.toNumber()));for(var L=Math.ceil(Math.log(j)/Math.LN2),Q=L<=48?1:p(2,L-48),K=i(j),G=K.mul($);G.isNegative()||G.gt(X);)j-=Q,K=i(j,this.unsigned),G=K.mul($);K.isZero()&&(K=k),W=W.add(K),X=X.sub(G)}return W},D.div=D.divide,D.modulo=function($){if(l($)||($=m($)),o){var N=(this.unsigned?o.rem_u:o.rem_s)(this.low,this.high,$.low,$.high);return s(N,o.get_high(),this.unsigned)}return this.sub(this.div($).mul($))},D.mod=D.modulo,D.rem=D.modulo,D.not=function(){return s(~this.low,~this.high,this.unsigned)},D.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},D.clz=D.countLeadingZeros,D.countTrailingZeros=function(){return this.low?d(this.low):d(this.high)+32},D.ctz=D.countTrailingZeros,D.and=function($){return l($)||($=m($)),s(this.low&$.low,this.high&$.high,this.unsigned)},D.or=function($){return l($)||($=m($)),s(this.low|$.low,this.high|$.high,this.unsigned)},D.xor=function($){return l($)||($=m($)),s(this.low^$.low,this.high^$.high,this.unsigned)},D.shiftLeft=function($){return l($)&&($=$.toInt()),($&=63)===0?this:$<32?s(this.low<<$,this.high<<$|this.low>>>32-$,this.unsigned):s(0,this.low<<$-32,this.unsigned)},D.shl=D.shiftLeft,D.shiftRight=function($){return l($)&&($=$.toInt()),($&=63)===0?this:$<32?s(this.low>>>$|this.high<<32-$,this.high>>$,this.unsigned):s(this.high>>$-32,this.high>=0?0:-1,this.unsigned)},D.shr=D.shiftRight,D.shiftRightUnsigned=function($){return l($)&&($=$.toInt()),($&=63)===0?this:$<32?s(this.low>>>$|this.high<<32-$,this.high>>>$,this.unsigned):$===32?s(this.high,0,this.unsigned):s(this.high>>>$-32,0,this.unsigned)},D.shru=D.shiftRightUnsigned,D.shr_u=D.shiftRightUnsigned,D.rotateLeft=function($){var N;return l($)&&($=$.toInt()),($&=63)===0?this:$===32?s(this.high,this.low,this.unsigned):$<32?(N=32-$,s(this.low<<$|this.high>>>N,this.high<<$|this.low>>>N,this.unsigned)):($-=32,N=32-$,s(this.high<<$|this.low>>>N,this.low<<$|this.high>>>N,this.unsigned))},D.rotl=D.rotateLeft,D.rotateRight=function($){var N;return l($)&&($=$.toInt()),($&=63)===0?this:$===32?s(this.high,this.low,this.unsigned):$<32?(N=32-$,s(this.high<<N|this.low>>>$,this.low<<N|this.high>>>$,this.unsigned)):($-=32,N=32-$,s(this.low<<N|this.high>>>$,this.high<<N|this.low>>>$,this.unsigned))},D.rotr=D.rotateRight,D.toSigned=function(){return this.unsigned?s(this.low,this.high,!1):this},D.toUnsigned=function(){return this.unsigned?this:s(this.low,this.high,!0)},D.toBytes=function($){return $?this.toBytesLE():this.toBytesBE()},D.toBytesLE=function(){var $=this.high,N=this.low;return[N&255,N>>>8&255,N>>>16&255,N>>>24,$&255,$>>>8&255,$>>>16&255,$>>>24]},D.toBytesBE=function(){var $=this.high,N=this.low;return[$>>>24,$>>>16&255,$>>>8&255,$&255,N>>>24,N>>>16&255,N>>>8&255,N&255]},u.fromBytes=function($,N,j){return j?u.fromBytesLE($,N):u.fromBytesBE($,N)},u.fromBytesLE=function($,N){return new u($[0]|$[1]<<8|$[2]<<16|$[3]<<24,$[4]|$[5]<<8|$[6]<<16|$[7]<<24,N)},u.fromBytesBE=function($,N){return new u($[4]<<24|$[5]<<16|$[6]<<8|$[7],$[0]<<24|$[1]<<16|$[2]<<8|$[3],N)},typeof BigInt=="function"&&(u.fromBigInt=function($,N){var j=Number(BigInt.asIntN(32,$)),X=Number(BigInt.asIntN(32,$>>BigInt(32)));return s(j,X,N)},u.fromValue=function($,N){return typeof $=="bigint"?u.fromBigInt($,N):m($,N)},D.toBigInt=function(){var $=BigInt(this.low>>>0),N=BigInt(this.unsigned?this.high>>>0:this.high);return N<<BigInt(32)|$});var oe=n.default=u})}),ln=ne(e=>{"use strict";var t=e;t.asPromise=gS(),t.base64=bS(),t.EventEmitter=yS(),t.float=_S(),t.inquire=wS(),t.utf8=vS(),t.pool=xS(),t.LongBits=$S();function n(l){return l==="__proto__"||l==="prototype"||l==="constructor"}t.isUnsafeProperty=n,t.isNode=!!(typeof global<"u"&&global&&global.process&&global.process.versions&&global.process.versions.node),t.global=t.isNode&&global||typeof window<"u"&&window||typeof self<"u"&&self||e,t.emptyArray=Object.freeze?Object.freeze([]):[],t.emptyObject=Object.freeze?Object.freeze({}):{},t.isInteger=Number.isInteger||function(l){return typeof l=="number"&&isFinite(l)&&Math.floor(l)===l},t.isString=function(l){return typeof l=="string"||l instanceof String},t.isObject=function(l){return l&&typeof l=="object"},t.isset=t.isSet=function(l,d){var c=l[d];return c!=null&&Object.hasOwnProperty.call(l,d)?typeof c!="object"||(Array.isArray(c)?c.length:Object.keys(c).length)>0:!1},t.Buffer=(function(){try{var l=t.global.Buffer;return l.prototype.utf8Write?l:null}catch{return null}})(),t._Buffer_from=null,t._Buffer_allocUnsafe=null,t.newBuffer=function(l){return typeof l=="number"?t.Buffer?t._Buffer_allocUnsafe(l):new t.Array(l):t.Buffer?t._Buffer_from(l):typeof Uint8Array>"u"?l:new Uint8Array(l)},t.Array=typeof Uint8Array<"u"?Uint8Array:Array,t.Long=t.global.dcodeIO&&t.global.dcodeIO.Long||t.global.Long||(function(){try{var l=TS();return l&&l.isLong?l:null}catch{return null}})(),t.key2Re=/^true|false|0|1$/,t.key32Re=/^-?(?:0|[1-9][0-9]*)$/,t.key64Re=/^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/,t.longToHash=function(l){return l?t.LongBits.from(l).toHash():t.LongBits.zeroHash},t.longFromHash=function(l,d){var c=t.LongBits.fromHash(l);return t.Long?t.Long.fromBits(c.lo,c.hi,d):c.toNumber(!!d)};function o(l){var d=typeof arguments[arguments.length-1]=="boolean",c=d?arguments.length-1:arguments.length;d=d&&arguments[arguments.length-1];for(var a=1;a<c;++a){var r=arguments[a];if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)!n(i[s])&&(l[i[s]]===void 0||!d)&&(l[i[s]]=r[i[s]])}return l}t.merge=o,t.nestingLimit=32,t.recursionLimit=100,t.makeProp=function(l,d){Object.defineProperty(l,d,{enumerable:!0,configurable:!0,writable:!0})},t.lcFirst=function(l){return l.charAt(0).toLowerCase()+l.substring(1)};function u(l){function d(c,a){if(!(this instanceof d))return new d(c,a);Object.defineProperty(this,"message",{get:function(){return c}}),Error.captureStackTrace?Error.captureStackTrace(this,d):Object.defineProperty(this,"stack",{value:new Error().stack||""}),a&&o(this,a)}return d.prototype=Object.create(Error.prototype,{constructor:{value:d,writable:!0,enumerable:!1,configurable:!0},name:{get:function(){return l},set:void 0,enumerable:!1,configurable:!0},toString:{value:function(){return this.name+": "+this.message},writable:!0,enumerable:!1,configurable:!0}}),d}t.newError=u,t.ProtocolError=u("ProtocolError"),t.oneOfGetter=function(l){for(var d={},c=0;c<l.length;++c)d[l[c]]=1;return function(){for(var a=Object.keys(this),r=a.length-1;r>-1;--r)if(d[a[r]]===1&&this[a[r]]!==void 0&&this[a[r]]!==null)return a[r]}},t.oneOfSetter=function(l){return function(d){for(var c=0;c<l.length;++c)l[c]!==d&&delete this[l[c]]}},t.toJSONOptions={longs:String,enums:String,bytes:String,json:!0},t._configure=function(){var l=t.Buffer;if(!l){t._Buffer_from=t._Buffer_allocUnsafe=null;return}t._Buffer_from=l.from!==Uint8Array.from&&l.from||function(d,c){return new l(d,c)},t._Buffer_allocUnsafe=l.allocUnsafe||function(d){return new l(d)}}}),X0=ne((e,t)=>{"use strict";t.exports=i;var n=ln(),o,u=n.LongBits,l=n.base64,d=n.utf8;function c(y,T,I){this.fn=y,this.len=T,this.next=void 0,this.val=I}function a(){}function r(y){this.head=y.head,this.tail=y.tail,this.len=y.len,this.next=y.states}function i(){this.len=0,this.head=new c(a,0,0),this.tail=this.head,this.states=null}var s=function(){return n.Buffer?function(){return(i.create=function(){return new o})()}:function(){return new i}};i.create=s(),i.alloc=function(y){return new n.Array(y)},n.Array!==Array&&(i.alloc=n.pool(i.alloc,n.Array.prototype.subarray)),i.prototype._push=function(y,T,I){return this.tail=this.tail.next=new c(y,T,I),this.len+=T,this};function p(y,T,I){T[I]=y&255}function h(y,T,I){for(;y>127;)T[I++]=y&127|128,y>>>=7;T[I]=y}function m(y,T){this.len=y,this.next=void 0,this.val=T}m.prototype=Object.create(c.prototype),m.prototype.fn=h,i.prototype.uint32=function(y){return this.len+=(this.tail=this.tail.next=new m((y=y>>>0)<128?1:y<16384?2:y<2097152?3:y<268435456?4:5,y)).len,this},i.prototype.int32=function(y){return(y|=0)<0?this._push(b,10,u.fromNumber(y)):this.uint32(y)},i.prototype.sint32=function(y){return this.uint32((y<<1^y>>31)>>>0)};function b(y,T,I){for(var O=y.lo,P=y.hi;P;)T[I++]=O&127|128,O=(O>>>7|P<<25)>>>0,P>>>=7;for(;O>127;)T[I++]=O&127|128,O=O>>>7;T[I++]=O}i.prototype.uint64=function(y){var T=u.from(y);return this._push(b,T.length(),T)},i.prototype.int64=i.prototype.uint64,i.prototype.sint64=function(y){var T=u.from(y).zzEncode();return this._push(b,T.length(),T)},i.prototype.bool=function(y){return this._push(p,1,y?1:0)};function x(y,T,I){T[I]=y&255,T[I+1]=y>>>8&255,T[I+2]=y>>>16&255,T[I+3]=y>>>24}i.prototype.fixed32=function(y){return this._push(x,4,y>>>0)},i.prototype.sfixed32=i.prototype.fixed32,i.prototype.fixed64=function(y){var T=u.from(y);return this._push(x,4,T.lo)._push(x,4,T.hi)},i.prototype.sfixed64=i.prototype.fixed64,i.prototype.float=function(y){return this._push(n.float.writeFloatLE,4,y)},i.prototype.double=function(y){return this._push(n.float.writeDoubleLE,8,y)};var w=n.Array.prototype.set?function(y,T,I){T.set(y,I)}:function(y,T,I){for(var O=0;O<y.length;++O)T[I+O]=y[O]};i.prototype.bytes=function(y){var T=y.length>>>0;if(!T)return this._push(p,1,0);if(n.isString(y)){var I=i.alloc(T=l.length(y));l.decode(y,I,0),y=I}return this.uint32(T)._push(w,T,y)},i.prototype.string=function(y){var T=d.length(y);return T?this.uint32(T)._push(d.write,T,y):this._push(p,1,0)},i.prototype.fork=function(){return this.states=new r(this),this.head=this.tail=new c(a,0,0),this.len=0,this},i.prototype.reset=function(){return this.states?(this.head=this.states.head,this.tail=this.states.tail,this.len=this.states.len,this.states=this.states.next):(this.head=this.tail=new c(a,0,0),this.len=0),this},i.prototype.ldelim=function(){var y=this.head,T=this.tail,I=this.len;return this.reset().uint32(I),I&&(this.tail.next=y.next,this.tail=T,this.len+=I),this},i.prototype.finish=function(){for(var y=this.head.next,T=this.constructor.alloc(this.len),I=0;y;)y.fn(y.val,T,I),I+=y.len,y=y.next;return T},i._configure=function(y){o=y,i.create=s(),o._configure()}}),IS=ne((e,t)=>{"use strict";t.exports=u;var n=X0();(u.prototype=Object.create(n.prototype)).constructor=u;var o=ln();function u(){n.call(this)}u._configure=function(){u.alloc=o._Buffer_allocUnsafe,u.writeBytesBuffer=o.Buffer&&o.Buffer.prototype instanceof Uint8Array&&o.Buffer.prototype.set.name==="set"?function(d,c,a){c.set(d,a)}:function(d,c,a){if(d.copy)d.copy(c,a,0,d.length);else for(var r=0;r<d.length;)c[a++]=d[r++]}},u.prototype.bytes=function(d){o.isString(d)&&(d=o._Buffer_from(d,"base64"));var c=d.length>>>0;return this.uint32(c),c&&this._push(u.writeBytesBuffer,c,d),this};function l(d,c,a){d.length<40?o.utf8.write(d,c,a):c.utf8Write?c.utf8Write(d,a):c.write(d,a)}u.prototype.string=function(d){var c=o.Buffer.byteLength(d);return this.uint32(c),c&&this._push(l,c,d),this},u._configure()}),Z0=ne((e,t)=>{"use strict";t.exports=c;var n=ln(),o,u=n.LongBits,l=n.utf8;function d(h,m){return RangeError("index out of range: "+h.pos+" + "+(m||1)+" > "+h.len)}function c(h){this.buf=h,this.pos=0,this.len=h.length}var a=typeof Uint8Array<"u"?function(h){if(h instanceof Uint8Array||Array.isArray(h))return new c(h);throw Error("illegal buffer")}:function(h){if(Array.isArray(h))return new c(h);throw Error("illegal buffer")},r=function(){return n.Buffer?function(h){return(c.create=function(m){return n.Buffer.isBuffer(m)?new o(m):a(m)})(h)}:a};c.create=r(),c.prototype._slice=n.Array.prototype.subarray||n.Array.prototype.slice,c.prototype.uint32=(function(){var h=4294967295;return function(){if(h=(this.buf[this.pos]&127)>>>0,this.buf[this.pos++]<128||(h=(h|(this.buf[this.pos]&127)<<7)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<14)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<21)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&15)<<28)>>>0,this.buf[this.pos++]<128))return h;if((this.pos+=5)>this.len)throw this.pos=this.len,d(this,10);return h}})(),c.prototype.int32=function(){return this.uint32()|0},c.prototype.sint32=function(){var h=this.uint32();return h>>>1^-(h&1)|0};function i(){var h=new u(0,0),m=0;if(this.len-this.pos>4){for(;m<4;++m)if(h.lo=(h.lo|(this.buf[this.pos]&127)<<m*7)>>>0,this.buf[this.pos++]<128)return h;if(h.lo=(h.lo|(this.buf[this.pos]&127)<<28)>>>0,h.hi=(h.hi|(this.buf[this.pos]&127)>>4)>>>0,this.buf[this.pos++]<128)return h;m=0}else{for(;m<3;++m){if(this.pos>=this.len)throw d(this);if(h.lo=(h.lo|(this.buf[this.pos]&127)<<m*7)>>>0,this.buf[this.pos++]<128)return h}return h.lo=(h.lo|(this.buf[this.pos++]&127)<<m*7)>>>0,h}if(this.len-this.pos>4){for(;m<5;++m)if(h.hi=(h.hi|(this.buf[this.pos]&127)<<m*7+3)>>>0,this.buf[this.pos++]<128)return h}else for(;m<5;++m){if(this.pos>=this.len)throw d(this);if(h.hi=(h.hi|(this.buf[this.pos]&127)<<m*7+3)>>>0,this.buf[this.pos++]<128)return h}throw Error("invalid varint encoding")}c.prototype.bool=function(){return this.uint32()!==0};function s(h,m){return(h[m-4]|h[m-3]<<8|h[m-2]<<16|h[m-1]<<24)>>>0}c.prototype.fixed32=function(){if(this.pos+4>this.len)throw d(this,4);return s(this.buf,this.pos+=4)},c.prototype.sfixed32=function(){if(this.pos+4>this.len)throw d(this,4);return s(this.buf,this.pos+=4)|0};function p(){if(this.pos+8>this.len)throw d(this,8);return new u(s(this.buf,this.pos+=4),s(this.buf,this.pos+=4))}c.prototype.float=function(){if(this.pos+4>this.len)throw d(this,4);var h=n.float.readFloatLE(this.buf,this.pos);return this.pos+=4,h},c.prototype.double=function(){if(this.pos+8>this.len)throw d(this,4);var h=n.float.readDoubleLE(this.buf,this.pos);return this.pos+=8,h},c.prototype.bytes=function(){var h=this.uint32(),m=this.pos,b=this.pos+h;if(b>this.len)throw d(this,h);if(this.pos+=h,Array.isArray(this.buf))return this.buf.slice(m,b);if(m===b){var x=n.Buffer;return x?x.alloc(0):new this.buf.constructor(0)}return this._slice.call(this.buf,m,b)},c.prototype.string=function(){var h=this.bytes();return l.read(h,0,h.length)},c.prototype.skip=function(h){if(typeof h=="number"){if(this.pos+h>this.len)throw d(this,h);this.pos+=h}else do if(this.pos>=this.len)throw d(this);while(this.buf[this.pos++]&128);return this},c.recursionLimit=n.recursionLimit,c.prototype.skipType=function(h,m){if(m===void 0&&(m=0),m>c.recursionLimit)throw Error("maximum nesting depth exceeded");switch(h){case 0:this.skip();break;case 1:this.skip(8);break;case 2:this.skip(this.uint32());break;case 3:for(;(h=this.uint32()&7)!==4;)this.skipType(h,m+1);break;case 5:this.skip(4);break;default:throw Error("invalid wire type "+h+" at offset "+this.pos)}return this},c._configure=function(h){o=h,c.create=r(),o._configure();var m=n.Long?"toLong":"toNumber";n.merge(c.prototype,{int64:function(){return i.call(this)[m](!1)},uint64:function(){return i.call(this)[m](!0)},sint64:function(){return i.call(this).zzDecode()[m](!1)},fixed64:function(){return p.call(this)[m](!0)},sfixed64:function(){return p.call(this)[m](!1)}})}}),SS=ne((e,t)=>{"use strict";t.exports=u;var n=Z0();(u.prototype=Object.create(n.prototype)).constructor=u;var o=ln();function u(l){n.call(this,l)}u._configure=function(){o.Buffer&&(u.prototype._slice=o.Buffer.prototype.slice)},u.prototype.string=function(){var l=this.uint32();return this.buf.utf8Slice?this.buf.utf8Slice(this.pos,this.pos=Math.min(this.pos+l,this.len)):this.buf.toString("utf-8",this.pos,this.pos=Math.min(this.pos+l,this.len))},u._configure()}),OS=ne((e,t)=>{"use strict";t.exports=o;var n=ln();(o.prototype=Object.create(n.EventEmitter.prototype)).constructor=o;function o(u,l,d){if(typeof u!="function")throw TypeError("rpcImpl must be a function");n.EventEmitter.call(this),this.rpcImpl=u,this.requestDelimited=!!l,this.responseDelimited=!!d}o.prototype.rpcCall=function u(l,d,c,a,r){if(!a)throw TypeError("request must be specified");var i=this;if(!r)return n.asPromise(u,i,l,d,c,a);if(!i.rpcImpl){setTimeout(function(){r(Error("already ended"))},0);return}try{return i.rpcImpl(l,d[i.requestDelimited?"encodeDelimited":"encode"](a).finish(),function(s,p){if(s)return i.emit("error",s,l),r(s);if(p===null){i.end(!0);return}if(!(p instanceof c))try{p=c[i.responseDelimited?"decodeDelimited":"decode"](p)}catch(h){return i.emit("error",h,l),r(h)}return i.emit("data",p,l),r(null,p)})}catch(s){i.emit("error",s,l),setTimeout(function(){r(s)},0);return}},o.prototype.end=function(u){return this.rpcImpl&&(u||this.rpcImpl(null,null,null),this.rpcImpl=null,this.emit("end").off()),this}}),ES=ne(e=>{"use strict";var t=e;t.Service=OS()}),AS=ne((e,t)=>{"use strict";t.exports=Object.create(null)}),PS=ne(e=>{"use strict";var t=e;t.build="minimal",t.Writer=X0(),t.BufferWriter=IS(),t.Reader=Z0(),t.BufferReader=SS(),t.util=ln(),t.rpc=ES(),t.roots=AS(),t.configure=n;function n(){t.util._configure(),t.Writer._configure(t.BufferWriter),t.Reader._configure(t.BufferReader)}n()}),kS=ne((e,t)=>{"use strict";t.exports=PS()}),Ai=ne((e,t)=>{"use strict";var n=kS(),o=n.Reader,u=n.Writer,l=n.util,d=n.roots.default||(n.roots.default={});d.onnx=(function(){var c={};return c.Version=(function(){var a={},r=Object.create(a);return r[a[0]="_START_VERSION"]=0,r[a[1]="IR_VERSION_2017_10_10"]=1,r[a[2]="IR_VERSION_2017_10_30"]=2,r[a[3]="IR_VERSION_2017_11_3"]=3,r[a[4]="IR_VERSION_2019_1_22"]=4,r[a[5]="IR_VERSION_2019_3_18"]=5,r[a[6]="IR_VERSION_2019_9_19"]=6,r[a[7]="IR_VERSION_2020_5_8"]=7,r[a[8]="IR_VERSION_2021_7_30"]=8,r[a[9]="IR_VERSION"]=9,r})(),c.AttributeProto=(function(){function a(r){if(this.floats=[],this.ints=[],this.strings=[],this.tensors=[],this.graphs=[],this.sparseTensors=[],this.typeProtos=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.name="",a.prototype.refAttrName="",a.prototype.docString="",a.prototype.type=0,a.prototype.f=0,a.prototype.i=l.Long?l.Long.fromBits(0,0,!1):0,a.prototype.s=l.newBuffer([]),a.prototype.t=null,a.prototype.g=null,a.prototype.sparseTensor=null,a.prototype.tp=null,a.prototype.floats=l.emptyArray,a.prototype.ints=l.emptyArray,a.prototype.strings=l.emptyArray,a.prototype.tensors=l.emptyArray,a.prototype.graphs=l.emptyArray,a.prototype.sparseTensors=l.emptyArray,a.prototype.typeProtos=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.f!=null&&Object.hasOwnProperty.call(r,"f")&&i.uint32(21).float(r.f),r.i!=null&&Object.hasOwnProperty.call(r,"i")&&i.uint32(24).int64(r.i),r.s!=null&&Object.hasOwnProperty.call(r,"s")&&i.uint32(34).bytes(r.s),r.t!=null&&Object.hasOwnProperty.call(r,"t")&&d.onnx.TensorProto.encode(r.t,i.uint32(42).fork()).ldelim(),r.g!=null&&Object.hasOwnProperty.call(r,"g")&&d.onnx.GraphProto.encode(r.g,i.uint32(50).fork()).ldelim(),r.floats!=null&&r.floats.length){i.uint32(58).fork();for(var s=0;s<r.floats.length;++s)i.float(r.floats[s]);i.ldelim()}if(r.ints!=null&&r.ints.length){i.uint32(66).fork();for(var s=0;s<r.ints.length;++s)i.int64(r.ints[s]);i.ldelim()}if(r.strings!=null&&r.strings.length)for(var s=0;s<r.strings.length;++s)i.uint32(74).bytes(r.strings[s]);if(r.tensors!=null&&r.tensors.length)for(var s=0;s<r.tensors.length;++s)d.onnx.TensorProto.encode(r.tensors[s],i.uint32(82).fork()).ldelim();if(r.graphs!=null&&r.graphs.length)for(var s=0;s<r.graphs.length;++s)d.onnx.GraphProto.encode(r.graphs[s],i.uint32(90).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(106).string(r.docString),r.tp!=null&&Object.hasOwnProperty.call(r,"tp")&&d.onnx.TypeProto.encode(r.tp,i.uint32(114).fork()).ldelim(),r.typeProtos!=null&&r.typeProtos.length)for(var s=0;s<r.typeProtos.length;++s)d.onnx.TypeProto.encode(r.typeProtos[s],i.uint32(122).fork()).ldelim();if(r.type!=null&&Object.hasOwnProperty.call(r,"type")&&i.uint32(160).int32(r.type),r.refAttrName!=null&&Object.hasOwnProperty.call(r,"refAttrName")&&i.uint32(170).string(r.refAttrName),r.sparseTensor!=null&&Object.hasOwnProperty.call(r,"sparseTensor")&&d.onnx.SparseTensorProto.encode(r.sparseTensor,i.uint32(178).fork()).ldelim(),r.sparseTensors!=null&&r.sparseTensors.length)for(var s=0;s<r.sparseTensors.length;++s)d.onnx.SparseTensorProto.encode(r.sparseTensors[s],i.uint32(186).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.AttributeProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.name=r.string();break}case 21:{p.refAttrName=r.string();break}case 13:{p.docString=r.string();break}case 20:{p.type=r.int32();break}case 2:{p.f=r.float();break}case 3:{p.i=r.int64();break}case 4:{p.s=r.bytes();break}case 5:{p.t=d.onnx.TensorProto.decode(r,r.uint32());break}case 6:{p.g=d.onnx.GraphProto.decode(r,r.uint32());break}case 22:{p.sparseTensor=d.onnx.SparseTensorProto.decode(r,r.uint32());break}case 14:{p.tp=d.onnx.TypeProto.decode(r,r.uint32());break}case 7:{if(p.floats&&p.floats.length||(p.floats=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.floats.push(r.float());else p.floats.push(r.float());break}case 8:{if(p.ints&&p.ints.length||(p.ints=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.ints.push(r.int64());else p.ints.push(r.int64());break}case 9:{p.strings&&p.strings.length||(p.strings=[]),p.strings.push(r.bytes());break}case 10:{p.tensors&&p.tensors.length||(p.tensors=[]),p.tensors.push(d.onnx.TensorProto.decode(r,r.uint32()));break}case 11:{p.graphs&&p.graphs.length||(p.graphs=[]),p.graphs.push(d.onnx.GraphProto.decode(r,r.uint32()));break}case 23:{p.sparseTensors&&p.sparseTensors.length||(p.sparseTensors=[]),p.sparseTensors.push(d.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 15:{p.typeProtos&&p.typeProtos.length||(p.typeProtos=[]),p.typeProtos.push(d.onnx.TypeProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&!l.isString(r.refAttrName))return"refAttrName: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.type!=null&&r.hasOwnProperty("type"))switch(r.type){default:return"type: enum value expected";case 0:case 1:case 2:case 3:case 4:case 5:case 11:case 13:case 6:case 7:case 8:case 9:case 10:case 12:case 14:break}if(r.f!=null&&r.hasOwnProperty("f")&&typeof r.f!="number")return"f: number expected";if(r.i!=null&&r.hasOwnProperty("i")&&!l.isInteger(r.i)&&!(r.i&&l.isInteger(r.i.low)&&l.isInteger(r.i.high)))return"i: integer|Long expected";if(r.s!=null&&r.hasOwnProperty("s")&&!(r.s&&typeof r.s.length=="number"||l.isString(r.s)))return"s: buffer expected";if(r.t!=null&&r.hasOwnProperty("t")){var i=d.onnx.TensorProto.verify(r.t);if(i)return"t."+i}if(r.g!=null&&r.hasOwnProperty("g")){var i=d.onnx.GraphProto.verify(r.g);if(i)return"g."+i}if(r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")){var i=d.onnx.SparseTensorProto.verify(r.sparseTensor);if(i)return"sparseTensor."+i}if(r.tp!=null&&r.hasOwnProperty("tp")){var i=d.onnx.TypeProto.verify(r.tp);if(i)return"tp."+i}if(r.floats!=null&&r.hasOwnProperty("floats")){if(!Array.isArray(r.floats))return"floats: array expected";for(var s=0;s<r.floats.length;++s)if(typeof r.floats[s]!="number")return"floats: number[] expected"}if(r.ints!=null&&r.hasOwnProperty("ints")){if(!Array.isArray(r.ints))return"ints: array expected";for(var s=0;s<r.ints.length;++s)if(!l.isInteger(r.ints[s])&&!(r.ints[s]&&l.isInteger(r.ints[s].low)&&l.isInteger(r.ints[s].high)))return"ints: integer|Long[] expected"}if(r.strings!=null&&r.hasOwnProperty("strings")){if(!Array.isArray(r.strings))return"strings: array expected";for(var s=0;s<r.strings.length;++s)if(!(r.strings[s]&&typeof r.strings[s].length=="number"||l.isString(r.strings[s])))return"strings: buffer[] expected"}if(r.tensors!=null&&r.hasOwnProperty("tensors")){if(!Array.isArray(r.tensors))return"tensors: array expected";for(var s=0;s<r.tensors.length;++s){var i=d.onnx.TensorProto.verify(r.tensors[s]);if(i)return"tensors."+i}}if(r.graphs!=null&&r.hasOwnProperty("graphs")){if(!Array.isArray(r.graphs))return"graphs: array expected";for(var s=0;s<r.graphs.length;++s){var i=d.onnx.GraphProto.verify(r.graphs[s]);if(i)return"graphs."+i}}if(r.sparseTensors!=null&&r.hasOwnProperty("sparseTensors")){if(!Array.isArray(r.sparseTensors))return"sparseTensors: array expected";for(var s=0;s<r.sparseTensors.length;++s){var i=d.onnx.SparseTensorProto.verify(r.sparseTensors[s]);if(i)return"sparseTensors."+i}}if(r.typeProtos!=null&&r.hasOwnProperty("typeProtos")){if(!Array.isArray(r.typeProtos))return"typeProtos: array expected";for(var s=0;s<r.typeProtos.length;++s){var i=d.onnx.TypeProto.verify(r.typeProtos[s]);if(i)return"typeProtos."+i}}return null},a.fromObject=function(r){if(r instanceof d.onnx.AttributeProto)return r;var i=new d.onnx.AttributeProto;switch(r.name!=null&&(i.name=String(r.name)),r.refAttrName!=null&&(i.refAttrName=String(r.refAttrName)),r.docString!=null&&(i.docString=String(r.docString)),r.type){default:if(typeof r.type=="number"){i.type=r.type;break}break;case"UNDEFINED":case 0:i.type=0;break;case"FLOAT":case 1:i.type=1;break;case"INT":case 2:i.type=2;break;case"STRING":case 3:i.type=3;break;case"TENSOR":case 4:i.type=4;break;case"GRAPH":case 5:i.type=5;break;case"SPARSE_TENSOR":case 11:i.type=11;break;case"TYPE_PROTO":case 13:i.type=13;break;case"FLOATS":case 6:i.type=6;break;case"INTS":case 7:i.type=7;break;case"STRINGS":case 8:i.type=8;break;case"TENSORS":case 9:i.type=9;break;case"GRAPHS":case 10:i.type=10;break;case"SPARSE_TENSORS":case 12:i.type=12;break;case"TYPE_PROTOS":case 14:i.type=14;break}if(r.f!=null&&(i.f=Number(r.f)),r.i!=null&&(l.Long?(i.i=l.Long.fromValue(r.i)).unsigned=!1:typeof r.i=="string"?i.i=parseInt(r.i,10):typeof r.i=="number"?i.i=r.i:typeof r.i=="object"&&(i.i=new l.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber())),r.s!=null&&(typeof r.s=="string"?l.base64.decode(r.s,i.s=l.newBuffer(l.base64.length(r.s)),0):r.s.length>=0&&(i.s=r.s)),r.t!=null){if(typeof r.t!="object")throw TypeError(".onnx.AttributeProto.t: object expected");i.t=d.onnx.TensorProto.fromObject(r.t)}if(r.g!=null){if(typeof r.g!="object")throw TypeError(".onnx.AttributeProto.g: object expected");i.g=d.onnx.GraphProto.fromObject(r.g)}if(r.sparseTensor!=null){if(typeof r.sparseTensor!="object")throw TypeError(".onnx.AttributeProto.sparseTensor: object expected");i.sparseTensor=d.onnx.SparseTensorProto.fromObject(r.sparseTensor)}if(r.tp!=null){if(typeof r.tp!="object")throw TypeError(".onnx.AttributeProto.tp: object expected");i.tp=d.onnx.TypeProto.fromObject(r.tp)}if(r.floats){if(!Array.isArray(r.floats))throw TypeError(".onnx.AttributeProto.floats: array expected");i.floats=[];for(var s=0;s<r.floats.length;++s)i.floats[s]=Number(r.floats[s])}if(r.ints){if(!Array.isArray(r.ints))throw TypeError(".onnx.AttributeProto.ints: array expected");i.ints=[];for(var s=0;s<r.ints.length;++s)l.Long?(i.ints[s]=l.Long.fromValue(r.ints[s])).unsigned=!1:typeof r.ints[s]=="string"?i.ints[s]=parseInt(r.ints[s],10):typeof r.ints[s]=="number"?i.ints[s]=r.ints[s]:typeof r.ints[s]=="object"&&(i.ints[s]=new l.LongBits(r.ints[s].low>>>0,r.ints[s].high>>>0).toNumber())}if(r.strings){if(!Array.isArray(r.strings))throw TypeError(".onnx.AttributeProto.strings: array expected");i.strings=[];for(var s=0;s<r.strings.length;++s)typeof r.strings[s]=="string"?l.base64.decode(r.strings[s],i.strings[s]=l.newBuffer(l.base64.length(r.strings[s])),0):r.strings[s].length>=0&&(i.strings[s]=r.strings[s])}if(r.tensors){if(!Array.isArray(r.tensors))throw TypeError(".onnx.AttributeProto.tensors: array expected");i.tensors=[];for(var s=0;s<r.tensors.length;++s){if(typeof r.tensors[s]!="object")throw TypeError(".onnx.AttributeProto.tensors: object expected");i.tensors[s]=d.onnx.TensorProto.fromObject(r.tensors[s])}}if(r.graphs){if(!Array.isArray(r.graphs))throw TypeError(".onnx.AttributeProto.graphs: array expected");i.graphs=[];for(var s=0;s<r.graphs.length;++s){if(typeof r.graphs[s]!="object")throw TypeError(".onnx.AttributeProto.graphs: object expected");i.graphs[s]=d.onnx.GraphProto.fromObject(r.graphs[s])}}if(r.sparseTensors){if(!Array.isArray(r.sparseTensors))throw TypeError(".onnx.AttributeProto.sparseTensors: array expected");i.sparseTensors=[];for(var s=0;s<r.sparseTensors.length;++s){if(typeof r.sparseTensors[s]!="object")throw TypeError(".onnx.AttributeProto.sparseTensors: object expected");i.sparseTensors[s]=d.onnx.SparseTensorProto.fromObject(r.sparseTensors[s])}}if(r.typeProtos){if(!Array.isArray(r.typeProtos))throw TypeError(".onnx.AttributeProto.typeProtos: array expected");i.typeProtos=[];for(var s=0;s<r.typeProtos.length;++s){if(typeof r.typeProtos[s]!="object")throw TypeError(".onnx.AttributeProto.typeProtos: object expected");i.typeProtos[s]=d.onnx.TypeProto.fromObject(r.typeProtos[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.floats=[],s.ints=[],s.strings=[],s.tensors=[],s.graphs=[],s.typeProtos=[],s.sparseTensors=[]),i.defaults){if(s.name="",s.f=0,l.Long){var p=new l.Long(0,0,!1);s.i=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.i=i.longs===String?"0":0;i.bytes===String?s.s="":(s.s=[],i.bytes!==Array&&(s.s=l.newBuffer(s.s))),s.t=null,s.g=null,s.docString="",s.tp=null,s.type=i.enums===String?"UNDEFINED":0,s.refAttrName="",s.sparseTensor=null}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.f!=null&&r.hasOwnProperty("f")&&(s.f=i.json&&!isFinite(r.f)?String(r.f):r.f),r.i!=null&&r.hasOwnProperty("i")&&(typeof r.i=="number"?s.i=i.longs===String?String(r.i):r.i:s.i=i.longs===String?l.Long.prototype.toString.call(r.i):i.longs===Number?new l.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber():r.i),r.s!=null&&r.hasOwnProperty("s")&&(s.s=i.bytes===String?l.base64.encode(r.s,0,r.s.length):i.bytes===Array?Array.prototype.slice.call(r.s):r.s),r.t!=null&&r.hasOwnProperty("t")&&(s.t=d.onnx.TensorProto.toObject(r.t,i)),r.g!=null&&r.hasOwnProperty("g")&&(s.g=d.onnx.GraphProto.toObject(r.g,i)),r.floats&&r.floats.length){s.floats=[];for(var h=0;h<r.floats.length;++h)s.floats[h]=i.json&&!isFinite(r.floats[h])?String(r.floats[h]):r.floats[h]}if(r.ints&&r.ints.length){s.ints=[];for(var h=0;h<r.ints.length;++h)typeof r.ints[h]=="number"?s.ints[h]=i.longs===String?String(r.ints[h]):r.ints[h]:s.ints[h]=i.longs===String?l.Long.prototype.toString.call(r.ints[h]):i.longs===Number?new l.LongBits(r.ints[h].low>>>0,r.ints[h].high>>>0).toNumber():r.ints[h]}if(r.strings&&r.strings.length){s.strings=[];for(var h=0;h<r.strings.length;++h)s.strings[h]=i.bytes===String?l.base64.encode(r.strings[h],0,r.strings[h].length):i.bytes===Array?Array.prototype.slice.call(r.strings[h]):r.strings[h]}if(r.tensors&&r.tensors.length){s.tensors=[];for(var h=0;h<r.tensors.length;++h)s.tensors[h]=d.onnx.TensorProto.toObject(r.tensors[h],i)}if(r.graphs&&r.graphs.length){s.graphs=[];for(var h=0;h<r.graphs.length;++h)s.graphs[h]=d.onnx.GraphProto.toObject(r.graphs[h],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.tp!=null&&r.hasOwnProperty("tp")&&(s.tp=d.onnx.TypeProto.toObject(r.tp,i)),r.typeProtos&&r.typeProtos.length){s.typeProtos=[];for(var h=0;h<r.typeProtos.length;++h)s.typeProtos[h]=d.onnx.TypeProto.toObject(r.typeProtos[h],i)}if(r.type!=null&&r.hasOwnProperty("type")&&(s.type=i.enums===String?d.onnx.AttributeProto.AttributeType[r.type]===void 0?r.type:d.onnx.AttributeProto.AttributeType[r.type]:r.type),r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&(s.refAttrName=r.refAttrName),r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")&&(s.sparseTensor=d.onnx.SparseTensorProto.toObject(r.sparseTensor,i)),r.sparseTensors&&r.sparseTensors.length){s.sparseTensors=[];for(var h=0;h<r.sparseTensors.length;++h)s.sparseTensors[h]=d.onnx.SparseTensorProto.toObject(r.sparseTensors[h],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.AttributeProto"},a.AttributeType=(function(){var r={},i=Object.create(r);return i[r[0]="UNDEFINED"]=0,i[r[1]="FLOAT"]=1,i[r[2]="INT"]=2,i[r[3]="STRING"]=3,i[r[4]="TENSOR"]=4,i[r[5]="GRAPH"]=5,i[r[11]="SPARSE_TENSOR"]=11,i[r[13]="TYPE_PROTO"]=13,i[r[6]="FLOATS"]=6,i[r[7]="INTS"]=7,i[r[8]="STRINGS"]=8,i[r[9]="TENSORS"]=9,i[r[10]="GRAPHS"]=10,i[r[12]="SPARSE_TENSORS"]=12,i[r[14]="TYPE_PROTOS"]=14,i})(),a})(),c.ValueInfoProto=(function(){function a(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.name="",a.prototype.type=null,a.prototype.docString="",a.create=function(r){return new a(r)},a.encode=function(r,i){return i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.type!=null&&Object.hasOwnProperty.call(r,"type")&&d.onnx.TypeProto.encode(r.type,i.uint32(18).fork()).ldelim(),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(26).string(r.docString),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.ValueInfoProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.name=r.string();break}case 2:{p.type=d.onnx.TypeProto.decode(r,r.uint32());break}case 3:{p.docString=r.string();break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.type!=null&&r.hasOwnProperty("type")){var i=d.onnx.TypeProto.verify(r.type);if(i)return"type."+i}return r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString)?"docString: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.ValueInfoProto)return r;var i=new d.onnx.ValueInfoProto;if(r.name!=null&&(i.name=String(r.name)),r.type!=null){if(typeof r.type!="object")throw TypeError(".onnx.ValueInfoProto.type: object expected");i.type=d.onnx.TypeProto.fromObject(r.type)}return r.docString!=null&&(i.docString=String(r.docString)),i},a.toObject=function(r,i){i||(i={});var s={};return i.defaults&&(s.name="",s.type=null,s.docString=""),r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.type!=null&&r.hasOwnProperty("type")&&(s.type=d.onnx.TypeProto.toObject(r.type,i)),r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ValueInfoProto"},a})(),c.NodeProto=(function(){function a(r){if(this.input=[],this.output=[],this.attribute=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.input=l.emptyArray,a.prototype.output=l.emptyArray,a.prototype.name="",a.prototype.opType="",a.prototype.domain="",a.prototype.attribute=l.emptyArray,a.prototype.docString="",a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)i.uint32(10).string(r.input[s]);if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)i.uint32(18).string(r.output[s]);if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(26).string(r.name),r.opType!=null&&Object.hasOwnProperty.call(r,"opType")&&i.uint32(34).string(r.opType),r.attribute!=null&&r.attribute.length)for(var s=0;s<r.attribute.length;++s)d.onnx.AttributeProto.encode(r.attribute[s],i.uint32(42).fork()).ldelim();return r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(50).string(r.docString),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(58).string(r.domain),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.NodeProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.input&&p.input.length||(p.input=[]),p.input.push(r.string());break}case 2:{p.output&&p.output.length||(p.output=[]),p.output.push(r.string());break}case 3:{p.name=r.string();break}case 4:{p.opType=r.string();break}case 7:{p.domain=r.string();break}case 5:{p.attribute&&p.attribute.length||(p.attribute=[]),p.attribute.push(d.onnx.AttributeProto.decode(r,r.uint32()));break}case 6:{p.docString=r.string();break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i)if(!l.isString(r.input[i]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i)if(!l.isString(r.output[i]))return"output: string[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.opType!=null&&r.hasOwnProperty("opType")&&!l.isString(r.opType))return"opType: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain))return"domain: string expected";if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var i=0;i<r.attribute.length;++i){var s=d.onnx.AttributeProto.verify(r.attribute[i]);if(s)return"attribute."+s}}return r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString)?"docString: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.NodeProto)return r;var i=new d.onnx.NodeProto;if(r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.NodeProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s)i.input[s]=String(r.input[s])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.NodeProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s)i.output[s]=String(r.output[s])}if(r.name!=null&&(i.name=String(r.name)),r.opType!=null&&(i.opType=String(r.opType)),r.domain!=null&&(i.domain=String(r.domain)),r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.NodeProto.attribute: array expected");i.attribute=[];for(var s=0;s<r.attribute.length;++s){if(typeof r.attribute[s]!="object")throw TypeError(".onnx.NodeProto.attribute: object expected");i.attribute[s]=d.onnx.AttributeProto.fromObject(r.attribute[s])}}return r.docString!=null&&(i.docString=String(r.docString)),i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.input=[],s.output=[],s.attribute=[]),i.defaults&&(s.name="",s.opType="",s.docString="",s.domain=""),r.input&&r.input.length){s.input=[];for(var p=0;p<r.input.length;++p)s.input[p]=r.input[p]}if(r.output&&r.output.length){s.output=[];for(var p=0;p<r.output.length;++p)s.output[p]=r.output[p]}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.opType!=null&&r.hasOwnProperty("opType")&&(s.opType=r.opType),r.attribute&&r.attribute.length){s.attribute=[];for(var p=0;p<r.attribute.length;++p)s.attribute[p]=d.onnx.AttributeProto.toObject(r.attribute[p],i)}return r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.NodeProto"},a})(),c.TrainingInfoProto=(function(){function a(r){if(this.initializationBinding=[],this.updateBinding=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.initialization=null,a.prototype.algorithm=null,a.prototype.initializationBinding=l.emptyArray,a.prototype.updateBinding=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.initialization!=null&&Object.hasOwnProperty.call(r,"initialization")&&d.onnx.GraphProto.encode(r.initialization,i.uint32(10).fork()).ldelim(),r.algorithm!=null&&Object.hasOwnProperty.call(r,"algorithm")&&d.onnx.GraphProto.encode(r.algorithm,i.uint32(18).fork()).ldelim(),r.initializationBinding!=null&&r.initializationBinding.length)for(var s=0;s<r.initializationBinding.length;++s)d.onnx.StringStringEntryProto.encode(r.initializationBinding[s],i.uint32(26).fork()).ldelim();if(r.updateBinding!=null&&r.updateBinding.length)for(var s=0;s<r.updateBinding.length;++s)d.onnx.StringStringEntryProto.encode(r.updateBinding[s],i.uint32(34).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TrainingInfoProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.initialization=d.onnx.GraphProto.decode(r,r.uint32());break}case 2:{p.algorithm=d.onnx.GraphProto.decode(r,r.uint32());break}case 3:{p.initializationBinding&&p.initializationBinding.length||(p.initializationBinding=[]),p.initializationBinding.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 4:{p.updateBinding&&p.updateBinding.length||(p.updateBinding=[]),p.updateBinding.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.initialization!=null&&r.hasOwnProperty("initialization")){var i=d.onnx.GraphProto.verify(r.initialization);if(i)return"initialization."+i}if(r.algorithm!=null&&r.hasOwnProperty("algorithm")){var i=d.onnx.GraphProto.verify(r.algorithm);if(i)return"algorithm."+i}if(r.initializationBinding!=null&&r.hasOwnProperty("initializationBinding")){if(!Array.isArray(r.initializationBinding))return"initializationBinding: array expected";for(var s=0;s<r.initializationBinding.length;++s){var i=d.onnx.StringStringEntryProto.verify(r.initializationBinding[s]);if(i)return"initializationBinding."+i}}if(r.updateBinding!=null&&r.hasOwnProperty("updateBinding")){if(!Array.isArray(r.updateBinding))return"updateBinding: array expected";for(var s=0;s<r.updateBinding.length;++s){var i=d.onnx.StringStringEntryProto.verify(r.updateBinding[s]);if(i)return"updateBinding."+i}}return null},a.fromObject=function(r){if(r instanceof d.onnx.TrainingInfoProto)return r;var i=new d.onnx.TrainingInfoProto;if(r.initialization!=null){if(typeof r.initialization!="object")throw TypeError(".onnx.TrainingInfoProto.initialization: object expected");i.initialization=d.onnx.GraphProto.fromObject(r.initialization)}if(r.algorithm!=null){if(typeof r.algorithm!="object")throw TypeError(".onnx.TrainingInfoProto.algorithm: object expected");i.algorithm=d.onnx.GraphProto.fromObject(r.algorithm)}if(r.initializationBinding){if(!Array.isArray(r.initializationBinding))throw TypeError(".onnx.TrainingInfoProto.initializationBinding: array expected");i.initializationBinding=[];for(var s=0;s<r.initializationBinding.length;++s){if(typeof r.initializationBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.initializationBinding: object expected");i.initializationBinding[s]=d.onnx.StringStringEntryProto.fromObject(r.initializationBinding[s])}}if(r.updateBinding){if(!Array.isArray(r.updateBinding))throw TypeError(".onnx.TrainingInfoProto.updateBinding: array expected");i.updateBinding=[];for(var s=0;s<r.updateBinding.length;++s){if(typeof r.updateBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.updateBinding: object expected");i.updateBinding[s]=d.onnx.StringStringEntryProto.fromObject(r.updateBinding[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.initializationBinding=[],s.updateBinding=[]),i.defaults&&(s.initialization=null,s.algorithm=null),r.initialization!=null&&r.hasOwnProperty("initialization")&&(s.initialization=d.onnx.GraphProto.toObject(r.initialization,i)),r.algorithm!=null&&r.hasOwnProperty("algorithm")&&(s.algorithm=d.onnx.GraphProto.toObject(r.algorithm,i)),r.initializationBinding&&r.initializationBinding.length){s.initializationBinding=[];for(var p=0;p<r.initializationBinding.length;++p)s.initializationBinding[p]=d.onnx.StringStringEntryProto.toObject(r.initializationBinding[p],i)}if(r.updateBinding&&r.updateBinding.length){s.updateBinding=[];for(var p=0;p<r.updateBinding.length;++p)s.updateBinding[p]=d.onnx.StringStringEntryProto.toObject(r.updateBinding[p],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TrainingInfoProto"},a})(),c.ModelProto=(function(){function a(r){if(this.opsetImport=[],this.metadataProps=[],this.trainingInfo=[],this.functions=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.irVersion=l.Long?l.Long.fromBits(0,0,!1):0,a.prototype.opsetImport=l.emptyArray,a.prototype.producerName="",a.prototype.producerVersion="",a.prototype.domain="",a.prototype.modelVersion=l.Long?l.Long.fromBits(0,0,!1):0,a.prototype.docString="",a.prototype.graph=null,a.prototype.metadataProps=l.emptyArray,a.prototype.trainingInfo=l.emptyArray,a.prototype.functions=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.irVersion!=null&&Object.hasOwnProperty.call(r,"irVersion")&&i.uint32(8).int64(r.irVersion),r.producerName!=null&&Object.hasOwnProperty.call(r,"producerName")&&i.uint32(18).string(r.producerName),r.producerVersion!=null&&Object.hasOwnProperty.call(r,"producerVersion")&&i.uint32(26).string(r.producerVersion),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(34).string(r.domain),r.modelVersion!=null&&Object.hasOwnProperty.call(r,"modelVersion")&&i.uint32(40).int64(r.modelVersion),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(50).string(r.docString),r.graph!=null&&Object.hasOwnProperty.call(r,"graph")&&d.onnx.GraphProto.encode(r.graph,i.uint32(58).fork()).ldelim(),r.opsetImport!=null&&r.opsetImport.length)for(var s=0;s<r.opsetImport.length;++s)d.onnx.OperatorSetIdProto.encode(r.opsetImport[s],i.uint32(66).fork()).ldelim();if(r.metadataProps!=null&&r.metadataProps.length)for(var s=0;s<r.metadataProps.length;++s)d.onnx.StringStringEntryProto.encode(r.metadataProps[s],i.uint32(114).fork()).ldelim();if(r.trainingInfo!=null&&r.trainingInfo.length)for(var s=0;s<r.trainingInfo.length;++s)d.onnx.TrainingInfoProto.encode(r.trainingInfo[s],i.uint32(162).fork()).ldelim();if(r.functions!=null&&r.functions.length)for(var s=0;s<r.functions.length;++s)d.onnx.FunctionProto.encode(r.functions[s],i.uint32(202).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.ModelProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.irVersion=r.int64();break}case 8:{p.opsetImport&&p.opsetImport.length||(p.opsetImport=[]),p.opsetImport.push(d.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 2:{p.producerName=r.string();break}case 3:{p.producerVersion=r.string();break}case 4:{p.domain=r.string();break}case 5:{p.modelVersion=r.int64();break}case 6:{p.docString=r.string();break}case 7:{p.graph=d.onnx.GraphProto.decode(r,r.uint32());break}case 14:{p.metadataProps&&p.metadataProps.length||(p.metadataProps=[]),p.metadataProps.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 20:{p.trainingInfo&&p.trainingInfo.length||(p.trainingInfo=[]),p.trainingInfo.push(d.onnx.TrainingInfoProto.decode(r,r.uint32()));break}case 25:{p.functions&&p.functions.length||(p.functions=[]),p.functions.push(d.onnx.FunctionProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&!l.isInteger(r.irVersion)&&!(r.irVersion&&l.isInteger(r.irVersion.low)&&l.isInteger(r.irVersion.high)))return"irVersion: integer|Long expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var i=0;i<r.opsetImport.length;++i){var s=d.onnx.OperatorSetIdProto.verify(r.opsetImport[i]);if(s)return"opsetImport."+s}}if(r.producerName!=null&&r.hasOwnProperty("producerName")&&!l.isString(r.producerName))return"producerName: string expected";if(r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&!l.isString(r.producerVersion))return"producerVersion: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain))return"domain: string expected";if(r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&!l.isInteger(r.modelVersion)&&!(r.modelVersion&&l.isInteger(r.modelVersion.low)&&l.isInteger(r.modelVersion.high)))return"modelVersion: integer|Long expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.graph!=null&&r.hasOwnProperty("graph")){var s=d.onnx.GraphProto.verify(r.graph);if(s)return"graph."+s}if(r.metadataProps!=null&&r.hasOwnProperty("metadataProps")){if(!Array.isArray(r.metadataProps))return"metadataProps: array expected";for(var i=0;i<r.metadataProps.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.metadataProps[i]);if(s)return"metadataProps."+s}}if(r.trainingInfo!=null&&r.hasOwnProperty("trainingInfo")){if(!Array.isArray(r.trainingInfo))return"trainingInfo: array expected";for(var i=0;i<r.trainingInfo.length;++i){var s=d.onnx.TrainingInfoProto.verify(r.trainingInfo[i]);if(s)return"trainingInfo."+s}}if(r.functions!=null&&r.hasOwnProperty("functions")){if(!Array.isArray(r.functions))return"functions: array expected";for(var i=0;i<r.functions.length;++i){var s=d.onnx.FunctionProto.verify(r.functions[i]);if(s)return"functions."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.ModelProto)return r;var i=new d.onnx.ModelProto;if(r.irVersion!=null&&(l.Long?(i.irVersion=l.Long.fromValue(r.irVersion)).unsigned=!1:typeof r.irVersion=="string"?i.irVersion=parseInt(r.irVersion,10):typeof r.irVersion=="number"?i.irVersion=r.irVersion:typeof r.irVersion=="object"&&(i.irVersion=new l.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber())),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.ModelProto.opsetImport: array expected");i.opsetImport=[];for(var s=0;s<r.opsetImport.length;++s){if(typeof r.opsetImport[s]!="object")throw TypeError(".onnx.ModelProto.opsetImport: object expected");i.opsetImport[s]=d.onnx.OperatorSetIdProto.fromObject(r.opsetImport[s])}}if(r.producerName!=null&&(i.producerName=String(r.producerName)),r.producerVersion!=null&&(i.producerVersion=String(r.producerVersion)),r.domain!=null&&(i.domain=String(r.domain)),r.modelVersion!=null&&(l.Long?(i.modelVersion=l.Long.fromValue(r.modelVersion)).unsigned=!1:typeof r.modelVersion=="string"?i.modelVersion=parseInt(r.modelVersion,10):typeof r.modelVersion=="number"?i.modelVersion=r.modelVersion:typeof r.modelVersion=="object"&&(i.modelVersion=new l.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber())),r.docString!=null&&(i.docString=String(r.docString)),r.graph!=null){if(typeof r.graph!="object")throw TypeError(".onnx.ModelProto.graph: object expected");i.graph=d.onnx.GraphProto.fromObject(r.graph)}if(r.metadataProps){if(!Array.isArray(r.metadataProps))throw TypeError(".onnx.ModelProto.metadataProps: array expected");i.metadataProps=[];for(var s=0;s<r.metadataProps.length;++s){if(typeof r.metadataProps[s]!="object")throw TypeError(".onnx.ModelProto.metadataProps: object expected");i.metadataProps[s]=d.onnx.StringStringEntryProto.fromObject(r.metadataProps[s])}}if(r.trainingInfo){if(!Array.isArray(r.trainingInfo))throw TypeError(".onnx.ModelProto.trainingInfo: array expected");i.trainingInfo=[];for(var s=0;s<r.trainingInfo.length;++s){if(typeof r.trainingInfo[s]!="object")throw TypeError(".onnx.ModelProto.trainingInfo: object expected");i.trainingInfo[s]=d.onnx.TrainingInfoProto.fromObject(r.trainingInfo[s])}}if(r.functions){if(!Array.isArray(r.functions))throw TypeError(".onnx.ModelProto.functions: array expected");i.functions=[];for(var s=0;s<r.functions.length;++s){if(typeof r.functions[s]!="object")throw TypeError(".onnx.ModelProto.functions: object expected");i.functions[s]=d.onnx.FunctionProto.fromObject(r.functions[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.opsetImport=[],s.metadataProps=[],s.trainingInfo=[],s.functions=[]),i.defaults){if(l.Long){var p=new l.Long(0,0,!1);s.irVersion=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.irVersion=i.longs===String?"0":0;if(s.producerName="",s.producerVersion="",s.domain="",l.Long){var p=new l.Long(0,0,!1);s.modelVersion=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.modelVersion=i.longs===String?"0":0;s.docString="",s.graph=null}if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&(typeof r.irVersion=="number"?s.irVersion=i.longs===String?String(r.irVersion):r.irVersion:s.irVersion=i.longs===String?l.Long.prototype.toString.call(r.irVersion):i.longs===Number?new l.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber():r.irVersion),r.producerName!=null&&r.hasOwnProperty("producerName")&&(s.producerName=r.producerName),r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&(s.producerVersion=r.producerVersion),r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&(typeof r.modelVersion=="number"?s.modelVersion=i.longs===String?String(r.modelVersion):r.modelVersion:s.modelVersion=i.longs===String?l.Long.prototype.toString.call(r.modelVersion):i.longs===Number?new l.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber():r.modelVersion),r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.graph!=null&&r.hasOwnProperty("graph")&&(s.graph=d.onnx.GraphProto.toObject(r.graph,i)),r.opsetImport&&r.opsetImport.length){s.opsetImport=[];for(var h=0;h<r.opsetImport.length;++h)s.opsetImport[h]=d.onnx.OperatorSetIdProto.toObject(r.opsetImport[h],i)}if(r.metadataProps&&r.metadataProps.length){s.metadataProps=[];for(var h=0;h<r.metadataProps.length;++h)s.metadataProps[h]=d.onnx.StringStringEntryProto.toObject(r.metadataProps[h],i)}if(r.trainingInfo&&r.trainingInfo.length){s.trainingInfo=[];for(var h=0;h<r.trainingInfo.length;++h)s.trainingInfo[h]=d.onnx.TrainingInfoProto.toObject(r.trainingInfo[h],i)}if(r.functions&&r.functions.length){s.functions=[];for(var h=0;h<r.functions.length;++h)s.functions[h]=d.onnx.FunctionProto.toObject(r.functions[h],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ModelProto"},a})(),c.StringStringEntryProto=(function(){function a(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.key="",a.prototype.value="",a.create=function(r){return new a(r)},a.encode=function(r,i){return i||(i=u.create()),r.key!=null&&Object.hasOwnProperty.call(r,"key")&&i.uint32(10).string(r.key),r.value!=null&&Object.hasOwnProperty.call(r,"value")&&i.uint32(18).string(r.value),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.StringStringEntryProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.key=r.string();break}case 2:{p.value=r.string();break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){return typeof r!="object"||r===null?"object expected":r.key!=null&&r.hasOwnProperty("key")&&!l.isString(r.key)?"key: string expected":r.value!=null&&r.hasOwnProperty("value")&&!l.isString(r.value)?"value: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.StringStringEntryProto)return r;var i=new d.onnx.StringStringEntryProto;return r.key!=null&&(i.key=String(r.key)),r.value!=null&&(i.value=String(r.value)),i},a.toObject=function(r,i){i||(i={});var s={};return i.defaults&&(s.key="",s.value=""),r.key!=null&&r.hasOwnProperty("key")&&(s.key=r.key),r.value!=null&&r.hasOwnProperty("value")&&(s.value=r.value),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.StringStringEntryProto"},a})(),c.TensorAnnotation=(function(){function a(r){if(this.quantParameterTensorNames=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.tensorName="",a.prototype.quantParameterTensorNames=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.tensorName!=null&&Object.hasOwnProperty.call(r,"tensorName")&&i.uint32(10).string(r.tensorName),r.quantParameterTensorNames!=null&&r.quantParameterTensorNames.length)for(var s=0;s<r.quantParameterTensorNames.length;++s)d.onnx.StringStringEntryProto.encode(r.quantParameterTensorNames[s],i.uint32(18).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TensorAnnotation;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.tensorName=r.string();break}case 2:{p.quantParameterTensorNames&&p.quantParameterTensorNames.length||(p.quantParameterTensorNames=[]),p.quantParameterTensorNames.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.tensorName!=null&&r.hasOwnProperty("tensorName")&&!l.isString(r.tensorName))return"tensorName: string expected";if(r.quantParameterTensorNames!=null&&r.hasOwnProperty("quantParameterTensorNames")){if(!Array.isArray(r.quantParameterTensorNames))return"quantParameterTensorNames: array expected";for(var i=0;i<r.quantParameterTensorNames.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.quantParameterTensorNames[i]);if(s)return"quantParameterTensorNames."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.TensorAnnotation)return r;var i=new d.onnx.TensorAnnotation;if(r.tensorName!=null&&(i.tensorName=String(r.tensorName)),r.quantParameterTensorNames){if(!Array.isArray(r.quantParameterTensorNames))throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: array expected");i.quantParameterTensorNames=[];for(var s=0;s<r.quantParameterTensorNames.length;++s){if(typeof r.quantParameterTensorNames[s]!="object")throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: object expected");i.quantParameterTensorNames[s]=d.onnx.StringStringEntryProto.fromObject(r.quantParameterTensorNames[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.quantParameterTensorNames=[]),i.defaults&&(s.tensorName=""),r.tensorName!=null&&r.hasOwnProperty("tensorName")&&(s.tensorName=r.tensorName),r.quantParameterTensorNames&&r.quantParameterTensorNames.length){s.quantParameterTensorNames=[];for(var p=0;p<r.quantParameterTensorNames.length;++p)s.quantParameterTensorNames[p]=d.onnx.StringStringEntryProto.toObject(r.quantParameterTensorNames[p],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorAnnotation"},a})(),c.GraphProto=(function(){function a(r){if(this.node=[],this.initializer=[],this.sparseInitializer=[],this.input=[],this.output=[],this.valueInfo=[],this.quantizationAnnotation=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.node=l.emptyArray,a.prototype.name="",a.prototype.initializer=l.emptyArray,a.prototype.sparseInitializer=l.emptyArray,a.prototype.docString="",a.prototype.input=l.emptyArray,a.prototype.output=l.emptyArray,a.prototype.valueInfo=l.emptyArray,a.prototype.quantizationAnnotation=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.node!=null&&r.node.length)for(var s=0;s<r.node.length;++s)d.onnx.NodeProto.encode(r.node[s],i.uint32(10).fork()).ldelim();if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(18).string(r.name),r.initializer!=null&&r.initializer.length)for(var s=0;s<r.initializer.length;++s)d.onnx.TensorProto.encode(r.initializer[s],i.uint32(42).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(82).string(r.docString),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)d.onnx.ValueInfoProto.encode(r.input[s],i.uint32(90).fork()).ldelim();if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)d.onnx.ValueInfoProto.encode(r.output[s],i.uint32(98).fork()).ldelim();if(r.valueInfo!=null&&r.valueInfo.length)for(var s=0;s<r.valueInfo.length;++s)d.onnx.ValueInfoProto.encode(r.valueInfo[s],i.uint32(106).fork()).ldelim();if(r.quantizationAnnotation!=null&&r.quantizationAnnotation.length)for(var s=0;s<r.quantizationAnnotation.length;++s)d.onnx.TensorAnnotation.encode(r.quantizationAnnotation[s],i.uint32(114).fork()).ldelim();if(r.sparseInitializer!=null&&r.sparseInitializer.length)for(var s=0;s<r.sparseInitializer.length;++s)d.onnx.SparseTensorProto.encode(r.sparseInitializer[s],i.uint32(122).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.GraphProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.node&&p.node.length||(p.node=[]),p.node.push(d.onnx.NodeProto.decode(r,r.uint32()));break}case 2:{p.name=r.string();break}case 5:{p.initializer&&p.initializer.length||(p.initializer=[]),p.initializer.push(d.onnx.TensorProto.decode(r,r.uint32()));break}case 15:{p.sparseInitializer&&p.sparseInitializer.length||(p.sparseInitializer=[]),p.sparseInitializer.push(d.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 10:{p.docString=r.string();break}case 11:{p.input&&p.input.length||(p.input=[]),p.input.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 12:{p.output&&p.output.length||(p.output=[]),p.output.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 13:{p.valueInfo&&p.valueInfo.length||(p.valueInfo=[]),p.valueInfo.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 14:{p.quantizationAnnotation&&p.quantizationAnnotation.length||(p.quantizationAnnotation=[]),p.quantizationAnnotation.push(d.onnx.TensorAnnotation.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var i=0;i<r.node.length;++i){var s=d.onnx.NodeProto.verify(r.node[i]);if(s)return"node."+s}}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.initializer!=null&&r.hasOwnProperty("initializer")){if(!Array.isArray(r.initializer))return"initializer: array expected";for(var i=0;i<r.initializer.length;++i){var s=d.onnx.TensorProto.verify(r.initializer[i]);if(s)return"initializer."+s}}if(r.sparseInitializer!=null&&r.hasOwnProperty("sparseInitializer")){if(!Array.isArray(r.sparseInitializer))return"sparseInitializer: array expected";for(var i=0;i<r.sparseInitializer.length;++i){var s=d.onnx.SparseTensorProto.verify(r.sparseInitializer[i]);if(s)return"sparseInitializer."+s}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i){var s=d.onnx.ValueInfoProto.verify(r.input[i]);if(s)return"input."+s}}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i){var s=d.onnx.ValueInfoProto.verify(r.output[i]);if(s)return"output."+s}}if(r.valueInfo!=null&&r.hasOwnProperty("valueInfo")){if(!Array.isArray(r.valueInfo))return"valueInfo: array expected";for(var i=0;i<r.valueInfo.length;++i){var s=d.onnx.ValueInfoProto.verify(r.valueInfo[i]);if(s)return"valueInfo."+s}}if(r.quantizationAnnotation!=null&&r.hasOwnProperty("quantizationAnnotation")){if(!Array.isArray(r.quantizationAnnotation))return"quantizationAnnotation: array expected";for(var i=0;i<r.quantizationAnnotation.length;++i){var s=d.onnx.TensorAnnotation.verify(r.quantizationAnnotation[i]);if(s)return"quantizationAnnotation."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.GraphProto)return r;var i=new d.onnx.GraphProto;if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.GraphProto.node: array expected");i.node=[];for(var s=0;s<r.node.length;++s){if(typeof r.node[s]!="object")throw TypeError(".onnx.GraphProto.node: object expected");i.node[s]=d.onnx.NodeProto.fromObject(r.node[s])}}if(r.name!=null&&(i.name=String(r.name)),r.initializer){if(!Array.isArray(r.initializer))throw TypeError(".onnx.GraphProto.initializer: array expected");i.initializer=[];for(var s=0;s<r.initializer.length;++s){if(typeof r.initializer[s]!="object")throw TypeError(".onnx.GraphProto.initializer: object expected");i.initializer[s]=d.onnx.TensorProto.fromObject(r.initializer[s])}}if(r.sparseInitializer){if(!Array.isArray(r.sparseInitializer))throw TypeError(".onnx.GraphProto.sparseInitializer: array expected");i.sparseInitializer=[];for(var s=0;s<r.sparseInitializer.length;++s){if(typeof r.sparseInitializer[s]!="object")throw TypeError(".onnx.GraphProto.sparseInitializer: object expected");i.sparseInitializer[s]=d.onnx.SparseTensorProto.fromObject(r.sparseInitializer[s])}}if(r.docString!=null&&(i.docString=String(r.docString)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.GraphProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s){if(typeof r.input[s]!="object")throw TypeError(".onnx.GraphProto.input: object expected");i.input[s]=d.onnx.ValueInfoProto.fromObject(r.input[s])}}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.GraphProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s){if(typeof r.output[s]!="object")throw TypeError(".onnx.GraphProto.output: object expected");i.output[s]=d.onnx.ValueInfoProto.fromObject(r.output[s])}}if(r.valueInfo){if(!Array.isArray(r.valueInfo))throw TypeError(".onnx.GraphProto.valueInfo: array expected");i.valueInfo=[];for(var s=0;s<r.valueInfo.length;++s){if(typeof r.valueInfo[s]!="object")throw TypeError(".onnx.GraphProto.valueInfo: object expected");i.valueInfo[s]=d.onnx.ValueInfoProto.fromObject(r.valueInfo[s])}}if(r.quantizationAnnotation){if(!Array.isArray(r.quantizationAnnotation))throw TypeError(".onnx.GraphProto.quantizationAnnotation: array expected");i.quantizationAnnotation=[];for(var s=0;s<r.quantizationAnnotation.length;++s){if(typeof r.quantizationAnnotation[s]!="object")throw TypeError(".onnx.GraphProto.quantizationAnnotation: object expected");i.quantizationAnnotation[s]=d.onnx.TensorAnnotation.fromObject(r.quantizationAnnotation[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.node=[],s.initializer=[],s.input=[],s.output=[],s.valueInfo=[],s.quantizationAnnotation=[],s.sparseInitializer=[]),i.defaults&&(s.name="",s.docString=""),r.node&&r.node.length){s.node=[];for(var p=0;p<r.node.length;++p)s.node[p]=d.onnx.NodeProto.toObject(r.node[p],i)}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.initializer&&r.initializer.length){s.initializer=[];for(var p=0;p<r.initializer.length;++p)s.initializer[p]=d.onnx.TensorProto.toObject(r.initializer[p],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.input&&r.input.length){s.input=[];for(var p=0;p<r.input.length;++p)s.input[p]=d.onnx.ValueInfoProto.toObject(r.input[p],i)}if(r.output&&r.output.length){s.output=[];for(var p=0;p<r.output.length;++p)s.output[p]=d.onnx.ValueInfoProto.toObject(r.output[p],i)}if(r.valueInfo&&r.valueInfo.length){s.valueInfo=[];for(var p=0;p<r.valueInfo.length;++p)s.valueInfo[p]=d.onnx.ValueInfoProto.toObject(r.valueInfo[p],i)}if(r.quantizationAnnotation&&r.quantizationAnnotation.length){s.quantizationAnnotation=[];for(var p=0;p<r.quantizationAnnotation.length;++p)s.quantizationAnnotation[p]=d.onnx.TensorAnnotation.toObject(r.quantizationAnnotation[p],i)}if(r.sparseInitializer&&r.sparseInitializer.length){s.sparseInitializer=[];for(var p=0;p<r.sparseInitializer.length;++p)s.sparseInitializer[p]=d.onnx.SparseTensorProto.toObject(r.sparseInitializer[p],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.GraphProto"},a})(),c.TensorProto=(function(){function a(r){if(this.dims=[],this.floatData=[],this.int32Data=[],this.stringData=[],this.int64Data=[],this.externalData=[],this.doubleData=[],this.uint64Data=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.dims=l.emptyArray,a.prototype.dataType=0,a.prototype.segment=null,a.prototype.floatData=l.emptyArray,a.prototype.int32Data=l.emptyArray,a.prototype.stringData=l.emptyArray,a.prototype.int64Data=l.emptyArray,a.prototype.name="",a.prototype.docString="",a.prototype.rawData=l.newBuffer([]),a.prototype.externalData=l.emptyArray,a.prototype.dataLocation=0,a.prototype.doubleData=l.emptyArray,a.prototype.uint64Data=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.dims!=null&&r.dims.length){i.uint32(10).fork();for(var s=0;s<r.dims.length;++s)i.int64(r.dims[s]);i.ldelim()}if(r.dataType!=null&&Object.hasOwnProperty.call(r,"dataType")&&i.uint32(16).int32(r.dataType),r.segment!=null&&Object.hasOwnProperty.call(r,"segment")&&d.onnx.TensorProto.Segment.encode(r.segment,i.uint32(26).fork()).ldelim(),r.floatData!=null&&r.floatData.length){i.uint32(34).fork();for(var s=0;s<r.floatData.length;++s)i.float(r.floatData[s]);i.ldelim()}if(r.int32Data!=null&&r.int32Data.length){i.uint32(42).fork();for(var s=0;s<r.int32Data.length;++s)i.int32(r.int32Data[s]);i.ldelim()}if(r.stringData!=null&&r.stringData.length)for(var s=0;s<r.stringData.length;++s)i.uint32(50).bytes(r.stringData[s]);if(r.int64Data!=null&&r.int64Data.length){i.uint32(58).fork();for(var s=0;s<r.int64Data.length;++s)i.int64(r.int64Data[s]);i.ldelim()}if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(66).string(r.name),r.rawData!=null&&Object.hasOwnProperty.call(r,"rawData")&&i.uint32(74).bytes(r.rawData),r.doubleData!=null&&r.doubleData.length){i.uint32(82).fork();for(var s=0;s<r.doubleData.length;++s)i.double(r.doubleData[s]);i.ldelim()}if(r.uint64Data!=null&&r.uint64Data.length){i.uint32(90).fork();for(var s=0;s<r.uint64Data.length;++s)i.uint64(r.uint64Data[s]);i.ldelim()}if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(98).string(r.docString),r.externalData!=null&&r.externalData.length)for(var s=0;s<r.externalData.length;++s)d.onnx.StringStringEntryProto.encode(r.externalData[s],i.uint32(106).fork()).ldelim();return r.dataLocation!=null&&Object.hasOwnProperty.call(r,"dataLocation")&&i.uint32(112).int32(r.dataLocation),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TensorProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{if(p.dims&&p.dims.length||(p.dims=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.dims.push(r.int64());else p.dims.push(r.int64());break}case 2:{p.dataType=r.int32();break}case 3:{p.segment=d.onnx.TensorProto.Segment.decode(r,r.uint32());break}case 4:{if(p.floatData&&p.floatData.length||(p.floatData=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.floatData.push(r.float());else p.floatData.push(r.float());break}case 5:{if(p.int32Data&&p.int32Data.length||(p.int32Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.int32Data.push(r.int32());else p.int32Data.push(r.int32());break}case 6:{p.stringData&&p.stringData.length||(p.stringData=[]),p.stringData.push(r.bytes());break}case 7:{if(p.int64Data&&p.int64Data.length||(p.int64Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.int64Data.push(r.int64());else p.int64Data.push(r.int64());break}case 8:{p.name=r.string();break}case 12:{p.docString=r.string();break}case 9:{p.rawData=r.bytes();break}case 13:{p.externalData&&p.externalData.length||(p.externalData=[]),p.externalData.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 14:{p.dataLocation=r.int32();break}case 10:{if(p.doubleData&&p.doubleData.length||(p.doubleData=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.doubleData.push(r.double());else p.doubleData.push(r.double());break}case 11:{if(p.uint64Data&&p.uint64Data.length||(p.uint64Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.uint64Data.push(r.uint64());else p.uint64Data.push(r.uint64());break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var i=0;i<r.dims.length;++i)if(!l.isInteger(r.dims[i])&&!(r.dims[i]&&l.isInteger(r.dims[i].low)&&l.isInteger(r.dims[i].high)))return"dims: integer|Long[] expected"}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&!l.isInteger(r.dataType))return"dataType: integer expected";if(r.segment!=null&&r.hasOwnProperty("segment")){var s=d.onnx.TensorProto.Segment.verify(r.segment);if(s)return"segment."+s}if(r.floatData!=null&&r.hasOwnProperty("floatData")){if(!Array.isArray(r.floatData))return"floatData: array expected";for(var i=0;i<r.floatData.length;++i)if(typeof r.floatData[i]!="number")return"floatData: number[] expected"}if(r.int32Data!=null&&r.hasOwnProperty("int32Data")){if(!Array.isArray(r.int32Data))return"int32Data: array expected";for(var i=0;i<r.int32Data.length;++i)if(!l.isInteger(r.int32Data[i]))return"int32Data: integer[] expected"}if(r.stringData!=null&&r.hasOwnProperty("stringData")){if(!Array.isArray(r.stringData))return"stringData: array expected";for(var i=0;i<r.stringData.length;++i)if(!(r.stringData[i]&&typeof r.stringData[i].length=="number"||l.isString(r.stringData[i])))return"stringData: buffer[] expected"}if(r.int64Data!=null&&r.hasOwnProperty("int64Data")){if(!Array.isArray(r.int64Data))return"int64Data: array expected";for(var i=0;i<r.int64Data.length;++i)if(!l.isInteger(r.int64Data[i])&&!(r.int64Data[i]&&l.isInteger(r.int64Data[i].low)&&l.isInteger(r.int64Data[i].high)))return"int64Data: integer|Long[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.rawData!=null&&r.hasOwnProperty("rawData")&&!(r.rawData&&typeof r.rawData.length=="number"||l.isString(r.rawData)))return"rawData: buffer expected";if(r.externalData!=null&&r.hasOwnProperty("externalData")){if(!Array.isArray(r.externalData))return"externalData: array expected";for(var i=0;i<r.externalData.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.externalData[i]);if(s)return"externalData."+s}}if(r.dataLocation!=null&&r.hasOwnProperty("dataLocation"))switch(r.dataLocation){default:return"dataLocation: enum value expected";case 0:case 1:break}if(r.doubleData!=null&&r.hasOwnProperty("doubleData")){if(!Array.isArray(r.doubleData))return"doubleData: array expected";for(var i=0;i<r.doubleData.length;++i)if(typeof r.doubleData[i]!="number")return"doubleData: number[] expected"}if(r.uint64Data!=null&&r.hasOwnProperty("uint64Data")){if(!Array.isArray(r.uint64Data))return"uint64Data: array expected";for(var i=0;i<r.uint64Data.length;++i)if(!l.isInteger(r.uint64Data[i])&&!(r.uint64Data[i]&&l.isInteger(r.uint64Data[i].low)&&l.isInteger(r.uint64Data[i].high)))return"uint64Data: integer|Long[] expected"}return null},a.fromObject=function(r){if(r instanceof d.onnx.TensorProto)return r;var i=new d.onnx.TensorProto;if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.TensorProto.dims: array expected");i.dims=[];for(var s=0;s<r.dims.length;++s)l.Long?(i.dims[s]=l.Long.fromValue(r.dims[s])).unsigned=!1:typeof r.dims[s]=="string"?i.dims[s]=parseInt(r.dims[s],10):typeof r.dims[s]=="number"?i.dims[s]=r.dims[s]:typeof r.dims[s]=="object"&&(i.dims[s]=new l.LongBits(r.dims[s].low>>>0,r.dims[s].high>>>0).toNumber())}if(r.dataType!=null&&(i.dataType=r.dataType|0),r.segment!=null){if(typeof r.segment!="object")throw TypeError(".onnx.TensorProto.segment: object expected");i.segment=d.onnx.TensorProto.Segment.fromObject(r.segment)}if(r.floatData){if(!Array.isArray(r.floatData))throw TypeError(".onnx.TensorProto.floatData: array expected");i.floatData=[];for(var s=0;s<r.floatData.length;++s)i.floatData[s]=Number(r.floatData[s])}if(r.int32Data){if(!Array.isArray(r.int32Data))throw TypeError(".onnx.TensorProto.int32Data: array expected");i.int32Data=[];for(var s=0;s<r.int32Data.length;++s)i.int32Data[s]=r.int32Data[s]|0}if(r.stringData){if(!Array.isArray(r.stringData))throw TypeError(".onnx.TensorProto.stringData: array expected");i.stringData=[];for(var s=0;s<r.stringData.length;++s)typeof r.stringData[s]=="string"?l.base64.decode(r.stringData[s],i.stringData[s]=l.newBuffer(l.base64.length(r.stringData[s])),0):r.stringData[s].length>=0&&(i.stringData[s]=r.stringData[s])}if(r.int64Data){if(!Array.isArray(r.int64Data))throw TypeError(".onnx.TensorProto.int64Data: array expected");i.int64Data=[];for(var s=0;s<r.int64Data.length;++s)l.Long?(i.int64Data[s]=l.Long.fromValue(r.int64Data[s])).unsigned=!1:typeof r.int64Data[s]=="string"?i.int64Data[s]=parseInt(r.int64Data[s],10):typeof r.int64Data[s]=="number"?i.int64Data[s]=r.int64Data[s]:typeof r.int64Data[s]=="object"&&(i.int64Data[s]=new l.LongBits(r.int64Data[s].low>>>0,r.int64Data[s].high>>>0).toNumber())}if(r.name!=null&&(i.name=String(r.name)),r.docString!=null&&(i.docString=String(r.docString)),r.rawData!=null&&(typeof r.rawData=="string"?l.base64.decode(r.rawData,i.rawData=l.newBuffer(l.base64.length(r.rawData)),0):r.rawData.length>=0&&(i.rawData=r.rawData)),r.externalData){if(!Array.isArray(r.externalData))throw TypeError(".onnx.TensorProto.externalData: array expected");i.externalData=[];for(var s=0;s<r.externalData.length;++s){if(typeof r.externalData[s]!="object")throw TypeError(".onnx.TensorProto.externalData: object expected");i.externalData[s]=d.onnx.StringStringEntryProto.fromObject(r.externalData[s])}}switch(r.dataLocation){default:if(typeof r.dataLocation=="number"){i.dataLocation=r.dataLocation;break}break;case"DEFAULT":case 0:i.dataLocation=0;break;case"EXTERNAL":case 1:i.dataLocation=1;break}if(r.doubleData){if(!Array.isArray(r.doubleData))throw TypeError(".onnx.TensorProto.doubleData: array expected");i.doubleData=[];for(var s=0;s<r.doubleData.length;++s)i.doubleData[s]=Number(r.doubleData[s])}if(r.uint64Data){if(!Array.isArray(r.uint64Data))throw TypeError(".onnx.TensorProto.uint64Data: array expected");i.uint64Data=[];for(var s=0;s<r.uint64Data.length;++s)l.Long?(i.uint64Data[s]=l.Long.fromValue(r.uint64Data[s])).unsigned=!0:typeof r.uint64Data[s]=="string"?i.uint64Data[s]=parseInt(r.uint64Data[s],10):typeof r.uint64Data[s]=="number"?i.uint64Data[s]=r.uint64Data[s]:typeof r.uint64Data[s]=="object"&&(i.uint64Data[s]=new l.LongBits(r.uint64Data[s].low>>>0,r.uint64Data[s].high>>>0).toNumber(!0))}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dims=[],s.floatData=[],s.int32Data=[],s.stringData=[],s.int64Data=[],s.doubleData=[],s.uint64Data=[],s.externalData=[]),i.defaults&&(s.dataType=0,s.segment=null,s.name="",i.bytes===String?s.rawData="":(s.rawData=[],i.bytes!==Array&&(s.rawData=l.newBuffer(s.rawData))),s.docString="",s.dataLocation=i.enums===String?"DEFAULT":0),r.dims&&r.dims.length){s.dims=[];for(var p=0;p<r.dims.length;++p)typeof r.dims[p]=="number"?s.dims[p]=i.longs===String?String(r.dims[p]):r.dims[p]:s.dims[p]=i.longs===String?l.Long.prototype.toString.call(r.dims[p]):i.longs===Number?new l.LongBits(r.dims[p].low>>>0,r.dims[p].high>>>0).toNumber():r.dims[p]}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&(s.dataType=r.dataType),r.segment!=null&&r.hasOwnProperty("segment")&&(s.segment=d.onnx.TensorProto.Segment.toObject(r.segment,i)),r.floatData&&r.floatData.length){s.floatData=[];for(var p=0;p<r.floatData.length;++p)s.floatData[p]=i.json&&!isFinite(r.floatData[p])?String(r.floatData[p]):r.floatData[p]}if(r.int32Data&&r.int32Data.length){s.int32Data=[];for(var p=0;p<r.int32Data.length;++p)s.int32Data[p]=r.int32Data[p]}if(r.stringData&&r.stringData.length){s.stringData=[];for(var p=0;p<r.stringData.length;++p)s.stringData[p]=i.bytes===String?l.base64.encode(r.stringData[p],0,r.stringData[p].length):i.bytes===Array?Array.prototype.slice.call(r.stringData[p]):r.stringData[p]}if(r.int64Data&&r.int64Data.length){s.int64Data=[];for(var p=0;p<r.int64Data.length;++p)typeof r.int64Data[p]=="number"?s.int64Data[p]=i.longs===String?String(r.int64Data[p]):r.int64Data[p]:s.int64Data[p]=i.longs===String?l.Long.prototype.toString.call(r.int64Data[p]):i.longs===Number?new l.LongBits(r.int64Data[p].low>>>0,r.int64Data[p].high>>>0).toNumber():r.int64Data[p]}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.rawData!=null&&r.hasOwnProperty("rawData")&&(s.rawData=i.bytes===String?l.base64.encode(r.rawData,0,r.rawData.length):i.bytes===Array?Array.prototype.slice.call(r.rawData):r.rawData),r.doubleData&&r.doubleData.length){s.doubleData=[];for(var p=0;p<r.doubleData.length;++p)s.doubleData[p]=i.json&&!isFinite(r.doubleData[p])?String(r.doubleData[p]):r.doubleData[p]}if(r.uint64Data&&r.uint64Data.length){s.uint64Data=[];for(var p=0;p<r.uint64Data.length;++p)typeof r.uint64Data[p]=="number"?s.uint64Data[p]=i.longs===String?String(r.uint64Data[p]):r.uint64Data[p]:s.uint64Data[p]=i.longs===String?l.Long.prototype.toString.call(r.uint64Data[p]):i.longs===Number?new l.LongBits(r.uint64Data[p].low>>>0,r.uint64Data[p].high>>>0).toNumber(!0):r.uint64Data[p]}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.externalData&&r.externalData.length){s.externalData=[];for(var p=0;p<r.externalData.length;++p)s.externalData[p]=d.onnx.StringStringEntryProto.toObject(r.externalData[p],i)}return r.dataLocation!=null&&r.hasOwnProperty("dataLocation")&&(s.dataLocation=i.enums===String?d.onnx.TensorProto.DataLocation[r.dataLocation]===void 0?r.dataLocation:d.onnx.TensorProto.DataLocation[r.dataLocation]:r.dataLocation),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorProto"},a.DataType=(function(){var r={},i=Object.create(r);return i[r[0]="UNDEFINED"]=0,i[r[1]="FLOAT"]=1,i[r[2]="UINT8"]=2,i[r[3]="INT8"]=3,i[r[4]="UINT16"]=4,i[r[5]="INT16"]=5,i[r[6]="INT32"]=6,i[r[7]="INT64"]=7,i[r[8]="STRING"]=8,i[r[9]="BOOL"]=9,i[r[10]="FLOAT16"]=10,i[r[11]="DOUBLE"]=11,i[r[12]="UINT32"]=12,i[r[13]="UINT64"]=13,i[r[14]="COMPLEX64"]=14,i[r[15]="COMPLEX128"]=15,i[r[16]="BFLOAT16"]=16,i[r[17]="FLOAT8E4M3FN"]=17,i[r[18]="FLOAT8E4M3FNUZ"]=18,i[r[19]="FLOAT8E5M2"]=19,i[r[20]="FLOAT8E5M2FNUZ"]=20,i})(),a.Segment=(function(){function r(i){if(i)for(var s=Object.keys(i),p=0;p<s.length;++p)i[s[p]]!=null&&(this[s[p]]=i[s[p]])}return r.prototype.begin=l.Long?l.Long.fromBits(0,0,!1):0,r.prototype.end=l.Long?l.Long.fromBits(0,0,!1):0,r.create=function(i){return new r(i)},r.encode=function(i,s){return s||(s=u.create()),i.begin!=null&&Object.hasOwnProperty.call(i,"begin")&&s.uint32(8).int64(i.begin),i.end!=null&&Object.hasOwnProperty.call(i,"end")&&s.uint32(16).int64(i.end),s},r.encodeDelimited=function(i,s){return this.encode(i,s).ldelim()},r.decode=function(i,s){i instanceof o||(i=o.create(i));for(var p=s===void 0?i.len:i.pos+s,h=new d.onnx.TensorProto.Segment;i.pos<p;){var m=i.uint32();switch(m>>>3){case 1:{h.begin=i.int64();break}case 2:{h.end=i.int64();break}default:i.skipType(m&7);break}}return h},r.decodeDelimited=function(i){return i instanceof o||(i=new o(i)),this.decode(i,i.uint32())},r.verify=function(i){return typeof i!="object"||i===null?"object expected":i.begin!=null&&i.hasOwnProperty("begin")&&!l.isInteger(i.begin)&&!(i.begin&&l.isInteger(i.begin.low)&&l.isInteger(i.begin.high))?"begin: integer|Long expected":i.end!=null&&i.hasOwnProperty("end")&&!l.isInteger(i.end)&&!(i.end&&l.isInteger(i.end.low)&&l.isInteger(i.end.high))?"end: integer|Long expected":null},r.fromObject=function(i){if(i instanceof d.onnx.TensorProto.Segment)return i;var s=new d.onnx.TensorProto.Segment;return i.begin!=null&&(l.Long?(s.begin=l.Long.fromValue(i.begin)).unsigned=!1:typeof i.begin=="string"?s.begin=parseInt(i.begin,10):typeof i.begin=="number"?s.begin=i.begin:typeof i.begin=="object"&&(s.begin=new l.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber())),i.end!=null&&(l.Long?(s.end=l.Long.fromValue(i.end)).unsigned=!1:typeof i.end=="string"?s.end=parseInt(i.end,10):typeof i.end=="number"?s.end=i.end:typeof i.end=="object"&&(s.end=new l.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber())),s},r.toObject=function(i,s){s||(s={});var p={};if(s.defaults){if(l.Long){var h=new l.Long(0,0,!1);p.begin=s.longs===String?h.toString():s.longs===Number?h.toNumber():h}else p.begin=s.longs===String?"0":0;if(l.Long){var h=new l.Long(0,0,!1);p.end=s.longs===String?h.toString():s.longs===Number?h.toNumber():h}else p.end=s.longs===String?"0":0}return i.begin!=null&&i.hasOwnProperty("begin")&&(typeof i.begin=="number"?p.begin=s.longs===String?String(i.begin):i.begin:p.begin=s.longs===String?l.Long.prototype.toString.call(i.begin):s.longs===Number?new l.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber():i.begin),i.end!=null&&i.hasOwnProperty("end")&&(typeof i.end=="number"?p.end=s.longs===String?String(i.end):i.end:p.end=s.longs===String?l.Long.prototype.toString.call(i.end):s.longs===Number?new l.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber():i.end),p},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TensorProto.Segment"},r})(),a.DataLocation=(function(){var r={},i=Object.create(r);return i[r[0]="DEFAULT"]=0,i[r[1]="EXTERNAL"]=1,i})(),a})(),c.SparseTensorProto=(function(){function a(r){if(this.dims=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.values=null,a.prototype.indices=null,a.prototype.dims=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.values!=null&&Object.hasOwnProperty.call(r,"values")&&d.onnx.TensorProto.encode(r.values,i.uint32(10).fork()).ldelim(),r.indices!=null&&Object.hasOwnProperty.call(r,"indices")&&d.onnx.TensorProto.encode(r.indices,i.uint32(18).fork()).ldelim(),r.dims!=null&&r.dims.length){i.uint32(26).fork();for(var s=0;s<r.dims.length;++s)i.int64(r.dims[s]);i.ldelim()}return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.SparseTensorProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.values=d.onnx.TensorProto.decode(r,r.uint32());break}case 2:{p.indices=d.onnx.TensorProto.decode(r,r.uint32());break}case 3:{if(p.dims&&p.dims.length||(p.dims=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.dims.push(r.int64());else p.dims.push(r.int64());break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.values!=null&&r.hasOwnProperty("values")){var i=d.onnx.TensorProto.verify(r.values);if(i)return"values."+i}if(r.indices!=null&&r.hasOwnProperty("indices")){var i=d.onnx.TensorProto.verify(r.indices);if(i)return"indices."+i}if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var s=0;s<r.dims.length;++s)if(!l.isInteger(r.dims[s])&&!(r.dims[s]&&l.isInteger(r.dims[s].low)&&l.isInteger(r.dims[s].high)))return"dims: integer|Long[] expected"}return null},a.fromObject=function(r){if(r instanceof d.onnx.SparseTensorProto)return r;var i=new d.onnx.SparseTensorProto;if(r.values!=null){if(typeof r.values!="object")throw TypeError(".onnx.SparseTensorProto.values: object expected");i.values=d.onnx.TensorProto.fromObject(r.values)}if(r.indices!=null){if(typeof r.indices!="object")throw TypeError(".onnx.SparseTensorProto.indices: object expected");i.indices=d.onnx.TensorProto.fromObject(r.indices)}if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.SparseTensorProto.dims: array expected");i.dims=[];for(var s=0;s<r.dims.length;++s)l.Long?(i.dims[s]=l.Long.fromValue(r.dims[s])).unsigned=!1:typeof r.dims[s]=="string"?i.dims[s]=parseInt(r.dims[s],10):typeof r.dims[s]=="number"?i.dims[s]=r.dims[s]:typeof r.dims[s]=="object"&&(i.dims[s]=new l.LongBits(r.dims[s].low>>>0,r.dims[s].high>>>0).toNumber())}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dims=[]),i.defaults&&(s.values=null,s.indices=null),r.values!=null&&r.hasOwnProperty("values")&&(s.values=d.onnx.TensorProto.toObject(r.values,i)),r.indices!=null&&r.hasOwnProperty("indices")&&(s.indices=d.onnx.TensorProto.toObject(r.indices,i)),r.dims&&r.dims.length){s.dims=[];for(var p=0;p<r.dims.length;++p)typeof r.dims[p]=="number"?s.dims[p]=i.longs===String?String(r.dims[p]):r.dims[p]:s.dims[p]=i.longs===String?l.Long.prototype.toString.call(r.dims[p]):i.longs===Number?new l.LongBits(r.dims[p].low>>>0,r.dims[p].high>>>0).toNumber():r.dims[p]}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.SparseTensorProto"},a})(),c.TensorShapeProto=(function(){function a(r){if(this.dim=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.dim=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.dim!=null&&r.dim.length)for(var s=0;s<r.dim.length;++s)d.onnx.TensorShapeProto.Dimension.encode(r.dim[s],i.uint32(10).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TensorShapeProto;r.pos<s;){var h=r.uint32();h>>>3===1?(p.dim&&p.dim.length||(p.dim=[]),p.dim.push(d.onnx.TensorShapeProto.Dimension.decode(r,r.uint32()))):r.skipType(h&7)}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dim!=null&&r.hasOwnProperty("dim")){if(!Array.isArray(r.dim))return"dim: array expected";for(var i=0;i<r.dim.length;++i){var s=d.onnx.TensorShapeProto.Dimension.verify(r.dim[i]);if(s)return"dim."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.TensorShapeProto)return r;var i=new d.onnx.TensorShapeProto;if(r.dim){if(!Array.isArray(r.dim))throw TypeError(".onnx.TensorShapeProto.dim: array expected");i.dim=[];for(var s=0;s<r.dim.length;++s){if(typeof r.dim[s]!="object")throw TypeError(".onnx.TensorShapeProto.dim: object expected");i.dim[s]=d.onnx.TensorShapeProto.Dimension.fromObject(r.dim[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dim=[]),r.dim&&r.dim.length){s.dim=[];for(var p=0;p<r.dim.length;++p)s.dim[p]=d.onnx.TensorShapeProto.Dimension.toObject(r.dim[p],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorShapeProto"},a.Dimension=(function(){function r(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}r.prototype.dimValue=null,r.prototype.dimParam=null,r.prototype.denotation="";var i;return Object.defineProperty(r.prototype,"value",{get:l.oneOfGetter(i=["dimValue","dimParam"]),set:l.oneOfSetter(i)}),r.create=function(s){return new r(s)},r.encode=function(s,p){return p||(p=u.create()),s.dimValue!=null&&Object.hasOwnProperty.call(s,"dimValue")&&p.uint32(8).int64(s.dimValue),s.dimParam!=null&&Object.hasOwnProperty.call(s,"dimParam")&&p.uint32(18).string(s.dimParam),s.denotation!=null&&Object.hasOwnProperty.call(s,"denotation")&&p.uint32(26).string(s.denotation),p},r.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},r.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TensorShapeProto.Dimension;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.dimValue=s.int64();break}case 2:{m.dimParam=s.string();break}case 3:{m.denotation=s.string();break}default:s.skipType(b&7);break}}return m},r.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},r.verify=function(s){if(typeof s!="object"||s===null)return"object expected";var p={};if(s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(p.value=1,!l.isInteger(s.dimValue)&&!(s.dimValue&&l.isInteger(s.dimValue.low)&&l.isInteger(s.dimValue.high))))return"dimValue: integer|Long expected";if(s.dimParam!=null&&s.hasOwnProperty("dimParam")){if(p.value===1)return"value: multiple values";if(p.value=1,!l.isString(s.dimParam))return"dimParam: string expected"}return s.denotation!=null&&s.hasOwnProperty("denotation")&&!l.isString(s.denotation)?"denotation: string expected":null},r.fromObject=function(s){if(s instanceof d.onnx.TensorShapeProto.Dimension)return s;var p=new d.onnx.TensorShapeProto.Dimension;return s.dimValue!=null&&(l.Long?(p.dimValue=l.Long.fromValue(s.dimValue)).unsigned=!1:typeof s.dimValue=="string"?p.dimValue=parseInt(s.dimValue,10):typeof s.dimValue=="number"?p.dimValue=s.dimValue:typeof s.dimValue=="object"&&(p.dimValue=new l.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber())),s.dimParam!=null&&(p.dimParam=String(s.dimParam)),s.denotation!=null&&(p.denotation=String(s.denotation)),p},r.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.denotation=""),s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(typeof s.dimValue=="number"?h.dimValue=p.longs===String?String(s.dimValue):s.dimValue:h.dimValue=p.longs===String?l.Long.prototype.toString.call(s.dimValue):p.longs===Number?new l.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber():s.dimValue,p.oneofs&&(h.value="dimValue")),s.dimParam!=null&&s.hasOwnProperty("dimParam")&&(h.dimParam=s.dimParam,p.oneofs&&(h.value="dimParam")),s.denotation!=null&&s.hasOwnProperty("denotation")&&(h.denotation=s.denotation),h},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TensorShapeProto.Dimension"},r})(),a})(),c.TypeProto=(function(){function a(i){if(i)for(var s=Object.keys(i),p=0;p<s.length;++p)i[s[p]]!=null&&(this[s[p]]=i[s[p]])}a.prototype.tensorType=null,a.prototype.sequenceType=null,a.prototype.mapType=null,a.prototype.optionalType=null,a.prototype.sparseTensorType=null,a.prototype.denotation="";var r;return Object.defineProperty(a.prototype,"value",{get:l.oneOfGetter(r=["tensorType","sequenceType","mapType","optionalType","sparseTensorType"]),set:l.oneOfSetter(r)}),a.create=function(i){return new a(i)},a.encode=function(i,s){return s||(s=u.create()),i.tensorType!=null&&Object.hasOwnProperty.call(i,"tensorType")&&d.onnx.TypeProto.Tensor.encode(i.tensorType,s.uint32(10).fork()).ldelim(),i.sequenceType!=null&&Object.hasOwnProperty.call(i,"sequenceType")&&d.onnx.TypeProto.Sequence.encode(i.sequenceType,s.uint32(34).fork()).ldelim(),i.mapType!=null&&Object.hasOwnProperty.call(i,"mapType")&&d.onnx.TypeProto.Map.encode(i.mapType,s.uint32(42).fork()).ldelim(),i.denotation!=null&&Object.hasOwnProperty.call(i,"denotation")&&s.uint32(50).string(i.denotation),i.sparseTensorType!=null&&Object.hasOwnProperty.call(i,"sparseTensorType")&&d.onnx.TypeProto.SparseTensor.encode(i.sparseTensorType,s.uint32(66).fork()).ldelim(),i.optionalType!=null&&Object.hasOwnProperty.call(i,"optionalType")&&d.onnx.TypeProto.Optional.encode(i.optionalType,s.uint32(74).fork()).ldelim(),s},a.encodeDelimited=function(i,s){return this.encode(i,s).ldelim()},a.decode=function(i,s){i instanceof o||(i=o.create(i));for(var p=s===void 0?i.len:i.pos+s,h=new d.onnx.TypeProto;i.pos<p;){var m=i.uint32();switch(m>>>3){case 1:{h.tensorType=d.onnx.TypeProto.Tensor.decode(i,i.uint32());break}case 4:{h.sequenceType=d.onnx.TypeProto.Sequence.decode(i,i.uint32());break}case 5:{h.mapType=d.onnx.TypeProto.Map.decode(i,i.uint32());break}case 9:{h.optionalType=d.onnx.TypeProto.Optional.decode(i,i.uint32());break}case 8:{h.sparseTensorType=d.onnx.TypeProto.SparseTensor.decode(i,i.uint32());break}case 6:{h.denotation=i.string();break}default:i.skipType(m&7);break}}return h},a.decodeDelimited=function(i){return i instanceof o||(i=new o(i)),this.decode(i,i.uint32())},a.verify=function(i){if(typeof i!="object"||i===null)return"object expected";var s={};if(i.tensorType!=null&&i.hasOwnProperty("tensorType")){s.value=1;{var p=d.onnx.TypeProto.Tensor.verify(i.tensorType);if(p)return"tensorType."+p}}if(i.sequenceType!=null&&i.hasOwnProperty("sequenceType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.Sequence.verify(i.sequenceType);if(p)return"sequenceType."+p}}if(i.mapType!=null&&i.hasOwnProperty("mapType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.Map.verify(i.mapType);if(p)return"mapType."+p}}if(i.optionalType!=null&&i.hasOwnProperty("optionalType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.Optional.verify(i.optionalType);if(p)return"optionalType."+p}}if(i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.SparseTensor.verify(i.sparseTensorType);if(p)return"sparseTensorType."+p}}return i.denotation!=null&&i.hasOwnProperty("denotation")&&!l.isString(i.denotation)?"denotation: string expected":null},a.fromObject=function(i){if(i instanceof d.onnx.TypeProto)return i;var s=new d.onnx.TypeProto;if(i.tensorType!=null){if(typeof i.tensorType!="object")throw TypeError(".onnx.TypeProto.tensorType: object expected");s.tensorType=d.onnx.TypeProto.Tensor.fromObject(i.tensorType)}if(i.sequenceType!=null){if(typeof i.sequenceType!="object")throw TypeError(".onnx.TypeProto.sequenceType: object expected");s.sequenceType=d.onnx.TypeProto.Sequence.fromObject(i.sequenceType)}if(i.mapType!=null){if(typeof i.mapType!="object")throw TypeError(".onnx.TypeProto.mapType: object expected");s.mapType=d.onnx.TypeProto.Map.fromObject(i.mapType)}if(i.optionalType!=null){if(typeof i.optionalType!="object")throw TypeError(".onnx.TypeProto.optionalType: object expected");s.optionalType=d.onnx.TypeProto.Optional.fromObject(i.optionalType)}if(i.sparseTensorType!=null){if(typeof i.sparseTensorType!="object")throw TypeError(".onnx.TypeProto.sparseTensorType: object expected");s.sparseTensorType=d.onnx.TypeProto.SparseTensor.fromObject(i.sparseTensorType)}return i.denotation!=null&&(s.denotation=String(i.denotation)),s},a.toObject=function(i,s){s||(s={});var p={};return s.defaults&&(p.denotation=""),i.tensorType!=null&&i.hasOwnProperty("tensorType")&&(p.tensorType=d.onnx.TypeProto.Tensor.toObject(i.tensorType,s),s.oneofs&&(p.value="tensorType")),i.sequenceType!=null&&i.hasOwnProperty("sequenceType")&&(p.sequenceType=d.onnx.TypeProto.Sequence.toObject(i.sequenceType,s),s.oneofs&&(p.value="sequenceType")),i.mapType!=null&&i.hasOwnProperty("mapType")&&(p.mapType=d.onnx.TypeProto.Map.toObject(i.mapType,s),s.oneofs&&(p.value="mapType")),i.denotation!=null&&i.hasOwnProperty("denotation")&&(p.denotation=i.denotation),i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")&&(p.sparseTensorType=d.onnx.TypeProto.SparseTensor.toObject(i.sparseTensorType,s),s.oneofs&&(p.value="sparseTensorType")),i.optionalType!=null&&i.hasOwnProperty("optionalType")&&(p.optionalType=d.onnx.TypeProto.Optional.toObject(i.optionalType,s),s.oneofs&&(p.value="optionalType")),p},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TypeProto"},a.Tensor=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&p.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&d.onnx.TensorShapeProto.encode(s.shape,p.uint32(18).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Tensor;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.elemType=s.int32();break}case 2:{m.shape=d.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!l.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var p=d.onnx.TensorShapeProto.verify(s.shape);if(p)return"shape."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Tensor)return s;var p=new d.onnx.TypeProto.Tensor;if(s.elemType!=null&&(p.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.Tensor.shape: object expected");p.shape=d.onnx.TensorShapeProto.fromObject(s.shape)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=0,h.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(h.shape=d.onnx.TensorShapeProto.toObject(s.shape,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Tensor"},i})(),a.Sequence=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&d.onnx.TypeProto.encode(s.elemType,p.uint32(10).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Sequence;s.pos<h;){var b=s.uint32();b>>>3===1?m.elemType=d.onnx.TypeProto.decode(s,s.uint32()):s.skipType(b&7)}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var p=d.onnx.TypeProto.verify(s.elemType);if(p)return"elemType."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Sequence)return s;var p=new d.onnx.TypeProto.Sequence;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Sequence.elemType: object expected");p.elemType=d.onnx.TypeProto.fromObject(s.elemType)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=d.onnx.TypeProto.toObject(s.elemType,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Sequence"},i})(),a.Map=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.keyType=0,i.prototype.valueType=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.keyType!=null&&Object.hasOwnProperty.call(s,"keyType")&&p.uint32(8).int32(s.keyType),s.valueType!=null&&Object.hasOwnProperty.call(s,"valueType")&&d.onnx.TypeProto.encode(s.valueType,p.uint32(18).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Map;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.keyType=s.int32();break}case 2:{m.valueType=d.onnx.TypeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.keyType!=null&&s.hasOwnProperty("keyType")&&!l.isInteger(s.keyType))return"keyType: integer expected";if(s.valueType!=null&&s.hasOwnProperty("valueType")){var p=d.onnx.TypeProto.verify(s.valueType);if(p)return"valueType."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Map)return s;var p=new d.onnx.TypeProto.Map;if(s.keyType!=null&&(p.keyType=s.keyType|0),s.valueType!=null){if(typeof s.valueType!="object")throw TypeError(".onnx.TypeProto.Map.valueType: object expected");p.valueType=d.onnx.TypeProto.fromObject(s.valueType)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.keyType=0,h.valueType=null),s.keyType!=null&&s.hasOwnProperty("keyType")&&(h.keyType=s.keyType),s.valueType!=null&&s.hasOwnProperty("valueType")&&(h.valueType=d.onnx.TypeProto.toObject(s.valueType,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Map"},i})(),a.Optional=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&d.onnx.TypeProto.encode(s.elemType,p.uint32(10).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Optional;s.pos<h;){var b=s.uint32();b>>>3===1?m.elemType=d.onnx.TypeProto.decode(s,s.uint32()):s.skipType(b&7)}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var p=d.onnx.TypeProto.verify(s.elemType);if(p)return"elemType."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Optional)return s;var p=new d.onnx.TypeProto.Optional;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Optional.elemType: object expected");p.elemType=d.onnx.TypeProto.fromObject(s.elemType)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=d.onnx.TypeProto.toObject(s.elemType,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Optional"},i})(),a.SparseTensor=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&p.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&d.onnx.TensorShapeProto.encode(s.shape,p.uint32(18).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.SparseTensor;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.elemType=s.int32();break}case 2:{m.shape=d.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!l.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var p=d.onnx.TensorShapeProto.verify(s.shape);if(p)return"shape."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.SparseTensor)return s;var p=new d.onnx.TypeProto.SparseTensor;if(s.elemType!=null&&(p.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.SparseTensor.shape: object expected");p.shape=d.onnx.TensorShapeProto.fromObject(s.shape)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=0,h.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(h.shape=d.onnx.TensorShapeProto.toObject(s.shape,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.SparseTensor"},i})(),a})(),c.OperatorSetIdProto=(function(){function a(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.domain="",a.prototype.version=l.Long?l.Long.fromBits(0,0,!1):0,a.create=function(r){return new a(r)},a.encode=function(r,i){return i||(i=u.create()),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(10).string(r.domain),r.version!=null&&Object.hasOwnProperty.call(r,"version")&&i.uint32(16).int64(r.version),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.OperatorSetIdProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.domain=r.string();break}case 2:{p.version=r.int64();break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){return typeof r!="object"||r===null?"object expected":r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain)?"domain: string expected":r.version!=null&&r.hasOwnProperty("version")&&!l.isInteger(r.version)&&!(r.version&&l.isInteger(r.version.low)&&l.isInteger(r.version.high))?"version: integer|Long expected":null},a.fromObject=function(r){if(r instanceof d.onnx.OperatorSetIdProto)return r;var i=new d.onnx.OperatorSetIdProto;return r.domain!=null&&(i.domain=String(r.domain)),r.version!=null&&(l.Long?(i.version=l.Long.fromValue(r.version)).unsigned=!1:typeof r.version=="string"?i.version=parseInt(r.version,10):typeof r.version=="number"?i.version=r.version:typeof r.version=="object"&&(i.version=new l.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber())),i},a.toObject=function(r,i){i||(i={});var s={};if(i.defaults)if(s.domain="",l.Long){var p=new l.Long(0,0,!1);s.version=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.version=i.longs===String?"0":0;return r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.version!=null&&r.hasOwnProperty("version")&&(typeof r.version=="number"?s.version=i.longs===String?String(r.version):r.version:s.version=i.longs===String?l.Long.prototype.toString.call(r.version):i.longs===Number?new l.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber():r.version),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.OperatorSetIdProto"},a})(),c.OperatorStatus=(function(){var a={},r=Object.create(a);return r[a[0]="EXPERIMENTAL"]=0,r[a[1]="STABLE"]=1,r})(),c.FunctionProto=(function(){function a(r){if(this.input=[],this.output=[],this.attribute=[],this.attributeProto=[],this.node=[],this.opsetImport=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.name="",a.prototype.input=l.emptyArray,a.prototype.output=l.emptyArray,a.prototype.attribute=l.emptyArray,a.prototype.attributeProto=l.emptyArray,a.prototype.node=l.emptyArray,a.prototype.docString="",a.prototype.opsetImport=l.emptyArray,a.prototype.domain="",a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)i.uint32(34).string(r.input[s]);if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)i.uint32(42).string(r.output[s]);if(r.attribute!=null&&r.attribute.length)for(var s=0;s<r.attribute.length;++s)i.uint32(50).string(r.attribute[s]);if(r.node!=null&&r.node.length)for(var s=0;s<r.node.length;++s)d.onnx.NodeProto.encode(r.node[s],i.uint32(58).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(66).string(r.docString),r.opsetImport!=null&&r.opsetImport.length)for(var s=0;s<r.opsetImport.length;++s)d.onnx.OperatorSetIdProto.encode(r.opsetImport[s],i.uint32(74).fork()).ldelim();if(r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(82).string(r.domain),r.attributeProto!=null&&r.attributeProto.length)for(var s=0;s<r.attributeProto.length;++s)d.onnx.AttributeProto.encode(r.attributeProto[s],i.uint32(90).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.FunctionProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.name=r.string();break}case 4:{p.input&&p.input.length||(p.input=[]),p.input.push(r.string());break}case 5:{p.output&&p.output.length||(p.output=[]),p.output.push(r.string());break}case 6:{p.attribute&&p.attribute.length||(p.attribute=[]),p.attribute.push(r.string());break}case 11:{p.attributeProto&&p.attributeProto.length||(p.attributeProto=[]),p.attributeProto.push(d.onnx.AttributeProto.decode(r,r.uint32()));break}case 7:{p.node&&p.node.length||(p.node=[]),p.node.push(d.onnx.NodeProto.decode(r,r.uint32()));break}case 8:{p.docString=r.string();break}case 9:{p.opsetImport&&p.opsetImport.length||(p.opsetImport=[]),p.opsetImport.push(d.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 10:{p.domain=r.string();break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i)if(!l.isString(r.input[i]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i)if(!l.isString(r.output[i]))return"output: string[] expected"}if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var i=0;i<r.attribute.length;++i)if(!l.isString(r.attribute[i]))return"attribute: string[] expected"}if(r.attributeProto!=null&&r.hasOwnProperty("attributeProto")){if(!Array.isArray(r.attributeProto))return"attributeProto: array expected";for(var i=0;i<r.attributeProto.length;++i){var s=d.onnx.AttributeProto.verify(r.attributeProto[i]);if(s)return"attributeProto."+s}}if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var i=0;i<r.node.length;++i){var s=d.onnx.NodeProto.verify(r.node[i]);if(s)return"node."+s}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var i=0;i<r.opsetImport.length;++i){var s=d.onnx.OperatorSetIdProto.verify(r.opsetImport[i]);if(s)return"opsetImport."+s}}return r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain)?"domain: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.FunctionProto)return r;var i=new d.onnx.FunctionProto;if(r.name!=null&&(i.name=String(r.name)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.FunctionProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s)i.input[s]=String(r.input[s])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.FunctionProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s)i.output[s]=String(r.output[s])}if(r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.FunctionProto.attribute: array expected");i.attribute=[];for(var s=0;s<r.attribute.length;++s)i.attribute[s]=String(r.attribute[s])}if(r.attributeProto){if(!Array.isArray(r.attributeProto))throw TypeError(".onnx.FunctionProto.attributeProto: array expected");i.attributeProto=[];for(var s=0;s<r.attributeProto.length;++s){if(typeof r.attributeProto[s]!="object")throw TypeError(".onnx.FunctionProto.attributeProto: object expected");i.attributeProto[s]=d.onnx.AttributeProto.fromObject(r.attributeProto[s])}}if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.FunctionProto.node: array expected");i.node=[];for(var s=0;s<r.node.length;++s){if(typeof r.node[s]!="object")throw TypeError(".onnx.FunctionProto.node: object expected");i.node[s]=d.onnx.NodeProto.fromObject(r.node[s])}}if(r.docString!=null&&(i.docString=String(r.docString)),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.FunctionProto.opsetImport: array expected");i.opsetImport=[];for(var s=0;s<r.opsetImport.length;++s){if(typeof r.opsetImport[s]!="object")throw TypeError(".onnx.FunctionProto.opsetImport: object expected");i.opsetImport[s]=d.onnx.OperatorSetIdProto.fromObject(r.opsetImport[s])}}return r.domain!=null&&(i.domain=String(r.domain)),i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.input=[],s.output=[],s.attribute=[],s.node=[],s.opsetImport=[],s.attributeProto=[]),i.defaults&&(s.name="",s.docString="",s.domain=""),r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.input&&r.input.length){s.input=[];for(var p=0;p<r.input.length;++p)s.input[p]=r.input[p]}if(r.output&&r.output.length){s.output=[];for(var p=0;p<r.output.length;++p)s.output[p]=r.output[p]}if(r.attribute&&r.attribute.length){s.attribute=[];for(var p=0;p<r.attribute.length;++p)s.attribute[p]=r.attribute[p]}if(r.node&&r.node.length){s.node=[];for(var p=0;p<r.node.length;++p)s.node[p]=d.onnx.NodeProto.toObject(r.node[p],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.opsetImport&&r.opsetImport.length){s.opsetImport=[];for(var p=0;p<r.opsetImport.length;++p)s.opsetImport[p]=d.onnx.OperatorSetIdProto.toObject(r.opsetImport[p],i)}if(r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.attributeProto&&r.attributeProto.length){s.attributeProto=[];for(var p=0;p<r.attributeProto.length;++p)s.attributeProto[p]=d.onnx.AttributeProto.toObject(r.attributeProto[p],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.FunctionProto"},a})(),c})(),t.exports=d});function Oo(e,t){if(!e)throw new Error(typeof t=="string"?t:t())}function Fu(e){return new TextDecoder().decode(e)}var Fe,hi,jp,qt,Y0,dt,Ut,he,Bu,Eo,Ii,Si,De=C(()=>{"use strict";s0(),Fe=ce(Ai()),Dn(),hi=class{static arraysEqual(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}},jp=class{static preprocessInputShapes(e,t){let n=e.length===1?[1,e[0]]:e,o=t.length===1?[t[0],1]:t;return[n,o]}static postprocessOutputShape(e,t,n){t===1&&e.splice(e.length-2,1),n===1&&e.pop()}static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},qt=class fi{static calcShape(t,n,o=!1){let u=t.length,l=n.length;if(u===0)return n;if(l===0)return t;let d=Math.max(t.length,n.length),c=new Array(d);if(o){if(u<2||l<2)return;let a=jp.calcMatMulShape([t[u-2],t[u-1]],[n[l-2],n[l-1]]);if(a===void 0)return;[c[d-2],c[d-1]]=a}for(let a=o?3:1;a<=d;a++){let r=u-a<0?1:t[u-a],i=l-a<0?1:n[l-a];if(r!==i&&r>1&&i>1)return;c[d-a]=Math.max(r,i)}return c}static index(t,n){let o=new Array(n.length);return fi.fillIndex(t,n,o),o}static fillIndex(t,n,o){let u=t.length-n.length;for(let l=0;l<n.length;l++)o[l]=t[u+l]%n[l]}static calc(t,n,o,u,l){let d=fi.calcShape(t.dims,n.dims);if(d){if(u&&!he.areEqual(d,t.dims))return;let c=he.size(d),a=u?t:new pt(d,l||t.type);if(d.length===0)a.set([],o(t.get([]),n.get([])));else{let r=new Array(d.length),i=new Array(t.dims.length),s=new Array(n.dims.length),p=0,h=0,m=!1,b=!1;t.dims.length===0&&(p=t.get([]),m=!0),n.dims.length===0&&(h=n.get([]),b=!0);let x;for(let w=0;w<c;w++){x=w;for(let y=d.length-1;y>=0;y--)r[y]=x%d[y],x=Math.floor(x/d[y]);m||(fi.fillIndex(r,t.dims,i),p=t.get(i)),b||(fi.fillIndex(r,n.dims,s),h=n.get(s)),a.set(r,o(p,h))}}return a}}static isValidBroadcast(t,n){let o=t.length,u=n.length;if(o>u)return!1;for(let l=1;l<=o;l++)if(t[o-l]!==1&&t[o-l]!==n[u-l])return!1;return!0}static getBroadcastDims(t,n){let o=t.length,u=[];for(let l=0;l<o;l++){let d=o-1-l,c=t[d]||1;(n[n.length-1-l]||1)>1&&c===1&&u.unshift(d)}return u}},Y0=class{static getShapeOfGemmResult(e,t,n,o,u){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let l,d,c;t?(l=e[1],d=e[0]):(l=e[0],d=e[1]);let a=-1;if(o?(c=n[0],a=1):(c=n[1],a=0),n[a]!==d)throw new Error("dimension mismatch");if(l<=0||c<=0||d<=0)throw new Error("invalid shape specified");if(u&&!qt.isValidBroadcast(u,[l,c]))throw new Error("gemm: invalid bias shape for broadcast");return[l,c,d]}},dt=class Lu{static tensorDataTypeFromProto(t){switch(t){case Fe.onnx.TensorProto.DataType.INT8:return"int8";case Fe.onnx.TensorProto.DataType.UINT8:return"uint8";case Fe.onnx.TensorProto.DataType.BOOL:return"bool";case Fe.onnx.TensorProto.DataType.INT16:return"int16";case Fe.onnx.TensorProto.DataType.UINT16:return"uint16";case Fe.onnx.TensorProto.DataType.INT32:return"int32";case Fe.onnx.TensorProto.DataType.UINT32:return"uint32";case Fe.onnx.TensorProto.DataType.FLOAT:return"float32";case Fe.onnx.TensorProto.DataType.DOUBLE:return"float64";case Fe.onnx.TensorProto.DataType.STRING:return"string";case Fe.onnx.TensorProto.DataType.INT64:return"int32";case Fe.onnx.TensorProto.DataType.UINT64:return"uint32";default:throw new Error(`unsupported data type: ${Fe.onnx.TensorProto.DataType[t]}`)}}static tensorDataTypeStringToEnum(t){switch(t){case"int8":return Fe.onnx.TensorProto.DataType.INT8;case"uint8":return Fe.onnx.TensorProto.DataType.UINT8;case"bool":return Fe.onnx.TensorProto.DataType.BOOL;case"int16":return Fe.onnx.TensorProto.DataType.INT16;case"uint16":return Fe.onnx.TensorProto.DataType.UINT16;case"int32":return Fe.onnx.TensorProto.DataType.INT32;case"uint32":return Fe.onnx.TensorProto.DataType.UINT32;case"float32":return Fe.onnx.TensorProto.DataType.FLOAT;case"float64":return Fe.onnx.TensorProto.DataType.DOUBLE;case"string":return Fe.onnx.TensorProto.DataType.STRING;case"int64":return Fe.onnx.TensorProto.DataType.INT64;case"uint64":return Fe.onnx.TensorProto.DataType.UINT64;default:throw new Error(`unsupported data type: ${t}`)}}static tensorDimsFromProto(t){return t.map(n=>nn.isLong(n)?n.toNumber():n)}static tensorValueTypeFromProto(t){return{tensorType:Lu.tensorDataTypeFromProto(t.elemType),shape:{dims:Lu.tensorDimsFromProto(t.shape.dim.map(n=>n.dimValue))}}}static tensorDimsFromORTFormat(t){let n=[];for(let o=0;o<t.dimsLength();o++)n.push(Ut.longToNumber(t.dims(o)));return n}static tensorAttributesFromORTFormat(t){let n=[];for(let o=0;o<t.attributesLength();o++)n.push(t.attributes(o));return n}},Ut=class{static longToNumber(e){return nn.isLong(e)?e.toNumber():typeof e=="bigint"?Number(e):e}static isLong(e){return nn.isLong(e)||typeof e=="bigint"}},he=class gr{static size(t){return gr.getSizeFromDimensionRange(t,0,t.length)}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return gr.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return gr.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,o){let u=1;for(let l=n;l<o;l++){if(t[l]<=0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains 0 or negative values in them.");u*=t[l]}return u}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let o=new Array(n);o[n-1]=1,o[n-2]=t[n-1];for(let u=n-3;u>=0;--u)o[u]=o[u+1]*t[u+1];return o}static transpose(t){return t.slice().reverse()}static indicesToOffset(t,n,o){o===void 0&&(o=t.length);let u=0;for(let l=0;l<o;++l)u+=n[l]*t[l];return u}static offsetToIndices(t,n){let o=n.length;if(o===0)return[];if(o===1)return[t*n[0]];let u=new Array(n.length);for(let l=0;l<u.length-1;++l)u[l]=Math.floor(t/n[l]),t-=u[l]*n[l];return u[u.length-1]=t,u}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(o=>this.normalizeAxis(o,n))}static incrementIndex(t,n,o){if(n.length===0||t.length===0)throw new Error("Index incrementing unsupported for scalar Tensor");if(o===void 0)o=n.length;else if(o<=0||o>n.length)throw new Error("Incorrect axis to increment on");for(let u=o-1;u>=0&&(t[u]++,!(t[u]<n[u]));--u)t[u]=0}static calculateReshapedDims(t,n){if(n.length===0){if(t.length===0||gr.size(t)===1)return[];throw new Error("cannot reshape to a scalar Tensor")}let o=n.length,u=new Array(o),l=-1,d=1;for(let a=0;a<o;a++){if(n[a]<-1)throw new Error("a dimension in shape hints cannot be less than -1");if(n[a]===-1){if(l!==-1)throw new Error("at most one dimension in shape hints can be -1");l=a}else{if(n[a]===0){if(a>=t.length)throw new Error("the dimension with value zero exceeds the dimension size of the input tensor");u[a]=t[a]}else u[a]=n[a];d*=u[a]}}let c=gr.size(t);if(l!==-1){if(c%d!==0)throw new Error(`the input tensor cannot be reshaped to the requested shape. Input shape: [${t}] Output shape: [${n}]`);u[l]=c/d}else if(d!==c)throw new Error("reshapedDims and originalDims don't have matching sizes");return u}static sortBasedOnPerm(t,n){return n?n.map(o=>t[o]):t.slice().reverse()}static padShape(t,n){let o=t.length;return t.map((u,l)=>u+n[l]+n[l+o])}static areEqual(t,n){return t.length!==n.length?!1:t.every((o,u)=>o===n[u])}static validateDimsAndCalcSize(t){if(t.length>6)throw new TypeError("Only rank 0 to 6 is supported for tensor shape.");let n=1;for(let o of t){if(!Number.isInteger(o))throw new TypeError(`Invalid shape: ${o} is not an integer`);if(o<0||o>2147483647)throw new TypeError(`Invalid shape: length ${o} is not allowed`);n*=o}return n}static flattenShape(t,n){n<0&&(n+=t.length);let o=t.reduce((l,d)=>l*d,1),u=t.slice(n).reduce((l,d)=>l*d,1);return[o/u,u]}static squeezeShape(t,n){let o=new Array;n=gr.normalizeAxes(n,t.length);for(let u=0;u<t.length;u++){let l=n.indexOf(u)>=0;if(l&&t[u]!==1)throw new Error("squeeze an axis of size different than 1");(n.length===0&&t[u]>1||n.length>0&&!l)&&o.push(t[u])}return o}static unsqueezeShape(t,n){let o=new Array(t.length+n.length);o.fill(0);for(let l=0;l<n.length;l++){let d=gr.normalizeAxis(n[l],o.length);if(d>=o.length)throw new Error("'axes' has an out of range axis");if(o[d]!==0)throw new Error("'axes' has a duplicate axis");o[d]=1}let u=0;for(let l=0;l<o.length;l++)o[l]===0&&(o[l]=t[u++]);if(u!==t.length)throw new Error("the unsqueezed dimension could not be established");return o}},Bu=class J0{static splitShape(t,n,o,u){if(o.length===0){if(!u)throw new Error("need to know number of outputs when the 'split' attribute is not specified");J0.determineSplit(t[n],u,o)}let l=[],d=[0];for(let c=0;c<o.length;++c){c!==0&&d.push(d[c-1]+o[c-1]);let a=t.slice();a[n]=o[c],l.push(a)}return[l,d]}static determineSplit(t,n,o){if(t%n!==0)throw new Error("cannot split tensor to equal sized parts");for(let u=0;u<n;++u)o.push(t/n)}},Eo=class br{static adjustPoolAttributes(t,n,o,u,l,d){if(!t&&o.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let c=0;c<n.length-2;c++)c>=o.length?o.push(n[c+2]):o[c]=n[c+2];for(let c=0;c<o.length;c++)if(c<u.length){if(u[c]<0)throw new Error("strides should be greater than or equal to 1")}else u.push(1);for(let c=0;c<o.length;c++)if(c<l.length){if(l[c]<0)throw new Error("dilations should be greater than or equal to 1")}else l.push(1);for(let c=0;c<o.length*2;c++)if(c<d.length){if(d[c]<0)throw new Error("pad should be greater than or equal to 1")}else d.push(0);for(let c=0;c<o.length;c++){if(o[c]<=0)throw new Error("kernel shapes need to be greater than 0");if(d[c]>=o[c]||d[c+o.length]>=o[c])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,o,u,l,d){if(d){if(l.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(u.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let c=0;c<t.length-2;c++)br.adjustPadAndReturnShape(t[c+2],n[c],o[c],u[c],l,c,c+t.length-2,d)}}static computePoolOutputShape(t,n,o,u,l,d,c,a=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let r=[n[0],n[1]];return br.computeShapeHelper(t,n,r,o,u,l,d,c,a),r}static computeConvOutputShape(t,n,o,u,l,d,c){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let a=[t[0],n[0]];return br.computeShapeHelper(!1,t,a,o,u,l,d,c),a}static computeShapeHelper(t,n,o,u,l,d,c,a,r=0){if(t)for(let i=0;i<n.length-2;i++)o.push(1);else for(let i=0;i<n.length-2;i++)o.push(br.adjustPadAndReturnShape(n[i+2],u[i],l[i],d[i],c,i,i+n.length-2,a,r))}static computeOutputSize(t,n,o,u,l){let d=Math.floor(t/n)+1;return l===1&&(d=Math.ceil(t/n)+1,(d-1)*n>=o+u&&(d-=1)),d}static adjustPadAndReturnShape(t,n,o,u,l,d,c,a,r=0){let i=o*(u-1)+1;if(a&&a!=="NOTSET")switch(a){case"VALID":return l[d]=0,l[c]=0,br.computeOutputSize(t-i,n,t,0,r);case"SAME_LOWER":case"SAME_UPPER":if(o!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let s=(Math.floor((t+n-1)/n)-1)*n+u-t;return l[d]=Math.floor(a==="SAME_LOWER"?(s+1)/2:s/2),l[c]=s-l[d],br.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}default:throw new Error("Unsupported AutoPad type")}else return br.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}},Ii=-34028234663852886e22,Si=34028234663852886e22});function DS(e){switch(e){case"bool":case"int8":case"uint8":return 1;case"int16":case"uint16":return 2;case"int32":case"uint32":case"float32":return 4;case"float64":return 8;default:throw new Error(`cannot calculate sizeof() on type ${e}`)}}function Up(e){switch(e){case ge.onnx.TensorProto.DataType.UINT8:case ge.onnx.TensorProto.DataType.INT8:case ge.onnx.TensorProto.DataType.BOOL:return 1;case ge.onnx.TensorProto.DataType.UINT16:case ge.onnx.TensorProto.DataType.INT16:return 2;case ge.onnx.TensorProto.DataType.FLOAT:case ge.onnx.TensorProto.DataType.INT32:case ge.onnx.TensorProto.DataType.UINT32:return 4;case ge.onnx.TensorProto.DataType.INT64:case ge.onnx.TensorProto.DataType.DOUBLE:case ge.onnx.TensorProto.DataType.UINT64:return 8;default:throw new Error(`cannot calculate sizeof() on type ${ge.onnx.TensorProto.DataType[e]}`)}}function CS(e,t){return new(Q0(t))(e)}function Q0(e){switch(e){case"bool":case"uint8":return Uint8Array;case"int8":return Int8Array;case"int16":return Int16Array;case"uint16":return Uint16Array;case"int32":return Int32Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"float32":return Float32Array;case"float64":return Float64Array;default:throw new Error("unspecified error")}}function ju(e,t){if(t===ge.onnx.TensorProto.DataType.INT64||t===xo.TensorDataType.INT64){if(e.greaterThanOrEqual(2147483648)||e.lessThan(-2147483648))throw new TypeError("int64 is not supported")}else if(t===ge.onnx.TensorProto.DataType.UINT32||t===xo.TensorDataType.UINT32||t===ge.onnx.TensorProto.DataType.UINT64||t===xo.TensorDataType.UINT64){if(e.greaterThanOrEqual(4294967296)||e.lessThan(0))throw new TypeError("uint64 is not supported")}else throw new TypeError(`not a LONG type: ${ge.onnx.TensorProto.DataType[t]}`);return e.toNumber()}function Vp(e,t,n){switch(t){case ge.onnx.TensorProto.DataType.BOOL:case ge.onnx.TensorProto.DataType.UINT8:return e.getUint8(n);case ge.onnx.TensorProto.DataType.INT8:return e.getInt8(n);case ge.onnx.TensorProto.DataType.UINT16:return e.getUint16(n,!0);case ge.onnx.TensorProto.DataType.INT16:return e.getInt16(n,!0);case ge.onnx.TensorProto.DataType.FLOAT:return e.getFloat32(n,!0);case ge.onnx.TensorProto.DataType.INT32:return e.getInt32(n,!0);case ge.onnx.TensorProto.DataType.UINT32:return e.getUint32(n,!0);case ge.onnx.TensorProto.DataType.INT64:return ju(nn.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!1),t);case ge.onnx.TensorProto.DataType.DOUBLE:return e.getFloat64(n,!0);case ge.onnx.TensorProto.DataType.UINT64:return ju(nn.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!0),t);default:throw new Error(`cannot read from DataView for type ${ge.onnx.TensorProto.DataType[t]}`)}}var qp,ge,pt,Dn=C(()=>{"use strict";qp=ce(RI()),s0(),Uo(),ge=ce(Ai()),De(),pt=class $o{constructor(t,n,o,u,l,d=qp.Guid.create()){this.dims=t,this.type=n,this.dataProvider=o,this.asyncDataProvider=u,this.cache=l,this.dataId=d,this.size=he.validateDimsAndCalcSize(t);let c=this.size,a=o===void 0&&u===void 0&&l===void 0;if(l!==void 0&&l.length!==c)throw new RangeError("Input dims doesn't match data length.");if(n==="string"){if(l!==void 0&&(!Array.isArray(l)||!l.every(r=>typeof r=="string")))throw new TypeError("cache should be a string array");a&&(this.cache=new Array(c))}else{if(l!==void 0){let r=Q0(n);if(!(l instanceof r))throw new TypeError(`cache should be type ${r.name}`)}if(a){let r=new ArrayBuffer(c*DS(n));this.cache=CS(r,n)}}}get data(){if(this.cache===void 0){let t=this.dataProvider(this.dataId);if(t.length!==this.size)throw new Error("Length of data provided by the Data Provider is inconsistent with the dims of this Tensor.");this.cache=t}return this.cache}get stringData(){if(this.type!=="string")throw new TypeError("data type is not string");return this.data}get integerData(){switch(this.type){case"uint8":case"int8":case"uint16":case"int16":case"int32":case"uint32":case"bool":return this.data;default:throw new TypeError("data type is not integer (uint8, int8, uint16, int16, int32, uint32, bool)")}}get floatData(){switch(this.type){case"float32":case"float64":return this.data;default:throw new TypeError("data type is not float (float32, float64)")}}get numberData(){if(this.type!=="string")return this.data;throw new TypeError("type cannot be non-number (string)")}get(t){return this.data[he.indicesToOffset(t,this.strides)]}set(t,n){this.data[he.indicesToOffset(t,this.strides)]=n}async getData(){return this.cache===void 0&&(this.cache=await this.asyncDataProvider(this.dataId)),this.cache}get strides(){return this._strides||(this._strides=he.computeStrides(this.dims)),this._strides}static fromProto(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=dt.tensorDataTypeFromProto(t.dataType),o=dt.tensorDimsFromProto(t.dims),u=new $o(o,n);if(n==="string")t.stringData.forEach((l,d)=>{u.data[d]=Fu(l)});else if(t.rawData&&typeof t.rawData.byteLength=="number"&&t.rawData.byteLength>0){let l=u.data,d=new DataView(t.rawData.buffer,t.rawData.byteOffset,t.rawData.byteLength),c=Up(t.dataType),a=t.rawData.byteLength/c;if(t.rawData.byteLength%c!==0)throw new Error("invalid buffer length");if(l.length!==a)throw new Error("buffer length mismatch");for(let r=0;r<a;r++){let i=Vp(d,t.dataType,r*c);l[r]=i}}else{let l;switch(t.dataType){case ge.onnx.TensorProto.DataType.FLOAT:l=t.floatData;break;case ge.onnx.TensorProto.DataType.INT32:case ge.onnx.TensorProto.DataType.INT16:case ge.onnx.TensorProto.DataType.UINT16:case ge.onnx.TensorProto.DataType.INT8:case ge.onnx.TensorProto.DataType.UINT8:case ge.onnx.TensorProto.DataType.BOOL:l=t.int32Data;break;case ge.onnx.TensorProto.DataType.INT64:l=t.int64Data;break;case ge.onnx.TensorProto.DataType.DOUBLE:l=t.doubleData;break;case ge.onnx.TensorProto.DataType.UINT32:case ge.onnx.TensorProto.DataType.UINT64:l=t.uint64Data;break;default:throw new Error("unspecific error")}if(l==null)throw new Error("failed to populate data from a tensorproto value");let d=u.data;if(d.length!==l.length)throw new Error("array length mismatch");for(let c=0;c<l.length;c++){let a=l[c];nn.isLong(a)?d[c]=ju(a,t.dataType):d[c]=a}}return u}static fromData(t,n,o){return new $o(n,o,void 0,void 0,t)}static fromOrtTensor(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=dt.tensorDimsFromORTFormat(t),o=dt.tensorDataTypeFromProto(t.dataType()),u=new $o(n,o);if(o==="string")for(let l=0;l<t.stringDataLength();l++)u.data[l]=t.stringData(l);else if(t.rawDataArray()&&typeof t.rawDataLength()=="number"&&t.rawDataLength()>0){let l=u.data,d=new DataView(t.rawDataArray().buffer,t.rawDataArray().byteOffset,t.rawDataLength()),c=Up(t.dataType()),a=t.rawDataLength()/c;if(t.rawDataLength()%c!==0)throw new Error("invalid buffer length");if(l.length!==a)throw new Error("buffer length mismatch");for(let r=0;r<a;r++){let i=Vp(d,t.dataType(),r*c);l[r]=i}}return u}}});function Te(e){return e===1?e_:t_}function NS(e){let t=Te(e);return`${t.version}
      precision highp float;
      ${t.attribute} vec3 position;
      ${t.attribute} vec2 textureCoord;

      ${t.varyingVertex} vec2 TexCoords;

      void main()
      {
          gl_Position = vec4(position, 1.0);
          TexCoords = textureCoord;
      }`}function zS(e){let t=Te(e);return`${t.version}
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

    `}function RS(e,t){let n=Te(e);return`
  void main() {
    int indices[${t}];
    toVec(TexCoords, indices);
    vec4 result = vec4(process(indices));
    ${n.output} = result;
  }
  `}var e_,t_,qe=C(()=>{"use strict";e_={version:"",attribute:"attribute",varyingVertex:"varying",varyingFrag:"varying",texture2D:"texture2D",output:"gl_FragColor",outputDeclaration:""},t_={version:"#version 300 es",attribute:"in",varyingVertex:"out",varyingFrag:"in",texture2D:"texture",output:"outputColor",outputDeclaration:"out vec4 outputColor;"}}),Se=C(()=>{"use strict"});async function Gp(e,t=o=>0,n){return new Promise((o,u)=>{let l=0,d=()=>{if(e()){o();return}l++;let c=t(l);if(n!=null&&l>=n){u();return}setTimeout(d,c)};d()})}function Ya(e){return Oo(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)}function MS(e){return Oo(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)+"AtOutCoords"}function Yn(e,t){let n=JSON.parse(JSON.stringify(e));return n=t,n}function Jn(e,t){return t.map(n=>e[n]).join(", ")}function wr(e){if(e<=1)return"int";if(e===2)return"ivec2";if(e===3)return"ivec3";if(e===4)return"ivec4";if(e===5)return"ivec5";if(e===6)return"ivec6";throw Error(`GPU for rank ${e} is not yet supported`)}function En(e=6){return["x","y","z","w","u","v"].slice(0,e)}var Qt=C(()=>{"use strict";De()});function FS(e,t){return En(t).map(n=>`${e}.${n}`)}function Al(e,t){return t===1?[e]:FS(e,t)}function Pi(){return`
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
  `}var Cn=C(()=>{"use strict";Qt()});function BS(e,t,n){if(e===0)return"false";if(e===1)return`rc > ${t[0]}`;let o="";for(let u=e-2;u<e;u++)o+=`${n[u]} >= ${t[u-e+2]}`,u<e-1&&(o+="||");return o}function LS(e,t){let n=e.length;if(n===0)return"getA(), 0, 0, 0";if(n===1)return`getA(rc),
            rc + 1 >= ${e[0]} ? 0. : getA(rc + 1),
            0, 0`;let o="r, c",u="r, cp1",l="rp1, c",d="rp1, cp1",c="";if(n>2)for(let a=0;a<n-2;++a)c=c+`${t[a]},`;return`getA(${c}${o}),
          rEdge ? 0. : getA(${c}${l}),
          cEdge ? 0. : getA(${c}${u}),
          rEdge || cEdge ? 0. : getA(${c}${d})`}function jS(e,t,n,o){return e===0||e===1?"":`
    int r = ${t[e-2]};
    int c = ${t[e-1]};
    int rp1 = ${t[e-2]} + 1;
    int cp1 = ${t[e-1]} + 1;
    bool rEdge = rp1 >= ${o};
    bool cEdge = cp1 >= ${n};
    `}var Ja,Wp,r_,US=C(()=>{"use strict";qe(),Se(),Qt(),Cn(),Ja={name:"pack",inputNames:["A"],inputTypes:[1]},Wp=(e,t)=>{let n=Te(e.session.backend.glContext.version),o=t.dims,u=o.length,l=t.dims.length,d=wr(l),c=Al("rc",l),a=jS(l,c,o[o.length-2],o[o.length-1]),r;u===0?r=[1,1]:u===1?r=[o[0],1]:r=[o[l-1],o[l-2]];let i=BS(l,r,c),s=LS(o,c),p=`
        void main() {
          ${d} rc = getOutputCoords();

          if(${i}) {
            ${n.output} = vec4(0);
          } else {
            ${a}

            ${n.output} = vec4(${s});
          }
        }
      `;return{...Ja,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:2},shaderSource:p}},r_=(e,t)=>({...Ja,get:()=>Wp(e,t)})});function Hp(e){if(e.length===0)return[1,1,1];let t=1;for(let n=0;n<e.length-2;++n)t*=e[n];return[t,e.length>1?e[e.length-2]:1,e[e.length-1]]}function VS(e,t){let n=!1;return e.length===0||t.length===0?n=!0:e.length<2||t.length<2?n=e[e.length-1]===t[t.length-1]:n=e[e.length-1]===t[t.length-1]&&e[e.length-2]===t[t.length-2],n}function qS(e){let t=he.computeStrides(e),n=["b","r","c"],o="index";return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t.map((u,l)=>{let d=`int ${n[l]} = ${o} / ${u}`,c=l===t.length-1?`int ${n[l+1]} = ${o} - ${n[l]} * ${u}`:`index -= ${n[l]} * ${u}`;return`${d}; ${c};`}).join("")}
      return ivec3(b, r, c);
    }
  `}function GS(e){let t=he.computeStrides(e);return`
  int getFlattenedIndex(ivec3 coords) {
    // reverse y, z order
    return coords.x * ${t[0]} + coords.z * ${t[1]} + coords.y;
  }
`}var Kp,Xp,n_,WS=C(()=>{"use strict";De(),qe(),Se(),Cn(),Kp=e=>({name:"Reshape (packed)",inputTypes:[2],inputNames:["A"],cacheHint:`${e}`}),Xp=(e,t,n,o)=>{let u=t.dims,l=o,d="";for(let r=0;r<4;r++){let i="";switch(r){case 0:i="outputCoords = rc;";break;case 1:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z);";break;case 2:i="outputCoords = ivec3(rc.x, rc.y, rc.z+1);";break;case 3:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z+1);";break;default:throw new Error}d+=`
        ${i}
        ${r>0?"if(outputCoords.y < rows && outputCoords.z < cols){":""}
          int flattenedIndex = getFlattenedIndex(outputCoords);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flattenedIndex);
          vec2 innerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${r}] = getChannel(getA(inputRC.x, inputRC.y, inputRC.z), innerDims);

        ${r>0?"}":""}
      `}let c=Te(e.session.backend.glContext.version),a=`
      ${qS(u)}
      ${GS(l)}
      ${Pi()}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.0);

        ivec3 outputCoords;
        int rows = ${l[2]};
        int cols = ${l[1]};

        ${d}
        ${c.output} = result;
      }
    `;return{...n,output:{dims:l,type:t.type,textureType:2},shaderSource:a,hasMain:!0}},n_=(e,t,n)=>{let o=Kp(n);return{...o,get:()=>Xp(e,t,o,n)}}}),Uu,HS=C(()=>{"use strict";qe(),Se(),Uu=(e,t)=>{let n=t.shape,o=Te(e.session.backend.glContext.version),u=`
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
    }`,l={name:"Uint8Encode",inputTypes:[0],inputNames:["X"],output:{dims:n,type:t.tensor.type,textureType:3},shaderSource:u,hasMain:!0};return e.executeProgram(l,[t.tensor])}});function KS(e,t){if(e===1)return"rc";let n="";for(let o=0;o<e;o++)n+=t[o],o<e-1&&(n+=",");return n}var Qa,Zp,i_,XS=C(()=>{"use strict";qe(),Se(),Qt(),Cn(),Qa={name:"unpack",inputNames:["A"],inputTypes:[2]},Zp=(e,t)=>{let n=t.dims.length,o=Al("rc",n),u=o.slice(-2),l=wr(n),d=Pi(),c=t.dims.length===0?"":KS(n,o),a=n<=1?"rc":`vec2(${u.join(",")})`,r=Te(e.session.backend.glContext.version),i=`
    ${d}
    void main() {
      ${l} rc = getOutputCoords();

       // Sample the texture with the coords to get the rgba channel value.
       vec4 packedInput = getA(${c});

       ${r.output} = vec4(getChannel(packedInput, ${a}), 0, 0, 0);
     }
   `;return{...Qa,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:i}},i_=(e,t)=>({...Qa,get:()=>Zp(e,t)})}),o_,Vu,a_,Ao=C(()=>{"use strict";Ct(),o_=class{constructor(e,t=1){if(t===1)this.internalFormat=e.R32F,this.format=e.RED,this.textureType=e.FLOAT,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA32F,this.format=e.RGBA,this.textureType=e.FLOAT,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){let n,o;return e.constructor!==Float32Array&&(We.warning("Encoder","data was not of type Float32; creating new Float32Array"),o=new Float32Array(e)),t*this.channelSize>e.length?(We.warning("Encoder","Source data too small. Allocating larger array"),o=e,n=this.allocate(t*this.channelSize),o.forEach((u,l)=>n[l]=u)):(o=e,n=o),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,o)=>o%4===0).subarray(0,t):e.subarray(0,t)}},Vu=class{constructor(e,t=1,n){if(t!==1&&t!==4)throw new Error(`Invalid number of channels: ${t}`);this.internalFormat=e.RGBA,this.format=e.RGBA,this.channelSize=t,this.textureType=n||e.FLOAT}encode(e,t){let n=e;return this.channelSize===1&&(We.verbose("Encoder","Exploding into a larger array"),n=this.allocate(t),e.forEach((o,u)=>n[u*4]=o)),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,o)=>o%4===0).subarray(0,t):e.subarray(0,t)}},a_=class{constructor(e,t=1){if(this.channelSize=4,t===1)this.internalFormat=e.ALPHA,this.format=e.ALPHA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA,this.format=e.RGBA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}allocate(e){return new Uint8Array(e*this.channelSize)}decode(e,t){if(e instanceof Uint8Array)return e.subarray(0,t);throw new Error(`Invalid array type: ${e.constructor}`)}}}),vi,s_,qu,ZS=C(()=>{"use strict";De(),Se(),vi=(e,t,n)=>{let o=n===0||n===1?1:4,u=n===2,l=n===1||n===2,d=n===4?t.length-1:void 0,c=n===4?t.map((a,r)=>r===t.length-1?a*4:a):void 0;return qu(e,t,o,c,{isPacked:u,reverseWH:l,breakAxis:d})},s_=(e,t,n)=>{let o=vi(e,t,n);return[o.width,o.height]},qu=(e,t,n=1,o,u)=>{let l=!!(u&&u.isPacked),[d,c]=e.computeTextureWH(l&&o||t,u),a=t.length,r=t.slice(0);if(a===0&&(r=[1]),n===1)o=t;else if(l){if(n!==4)throw new Error("a packed texture must be 4-channel");o=t,a>0&&(r[a-1]=Math.ceil(r[a-1]/2)),a>1&&(r[a-2]=Math.ceil(r[a-2]/2))}else if(!o)throw new Error("Unpacked shape is needed when using channels > 1");return{width:d,height:c,channels:n,isPacked:l,shape:r,strides:he.computeStrides(r),unpackedShape:o,reversedWH:u&&u.reverseWH}}}),Yp,u_,YS=C(()=>{"use strict";Ct(),Dn(),De(),US(),WS(),HS(),XS(),Ao(),ZS(),Se(),Yp=(e,t)=>{let n=t.map(u=>`${u.unpackedShape.join(",")};${u.width}x${u.height}`).join("_"),o=e.name;return e.cacheHint&&(o+="["+e.cacheHint+"]"),o+=":"+n,o},u_=class{constructor(e){this.session=e,this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map}calculateTextureWidthAndHeight(e,t){return s_(this.session.layoutStrategy,e,t)}executeProgram(e,t){if(t.length<e.inputNames.length)throw new Error(`Input size mustn't be less than ${e.inputNames.length}.`);if(e.inputNames.length!==e.inputTypes.length)throw new Error("input names size does not match input types");let n=[];for(let a=0;a<e.inputNames.length;++a)n[a]=this.getOrCreateTextureData(t[a],e.inputTypes[a]);let o=Yp(e,n),u=this.session.programManager.getArtifact(o),l=u?u.programInfo:typeof e.get=="function"?e.get():e,d=vi(this.session.layoutStrategy,l.output.dims,l.output.textureType),c=this.createTextureData(d,l.output.type);return u||(u=this.session.programManager.build(l,n,c),this.session.programManager.setArtifact(o,u)),this.runProgram(u,n,c),c}run(e,t){return this.executeProgram(e,t).tensor}runProgram(e,t,n){for(let o=0;o<t.length;++o)if(!!t[o].isPacked!=(e.programInfo.inputTypes[o]===2))throw new Error(`input[${o}] property packed inconsistent`);if(!!n.isPacked!=(e.programInfo.output.textureType===2))throw new Error("output property packed inconsistent");this.session.programManager.run(e,t,n)}getOrCreateTextureData(e,t){let n=this.getTextureData(e.dataId,t===2);if(!n&&(n=this.getTextureData(e.dataId,t!==2),n))return t===2?this.pack(n):this.unpack(n);if(!n){let o=vi(this.session.layoutStrategy,e.dims,t);if(t===4){let u=e.dims;if(u.length===4){let l=[u[0],Math.ceil(u[1]*u[2]*u[3]/4)],d=vi(this.session.layoutStrategy,l,t),c=e.numberData;if(u[1]*u[2]*u[3]%4!==0){let a=u[0],r=u[1]*u[2]*u[3],i=Math.ceil(r*1/4)*4,s=a*i;c=new Float32Array(s);for(let p=0;p<a;++p){let h=p*r,m=p*i+p%1*r;c.set(e.numberData.subarray(h,h+r),m)}}return this.createTextureData(d,e.type,c,e,1)}}if(t===2){let u=qu(this.session.layoutStrategy,e.dims,1,[],{reverseWH:!0}),l=this.createTextureData(u,e.type,e.numberData,e,1);n=this.pack(l)}else n=this.createTextureData(o,e.type,e.numberData,e,1)}return n}createTextureDataFromLayoutBindTensor(e,t,n,o){return this.createTextureData(e,t,n,o,1)}createTextureData(e,t,n,o,u){We.verbose("InferenceHandler",`Creating TextureData: layout:[${JSON.stringify(e)}]`);let l=this.session.textureManager.createTextureFromLayout(t,e,n,u);return this.createTextureDataFromTexture(e,t,l,o)}reshapeUnpacked(e,t){let n=this.getOrCreateTextureData(e,0),o={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:he.computeStrides(t),unpackedShape:t};return this.createTextureDataFromTexture(o,e.type,n.texture).tensor}reshapePacked(e,t){let n=this.getOrCreateTextureData(e,2);if(VS(e.dims,t)){let c={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:he.computeStrides(t),unpackedShape:t,isPacked:!0};return this.createTextureDataFromTexture(c,e.type,n.texture).tensor}let o=Hp(e.dims),u=Hp(t),l=this.reshapePacked(e,o),d=this.run(n_(this,l,u),[l]);return this.reshapePacked(d,t)}cast(e,t){let n=this.getOrCreateTextureData(e,0);return this.createTextureDataFromTexture(n,t,n.texture).tensor}createTextureDataFromTexture(e,t,n,o,u){let l={...e,tensor:o||new pt(e.unpackedShape,t,d=>this.readTexture(l),async d=>this.readTextureAsync(l),void 0,u),texture:n};return this.setTextureData(l.tensor.dataId,l,e.isPacked),l}getTextureData(e,t=!1){return this.session.isInitializer(e)?this.session.getTextureData(e,t):t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){this.session.isInitializer(e)?this.session.setTextureData(e,t,n):(n?this.packedTextureDataCache:this.unpackedTextureDataCache).set(e,t)}isTextureLayoutCached(e,t=!1){return!!this.getTextureData(e.dataId,t)}dispose(){this.session.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.unpackedTextureDataCache=new Map}readTexture(e){return e.isPacked?this.readTexture(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTexture(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(Uu(this,e))}async readTextureAsync(e){return e.isPacked?this.readTextureAsync(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTextureAsync(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(Uu(this,e))}pack(e){return this.executeProgram(r_(this,e.tensor),[e.tensor])}unpack(e){return this.executeProgram(i_(this,e.tensor),[e.tensor])}}}),Jp,Be,Qe=C(()=>{"use strict";Jp=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Be=e=>new Jp(e)}),es,l_,d_,Qp,eh,JS=C(()=>{"use strict";Qe(),qe(),Se(),es={name:"BatchNormalization",inputNames:["A","Scale","B","Mean","Variance"],inputTypes:[0,0,0,0,0]},l_=(e,t,n)=>(eh(t),[e.run({...es,cacheHint:n.cacheKey,get:()=>Qp(e,t,n)},t)]),d_=e=>{let t=e.attributes.getFloat("epsilon",1e-5),n=e.attributes.getFloat("momentum",.9),o=e.attributes.getInt("spatial",1);return Be({epsilon:t,momentum:n,spatial:o})},Qp=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),u=t[0].dims.length,[l,d]=e.calculateTextureWidthAndHeight(t[1].dims,0),c=`
  float process(int[${u}] indices) {
    vec2 position = offsetToCoords(indices[1], ${l}, ${d});
    float scale = getColorAsFloat(${o.texture2D}(Scale, position));
    float mean = getColorAsFloat(${o.texture2D}(Mean, position));
    float variance = getColorAsFloat(${o.texture2D}(Variance, position));
    float b = getColorAsFloat(${o.texture2D}(B, position));

    return scale * ( (_A(indices) - mean) / sqrt(variance + float(${n.epsilon})) ) + b;
  }`;return{...es,output:{dims:t[0].dims,type:t[0].type,textureType:0},shaderSource:c}},eh=e=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs.");let t=e[0],n=e[1],o=e[2],u=e[3],l=e[4];if(t.dims.length<3||n.dims.length!==1||o.dims.length!==1||u.dims.length!==1||l.dims.length!==1)throw new Error("invalid input shape.");if(n.dims[0]!==t.dims[1]||o.dims[0]!==t.dims[1]||u.dims[0]!==t.dims[1]||l.dims[0]!==t.dims[1])throw new Error("invalid input shape.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||o.type!=="float32"&&o.type!=="float64"||u.type!=="float32"&&u.type!=="float64"||l.type!=="float32"&&l.type!=="float64")throw new Error("invalid input tensor types.")}}),c_,Nn,Y,Gu,p_,xr=C(()=>{"use strict";c_=class{constructor(e,t,n,o){this.glContext=e,this.programInfo=t,this.inputTextureLayouts=n,this.outputTextureLayout=o}},Nn=class{constructor(e){this.context=e}},Y=class{constructor(e,t){this.routineBody=e,this.dependencies=t}},Gu=class{constructor(e,t,n){this.name=e,n?this.dependencies=n:this.dependencies=[],t&&(this.routineBody=t)}addDependency(e){e&&this.dependencies.push(e)}},p_=class{static returnOrderedNodes(e){if(!e||e.length===0)return[];if(e.length===1)return e;let t=new Set,n=new Set,o=new Array;return this.createOrderedNodes(e,t,n,o),o}static createOrderedNodes(e,t,n,o){for(let u=0;u<e.length;++u)this.dfsTraverse(e[u],t,n,o)}static dfsTraverse(e,t,n,o){if(!e||n.has(e.name))return;if(t.has(e.name))throw new Error("Cyclic dependency detected. Can't topologically sort routines needed for shader.");t.add(e.name);let u=e.dependencies;if(u&&u.length>0)for(let l=0;l<u.length;++l)this.dfsTraverse(u[l],t,n,o);o.push(e),n.add(e.name),t.delete(e.name)}}});function QS(){let e="add_";return{body:`
  float ${e}(float a, float b) {
    return a + b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 + v2;
  }
  `,name:e,type:0}}function eO(){let e="div_";return{body:`
  float ${e}(float a, float b) {
    return a / b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 / v2;
  }
  `,name:e,type:0}}function tO(){let e="mul_";return{body:`
  float ${e}(float a, float b) {
    return a * b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 * v2;
  }
  `,name:e,type:0}}function rO(){let e="sub_";return{body:`
  float ${e}(float a, float b) {
    return a - b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 - v2;
  }
  `,name:e,type:0}}function nO(){let e="equal_";return{body:`
  float ${e}(float a, float b) {
    return float(a == b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(equal(v1, v2));
  }
  `,name:e,type:0}}function iO(){let e="greater_";return{body:`
  float ${e}(float a, float b) {
    return float(a > b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r > v2.r ,
      v1.g > v2.g,
      v1.b > v2.b,
      v1.a > v2.a );
  }
  `,name:e,type:0}}function oO(){let e="less_";return{body:`
  float ${e}(float a, float b) {
    return float(a < b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r < v2.r ,
                v1.g < v2.g,
                v1.b < v2.b,
                v1.a < v2.a );
  }
  `,name:e,type:0}}function aO(){let e="and_";return{body:`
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
  `,name:e,type:0}}function sO(){return{body:`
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
  `,name:"or_",type:0}}function uO(){let e="xor_";return{body:`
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
  `,name:e,type:0}}function lO(){return cO("pow")}function dO(){let e="prelu_";return{body:`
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
  `,name:e,type:0}}function cO(e){let t=`${e}_`;return{body:`
  float ${t}(float a, float b) {
    return ${e}(a, b);
  }
  vec4 ${t}(vec4 v1, vec4 v2) {
    return ${e}(v1, v2);
  }
  `,name:t,type:0}}var ut,th,h_,f_,m_,g_,b_,y_,__,w_,v_,x_,$_,T_,pO=C(()=>{"use strict";De(),xr(),qe(),Se(),ut=(e,t,n,o=t[0].type,u)=>{let l=e.session.pack?2:0;return{name:n.name,inputNames:["A","B"],inputTypes:[l,l],cacheHint:u,get:()=>th(e,t,n,o)}},th=(e,t,n,o=t[0].type)=>{let u=e.session.pack?2:0,l=!he.areEqual(t[0].dims,t[1].dims),d=t[0].dims,c=e.session.pack;if(l){let i=qt.calcShape(t[0].dims,t[1].dims,!1);if(!i)throw new Error("Can't perform binary op on the given tensors");d=i;let s=d.length,p=t[0].dims.length!==0?t[0].dims.length:1,h=t[1].dims.length!==0?t[1].dims.length:1,m=t[0].dims.length!==0?"bcastIndices_A(indices, aindices);":"aindices[0] = 0;",b=t[1].dims.length!==0?"bcastIndices_B(indices, bindices);":"bindices[0] = 0;",x=Te(e.session.backend.glContext.version),w=c?`
      ${n.body}
      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();
        vec4 result = ${n.name}(a, b);
        ${x.output} = result;
      }`:`
      ${n.body}
      float process(int indices[${s}]) {
        int aindices[${p}];
        int bindices[${h}];
        ${m}
        ${b}
        return ${n.name}(_A(aindices), _B(bindices));
      }`;return{name:n.name,inputNames:["A","B"],inputTypes:[u,u],output:{dims:d,type:o,textureType:u},shaderSource:w,hasMain:c}}let a=Te(e.session.backend.glContext.version),r=`
    ${n.body}
    void main() {
      vec4 v1 = ${a.texture2D}(A, TexCoords);
      vec4 v2 = ${a.texture2D}(B, TexCoords);
      vec4 result = ${n.name}(v1, v2);
      ${a.output} = result;
    }
    `;return{name:n.name,inputNames:["A","B"],inputTypes:[u,u],output:{dims:t[0].dims,type:o,textureType:u},shaderSource:r,hasMain:!0}},h_=(e,t)=>[e.run(ut(e,t,QS()),t)],f_=(e,t)=>[e.run(ut(e,t,aO(),"bool"),t)],m_=(e,t)=>[e.run(ut(e,t,eO()),t)],g_=(e,t)=>[e.run(ut(e,t,nO(),"bool"),t)],b_=(e,t)=>[e.run(ut(e,t,iO(),"bool"),t)],y_=(e,t)=>[e.run(ut(e,t,oO(),"bool"),t)],__=(e,t)=>[e.run(ut(e,t,tO()),t)],w_=(e,t)=>[e.run(ut(e,t,sO(),"bool"),t)],v_=(e,t)=>[e.run(ut(e,t,lO()),t)],x_=(e,t)=>[e.run(ut(e,t,dO()),t)],$_=(e,t)=>[e.run(ut(e,t,rO()),t)],T_=(e,t)=>[e.run(ut(e,t,uO(),"bool"),t)]}),I_,S_,rh,hO=C(()=>{"use strict";De(),I_=(e,t,n)=>(rh(t),[e.cast(t[0],n)]),S_=e=>dt.tensorDataTypeFromProto(e.attributes.getInt("to")),rh=e=>{if(!e||e.length!==1)throw new Error("Cast requires 1 input.");if(e[0].type==="string")throw new Error("Invalid input type.")}}),nh,ih,O_,Qn,fO=C(()=>{"use strict";qe(),Se(),Qt(),Cn(),nh=(e,t)=>({name:"Concat (packed)",inputNames:Array.from({length:e},(n,o)=>`X${o}`),inputTypes:Array(e).fill(2),cacheHint:t}),ih=(e,t,n,o)=>{let u=n[0].dims.slice();if(o>=u.length||o<-1*u.length)throw new Error("axis specified for concat doesn't match input dimensionality");o<0&&(o=u.length+o);let l=u.slice(0);for(let O=1;O<n.length;O++){let P=n[O].dims.slice();for(let k=0;k<u.length;k++)if(k===o)l[o]+=P[k];else if(u[k]!==P[k])throw new Error("non concat dimensions must match")}let d=l.length,c=Al("coords",d),a=wr(d),r=Pi(),i=n.map(O=>O.dims),s=En(d),p=new Array(i.length-1);p[0]=i[0][o];for(let O=1;O<p.length;O++)p[O]=p[O-1]+i[O][o];let h=s[o],m=s.slice(-2),b=s.join(),x=`if (${h} < ${p[0]}) {
        return getChannel(
            getX0(${b}), vec2(${m.join()}));
        }`;for(let O=1;O<p.length;O++){let P=p[O-1];x+=`
            if (${h} < ${p[O]}  && ${h} >= ${p[O-1]}) {
              return getChannel(
                getX${O}(${Qn(s,h,P)}),
                vec2(${Qn(m,h,P)}));
            }`}let w=p.length,y=p[p.length-1];x+=`
            return getChannel(
              getX${w}(${Qn(s,h,y)}),
              vec2(${Qn(m,h,y)}));`;let T=Te(e.session.backend.glContext.version),I=`
          ${r}
          float getValue(${s.map(O=>"int "+O)}) {
            ${x}
          }

          void main() {
            ${a} coords = getOutputCoords();
            int lastDim = coords.${s[d-1]};
            coords.${s[d-1]} = coords.${s[d-2]};
            coords.${s[d-2]} = lastDim;

            vec4 result = vec4(getValue(${c}), 0., 0., 0.);

            ${c[d-1]} = ${c[d-1]} + 1;
            if (${c[d-1]} < ${l[d-1]}) {
              result.g = getValue(${c});
            }

            ${c[d-2]} = ${c[d-2]} + 1;
            if (${c[d-2]} < ${l[d-2]}) {
              result.a = getValue(${c});
            }

            ${c[d-1]} = ${c[d-1]} - 1;
            if (${c[d-2]} < ${l[d-2]} &&
                ${c[d-1]} < ${l[d-1]}) {
              result.b = getValue(${c});
            }
            ${T.output} = result;
          }
        `;return{...t,output:{dims:l,type:n[0].type,textureType:2},shaderSource:I,hasMain:!0}},O_=(e,t,n)=>{let o=nh(t.length,n.cacheKey);return{...o,get:()=>ih(e,o,t,n.axis)}},Qn=(e,t,n)=>{let o=e.indexOf(t);return e.map((u,l)=>l===o?`${u} - ${n}`:u).join()}}),E_,oh,ah,sh,ts,uh,lh,dh,A_,ch,mO=C(()=>{"use strict";Qe(),Se(),fO(),E_=(e,t,n)=>(ch(t),e.session.pack&&t[0].dims.length>1?[e.run(O_(e,t,n),t)]:[e.run(sh(e,t,n),t)]),oh=(e,t)=>({name:"Concat",inputNames:Array.from({length:e},(n,o)=>`X${o}`),inputTypes:Array(e).fill(0),cacheHint:t}),ah=(e,t,n,o)=>{let u=n[0].dims.slice();if(o>=u.length||o<-1*u.length)throw new Error("axis specified for concat doesn't match input dimensionality");o<0&&(o=u.length+o);let l=u.slice(0);for(let h=1;h<n.length;h++){let m=n[h].dims.slice();for(let b=0;b<u.length;b++)if(b===o)l[o]+=m[b];else if(u[b]!==m[b])throw new Error("non concat dimensions must match")}let d=l.length,c=new Array(n.length),a=0;for(let h=0;h<c.length;++h)a+=n[h].dims[o],c[h]=a;let r="";n.length<5?r=ts(c):r=uh(c);let i=lh(n.length,d),s=dh(c),p=`
        ${i}
        ${s}
        ${r}
        float process(int indices[${d}]) {
          int textureIndex = getTextureWhereDataResides (indices[${o}]);

          if(textureIndex != 0) {
            indices[${o}] = indices[${o}] - int(getSizeInConcatAxisValueFromIndex(textureIndex-int(1)));
          }

          return fetchDataFromCorrectTexture(textureIndex, indices);
        }`;return{...t,output:{dims:l,type:n[0].type,textureType:0},shaderSource:p}},sh=(e,t,n)=>{let o=oh(t.length,n.cacheKey);return{...o,get:()=>ah(e,o,t,n.axis)}},ts=e=>`int getTextureWhereDataResides(int index) {
      ${e.map((t,n)=>`if(index<${t}) {return ${n};}
`).join("")}
    }`,uh=e=>ts(e),lh=(e,t)=>{let n=[`float fetchDataFromCorrectTexture(int textureIndex, int indices[${t}]) {`];for(let o=0;o<e;++o)o===0?n.push(`	if (textureIndex == ${o}) { return _X${o}(indices); }`):o===e-1?n.push(`	else { return _X${o}(indices); }`):n.push(`	else if (textureIndex == ${o}) { return _X${o}(indices); }`);return n.push("	}"),n.join(`
`)},dh=e=>{let t=["int getSizeInConcatAxisValueFromIndex(int index) {"];for(let n=0;n<e.length;++n)n===0?t.push(`	if (index == ${n}) { return ${e[n]}; }`):n===e.length-1?t.push(`	else { return ${e[n]}; }`):t.push(`	else if (index == ${n}) { return ${e[n]}; }`);return t.push("	}"),t.join(`
`)},A_=e=>Be({axis:e.attributes.getInt("axis")}),ch=e=>{if(!e||e.length<1)throw new Error("too few inputs");let t=e[0].type,n=e[0].dims.length;if(t==="string")throw new Error("string tensor is not supported yet");for(let o of e){if(o.type!==t)throw new Error("input tensors should be one type");if(o.dims.length!==n)throw new Error("input tensors should have the same shape")}}});function gO(){return $t("abs")}function bO(){return $t("acos")}function yO(){return $t("asin")}function _O(){return $t("atan")}function wO(){return $t("ceil")}function vO(){return $t("cos")}function xO(e){return{body:`
  const float alpha = float(${e});

  float elu_(float a) {
    return a >= 0.0 ? a: (exp(a) - 1.0) * alpha;
  }
  vec4 elu_(vec4 v) {
    return vec4(elu_(v.x), elu_(v.y), elu_(v.z), elu_(v.w));
  }
  `,name:"elu",type:0}}function $O(){return $t("exp")}function TO(){return $t("floor")}function P_(e,t){let n="clip";return{body:`
  const float min = float(${e});
  const float max = float(${t});

  float ${n}_(float a) {
    return clamp(a, min, max);
  }
  vec4 ${n}_(vec4 v) {
    return clamp(v, min, max);
  }
  `,name:n,type:0}}function IO(){let e="indentity";return{body:`
  float ${e}_(float a) {
    return a;
  }
  vec4 ${e}_(vec4 v) {
    return v;
  }
  `,name:e,type:0}}function SO(e){let t="leakyRelu";return{body:`
  const float alpha = float(${e});

  float ${t}_(float a) {
    return a < 0.0 ? a * alpha : a;
  }
  vec4 ${t}_(vec4 v) {
    return vec4(${t}_(v.x), ${t}_(v.y), ${t}_(v.z), ${t}_(v.w));
  }
  `,name:t,type:0}}function OO(){return $t("log")}function EO(){return{body:`
  float neg_(float a) {
    return -a;
  }
  vec4 neg_(vec4 v) {
    return -v;
  }
  `,name:"neg",type:0}}function AO(){return{body:`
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
  `,name:"not",type:0}}function PO(){return $t("sin")}function k_(){let e="relu";return{body:`
  float ${e}_(float a) {
    return max( a, 0.0 );
  }
  vec4 ${e}_(vec4 v) {
    return max( v, 0.0 );
  }
  `,name:e,type:0}}function D_(){let e="sigmoid";return{body:`
  float ${e}_(float a) {
    return 1.0 / (1.0 + exp(-a));
  }
  vec4 ${e}_(vec4 v) {
    return 1.0 / (1.0 + exp(-v));
  }
  `,name:e,type:0}}function kO(){return $t("sqrt")}function DO(){return $t("tan")}function CO(){let e="tanh";return{body:`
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
  `,name:e,type:0}}function $t(e){return{body:`
  float ${e}_(float a) {
    return ${e}(a);
  }
  vec4 ${e}_(vec4 v) {
    return ${e}(v);
  }
  `,name:e,type:0}}var ph,Ge,C_,N_,z_,R_,Wu,M_,F_,hh,B_,L_,j_,U_,V_,q_,Hu,G_,W_,H_,K_,X_,Z_,Y_,J_,Q_,ew,tw,rw=C(()=>{"use strict";Qe(),De(),xr(),qe(),Se(),ph=(e,t,n,o)=>{let u=e.session.pack?2:0,l=Te(e.session.backend.glContext.version);return{...t,output:{dims:n.dims,type:n.type,textureType:u},shaderSource:`
     ${o.body}
     void main() {
       vec4 v = ${l.texture2D}(A, TexCoords);
       v = ${o.name}_(v);
       ${l.output} = v;
     }
     `,hasMain:!0}},Ge=(e,t,n,o)=>{let u=e.session.pack?2:0,l={name:n.name,inputTypes:[u],inputNames:["A"],cacheHint:o};return{...l,get:()=>ph(e,l,t,n)}},C_=(e,t)=>[e.run(Ge(e,t[0],gO()),t)],N_=(e,t)=>[e.run(Ge(e,t[0],bO()),t)],z_=(e,t)=>[e.run(Ge(e,t[0],yO()),t)],R_=(e,t)=>[e.run(Ge(e,t[0],_O()),t)],Wu=(e,t,n)=>[e.run(Ge(e,t[0],P_(n.min,n.max),n.cacheKey),t)],M_=e=>Be({min:e.attributes.getFloat("min",Ii),max:e.attributes.getFloat("max",Si)}),F_=(e,t)=>{let n=hh(e,t);return Wu(e,[t[0]],n)},hh=(e,t)=>{if(t.length>=3&&(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)))throw new Error("dynamic clip attributes are not allowed");let n=t.length>=3?t[1].numberData[0]:Ii,o=t.length>=3?t[2].numberData[0]:Si;return Be({min:n,max:o})},B_=(e,t)=>[e.run(Ge(e,t[0],wO()),t)],L_=(e,t)=>[e.run(Ge(e,t[0],vO()),t)],j_=(e,t,n)=>[e.run(Ge(e,t[0],xO(n.alpha),n.cacheKey),t)],U_=e=>Be({alpha:e.attributes.getFloat("alpha",1)}),V_=(e,t)=>[e.run(Ge(e,t[0],$O()),t)],q_=(e,t)=>[e.run(Ge(e,t[0],TO()),t)],Hu=(e,t)=>[e.run(Ge(e,t[0],IO()),t)],G_=(e,t,n)=>[e.run(Ge(e,t[0],SO(n.alpha),n.cacheKey),t)],W_=e=>Be({alpha:e.attributes.getFloat("alpha",.01)}),H_=(e,t)=>[e.run(Ge(e,t[0],OO()),t)],K_=(e,t)=>[e.run(Ge(e,t[0],EO()),t)],X_=(e,t)=>[e.run(Ge(e,t[0],AO()),t)],Z_=(e,t)=>[e.run(Ge(e,t[0],k_()),t)],Y_=(e,t)=>[e.run(Ge(e,t[0],D_()),t)],J_=(e,t)=>[e.run(Ge(e,t[0],PO()),t)],Q_=(e,t)=>[e.run(Ge(e,t[0],kO()),t)],ew=(e,t)=>[e.run(Ge(e,t[0],DO()),t)],tw=(e,t)=>[e.run(Ge(e,t[0],CO()),t)]});function ki(e){let t;switch(e.activation){case"Relu":t=k_();break;case"Sigmoid":t=D_();break;case"Clip":t=P_(e.clipMin,e.clipMax);break;default:return{activationFunction:"",applyActivation:""}}let n=t.name,o=t.body,u=`value = ${n}_(value);`;return{activationFunction:o,applyActivation:u}}var Vo,zn=C(()=>{"use strict";De(),rw(),Vo=e=>{let t=e.getString("activation","");if(t==="Clip"){let[n,o]=e.getFloats("activation_params",[Ii,Si]);return{activation:t,clipMax:o,clipMin:n,activationCacheKey:`${t}:${n},${o}`}}return{activation:t,activationCacheKey:t}}}),fh,mh,nw,NO=C(()=>{"use strict";Ct(),qe(),Se(),Dl(),zn(),fh=(e,t)=>({name:"GroupedConv",inputNames:e?["X","W","Bias"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),mh=(e,t,n,o)=>{let u=t.length>2?"value += getBias(output_channel);":"",l=t[0].dims.slice(),d=t[1].dims.slice(),c=d[0]/o.group;We.verbose("GroupedConv",`autpPad:${o.autoPad}, dilations:${o.dilations}, group:${o.group}, kernelShape:${o.kernelShape}, pads:${o.pads}, strides:${o.strides}`);let a=xi(l,d,o.dilations,o.pads,o.strides),r=Te(e.session.backend.glContext.version),{activationFunction:i,applyActivation:s}=ki(o),p=`
  const ivec2 strides = ivec2(${o.strides[0]}, ${o.strides[1]});
  const ivec2 pads = ivec2(${o.pads[0]}, ${o.pads[1]});
  ${i}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;
    ivec2 xRCCorner = coords.zw * strides - pads;
    int group_id = output_channel / ${c};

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
`;return{...n,output:{dims:a,type:t[0].type,textureType:0},shaderSource:p,hasMain:!0}},nw=(e,t,n)=>{let o=fh(t.length>2,n.cacheKey);return{...o,get:()=>mh(e,t,o,n)}}}),gh,bh,iw,zO=C(()=>{"use strict";qe(),Se(),Cn(),gh=e=>({name:"Im2Col (packed)",inputNames:["A"],inputTypes:[2],cacheHint:e}),bh=(e,t,n,o,u,l)=>{let d=n.dims,c=o.dims,a=2,r=3,i=u.length,s=[c[1]*c[2]*c[3],u[2]*u[3]],p=c[2]*c[3],h=Pi(),m=Te(e.session.backend.glContext.version),b="";for(let w=0;w<=1;w++)for(let y=0;y<=1;y++)b+=`
            blockIndex = rc.x + ${y};
            pos = rc.y + ${w};

            if(blockIndex < ${s[1]} && pos < ${s[0]}) {
              offsetY = int(blockIndex / (${u[i-1]})) * ${l.strides[0]} -
                ${l.pads[0]};
              d0 = offsetY + ${l.dilations[0]} * (imod(pos, ${p}) / ${c[2]});

              if(d0 < ${d[a]} && d0 >= 0) {
                offsetX = imod(blockIndex, ${u[i-1]}) * ${l.strides[1]} -
                  ${l.pads[1]};
                d1 = offsetX + ${l.dilations[1]} * imod(imod(pos, ${p}), ${c[2]});

                if(d1 < ${d[r]} && d1 >= 0) {

                  ch = int(float(pos)/ ${p}.);
                    innerDims = vec2(d0, d1);
                    result[${w*2+y}] = getChannel(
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
            `;return{...t,output:{dims:s,type:n.type,textureType:2},shaderSource:x,hasMain:!0}},iw=(e,t,n,o,u)=>{let l=gh(u.cacheKey);return{...l,get:()=>bh(e,l,t,n,o,u)}}});function RO(e,t,n){let o=t[0].dims,u=t[1].dims,l=qt.calcShape(o,u,!0);if(!l)throw new Error("Can't use matmul on the given tensors");let d=wr(l.length),c=En(),{activationFunction:a,applyActivation:r}=ki(n),i=t.length>2,s=i?"value += getBiasForMatmul();":"",p=i?`${aw(d,c,t[2].dims,l,!1)}`:"",h=l.length,m=o.length,b=u.length,x=o[o.length-1],w=`
    ${a}
    ${p}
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
    }`;return{...e,output:{dims:l,type:t[0].type,textureType:0},shaderSource:w}}function ow(e,t){let n=lw(e.length>2,t.activationCacheKey);return{...n,get:()=>RO(n,e,t)}}function aw(e,t,n,o,u){let l="",d=n.length,c=o.length,a=c-d;c<2&&d>0?l="coords":l=n.map((p,h)=>`coords.${t[h+a]}`).join(", ");let r=qt.getBroadcastDims(n,o).map(p=>`coords.${t[p+a]} = 0;`).join(`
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
}`}var sw,uw,lw,yh,Pl=C(()=>{"use strict";De(),Se(),Qt(),zn(),dw(),sw=(e,t,n)=>(yh(t),e.session.pack?[e.run(kl(e,t,n),t)]:[e.run(ow(t,n),t)]),uw=e=>Vo(e.attributes),lw=(e,t)=>({name:"MatMul",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),yh=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64")throw new Error("inputs should be float type");if(e[0].type!==e[1].type)throw new Error("inputs types should match")}});function MO(e,t,n,o){let u=[],l=[],d=n[0].dims,c=n[1].dims,a=d.length,r=c.length,i=o.length,s=i-a,p=i-r;u=d.map((y,T)=>`coords.${t[T+s]}`),u[a-1]="i*2",u.join(", "),l=c.map((y,T)=>`coords.${t[T+p]}`),l[r-2]="i*2",l.join(", ");let h=qt.getBroadcastDims(d,o),m=qt.getBroadcastDims(c,o),b=h.map(y=>`coords.${t[y+s]} = 0;`).join(`
`),x=m.map(y=>`coords.${t[y+p]} = 0;`).join(`
`),w=`int lastDim = coords.${t[i-1]};
  coords.${t[i-1]} = coords.${t[i-2]};
  coords.${t[i-2]} = lastDim;`;return`
vec4 getAAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${w}
  ${b}
  vec4 outputValue = getA(${u});
  return outputValue;
}

vec4 getBAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${w}
  ${x}
  vec4 outputValue = getB(${l});
  return outputValue;
}`}function FO(e,t){let n="";for(let o=0;o<t-2;o++)n+=`rc.${e[o]}, `;return n+=`rc.${e[t-2]}, i*2`,n}function BO(e,t){let n="";for(let o=0;o<t-2;o++)n+=`rc.${e[o]}, `;return n+=`i*2, rc.${e[t-1]}`,n}var _h,wh,kl,dw=C(()=>{"use strict";De(),qe(),Se(),Qt(),zn(),Pl(),_h=(e,t)=>({name:"MatMul (packed)",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[2,2,2]:[2,2],cacheHint:t}),wh=(e,t,n,o)=>{let u=n.length>2,l=u?"value += getBiasForMatmul();":"",d=n[0].dims,c=n[1].dims,a=qt.calcShape(d,c,!0),r=!he.areEqual(n[0].dims,n[1].dims);if(!a)throw new Error("Can't use matmul on the given tensors");let i=d[d.length-1],s=Math.ceil(i/2),p=d.length,h=c.length,m=Te(e.session.backend.glContext.version),b=wr(a.length),x=a.length,w=En(),{activationFunction:y,applyActivation:T}=ki(o),I=u?`${aw(b,w,n[2].dims,a,!0)}`:"",O=r?`${MO(b,w,n,a)}`:"",P=r?"getAAtOutCoordsMatmul(i)":`getA(${FO(w,p)})`,k=r?"getBAtOutCoordsMatmul(i)":`getB(${BO(w,h)})`,S=r?"":`${b} rc =
          getOutputCoords(); int lastDim = rc.${w[x-1]}; rc.${w[x-1]} =
          rc.${w[x-2]}; rc.${w[x-2]} = lastDim;
      `,B=`
            ${O}
            ${I}
            ${y}
            void main() {
              ${S}

              vec4 value = vec4(0);
              for (int i = 0; i < ${s}; i++) {
                vec4 a = ${P};
                vec4 b = ${k};

                value += (a.rrbb * b.rgrg);
                value += (a.ggaa * b.baba);
              }
              ${l}
              ${T}
              ${m.output} = value;
            }`;return{...t,output:{dims:a,type:n[0].type,textureType:2},shaderSource:B,hasMain:!0}},kl=(e,t,n)=>{let o=_h(t.length>2,n.activationCacheKey);return{...o,get:()=>wh(e,o,t,n)}}}),cw,LO=C(()=>{"use strict";Dl(),zO(),dw(),cw=(e,t,n)=>{let o=t[0].dims,u=t[1].dims,l=xi(o,u,n.dilations,n.pads,n.strides),d=e.run(iw(e,t[0],t[1],l,n),[t[0]]),c=e.reshapePacked(t[1],[u[0],u[1]*u[2]*u[3]]),a=t.length===3?[c,d,t[2]]:[c,d],r=e.run(kl(e,a,n),a);return e.reshapePacked(r,l)}}),vh,xh,pw,Ku,hw=C(()=>{"use strict";Se(),vh=e=>({name:"Im2Col",inputNames:["X"],inputTypes:[0],cacheHint:e}),xh=(e,t,n,o,u,l)=>{let d=n.dims,c=o.dims,a=u.length,r=Ku(d,c,u,4),i=`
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
        `;return{...t,output:{dims:r,type:n.type,textureType:4},shaderSource:i}},pw=(e,t,n,o,u)=>{let l=vh(u.cacheKey);return{...l,get:()=>xh(e,l,t,n,o,u)}},Ku=(e,t,n,o=4)=>[n[0],n[2],n[3],Math.ceil(e[1]*t[2]*t[3]/o)]}),$h,Th,fw,jO=C(()=>{"use strict";De(),qe(),Se(),zn(),hw(),$h=(e,t)=>({name:"ConvDotProduct",inputNames:e?["Im2Col","K","B"]:["Im2Col","K"],inputTypes:e?[0,4,0]:[0,4],cacheKey:t.activationCacheKey}),Th=(e,t,n,o,u)=>{let l=n[0].dims,d=n[1].dims,c=[d[0],Math.ceil(l[1]*d[2]*d[3]/4)],a=Ku(l,d,o),[r,i]=e.calculateTextureWidthAndHeight(c,4),s=he.computeStrides(a),[p,h]=e.calculateTextureWidthAndHeight(a,4),m=o.length,b=n.length<3?"0.0":"_B(b)",x=Math.ceil(l[1]*d[2]*d[3]/4),{activationFunction:w,applyActivation:y}=ki(u),T=Te(e.session.backend.glContext.version),I=`
${w}
float process(int indices[${m}]) {
  int b[1];
  b[0] = indices[1];
  int im2col[4];
  im2col[0] = indices[0];
  im2col[1] = indices[2];
  im2col[2] = indices[3];
  int im2colOffset = im2col[0] * ${s[0]} + im2col[1] * ${s[1]} + im2col[2] * ${s[2]};
  int kernelOffset = indices[1] * ${c[1]};
  float value = ${b};
  for (int i = 0; i < ${x}; ++i) {
    vec2 im2colCoords = offsetToCoords(im2colOffset, ${p}, ${h});
    vec2 kernelCoords = offsetToCoords(kernelOffset, ${r}, ${i});
    value += dot(${T.texture2D}(Im2Col, im2colCoords), ${T.texture2D}(K, kernelCoords));
    ++im2colOffset;
    ++kernelOffset;
  }
  ${y}
  return value;
}`;return{...t,output:{dims:o,type:n[0].type,textureType:0},shaderSource:I}},fw=(e,t,n,o)=>{let u=$h(t.length>2,o);return{...u,get:()=>Th(e,u,t,n,o)}}}),xi,Xu,Ih,Sh,Oh,Eh,Zu,Ah,Dl=C(()=>{"use strict";Qe(),De(),NO(),LO(),jO(),zn(),hw(),Pl(),xi=(e,t,n,o,u)=>{let l=e[0],d=e.slice(2),c=d.length,a=t[0],r=t.slice(2).map((s,p)=>s+(s-1)*(n[p]-1)),i=d.map((s,p)=>s+o[p]+o[p+c]).map((s,p)=>Math.floor((s-r[p]+u[p])/u[p]));return[l,a].concat(...i)},Xu=(e,t,n)=>(Ah(t,n),Ih(e,t,n)),Ih=(e,t,n)=>{let o=Eh(n,t),u=e.session.pack,l=o.kernelShape[0]===1&&o.kernelShape[1]===1;return o.group>1?[e.run(nw(e,t,o),t)]:l&&u?[Sh(e,t,o)]:u&&t[0].dims.length===4&&t[0].dims[0]===1&&!l?[cw(e,t,o)]:[Oh(e,t,o)]},Sh=(e,t,n)=>{let o=t[0].dims,u=t[1].dims,l=xi(o,u,n.dilations,n.pads,n.strides),d=e.reshapeUnpacked(t[0],[o[1],o[2]*o[3]]),c=e.reshapeUnpacked(t[1],[u[0],u[1]]),a=t.length>2?[c,d,t[2]]:[c,d],r=e.run(ow(a,n),a);return e.reshapeUnpacked(r,l)},Oh=(e,t,n)=>{let o=t[0].dims,u=t[1].dims,l=xi(o,u,n.dilations,n.pads,n.strides),d=e.run(pw(e,t[0],t[1],l,n),[t[0]]),c=t.length===3?[d,t[1],t[2]]:[d,t[1]];return e.run(fw(e,t,l,n),c)},Eh=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let l=2;l<t[1].dims.length;++l)n.push(t[1].dims[l]);let o=e.pads.slice();Eo.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,o,e.autoPad);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:o,cacheKey:e.cacheKey}),u},Zu=e=>{let t=e.attributes,n=Vo(t),o=t.getString("auto_pad","NOTSET"),u=t.getInts("dilations",[1,1]),l=t.getInt("group",1),d=t.getInts("kernel_shape",[]),c=t.getInts("pads",[0,0,0,0]),a=t.getInts("strides",[1,1]);return Be({autoPad:o,dilations:u,group:l,kernelShape:d,pads:c,strides:a,...n})},Ah=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],o=e[1].dims[1]*t.group;if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("Conv input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("Conv input(bias) should be float tensor")}}),Ph,kh,Dh,mw,Ch,Nh,zh,Rh,Mh,Fh,gw,Bh,UO=C(()=>{"use strict";Qe(),qe(),Se(),zn(),Ph=(e,t,n,o,u,l)=>(e-1)*t+n+(o-1)*u+1-l,kh=(e,t,n,o,u)=>{let l=Math.floor(e/2);t==="SAME_UPPER"?(n[o]=l,n[u]=e-l):t==="SAME_LOWER"&&(n[o]=e-l,n[u]=l)},Dh=(e,t,n,o,u,l,d,c)=>{let a=e.length-2,r=c.length===0;for(let i=0;i<a;++i){let s=r?e[i+2]*l[i]:c[i],p=Ph(e[i+2],l[i],u[i],t[i],n[i],s);kh(p,o,u,i,i+a),r&&c.push(l[i]*(e[i+2]-1)+d[i]+(t[i]-1)*n[i]+1-u[i]-u[i+a])}},mw=(e,t,n)=>(Bh(t,n),Ch(e,t,n)),Ch=(e,t,n)=>{let o=Fh(n,t);return[Mh(e,t,o)]},Nh=(e,t)=>({name:"ConvTranspose",inputNames:e?["X","W","B"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),zh=(e,t,n,o)=>{let u=t.length>2?"getB(output_channel)":"0.0",l=t[0].dims,d=t[1].dims,c=d[1],a=d[0]/o.group,r=[t[0].dims[0],t[1].dims[1]*o.group,...o.outputShape],i=Te(e.session.backend.glContext.version),{activationFunction:s,applyActivation:p}=ki(o),h=`
  const ivec2 strides = ivec2(${o.strides[0]}, ${o.strides[1]});
  const ivec2 pads = ivec2(${o.pads[0]}, ${o.pads[1]});
  ${s}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;

    ivec2 loc = coords.zw + pads;

    int group_id = output_channel / ${c};
    int wOutChannel = output_channel - group_id * ${c};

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
    ${p}
    ${i.output} = vec4(value, .0, .0, .0);
  }
`;return{...n,output:{dims:r,type:t[0].type,textureType:0},shaderSource:h,hasMain:!0}},Rh=(e,t,n)=>{let o=Nh(t.length>2,n.cacheKey);return{...o,get:()=>zh(e,t,o,n)}},Mh=(e,t,n)=>e.run(Rh(e,t,n),t),Fh=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let c=2;c<t[1].dims.length;++c)n.push(t[1].dims[c]);let o=e.pads.slice(),u=e.outputShape.slice(),l=t[0].dims;Dh(l,n,e.dilations,e.autoPad,o,e.strides,e.outputPadding,u);let d=Object.assign({},e);return Object.assign(d,{kernelShape:n,pads:o,outputShape:u,cacheKey:e.cacheKey}),d},gw=e=>{let t=e.attributes,n=Vo(t),o=t.getString("auto_pad","NOTSET"),u=t.getInts("dilations",[1,1]),l=t.getInt("group",1),d=t.getInts("kernel_shape",[]),c=t.getInts("output_padding",[0,0]),a=t.getInts("output_shape",[]),r=t.getInts("pads",[0,0,0,0]),i=t.getInts("strides",[1,1]);return Be({autoPad:o,dilations:u,group:l,kernelShape:d,outputPadding:c,outputShape:a,pads:r,strides:i,...n})},Bh=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],o=e[1].dims[0];if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let u=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==u))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.outputPadding.length!==l)throw new Error(`output_padding should be ${l}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("ConvTranspose input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("ConvTranspose input(bias) should be float tensor")}}),rs,Oi,bw,Lh,ns,jh,Uh,Vh,Cl=C(()=>{"use strict";Qe(),De(),Se(),rs={name:"Transpose",inputNames:["A"],inputTypes:[0]},Oi=(e,t,n)=>(Vh(t),[e.run({...rs,cacheHint:n.cacheKey,get:()=>Lh(e,t[0],n.perm)},t)]),bw=e=>Be({perm:e.attributes.getInts("perm",[])}),Lh=(e,t,n)=>{let o=t.dims;n=ns(o,n);let u=jh(o,n),l=o.length,d=`
      ${Uh("perm",n,l)}
      float process(int indices[${l}]) {
        int a[${l}];
        perm(a, indices);
        return _A(a);
      }`;return{...rs,output:{dims:u,type:t.type,textureType:0},shaderSource:d}},ns=(e,t)=>(t&&t.length!==e.length&&(t=[...e.keys()].reverse()),t),jh=(e,t)=>(t=ns(e,t),he.sortBasedOnPerm(e,t)),Uh=(e,t,n)=>{let o=[];o.push(`void ${e}(out int a[${n}], int src[${n}]) {`);for(let u=0;u<n;++u)o.push(`	a[${t[u]}]=src[${u}];`);return o.push("	}"),o.join(`
`)},Vh=e=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("input should be float tensor")}}),yw,_w,qh,VO=C(()=>{"use strict";Cl(),yw=(e,t,n)=>{qh(t);let o=n.blocksize,u=o*o,l=n.mode==="DCR"?[0,3,4,1,5,2]:[0,1,4,2,5,3],d=n.mode==="DCR"?[t[0].dims[0],o,o,t[0].dims[1]/u,t[0].dims[2],t[0].dims[3]]:[t[0].dims[0],t[0].dims[1]/u,o,o,t[0].dims[2],t[0].dims[3]],c=e.reshapeUnpacked(t[0],d),a={perm:l,cacheKey:`${l}`},[r]=Oi(e,[c],a),i=[t[0].dims[0],t[0].dims[1]/u,t[0].dims[2]*o,t[0].dims[3]*o];return[e.reshapeUnpacked(r,i)]},_w=e=>{let t=e.attributes.getInt("blocksize");if(t<1)throw new Error(`blocksize must be >= 1, but got : ${t} for DepthToSpace`);let n=e.attributes.getString("mode","DCR");if(n!=="DCR"&&n!=="CRD")throw new Error(`unrecognized mode: ${n} for DepthToSpace`);return{mode:n,blocksize:t}},qh=e=>{if(e.length!==1)throw new Error(`DepthToSpace expect 1 inputs, but got ${e.length}`);if(e[0].type==="string"||e[0].dims.length!==4)throw new TypeError("DepthToSpace input should be a 4-D numeric tensor")}}),ww,vw,Gh,qO=C(()=>{"use strict";De(),ww=(e,t,n)=>{Gh(t,n);let o=he.flattenShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],o)]},vw=e=>e.attributes.getInt("axis",1),Gh=(e,t)=>{if(!e||e.length!==1)throw new Error("Flatten requires 1 input.");let n=e[0].dims.length;if(n===0)throw new Error("scalar tensor is not supported.");if(t<-n||t>n)throw new Error("Invalid axis");if(e[0].type==="string")throw new Error("string tensor is not supported.")}}),Di,qo=C(()=>{"use strict";Di=["float32","float64","int32","int16","int8","uint16","uint32","uint8"]}),xw,$w,Wh,Hh,Kh,Xh,GO=C(()=>{"use strict";Qe(),qo(),De(),Se(),xw=(e,t,n)=>(Xh(t,n.axis),[e.run(Kh(e,t,n),t)]),$w=e=>Be({axis:e.attributes.getInt("axis",0)}),Wh={name:"Gather",inputNames:["A","B"],inputTypes:[0,0]},Hh=(e,t,n,o)=>{let u=n[0].dims.slice(),l=n[1].dims.slice(),d=new Array(u.length+l.length-1);o=he.normalizeAxis(o,u.length);let c=[];for(let p=0;p<d.length;p++)p<o?(d[p]=u[p],c.push(`inputIdx[${p}] = outputIdx[${p}];`)):p<o+l.length?(d[p]=l[p-o],c.push(`indexDataIdx[${p-o}] = outputIdx[${p}];`)):(d[p]=u[p-l.length+1],c.push(`inputIdx[${p-l.length+1}] = outputIdx[${p}];`));let a=d.length||1,r=u.length,i=l.length||1,s=`
      float process(int outputIdx[${a}]) {
        int inputIdx[${r}];
        int indexDataIdx[${i}];
        indexDataIdx[0] = 0;
        ${c.join(`
        `)}
        int idx = int(_B(indexDataIdx));
        inputIdx[${o}] = idx < 0 ? idx + ${u[o]} : idx;
        return _A(inputIdx);
      }`;return{...t,output:{dims:d,type:n[0].type,textureType:0},shaderSource:s}},Kh=(e,t,n)=>{let o={...Wh,cacheHint:n.cacheKey};return{...o,get:()=>Hh(e,o,t,n.axis)}},Xh=(e,t)=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.");let n=e[0].dims.length;if(n<1)throw new Error("Invalid input shape.");if(t<-n||t>n-1)throw new Error("Invalid axis.");if(Di.indexOf(e[0].type)===-1)throw new Error("Invaid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invaid input type.")}}),Yu,is,Tw,Iw,Zh,Yh,Jh,WO=C(()=>{"use strict";Qe(),De(),Se(),Yu=(e,t,n)=>(Jh(t,n),[e.run(Zh(t,n),t)]),is=(e,t)=>{let n=e.attributes.getInt("transA",0)!==0,o=e.attributes.getInt("transB",0)!==0,u=e.attributes.getFloat("alpha",1),l=e.attributes.getFloat("beta",1);return Be({transA:n,transB:o,alpha:u,beta:l,isOptionalC:t})},Tw=e=>is(e,!1),Iw=e=>is(e,!0),Zh=(e,t)=>{let n={name:"Gemm",inputNames:e.length===3?["A","B","C"]:["A","B"],inputTypes:e.length===3?[0,0,0]:[0,0],key:t.cacheKey};return{...n,get:()=>Yh(n,e,t)}},Yh=(e,t,n)=>{let o=t[0].dims.slice(),u=t[1].dims.slice(),[l,d]=Y0.getShapeOfGemmResult(o,n.transA,u,n.transB,t.length===3?t[2].dims:void 0),c=[l,d];if(!c)throw new Error("Can't use gemm on the given tensors");let a=o[o.length-1],r="";n.transA&&(a=o[0]),n.transA&&n.transB?r="value += _A_T(a) * _B_T(b);":n.transA&&!n.transB?r="value += _A_T(a) * _B(b);":!n.transA&&n.transB?r="value += _A(a) * _B_T(b);":!n.transA&&!n.transB&&(r="value += _A(a) * _B(b);");let i=c.length,s=t.length===3?`int c[${t[2].dims.length}];`:"",p=t.length===3?"bcastIndices_C(indices, c);":"",h=t.length===3?"value += beta * _C(c);":"",m=`
      float process(int indices[${i}]) {
          int a[${i}];
          int b[${i}];
          ${s}

          copyVec(indices, a);
          copyVec(indices, b);
          ${p}

          float value = 0.0;
          for (int k=0; k<${a}; ++k) {
              a[${i-1}] = k;
              b[${i-2}] = k;
              ${r}
          }

          value = value * alpha;
          ${h}
          return value;
      }`;return{...e,output:{dims:c,type:t[0].type,textureType:0},variables:[{name:"alpha",type:"float",data:n.alpha},{name:"beta",type:"float",data:n.beta}],shaderSource:m}},Jh=(e,t)=>{if(!e)throw new Error("Input is missing");if(t.isOptionalC&&(e.length<2||e.length>3))throw new Error("Invaid input shape.");if(!t.isOptionalC&&e.length!==3)throw new Error("Gemm requires 3 inputs");if(e.length===3&&e[2].dims.length!==1&&e[2].dims.length!==2)throw new Error("Invalid input shape of C");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64"||e.length===3&&e[2].type!=="float32"&&e[2].type!=="float64")throw new Error("Invalid input type.");if(e[0].type!==e[1].type||e.length===3&&e[0].type!==e[2].type)throw new Error("Input types are mismatched")}}),Sw,Ow,Qh,ef,tf,rf,nf,HO=C(()=>{"use strict";Qe(),Se(),Sw=(e,t,n)=>(nf(t),[e.run(tf(e,t,n),t)]),Ow=e=>{let t=e.attributes.getFloat("scale"),n=e.attributes.getFloats("bias");return Be({scale:t,bias:n})},Qh={name:"ImageScaler",inputNames:["X"],inputTypes:[0]},ef=(e,t,n,o)=>{let u=n[0].dims.slice(),l=u.length,d=`
      ${rf(o.bias.length)}
      float process(int indices[${l}]) {
        return _X(indices) * scale + getBias(bias, indices[1]);
      }`;return{...t,output:{dims:u,type:n[0].type,textureType:0},variables:[{name:"bias",type:"float",arrayLength:o.bias.length,data:o.bias},{name:"scale",type:"float",data:o.scale}],shaderSource:d}},tf=(e,t,n)=>{let o={...Qh,cacheHint:n.cacheKey};return{...o,get:()=>ef(e,o,t,n)}},rf=e=>{let t=[`float getBias(float bias[${e}], int channel) {`];for(let n=0;n<e;++n)n===0?t.push(`	if (channel == ${n}) { return bias[${n}]; }`):n===e-1?t.push(`	else { return bias[${n}]; }`):t.push(`	else if (channel == ${n}) { return bias[${n}]; }`);return t.push("	}"),t.join(`
`)},nf=e=>{if(!e||e.length!==1)throw new Error("ImageScaler requires 1 input.");if(e[0].dims.length!==4)throw new Error("Invalid input shape.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")}}),Ew,Aw,os,of,af,sf,uf,lf,df,KO=C(()=>{"use strict";qe(),Se(),Ew=(e,t,n)=>{df(t);let o=e.run(af(t[0]),t);return[e.run(lf(e,t[0],n,o.dims),[t[0],o,t[1],t[2]])]},Aw=e=>e.attributes.getFloat("epsilon",1e-5),os={name:"InstanceNormalization_MeanAndVariance",inputNames:["X"],inputTypes:[0]},of=(e,t)=>{let n=t.dims.slice(),o=n[1],u=n[2]*n[3],l=[n[0],o],d=`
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
      }`;return{...e,output:{dims:l,type:t.type,textureType:4},shaderSource:d}},af=e=>({...os,get:()=>of(os,e)}),sf={name:"InstanceNormalization_ComputeOutput",inputNames:["X","MeanAndVariance","Scale","B"],inputTypes:[0,4,0,0]},uf=(e,t,n,o,u)=>{let l=Te(e.session.backend.glContext.version),[d,c]=e.calculateTextureWidthAndHeight(u,4),[a,r]=[d/4,c],i=`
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
      }`;return{...t,output:{dims:n.dims,type:n.type,textureType:0},variables:[{name:"epsilon",type:"float",data:o}],shaderSource:i}},lf=(e,t,n,o)=>{let u={...sf,cacheHint:`${n}`};return{...u,get:()=>uf(e,u,t,n,o)}},df=e=>{if(!e||e.length!==3)throw new Error("InstanceNormalization requires 3 inputs.");let t=e[0],n=e[1],o=e[2];if(t.dims.length<3||n.dims.length!==1||o.dims.length!==1)throw new Error("Invalid input shape.");if(n.dims[0]!==t.dims[1]||o.dims[0]!==t.dims[1])throw new Error("Input shapes are mismatched.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||o.type!=="float32"&&o.type!=="float64")throw new Error("Invalid input type.");if(e[0].dims.length!==4)throw new Error("Only support 4-D input shape.")}});function XO(e,t){let n=e[0].dims[1],o=e[0].dims.length,u=-Math.floor((t.size-1)/2),l=Math.ceil((t.size-1)/2),d=`float(${t.alpha}) / float(${t.size})`,c=`float(${t.bias})`,a=`float(${t.beta})`,r=`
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
        return x / pow(${c} + ${d} * square_sum, ${a});
    }`;return{...Nl,cacheHint:t.cacheKey,output:{dims:e[0].dims,type:e[0].type,textureType:0},shaderSource:r}}function ZO(e,t){return{...Nl,cacheHint:t.cacheKey,get:()=>XO(e,t)}}var Pw,kw,Nl,cf,YO=C(()=>{"use strict";Qe(),Se(),Pw=(e,t,n)=>(cf(t),[e.run(ZO(t,n),t)]),kw=e=>{let t=e.attributes.getFloat("alpha",1e-4),n=e.attributes.getFloat("beta",.75),o=e.attributes.getFloat("bias",1),u=e.attributes.getInt("size");return Be({alpha:t,beta:n,bias:o,size:u})},Nl={name:"LRN",inputNames:["X"],inputTypes:[0]},cf=e=>{if(!e||e.length!==1)throw new Error("LRN requires 1 input.");if(e[0].dims.length!==4)throw new Error('currently only support LRN for input with "NCHW" format');if(e[0].type!=="float32")throw new Error("input should be float type")}}),pf,Ju,Dw,Cw,Nw,hf,ff,mf,gf,bf,yf,_f,wf,JO=C(()=>{"use strict";Qe(),De(),qe(),Se(),pf={name:"Pad",inputNames:["A"],inputTypes:[0]},Ju=(e,t,n)=>(mf(t),[e.run({...pf,cacheHint:n.cacheKey,get:()=>ff(e,t[0],n)},t)]),Dw=e=>{let t=e.attributes.getString("mode","constant"),n=e.attributes.getFloat("value",0),o=e.attributes.getInts("pads");return Be({mode:t,value:n,pads:o})},Cw=(e,t,n)=>{gf(t);let o=hf(e,t,n);return Ju(e,[t[0]],o)},Nw=e=>e.attributes.getString("mode","constant"),hf=(e,t,n)=>{if(!e.session.isInitializer(t[1].dataId)||t.length>=3&&!e.session.isInitializer(t[2].dataId))throw new Error("dynamic pad attributes are not allowed");let o=Array.from(t[1].integerData),u=t.length>=3?t[2].floatData[0]:0;return Be({mode:n,pads:o,value:u})},ff=(e,t,n)=>{let o=he.padShape(t.dims.slice(),n.pads),u=o.length,l=`
      ${bf(e,t,n)}
      float process(int[${u}] indices) {
          return padA(indices);
      }`;return{name:"Pad",inputNames:["A"],inputTypes:[0],output:{dims:o,type:t.type,textureType:0},shaderSource:l}},mf=e=>{if(!e||e.length!==1)throw new Error("Pad requires 1 input");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},gf=e=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Pad requires 2 or 3 inputs");if(e[1].type!=="int32")throw new Error("Invalid input type.");if(e.length>=3&&e[2].type==="string")throw new Error("Invalid input type.")},bf=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),[u,l]=e.calculateTextureWidthAndHeight(t.dims,0),d=he.computeStrides(t.dims);switch(n.mode){case"constant":return yf(o,t.dims,d,u,l,n.pads,n.value);case"reflect":return _f(o,t.dims,d,u,l,n.pads);case"edge":return wf(o,t.dims,d,u,l,n.pads);default:throw new Error("Invalid mode")}},yf=(e,t,n,o,u,l,d)=>{let c=t.length,a="";for(let r=c-1;r>=0;--r)a+=`
        k = m[${r}] - ${l[r]};
        if (k < 0)  return constant;
        if (k >= ${t[r]}) return constant;
        offset += k * ${n[r]};
        `;return`
      float padA(int m[${c}]) {
        const float constant = float(${d});
        int offset = 0;
        int k = 0;
        ${a}
        vec2 coords = offsetToCoords(offset, ${o}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},_f=(e,t,n,o,u,l)=>{let d=t.length,c="";for(let a=d-1;a>=0;--a)c+=`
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
        ${c}
        vec2 coords = offsetToCoords(offset, ${o}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},wf=(e,t,n,o,u,l)=>{let d=t.length,c="";for(let a=d-1;a>=0;--a)c+=`
        k = m[${a}] - ${l[a]};
        if (k < 0)  k = 0;
        if (k >= ${t[a]}) k = ${t[a]-1};
        offset += k * ${n[a]};
      `;return`
      float padA(int m[${d}]) {
        int offset = 0;
        int k = 0;
        ${c}
        vec2 coords = offsetToCoords(offset, ${o}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `}}),zw,Rw,as,Mw,Fw,Bw,Lw,ss,us,vf,ls,jw,ei,ds,ti,xf,QO=C(()=>{"use strict";Qe(),De(),Se(),zw=(e,t,n)=>{ei(t);let o={name:"AveragePool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...o,get:()=>as(t,o,!1,n)},t)]},Rw=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),o=e.attributes.getInt("count_include_pad",0)!==0,u=e.attributes.getInts("kernel_shape"),l=e.attributes.getInts("strides",[]),d=e.attributes.getInts("pads",[]);if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");return Be({autoPad:t,ceilMode:n,countIncludePad:o,kernelShape:u,strides:l,pads:d})},as=(e,t,n,o)=>{let[u,l]=us(e,o,n),d=he.size(u.kernelShape),c="value += _X(x);",a="";u.countIncludePad?a+=`value /= float(${d});`:a+=`value /= float(${d} - pad);`;let r=`
        ${ds(e[0].dims,u,c,a,"0.0")}
      `;return{...t,output:{dims:l,type:e[0].type,textureType:0},shaderSource:r}},Mw=(e,t,n)=>{ei(t);let o={name:"GlobalAveragePool",inputNames:["X"],inputTypes:[0],cacheHint:`${n.countIncludePad}`};return[e.run({...o,get:()=>as(t,o,!0,n)},t)]},Fw=e=>{let t=e.attributes.getInt("count_include_pad",0)!==0;return Be({autoPad:"",ceilMode:0,countIncludePad:t,kernelShape:[],strides:[],pads:[]})},Bw=(e,t,n)=>{ei(t);let o={name:"MaxPool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...o,get:()=>ss(t,o,!1,n)},t)]},Lw=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),o=e.attributes.getInts("kernel_shape"),u=e.attributes.getInts("strides",[]),l=e.attributes.getInts("pads",[]),d=e.attributes.getInt("storage_order",0),c=e.attributes.getInts("dilations",[]);if(d!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");return Be({autoPad:t,ceilMode:n,countIncludePad:!1,kernelShape:o,strides:u,pads:l,storageOrder:d,dilations:c})},ss=(e,t,n,o)=>{let[u,l]=us(e,o,n),d=`
      ${ds(e[0].dims,u,`
      value = max(_X(x), value);
    `,"","-1e5")}
    `;return{...t,output:{dims:l,type:e[0].type,textureType:0},shaderSource:d}},us=(e,t,n)=>{let o=e[0].dims.slice(),u=Object.hasOwnProperty.call(t,"dilations"),l=t.kernelShape.slice(),d=t.strides.slice(),c=u?t.dilations.slice():[],a=t.pads.slice();Eo.adjustPoolAttributes(n,o,l,d,c,a);let r=Eo.computePoolOutputShape(n,o,d,c,l,a,t.autoPad),i=Object.assign({},t);return u?Object.assign(i,{kernelShape:l,strides:d,pads:a,dilations:c,cacheKey:t.cacheKey}):Object.assign(i,{kernelShape:l,strides:d,pads:a,cacheKey:t.cacheKey}),[i,r]},vf={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[],cacheKey:""},ls={name:"GlobalMaxPool",inputNames:["X"],inputTypes:[0]},jw=(e,t)=>(ei(t),[e.run({...ls,get:()=>ss(t,ls,!0,vf)},t)]),ei=e=>{if(!e||e.length!==1)throw new Error("Pool ops requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},ds=(e,t,n,o,u)=>{let l=e.length;if(t.kernelShape.length<=2){let d=t.kernelShape[t.kernelShape.length-1],c=t.strides[t.strides.length-1],a=t.pads[t.pads.length/2-1],r=t.pads[t.pads.length-1],i=e[l-1],s="",p="",h="";if(a+r!==0?s=`
          for (int i = 0; i < ${d}; i++) {
            x[${l} - 1] = indices[${l} - 1] * ${c} - ${a} + i;
            if (x[${l} - 1] < 0 || x[${l} - 1] >= ${i}) {
              pad++;
              continue;
            }
            ${n}
          }`:s=`
          for (int i = 0; i < ${d}; i++) {
            x[${l} - 1] = indices[${l} - 1] * ${c} - ${a} + i;
            ${n}
          }`,t.kernelShape.length===2){let m=t.kernelShape[t.kernelShape.length-2],b=t.strides[t.strides.length-2],x=t.pads[t.pads.length/2-2],w=t.pads[t.pads.length-2],y=e[l-2];x+w!==0?p=`
            for (int j = 0; j < ${m}; j++) {
              x[${l} - 2] = indices[${l} - 2] * ${b} - ${x} + j;
              if (x[${l} - 2] < 0 || x[${l} - 2] >= ${y}) {
                pad+= ${d};
                continue;
              }
          `:p=`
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
          ${p}
          ${s}
          ${h}
          ${o}
          return value;
        }
      `}else{let d=he.size(t.kernelShape),c=he.computeStrides(t.kernelShape),a=c.length,r=t.pads.length,i=xf(a),s=ti(e,"inputDims"),p=ti(t.pads,"pads"),h=ti(c,"kernelStrides"),m=ti(t.strides,"strides"),b=t.pads.reduce((w,y)=>w+y),x="";return b?x=`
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
          ${p}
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
      `}},ti=(e,t)=>{let n="";for(let o=0;o<e.length;o++)n+=`
      ${t}[${o}] = ${e[o]};
    `;return n},xf=e=>`
  void offsetToIndices(int offset, int[${e}] strides, out int[${e}] indices) {
    if (${e} == 0) {
      return;
    }
    for (int i = 0; i < ${e} - 1; ++i) {
      indices[i] = offset / strides[i];
      offset -= indices[i] * strides[i];
    }
    indices[${e} - 1] = offset;
  }`}),lr,yr,$f,Tf,Uw,Vw,qw,Gw,Ww,Hw,Kw,eE=C(()=>{"use strict";Qe(),qo(),De(),Se(),lr=(e,t,n,o,u)=>{Tf(t);let l={name:o,inputNames:["A"],inputTypes:[0]};return[e.run({...l,cacheHint:n.cacheKey,get:()=>$f(e,t,n,o,u,l)},t)]},yr=e=>{let t=e.attributes.getInts("axes",[]),n=e.attributes.getInt("keepdims",1)===1;return Be({axes:t,keepDims:n})},$f=(e,t,n,o,u,l)=>{let d=[],c=t[0].dims.length||1,a=[],r=he.normalizeAxes(n.axes,t[0].dims.length),i=u(t,r),s=i[1];for(let h=0;h<t[0].dims.length;h++)r.indexOf(h)>=0||r.length===0?(n.keepDims&&d.push(1),s=`
          for(int j${h} = 0; j${h} < ${t[0].dims[h]}; j${h}++) {
            inputIdx[${h}] = j${h};
            ${s}
          }`):(a.push(`inputIdx[${h}] = outputIdx[${d.length}];`),d.push(t[0].dims[h]));let p=`
      float process(int outputIdx[${d.length||1}]) {
        float value;                 // final result
        int inputIdx[${c}];      // addressing input data
        ${a.join(`
`)}
        ${i[0]}       // init ops for reduce max/min
        ${s}
        ${i[2]}       // final computation for reduce mean
        return value;
      }`;return{...l,output:{dims:d,type:t[0].type,textureType:0},shaderSource:p}},Tf=e=>{if(!e||e.length!==1)throw new Error("Reduce op requires 1 input.");if(Di.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},Uw=(e,t,n)=>lr(e,t,n,"ReduceSum",()=>["value = 0.0;","value += _A(inputIdx);",""]),Vw=(e,t,n)=>lr(e,t,n,"ReduceMean",(o,u)=>{let l=1;for(let d=0;d<o[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&(l*=o[0].dims[d]);return["value = 0.0;","value += _A(inputIdx);",`value /= ${l}.;`]}),qw=(e,t,n)=>lr(e,t,n,"ReduceMax",(o,u)=>{let l=[];for(let d=0;d<o[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`inputIdx[${d}] = 0;`);return[`${l.join(`
`)}
value = _A(inputIdx);`,"value = max(value, _A(inputIdx));",""]}),Gw=(e,t,n)=>lr(e,t,n,"ReduceMin",(o,u)=>{let l=[];for(let d=0;d<o[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`inputIdx[${d}] = 0;`);return[`${l.join(`
`)}
value = _A(inputIdx);`,"value = min(value, _A(inputIdx));",""]}),Ww=(e,t,n)=>lr(e,t,n,"ReduceProd",()=>["value = 1.0;","value *= _A(inputIdx);",""]),Hw=(e,t,n)=>lr(e,t,n,"ReduceLogSum",()=>["value = 0.0;","value += _A(inputIdx);","value = log(value);"]),Kw=(e,t,n)=>lr(e,t,n,"ReduceLogSumSquare",()=>["float t; value = 0.0;","t = _A(inputIdx); value += t * t;",""])}),Xw,tE=C(()=>{"use strict";De(),Xw=(e,t)=>{let n=he.calculateReshapedDims(t[0].dims,t[1].integerData);return e.session.pack?[e.reshapePacked(t[0],n)]:[e.reshapeUnpacked(t[0],n)]}}),cs,Qu,Zw,Yw,$i,If,el,Po,Jw=C(()=>{"use strict";Qe(),qe(),Se(),cs={name:"Upsample",inputNames:["X"],inputTypes:[0]},Qu=(e,t,n)=>(el(t,n),[e.run({...cs,cacheHint:n.cacheKey,get:()=>If(e,t,n)},t)]),Zw=e=>$i(e,7),Yw=e=>$i(e,9),$i=(e,t)=>{let n=t>=10,o=e.attributes.getString("mode","nearest");if(o!=="nearest"&&o!=="linear"&&(t<11||o!=="cubic"))throw new Error(`unrecognized mode: ${o}`);let u=[];t<9&&(u=e.attributes.getFloats("scales"),Po(u,o,n));let l=e.attributes.getFloat("extrapolation_value",0),d=t>10?e.attributes.getString("coordinate_transformation_mode","half_pixel"):"asymmetric";if(["asymmetric","pytorch_half_pixel","tf_half_pixel_for_nn","align_corners","tf_crop_and_resize","half_pixel"].indexOf(d)===-1)throw new Error(`coordinate_transform_mode '${d}' is not supported`);let c=d==="tf_crop_and_resize",a=c,r=o==="nearest"&&t>=11?e.attributes.getString("nearest_mode","round_prefer_floor"):"";if(["round_prefer_floor","round_prefer_ceil","floor","ceil",""].indexOf(r)===-1)throw new Error(`nearest_mode '${r}' is not supported`);let i=e.attributes.getFloat("cubic_coeff_a",-.75),s=e.attributes.getInt("exclude_outside",0)!==0;if(s&&o!=="cubic")throw new Error("exclude_outside can be set to 1 only when mode is CUBIC.");let p=t<11?!0:o==="nearest"&&d==="asymmetric"&&r==="floor",h=0,m=0,b=0;return t>10?e.inputs.length>2?(h=1,m=2,b=3):(m=1,b=2):t===9&&(m=1),Be({opset:t,isResize:n,mode:o,scales:u,extrapolationValue:l,coordinateTransformMode:d,useExtrapolation:a,needRoiInput:c,nearestMode:r,cubicCoefficientA:i,excludeOutside:s,useNearest2xOptimization:p,roiInputIdx:h,scalesInputIdx:m,sizesInputIdx:b})},If=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),[u,l]=e.calculateTextureWidthAndHeight(t[0].dims,0),d=t[0].dims.map((b,x)=>Math.floor(b*n.scales[x])),[c,a]=e.calculateTextureWidthAndHeight(d,0),r=d.length,i=new Array(r),s=new Array(r),p=`
      int output_pitches[${r}];
      int input_pitches[${r}];
      `;for(let b=r-1;b>=0;b--)i[b]=b===r-1?1:i[b+1]*d[b+1],s[b]=b===r-1?1:s[b+1]*t[0].dims[b+1],p+=`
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
      int output_index = coordsToOffset(TexCoords, ${c}, ${a});

      ${p}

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
      int output_index = coordsToOffset(TexCoords, ${c}, ${a});

      ${p}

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
      int output_index = coordsToOffset(TexCoords, ${c}, ${a});

      ${p}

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
    }`;return{...cs,output:{dims:d,type:t[0].type,textureType:0},shaderSource:m,variables:[{name:"scales",type:"int",arrayLength:n.scales.length,data:n.scales.map(b=>Math.ceil(b))}]}},el=(e,t)=>{if(!e||t.opset<9&&e.length!==1||t.opset>=9&&t.opset<11&&e.length!==2||t.opset>=11&&e.length<2)throw new Error("invalid inputs.");if(t.scales.length>0&&e[0].dims.length!==t.scales.length)throw new Error("Invalid input shape.");if(e[0].type==="string")throw new Error("Invalid input tensor types.")},Po=(e,t,n)=>{if(n){for(let o of e)if(o<=0)throw new Error("Scale value should be greater than 0.")}else for(let o of e)if(o<1)throw new Error("Scale value should be greater than or equal to 1.");if((t==="linear"||t==="cubic")&&e.length!==2&&(e.length!==4||e[0]!==1||e[1]!==1))throw new Error(`'Linear' mode and 'Cubic' mode only support 2-D inputs ('Bilinear', 'Bicubic')         or 4-D inputs with the corresponding outermost 2 scale values being 1         in the ${n?"Resize":"Upsample"} opeartor.`)}}),ao,tl,Qw,e1,Sf,Of,Ef,Af,rE=C(()=>{"use strict";qe(),Se(),Qt(),Cn(),Jw(),ao={name:"Resize",inputNames:["A"],inputTypes:[2]},tl=(e,t,n)=>(el(t,n),[e.run({...ao,cacheHint:n.cacheKey,get:()=>Sf(e,t,n)},t)]),Qw=e=>$i(e,10),e1=e=>$i(e,11),Sf=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),[u,l]=Of(t,n);if(u.every(y=>y===1)&&n.coordinateTransformMode!=="tf_crop_and_resize")return{...ao,output:{dims:l,type:t[0].type,textureType:2},hasMain:!0,shaderSource:`void main() {
                    vec4 v = ${o.texture2D}(X, TexCoords);
                    ${o.output} = v;
                }`};let d=l.length;if(d<2)throw new Error(`output dimension should be at least 2, but got ${d}`);let c=l[d-2],a=l[d-1],r=t[0].dims;if(d!==r.length)throw new Error(`output dimension should match input ${r.length}, but got ${d}`);let i=r[d-2],s=r[d-1],p=u[d-2],h=u[d-1],m="";if(n.mode!=="linear")throw new Error(`resize (packed) does not support mode: '${n.mode}'`);switch(n.coordinateTransformMode){case"asymmetric":m=`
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
                            ${c}.0 > 1.0 ? (fcoords.y + 0.5) / scaleWHWH.y - 0.5 : 0.0,
                            ${a}.0 > 1.0 ? (fcoords.z + 0.5) / scaleWHWH.z - 0.5 : 0.0,
                            ${c}.0 > 1.0 ? (fcoords.w + 0.5) / scaleWHWH.w - 0.5 : 0.0
                          );
                    }
                `;break;case"align_corners":m=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 resized = vec4(${a}.0 - 1.0, ${c}.0 - 1.0, ${a}.0 - 1.0,
                            ${c}.0 - 1.0);
                        vec4 original = vec4(${s}.0 - 1.0, ${i}.0 - 1.0, ${s}.0 - 1.0,
                            ${i}.0 - 1.0);
                        vec4 new_scale = original / resized;
                        return vec4(coords) * new_scale;
                    }
                `;break;default:throw new Error(`resize (packed) does not support coordinateTransformMode:                                 '${n.coordinateTransformMode}'`)}let b=wr(d),x=Pi(),w=`
            const vec2 inputWH = vec2(${i}.0, ${s}.0);
            const vec4 scaleWHWH = vec4(float(${p}), float(${h}), float(${p}), float(${h}));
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

                bool hasNextRow = rc.w < ${c-1};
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
        `;return{...ao,output:{dims:l,type:t[0].type,textureType:2},hasMain:!0,shaderSource:w}},Of=(e,t)=>{let n=e[0].dims,o=t.scales,u;if(o.length===0){let d=e[t.scalesInputIdx];if(d&&d.size!==0){if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");o=Ef(d,t.mode,t.isResize)}else{let c=e[t.sizesInputIdx];if(!c||c.size===0)throw new Error("Either scales or sizes MUST be provided as input.");u=Array.from(c.integerData),o=Af(u,n,t.mode,t.isResize)}}else if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");let l=u||n.map((d,c)=>Math.floor(d*o[c]));return[o,l]},Ef=(e,t,n)=>{let o=Array.from(e.floatData);return Po(o,t,n),o},Af=(e,t,n,o)=>{let u=t.length,l=new Array(u);for(let d=0,c=u;d<c;d++)if(t[d]===0){if(e[d]!==0)throw new Error("Input dim is zero but required output dim is non-zero.");l[d]=1}else l[d]=e[d]/t[d];return Po(l,n,o),l}}),t1,Pf,nE=C(()=>{"use strict";Dn(),t1=(e,t)=>(Pf(t),[new pt([t[0].dims.length],"int32",void 0,void 0,new Int32Array(t[0].dims))]),Pf=e=>{if(!e||e.length!==1)throw new Error("Shape requires 1 input.")}}),so,r1,n1,ps,kf,i1,Df,Cf,iE=C(()=>{"use strict";Qe(),qo(),De(),Se(),so={name:"Slice",inputNames:["A"],inputTypes:[0]},r1=(e,t,n)=>(kf(t),[e.run({...so,cacheHint:n.cacheKey,get:()=>ps(e,t[0],n)},t)]),n1=e=>{let t=e.attributes.getInts("starts"),n=e.attributes.getInts("ends"),o=e.attributes.getInts("axes",[]);return Be({starts:t,ends:n,axes:o})},ps=(e,t,n)=>{let o=n.axes.length===0?t.dims.slice(0).map((i,s)=>s):n.axes,u=he.normalizeAxes(o,t.dims.length),l=n.starts.map((i,s)=>i>t.dims[u[s]]-1?t.dims[u[s]]:he.normalizeAxis(i,t.dims[u[s]])),d=n.ends.map((i,s)=>i>t.dims[u[s]]-1?t.dims[u[s]]:he.normalizeAxis(i,t.dims[u[s]])),c=t.dims.slice(),a=[];for(let i=0;i<u.length;i++)c[u[i]]=d[i]-l[i],l[i]>0&&a.push(`outputIdx[${u[i]}] += ${l[i]};`);let r=`
      float process(int outputIdx[${c.length}]) {
        ${a.join(`
      `)}
        return _A(outputIdx);
      }`;return{...so,output:{dims:c,type:t.type,textureType:0},shaderSource:r}},kf=e=>{if(!e||e.length!==1)throw new Error("Slice requires 1 input.");if(Di.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},i1=(e,t)=>{Cf(t);let n=Df(e,t);return[e.run({...so,cacheHint:n.cacheKey,get:()=>ps(e,t[0],n)},[t[0]])]},Df=(e,t)=>{if(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)||t.length>=4&&!e.session.isInitializer(t[3].dataId)||t.length>=5&&!e.session.isInitializer(t[4].dataId))throw new Error("dynamic slice attributes are not allowed");if(t.length>=5&&t[4].integerData.some(d=>d!==1))throw new Error("currently non-1 steps is not supported for Slice");let n=Array.from(t[1].integerData),o=Array.from(t[2].integerData),u=t.length>=4?Array.from(t[3].integerData):[],l=`${u};${n};${o}`;return{starts:n,ends:o,axes:u,cacheKey:l}},Cf=e=>{if(!e||e.length<3||e.length>5)throw new Error("Invalid input number.");if(e[1].type!=="int32"||e[1].dims.length!==1)throw new Error("Invalid input type.");if(e[2].type!=="int32"||e[2].dims.length!==1)throw new Error("Invalid input type.");if(e.length>=4&&(e[3].type!=="int32"||e[3].dims.length!==1))throw new Error("Invalid input type.");if(e.length>=5&&(e[4].type!=="int32"||e[4].dims.length!==1))throw new Error("Invalid input type.")}}),hs,fs,ms,o1,a1,s1,u1,gs,Nf,zf,Rf,bs,oE=C(()=>{"use strict";Qe(),De(),qe(),Se(),Cl(),hs={name:"SoftmaxComputeMax",inputNames:["A"],inputTypes:[0]},fs={name:"SoftmaxComputeScale",inputNames:["A","Max"],inputTypes:[0,0]},ms={name:"SoftMax",inputNames:["A","Max","Norm"],inputTypes:[0,0,0]},o1=(e,t,n)=>{bs(t);let o=t[0].dims.slice(),u=he.normalizeAxis(n.axis,o.length),l=he.sizeToDimension(o,u),d=he.sizeFromDimension(o,u);return gs(e,t,n,l,d)},a1=e=>Be({axis:e.attributes.getInt("axis",1)}),s1=e=>Be({axis:e.attributes.getInt("axis",-1)}),u1=(e,t,n)=>{bs(t);let o=t[0].dims.slice(),u=he.normalizeAxis(n.axis,o.length),l=o.length,d=u!==l-1,c=[],a=[],r=[],i;d&&(a=Array.from({length:l}).map((m,b)=>b),a[u]=l-1,a[l-1]=u,a.map(m=>c.push(o[m])),i=Be({perm:a}),r=Oi(e,t,i));let s=d?he.sizeToDimension(c,l-1):he.sizeToDimension(o,l-1),p=d?he.sizeFromDimension(c,l-1):he.sizeFromDimension(o,l-1),h=gs(e,d?r:t,n,s,p);return d?Oi(e,h,i):h},gs=(e,t,n,o,u)=>{let l=Nf(e,t[0],o,u,[o]),d=e.run({...hs,cacheHint:n.cacheKey,get:()=>l},t),c=zf(e,t[0],o,u,l.output.dims,[o]),a=e.run({...fs,cacheHint:n.cacheKey,get:()=>c},[t[0],d]),r=Rf(e,t[0],o,u,l.output.dims,c.output.dims);return[e.run({...ms,cacheHint:n.cacheKey,get:()=>r},[t[0],d,a])]},Nf=(e,t,n,o,u)=>{let[l,d]=e.calculateTextureWidthAndHeight(t.dims,0),c=u.length;if(n<1||o<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1)throw new Error("Dimensionality of the output should be 1");if(u[0]!==n)throw new Error("Shape of the output should be equal to logical row count");let a=Te(e.session.backend.glContext.version),r=`
      float process(int[${c}] indices) {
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
      }`;return{...hs,output:{dims:u,type:t.type,textureType:0},shaderSource:r}},zf=(e,t,n,o,u,l)=>{let[d,c]=e.calculateTextureWidthAndHeight(t.dims,0),a=l.length;if(n<1||o<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(l.length!==1)throw new Error("Dimensionality of the output should be 1");if(l[0]!==n)throw new Error("Shape of the output should be equal to logical row count");if(u.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(u[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=Te(e.session.backend.glContext.version),i=`
      float process(int[${a}] indices) {
        int logical_row_start_offset = indices[0] * ${o};

        float norm_factor = 0.0;
        float max = _Max(indices);
        for(int i=0; i<${o}; ++i)
        {
          norm_factor += exp(getColorAsFloat(${r.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${d}, ${c}))) - max);
        }

        return norm_factor;
      }`;return{...fs,output:{dims:l,type:t.type,textureType:0},shaderSource:i}},Rf=(e,t,n,o,u,l)=>{let[d,c]=e.calculateTextureWidthAndHeight(t.dims,0),a=t.dims.length;if(n<1||o<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1||l.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(u[0]!==n||l[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=`
      float process(int[${a}] indices) {

      // get offset of current logical tensor index from the 2-D texture coordinates (TexCoords)
      int offset = coordsToOffset(TexCoords, ${d}, ${c});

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
    }`;return{...ms,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:r}},bs=e=>{if(!e||e.length!==1)throw new Error("Softmax requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type")}}),ys,l1,d1,Mf,Ff,Bf,aE=C(()=>{"use strict";Qe(),De(),Se(),ys={name:"Split",inputNames:["A"],inputTypes:[0]},l1=(e,t,n)=>{Bf(t);let o=he.normalizeAxis(n.axis,t[0].dims.length),u=Mf(e,t,o,n),l=[];for(let d=0;d<u;++d)l.push(e.run({...ys,cacheHint:`${n.cacheKey};${d}`,get:()=>Ff(e,t[0],n,o,d)},t));return l},d1=e=>{let t=e.attributes.getInt("axis",0),n=e.attributes.getInts("split",[]),o=e.outputs.length;return Be({axis:t,split:n,numOutputs:o})},Mf=(e,t,n,o)=>{let[,u]=Bu.splitShape(t[0].dims,n,o.split,o.numOutputs);return u.length},Ff=(e,t,n,o,u)=>{let[l,d]=Bu.splitShape(t.dims,o,n.split,n.numOutputs),c=d[u],a=l[u],r=`
      float process(int indices[${a.length}]) {
        indices[${o}] += ${c};
        return _A(indices);
      }
    `;return{...ys,cacheHint:`${n.cacheKey}:${u}`,output:{dims:a,type:t.type,textureType:0},shaderSource:r}},Bf=e=>{if(!e||e.length!==1)throw new Error("Split requires one input.");if(e[0].type!=="int8"&&e[0].type!=="uint8"&&e[0].type!=="int16"&&e[0].type!=="uint16"&&e[0].type!=="int32"&&e[0].type!=="uint32"&&e[0].type!=="float32"&&e[0].type!=="float64"&&e[0].type!=="bool")throw new Error("Invalid input type.")}}),rl,c1,p1,Lf,jf,sE=C(()=>{"use strict";De(),rl=(e,t,n)=>{Lf(t);let o=he.squeezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],o)]},c1=(e,t)=>(jf(t),rl(e,[t[0]],Array.from(t[1].integerData))),p1=e=>e.attributes.getInts("axes"),Lf=e=>{if(!e||e.length!==1)throw new Error("Squeeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},jf=e=>{if(!e||e.length!==2)throw new Error("Squeeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),h1,Uf,Vf,uE=C(()=>{"use strict";qe(),Se(),h1=(e,t)=>{Vf(t);let n={name:"Sum",inputNames:t.map((o,u)=>`X${u}`),inputTypes:new Array(t.length).fill(0)};return[e.run({...n,get:()=>Uf(e,t,n)},t)]},Uf=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),u=t[0].dims.slice(),l=`
      void main() {
        vec4 result = ${t.map((d,c)=>`${o.texture2D}(X${c},TexCoords)`).join(" + ")};
        ${o.output} = result;
      }
    `;return{...n,output:{dims:u,type:t[0].type,textureType:0},hasMain:!0,shaderSource:l}},Vf=e=>{if(!e||e.length===0)throw new Error("Sum requires inputs.");let t=e[0].dims.length;for(let n=1;n<e.length;n++){if(t!==e[n].dims.length)throw new Error("Input shapes are mismatched.");for(let o=0;o<t;o++)if(e[0].dims[o]!==e[n].dims[o])throw new Error("Input shapes are not matched.")}if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.");for(let n=1;n<e.length;n++)if(e[0].type!==e[n].type)throw new Error("Input types are not matched.")}}),f1,qf,Gf,lE=C(()=>{"use strict";qo(),Se(),f1=(e,t)=>{Gf(t);let n={name:"Tile",inputNames:["A"],inputTypes:[0]};return[e.run({...n,get:()=>qf(e,t,n)},t)]},qf=(e,t,n)=>{let o=t[0].dims.slice(),u=new Array(o.length),l=[];for(let a=0;a<o.length;a++)u[a]=o[a]*t[1].numberData[a],l.push(`inputIdx[${a}] = int(mod(float(outputIdx[${a}]), ${o[a]}.));`);let d=u.length,c=`
      float process(int outputIdx[${d}]) {
        int inputIdx[${d}];
        ${l.join(`
`)}
        return _A(inputIdx);
      }
    `;return{...n,output:{dims:u,type:t[0].type,textureType:0},shaderSource:c}},Gf=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 input.");if(e[1].dims.length!==1)throw new Error("The second input shape must 1 dimension.");if(e[1].dims[0]!==e[0].dims.length)throw new Error("Invalid input shape.");if(Di.indexOf(e[0].type)===-1)throw new Error("Invalid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invalid repeat type.")}}),nl,m1,g1,Wf,Hf,dE=C(()=>{"use strict";De(),nl=(e,t,n)=>{Wf(t);let o=he.unsqueezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],o)]},m1=(e,t)=>(Hf(t),nl(e,[t[0]],Array.from(t[1].integerData))),g1=e=>e.attributes.getInts("axes"),Wf=e=>{if(!e||e.length!==1)throw new Error("Unsqueeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},Hf=e=>{if(!e||e.length!==2)throw new Error("Unsqueeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),b1,cE=C(()=>{"use strict";JS(),pO(),hO(),mO(),Dl(),UO(),VO(),qO(),GO(),WO(),HO(),KO(),YO(),Pl(),JO(),QO(),eE(),tE(),rE(),nE(),iE(),oE(),aE(),sE(),uE(),lE(),Cl(),rw(),dE(),Jw(),b1=[["Abs","","6+",C_],["Acos","","7+",N_],["Add","","7+",h_],["And","","7+",f_],["Asin","","7+",z_],["Atan","","7+",R_],["AveragePool","","7+",zw,Rw],["BatchNormalization","","7+",l_,d_],["Cast","","6+",I_,S_],["Ceil","","6+",B_],["Clip","","6-10",Wu,M_],["Clip","","11+",F_],["Concat","","4+",E_,A_],["Conv","","1+",Xu,Zu],["ConvTranspose","","1+",mw,gw],["Cos","","7+",L_],["Div","","7+",m_],["Dropout","","7+",Hu],["DepthToSpace","","1+",yw,_w],["Equal","","7+",g_],["Elu","","6+",j_,U_],["Exp","","6+",V_],["Flatten","","1+",ww,vw],["Floor","","6+",q_],["FusedConv","com.microsoft","1+",Xu,Zu],["Gather","","1+",xw,$w],["Gemm","","7-10",Yu,Tw],["Gemm","","11+",Yu,Iw],["GlobalAveragePool","","1+",Mw,Fw],["GlobalMaxPool","","1+",jw],["Greater","","7+",b_],["Identity","","1+",Hu],["ImageScaler","","1+",Sw,Ow],["InstanceNormalization","","6+",Ew,Aw],["LeakyRelu","","6+",G_,W_],["Less","","7+",y_],["LRN","","1+",Pw,kw],["Log","","6+",H_],["MatMul","","1+",sw,uw],["MaxPool","","1+",Bw,Lw],["Mul","","7+",__],["Neg","","6+",K_],["Not","","1+",X_],["Or","","7+",w_],["Pad","","2-10",Ju,Dw],["Pad","","11+",Cw,Nw],["Pow","","7+",v_],["PRelu","","7+",x_],["ReduceLogSum","","1+",Hw,yr],["ReduceMax","","1+",qw,yr],["ReduceMean","","1+",Vw,yr],["ReduceMin","","1+",Gw,yr],["ReduceProd","","1+",Ww,yr],["ReduceSum","","1-12",Uw,yr],["ReduceSumSquare","","1+",Kw,yr],["Relu","","6+",Z_],["Reshape","","5+",Xw],["Resize","","10",tl,Qw],["Resize","","11+",tl,e1],["Shape","","1+",t1],["Sigmoid","","6+",Y_],["Sin","","7+",J_],["Slice","","10+",i1],["Slice","","1-9",r1,n1],["Softmax","","1-12",o1,a1],["Softmax","","13+",u1,s1],["Split","","2-12",l1,d1],["Sqrt","","6+",Q_],["Squeeze","","1-12",rl,p1],["Squeeze","","13+",c1],["Sub","","7+",$_],["Sum","","6+",h1],["Tan","","7+",ew],["Tanh","","6+",tw],["Tile","","6+",f1],["Transpose","","1+",Oi,bw],["Upsample","","7-8",Qu,Zw],["Upsample","","9",Qu,Yw],["Unsqueeze","","1-12",nl,g1],["Unsqueeze","","13+",m1],["Xor","","7+",T_]]});function pE(e){let t={},n;for(;(n=il.exec(e))!==null;){let o=n[3].split(",").map(u=>{let l=u.trim().split(" ");return l&&l.length===2?{type:l[0],name:l[1]}:null}).filter(u=>u!==null);t[n[2]]={params:o,body:n[4]}}for(let o in t){let u=y1.replace("__FUNC__",o),l=new RegExp(u,"gm");for(;(n=l.exec(e))!==null;){let d=n[1],c=n[2],a=n[3].split(","),r=d?`${d} ${c};`:"",i=t[o].body,s="";t[o].params.forEach((h,m)=>{h&&(s+=`${h.type} ${h.name} = ${a[m]};
`)}),i=`${s}
 ${i}`,i=i.replace("return",`${c} = `);let p=`
      ${r}
      {
        ${i}
      }
      `;e=e.replace(n[0],p)}}return e=e.replace(il,""),e}var il,y1,hE=C(()=>{"use strict";il=/@inline[\s\n\r]+(\w+)[\s\n\r]+([0-9a-zA-Z_]+)\s*\(([^)]*)\)\s*{(([^}]|[\n\r])*)}/gm,y1="(\\w+)?\\s+([_0-9a-zA-Z]+)\\s+=\\s+__FUNC__\\((.*)\\)\\s*;"});function mi(e,t){let n=[],o=[],u=t!=null&&Array.isArray(t)&&t.length===0,l=t==null||u?null:fE(t,e).sort(),d=0;for(let c=0;c<e.length;++c){if(l!=null){if(l[d]===c&&e[c]!==1)throw new Error(`Can't squeeze axis ${c} since its dim '${e[c]}' is not 1`);(l[d]==null||l[d]>c)&&e[c]===1&&(n.push(e[c]),o.push(c)),l[d]<=c&&d++}e[c]!==1&&(n.push(e[c]),o.push(c))}return{newShape:n,keptDims:o}}function fE(e,t){let n=t.length;return e=e==null?t.map((o,u)=>u):[].concat(e),Oo(e.every(o=>o>=-n&&o<n),()=>`All values in axis param must be in range [-${n}, ${n}) but got axis ${e}`),Oo(e.every(mE),()=>`All values in axis param must be integers but got axis ${e}`),e.map(o=>o<0?n+o:o)}function mE(e){return e%1===0}function gE(e){if(e.length===0)return 1;let t=e[0];for(let n=1;n<e.length;n++)t*=e[n];return t}function Kf(e){let t=Math.ceil(Math.sqrt(e));return[t,Math.ceil(e/t)]}var _1,w1=C(()=>{"use strict";Ct(),De(),_1=class{constructor(e){this.maxTextureSize=e}computeTextureWH(e,t){let n=this.computeTexture(e,t);return t&&t.isPacked&&(n[0]/=2,n[1]/=2),t&&t.reverseWH?[n[1],n[0]]:n}computeTexture(e,t){let n=t&&t.isPacked;if(e.length===0)return n?[2,2]:[1,1];let o=this.maxTextureSize;if(t&&t.breakAxis!==void 0){let d=t.breakAxis>=e.length?1:e.slice(t.breakAxis).reduce((a,r)=>a*r),c=t.breakAxis<=0?1:e.slice(0,t.breakAxis).reduce((a,r)=>a*r);if(d>o||c>o)We.verbose("TextureLayout",`Given width/height preferences were unattainable: shape:${e}, breakAxis:${t.breakAxis}`);else return[d,c]}let u=e.slice(0);n&&(o=o*2,u=u.map((d,c)=>c>=u.length-2?u[c]%2===0?u[c]:u[c]+1:u[c]),u.length===1&&(u=[2,u[0]])),u.length!==2&&(u=mi(u).newShape);let l=gE(u);return u.length<=1&&l<=o?[1,l]:u.length===2&&u[0]<=o&&u[1]<=o?u:u.length===3&&u[0]*u[1]<=o&&u[2]<=o?[u[0]*u[1],u[2]]:u.length===3&&u[0]<=o&&u[1]*u[2]<=o?[u[0],u[1]*u[2]]:u.length===4&&u[0]*u[1]*u[2]<=o&&u[3]<=o?[u[0]*u[1]*u[2],u[3]]:u.length===4&&u[0]<=o&&u[1]*u[2]*u[3]<=o?[u[0],u[1]*u[2]*u[3]]:n?Kf(l/4).map(d=>d*2):Kf(l)}}}),v1,bE=C(()=>{"use strict";De(),xr(),qe(),w1(),Qt(),v1=class extends Nn{constructor(e){super(e)}getFunctions(){return{...this.offsetToCoords(),...this.coordsToOffset(),...this.toVec(),...this.valueFrom(),...this.getCommonUtilFuncs(),...this.getInputsSamplingSnippets(),...this.getOutputSamplingSnippet()}}getCustomTypes(){return{}}offsetToCoords(){let e="offsetToCoords";return{offsetToCoords:new Y(`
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
      `,new Y(o))}getOutputPacked2DCoords(e,t){let n="";if(hi.arraysEqual(e,t))return n=`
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
      `;return new Y(l)}getOutputPackedNDCoords(e,t){let n=[t[0],t[1]],o=Math.ceil(e[e.length-1]/2),u=o*Math.ceil(e[e.length-2]/2),l=u,d="",c="b, r, c";for(let r=2;r<e.length-1;r++)l*=e[e.length-r-1],d=`
      int b${r} = index / ${l};
      index -= b${r} * ${l};
    `+d,c=`b${r}, `+c;let a=`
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

        return ivec${e.length}(${c});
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
      `;return new Y(n)}getOutputUnpacked3DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let c=o-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d"],d=u.map((c,a)=>{let r=`int ${l[a]} = index / ${c}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${c}`:`index -= ${l[a]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec3(r, c, d);
        }
      `,new Y(n)}getOutputUnpacked4DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let c=o-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d","d2"],d=u.map((c,a)=>{let r=`int ${l[a]} = index / ${c}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${c}`:`index -= ${l[a]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
      ivec4 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec4(r, c, d, d2);
        }
      `,new Y(n)}getOutputUnpacked5DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let c=o-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d","d2","d3"],d=u.map((c,a)=>{let r=`int ${l[a]} = index / ${c}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${c}`:`index -= ${l[a]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
      ivec5 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec5(r, c, d, d2, d3);
        }
      `,new Y(n)}getOutputUnpacked6DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let c=o-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d","d2","d3","d4"],d=u.map((c,a)=>{let r=`int ${l[a]} = index / ${c}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${c}`:`index -= ${l[a]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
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
        }`),e}getInputsSamplingSnippets(){let e={},t=this.context.outputTextureLayout;return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o],l=Ya(n);u.isPacked?e[l]=this.getPackedSamplerFromInput(l,n,u):e[l]=this.getUnpackedSamplerFromInput(l,n,u);let d=MS(n);u.unpackedShape.length<=t.unpackedShape.length&&(u.isPacked?e[d]=this.getPackedSamplerAtOutputCoords(d,u,t,n):e[d]=this.getUnpackedSamplerAtOutputCoords(d,u,t,n))}),e}getPackedSamplerAtOutputCoords(e,t,n,o){let u=t.unpackedShape,l=n.unpackedShape,d=Ya(o),c=u.length,a=l.length,r=qt.getBroadcastDims(u,l),i=wr(a),s=a-c,p,h=En();c===0?p="":a<2&&r.length>=1?p="coords = 0;":p=r.map(I=>`coords.${h[I+s]} = 0;`).join(`
`);let m="";a<2&&c>0?m="coords":m=u.map((I,O)=>`coords.${h[O+s]}`).join(", ");let b="return outputValue;",x=he.size(u)===1,w=he.size(l)===1;if(c===1&&!x&&!w)b=`
        return vec4(outputValue.xy, outputValue.xy);
      `;else if(x&&!w)a===1?b=`
          return vec4(outputValue.x, outputValue.x, 0., 0.);
        `:b=`
          return vec4(outputValue.x);
        `;else if(r.length){let I=c-2,O=c-1;r.indexOf(I)>-1&&r.indexOf(O)>-1?b="return vec4(outputValue.x);":r.indexOf(I)>-1?b="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":r.indexOf(O)>-1&&(b="return vec4(outputValue.xx, outputValue.zz);")}let y=`
        int lastDim = coords.${h[a-1]};
        coords.${h[a-1]} = coords.${h[a-2]};
        coords.${h[a-2]} = lastDim;
      `,T=`
      vec4 ${e}() {
        ${i} coords = getOutputCoords();
        ${y}
        ${p}
        vec4 outputValue = ${d}(${m});
        ${b}
      }
    `;return new Y(T,["coordinates.getOutputCoords"])}getUnpackedSamplerAtOutputCoords(e,t,n,o){let u=[n.width,n.height],l=[t.width,t.height],d=t.unpackedShape.length,c=n.unpackedShape.length,a=t.unpackedShape,r=n.unpackedShape,i=Ya(o);if(d===c&&hi.arraysEqual(l,u)){let y=`
          float ${e}() {
            return sampleTexture(${o}, TexCoords);
          }
        `;return new Y(y,["coordinates.sampleTexture"])}let s=wr(c),p=qt.getBroadcastDims(a,r),h=c-d,m,b=En();d===0?m="":c<2&&p.length>=1?m="coords = 0;":m=p.map(y=>`coords.${b[y+h]} = 0;`).join(`
`);let x="";c<2&&d>0?x="coords":x=t.unpackedShape.map((y,T)=>`coords.${b[T+h]}`).join(", ");let w=`
        float ${e}() {
          ${s} coords = getOutputCoords();
          ${m}
          return ${i}(${x});
        }
      `;return new Y(w,["coordinates.getOutputCoords"])}getPackedSamplerFromInput(e,t,n){switch(n.unpackedShape.length){case 0:return this.getPackedSamplerScalar(e,t);case 1:return this.getPackedSampler1D(e,t,n);case 2:return this.getPackedSampler2D(e,t,n);case 3:return this.getPackedSampler3D(e,t,n);default:return this.getPackedSamplerND(e,t,n)}}getUnpackedSamplerFromInput(e,t,n){let o=n.unpackedShape;switch(o.length){case 0:return this.getUnpackedSamplerScalar(e,t,n);case 1:return this.getUnpackedSampler1D(e,t,n);case 2:return this.getUnpackedSampler2D(e,t,n);case 3:return this.getUnpackedSampler3D(e,t,n);case 4:return this.getUnpackedSampler4D(e,t,n);case 5:return this.getUnpackedSampler5D(e,t,n);case 6:return this.getUnpackedSampler6D(e,t,n);default:throw new Error(`Unsupported dimension ${o.length}-D`)}}getPackedSamplerScalar(e,t){let n=Te(this.context.glContext.version),o=`
          vec4 ${e}() {
            return ${n.texture2D}(${t}, halfCR);
          }
        `;return new Y(o)}getPackedSampler1D(e,t,n){let o=[n.width,n.height],u=[o[1],o[0]],l=Te(this.context.glContext.version),d=`vec4 ${e}(int index) {
      vec2 uv = packedUVfrom1D(
      ${u[0]}, ${u[1]}, index);
      return ${l.texture2D}(${t}, uv);
    }`;return new Y(d,["coordinates.packedUVfrom1D"])}getPackedSampler2D(e,t,n){let o=n.unpackedShape,u=[n.width,n.height],l=Te(this.context.glContext.version),d=u[0],c=u[1];if(u!=null&&hi.arraysEqual(o,u)){let s=`vec4 ${e}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${c}.0, ${d}.0);
        return ${l.texture2D}(${t}, uv);
      }`;return new Y(s)}let a=u,r=Math.ceil(o[1]/2),i=`vec4 ${e}(int row, int col) {
      vec2 uv = packedUVfrom2D(${a[1]}, ${a[0]}, ${r}, row, col);
      return ${l.texture2D}(${t}, uv);
    }`;return new Y(i,["coordinates.packedUVfrom2D"])}getPackedSampler3D(e,t,n){let o=n.unpackedShape,u=[n.width,n.height],l=[u[0],u[1]],d=Te(this.context.glContext.version);if(o[0]===1){let p=o.slice(1),h=[1,2],m=Yn(o,p),b=["b","row","col"],x=JSON.parse(JSON.stringify(n));x.unpackedShape=m;let w=this.getPackedSamplerFromInput(e,t,x),y=`${w.routineBody}
      vec4 ${e}(int b, int row, int col) {
        return ${e}(${Jn(b,h)});
      } `;return new Y(y,w.dependencies)}let c=l[0],a=l[1],r=Math.ceil(o[2]/2),i=r*Math.ceil(o[1]/2),s=`vec4 ${e}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${a}, ${c}, ${i}, ${r}, b, row, col);
      return ${d.texture2D}(${t}, uv);}`;return new Y(s,["coordinates.packedUVfrom3D"])}getPackedSamplerND(e,t,n){let o=n.unpackedShape,u=o.length,l=[n.width,n.height],d=Te(this.context.glContext.version),c=[l[0],l[1]],a=c[1],r=c[0],i=Math.ceil(o[u-1]/2),s=i*Math.ceil(o[u-2]/2),p="int b, int row, int col",h=`b * ${s} + (row / 2) * ${i} + (col / 2)`;for(let b=2;b<u-1;b++)p=`int b${b}, `+p,s*=o[u-b-1],h=`b${b} * ${s} + `+h;let m=`vec4 ${e}(${p}) {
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
      `;return new Y(l,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler2D(e,t,n){let o=n.unpackedShape,u=[n.height,n.width];if(u!=null&&hi.arraysEqual(o,u)){let s=u[1],p=u[0],h=`
          float ${e}(int row, int col) {
            vec2 uv = (vec2(row, col) + halfCR) / vec2(${s}.0, ${p}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(h,["coordinates.sampleTexture"])}let{newShape:l,keptDims:d}=mi(o),c=l;if(c.length<o.length){let s=Yn(o,c),p=JSON.parse(JSON.stringify(n));p.unpackedShape=s;let h=["col","row"],m=`
          ${this.getUnpackedSamplerFromInput(e,t,p).routineBody}
          float ${e}(int row, int col) {
            return ${e}(${Jn(h,d)});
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
      `;return new Y(i,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler3D(e,t,n){let o=n.unpackedShape,u=o[1]*o[2],l=o[2],{newShape:d,keptDims:c}=mi(o),a=d;if(a.length<o.length){let p=Yn(o,a),h=["batch","col","row"],m=JSON.parse(JSON.stringify(n));m.unpackedShape=p;let b=this.getUnpackedSamplerFromInput(e,t,m),x=c.reverse(),w=`
          ${b.routineBody}
          float ${e}(int batch, int row, int col) {
            return ${e}(${Jn(h,x)});
          }
        `;return new Y(w,b.dependencies)}let r=n.width,i=n.height,s=`
          float ${e}(int depth, int row, int col) {
            // Explicitly use integer operations as dot() only works on floats.
            int index = depth * ${u} + col * ${l} + row;
            vec2 uv = uvFromFlat(${r}, ${i}, index);
            return sampleTexture(${t}, uv);
          }
      `;return new Y(s,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler4D(e,t,n){let o=n.unpackedShape,u=o[3],l=o[2]*u,d=o[1]*l,c=n.width,a=n.height,r=`
        float ${e}(int row, int col, int depth, int depth2) {
          int index = row * ${d} + col * ${l} +
              depth2 * ${u} + depth;
          vec2 uv = uvFromFlat(${c}, ${a}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new Y(r,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler5D(e,t,n){let o=n.unpackedShape,u=o[4],l=o[3]*u,d=o[2]*l,c=o[1]*d,{newShape:a,keptDims:r}=mi(o);if(a.length<o.length){let h=Yn(o,a),m=["row","col","depth","depth2","depth3"],b=JSON.parse(JSON.stringify(n));b.unpackedShape=h;let x=`
          ${this.getUnpackedSamplerFromInput(e,t,b).routineBody}
          float ${e}(int row, int col, int depth, int depth2, int depth3) {
            return ${e}(${Jn(m,r)});
          }
        `;return new Y(x,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let i=n.width,s=n.height,p=`
        float ${e}(int row, int col, int depth, int depth2, int depth3) {
          int index = row * ${c} + col * ${d} + depth * ${l} +
          depth3 * ${u} + depth2;
          vec2 uv = uvFromFlat(${i}, ${s}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new Y(p,["coordinates.sampleTexture","coordinates.uvFromFlat"])}getUnpackedSampler6D(e,t,n){let o=n.unpackedShape,u=o[5],l=o[4]*u,d=o[3]*l,c=o[2]*d,a=o[1]*c,{newShape:r,keptDims:i}=mi(o);if(r.length<o.length){let m=Yn(o,r),b=["row","col","depth","depth2","depth3","depth4"],x=JSON.parse(JSON.stringify(n));x.unpackedShape=m;let w=`
            ${this.getUnpackedSamplerFromInput(e,t,x).routineBody}
            float ${e}(int row, int col, int depth,
              int depth2, int depth3, int depth4) {
              return ${e}(${Jn(b,i)});
            }
          `;return new Y(w,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let s=n.width,p=n.height,h=`
          float ${e}(int row, int col, int depth,
            int depth2, int depth3, int depth4) {
            int index = row * ${a} + col * ${c} + depth * ${d} +
            depth2 * ${l} + depth3 * ${u} + depth4;
            vec2 uv = uvFromFlat(${s}, ${p}, index);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(h,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}toVec(){let e=this.context.outputTextureLayout,t=e.shape.length,n=e.strides,o=e.width,u=e.height,l=[];for(let c=0;c<t-1;++c)l.push(`
        c[${c}] = offset / ${n[c]};`),l.push(`
        offset -= c[${c}] * ${n[c]};`);l.push(`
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
        `}}}),x1,yE=C(()=>{"use strict";xr(),x1=class ol extends Nn{constructor(t){super(t)}getFunctions(){return{...this.encodeFloat32(),...this.decodeFloat32()}}getCustomTypes(){return{}}encodeFloat32(){return{encode:new Y(`highp vec4 encode(highp float f) {
        return vec4(f, 0.0, 0.0, 0.0);
      }
        `)}}decodeFloat32(){return{decode:new Y(`highp float decode(highp vec4 rgba) {
        return rgba.r;
      }
        `)}}encodeUint8(){let t=ol.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{encode:new Y(`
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
        `)}}decodeUint8(){let t=ol.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{decode:new Y(`
        highp float decode(highp vec4 rgba) {
          rgba = rgba * 255.0; // values need to be de-normalized from [0,1] to [0,255]
          ${t}
          highp float Sign = 1.0 - step(128.0,rgba[0])*2.0;
          highp float Exponent = 2.0 * mod(rgba[0],128.0) + step(128.0,rgba[1]) - 127.0;
          highp float Mantissa = mod(rgba[1],128.0)*65536.0 + rgba[2]*256.0 +rgba[3] + float(0x800000);
          highp float Result =  Sign * exp2(Exponent) * (Mantissa * exp2(-23.0 ));
          return Result;
      }
        `)}}static isLittleEndian(){let t=new ArrayBuffer(4),n=new Uint32Array(t),o=new Uint8Array(t);if(n[0]=3735928559,o[0]===239)return!0;if(o[0]===222)return!1;throw new Error("unknown endianness")}}}),$1,_E=C(()=>{"use strict";xr(),qe(),$1=class extends Nn{constructor(e){super(e)}getFunctions(){return{...this.setFragColor(),...this.getColorAsFloat()}}getCustomTypes(){return{}}setFragColor(){let e=Te(this.context.glContext.version);return{setFragColor:new Y(`
        void setFragColor(float value) {
            ${e.output} = encode(value);
        }
        `,["encoding.encode"])}}getColorAsFloat(){return{getColorAsFloat:new Y(`
        float getColorAsFloat(vec4 color) {
            return decode(color);
        }
        `,["encoding.decode"])}}}}),T1,wE=C(()=>{"use strict";xr(),T1=class gi extends Nn{constructor(t){super(t)}getFunctions(){return{...this.bcastIndex(),...this.bcastMatmulIndex(),...this.offsetToIndices(),...this.indicesToOffset(),...this.incrementIndices()}}getCustomTypes(){return{}}bcastIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((o,u)=>{let l=this.context.inputTextureLayouts[u].unpackedShape;if(l.length<=t){let d=l.length,c=t-d,a=`bcastIndices_${o}`,r="";for(let s=0;s<d;++s)r+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${c+s}]), ${l[s]}.0) );
          `;let i=`
        void ${a} (int bcastedIndices[${t}], out int realIndices[${d}]) {
          ${r}
        }
        `;n[a]=new Y(i)}}),n}bcastMatmulIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((o,u)=>{let l=this.context.inputTextureLayouts[u].shape;if(!(l.length<2||l.length>t)){let d=l.length,c=t-d,a=`bcastMatmulIndices_${o}`,r="";for(let s=0;s<d-2;++s)r+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${c+s}]), ${l[s]}.0) );
          `;let i=`
        void ${a}(int bcastedIndices[${t}], out int realIndices[${d}]) {
          ${r}
          realIndices[${d-1}] = bcastedIndices[${t-1}];
          realIndices[${d-2}] = bcastedIndices[${t-2}];
        }
        `;n[a]=new Y(i)}}),n}indicesToOffset(){let t={};return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o].shape,l=this.context.inputTextureLayouts[o].strides,d=u.length,c=`indicesToOffset_${n}`;t[c]=new Y(gi.indexToOffsetSingle(c,d,l)),c=`indicesToOffset_${n}_T`,t[c]=new Y(gi.indexToOffsetSingle(c,d,l.slice().reverse()))}),t}static indexToOffsetSingle(t,n,o){let u="";for(let l=n-1;l>=0;--l)u+=`
        offset += indices[${l}] * ${o[l]};
        `;return`
      int ${t}(int indices[${n}]) {
        int offset = 0;
        ${u}
        return offset;
      }
      `}offsetToIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o].shape,l=this.context.inputTextureLayouts[o].strides,d=u.length,c=`offsetToIndices_${n}`;t[c]=new Y(gi.offsetToIndicesSingle(c,d,l)),c=`offsetToIndices_${n}_T`,t[c]=new Y(gi.offsetToIndicesSingle(c,d,l.slice().reverse()))}),t}static offsetToIndicesSingle(t,n,o){let u=[];for(let l=0;l<n-1;++l)u.push(`
      indices[${l}] = offset / ${o[l]};`),u.push(`
        offset -= indices[${l}] * ${o[l]};`);return u.push(`
      indices[${n-1}] = offset;`),`
      void ${t}(int offset, out int indices[${n}]) {
        ${u.join("")}
      }
      `}incrementIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o].shape,l=u.length,d=`incrementIndices_${n}`,c="";for(let r=0;r<l;++r)c+=`
        shape[${r}] = ${u[r]};`;let a=`
        void ${d}(int axis, out int indices[${l}]) {
          int shape[${l}];
          ${c};
          for(int i = ${l} -1 ; i >= 0; --i) {
            if(i > axis) continue;
            indices[i] += 1;
            if(indices[i] < shape[i]) {
              break;
            }
            indices[i] = 0;
          }
        }
        `;t[d]=new Y(a)}),t}}}),I1,vE=C(()=>{"use strict";xr(),I1=class extends Nn{constructor(e){super(e)}getCustomTypes(){return{}}getFunctions(){return{...this.binaryVecFunctions(),...this.copyVec(),...this.setVecItem(),...this.getVecItem()}}binaryVecFunctions(){let e=this.context.outputTextureLayout.shape.length,t={add:"+=",sub:"-=",mul:"*=",div:"/="},n={};for(let o in t){let u=`${o}Vec`,l="";for(let c=0;c<e;++c)l+=`
          dest[${c}] ${t[o]} src[${c}];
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
    `;return{getVecItem:new Y(n)}}}}),al,xE=C(()=>{"use strict";bE(),yE(),_E(),wE(),vE(),al={encoding:x1,fragcolor:$1,vec:I1,shapeUtils:T1,coordinates:v1}}),S1,$E=C(()=>{"use strict";xr(),hE(),xE(),qe(),S1=class{constructor(e,t,n,o){this.libs={},this.glslLibRoutineDependencyGraph={},this.context=new c_(e,t,n,o),Object.keys(al).forEach(l=>{let d=new al[l](this.context);this.libs[l]=d});let u=this.glslLibRoutineDependencyGraph;for(let l in this.libs){let d=this.libs[l].getFunctions();for(let c in d){let a=l+"."+c,r;u[a]?(r=u[a],r.routineBody=d[c].routineBody):(r=new Gu(a,d[c].routineBody),u[a]=r);let i=d[c].dependencies;if(i)for(let s=0;s<i.length;++s)if(u[i[s]])r.addDependency(u[i[s]]);else{let p=new Gu(i[s]);u[i[s]]=p,r.addDependency(p)}}}}preprocess(){let e=this.context.programInfo,t=e.shaderSource;return this.context.programInfo.hasMain||(t=`${t}
      ${RS(this.context.glContext.version,this.context.outputTextureLayout.shape.length)}`),t=pE(t),`${zS(this.context.glContext.version)}
    ${this.getUniforms(e.inputNames,e.variables)}
    ${this.getImports(t)}
    ${t}`}getImports(e){let t=this.selectGlslLibRoutinesToBeIncluded(e);if(t.length===0)return"";let n="";for(let o=0;o<t.length;++o)if(t[o].routineBody)n+=t[o].routineBody+`
`;else throw new Error(`Missing body for the Glsl Library routine: ${t[o].name}`);return n}selectGlslLibRoutinesToBeIncluded(e){let t=[];return Object.keys(this.glslLibRoutineDependencyGraph).forEach(n=>{let o=n.split(".")[1];e.indexOf(o)!==-1&&t.push(this.glslLibRoutineDependencyGraph[n])}),p_.returnOrderedNodes(t)}getUniforms(e,t){let n=[];if(e)for(let o of e)n.push(`uniform sampler2D ${o};`);if(t)for(let o of t)n.push(`uniform ${o.type} ${o.name}${o.arrayLength?`[${o.arrayLength}]`:""};`);return n.join(`
`)}}}),O1,TE=C(()=>{"use strict";tt(),Ct(),$E(),qe(),O1=class{constructor(e,t,n){this.profiler=e,this.glContext=t,this.textureLayoutStrategy=n,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n){this.profiler.event("op",`ProgramManager.run ${e.programInfo.name??"unknown kernel"}`,()=>{let o=this.glContext.gl,u=e.program;o.useProgram(u);try{this.bindOutput(n),this.attributesBound||this.bindAttributes(e.attribLocations),this.bindUniforms(e.uniformLocations,e.programInfo.variables??[],t)}catch(l){throw We.error("ProgramManager",e.programInfo.shaderSource),l}this.profiler.event("backend","GlContext.draw()",()=>{this.glContext.draw()})},this.glContext)}dispose(){this.vertexShader&&this.glContext.deleteShader(this.vertexShader),this.repo.forEach(e=>this.glContext.deleteProgram(e.program))}build(e,t,n){return this.profiler.event("backend","ProgramManager.build",()=>{let o=new S1(this.glContext,e,t,n),u=o.preprocess(),l=this.compile(u);return{programInfo:e,program:l,uniformLocations:this.getUniformLocations(l,o.context.programInfo.inputNames,o.context.programInfo.variables),attribLocations:this.getAttribLocations(l)}})}compile(e){if(!this.vertexShader){We.verbose("ProrgramManager","Compiling and caching Vertex shader for the first time");let o=NS(this.glContext.version);this.vertexShader=this.glContext.compileShader(o,this.glContext.gl.VERTEX_SHADER)}le.debug&&We.verbose("ProrgramManager",`FragShader:
${e}
`);let t=this.glContext.compileShader(e,this.glContext.gl.FRAGMENT_SHADER),n=this.glContext.createProgram(this.vertexShader,t);return this.glContext.deleteShader(t),n}bindOutput(e){let t=e.width,n=e.height;We.verbose("ProrgramManager",`Binding output texture to Framebuffer: w/h=${t}/${n}, shape=${e.shape}, type=${e.tensor.type}`),this.glContext.attachFramebuffer(e.texture,t,n)}bindAttributes(e){let t=e.position,n=e.textureCoord;this.glContext.setVertexAttributes(t,n),this.attributesBound=!0}bindUniforms(e,t,n){let o=this.glContext.gl,u=0;for(let{name:l,type:d,location:c,arrayLength:a}of e){let r=t.find(i=>i.name===l)?.data;if(d!=="sampler2D"&&!r)throw new Error(`variable '${l}' does not have data defined in program info`);switch(d){case"sampler2D":this.bindTexture(n[u],c,u),u++;break;case"float":a?o.uniform1fv(c,r):o.uniform1f(c,r);break;case"int":a?o.uniform1iv(c,r):o.uniform1i(c,r);break;default:throw new Error(`Uniform not implemented: ${d}`)}}}bindTexture(e,t,n){this.glContext.bindTextureToUniform(e.texture,n,t)}getAttribLocations(e){return{position:this.getAttribLocation(e,"position"),textureCoord:this.getAttribLocation(e,"textureCoord")}}getUniformLocations(e,t,n){let o=[];if(t)for(let u of t)o.push({name:u,type:"sampler2D",location:this.getUniformLocation(e,u)});if(n)for(let u of n)o.push({...u,location:this.getUniformLocation(e,u.name)});return o}getUniformLocation(e,t){let n=this.glContext.gl.getUniformLocation(e,t);if(n===null)throw new Error(`Uniform ${t} not found.`);return n}getAttribLocation(e,t){return this.glContext.gl.getAttribLocation(e,t)}}}),E1,IE=C(()=>{"use strict";Ct(),Ao(),E1=class{constructor(e,t,n,o){this.glContext=e,this.layoutStrategy=t,this.profiler=n,this.config=o,this.pendingRead=new Map,o.reuseTextures&&(this.inUseTextures=new Map,this.idleTextures=new Map,this.textureLookup=new Map)}createTextureFromLayout(e,t,n,o){let u=this.toEncoderType(e),l=this.glContext.getEncoder(u,t.channels||1,o);if(t.isPacked&&o===1)throw new Error("not implemented");let d=t.width,c=t.height,a,r;if(this.config.reuseTextures){a=`${d}x${c}_${l.format}_${l.internalFormat}_${l.textureType}`,r=this.inUseTextures.get(a),r||(r=[],this.inUseTextures.set(a,r));let s=this.idleTextures.get(a);if(s&&s.length>0){let p=s.pop();return r.push(p),o===1&&this.glContext.updateTexture(p,d,c,l,this.toTextureData(e,n)),p}}We.verbose("TextureManager",`Creating new texture of size ${t.width}x${t.height}`);let i=this.glContext.allocateTexture(d,c,l,this.toTextureData(e,n));return this.config.reuseTextures&&(r.push(i),this.textureLookup.set(i,a)),i}readTexture(e,t,n){return n||(n=1),this.profiler.event("backend","TextureManager.readTexture",()=>{let o=e.shape.reduce((l,d)=>l*d)*n,u=this.glContext.readTexture(e.texture,e.width,e.height,o,this.toEncoderType(t),n);return this.toTensorData(t,u)})}async readTextureAsync(e,t,n){let o=e.tensor.dataId;if(n||(n=1),this.pendingRead.has(o)){let u=this.pendingRead.get(o);return new Promise(l=>u?.push(l))}return this.profiler.event("backend","TextureManager.readTextureAsync",async()=>{this.pendingRead.set(o,[]);let u=e.shape.reduce((a,r)=>a*r)*n;await this.glContext.createAndWaitForFence();let l=this.glContext.readTexture(e.texture,e.width,e.height,u,this.toEncoderType(t),n),d=this.toTensorData(t,l),c=this.pendingRead.get(o);return this.pendingRead.delete(o),c?.forEach(a=>a(d)),d})}readUint8TextureAsFloat(e){return this.profiler.event("backend","TextureManager.readUint8TextureAsFloat",()=>{let t=e.shape.reduce((o,u)=>o*u),n=this.glContext.readTexture(e.texture,e.width,e.height,t*4,"byte",4);return new Float32Array(n.buffer,n.byteOffset,t)})}releaseTexture(e,t){let n;if(this.config.reuseTextures&&(n=this.textureLookup.get(e.texture),n)){t&&this.textureLookup.delete(n);let o=this.inUseTextures.get(n);if(o){let u=o.indexOf(e.texture);if(u!==-1){o.splice(u,1);let l=this.idleTextures.get(n);l||(l=[],this.idleTextures.set(n,l)),l.push(e.texture)}}}(!n||t)&&(We.verbose("TextureManager",`Deleting texture of size ${e.width}x${e.height}`),this.glContext.deleteTexture(e.texture))}toTensorData(e,t){switch(e){case"int16":return t instanceof Int16Array?t:Int16Array.from(t);case"int32":return t instanceof Int32Array?t:Int32Array.from(t);case"int8":return t instanceof Int8Array?t:Int8Array.from(t);case"uint16":return t instanceof Uint16Array?t:Uint16Array.from(t);case"uint32":return t instanceof Uint32Array?t:Uint32Array.from(t);case"uint8":case"bool":return t instanceof Uint8Array?t:Uint8Array.from(t);case"float32":return t instanceof Float32Array?t:Float32Array.from(t);case"float64":return t instanceof Float64Array?t:Float64Array.from(t);default:throw new Error(`TensorData type ${e} is not supported`)}}toTextureData(e,t){if(t)return t instanceof Float32Array?t:new Float32Array(t)}toEncoderType(e){return"float"}clearActiveTextures(){this.glContext.clearActiveTextures()}}}),A1,SE=C(()=>{"use strict";Ct(),zI(),YS(),cE(),TE(),w1(),IE(),A1=class{constructor(e,t){this.backend=e,this.context=t,this.layoutStrategy=new _1(e.glContext.maxTextureSize),this.programManager=new O1(this.context.profiler,e.glContext,this.layoutStrategy),this.textureManager=new E1(e.glContext,this.layoutStrategy,this.context.profiler,{reuseTextures:e.textureCacheMode==="full"}),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map,this.pack=e.pack,this.pack2unpackMap=new Map,this.unpack2packMap=new Map}createInferenceHandler(){return new u_(this)}onGraphInitialized(e){let t=e.getValues().filter(n=>n.from===-1&&n.tensor).map(n=>n.tensor.dataId);this.initializers=new Set(t)}isInitializer(e){return this.initializers?this.initializers.has(e):!1}addInitializer(e){this.initializers.add(e)}getTextureData(e,t){return t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){We.verbose("WebGLSessionHandler","Storing Texture data in cache"),n?this.packedTextureDataCache.set(e,t):this.unpackedTextureDataCache.set(e,t)}dispose(){this.programManager.dispose(),this.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.unpackedTextureDataCache=new Map}resolve(e,t,n){let o=CI(e,t,b1);return{impl:o.opImpl,context:o.opInit?o.opInit(e,n):e}}}});function OE(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}var sl,EE=C(()=>{"use strict";tt(),Ao(),Ao(),Qt(),sl=class{constructor(e,t){this.frameBufferBound=!1,this.itemsToPoll=[],this.gl=e,this.version=t,this.getExtensions(),this.vertexbuffer=this.createVertexbuffer(),this.framebuffer=this.createFramebuffer(),this.queryVitalParameters()}allocateTexture(e,t,n,o){let u=this.gl,l=u.createTexture();u.bindTexture(u.TEXTURE_2D,l),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE);let d=o?n.encode(o,e*t):null;return u.texImage2D(u.TEXTURE_2D,0,n.internalFormat,e,t,0,n.format,n.textureType,d),this.checkError(),l}updateTexture(e,t,n,o,u){let l=this.gl;l.bindTexture(l.TEXTURE_2D,e);let d=o.encode(u,t*n);l.texSubImage2D(l.TEXTURE_2D,0,0,0,t,n,o.format,o.textureType,d),this.checkError()}attachFramebuffer(e,t,n){let o=this.gl;o.bindTexture(o.TEXTURE_2D,e),o.bindFramebuffer(o.FRAMEBUFFER,this.framebuffer),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0),this.checkError(),o.viewport(0,0,t,n),o.scissor(0,0,t,n)}readTexture(e,t,n,o,u,l){let d=this.gl;l||(l=1),this.frameBufferBound||this.attachFramebuffer(e,t,n);let c=this.getEncoder(u,l),a=c.allocate(t*n);return d.bindTexture(d.TEXTURE_2D,e),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,e,0),d.readPixels(0,0,t,n,d.RGBA,c.textureType,a),this.checkError(),c.decode(a,o)}isFramebufferReady(){return!0}getActiveTexture(){let e=this.gl;return`TEXTURE${e.getParameter(this.gl.ACTIVE_TEXTURE)-e.TEXTURE0}`}getTextureBinding(){return this.gl.getParameter(this.gl.TEXTURE_BINDING_2D)}getFramebufferBinding(){return this.gl.getParameter(this.gl.FRAMEBUFFER_BINDING)}setVertexAttributes(e,t){let n=this.gl;n.vertexAttribPointer(e,3,n.FLOAT,!1,20,0),n.enableVertexAttribArray(e),t!==-1&&(n.vertexAttribPointer(t,2,n.FLOAT,!1,20,12),n.enableVertexAttribArray(t)),this.checkError()}createProgram(e,t){let n=this.gl,o=n.createProgram();return n.attachShader(o,e),n.attachShader(o,t),n.linkProgram(o),o}compileShader(e,t){let n=this.gl,o=n.createShader(t);if(!o)throw new Error(`createShader() returned null with type ${t}`);if(n.shaderSource(o,e),n.compileShader(o),n.getShaderParameter(o,n.COMPILE_STATUS)===!1)throw new Error(`Failed to compile shader: ${n.getShaderInfoLog(o)}
Shader source:
${e}`);return o}deleteShader(e){this.gl.deleteShader(e)}bindTextureToUniform(e,t,n){let o=this.gl;o.activeTexture(o.TEXTURE0+t),this.checkError(),o.bindTexture(o.TEXTURE_2D,e),this.checkError(),o.uniform1i(n,t),this.checkError()}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4),this.checkError()}checkError(){if(le.debug){let e=this.gl,t=e.getError(),n="";switch(t){case e.NO_ERROR:return;case e.INVALID_ENUM:n="INVALID_ENUM";break;case e.INVALID_VALUE:n="INVALID_VALUE";break;case e.INVALID_OPERATION:n="INVALID_OPERATION";break;case e.INVALID_FRAMEBUFFER_OPERATION:n="INVALID_FRAMEBUFFER_OPERATION";break;case e.OUT_OF_MEMORY:n="OUT_OF_MEMORY";break;case e.CONTEXT_LOST_WEBGL:n="CONTEXT_LOST_WEBGL";break;default:n=`Unknown WebGL Error: ${t.toString(16)}`}throw new Error(n)}}deleteTexture(e){this.gl.deleteTexture(e)}deleteProgram(e){this.gl.deleteProgram(e)}getEncoder(e,t,n=0){if(this.version===2)return new o_(this.gl,t);switch(e){case"float":return n===1||this.isRenderFloat32Supported?new Vu(this.gl,t):new Vu(this.gl,t,this.textureHalfFloatExtension.HALF_FLOAT_OES);case"int":throw new Error("not implemented");case"byte":return new a_(this.gl,t);default:throw new Error(`Invalid dataType: ${e}`)}}clearActiveTextures(){let e=this.gl;for(let t=0;t<this.maxTextureImageUnits;++t)e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,null)}dispose(){if(this.disposed)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(this.framebuffer),e.bindBuffer(e.ARRAY_BUFFER,null),e.deleteBuffer(this.vertexbuffer),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null),e.finish(),this.disposed=!0}createDefaultGeometry(){return new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0])}createVertexbuffer(){let e=this.gl,t=e.createBuffer();if(!t)throw new Error("createBuffer() returned null");let n=this.createDefaultGeometry();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),this.checkError(),t}createFramebuffer(){let e=this.gl.createFramebuffer();if(!e)throw new Error("createFramebuffer returned null");return e}queryVitalParameters(){let e=this.gl;if(this.isFloatTextureAttachableToFrameBuffer=this.checkFloatTextureAttachableToFrameBuffer(),this.isRenderFloat32Supported=this.checkRenderFloat32(),this.isFloat32DownloadSupported=this.checkFloat32Download(),this.version===1&&!this.textureHalfFloatExtension&&!this.isRenderFloat32Supported)throw new Error("both float32 and float16 TextureType are not supported");this.isBlendSupported=!this.isRenderFloat32Supported||this.checkFloat32Blend(),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.maxTextureImageUnits=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),this.version}getExtensions(){this.version===2?(this.colorBufferFloatExtension=this.gl.getExtension("EXT_color_buffer_float"),this.disjointTimerQueryWebgl2Extension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")):(this.textureFloatExtension=this.gl.getExtension("OES_texture_float"),this.textureHalfFloatExtension=this.gl.getExtension("OES_texture_half_float"))}checkFloatTextureAttachableToFrameBuffer(){let e=this.gl,t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t);let n=this.version===2?e.RGBA32F:e.RGBA;e.texImage2D(e.TEXTURE_2D,0,n,1,1,0,e.RGBA,e.FLOAT,null);let o=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let u=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(t),e.deleteFramebuffer(o),u}checkRenderFloat32(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension)return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Download(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension||!this.gl.getExtension("WEBGL_color_buffer_float"))return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Blend(){let e=this.gl,t,n,o,u,l;try{t=e.createTexture(),n=e.createFramebuffer(),e.bindTexture(e.TEXTURE_2D,t);let d=this.version===2?e.RGBA32F:e.RGBA;return e.texImage2D(e.TEXTURE_2D,0,d,1,1,0,e.RGBA,e.FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.enable(e.BLEND),o=e.createShader(e.VERTEX_SHADER),!o||(e.shaderSource(o,"void main(){}"),e.compileShader(o),u=e.createShader(e.FRAGMENT_SHADER),!u)||(e.shaderSource(u,"precision highp float;void main(){gl_FragColor=vec4(0.5);}"),e.compileShader(u),l=e.createProgram(),!l)?!1:(e.attachShader(l,o),e.attachShader(l,u),e.linkProgram(l),e.useProgram(l),e.drawArrays(e.POINTS,0,1),e.getError()===e.NO_ERROR)}finally{e.disable(e.BLEND),l&&e.deleteProgram(l),o&&e.deleteShader(o),u&&e.deleteShader(u),n&&(e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(n)),t&&(e.bindTexture(e.TEXTURE_2D,null),e.deleteTexture(t))}}beginTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension,n=e.createQuery();return e.beginQuery(t.TIME_ELAPSED_EXT,n),n}else throw new Error("WebGL1 profiling currently not supported.")}endTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension;e.endQuery(t.TIME_ELAPSED_EXT);return}else throw new Error("WebGL1 profiling currently not supported")}isTimerResultAvailable(e){let t=!1,n=!1;if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let o=this.gl,u=this.disjointTimerQueryWebgl2Extension;t=o.getQueryParameter(e,o.QUERY_RESULT_AVAILABLE),n=o.getParameter(u.GPU_DISJOINT_EXT)}else throw new Error("WebGL1 profiling currently not supported");return t&&!n}getTimerResult(e){let t=0;if(this.version===2){let n=this.gl;t=n.getQueryParameter(e,n.QUERY_RESULT),n.deleteQuery(e)}else throw new Error("WebGL1 profiling currently not supported");return t/1e6}async waitForQueryAndGetTime(e){return await Gp(()=>this.isTimerResultAvailable(e)),this.getTimerResult(e)}async createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n=e,o=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),o===null?t=()=>!0:t=()=>{let u=n.clientWaitSync(o,0,0);return u===n.ALREADY_SIGNALED||u===n.CONDITION_SATISFIED},{query:o,isFencePassed:t}}async pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=OE(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}async addItemToPoll(e,t){this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),!(this.itemsToPoll.length>1)&&await Gp(()=>(this.pollItems(),this.itemsToPoll.length===0))}}});function P1(e){let t;if((!e||e==="webgl2")&&"webgl2"in Kr?t=Kr.webgl2:(!e||e==="webgl")&&"webgl"in Kr&&(t=Kr.webgl),!t)try{let o=PE();t=Xf(o,e)}catch{let o=AE();t=Xf(o,e)}e=e||t.version===1?"webgl":"webgl2";let n=t.gl;return Kr[e]=t,n.isContextLost()?(delete Kr[e],P1(e)):(n.disable(n.DEPTH_TEST),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.disable(n.DITHER),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SAMPLE_COVERAGE),n.enable(n.SCISSOR_TEST),n.enable(n.CULL_FACE),n.cullFace(n.BACK),t)}function Xf(e,t){let n={alpha:!1,depth:!1,antialias:!1,stencil:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!1,failIfMajorPerformanceCaveat:!1},o,u=n;if((!t||t==="webgl2")&&(o=e.getContext("webgl2",u),o))try{return new sl(o,2)}catch(l){We.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl2'. Error: ${l}`)}if((!t||t==="webgl")&&(o=e.getContext("webgl",u)||e.getContext("experimental-webgl",u),o))try{return new sl(o,1)}catch(l){We.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl' or 'experimental-webgl'. Error: ${l}`)}throw new Error("WebGL is not supported")}function AE(){if(typeof document>"u")throw new TypeError("failed to create canvas: document is not supported");let e=document.createElement("canvas");return e.width=1,e.height=1,e}function PE(){if(typeof OffscreenCanvas>"u")throw new TypeError("failed to create offscreen canvas: OffscreenCanvas is not supported");return new OffscreenCanvas(1,1)}var Kr,kE=C(()=>{"use strict";Ct(),EE(),Kr={}}),k1,DE=C(()=>{"use strict";tt(),Ct(),SE(),kE(),k1=class{get contextId(){return le.webgl.contextId}set contextId(e){le.webgl.contextId=e}get matmulMaxBatchSize(){return le.webgl.matmulMaxBatchSize}set matmulMaxBatchSize(e){le.webgl.matmulMaxBatchSize=e}get textureCacheMode(){return le.webgl.textureCacheMode}set textureCacheMode(e){le.webgl.textureCacheMode=e}get pack(){return le.webgl.pack}set pack(e){le.webgl.pack=e}get async(){return le.webgl.async}set async(e){le.webgl.async=e}initialize(){try{return this.glContext=P1(this.contextId),typeof this.matmulMaxBatchSize!="number"&&(this.matmulMaxBatchSize=16),typeof this.textureCacheMode!="string"&&(this.textureCacheMode="full"),typeof this.pack!="boolean"&&(this.pack=!1),typeof this.async!="boolean"&&(this.async=!1),We.setWithEnv(le),le.webgl.context||Object.defineProperty(le.webgl,"context",{value:this.glContext.gl}),We.verbose("WebGLBackend",`Created WebGLContext: ${typeof this.glContext} with matmulMaxBatchSize: ${this.matmulMaxBatchSize}; textureCacheMode: ${this.textureCacheMode}; pack: ${this.pack}; async: ${this.async}.`),!0}catch(e){return We.warning("WebGLBackend",`Unable to initialize WebGLBackend. ${e}`),!1}}createSessionHandler(e){return new A1(this,e)}dispose(){this.glContext.dispose()}}});async function D1(e){if(e){let t=typeof e=="string"?[e]:e;for(let n of t){let o=zl.get(n);if(o)return o;let u=await CE(n);if(u)return u}}else return D1(["webgl"]);throw new Error("no available backend to use")}async function CE(e){let t=C1;if(typeof t[e]<"u"&&NE(t[e])){let n=t[e],o=n.initialize();if(typeof o=="object"&&"then"in o&&(o=await o),o)return zl.set(e,n),n}}function NE(e){let t=e;return"initialize"in t&&typeof t.initialize=="function"&&"createSessionHandler"in t&&typeof t.createSessionHandler=="function"&&"dispose"in t&&typeof t.dispose=="function"}var zl,C1,zE=C(()=>{"use strict";DE(),zl=new Map,C1={webgl:new k1}}),Zf,N1,RE=C(()=>{"use strict";Ct(),Zf=class{constructor(e,t){this.op=e,this.node=t}},N1=class{constructor(e,t,n){this.graph=e,this.profiler=n,this.initialize(t)}initialize(e){this.profiler.event("session","ExecutionPlan.initialize",()=>{let t=this.graph.getNodes();if(t.length!==e.length)throw new Error("The size of nodes and OPs do not match.");this._ops=e.map((n,o)=>new Zf(n,t[o])),this.reset(),this._starter=[],this._ops.forEach((n,o)=>{let u=!0;for(let l of n.node.inputs)if(!this._values[l]&&this.graph.getInputIndices().indexOf(l)===-1){u=!1;break}u&&this._starter.push(o)})})}reset(){this._values=this.graph.getValues().map(e=>e.tensor)}async execute(e,t){return this.profiler.event("session","ExecutionPlan.execute",async()=>{this.reset();let n=e.createInferenceHandler(),o=this.graph.getInputIndices();if(t.length!==o.length)throw new Error(`number of input tensors don't match the number of inputs to the model: actual: ${t.length} expected: ${o.length}`);t.forEach((r,i)=>{let s=o[i];this._values[s]=r});let u=this._starter.slice(0),l=this.graph.getValues(),d=this.graph.getNodes(),c=0;for(;c<u.length;){let r=u[c++],i=this._ops[r],s=i.node.inputs.map(b=>this._values[b]);if(s.indexOf(void 0)!==-1)throw new Error(`unresolved input detected: op: ${i.node}`);let p=s;We.verbose("ExecPlan",`Running op:${i.node.name} (${p.map((b,x)=>`'${i.node.inputs[x]}': ${b.type}[${b.dims.join(",")}]`).join(", ")})`);let h=await this.profiler.event("node",i.node.name,async()=>i.op.impl(n,p,i.op.context));if(h.length!==i.node.outputs.length)throw new Error("the size of output does not match model definition.");h.forEach((b,x)=>{let w=i.node.outputs[x];if(this._values[w])throw new Error(`output [${w}] already has value: op:${i.node.name}`);this._values[w]=b});let m=new Set;h.forEach((b,x)=>{let w=i.node.outputs[x];for(let y of l[w].to){let T=d[y],I=!0;for(let O of T.inputs)if(!this._values[O]){I=!1;break}I&&m.add(y)}}),u.push(...m)}let a=[];for(let r=0;r<this.graph.getOutputIndices().length;r++){let i=this.graph.getOutputIndices()[r],s=this._values[i];if(s===void 0)throw new Error(`required output [${i}] does not have value`);i===0?await s.getData():s.data,a.push(s)}return We.verbose("ExecPlan","disposing of inferenceHandler"),n.dispose(),a})}}}),_e,ul,ME=C(()=>{"use strict";Uo(),_e=ce(Ai()),Dn(),De(),ul=class bi{constructor(t){if(this._attributes=new Map,t!=null){for(let n of t)n instanceof _e.onnx.AttributeProto?this._attributes.set(n.name,[bi.getValue(n),bi.getType(n)]):n instanceof Mu.Attribute&&this._attributes.set(n.name(),[bi.getValue(n),bi.getType(n)]);if(this._attributes.size<t.length)throw new Error("duplicated attribute names")}}set(t,n,o){this._attributes.set(t,[o,n])}delete(t){this._attributes.delete(t)}getFloat(t,n){return this.get(t,"float",n)}getInt(t,n){return this.get(t,"int",n)}getString(t,n){return this.get(t,"string",n)}getTensor(t,n){return this.get(t,"tensor",n)}getFloats(t,n){return this.get(t,"floats",n)}getInts(t,n){return this.get(t,"ints",n)}getStrings(t,n){return this.get(t,"strings",n)}getTensors(t,n){return this.get(t,"tensors",n)}get(t,n,o){let u=this._attributes.get(t);if(u===void 0){if(o!==void 0)return o;throw new Error(`required attribute not found: ${t}`)}if(u[1]!==n)throw new Error(`type mismatch: expected ${n} but got ${u[1]}`);return u[0]}static getType(t){let n=t instanceof _e.onnx.AttributeProto?t.type:t.type();switch(n){case _e.onnx.AttributeProto.AttributeType.FLOAT:return"float";case _e.onnx.AttributeProto.AttributeType.INT:return"int";case _e.onnx.AttributeProto.AttributeType.STRING:return"string";case _e.onnx.AttributeProto.AttributeType.TENSOR:return"tensor";case _e.onnx.AttributeProto.AttributeType.FLOATS:return"floats";case _e.onnx.AttributeProto.AttributeType.INTS:return"ints";case _e.onnx.AttributeProto.AttributeType.STRINGS:return"strings";case _e.onnx.AttributeProto.AttributeType.TENSORS:return"tensors";default:throw new Error(`attribute type is not supported yet: ${_e.onnx.AttributeProto.AttributeType[n]}`)}}static getValue(t){let n=t instanceof _e.onnx.AttributeProto?t.type:t.type();if(n===_e.onnx.AttributeProto.AttributeType.GRAPH||n===_e.onnx.AttributeProto.AttributeType.GRAPHS)throw new Error("graph attribute is not supported yet");let o=this.getValueNoCheck(t);if(n===_e.onnx.AttributeProto.AttributeType.INT&&Ut.isLong(o))return Ut.longToNumber(o);if(n===_e.onnx.AttributeProto.AttributeType.INTS){let u=o,l=new Array(u.length);for(let d=0;d<u.length;d++){let c=u[d];l[d]=Ut.longToNumber(c)}return l}if(n===_e.onnx.AttributeProto.AttributeType.TENSOR)return t instanceof _e.onnx.AttributeProto?pt.fromProto(o):pt.fromOrtTensor(o);if(n===_e.onnx.AttributeProto.AttributeType.TENSORS){if(t instanceof _e.onnx.AttributeProto)return o.map(u=>pt.fromProto(u));if(t instanceof Mu.Attribute)return o.map(u=>pt.fromOrtTensor(u))}return n===_e.onnx.AttributeProto.AttributeType.STRING&&t instanceof _e.onnx.AttributeProto?Fu(o):n===_e.onnx.AttributeProto.AttributeType.STRINGS&&t instanceof _e.onnx.AttributeProto?o.map(Fu):o}static getValueNoCheck(t){return t instanceof _e.onnx.AttributeProto?this.getValueNoCheckFromOnnxFormat(t):this.getValueNoCheckFromOrtFormat(t)}static getValueNoCheckFromOnnxFormat(t){switch(t.type){case _e.onnx.AttributeProto.AttributeType.FLOAT:return t.f;case _e.onnx.AttributeProto.AttributeType.INT:return t.i;case _e.onnx.AttributeProto.AttributeType.STRING:return t.s;case _e.onnx.AttributeProto.AttributeType.TENSOR:return t.t;case _e.onnx.AttributeProto.AttributeType.GRAPH:return t.g;case _e.onnx.AttributeProto.AttributeType.FLOATS:return t.floats;case _e.onnx.AttributeProto.AttributeType.INTS:return t.ints;case _e.onnx.AttributeProto.AttributeType.STRINGS:return t.strings;case _e.onnx.AttributeProto.AttributeType.TENSORS:return t.tensors;case _e.onnx.AttributeProto.AttributeType.GRAPHS:return t.graphs;default:throw new Error(`unsupported attribute type: ${_e.onnx.AttributeProto.AttributeType[t.type]}`)}}static getValueNoCheckFromOrtFormat(t){switch(t.type()){case Pt.AttributeType.FLOAT:return t.f();case Pt.AttributeType.INT:return t.i();case Pt.AttributeType.STRING:return t.s();case Pt.AttributeType.TENSOR:return t.t();case Pt.AttributeType.GRAPH:return t.g();case Pt.AttributeType.FLOATS:return t.floatsArray();case Pt.AttributeType.INTS:{let n=[];for(let o=0;o<t.intsLength();o++)n.push(t.ints(o));return n}case Pt.AttributeType.STRINGS:{let n=[];for(let o=0;o<t.stringsLength();o++)n.push(t.strings(o));return n}case Pt.AttributeType.TENSORS:{let n=[];for(let o=0;o<t.tensorsLength();o++)n.push(t.tensors(o));return n}default:throw new Error(`unsupported attribute type: ${Pt.AttributeType[t.type()]}`)}}}}),_s,ll,Xt,ws,Yf,FE=C(()=>{"use strict";ME(),Uo(),_s=ce(Ai()),Dn(),De(),ll={from:(e,t)=>new Yf(e,t)},Xt=class{constructor(e){this._from=void 0,this._to=[],this.tensor=void 0,this.type=void 0,e&&(this.type=dt.tensorValueTypeFromProto(e.type.tensorType))}get from(){return this._from}get to(){return this._to}},ws=class{constructor(e,t){e instanceof _s.onnx.NodeProto?(this.name=e.name,this.opType=e.opType,this.attributes=new ul(e.attribute)):e instanceof W0.Node&&(this.name=t??e.name(),this.opType=e.opType(),this.attributes=new ul(dt.tensorAttributesFromORTFormat(e))),this.inputs=[],this.outputs=[],this.executeNode=!0}},Yf=class{constructor(e,t){if(!e)throw new TypeError("graph is empty");this.buildGraph(e),this.transformGraph(t),this.checkIsAcyclic()}getInputIndices(){return this._allInputIndices}getInputNames(){return this._allInputNames}getOutputIndices(){return this._allOutputIndices}getOutputNames(){return this._allOutputNames}getValues(){return this._allData}getNodes(){return this._nodes}buildGraph(e){if(e instanceof _s.onnx.GraphProto)this.buildGraphFromOnnxFormat(e);else if(e instanceof q0.Graph)this.buildGraphFromOrtFormat(e);else throw new TypeError("Graph type is not supported.")}buildGraphFromOnnxFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map;if(!e.input)throw new Error("missing information in graph: input");let o=[];for(let u of e.input){if(t.has(u.name))throw new Error(`duplicated input name: ${u.name}`);let l=this._allData.push(new Xt(u))-1;t.set(u.name,l),o.push(u.name)}if(!e.initializer)throw new Error("missing information in graph: initializer");for(let u of e.initializer){let l=t.get(u.name);if(l===void 0){let d=new Xt;d.type={shape:{dims:dt.tensorDimsFromProto(u.dims)},tensorType:dt.tensorDataTypeFromProto(u.dataType)},l=this._allData.push(d)-1,t.set(u.name,l)}this._allData[l]._from=-1,this._allData[l].tensor=pt.fromProto(u)}for(let u=0;u<this._allData.length;u++)this._allData[u].tensor||(this._allInputIndices.push(u),this._allInputNames.push(o[u]));if(!e.output)throw new Error("missing information in graph: output");for(let u of e.output){if(t.has(u.name))throw new Error(`duplicated output name: ${u.name}`);let l=this._allData.push(new Xt(u))-1;t.set(u.name,l),this._allOutputIndices.push(l),this._allOutputNames.push(u.name)}if(!e.node)throw new Error("missing information in graph: node");for(let u of e.node){if(!u.name)for(let d=0;;d++){let c=`unnamed_${u.opType}_${d}`;if(!n.has(c)){u.name=c;break}}if(n.has(u.name))throw new Error(`duplicated node name: ${u.name}`);let l=this._nodes.push(new ws(u))-1;n.set(u.name,l)}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.node[u];if(!d.output)throw new Error(`missing output for node: ${d.name}`);for(let c of d.output){let a=t.get(c);if(typeof a>"u"&&(a=this._allData.push(new Xt)-1,t.set(c,a)),l.outputs.push(a),this._allData[a]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${a}`);if(this._allData[a]._from=u,d.opType==="Constant"){if(!d.attribute||d.attribute.length!==1||!d.attribute[0].t)throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(!d.output||d.output.length!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");l.outputs.pop(),l.executeNode=!1,this._allData[a]._from=-1,this._allData[a].tensor=pt.fromProto(d.attribute[0].t)}}}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.node[u];if(!d.input)throw new Error(`missing input for node: ${d.name}`);for(let c of d.input){let a=t.get(c);if(typeof a>"u"){if(c===""&&(d.input.length===3||d.input.length===4)&&d.opType==="Resize")continue;throw new Error(`unrecognized input '${c}' for node: ${d.name}`)}l.inputs.push(a),this._allData[a]._to.push(u)}}return!0}buildGraphFromOrtFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map,o=[];for(let u=0;u<e.inputsLength();u++){let l=e.inputs(u);if(t.has(l))throw new Error(`duplicated input name: ${l}`);for(let d=0;d<e.nodeArgsLength();d++)if(e.nodeArgs(d)?.name()===l){let c=new Xt;if(e.nodeArgs(d)?.type()?.valueType()!==K0.TypeInfoValue.tensor_type)throw new Error("Unexpected value type for the nodeArg.");let a=e.nodeArgs(d).type().value(new H0.TensorTypeAndShape),r=dt.tensorDataTypeFromProto(a.elemType()),i=a.shape(),s=[];for(let h=0;h<i.dimLength();h++)s.push(Ut.longToNumber(i.dim(h).value().dimValue()));c.type={shape:{dims:s},tensorType:r};let p=this._allData.push(c)-1;t.set(l,p),o.push(l)}}for(let u=0;u<e.initializersLength();u++){let l=e.initializers(u),d=t.get(l.name());if(d===void 0){let c=new Xt,a=dt.tensorDimsFromORTFormat(l),r=dt.tensorDataTypeFromProto(l.dataType());c.type={shape:{dims:a},tensorType:r},d=this._allData.push(c)-1,t.set(l.name(),d)}this._allData[d]._from=-1,this._allData[d].tensor=pt.fromOrtTensor(l)}for(let u=0;u<this._allData.length;u++)this._allData[u].tensor||(this._allInputIndices.push(u),this._allInputNames.push(o[u]));for(let u=0;u<e.outputsLength();u++){let l=e.outputs(u);if(t.has(l))throw new Error(`duplicated output name: ${l}`);let d=this._allData.push(new Xt)-1;t.set(l,d),this._allOutputIndices.push(d),this._allOutputNames.push(l)}if(!e.nodes)throw new Error("missing information in graph: node");for(let u=0;u<e.nodesLength();u++){let l=e.nodes(u),d=l.name();if(!d)for(let a=0;d=`unnamed_${l.opType()}_${a}`,!!n.has(d);a++);if(n.has(d))throw new Error(`duplicated node name: ${d}`);let c=this._nodes.push(new ws(l,d))-1;n.set(d,c)}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.nodes(u);if(d==null)throw new Error(`No node exists at index ${u}`);if(d?.outputsLength()===0)throw new Error(`missing output for node: ${d.name}`);for(let c=0;c<d?.outputsLength();c++){let a=d?.outputs(c),r=t.get(a);if(typeof r>"u"&&(r=this._allData.push(new Xt)-1,t.set(a,r)),l.outputs.push(r),this._allData[r]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${r}`);if(this._allData[r]._from=u,d.opType()==="Constant"){if(d.attributesLength()!==1||!d.attributes(0).t())throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(d.outputsLength()!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");l.outputs.pop(),l.executeNode=!1,this._allData[r]._from=-1,this._allData[r].tensor=pt.fromOrtTensor(d.attributes(0).t())}}}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.nodes(u);if(d.inputsLength()===0)throw new Error(`missing input for node: ${d.name}`);for(let c=0;c<d.inputsLength();c++){let a=d.inputs(c),r=t.get(a);if(typeof r>"u")throw new Error(`unrecognized input '${a}' for node: ${d.name()}`);l.inputs.push(r),this._allData[r]._to.push(u)}}}checkIsAcyclic(){let e=new Set;this._allInputIndices.forEach(o=>{this._allData[o]._to.forEach(u=>{e.add(u)})});let t=Array.from(e),n=new Array(this._nodes.length).fill("white");for(;t.length>0;){let o=t.pop();n[o]==="gray"?n[o]="black":(t.push(o),n[o]="gray",this._nodes[o].outputs.forEach(u=>{let l=this._allData[u];if(typeof l.tensor<"u")throw new Error("node outputs should not be initialized");if(l._from!==o)throw new Error("from property of the Value object doesn't match index of Node being processed");l._to.forEach(d=>{if(n[d]==="gray")throw new Error("model graph is cyclic");n[d]==="white"&&t.push(d)})}))}}transformGraph(e){this.removeAllIdentityNodes(),this.removeAllDropoutNodes(),this.fuseConvActivationNodes(),e&&e.transformGraph(this),this.finalizeGraph()}finalizeGraph(){let e=0,t=new Array(this._nodes.length,0),n=0;for(let o=0;o<this._nodes.length;o++)t[o]=n,this._nodes[o].executeNode?(n!==o&&(this._nodes[n]=this._nodes[o]),n++):this._nodes[o].outputs.forEach(u=>{this._allData[u]._from=-2});this._nodes.splice(n,this._nodes.length-n);for(let o=0;o<this._allData.length;o++){let u=this._allData[o];u._from!==void 0&&u._from!==-1&&u._from!==-2&&(u._from=t[u._from]);for(let l=0;l<u._to.length;l++)if(u._to[l]>=0)u._to[l]=t[u._to[l]];else throw new Error("Trying to update a removed node")}e=0;for(let o=0;o<this._allData.length;o++){if(this._allData[o].from===-2&&this._allOutputIndices.indexOf(o+e)===-1){e++,this._allData.splice(o,1),o--;continue}if(e>0){let u=-1;this._allData[o].from!==void 0&&this._allData[o].from!==-1?(u=this._nodes[this._allData[o].from].outputs.indexOf(o+e),u!==-1&&(this._nodes[this._allData[o].from].outputs[u]=o)):(u=this._allInputIndices.indexOf(o+e),u!==-1&&(this._allInputIndices[u]=o)),this._allData[o].to.forEach(l=>{u=this._nodes[l].inputs.indexOf(o+e),u!==-1&&(this._nodes[l].inputs[u]=o)}),this._allData[o].to.length===0&&(u=this._allOutputIndices.indexOf(o+e),u!==-1&&(this._allOutputIndices[u]=o))}}}deleteNode(e){let t=this._nodes[e];if(t.outputs.length>1){for(let d=1;d<t.outputs.length;d++)if(this._allData[t.outputs[d]].to.length>0)throw new Error("Node deletion with more than one output connected to other nodes is not supported. ")}t.executeNode=!1;let n=t.inputs[0],o=t.outputs[0],u=this._allData[o].to;for(let d=0;d<t.inputs.length;d++){let c=this._allData[t.inputs[d]].to.indexOf(e);if(c===-1)throw new Error("The Value object doesn't have the current Node in it's 'to' property ");this._allData[t.inputs[d]].to.splice(c,1)}this._allData[o]._to=[];let l=this._allOutputIndices.indexOf(o);if(l!==-1&&(this._allOutputIndices[l]=n),u&&u.length>0)for(let d of u){let c=this._nodes[d].inputs.indexOf(o);if(c===-1)throw new Error("The Node object doesn't have the output Value in it's 'inputs' property ");this._nodes[d].inputs[c]=n,this._allData[n].to.push(d)}}removeAllDropoutNodes(){let e=0;for(let t of this._nodes){if(t.opType==="Dropout"){if(t.inputs.length!==1)throw new Error("Dropout nodes should only contain one input. ");if(t.outputs.length!==1&&t.outputs.length!==2)throw new Error("Dropout nodes should contain either 1 or 2 output(s)");if(t.outputs.length===2&&this._allData[t.outputs[1]]._to.length!==0)throw new Error("Dropout nodes's second output should not be referenced by other nodes");this.deleteNode(e)}e++}}removeAllIdentityNodes(){let e=0;for(let t of this._nodes)t.opType==="Identity"&&this.deleteNode(e),e++}isActivation(e){switch(e.opType){case"Relu":case"Sigmoid":case"Clip":return!0;default:return!1}}fuseConvActivationNodes(){for(let e of this._nodes)if(e.opType==="Conv"){let t=this._allData[e.outputs[0]]._to;if(t.length===1&&this.isActivation(this._nodes[t[0]])){let n=this._nodes[t[0]];if(n.opType==="Clip")if(n.inputs.length===1)try{e.attributes.set("activation_params","floats",[n.attributes.getFloat("min"),n.attributes.getFloat("max")])}catch{e.attributes.set("activation_params","floats",[Ii,Si])}else if(n.inputs.length>=3&&this._allData[n.inputs[1]].tensor!==void 0&&this._allData[n.inputs[2]].tensor!==void 0)e.attributes.set("activation_params","floats",[this._allData[n.inputs[1]].tensor.floatData[0],this._allData[n.inputs[2]].tensor.floatData[0]]);else continue;e.attributes.set("activation","string",n.opType),this.deleteNode(t[0])}}}}}),Jf,Qf,z1,BE=C(()=>{"use strict";Jf=ce(ke()),FE(),Uo(),Qf=ce(Ai()),De(),z1=class{constructor(){}load(e,t,n){let o;if(!n)try{this.loadFromOnnxFormat(e,t);return}catch(u){if(n!==void 0)throw u;o=u}try{this.loadFromOrtFormat(e,t)}catch(u){throw n!==void 0?u:new Error(`Failed to load model as ONNX format: ${o}
as ORT format: ${u}`)}}loadFromOnnxFormat(e,t){let n=Qf.onnx.ModelProto.decode(e);if(Ut.longToNumber(n.irVersion)<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=n.opsetImport.map(o=>({domain:o.domain,version:Ut.longToNumber(o.version)})),this._graph=ll.from(n.graph,t)}loadFromOrtFormat(e,t){let n=new Jf.ByteBuffer(e),o=G0.InferenceSession.getRootAsInferenceSession(n).model();if(Ut.longToNumber(o.irVersion())<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=[];for(let u=0;u<o.opsetImportLength();u++){let l=o.opsetImport(u);this._opsets.push({domain:l?.domain(),version:Ut.longToNumber(l.version())})}this._graph=ll.from(o.graph(),t)}get graph(){return this._graph}get opsets(){return this._opsets}}}),R1,LE=C(()=>{"use strict";zE(),RE(),Ct(),BE(),R1=class{constructor(e={}){this._initialized=!1,this.backendHint=e.backendHint,this.profiler=a0.create(e.profiler),this.context={profiler:this.profiler,graphInputTypes:[],graphInputDims:[]}}get inputNames(){return this._model.graph.getInputNames()}get outputNames(){return this._model.graph.getOutputNames()}startProfiling(){this.profiler.start()}endProfiling(){this.profiler.stop()}async loadModel(e,t,n){await this.profiler.event("session","Session.loadModel",async()=>{let o=await D1(this.backendHint);if(this.sessionHandler=o.createSessionHandler(this.context),this._model=new z1,typeof e=="string"){let u=e.endsWith(".ort");{let l=await(await fetch(e)).arrayBuffer();this.initialize(new Uint8Array(l),u)}}else if(ArrayBuffer.isView(e))this.initialize(e);else{let u=new Uint8Array(e,t||0,n||e.byteLength);this.initialize(u)}})}initialize(e,t){if(this._initialized)throw new Error("already initialized");this.profiler.event("session","Session.initialize",()=>{let n=this.sessionHandler.transformGraph?this.sessionHandler:void 0;this._model.load(e,n,t),this.sessionHandler.onGraphInitialized&&this.sessionHandler.onGraphInitialized(this._model.graph),this.initializeOps(this._model.graph),this._executionPlan=new N1(this._model.graph,this._ops,this.profiler)}),this._initialized=!0}async run(e){if(!this._initialized)throw new Error("session not initialized yet");return this.profiler.event("session","Session.run",async()=>{let t=this.normalizeAndValidateInputs(e),n=await this._executionPlan.execute(this.sessionHandler,t);return this.createOutput(n)})}normalizeAndValidateInputs(e){let t=this._model.graph.getInputNames();if(Array.isArray(e)){if(e.length!==t.length)throw new Error(`incorrect input array length: expected ${t.length} but got ${e.length}`)}else{if(e.size!==t.length)throw new Error(`incorrect input map size: expected ${t.length} but got ${e.size}`);let n=new Array(e.size),o=0;for(let u=0;u<t.length;++u){let l=e.get(t[u]);if(!l)throw new Error(`missing input tensor for: '${name}'`);n[o++]=l}e=n}if(!this.context.graphInputTypes||this.context.graphInputTypes.length===0||!this.context.graphInputDims||this.context.graphInputDims.length===0){let n=this._model.graph.getInputIndices(),o=this._model.graph.getValues(),u=new Array(n.length);for(let l=0;l<n.length;++l){let d=o[n[l]];u[l]=d.type.shape.dims,this.context.graphInputTypes.push(d.type.tensorType),this.context.graphInputDims.push(e[l].dims)}this.validateInputTensorDims(u,e,!0)}else this.validateInputTensorDims(this.context.graphInputDims,e,!1);return this.validateInputTensorTypes(this.context.graphInputTypes,e),e}validateInputTensorTypes(e,t){for(let n=0;n<t.length;n++){let o=e[n],u=t[n].type;if(o!==u)throw new Error(`input tensor[${n}] check failed: expected type '${o}' but got ${u}`)}}validateInputTensorDims(e,t,n){for(let o=0;o<t.length;o++){let u=e[o],l=t[o].dims;if(!this.compareTensorDims(u,l,n))throw new Error(`input tensor[${o}] check failed: expected shape '[${u.join(",")}]' but got [${l.join(",")}]`)}}compareTensorDims(e,t,n){if(e.length!==t.length)return!1;for(let o=0;o<e.length;++o)if(e[o]!==t[o]&&(!n||e[o]!==0))return!1;return!0}createOutput(e){let t=this._model.graph.getOutputNames();if(e.length!==t.length)throw new Error("expected number of outputs do not match number of generated outputs");let n=new Map;for(let o=0;o<t.length;++o)n.set(t[o],e[o]);return n}initializeOps(e){let t=e.getNodes();this._ops=new Array(t.length);for(let n=0;n<t.length;n++)this._ops[n]=this.sessionHandler.resolve(t[n],this._model.opsets,e)}}}),M1,jE=C(()=>{"use strict";tt(),Dn(),M1=class{constructor(e){this.session=e,this.inputNames=this.session.inputNames,this.outputNames=this.session.outputNames}get inputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}get outputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}async dispose(){}async run(e,t,n){let o=new Map;for(let d in e)if(Object.hasOwnProperty.call(e,d)){let c=e[d];o.set(d,new pt(c.dims,c.type,void 0,void 0,c.data))}let u=await this.session.run(o),l={};return u.forEach((d,c)=>{l[c]=new ot(d.type,d.data,d.dims)}),l}startProfiling(){this.session.startProfiling()}endProfiling(){this.session.endProfiling()}}}),F1={};un(F1,{onnxjsBackend:()=>B1});var em,B1,UE=C(()=>{"use strict";LE(),jE(),em=class{async init(){}async createInferenceSessionHandler(e,t){let n=new R1(t);return typeof e=="string"?await n.loadModel(e):await n.loadModel(e),new M1(n)}},B1=new em}),Rl=C(()=>{"use strict"}),L1={};un(L1,{default:()=>j1});var vs,xs,j1,VE=C(()=>{"use strict";Xx(),dn(),Ml(),vs="ort-wasm-proxy-worker",xs=globalThis.self?.name===vs,xs&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case"init-wasm":Fl(n.wasm).then(()=>{td(n).then(()=>{postMessage({type:t})},o=>{postMessage({type:t,err:o})})},o=>{postMessage({type:t,err:o})});break;case"init-ep":{let{epName:o,env:u}=n;rd(u,o).then(()=>{postMessage({type:t})},l=>{postMessage({type:t,err:l})});break}case"copy-from":{let{buffer:o}=n,u=Mo(o);postMessage({type:t,out:u});break}case"create":{let{model:o,options:u}=n;nd(o,u).then(l=>{postMessage({type:t,out:l})},l=>{postMessage({type:t,err:l})});break}case"release":id(n),postMessage({type:t});break;case"run":{let{sessionId:o,inputIndices:u,inputs:l,outputIndices:d,options:c}=n;od(o,u,l,d,new Array(d.length).fill(null),c).then(a=>{a.some(r=>r[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:a},sd([...l,...a]))},a=>{postMessage({type:t,err:a})});break}case"end-profiling":ad(n),postMessage({type:t});break;default:}}catch(o){postMessage({type:t,err:o})}}),j1=xs?null:e=>new Worker(e??lt,{type:"module",name:vs})}),U1={};un(U1,{default:()=>V1});async function tm(e={}){var t=e,n=!!globalThis.window,o=!!globalThis.WorkerGlobalScope,u=o&&self.name?.startsWith("em-pthread");t.mountExternalData=(f,g)=>{f.startsWith("./")&&(f=f.substring(2)),(t.ad||(t.ad=new Map)).set(f,g)},t.unmountExternalData=()=>{delete t.ad,delete t.Yd,delete t.Xd,delete t.be},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let l=f=>async(...g)=>{try{if(t.$c)throw Error("Session already started");let v=t.$c={Nd:g[0],errors:[]},_=await f(...g);if(t.$c!==v)throw Error("Session mismatch");t.hd?.flush();let E=v.errors;if(0<E.length){let A=await Promise.all(E);if(A=A.filter(z=>z),0<A.length)throw Error(A.join(`
`))}return _}finally{t.$c=null}};t.jsepInit=(f,g)=>{if(f==="webgpu"){[t.hd,t.Dd,t.Hd,t.jd,t.Gd,t.bc,t.Id,t.Kd,t.Ed,t.Fd,t.Jd]=g;let v=t.hd;t.jsepRegisterBuffer=(_,E,A,z)=>v.registerBuffer(_,E,A,z),t.jsepGetBuffer=_=>v.getBuffer(_),t.jsepCreateDownloader=(_,E,A)=>v.createDownloader(_,E,A),t.jsepOnCreateSession=_=>{v.onCreateSession(_)},t.jsepOnReleaseSession=_=>{v.onReleaseSession(_)},t.jsepOnRunStart=_=>v.onRunStart(_),t.Ld=(_,E)=>{v.upload(_,E)}}else if(f==="webnn"){let v=g[0];[t.Vd,t.vd,t.webnnEnsureTensor,t.wd,t.webnnDownloadTensor,t.Ud,t.webnnEnableTraceEvent]=g.slice(1),t.webnnReleaseTensorId=t.vd,t.webnnUploadTensor=t.wd,t.webnnRegisterMLContext=t.Ud,t.webnnOnRunStart=_=>v.onRunStart(_),t.webnnOnRunEnd=v.onRunEnd.bind(v),t.webnnOnReleaseSession=_=>{v.onReleaseSession(_)},t.webnnCreateMLTensorDownloader=(_,E)=>v.createMLTensorDownloader(_,E),t.webnnRegisterMLTensor=(_,E,A,z)=>v.registerMLTensor(_,E,A,z),t.webnnCreateMLContext=_=>v.createMLContext(_),t.webnnRegisterGraphInput=v.registerGraphInput.bind(v),t.webnnIsGraphInput=v.isGraphInput.bind(v),t.webnnRegisterGraphOutput=v.registerGraphOutput.bind(v),t.webnnIsGraphOutput=v.isGraphOutput.bind(v),t.webnnCreateTemporaryTensor=v.createTemporaryTensor.bind(v),t.webnnIsGraphInputOutputTypeSupported=v.isGraphInputOutputTypeSupported.bind(v)}};let d=()=>{let f=g=>(...v)=>{let _=Ft;return v=g(...v),Ft!=_?new Promise((E,A)=>{Aa={resolve:E,reject:A}}):v};(()=>{for(let g of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])t[g]=f(t[g])})(),l!==void 0&&(t._OrtRun=l(t._OrtRun),t._OrtRunWithBinding=l(t._OrtRunWithBinding)),d=void 0};t.asyncInit=()=>{d?.()};var c,a,r=(f,g)=>{throw g},i=import.meta.url,s="";if(n||o){try{s=new URL(".",i).href}catch{}o&&(a=f=>{var g=new XMLHttpRequest;return g.open("GET",f,!1),g.responseType="arraybuffer",g.send(null),new Uint8Array(g.response)}),c=async f=>{if(k(f))return new Promise((v,_)=>{var E=new XMLHttpRequest;E.open("GET",f,!0),E.responseType="arraybuffer",E.onload=()=>{E.status==200||E.status==0&&E.response?v(E.response):_(E.status)},E.onerror=_,E.send(null)});var g=await fetch(f,{credentials:"same-origin"});if(g.ok)return g.arrayBuffer();throw Error(g.status+" : "+g.url)}}var p,h,m,b,x,w,y=console.log.bind(console),T=console.error.bind(console),I=y,O=T,P=!1,k=f=>f.startsWith("file://");function S(){ir.buffer!=J.buffer&&K()}if(u){let f=function(g){try{var v=g.data,_=v.Vc;if(_==="load"){let E=[];self.onmessage=A=>E.push(A),w=()=>{postMessage({Vc:"loaded"});for(let A of E)f(A);self.onmessage=f};for(let A of v.Ad)t[A]&&!t[A].proxy||(t[A]=(...z)=>{postMessage({Vc:"callHandler",yd:A,args:z})},A=="print"&&(I=t[A]),A=="printErr"&&(O=t[A]));ir=v.Rd,K(),h=v.Sd,ye(),ro()}else if(_==="run"){(function(E){var A=(S(),N)[E+52>>>2>>>0];E=(S(),N)[E+56>>>2>>>0],Gc(A,A-E),pe(A)})(v.Uc),Na(v.Uc,0,0,1,0,0),Gd(),Sa(v.Uc),q||(Bc(),q=!0);try{rT(v.Pd,v.ed)}catch(E){if(E!="unwind")throw E}}else v.target!=="setimmediate"&&(_==="checkMailbox"?q&&Xi():_&&(O(`worker: received unknown command ${_}`),O(v)))}catch(E){throw Lc(),E}};var B=f,q=!1;self.onunhandledrejection=g=>{throw g.reason||g},self.onmessage=f}var J,U,D,oe,$,N,j,X,W,te,L,Q=!1;function K(){var f=ir.buffer;t.HEAP8=J=new Int8Array(f),D=new Int16Array(f),t.HEAPU8=U=new Uint8Array(f),oe=new Uint16Array(f),t.HEAP32=$=new Int32Array(f),t.HEAPU32=N=new Uint32Array(f),j=new Float32Array(f),X=new Float64Array(f),W=new BigInt64Array(f),te=new BigUint64Array(f)}function G(){Q=!0,u?w():Kt.ub()}function be(f){throw O(f="Aborted("+f+")"),P=!0,f=new WebAssembly.RuntimeError(f+". Build with -sASSERTIONS for more info."),x?.(f),f}function we(){return{a:{ma:O3,hb:S3,g:nT,J:iT,f:oT,o:aT,i:sT,$:uT,b:lT,S:dT,Ha:Yd,n:cT,aa:tc,Ya:rc,Da:nc,Fa:ic,Za:oc,Wa:ac,Pa:sc,Va:uc,ka:lc,Ea:dc,Ba:cc,Xa:pc,Ca:hc,cb:pT,fa:fT,wa:mT,ua:bT,ea:_T,N:wT,H:vT,va:xT,_:AT,xa:PT,Sa:kT,za:CT,Ia:NT,sa:zT,ga:RT,Ra:Sa,$a:MT,Q:jT,r:WT,c:Ta,ib:HT,y:KT,M:XT,D:ZT,l:YT,s:vc,jb:JT,I:QT,R:e3,j:t3,u:r3,q:n3,k:i3,Ma:o3,Na:a3,Oa:s3,Ka:Ic,La:Sc,ta:Oc,eb:l3,bb:p3,v:h3,ba:f3,ha:m3,ab:d3,V:g3,_a:b3,Aa:y3,F:u3,U:_3,la:eo,ya:v3,gb:w3,fb:x3,Ta:kc,Ua:Dc,Ga:_a,T:Cc,Ja:Nc,ja:zc,Qa:Rc,ia:Mc,lb:dI,na:oI,mb:lI,oa:iI,G:H3,e:k3,t:A3,w:E3,B:j3,nb:tI,Z:eI,x:N3,pa:rI,X:aI,ca:Q3,ob:J3,pb:Y3,O:U3,qb:X3,qa:Z3,rb:K3,L:G3,Y:nI,d:P3,A:C3,m:D3,kb:cI,p:R3,z:M3,C:z3,E:F3,K:V3,ra:W3,P:sI,da:q3,W:uI,sb:L3,tb:B3,h:T3,a:ir,db:ya}}}async function ye(){function f(_,E){var A=Kt=_.exports;_={};for(let[z,F]of Object.entries(A))typeof F=="function"?(A=FT(F),_[z]=A):_[z]=F;return Kt=_,Kt=(function(){var z=Kt,F=Z=>de=>Z(de)>>>0,H=Z=>()=>Z()>>>0;return(z=Object.assign({},z)).vb=F(z.vb),z.Zb=H(z.Zb),z.$b=F(z.$b),z.nc=F(z.nc),z.oc=H(z.oc),z.sc=F(z.sc),z})(),Vd.push(Kt.ac),Fc=(_=Kt).vb,Bc=_.wb,t._OrtInit=_.xb,t._OrtGetLastError=_.yb,t._OrtCreateSessionOptions=_.zb,t._OrtAppendExecutionProvider=_.Ab,t._OrtAddFreeDimensionOverride=_.Bb,t._OrtAddSessionConfigEntry=_.Cb,t._OrtReleaseSessionOptions=_.Db,t._OrtCreateSession=_.Eb,t._OrtReleaseSession=_.Fb,t._OrtGetInputOutputCount=_.Gb,t._OrtGetInputOutputMetadata=_.Hb,t._OrtFree=_.Ib,t._OrtCreateTensor=_.Jb,t._OrtGetTensorData=_.Kb,t._OrtReleaseTensor=_.Lb,t._OrtCreateRunOptions=_.Mb,t._OrtAddRunConfigEntry=_.Nb,t._OrtReleaseRunOptions=_.Ob,t._OrtCreateBinding=_.Pb,t._OrtBindInput=_.Qb,t._OrtBindOutput=_.Rb,t._OrtClearBoundOutputs=_.Sb,t._OrtReleaseBinding=_.Tb,t._OrtRunWithBinding=_.Ub,t._OrtRun=_.Vb,t._OrtEndProfiling=_.Wb,t._JsepOutput=_.Xb,t._JsepGetNodeName=_.Yb,to=_.Zb,Bt=t._free=_._b,Hn=t._malloc=_.$b,Na=_.cc,Lc=_.dc,jc=_.ec,Uc=_.fc,za=_.gc,Vc=_.hc,qc=_.ic,me=_.jc,Kn=_.kc,Gc=_.lc,pe=_.mc,Ra=_.nc,fe=_.oc,Wc=_.pc,Ma=_.qc,Hc=_.rc,Kc=_.sc,Xc=_.tc,Fa=_.uc,Zc=_.vc,Yc=_.wc,Jc=_.xc,Qc=_.yc,ep=_.zc,tp=_.Ac,rp=_.Bc,np=_.Cc,ip=_.Dc,op=_.Ec,ap=_.Fc,sp=_.Gc,up=_.Hc,lp=_.Ic,dp=_.Jc,cp=_.Kc,pp=_.Lc,hp=_.Mc,fp=_.Nc,mp=_.Oc,gp=_.Pc,bp=_.Qc,yp=_.Sc,_p=_.Tc,wp=_.cd,vp=_.dd,xp=_.id,$p=_.nd,Tp=_.od,Ip=_.pd,Sp=_.qd,Op=_.rd,Ep=_.sd,Ap=_.td,Pp=_.ud,kp=_.zd,Dp=_.Zd,Cp=_._d,Np=_.$d,zp=_.ae,h=E,Kt}var g,v=we();return t.instantiateWasm?new Promise(_=>{t.instantiateWasm(v,(E,A)=>{_(f(E,A))})}):u?f(new WebAssembly.Instance(h,we()),h):(L??=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",s):s+"ort-wasm-simd-threaded.jsep.wasm":new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href,g=await(async function(_){var E=L;if(!p&&!k(E))try{var A=fetch(E,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(A,_)}catch(z){O(`wasm streaming compile failed: ${z}`),O("falling back to ArrayBuffer instantiation")}return(async function(z,F){try{var H=await(async function(Z){if(!p)try{var de=await c(Z);return new Uint8Array(de)}catch{}if(Z==L&&p)Z=new Uint8Array(p);else{if(!a)throw"both async and sync fetching of the wasm failed";Z=a(Z)}return Z})(z);return await WebAssembly.instantiate(H,F)}catch(Z){O(`failed to asynchronously prepare wasm: ${Z}`),be(Z)}})(E,_)})(v),f(g.instance,g.module))}class Ve{name="ExitStatus";constructor(g){this.message=`Program terminated with exit(${g})`,this.status=g}}var Pe=f=>{f.terminate(),f.onmessage=()=>{}},Le=[],at=0,Sr=null,qi=f=>{nr.length==0&&(Hd(),Wd(nr[0]));var g=nr.pop();if(!g)return 6;Gn.push(g),Or[f.Uc]=g,g.Uc=f.Uc;var v={Vc:"run",Pd:f.Od,ed:f.ed,Uc:f.Uc};return g.postMessage(v,f.md),0},rr=0,Me=(f,g,...v)=>{var _,E=16*v.length,A=fe(),z=Ra(E),F=z>>>3;for(_ of v)typeof _=="bigint"?((S(),W)[F++>>>0]=1n,(S(),W)[F++>>>0]=_):((S(),W)[F++>>>0]=0n,(S(),X)[F++>>>0]=_);return f=jc(f,0,E,z,g),pe(A),f};function ya(f){if(u)return Me(0,1,f);if(m=f,!(0<rr)){for(var g of Gn)Pe(g);for(g of nr)Pe(g);nr=[],Gn=[],Or={},P=!0}r(0,new Ve(f))}function Ud(f){if(u)return Me(1,0,f);_a(f)}var _a=f=>{if(m=f,u)throw Ud(f),"unwind";ya(f)},nr=[],Gn=[],Vd=[],Or={},qd=f=>{var g=f.Uc;delete Or[g],nr.push(f),Gn.splice(Gn.indexOf(f),1),f.Uc=0,Uc(g)};function Gd(){Vd.forEach(f=>f())}var Wd=f=>new Promise(g=>{f.onmessage=E=>{var A=E.data;if(E=A.Vc,A.bd&&A.bd!=to()){var z=Or[A.bd];z?z.postMessage(A,A.md):O(`Internal error! Worker sent a message "${E}" to target pthread ${A.bd}, but that thread no longer exists!`)}else E==="checkMailbox"?Xi():E==="spawnThread"?qi(A):E==="cleanupThread"?Ki(()=>{qd(Or[A.Qd])}):E==="loaded"?(f.loaded=!0,g(f)):A.target==="setimmediate"?f.postMessage(A):E==="uncaughtException"?f.onerror(A.error):E==="callHandler"?t[A.yd](...A.args):E&&O(`worker sent an unknown command ${E}`)},f.onerror=E=>{throw O(`worker sent an error! ${E.filename}:${E.lineno}: ${E.message}`),E};var v,_=[];for(v of[])t.propertyIsEnumerable(v)&&_.push(v);f.postMessage({Vc:"load",Ad:_,Rd:ir,Sd:h})});function Hd(){var f=new Worker((()=>{let g=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new g("ort.all.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});nr.push(f)}var ir,rT=(f,g)=>{rr=0,f=Fa(f,g),0<rr?m=f:za(f)},Gi=[],Wi=0;function nT(f){var g=new wa(f>>>=0);return(S(),J)[g.Wc+12>>>0]==0&&(Kd(g,!0),Wi--),Xd(g,!1),Gi.push(g),Kc(f)}var yn=0,iT=()=>{me(0,0);var f=Gi.pop();Wc(f.gd),yn=0};function Kd(f,g){g=g?1:0,(S(),J)[f.Wc+12>>>0]=g}function Xd(f,g){g=g?1:0,(S(),J)[f.Wc+13>>>0]=g}class wa{constructor(g){this.gd=g,this.Wc=g-24}}var va=f=>{var g=yn;if(!g)return Kn(0),0;var v=new wa(g);(S(),N)[v.Wc+16>>>2>>>0]=g;var _=(S(),N)[v.Wc+4>>>2>>>0];if(!_)return Kn(0),g;for(var E of f){if(E===0||E===_)break;if(Hc(E,_,v.Wc+16))return Kn(E),g}return Kn(_),g};function oT(){return va([])}function aT(f){return va([f>>>0])}function sT(f,g,v,_){return va([f>>>0,g>>>0,v>>>0,_>>>0])}var uT=()=>{var f=Gi.pop();f||be("no exception to throw");var g=f.gd;throw(S(),J)[f.Wc+13>>>0]==0&&(Gi.push(f),Xd(f,!0),Kd(f,!1),Wi++),Ma(g),yn=g};function lT(f,g,v){var _=new wa(f>>>=0);throw g>>>=0,v>>>=0,(S(),N)[_.Wc+16>>>2>>>0]=0,(S(),N)[_.Wc+4>>>2>>>0]=g,(S(),N)[_.Wc+8>>>2>>>0]=v,Ma(f),Wi++,yn=f}var dT=()=>Wi;function Zd(f,g,v,_){return u?Me(2,1,f,g,v,_):Yd(f,g,v,_)}function Yd(f,g,v,_){if(f>>>=0,g>>>=0,v>>>=0,_>>>=0,!globalThis.SharedArrayBuffer)return 6;var E=[];return u&&E.length===0?Zd(f,g,v,_):(f={Od:v,Uc:f,ed:_,md:E},u?(f.Vc="spawnThread",postMessage(f,E),0):qi(f))}function cT(f){throw yn||=f>>>0,yn}var Jd=globalThis.TextDecoder&&new TextDecoder,Qd=(f,g,v,_)=>{if(v=g+v,_)return v;for(;f[g]&&!(g>=v);)++g;return g},ec=(f,g=0,v,_)=>{if(16<(v=Qd(f,g>>>=0,v,_))-g&&f.buffer&&Jd)return Jd.decode(f.buffer instanceof ArrayBuffer?f.subarray(g,v):f.slice(g,v));for(_="";g<v;){var E=f[g++];if(128&E){var A=63&f[g++];if((224&E)==192)_+=String.fromCharCode((31&E)<<6|A);else{var z=63&f[g++];65536>(E=(240&E)==224?(15&E)<<12|A<<6|z:(7&E)<<18|A<<12|z<<6|63&f[g++])?_+=String.fromCharCode(E):(E-=65536,_+=String.fromCharCode(55296|E>>10,56320|1023&E))}}else _+=String.fromCharCode(E)}return _},He=(f,g,v)=>(f>>>=0)?ec((S(),U),f,g,v):"";function tc(f,g,v){return u?Me(3,1,f,g,v):0}function rc(f,g){if(u)return Me(4,1,f,g)}function nc(f,g){if(u)return Me(5,1,f,g)}function ic(f,g,v){if(u)return Me(6,1,f,g,v)}function oc(f,g,v){return u?Me(7,1,f,g,v):0}function ac(f,g){if(u)return Me(8,1,f,g)}function sc(f,g,v){if(u)return Me(9,1,f,g,v)}function uc(f,g,v,_){if(u)return Me(10,1,f,g,v,_)}function lc(f,g,v,_){if(u)return Me(11,1,f,g,v,_)}function dc(f,g,v,_){if(u)return Me(12,1,f,g,v,_)}function cc(f){if(u)return Me(13,1,f)}function pc(f,g){if(u)return Me(14,1,f,g)}function hc(f,g,v){if(u)return Me(15,1,f,g,v)}var pT=()=>be(""),Mt=f=>{f>>>=0;for(var g="";;){var v=(S(),U)[f++>>>0];if(!v)return g;g+=String.fromCharCode(v)}},xa={},$a={},hT={},_n=class extends Error{constructor(f){super(f),this.name="BindingError"}};function Ht(f,g,v={}){return(function(_,E,A={}){var z=E.name;if(!_)throw new _n(`type "${z}" must have a positive integer typeid pointer`);if($a.hasOwnProperty(_)){if(A.Bd)return;throw new _n(`Cannot register type '${z}' twice`)}$a[_]=E,delete hT[_],xa.hasOwnProperty(_)&&(E=xa[_],delete xa[_],E.forEach(F=>F()))})(f,g,v)}var fc=(f,g,v)=>{switch(g){case 1:return v?_=>(S(),J)[_>>>0]:_=>(S(),U)[_>>>0];case 2:return v?_=>(S(),D)[_>>>1>>>0]:_=>(S(),oe)[_>>>1>>>0];case 4:return v?_=>(S(),$)[_>>>2>>>0]:_=>(S(),N)[_>>>2>>>0];case 8:return v?_=>(S(),W)[_>>>3>>>0]:_=>(S(),te)[_>>>3>>>0];default:throw new TypeError(`invalid integer width (${g}): ${f}`)}};function fT(f,g,v,_,E){f>>>=0,v>>>=0,g=Mt(g>>>0);let A=z=>z;if(_=_===0n){let z=8*v;A=F=>BigInt.asUintN(z,F),E=A(E)}Ht(f,{name:g,Rc:A,Yc:(z,F)=>(typeof F=="number"&&(F=BigInt(F)),F),Xc:fc(g,v,!_),Zc:null})}function mT(f,g,v,_){Ht(f>>>=0,{name:g=Mt(g>>>0),Rc:function(E){return!!E},Yc:function(E,A){return A?v:_},Xc:function(E){return this.Rc((S(),U)[E>>>0])},Zc:null})}var mc=[],Er=[0,1,,1,null,1,!0,1,!1,1];function Ta(f){9<(f>>>=0)&&--Er[f+1]===0&&(Er[f]=void 0,mc.push(f))}var gt=f=>{if(!f)throw new _n(`Cannot use deleted val. handle = ${f}`);return Er[f]},Tt=f=>{switch(f){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let g=mc.pop()||Er.length;return Er[g]=f,Er[g+1]=1,g}};function Ia(f){return this.Rc((S(),N)[f>>>2>>>0])}var gT={name:"emscripten::val",Rc:f=>{var g=gt(f);return Ta(f),g},Yc:(f,g)=>Tt(g),Xc:Ia,Zc:null};function bT(f){return Ht(f>>>0,gT)}var yT=(f,g)=>{switch(g){case 4:return function(v){return this.Rc((S(),j)[v>>>2>>>0])};case 8:return function(v){return this.Rc((S(),X)[v>>>3>>>0])};default:throw new TypeError(`invalid float width (${g}): ${f}`)}};function _T(f,g,v){v>>>=0,Ht(f>>>=0,{name:g=Mt(g>>>0),Rc:_=>_,Yc:(_,E)=>E,Xc:yT(g,v),Zc:null})}function wT(f,g,v,_,E){f>>>=0,v>>>=0,g=Mt(g>>>0);let A=F=>F;if(_===0){var z=32-8*v;A=F=>F<<z>>>z,E=A(E)}Ht(f,{name:g,Rc:A,Yc:(F,H)=>H,Xc:fc(g,v,_!==0),Zc:null})}function vT(f,g,v){function _(A){var z=(S(),N)[A>>>2>>>0];return A=(S(),N)[A+4>>>2>>>0],new E((S(),J).buffer,A,z)}var E=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][g];Ht(f>>>=0,{name:v=Mt(v>>>0),Rc:_,Xc:_},{Bd:!0})}var or=(f,g,v)=>{var _=(S(),U);if(g>>>=0,0<v){var E=g;v=g+v-1;for(var A=0;A<f.length;++A){var z=f.codePointAt(A);if(127>=z){if(g>=v)break;_[g++>>>0]=z}else if(2047>=z){if(g+1>=v)break;_[g++>>>0]=192|z>>6,_[g++>>>0]=128|63&z}else if(65535>=z){if(g+2>=v)break;_[g++>>>0]=224|z>>12,_[g++>>>0]=128|z>>6&63,_[g++>>>0]=128|63&z}else{if(g+3>=v)break;_[g++>>>0]=240|z>>18,_[g++>>>0]=128|z>>12&63,_[g++>>>0]=128|z>>6&63,_[g++>>>0]=128|63&z,A++}}_[g>>>0]=0,f=g-E}else f=0;return f},Hi=f=>{for(var g=0,v=0;v<f.length;++v){var _=f.charCodeAt(v);127>=_?g++:2047>=_?g+=2:55296<=_&&57343>=_?(g+=4,++v):g+=3}return g};function xT(f,g){Ht(f>>>=0,{name:g=Mt(g>>>0),Rc(v){var _=(S(),N)[v>>>2>>>0];return _=He(v+4,_,!0),Bt(v),_},Yc(v,_){_ instanceof ArrayBuffer&&(_=new Uint8Array(_));var E=typeof _=="string";if(!(E||ArrayBuffer.isView(_)&&_.BYTES_PER_ELEMENT==1))throw new _n("Cannot pass non-string to std::string");var A=E?Hi(_):_.length,z=Hn(4+A+1),F=z+4;return(S(),N)[z>>>2>>>0]=A,E?or(_,F,A+1):(S(),U).set(_,F>>>0),v!==null&&v.push(Bt,z),z},Xc:Ia,Zc(v){Bt(v)}})}var gc=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,$T=(f,g,v)=>{if(f>>>=1,16<(g=Qd((S(),oe),f,g/2,v))-f&&gc)return gc.decode((S(),oe).slice(f,g));for(v="";f<g;++f){var _=(S(),oe)[f>>>0];v+=String.fromCharCode(_)}return v},TT=(f,g,v)=>{if(v??=2147483647,2>v)return 0;var _=g;v=(v-=2)<2*f.length?v/2:f.length;for(var E=0;E<v;++E){var A=f.charCodeAt(E);(S(),D)[g>>>1>>>0]=A,g+=2}return(S(),D)[g>>>1>>>0]=0,g-_},IT=f=>2*f.length,ST=(f,g,v)=>{var _="";f>>>=2;for(var E=0;!(E>=g/4);E++){var A=(S(),N)[f+E>>>0];if(!A&&!v)break;_+=String.fromCodePoint(A)}return _},OT=(f,g,v)=>{if(g>>>=0,v??=2147483647,4>v)return 0;var _=g;v=_+v-4;for(var E=0;E<f.length;++E){var A=f.codePointAt(E);if(65535<A&&E++,(S(),$)[g>>>2>>>0]=A,(g+=4)+4>v)break}return(S(),$)[g>>>2>>>0]=0,g-_},ET=f=>{for(var g=0,v=0;v<f.length;++v)65535<f.codePointAt(v)&&v++,g+=4;return g};function AT(f,g,v){if(f>>>=0,g>>>=0,v=Mt(v>>>=0),g===2)var _=$T,E=TT,A=IT;else _=ST,E=OT,A=ET;Ht(f,{name:v,Rc:z=>{var F=(S(),N)[z>>>2>>>0];return F=_(z+4,F*g,!0),Bt(z),F},Yc:(z,F)=>{if(typeof F!="string")throw new _n(`Cannot pass non-string to C++ string type ${v}`);var H=A(F),Z=Hn(4+H+g);return(S(),N)[Z>>>2>>>0]=H/g,E(F,Z+4,H+g),z!==null&&z.push(Bt,Z),Z},Xc:Ia,Zc(z){Bt(z)}})}function PT(f,g){Ht(f>>>=0,{Cd:!0,name:g=Mt(g>>>0),Rc:()=>{},Yc:()=>{}})}function kT(f){Na(f>>>0,!o,1,!n,131072,!1),Gd()}var Ki=f=>{if(!P)try{if(f(),!(0<rr))try{u?to()&&za(m):_a(m)}catch(g){g instanceof Ve||g=="unwind"||r(0,g)}}catch(g){g instanceof Ve||g=="unwind"||r(0,g)}},DT=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Sa(f){f>>>=0,DT||(Atomics.waitAsync((S(),$),f>>>2,f).value.then(Xi),f+=128,Atomics.store((S(),$),f>>>2,1))}var Xi=()=>Ki(()=>{var f=to();f&&(Sa(f),qc())});function CT(f,g){(f>>>=0)==g>>>0?setTimeout(Xi):u?postMessage({bd:f,Vc:"checkMailbox"}):(f=Or[f])&&f.postMessage({Vc:"checkMailbox"})}var Oa=[];function NT(f,g,v,_,E){for(g>>>=0,E>>>=0,Oa.length=0,v=E>>>3,_=E+_>>>3;v<_;){var A;A=(S(),W)[v++>>>0]?(S(),W)[v++>>>0]:(S(),X)[v++>>>0],Oa.push(A)}return(g?Ba[g]:I3[f])(...Oa)}var zT=()=>{rr=0};function RT(f){f>>>=0,u?postMessage({Vc:"cleanupThread",Qd:f}):qd(Or[f])}function MT(f){}var Zi=f=>{try{f()}catch(g){be(g)}};function FT(f){var g=(...v)=>{Yi.push(f);try{return f(...v)}finally{P||(Yi.pop(),Ft&&ar===1&&Yi.length===0&&(ar=0,rr+=1,Zi(Cp),typeof Fibers<"u"&&Fibers.de()))}};return _c.set(f,g),g}var ar=0,Ft=null,bc=0,Yi=[],Ea=new Map,yc=new Map,_c=new Map,BT=0,Aa=null,LT=[],wc=f=>(function(g){if(!P){if(ar===0){var v=!1,_=!1;g((E=0)=>{if(!P&&(bc=E,v=!0,_)){ar=2,Zi(()=>Np(Ft)),typeof MainLoop<"u"&&MainLoop.xd&&MainLoop.resume(),E=!1;try{var A=(function(){var H=(S(),$)[Ft+8>>>2>>>0];return H=yc.get(H),H=_c.get(H),--rr,H()})()}catch(H){A=H,E=!0}var z=!1;if(!Ft){var F=Aa;F&&(Aa=null,(E?F.reject:F.resolve)(A),z=!0)}if(E&&!z)throw A}}),_=!0,v||(ar=1,Ft=(function(){var E=Hn(65548),A=E+12;if((S(),N)[E>>>2>>>0]=A,(S(),N)[E+4>>>2>>>0]=A+65536,A=Yi[0],!Ea.has(A)){var z=BT++;Ea.set(A,z),yc.set(z,A)}return A=Ea.get(A),(S(),$)[E+8>>>2>>>0]=A,E})(),typeof MainLoop<"u"&&MainLoop.xd&&MainLoop.pause(),Zi(()=>Dp(Ft)))}else ar===2?(ar=0,Zi(zp),Bt(Ft),Ft=null,LT.forEach(Ki)):be(`invalid state: ${ar}`);return bc}})(g=>{f().then(g)});function jT(f){return f>>>=0,wc(async()=>{var g=await gt(f);return Tt(g)})}var Pa=[],UT=f=>{var g=Pa.length;return Pa.push(f),g},VT=(f,g)=>{for(var v=Array(f),_=0;_<f;++_){var E=_,A=(S(),N)[g+4*_>>>2>>>0],z=$a[A];if(z===void 0)throw f=`parameter ${_}`,A=Fc(A),g=Mt(A),Bt(A),new _n(`${f} has unknown type ${g}`);v[E]=z}return v},qT=(f,g,v)=>{var _=[];return f=f(_,v),_.length&&((S(),N)[g>>>2>>>0]=Tt(_)),f},GT={},Ji=f=>{var g=GT[f];return g===void 0?Mt(f):g};function WT(f,g,v){var[_,...E]=VT(f,g>>>0);g=_.Yc.bind(_);var A=E.map(H=>H.Xc.bind(H));f--;var z={toValue:gt};switch(f=A.map((H,Z)=>{var de=`argFromPtr${Z}`;return z[de]=H,`${de}(args${Z?"+"+8*Z:""})`}),v){case 0:var F="toValue(handle)";break;case 2:F="new (toValue(handle))";break;case 3:F="";break;case 1:z.getStringOrSymbol=Ji,F="toValue(handle)[getStringOrSymbol(methodName)]"}return F+=`(${f})`,_.Cd||(z.toReturnWire=g,z.emval_returnValue=qT,F=`return emval_returnValue(toReturnWire, destructorsRef, ${F})`),F=`return function (handle, methodName, destructorsRef, args) {
  ${F}
  }`,v=new Function(Object.keys(z),F)(...Object.values(z)),F=`methodCaller<(${E.map(H=>H.name)}) => ${_.name}>`,UT(Object.defineProperty(v,"name",{value:F}))}function HT(f,g){return g>>>=0,(f=gt(f>>>0))==gt(g)}function KT(f){return(f>>>=0)?(f=Ji(f),Tt(globalThis[f])):Tt(globalThis)}function XT(f){return f=Ji(f>>>0),Tt(t[f])}function ZT(f,g){return g>>>=0,f=gt(f>>>0),g=gt(g),Tt(f[g])}function YT(f){9<(f>>>=0)&&(Er[f+1]+=1)}function vc(f,g,v,_,E){return Pa[f>>>0](g>>>0,v>>>0,_>>>0,E>>>0)}function JT(f,g,v,_,E){return vc(f>>>0,g>>>0,v>>>0,_>>>0,E>>>0)}function QT(){return Tt([])}function e3(f){f=gt(f>>>0);for(var g=Array(f.length),v=0;v<f.length;v++)g[v]=f[v];return Tt(g)}function t3(f){return Tt(Ji(f>>>0))}function r3(){return Tt({})}function n3(f){for(var g=gt(f>>>=0);g.length;){var v=g.pop();g.pop()(v)}Ta(f)}function i3(f,g,v){g>>>=0,v>>>=0,f=gt(f>>>0),g=gt(g),v=gt(v),f[g]=v}function o3(f,g){f=-9007199254740992>f||9007199254740992<f?NaN:Number(f),g>>>=0,f=new Date(1e3*f),(S(),$)[g>>>2>>>0]=f.getUTCSeconds(),(S(),$)[g+4>>>2>>>0]=f.getUTCMinutes(),(S(),$)[g+8>>>2>>>0]=f.getUTCHours(),(S(),$)[g+12>>>2>>>0]=f.getUTCDate(),(S(),$)[g+16>>>2>>>0]=f.getUTCMonth(),(S(),$)[g+20>>>2>>>0]=f.getUTCFullYear()-1900,(S(),$)[g+24>>>2>>>0]=f.getUTCDay(),f=(f.getTime()-Date.UTC(f.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(S(),$)[g+28>>>2>>>0]=f}var xc=f=>f%4==0&&(f%100!=0||f%400==0),$c=[0,31,60,91,121,152,182,213,244,274,305,335],Tc=[0,31,59,90,120,151,181,212,243,273,304,334];function a3(f,g){f=-9007199254740992>f||9007199254740992<f?NaN:Number(f),g>>>=0,f=new Date(1e3*f),(S(),$)[g>>>2>>>0]=f.getSeconds(),(S(),$)[g+4>>>2>>>0]=f.getMinutes(),(S(),$)[g+8>>>2>>>0]=f.getHours(),(S(),$)[g+12>>>2>>>0]=f.getDate(),(S(),$)[g+16>>>2>>>0]=f.getMonth(),(S(),$)[g+20>>>2>>>0]=f.getFullYear()-1900,(S(),$)[g+24>>>2>>>0]=f.getDay();var v=(xc(f.getFullYear())?$c:Tc)[f.getMonth()]+f.getDate()-1|0;(S(),$)[g+28>>>2>>>0]=v,(S(),$)[g+36>>>2>>>0]=-60*f.getTimezoneOffset(),v=new Date(f.getFullYear(),6,1).getTimezoneOffset();var _=new Date(f.getFullYear(),0,1).getTimezoneOffset();f=0|(v!=_&&f.getTimezoneOffset()==Math.min(_,v)),(S(),$)[g+32>>>2>>>0]=f}function s3(f){f>>>=0;var g=new Date((S(),$)[f+20>>>2>>>0]+1900,(S(),$)[f+16>>>2>>>0],(S(),$)[f+12>>>2>>>0],(S(),$)[f+8>>>2>>>0],(S(),$)[f+4>>>2>>>0],(S(),$)[f>>>2>>>0],0),v=(S(),$)[f+32>>>2>>>0],_=g.getTimezoneOffset(),E=new Date(g.getFullYear(),6,1).getTimezoneOffset(),A=new Date(g.getFullYear(),0,1).getTimezoneOffset(),z=Math.min(A,E);return 0>v?(S(),$)[f+32>>>2>>>0]=+(E!=A&&z==_):0<v!=(z==_)&&(E=Math.max(A,E),g.setTime(g.getTime()+6e4*((0<v?z:E)-_))),(S(),$)[f+24>>>2>>>0]=g.getDay(),v=(xc(g.getFullYear())?$c:Tc)[g.getMonth()]+g.getDate()-1|0,(S(),$)[f+28>>>2>>>0]=v,(S(),$)[f>>>2>>>0]=g.getSeconds(),(S(),$)[f+4>>>2>>>0]=g.getMinutes(),(S(),$)[f+8>>>2>>>0]=g.getHours(),(S(),$)[f+12>>>2>>>0]=g.getDate(),(S(),$)[f+16>>>2>>>0]=g.getMonth(),(S(),$)[f+20>>>2>>>0]=g.getYear(),f=g.getTime(),BigInt(isNaN(f)?-1:f/1e3)}function Ic(f,g,v,_,E,A,z){return u?Me(16,1,f,g,v,_,E,A,z):-52}function Sc(f,g,v,_,E,A){if(u)return Me(17,1,f,g,v,_,E,A)}var Wn={},u3=()=>performance.timeOrigin+performance.now();function Oc(f,g){if(u)return Me(18,1,f,g);if(Wn[f]&&(clearTimeout(Wn[f].id),delete Wn[f]),!g)return 0;var v=setTimeout(()=>{delete Wn[f],Ki(()=>Vc(f,performance.timeOrigin+performance.now()))},g);return Wn[f]={id:v,ce:g},0}function l3(f,g,v,_){f>>>=0,g>>>=0,v>>>=0,_>>>=0;var E=new Date().getFullYear(),A=new Date(E,0,1).getTimezoneOffset();E=new Date(E,6,1).getTimezoneOffset();var z=Math.max(A,E);(S(),N)[f>>>2>>>0]=60*z,(S(),$)[g>>>2>>>0]=+(A!=E),f=(g=F=>{var H=Math.abs(F);return`UTC${0<=F?"-":"+"}${String(Math.floor(H/60)).padStart(2,"0")}${String(H%60).padStart(2,"0")}`})(A),g=g(E),E<A?(or(f,v,17),or(g,_,17)):(or(f,_,17),or(g,v,17))}var d3=()=>Date.now(),c3=1;function p3(f,g,v){if(v>>>=0,!(0<=f&&3>=f))return 28;if(f===0)f=Date.now();else{if(!c3)return 52;f=performance.timeOrigin+performance.now()}return f=Math.round(1e6*f),(S(),W)[v>>>3>>>0]=BigInt(f),0}var ka=[],Ec=(f,g)=>{ka.length=0;for(var v;v=(S(),U)[f++>>>0];){var _=v!=105;g+=(_&=v!=112)&&g%8?4:0,ka.push(v==112?(S(),N)[g>>>2>>>0]:v==106?(S(),W)[g>>>3>>>0]:v==105?(S(),$)[g>>>2>>>0]:(S(),X)[g>>>3>>>0]),g+=_?8:4}return ka};function h3(f,g,v){return f>>>=0,g=Ec(g>>>0,v>>>0),Ba[f](...g)}function f3(f,g,v){return f>>>=0,g=Ec(g>>>0,v>>>0),Ba[f](...g)}var m3=()=>{};function g3(f,g){return O(He(f>>>0,g>>>0))}var b3=()=>{throw rr+=1,"unwind"};function y3(){return 4294901760}var _3=()=>navigator.hardwareConcurrency,Ar={},Qi=f=>{var g;return(g=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(f))?+g[1]:(g=/:(\d+):\d+(?:\)|$)/.exec(f))?2147483648|+g[1]:0},Ac=f=>{for(var g of f)(f=Qi(g))&&(Ar[f]=g)};function w3(){var f=Error().stack.toString().split(`
`);return f[0]=="Error"&&f.shift(),Ac(f),Ar.kd=Qi(f[3]),Ar.Md=f,Ar.kd}function eo(f){if(!(f=Ar[f>>>0]))return 0;var g;if(g=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(f))f=g[1];else if(g=/^\s+at (.*) \(.*\)$/.exec(f))f=g[1];else{if(!(g=/^(.+?)@/.exec(f)))return 0;f=g[1]}Bt(eo.ld??0),g=Hi(f)+1;var v=Hn(g);return v&&or(f,v,g),eo.ld=v,eo.ld}function v3(f){f>>>=0;var g=(S(),U).length;if(f<=g||4294901760<f)return!1;for(var v=1;4>=v;v*=2){var _=g*(1+.2/v);_=Math.min(_,f+100663296);e:{_=(Math.min(4294901760,65536*Math.ceil(Math.max(f,_)/65536))-ir.buffer.byteLength+65535)/65536|0;try{ir.grow(_),K();var E=1;break e}catch{}E=void 0}if(E)return!0}return!1}function x3(f,g,v){if(f>>>=0,g>>>=0,Ar.kd==f)var _=Ar.Md;else(_=Error().stack.toString().split(`
`))[0]=="Error"&&_.shift(),Ac(_);for(var E=3;_[E]&&Qi(_[E])!=f;)++E;for(f=0;f<v&&_[f+E];++f)(S(),$)[g+4*f>>>2>>>0]=Qi(_[f+E]);return f}var Da,Ca={},Pc=()=>{if(!Da){var f,g={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(f in Ca)Ca[f]===void 0?delete g[f]:g[f]=Ca[f];var v=[];for(f in g)v.push(`${f}=${g[f]}`);Da=v}return Da};function kc(f,g){if(u)return Me(19,1,f,g);f>>>=0,g>>>=0;var v,_=0,E=0;for(v of Pc()){var A=g+_;(S(),N)[f+E>>>2>>>0]=A,_+=or(v,A,1/0)+1,E+=4}return 0}function Dc(f,g){if(u)return Me(20,1,f,g);f>>>=0,g>>>=0;var v=Pc();for(var _ of((S(),N)[f>>>2>>>0]=v.length,f=0,v))f+=Hi(_)+1;return(S(),N)[g>>>2>>>0]=f,0}function Cc(f){return u?Me(21,1,f):52}function Nc(f,g,v,_,E){return u?Me(22,1,f,g,v,_,E):52}function zc(f,g,v,_){return u?Me(23,1,f,g,v,_):52}function Rc(f,g,v,_){return u?Me(24,1,f,g,v,_):70}var $3=[null,[],[]];function Mc(f,g,v,_){if(u)return Me(25,1,f,g,v,_);g>>>=0,v>>>=0,_>>>=0;for(var E=0,A=0;A<v;A++){var z=(S(),N)[g>>>2>>>0],F=(S(),N)[g+4>>>2>>>0];g+=8;for(var H=0;H<F;H++){var Z=f,de=(S(),U)[z+H>>>0],xe=$3[Z];de===0||de===10?((Z===1?I:O)(ec(xe)),xe.length=0):xe.push(de)}E+=F}return(S(),N)[_>>>2>>>0]=E,0}function T3(f){return f>>>0}u||(function(){for(var f=t.numThreads-1;f--;)Hd();Le.push(async()=>{var g=(async function(){if(!u)return Promise.all(nr.map(Wd))})();at++,await g,--at==0&&Sr&&(g=Sr,Sr=null,g())})})(),u||(ir=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),K()),t.wasmBinary&&(p=t.wasmBinary),t.stackSave=()=>fe(),t.stackRestore=f=>pe(f),t.stackAlloc=f=>Ra(f),t.setValue=function(f,g,v="i8"){switch(v.endsWith("*")&&(v="*"),v){case"i1":case"i8":(S(),J)[f>>>0]=g;break;case"i16":(S(),D)[f>>>1>>>0]=g;break;case"i32":(S(),$)[f>>>2>>>0]=g;break;case"i64":(S(),W)[f>>>3>>>0]=BigInt(g);break;case"float":(S(),j)[f>>>2>>>0]=g;break;case"double":(S(),X)[f>>>3>>>0]=g;break;case"*":(S(),N)[f>>>2>>>0]=g;break;default:be(`invalid type for setValue: ${v}`)}},t.getValue=function(f,g="i8"){switch(g.endsWith("*")&&(g="*"),g){case"i1":case"i8":return(S(),J)[f>>>0];case"i16":return(S(),D)[f>>>1>>>0];case"i32":return(S(),$)[f>>>2>>>0];case"i64":return(S(),W)[f>>>3>>>0];case"float":return(S(),j)[f>>>2>>>0];case"double":return(S(),X)[f>>>3>>>0];case"*":return(S(),N)[f>>>2>>>0];default:be(`invalid type for getValue: ${g}`)}},t.UTF8ToString=He,t.stringToUTF8=or,t.lengthBytesUTF8=Hi;var Fc,Bc,to,Bt,Hn,Na,Lc,jc,Uc,za,Vc,qc,me,Kn,Gc,pe,Ra,fe,Wc,Ma,Hc,Kc,Xc,Fa,Zc,Yc,Jc,Qc,ep,tp,rp,np,ip,op,ap,sp,up,lp,dp,cp,pp,hp,fp,mp,gp,bp,yp,_p,wp,vp,xp,$p,Tp,Ip,Sp,Op,Ep,Ap,Pp,kp,Dp,Cp,Np,zp,Kt,I3=[ya,Ud,Zd,tc,rc,nc,ic,oc,ac,sc,uc,lc,dc,cc,pc,hc,Ic,Sc,Oc,kc,Dc,Cc,Nc,zc,Rc,Mc],Ba={1086876:(f,g,v,_,E)=>{if(t===void 0||!t.ad)return 1;if((f=He(Number(f>>>0))).startsWith("./")&&(f=f.substring(2)),!(f=t.ad.get(f)))return 2;if(g=Number(g>>>0),v=Number(v>>>0),_=Number(_>>>0),g+v>f.byteLength)return 3;try{let A=f.subarray(g,g+v);switch(E){case 0:(S(),U).set(A,_>>>0);break;case 1:t.Td?t.Td(_,A):t.Ld(_,A);break;default:return 4}return 0}catch{return 4}},1087700:(f,g,v)=>{t.wd(f,(S(),U).subarray(g>>>0,g+v>>>0))},1087764:()=>t.Vd(),1087806:f=>{t.vd(f)},1087843:()=>{t.Ed()},1087874:()=>{t.Fd()},1087903:()=>{t.Jd()},1087928:f=>t.Dd(f),1087961:f=>t.Hd(f),1087993:(f,g,v)=>{t.jd(Number(f),Number(g),Number(v),!0)},1088056:(f,g,v)=>{t.jd(Number(f),Number(g),Number(v))},1088113:()=>typeof wasmOffsetConverter<"u",1088170:f=>{t.bc("Abs",f,void 0)},1088221:f=>{t.bc("Neg",f,void 0)},1088272:f=>{t.bc("Floor",f,void 0)},1088325:f=>{t.bc("Ceil",f,void 0)},1088377:f=>{t.bc("Reciprocal",f,void 0)},1088435:f=>{t.bc("Sqrt",f,void 0)},1088487:f=>{t.bc("Exp",f,void 0)},1088538:f=>{t.bc("Erf",f,void 0)},1088589:f=>{t.bc("Sigmoid",f,void 0)},1088644:(f,g,v)=>{t.bc("HardSigmoid",f,{alpha:g,beta:v})},1088723:f=>{t.bc("HardSwish",f,void 0)},1088780:f=>{t.bc("Log",f,void 0)},1088831:f=>{t.bc("Sin",f,void 0)},1088882:f=>{t.bc("Cos",f,void 0)},1088933:f=>{t.bc("Tan",f,void 0)},1088984:f=>{t.bc("Asin",f,void 0)},1089036:f=>{t.bc("Acos",f,void 0)},1089088:f=>{t.bc("Atan",f,void 0)},1089140:f=>{t.bc("Sinh",f,void 0)},1089192:f=>{t.bc("Cosh",f,void 0)},1089244:f=>{t.bc("Asinh",f,void 0)},1089297:f=>{t.bc("Acosh",f,void 0)},1089350:f=>{t.bc("Atanh",f,void 0)},1089403:f=>{t.bc("Tanh",f,void 0)},1089455:f=>{t.bc("Not",f,void 0)},1089506:(f,g,v)=>{t.bc("Clip",f,{min:g,max:v})},1089575:f=>{t.bc("Clip",f,void 0)},1089627:(f,g)=>{t.bc("Elu",f,{alpha:g})},1089685:f=>{t.bc("Gelu",f,void 0)},1089737:f=>{t.bc("Relu",f,void 0)},1089789:(f,g)=>{t.bc("LeakyRelu",f,{alpha:g})},1089853:(f,g)=>{t.bc("ThresholdedRelu",f,{alpha:g})},1089923:(f,g)=>{t.bc("Cast",f,{to:g})},1089981:f=>{t.bc("Add",f,void 0)},1090032:f=>{t.bc("Sub",f,void 0)},1090083:f=>{t.bc("Mul",f,void 0)},1090134:f=>{t.bc("Div",f,void 0)},1090185:f=>{t.bc("Pow",f,void 0)},1090236:f=>{t.bc("Equal",f,void 0)},1090289:f=>{t.bc("Greater",f,void 0)},1090344:f=>{t.bc("GreaterOrEqual",f,void 0)},1090406:f=>{t.bc("Less",f,void 0)},1090458:f=>{t.bc("LessOrEqual",f,void 0)},1090517:(f,g,v,_,E)=>{t.bc("ReduceMean",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1090692:(f,g,v,_,E)=>{t.bc("ReduceMax",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1090866:(f,g,v,_,E)=>{t.bc("ReduceMin",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1091040:(f,g,v,_,E)=>{t.bc("ReduceProd",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1091215:(f,g,v,_,E)=>{t.bc("ReduceSum",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1091389:(f,g,v,_,E)=>{t.bc("ReduceL1",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1091562:(f,g,v,_,E)=>{t.bc("ReduceL2",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1091735:(f,g,v,_,E)=>{t.bc("ReduceLogSum",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1091912:(f,g,v,_,E)=>{t.bc("ReduceSumSquare",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1092092:(f,g,v,_,E)=>{t.bc("ReduceLogSumExp",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1092272:f=>{t.bc("Where",f,void 0)},1092325:(f,g,v)=>{t.bc("Transpose",f,{perm:g?Array.from((S(),$).subarray(Number(g)>>>0,Number(v)>>>0)):[]})},1092449:(f,g,v,_)=>{t.bc("DepthToSpace",f,{blocksize:g,mode:He(v),format:_?"NHWC":"NCHW"})},1092582:(f,g,v,_)=>{t.bc("DepthToSpace",f,{blocksize:g,mode:He(v),format:_?"NHWC":"NCHW"})},1092715:(f,g,v,_)=>{t.bc("DFT",f,{axis:g,inverse:v,onesided:_})},1092807:(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re,sr)=>{t.bc("ConvTranspose",f,{format:H?"NHWC":"NCHW",autoPad:g,dilations:[v],group:_,kernelShape:[E],pads:[A,z],strides:[F],wIsConst:()=>!!(S(),J)[Z>>>0],outputPadding:de?Array.from((S(),$).subarray(Number(de)>>>0,Number(xe)>>>0)):[],outputShape:Ce?Array.from((S(),$).subarray(Number(Ce)>>>0,Number(Re)>>>0)):[],activation:He(sr)})},1093240:(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re)=>{t.bc("ConvTranspose",f,{format:F?"NHWC":"NCHW",autoPad:g,dilations:Array.from((S(),$).subarray(Number(v)>>>0,(Number(v)>>>0)+2>>>0)),group:_,kernelShape:Array.from((S(),$).subarray(Number(E)>>>0,(Number(E)>>>0)+2>>>0)),pads:Array.from((S(),$).subarray(Number(A)>>>0,(Number(A)>>>0)+4>>>0)),strides:Array.from((S(),$).subarray(Number(z)>>>0,(Number(z)>>>0)+2>>>0)),wIsConst:()=>!!(S(),J)[H>>>0],outputPadding:Z?Array.from((S(),$).subarray(Number(Z)>>>0,Number(de)>>>0)):[],outputShape:xe?Array.from((S(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[],activation:He(Re)})},1093901:(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re,sr)=>{t.bc("ConvTranspose",f,{format:H?"NHWC":"NCHW",autoPad:g,dilations:[v],group:_,kernelShape:[E],pads:[A,z],strides:[F],wIsConst:()=>!!(S(),J)[Z>>>0],outputPadding:de?Array.from((S(),$).subarray(Number(de)>>>0,Number(xe)>>>0)):[],outputShape:Ce?Array.from((S(),$).subarray(Number(Ce)>>>0,Number(Re)>>>0)):[],activation:He(sr)})},1094334:(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re)=>{t.bc("ConvTranspose",f,{format:F?"NHWC":"NCHW",autoPad:g,dilations:Array.from((S(),$).subarray(Number(v)>>>0,(Number(v)>>>0)+2>>>0)),group:_,kernelShape:Array.from((S(),$).subarray(Number(E)>>>0,(Number(E)>>>0)+2>>>0)),pads:Array.from((S(),$).subarray(Number(A)>>>0,(Number(A)>>>0)+4>>>0)),strides:Array.from((S(),$).subarray(Number(z)>>>0,(Number(z)>>>0)+2>>>0)),wIsConst:()=>!!(S(),J)[H>>>0],outputPadding:Z?Array.from((S(),$).subarray(Number(Z)>>>0,Number(de)>>>0)):[],outputShape:xe?Array.from((S(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[],activation:He(Re)})},1094995:(f,g)=>{t.bc("GlobalAveragePool",f,{format:g?"NHWC":"NCHW"})},1095086:(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re)=>{t.bc("AveragePool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:v,count_include_pad:_,storage_order:E,dilations:A?Array.from((S(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:F?Array.from((S(),$).subarray(Number(F)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((S(),$).subarray(Number(Z)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((S(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[]})},1095565:(f,g)=>{t.bc("GlobalAveragePool",f,{format:g?"NHWC":"NCHW"})},1095656:(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re)=>{t.bc("AveragePool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:v,count_include_pad:_,storage_order:E,dilations:A?Array.from((S(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:F?Array.from((S(),$).subarray(Number(F)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((S(),$).subarray(Number(Z)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((S(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[]})},1096135:(f,g)=>{t.bc("GlobalMaxPool",f,{format:g?"NHWC":"NCHW"})},1096222:(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re)=>{t.bc("MaxPool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:v,count_include_pad:_,storage_order:E,dilations:A?Array.from((S(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:F?Array.from((S(),$).subarray(Number(F)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((S(),$).subarray(Number(Z)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((S(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[]})},1096697:(f,g)=>{t.bc("GlobalMaxPool",f,{format:g?"NHWC":"NCHW"})},1096784:(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re)=>{t.bc("MaxPool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:v,count_include_pad:_,storage_order:E,dilations:A?Array.from((S(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:F?Array.from((S(),$).subarray(Number(F)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((S(),$).subarray(Number(Z)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((S(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[]})},1097259:(f,g,v,_,E)=>{t.bc("Gemm",f,{alpha:g,beta:v,transA:_,transB:E})},1097363:f=>{t.bc("MatMul",f,void 0)},1097417:(f,g,v,_)=>{t.bc("ArgMax",f,{keepDims:!!g,selectLastIndex:!!v,axis:_})},1097525:(f,g,v,_)=>{t.bc("ArgMin",f,{keepDims:!!g,selectLastIndex:!!v,axis:_})},1097633:(f,g)=>{t.bc("Softmax",f,{axis:g})},1097696:(f,g)=>{t.bc("Concat",f,{axis:g})},1097756:(f,g,v,_,E)=>{t.bc("Split",f,{axis:g,numOutputs:v,splitSizes:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1097912:f=>{t.bc("Expand",f,void 0)},1097966:(f,g)=>{t.bc("Gather",f,{axis:Number(g)})},1098037:(f,g)=>{t.bc("GatherElements",f,{axis:Number(g)})},1098116:(f,g)=>{t.bc("GatherND",f,{batch_dims:Number(g)})},1098195:(f,g,v,_,E,A,z,F,H,Z,de)=>{t.bc("Resize",f,{antialias:g,axes:v?Array.from((S(),$).subarray(Number(v)>>>0,Number(_)>>>0)):[],coordinateTransformMode:He(E),cubicCoeffA:A,excludeOutside:z,extrapolationValue:F,keepAspectRatioPolicy:He(H),mode:He(Z),nearestMode:He(de)})},1098557:(f,g,v,_,E,A,z)=>{t.bc("Slice",f,{starts:g?Array.from((S(),$).subarray(Number(g)>>>0,Number(v)>>>0)):[],ends:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[],axes:A?Array.from((S(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[]})},1098821:f=>{t.bc("Tile",f,void 0)},1098873:(f,g,v)=>{t.bc("InstanceNormalization",f,{epsilon:g,format:v?"NHWC":"NCHW"})},1098987:(f,g,v)=>{t.bc("InstanceNormalization",f,{epsilon:g,format:v?"NHWC":"NCHW"})},1099101:f=>{t.bc("Range",f,void 0)},1099154:(f,g)=>{t.bc("Einsum",f,{equation:He(g)})},1099235:(f,g,v,_,E)=>{t.bc("Pad",f,{mode:g,value:v,pads:_?Array.from((S(),$).subarray(Number(_)>>>0,Number(E)>>>0)):[]})},1099378:(f,g,v,_,E,A)=>{t.bc("BatchNormalization",f,{epsilon:g,momentum:v,spatial:!!E,trainingMode:!!_,format:A?"NHWC":"NCHW"})},1099547:(f,g,v,_,E,A)=>{t.bc("BatchNormalization",f,{epsilon:g,momentum:v,spatial:!!E,trainingMode:!!_,format:A?"NHWC":"NCHW"})},1099716:(f,g,v)=>{t.bc("CumSum",f,{exclusive:Number(g),reverse:Number(v)})},1099813:(f,g,v)=>{t.bc("DequantizeLinear",f,{axis:g,blockSize:v})},1099903:(f,g,v,_,E)=>{t.bc("GridSample",f,{align_corners:g,mode:He(v),padding_mode:He(_),format:E?"NHWC":"NCHW"})},1100073:(f,g,v,_,E)=>{t.bc("GridSample",f,{align_corners:g,mode:He(v),padding_mode:He(_),format:E?"NHWC":"NCHW"})},1100243:(f,g)=>{t.bc("ScatterND",f,{reduction:He(g)})},1100328:(f,g,v,_,E,A,z,F,H)=>{t.bc("Attention",f,{numHeads:g,isUnidirectional:v,maskFilterValue:_,scale:E,doRotary:A,qkvHiddenSizes:z?Array.from((S(),$).subarray(Number(F)>>>0,Number(F)+z>>>0)):[],pastPresentShareBuffer:!!H})},1100600:f=>{t.bc("BiasAdd",f,void 0)},1100655:f=>{t.bc("BiasSplitGelu",f,void 0)},1100716:f=>{t.bc("FastGelu",f,void 0)},1100772:(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re,sr,La)=>{t.bc("Conv",f,{format:xe?"NHWC":"NCHW",auto_pad:g,dilations:v?Array.from((S(),$).subarray(Number(v)>>>0,Number(_)>>>0)):[],group:E,kernel_shape:A?Array.from((S(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[],pads:F?Array.from((S(),$).subarray(Number(F)>>>0,Number(H)>>>0)):[],strides:Z?Array.from((S(),$).subarray(Number(Z)>>>0,Number(de)>>>0)):[],w_is_const:()=>!!(S(),J)[Number(Ce)>>>0],activation:He(Re),activation_params:sr?Array.from((S(),j).subarray(Number(sr)>>>0,Number(La)>>>0)):[]})},1101356:f=>{t.bc("Gelu",f,void 0)},1101408:(f,g,v,_,E,A,z,F,H)=>{t.bc("GroupQueryAttention",f,{numHeads:g,kvNumHeads:v,scale:_,softcap:E,doRotary:A,rotaryInterleaved:z,smoothSoftmax:F,localWindowSize:H})},1101625:(f,g,v,_)=>{t.bc("LayerNormalization",f,{axis:g,epsilon:v,simplified:!!_})},1101736:(f,g,v,_)=>{t.bc("LayerNormalization",f,{axis:g,epsilon:v,simplified:!!_})},1101847:(f,g,v,_,E,A)=>{t.bc("MatMulNBits",f,{k:g,n:v,accuracyLevel:_,bits:E,blockSize:A})},1101974:(f,g,v,_,E,A)=>{t.bc("MultiHeadAttention",f,{numHeads:g,isUnidirectional:v,maskFilterValue:_,scale:E,doRotary:A})},1102133:(f,g)=>{t.bc("QuickGelu",f,{alpha:g})},1102197:(f,g,v,_,E)=>{t.bc("RotaryEmbedding",f,{interleaved:!!g,numHeads:v,rotaryEmbeddingDim:_,scale:E})},1102336:(f,g,v)=>{t.bc("SkipLayerNormalization",f,{epsilon:g,simplified:!!v})},1102438:(f,g,v)=>{t.bc("SkipLayerNormalization",f,{epsilon:g,simplified:!!v})},1102540:(f,g,v,_)=>{t.bc("GatherBlockQuantized",f,{gatherAxis:g,quantizeAxis:v,blockSize:_})},1102661:f=>{t.Id(f)},1102695:(f,g)=>t.Kd(Number(f),Number(g),t.$c.Nd,t.$c.errors)};function S3(f,g,v){return wc(async()=>{await t.Gd(Number(f),Number(g),Number(v))})}function O3(){return typeof wasmOffsetConverter<"u"}function E3(f,g,v,_){var E=fe();try{return np(f,g,v,_)}catch(A){if(pe(E),A!==A+0)throw A;me(1,0)}}function A3(f,g,v){var _=fe();try{return Qc(f,g,v)}catch(E){if(pe(_),E!==E+0)throw E;me(1,0)}}function P3(f){var g=fe();try{Zc(f)}catch(v){if(pe(g),v!==v+0)throw v;me(1,0)}}function k3(f,g){var v=fe();try{return Fa(f,g)}catch(_){if(pe(v),_!==_+0)throw _;me(1,0)}}function D3(f,g,v){var _=fe();try{Xc(f,g,v)}catch(E){if(pe(_),E!==E+0)throw E;me(1,0)}}function C3(f,g){var v=fe();try{ip(f,g)}catch(_){if(pe(v),_!==_+0)throw _;me(1,0)}}function N3(f,g,v,_,E,A,z){var F=fe();try{return tp(f,g,v,_,E,A,z)}catch(H){if(pe(F),H!==H+0)throw H;me(1,0)}}function z3(f,g,v,_,E,A){var z=fe();try{Yc(f,g,v,_,E,A)}catch(F){if(pe(z),F!==F+0)throw F;me(1,0)}}function R3(f,g,v,_){var E=fe();try{rp(f,g,v,_)}catch(A){if(pe(E),A!==A+0)throw A;me(1,0)}}function M3(f,g,v,_,E){var A=fe();try{Jc(f,g,v,_,E)}catch(z){if(pe(A),z!==z+0)throw z;me(1,0)}}function F3(f,g,v,_,E,A,z){var F=fe();try{ap(f,g,v,_,E,A,z)}catch(H){if(pe(F),H!==H+0)throw H;me(1,0)}}function B3(f,g,v,_,E,A,z){var F=fe();try{sp(f,g,v,_,E,A,z)}catch(H){if(pe(F),H!==H+0)throw H;me(1,0)}}function L3(f,g,v,_,E,A,z,F){var H=fe();try{cp(f,g,v,_,E,A,z,F)}catch(Z){if(pe(H),Z!==Z+0)throw Z;me(1,0)}}function j3(f,g,v,_,E){var A=fe();try{return op(f,g,v,_,E)}catch(z){if(pe(A),z!==z+0)throw z;me(1,0)}}function U3(f,g,v){var _=fe();try{return pp(f,g,v)}catch(E){if(pe(_),E!==E+0)throw E;me(1,0)}}function V3(f,g,v,_,E,A,z,F){var H=fe();try{hp(f,g,v,_,E,A,z,F)}catch(Z){if(pe(H),Z!==Z+0)throw Z;me(1,0)}}function q3(f,g,v,_,E,A,z,F,H,Z,de,xe){var Ce=fe();try{up(f,g,v,_,E,A,z,F,H,Z,de,xe)}catch(Re){if(pe(Ce),Re!==Re+0)throw Re;me(1,0)}}function G3(f,g,v){var _=fe();try{return fp(f,g,v)}catch(E){if(pe(_),E!==E+0)throw E;return me(1,0),0n}}function W3(f,g,v,_,E,A,z,F,H){var Z=fe();try{ep(f,g,v,_,E,A,z,F,H)}catch(de){if(pe(Z),de!==de+0)throw de;me(1,0)}}function H3(f){var g=fe();try{return mp(f)}catch(v){if(pe(g),v!==v+0)throw v;me(1,0)}}function K3(f,g){var v=fe();try{return kp(f,g)}catch(_){if(pe(v),_!==_+0)throw _;return me(1,0),0n}}function X3(f,g,v,_){var E=fe();try{return gp(f,g,v,_)}catch(A){if(pe(E),A!==A+0)throw A;me(1,0)}}function Z3(f){var g=fe();try{return bp(f)}catch(v){if(pe(g),v!==v+0)throw v;return me(1,0),0n}}function Y3(f,g,v,_){var E=fe();try{return $p(f,g,v,_)}catch(A){if(pe(E),A!==A+0)throw A;me(1,0)}}function J3(f,g,v,_,E){var A=fe();try{return Tp(f,g,v,_,E)}catch(z){if(pe(A),z!==z+0)throw z;me(1,0)}}function Q3(f,g,v,_,E,A){var z=fe();try{return Ip(f,g,v,_,E,A)}catch(F){if(pe(z),F!==F+0)throw F;me(1,0)}}function eI(f,g,v,_,E,A){var z=fe();try{return lp(f,g,v,_,E,A)}catch(F){if(pe(z),F!==F+0)throw F;me(1,0)}}function tI(f,g,v,_,E,A){var z=fe();try{return Sp(f,g,v,_,E,A)}catch(F){if(pe(z),F!==F+0)throw F;me(1,0)}}function rI(f,g,v,_,E,A,z,F){var H=fe();try{return dp(f,g,v,_,E,A,z,F)}catch(Z){if(pe(H),Z!==Z+0)throw Z;me(1,0)}}function nI(f,g,v,_,E){var A=fe();try{return Op(f,g,v,_,E)}catch(z){if(pe(A),z!==z+0)throw z;return me(1,0),0n}}function iI(f,g,v,_){var E=fe();try{return Ep(f,g,v,_)}catch(A){if(pe(E),A!==A+0)throw A;me(1,0)}}function oI(f,g,v,_){var E=fe();try{return Ap(f,g,v,_)}catch(A){if(pe(E),A!==A+0)throw A;me(1,0)}}function aI(f,g,v,_,E,A,z,F,H,Z,de,xe){var Ce=fe();try{return Pp(f,g,v,_,E,A,z,F,H,Z,de,xe)}catch(Re){if(pe(Ce),Re!==Re+0)throw Re;me(1,0)}}function sI(f,g,v,_,E,A,z,F,H,Z,de){var xe=fe();try{vp(f,g,v,_,E,A,z,F,H,Z,de)}catch(Ce){if(pe(xe),Ce!==Ce+0)throw Ce;me(1,0)}}function uI(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re,sr,La){var pI=fe();try{xp(f,g,v,_,E,A,z,F,H,Z,de,xe,Ce,Re,sr,La)}catch(ja){if(pe(pI),ja!==ja+0)throw ja;me(1,0)}}function lI(f,g,v){var _=fe();try{return yp(f,g,v)}catch(E){if(pe(_),E!==E+0)throw E;me(1,0)}}function dI(f,g,v){var _=fe();try{return _p(f,g,v)}catch(E){if(pe(_),E!==E+0)throw E;me(1,0)}}function cI(f,g,v,_){var E=fe();try{wp(f,g,v,_)}catch(A){if(pe(E),A!==A+0)throw A;me(1,0)}}function ro(){if(0<at)Sr=ro;else if(u)b?.(t),G();else{for(var f=Le;0<f.length;)f.shift()(t);0<at?Sr=ro:(t.calledRun=!0,P||(G(),b?.(t)))}}return u||(Kt=await ye(),ro()),t.PTR_SIZE=4,Q?t:new Promise((f,g)=>{b=f,x=g})}var V1,rm,qE=C(()=>{"use strict";V1=tm,rm=globalThis.self?.name?.startsWith("em-pthread"),rm&&tm()}),$s,dl,nm,lt,q1,uo,im,om,Ts,am,Is,G1,Ss,W1,Ml=C(()=>{"use strict";Rl(),$s=typeof location>"u"?void 0:location.origin,dl=import.meta.url>"file:"&&import.meta.url<"file;",nm=()=>{if(dl){let e=URL;return new URL(new e("ort.all.bundle.min.mjs",import.meta.url).href,$s).href}return import.meta.url},lt=nm(),q1=()=>{if(lt&&!lt.startsWith("blob:"))return lt.substring(0,lt.lastIndexOf("/")+1)},uo=(e,t)=>{try{let n=t??lt;return(n?new URL(e,n):new URL(e)).origin===$s}catch{return!1}},im=(e,t)=>{let n=t??lt;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},om=(e,t)=>`${t??"./"}${e}`,Ts=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},am=async e=>(await import(e)).default,Is=(VE(),On(L1)).default,G1=async()=>{if(!lt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(uo(lt))return[void 0,Is()];let e=await Ts(lt);return[e,Is(e)]},Ss=(qE(),On(U1)).default,W1=async(e,t,n,o)=>{let u=Ss&&!(e||t);if(u)if(lt)u=uo(lt)||o&&!n;else if(o&&!n)u=!0;else throw new Error("cannot determine the script source URL.");if(u)return[void 0,Ss];{let l="ort-wasm-simd-threaded.jsep.mjs",d=e??im(l,t),c=n&&d&&!uo(d,t),a=c?await Ts(d):d??om(l,t);return[c?a:void 0,await am(a)]}}}),Os,lo,ri,Es,sm,um,lm,Fl,ze,dn=C(()=>{"use strict";Ml(),lo=!1,ri=!1,Es=!1,sm=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},um=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},lm=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Fl=async e=>{if(lo)return Promise.resolve();if(ri)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Es)throw new Error("previous call to 'initializeWebAssembly()' failed.");ri=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!lm())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!um())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let o=sm();n>1&&!o&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+n+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=n=1);let u=e.wasmPaths,l=typeof u=="string"?u:void 0,d=u?.mjs,c=d?.href??d,a=u?.wasm,r=a?.href??a,i=e.wasmBinary,[s,p]=await W1(c,l,n>1,!!i||!!r),h=!1,m=[];if(t>0&&m.push(new Promise(b=>{setTimeout(()=>{h=!0,b()},t)})),m.push(new Promise((b,x)=>{let w={numThreads:n};if(i)w.wasmBinary=i,w.locateFile=y=>y;else if(r||l)w.locateFile=y=>r??l+y;else if(c&&c.indexOf("blob:")!==0)w.locateFile=y=>new URL(y,c).href;else if(s){let y=q1();y&&(w.locateFile=T=>y+T)}p(w).then(y=>{ri=!1,lo=!0,Os=y,b(),s&&URL.revokeObjectURL(s)},y=>{ri=!1,Es=!0,x(y)})})),await Promise.race(m),h)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ze=()=>{if(lo&&Os)return Os;throw new Error("WebAssembly is not initialized yet.")}}),kt,ko,Ae,Bl=C(()=>{"use strict";dn(),kt=(e,t)=>{let n=ze(),o=n.lengthBytesUTF8(e)+1,u=n._malloc(o);return n.stringToUTF8(e,u,o),t.push(u),u},ko=(e,t,n,o)=>{if(typeof e=="object"&&e!==null){if(n.has(e))throw new Error("Circular reference in options");n.add(e)}Object.entries(e).forEach(([u,l])=>{let d=t?t+u:u;if(typeof l=="object")ko(l,d+".",n,o);else if(typeof l=="string"||typeof l=="number")o(d,l.toString());else if(typeof l=="boolean")o(d,l?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof l}`)})},Ae=e=>{let t=ze(),n=t.stackSave();try{let o=t.PTR_SIZE,u=t.stackAlloc(2*o);t._OrtGetLastError(u,u+o);let l=Number(t.getValue(u,o===4?"i32":"i64")),d=t.getValue(u+o,"*"),c=d?t.UTF8ToString(d):"";throw new Error(`${e} ERROR_CODE: ${l}, ERROR_MESSAGE: ${c}`)}finally{t.stackRestore(n)}}}),H1,GE=C(()=>{"use strict";dn(),Bl(),H1=e=>{let t=ze(),n=0,o=[],u=e||{};try{if(e?.logSeverityLevel===void 0)u.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)u.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(u.terminate=!1);let l=0;return e?.tag!==void 0&&(l=kt(e.tag,o)),n=t._OrtCreateRunOptions(u.logSeverityLevel,u.logVerbosityLevel,!!u.terminate,l),n===0&&Ae("Can't create run options."),e?.extra!==void 0&&ko(e.extra,"",new WeakSet,(d,c)=>{let a=kt(d,o),r=kt(c,o);t._OrtAddRunConfigEntry(n,a,r)!==0&&Ae(`Can't set a run config entry: ${d} - ${c}.`)}),[n,o]}catch(l){throw n!==0&&t._OrtReleaseRunOptions(n),o.forEach(d=>t._free(d)),l}}}),dm,cm,pm,Cr,hm,K1,WE=C(()=>{"use strict";dn(),Bl(),dm=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},cm=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},pm=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(n=>(typeof n=="string"?n:n.name)==="webgpu")&&(e.enableMemPattern=!1)},Cr=(e,t,n,o)=>{let u=kt(t,o),l=kt(n,o);ze()._OrtAddSessionConfigEntry(e,u,l)!==0&&Ae(`Can't set a session config entry: ${t} - ${n}.`)},hm=async(e,t,n)=>{let o=t.executionProviders;for(let u of o){let l=typeof u=="string"?u:u.name,d=[];switch(l){case"webnn":if(l="WEBNN",Cr(e,"session.disable_quant_qdq","1",n),Cr(e,"session.disable_qdq_constant_folding","1",n),typeof u!="string"){let s=u?.deviceType;s&&Cr(e,"deviceType",s,n)}break;case"webgpu":if(l="JS",typeof u!="string"){let s=u;if(s?.preferredLayout){if(s.preferredLayout!=="NCHW"&&s.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${s.preferredLayout}`);Cr(e,"preferredLayout",s.preferredLayout,n)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${l}`)}let c=kt(l,n),a=d.length,r=0,i=0;if(a>0){r=ze()._malloc(a*ze().PTR_SIZE),n.push(r),i=ze()._malloc(a*ze().PTR_SIZE),n.push(i);for(let s=0;s<a;s++)ze().setValue(r+s*ze().PTR_SIZE,d[s][0],"*"),ze().setValue(i+s*ze().PTR_SIZE,d[s][1],"*")}await ze()._OrtAppendExecutionProvider(e,c,r,i,a)!==0&&Ae(`Can't append execution provider: ${l}.`)}},K1=async e=>{let t=ze(),n=0,o=[],u=e||{};pm(u);try{let l=dm(u.graphOptimizationLevel??"all"),d=cm(u.executionMode??"sequential"),c=typeof u.logId=="string"?kt(u.logId,o):0,a=u.logSeverityLevel??2;if(!Number.isInteger(a)||a<0||a>4)throw new Error(`log severity level is not valid: ${a}`);let r=u.logVerbosityLevel??0;if(!Number.isInteger(r)||r<0||r>4)throw new Error(`log verbosity level is not valid: ${r}`);let i=typeof u.optimizedModelFilePath=="string"?kt(u.optimizedModelFilePath,o):0;if(n=t._OrtCreateSessionOptions(l,!!u.enableCpuMemArena,!!u.enableMemPattern,d,!!u.enableProfiling,0,c,a,r,i),n===0&&Ae("Can't create session options."),u.executionProviders&&await hm(n,u,o),u.enableGraphCapture!==void 0){if(typeof u.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${u.enableGraphCapture}`);Cr(n,"enableGraphCapture",u.enableGraphCapture.toString(),o)}if(u.freeDimensionOverrides)for(let[s,p]of Object.entries(u.freeDimensionOverrides)){if(typeof s!="string")throw new Error(`free dimension override name must be a string: ${s}`);if(typeof p!="number"||!Number.isInteger(p)||p<0)throw new Error(`free dimension override value must be a non-negative integer: ${p}`);let h=kt(s,o);t._OrtAddFreeDimensionOverride(n,h,p)!==0&&Ae(`Can't set a free dimension override: ${s} - ${p}.`)}return u.extra!==void 0&&ko(u.extra,"",new WeakSet,(s,p)=>{Cr(n,s,p,o)}),[n,o]}catch(l){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&Ae("Can't release session options."),o.forEach(d=>t._free(d)),l}}}),Jr,Jt,Qr,Go,Do,Ll,jl,cl,ae=C(()=>{"use strict";Jr=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Jt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Qr=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],o=typeof t=="number"?t:t.reduce((u,l)=>u*l,1);return n>0?Math.ceil(o*n):void 0},Go=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Do=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Ll=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",jl=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",cl=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Ul,X1=C(()=>{"use strict";Rl(),Ul=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let n=t.headers.get("Content-Length"),o=n?parseInt(n,10):0;if(o<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let u=t.body.getReader(),l;try{l=new ArrayBuffer(o)}catch(c){if(c instanceof RangeError){let a=Math.ceil(o/65536);l=new WebAssembly.Memory({initial:a,maximum:a}).buffer}else throw c}let d=0;for(;;){let{done:c,value:a}=await u.read();if(c)break;let r=a.byteLength;new Uint8Array(l,d,r).set(a),d+=r}return new Uint8Array(l,0,o)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),fm,mm,gm,bm,Vl,ym,ve,er=C(()=>{"use strict";ae(),fm=["V","I","W","E","F"],mm=(e,t)=>{console.log(`[${fm[e]},${new Date().toISOString()}]${t}`)},Vl=(e,t)=>{gm=e,bm=t},ym=(e,t)=>{let n=Do(e),o=Do(gm);n>=o&&mm(n,typeof t=="function"?t():t)},ve=(...e)=>{bm&&ym(...e)}}),_m,An,R,Co,Z1,Y1,J1,se=C(()=>{"use strict";_m=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},An=class{static calcShape(e,t,n=!1){let o=e.length,u=t.length;if(o===0)return t;if(u===0)return e;let l=Math.max(e.length,t.length),d=new Array(l);if(n){if(o<2||u<2)return;let c=_m.calcMatMulShape([e[o-2],e[o-1]],[t[u-2],t[u-1]]);if(c===void 0)return;[d[l-2],d[l-1]]=c}for(let c=n?3:1;c<=l;c++){let a=o-c<0?1:e[o-c],r=u-c<0?1:t[u-c];if(a!==r&&a>1&&r>1)return;let i=Math.max(a,r);if(a&&r)d[l-c]=Math.max(a,r);else{if(i>1)return;d[l-c]=0}}return d}static isValidBroadcast(e,t){let n=e.length,o=t.length;if(n>o)return!1;for(let u=1;u<=n;u++)if(e[n-u]!==1&&e[n-u]!==t[o-u])return!1;return!0}},R=class To{static size(t){return To.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,n=4){let o=t.length;if(o===0)return[];let u=new Array(o),l=o-1;for(;l>=0;){if(t[l]%n===0){u[l]=t[l]/n;break}if(n%t[l]!==0)throw new Error("cannot convert shape");u[l]=1,n/=t[l],l--}for(l--;l>=0;l--)u[l]=t[l];return u}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return To.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return To.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,o){let u=1;for(let l=n;l<o;l++){if(t[l]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");u*=Number(t[l])}return u}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let o=new Array(n);o[n-1]=1,o[n-2]=t[n-1];for(let u=n-3;u>=0;--u)o[u]=o[u+1]*t[u+1];return o}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(o=>this.normalizeAxis(o,n??t.length))}static sortBasedOnPerm(t,n){return n?n.map(o=>t[o]):t.slice().reverse()}static padShape(t,n){let o=t.length;return t.map((u,l)=>u+n[l]+n[l+o])}static areEqual(t,n){return t.length!==n.length?!1:t.every((o,u)=>o===n[u])}},Co=class _r{static adjustPoolAttributes(t,n,o,u,l,d){if(!t&&o.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let c=0;c<n.length-2;c++)c>=o.length?o.push(n[c+2]):o[c]=n[c+2];for(let c=0;c<o.length;c++)if(c<u.length){if(u[c]<0)throw new Error("strides should be greater than or equal to 1")}else u.push(1);for(let c=0;c<o.length;c++)if(c<l.length){if(l[c]<0)throw new Error("dilations should be greater than or equal to 1")}else l.push(1);for(let c=0;c<o.length*2;c++)if(c<d.length){if(d[c]<0)throw new Error("pad should be greater than or equal to 1")}else d.push(0);for(let c=0;c<o.length;c++){if(o[c]<=0)throw new Error("kernel shapes need to be greater than 0");if(d[c]>=o[c]||d[c+o.length]>=o[c])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,o,u,l,d,c){if(c){if(l.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(u.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let a=0;a<t.length-2;a++)_r.adjustPadAndReturnShape(t[a+(d?1:2)],n[a],o[a],u[a],l,a,a+t.length-2,c)}}static computePoolOutputShape(t,n,o,u,l,d,c,a=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let r=[n[0],n[1]];return _r.computeShapeHelper(t,n,r,o,u,l,d,c,a),r}static computeConvOutputShape(t,n,o,u,l,d,c){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let a=[t[0],n[0]];return _r.computeShapeHelper(!1,t,a,o,u,l,d,c),a}static computeShapeHelper(t,n,o,u,l,d,c,a,r=0){if(t)for(let i=0;i<n.length-2;i++)o.push(1);else for(let i=0;i<n.length-2;i++)o.push(_r.adjustPadAndReturnShape(n[i+2],u[i],l[i],d[i],c,i,i+n.length-2,a,r))}static computeOutputSize(t,n,o,u,l){let d=Math.floor(t/n)+1;return l===1&&(d=Math.ceil(t/n)+1,(d-1)*n>=o+u&&(d-=1)),d}static adjustPadAndReturnShape(t,n,o,u,l,d,c,a,r=0){let i=o*(u-1)+1;if(a&&a!=="NOTSET")switch(a){case"VALID":return l[d]=0,l[c]=0,_r.computeOutputSize(t-i,n,t,0,r);case"SAME_LOWER":case"SAME_UPPER":if(o!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let s=(Math.floor((t+n-1)/n)-1)*n+u-t;return l[d]=Math.floor(a==="SAME_LOWER"?(s+1)/2:s/2),l[c]=s-l[d],_r.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}default:throw new Error("Unsupported AutoPad type")}else return _r.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}},Z1=class{static getShapeOfGemmResult(e,t,n,o,u){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let l,d,c;t?(l=e[1],d=e[0]):(l=e[0],d=e[1]);let a=-1;if(o?(c=n[0],a=1):(c=n[1],a=0),n[a]!==d)throw new Error("dimension mismatch");if(l<=0||c<=0||d<=0)throw new Error("invalid shape specified");if(u&&!An.isValidBroadcast(u,[l,c]))throw new Error("gemm: invalid bias shape for broadcast");return[l,c,d]}},Y1=-34028234663852886e22,J1=34028234663852886e22}),ql,Q1=C(()=>{"use strict";ae(),ql=(e,t)=>new(Go(t))(e)}),As,wm,Ps,vm,ks,xm,Ds,Cs,Ns,$m,ev,HE=C(()=>{"use strict";ae(),er(),As=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),wm=(e,t)=>{if(t==="int32")return e;let n=As.get(t);if(!n)throw new Error(`WebNN backend does not support data type: ${t}`);let o=n/8;if(e.byteLength%o!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${o}.`);let u=e.byteLength/o,l=new(Go(t))(e.buffer,e.byteOffset,u);switch(t){case"int64":case"uint64":{let d=new Int32Array(u);for(let c=0;c<u;c++){let a=l[c];if(a>2147483647n||a<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");d[c]=Number(a)}return new Uint8Array(d.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&l.some(c=>c>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let d=Int32Array.from(l,Number);return new Uint8Array(d.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Ps=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let n=e.byteLength/4,o=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case"int64":{let u=BigInt64Array.from(o,BigInt);return new Uint8Array(u.buffer)}case"uint64":{if(o.some(l=>l<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let u=BigUint64Array.from(o,BigInt);return new Uint8Array(u.buffer)}case"int8":{if(o.some(l=>l<-128||l>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let u=Int8Array.from(o,Number);return new Uint8Array(u.buffer)}case"uint8":{if(o.some(u=>u<0||u>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(o,Number)}case"uint32":{if(o.some(l=>l<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let u=Uint32Array.from(o,Number);return new Uint8Array(u.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},vm=1,ks=()=>vm++,xm=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Ds=(e,t)=>{let n=As.get(e);if(!n)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((o,u)=>o*u)*n/8):0},Cs=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:o,dataType:u,shape:l,fallbackDataType:d}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=o,this.dataType=u,this.tensorShape=l,this.fallbackDataType=d}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Ds(this.dataType,this.tensorShape)}destroy(){ve("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=Ps(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}else return new Uint8Array(n).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((o,u)=>o===n[u])}setIsDataConverted(e){this.isDataConverted=e}},Ns=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,o){let u=this.tensorManager.getMLContext(e),l=this.tensorManager.getMLOpSupportLimits(e),d;if(!l?.input.dataTypes.includes(t)){if(d=xm.get(t),!d||!l?.input.dataTypes.includes(d))throw new Error(`WebNN backend does not support data type: ${t}`);ve("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${d}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(u,t,n))return this.wrapper.tensor;if(o){if(this.wrapper.byteLength!==Ds(t,n))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let c=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,c,!0,!0,d),o&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=wm(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ve("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Ps(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},$m=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=ks();return this.tensorTrackersById.set(e,new Ns(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,o,u){ve("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${o}, copyOld: ${u}}`);let l=this.tensorTrackersById.get(t);if(!l)throw new Error("Tensor not found.");return l.ensureTensor(e,n,o,u)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");n.upload(t)}async download(e,t){ve("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,o){let u=this.getMLContext(e),l=ks(),d=new Cs({sessionId:e,context:u,tensor:t,dataType:n,shape:o});return this.tensorTrackersById.set(l,new Ns(this,d)),this.externalTensors.add(d),l}async getCachedTensor(e,t,n,o,u,l,d){let c=this.getMLContext(e);for(let[r,i]of this.freeTensors.entries())if(i.canReuseTensor(c,t,n)){ve("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${d?`fallbackDataType: ${d},`:""} shape: ${n}`);let s=this.freeTensors.splice(r,1)[0];return s.sessionId=e,s}ve("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${d?`fallbackDataType: ${d},`:""} shape: ${n}}`);let a=await c.createTensor({dataType:d??t,shape:n,dimensions:n,usage:o,writable:u,readable:l});return new Cs({sessionId:e,context:c,tensor:a,dataType:t,shape:n,fallbackDataType:d})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},ev=(...e)=>new $m(...e)}),ni,Tm,tv,KE=C(()=>{"use strict";ae(),dn(),Q1(),HE(),er(),ni=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Tm=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),o=Object.keys(t).sort();return n.length===o.length&&n.every((u,l)=>u===o[l]&&e[u]===t[u])},tv=class{constructor(e){this.tensorManager=ev(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Vl(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ve("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ve("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let n of t)ve("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${n}}`),this.tensorManager.releaseTensorId(n);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let n=this.mlContextCache.findIndex(o=>o.gpuDevice===e);if(n!==-1)return this.mlContextCache[n].mlContext;{let o=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:o}),o}}else if(e===void 0){let n=this.mlContextCache.findIndex(o=>o.options===void 0&&o.gpuDevice===void 0);if(n!==-1)return this.mlContextCache[n].mlContext;{let o=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:o}),o}}let t=this.mlContextCache.findIndex(n=>Tm(n.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:n}),n}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let o=this.mlContextCache.findIndex(u=>u.mlContext===t);o!==-1&&this.mlContextCache.splice(o,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ve("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,o,u){let l=ni.get(n);if(!l)throw new Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,l,o,u)}async createTemporaryTensor(e,t,n){ve("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let o=ni.get(t);if(!o)throw new Error(`Unsupported ONNX data type: ${t}`);let u=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,u,o,n,!1);let l=this.temporarySessionTensorIds.get(e);return l?l.push(u):this.temporarySessionTensorIds.set(e,[u]),u}uploadTensor(e,t){if(!ze().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ve("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return ql(n,t)}}registerMLTensor(e,t,n,o){let u=ni.get(n);if(!u)throw new Error(`Unsupported ONNX data type: ${n}`);let l=this.tensorManager.registerTensor(e,t,u,o);return ve("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${u}, dimensions: ${o}} -> {tensorId: ${l}}`),l}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let o=ni.get(Jr(t)),u=this.mlOpSupportLimitsBySessionId.get(e);return typeof o>"u"?!1:n?!!u?.input.dataTypes.includes(o):!!u?.output.dataTypes.includes(o)}flush(){}}}),Gl=C(()=>{"use strict"}),zs,co,po,Im,Sm,Rs,pl,Om,rv,XE=C(()=>{"use strict";er(),Gl(),zs=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),co=[],po=e=>Math.ceil(Number(e)/16)*16,Im=e=>{for(let t=0;t<co.length;t++){let n=co[t];if(e<=n)return n}return Math.ceil(e/16)*16},Sm=1,Rs=()=>Sm++,pl=async(e,t,n,o)=>{let u=po(n),l=e.device.createBuffer({size:u,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let d=e.getCommandEncoder();e.endComputePass(),d.copyBufferToBuffer(t,0,l,0,u),e.flush(),await l.mapAsync(GPUMapMode.READ);let c=l.getMappedRange();if(o){let a=o();return a.set(new Uint8Array(c,0,n)),a}else return new Uint8Array(c.slice(0,n))}finally{l.destroy()}},Om=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of zs)co.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let n=t.buffer,o=t.byteOffset,u=t.byteLength,l=po(u),d=this.storageCache.get(e);if(!d)throw new Error("gpu data for uploading does not exist");if(Number(d.originalSize)!==u)throw new Error(`inconsistent data size. gpu data size=${d.originalSize}, data size=${u}`);if(l===u&&o%4===0)this.backend.device.queue.writeBuffer(d.gpuData.buffer,0,n,o,u);else{let c=new Uint8Array(l);c.set(t),this.backend.device.queue.writeBuffer(d.gpuData.buffer,0,c,0,l)}ve("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let n=this.storageCache.get(e);if(!n)throw new Error("source gpu data for memcpy does not exist");let o=this.storageCache.get(t);if(!o)throw new Error("destination gpu data for memcpy does not exist");if(n.originalSize!==o.originalSize)throw new Error("inconsistent source and destination gpu data size");let u=po(n.originalSize),l=this.backend.getCommandEncoder();this.backend.endComputePass(),l.copyBufferToBuffer(n.gpuData.buffer,0,o.gpuData.buffer,0,u)}registerExternalBuffer(e,t,n){let o;if(n){if(o=n[0],e===n[1])return ve("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${o}, buffer is the same, skip.`),o;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else o=Rs();return this.storageCache.set(o,{gpuData:{id:o,type:0,buffer:e},originalSize:t}),ve("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${o}, registered.`),o}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ve("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=Im(e),o,u=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,l=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(u||l){let c=(u?this.freeBuffers:this.freeUniformBuffers).get(n);c?c.length>0?o=c.pop():o=this.backend.device.createBuffer({size:n,usage:t}):o=this.backend.device.createBuffer({size:n,usage:t})}else o=this.backend.device.createBuffer({size:n,usage:t});let d={id:Rs(),type:0,buffer:o};return this.storageCache.set(d.id,{gpuData:d,originalSize:Number(e)}),ve("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${d.id}`),d}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,n=this.storageCache.get(t);if(!n){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ve("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${n.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(n.gpuData.buffer),n.originalSize}async download(e,t){let n=this.storageCache.get(Number(e));if(!n)throw new Error("data does not exist");await pl(this.backend,n.gpuData.buffer,n.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=zs.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let n=this.freeBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let n=this.freeUniformBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(n=>{n.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ve("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(n=>{n.gpuData.buffer.destroy()}),this.storageCache=new Map)}},rv=(...e)=>new Om(...e)}),Em,Ie,Ue=C(()=>{"use strict";Em=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Ie=e=>new Em(e)}),Pn,ho,Xe,Ke,ie,je,hl,Sn,vr,re,ii,M,ee,nv,Wl,Am,iv,ue=C(()=>{"use strict";ae(),se(),Pn=64,ho=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Xe=(e,t=1)=>{let n=ho(e,t);return typeof n=="string"?n:n[0]},Ke=(e,t=1)=>{let n=ho(e,t);return typeof n=="string"?n:n[1]},ie=(...e)=>{let t=[];return e.forEach(n=>{n.length!==0&&t.push({type:12,data:n},{type:12,data:R.computeStrides(n)})}),t},je=e=>e%4===0?4:e%2===0?2:1,hl=(e="f32",t,n="0")=>!t||t===1?`${e}(${n})`:`vec${t}<${e}>(${n})`,Sn=(e,t,n)=>e==="f32"?n:t===1?`f32(${n})`:`vec${t}<f32>(${n})`,vr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,re=(e,t,n,o)=>e.startsWith("uniforms.")&&n>4?typeof t=="string"?o==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:o==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:n>1?`${e}[${t}]`:e,ii=(e,t,n,o,u)=>{let l=typeof n=="number",d=l?n:n.length,c=[...new Array(d).keys()],a=d<2?"u32":d<=4?`vec${d}<u32>`:`array<u32, ${d}>`,r=ho(t,u),i=typeof r=="string"?r:r[1],s=typeof r=="string"?r:r[0],p={indices:a,value:i,storage:s,tensor:t},h=L=>typeof L=="string"?L:`${L}u`,m={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=l?"uniforms.":"",x=`${b}${e}_shape`,w=`${b}${e}_strides`,y="";for(let L=0;L<d-1;L++)y+=`
    let dim${L} = current / ${re(w,L,d)};
    let rest${L} = current % ${re(w,L,d)};
    indices[${L}] = dim${L};
    current = rest${L};
    `;y+=`indices[${d-1}] = current;`;let T=d<2?"":`
  fn o2i_${e}(offset: u32) -> ${p.indices} {
    var indices: ${p.indices};
    var current = offset;
    ${y}
    return indices;
  }`,I=L=>(m.offsetToIndices=!0,d<2?L:`o2i_${e}(${L})`),O=[];if(d>=2)for(let L=d-1;L>=0;L--)O.push(`${re(w,L,d)} * (indices[${L}])`);let P=d<2?"":`
  fn i2o_${e}(indices: ${p.indices}) -> u32 {
    return ${O.join("+")};
  }`,k=L=>(m.indicesToOffset=!0,d<2?L:`i2o_${e}(${L})`),S=(...L)=>d===0?"0u":`${p.indices}(${L.map(h).join(",")})`,B=(L,Q)=>d<2?`${L}`:`${re(L,Q,d)}`,q=(L,Q,K)=>d<2?`${L}=${K};`:`${re(L,Q,d)}=${K};`,J={},U=(L,Q)=>{m.broadcastedIndicesToOffset=!0;let K=`${Q.name}broadcastedIndicesTo${e}Offset`;if(K in J)return`${K}(${L})`;let G=[];for(let be=d-1;be>=0;be--){let we=Q.indicesGet("outputIndices",be+Q.rank-d);G.push(`${B(w,be)} * (${we} % ${B(x,be)})`)}return J[K]=`fn ${K}(outputIndices: ${Q.type.indices}) -> u32 {
             return ${G.length>0?G.join("+"):"0u"};
           }`,`${K}(${L})`},D=(L,Q)=>(()=>{if(p.storage===p.value)return`${e}[${L}]=${Q};`;if(p.storage==="vec2<u32>"&&p.value==="i32")return`${e}[${L}]=vec2<u32>(u32(${Q}), select(0u, 0xFFFFFFFFu, ${Q} < 0));`;if(p.storage==="vec2<u32>"&&p.value==="u32")return`${e}[${L}]=vec2<u32>(u32(${Q}), 0u);`;if(p.storage==="u32"&&p.value==="vec4<bool>")return`${e}[${L}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${Q}));`;throw new Error(`not supported combination of storage type ${p.storage} and value type ${p.value} yet`)})(),oe=L=>(()=>{if(p.storage===p.value)return`${e}[${L}]`;if(p.storage==="vec2<u32>"&&p.value==="i32")return`i32(${e}[${L}].x)`;if(p.storage==="vec2<u32>"&&p.value==="u32")return`u32(${e}[${L}].x)`;if(p.storage==="u32"&&p.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${L}] & 0xFFu), bool(${e}[${L}] & 0xFF00u), bool(${e}[${L}] & 0xFF0000u), bool(${e}[${L}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${p.storage} and value type ${p.value} yet`)})(),$=d<2?"":`
  fn get_${e}ByIndices(indices: ${p.indices}) -> ${i} {
    return ${oe(`i2o_${e}(indices)`)};
  }`,N=d<2?"":(()=>{let L=c.map(K=>`d${K}: u32`).join(", "),Q=c.map(K=>`d${K}`).join(", ");return`
  fn get_${e}(${L}) -> ${i} {
    return get_${e}ByIndices(${S(Q)});
  }`})(),j=(...L)=>{if(L.length!==d)throw new Error(`indices length must be ${d}`);let Q=L.map(h).join(",");return d===0?oe("0u"):d===1?oe(Q[0]):(m.get=!0,m.getByIndices=!0,m.indicesToOffset=!0,`get_${e}(${Q})`)},X=L=>d<2?oe(L):(m.getByIndices=!0,m.indicesToOffset=!0,`get_${e}ByIndices(${L})`),W=d<2?"":`
  fn set_${e}ByIndices(indices: ${p.indices}, value: ${i}) {
    ${D(`i2o_${e}(indices)`,"value")}
  }`,te=d<2?"":(()=>{let L=c.map(K=>`d${K}: u32`).join(", "),Q=c.map(K=>`d${K}`).join(", ");return`
  fn set_${e}(${L}, value: ${i}) {
    set_${e}ByIndices(${S(Q)}, value);
  }`})();return{impl:()=>{let L=[],Q=!1;return m.offsetToIndices&&(L.push(T),Q=!0),m.indicesToOffset&&(L.push(P),Q=!0),m.broadcastedIndicesToOffset&&(Object.values(J).forEach(K=>L.push(K)),Q=!0),m.set&&(L.push(te),Q=!0),m.setByIndices&&(L.push(W),Q=!0),m.get&&(L.push(N),Q=!0),m.getByIndices&&(L.push($),Q=!0),!l&&Q&&L.unshift(`const ${x} = ${p.indices}(${n.join(",")});`,`const ${w} = ${p.indices}(${R.computeStrides(n).join(",")});`),L.join(`
`)},type:p,offsetToIndices:I,indicesToOffset:k,broadcastedIndicesToOffset:U,indices:S,indicesGet:B,indicesSet:q,set:(...L)=>{if(L.length!==d+1)throw new Error(`indices length must be ${d}`);let Q=L[d];if(typeof Q!="string")throw new Error("value must be string");let K=L.slice(0,d).map(h).join(",");return d===0?D("0u",Q):d===1?D(K[0],Q):(m.set=!0,m.setByIndices=!0,m.indicesToOffset=!0,`set_${e}(${K}, ${Q})`)},setByOffset:D,setByIndices:(L,Q)=>d<2?D(L,Q):(m.setByIndices=!0,m.indicesToOffset=!0,`set_${e}ByIndices(${L}, ${Q});`),get:j,getByOffset:oe,getByIndices:X,usage:o,name:e,strides:w,shape:x,rank:d}},M=(e,t,n,o=1)=>ii(e,t,n,"input",o),ee=(e,t,n,o=1)=>ii(e,t,n,"output",o),nv=(e,t,n)=>ii(e,t,n,"atomicOutput",1),Wl=(e,t,n,o=1)=>ii(e,t,n,"internal",o),Am=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Pn){let t=typeof e=="number"?e:e[0],n=typeof e=="number"?1:e[1],o=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||n>this.limits.maxComputeWorkgroupSizeY||o>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${n}, ${o}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*n*o>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${n}, ${o}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let u=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,l=u?`@builtin(global_invocation_id) global_id : vec3<u32>,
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
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},iv=(e,t)=>new Am(e,t)}),Pm,Ms,km,Dm,Cm,Nm,ht,ov,av,$r=C(()=>{"use strict";ae(),se(),Ue(),ue(),Pm=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Ms=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),km=(e,t)=>R.sortBasedOnPerm(e,Ms(e.length,t)),Dm=(e,t,n,o)=>{let u=`fn perm(i: ${o.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`;for(let l=0;l<t;++l)u+=`a[${e[l]}]=i[${l}];`;return u+="return a;}"},Cm=(e,t)=>{let n=[],o=[];for(let u=0;u<e.length;++u)e[u]!==1&&n.push(e[u]),e[t[u]]!==1&&o.push(t[u]);return{newShape:n,newPerm:o}},Nm=(e,t)=>{let n=0;for(let o=0;o<e.length;++o)if(t[e[o]]!==1){if(e[o]<n)return!1;n=e[o]}return!0},ht=(e,t)=>{let n=e.dataType,o=e.dims.length,u=Ms(o,t),l=km(e.dims,u),d=e.dims,c=l,a=o<2||Nm(u,e.dims),r;if(a)return r=m=>{let b=M("input",n,d,4),x=ee("output",n,c,4);return`
  ${m.registerUniform("output_size","u32").declareVariables(b,x)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let m=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(m/4)}]}},getShaderSource:r};let{newShape:i,newPerm:s}=Cm(e.dims,u),p=R.areEqual(s,[2,3,1]),h=R.areEqual(s,[3,1,2]);if(i.length===2||p||h){d=p?[i[0],i[1]*i[2]]:h?[i[0]*i[1],i[2]]:i,c=[d[1],d[0]];let m=16;return r=b=>{let x=M("a",n,d.length),w=ee("output",n,c.length);return`
  ${b.registerUniform("output_size","u32").declareVariables(x,w)}
  var<workgroup> tile : array<array<${w.type.value}, ${m+1}>, ${m}>;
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
      ${w.setByIndices(`${w.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(c[1]/m),y:Math.ceil(c[0]/m)},programUniforms:[{type:12,data:b},...ie(d,c)]}},getShaderSource:r}}return r=m=>{let b=M("a",n,d.length),x=ee("output",n,c.length);return`
  ${m.registerUniform("output_size","u32").declareVariables(b,x)}

  ${Dm(u,o,b,x)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let m=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...ie(d,c)]}},getShaderSource:r}},ov=(e,t)=>{Pm(e.inputs,t.perm),e.compute(ht(e.inputs[0],t.perm))},av=e=>Ie({perm:e.perm})}),zm,Rm,Mm,Fm,Bm,Lm,jm,Um,Vm,qm,It,sv,uv,lv,dv,cv,pv,hv,fv,mv,gv,ZE=C(()=>{"use strict";ae(),se(),ue(),Hl(),$r(),zm={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Rm={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Mm={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Fm={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Bm=(e,t)=>{let n=[];for(let o=t-e;o<t;++o)n.push(o);return n},Lm=(e,t)=>{let n=[],o=e.length;for(let l=0;l<o;l++)t.indexOf(l)===-1&&n.push(e[l]);let u=t.map(l=>e[l]);return[n,u]},jm=(e,t)=>{let n=e.length+t.length,o=[],u=0;for(let l=0;l<n;l++)t.indexOf(l)===-1?o.push(e[u++]):o.push(1);return o},Um=(e,t)=>{for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0},Vm=(e,t)=>{let n=[];if(!Um(e,t)){for(let o=0;o<t;++o)e.indexOf(o)===-1&&n.push(o);e.forEach(o=>n.push(o))}return n},qm=(e,t,n,o,u,l,d)=>{let c=n[0].dims,a=R.size(l),r=R.size(d),i=M("_A",n[0].dataType,c),s=ee("output",u,l),p=64;a===1&&(p=256);let h=`
          var<workgroup> aBestValues : array<f32, ${p}>;
       `,m=b=>`
        ${b.registerUniform("reduceSize","u32").declareVariables(i,s)}
        ${h}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${b.mainStart(p)}

          let outputIndex = global_idx / ${p};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Mm[o]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${p}) {
           let candidate = f32(${i.getByOffset("offset + k")});
           bestValue = ${zm[o]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${p}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Rm[o]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${s.setByOffset("outputIndex",`${o==="mean"?`${s.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${s.type.storage}(${Fm[o]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${p}`,inputDependencies:["type"]},getShaderSource:m,getRunData:()=>({outputs:[{dims:l,dataType:u}],dispatchGroup:{x:a},programUniforms:[{type:12,data:r}]})}},It=(e,t,n,o)=>{let u=e.inputs.length===1?n:fl(e.inputs,n),l=u.axes;l.length===0&&!u.noopWithEmptyAxes&&(l=e.inputs[0].dims.map((h,m)=>m));let d=R.normalizeAxes(l,e.inputs[0].dims.length),c=d,a=e.inputs[0],r=Vm(c,e.inputs[0].dims.length);r.length>0&&(a=e.compute(ht(e.inputs[0],r),{inputs:[0],outputs:[-1]})[0],c=Bm(c.length,a.dims.length));let[i,s]=Lm(a.dims,c),p=i;u.keepDims&&(p=jm(i,d)),e.compute(qm(t,u.cacheKey,[a],o,e.inputs[0].dataType,p,s),{inputs:[a]})},sv=(e,t)=>{It(e,"ReduceMeanShared",t,"mean")},uv=(e,t)=>{It(e,"ReduceL1Shared",t,"l1")},lv=(e,t)=>{It(e,"ReduceL2Shared",t,"l2")},dv=(e,t)=>{It(e,"ReduceLogSumExpShared",t,"logSumExp")},cv=(e,t)=>{It(e,"ReduceMaxShared",t,"max")},pv=(e,t)=>{It(e,"ReduceMinShared",t,"min")},hv=(e,t)=>{It(e,"ReduceProdShared",t,"prod")},fv=(e,t)=>{It(e,"ReduceSumShared",t,"sum")},mv=(e,t)=>{It(e,"ReduceSumSquareShared",t,"sumSquare")},gv=(e,t)=>{It(e,"ReduceLogSumShared",t,"logSum")}}),St,Gm,No,fl,Ot,Wm,Hm,Km,Xm,Zm,Ym,Jm,Qm,eg,tg,Et,bv,yv,_v,wv,vv,xv,$v,Tv,Iv,Sv,Hl=C(()=>{"use strict";ae(),se(),Ue(),ue(),ZE(),St=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Gm=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],No=(e,t,n,o,u,l,d=!1,c=!1)=>{let a=[],r=n[0].dims,i=r.length,s=R.normalizeAxes(u,i),p=!c&&s.length===0;r.forEach((b,x)=>{p||s.indexOf(x)>=0?d&&a.push(1):a.push(b)});let h=a.length,m=R.size(a);return{name:e,shaderCache:t,getShaderSource:b=>{let x=[],w=M("_A",n[0].dataType,i),y=ee("output",l,h),T=o(w,y,s),I=T[2];for(let O=0,P=0;O<i;O++)p||s.indexOf(O)>=0?(d&&P++,I=`for(var j${O}: u32 = 0; j${O} < ${r[O]}; j${O}++) {
                  ${T[2].includes("last_index")?`let last_index = j${O};`:""}
                  ${w.indicesSet("input_indices",O,`j${O}`)}
                  ${I}
                }`):(x.push(`${w.indicesSet("input_indices",O,y.indicesGet("output_indices",P))};`),P++);return`

        ${b.registerUniform("output_size","u32").declareVariables(w,y)}

        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${w.type.indices};
          let output_indices = ${y.offsetToIndices("global_idx")};

          ${x.join(`
`)}
          ${T[0]}       // init ops for reduce max/min
          ${T[1]}
          ${I}
          ${T[3]}
          ${T.length===4?y.setByOffset("global_idx","value"):T.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:a,dataType:l}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...ie(r,a)]})}},fl=(e,t)=>{let n=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(o=>n.push(Number(o))),Ie({axes:n,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Ot=(e,t,n,o)=>{let u=e.inputs,l=u.length===1?n:fl(u,n);e.compute(No(t,{hint:l.cacheKey,inputDependencies:["rank"]},[u[0]],l.noopWithEmptyAxes&&l.axes.length===0?Gm:o,l.axes,u[0].dataType,l.keepDims,l.noopWithEmptyAxes),{inputs:[0]})},Wm=(e,t)=>{St(e.inputs),Ot(e,"ReduceLogSum",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,"value = log(value);"])},Hm=(e,t)=>{St(e.inputs),Ot(e,"ReduceL1",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += abs(${n.getByIndices("input_indices")});`,""])},Km=(e,t)=>{St(e.inputs),Ot(e,"ReduceL2",t,(n,o)=>[`var t = ${o.type.value}(0); var value = ${o.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Xm=(e,t)=>{St(e.inputs),Ot(e,"ReduceLogSumExp",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += exp(${n.getByIndices("input_indices")});`,"value = log(value);"])},Zm=(e,t)=>{St(e.inputs),Ot(e,"ReduceMax",t,(n,o,u)=>{let l=[];for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(n.indicesSet("input_indices",d,0));return[`${l.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = max(value, ${n.getByIndices("input_indices")});`,""]})},Ym=(e,t)=>{St(e.inputs),Ot(e,"ReduceMean",t,(n,o,u)=>{let l=1;for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&(l*=e.inputs[0].dims[d]);return["var sum = f32(0);","",`sum += f32(${n.getByIndices("input_indices")});`,`let value = ${o.type.value}(sum / ${l});`]})},Jm=(e,t)=>{St(e.inputs),Ot(e,"ReduceMin",t,(n,o,u)=>{let l=[];for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`input_indices[${d}] = 0;`);return[`${l.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = min(value, ${n.getByIndices("input_indices")});`,""]})},Qm=(e,t)=>{St(e.inputs),Ot(e,"ReduceProd",t,(n,o)=>[`var value = ${o.type.storage}(1);`,"",`value *= ${n.getByIndices("input_indices")};`,""])},eg=(e,t)=>{St(e.inputs),Ot(e,"ReduceSum",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,""])},tg=(e,t)=>{St(e.inputs),Ot(e,"ReduceSumSquare",t,(n,o)=>[`var t = ${o.type.value}(0); var value = ${o.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += t * t;`,""])},Et=(e,t,n)=>{if(t.length===0)return n;let o=1,u=1;for(let l=0;l<t.length;l++)t.indexOf(l)===-1?o*=e[l]:u*=e[l];return u<32&&o>1024},bv=(e,t)=>{Et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ym(e,t):sv(e,t)},yv=(e,t)=>{Et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Hm(e,t):uv(e,t)},_v=(e,t)=>{Et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Km(e,t):lv(e,t)},wv=(e,t)=>{Et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Xm(e,t):dv(e,t)},vv=(e,t)=>{Et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Zm(e,t):cv(e,t)},xv=(e,t)=>{Et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Jm(e,t):pv(e,t)},$v=(e,t)=>{Et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Qm(e,t):hv(e,t)},Tv=(e,t)=>{Et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?eg(e,t):fv(e,t)},Iv=(e,t)=>{Et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?tg(e,t):mv(e,t)},Sv=(e,t)=>{Et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Wm(e,t):gv(e,t)}}),Fs,Ov,Ev,ml,YE=C(()=>{"use strict";ae(),Ue(),Hl(),Fs=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Ov=(e,t)=>{Fs(e.inputs);let n=(o,u,l)=>{let d=[];for(let c=0;c<o.rank;c++)(l.indexOf(c)>=0||l.length===0)&&d.push(`input_indices[${c}] = 0;`);return[`${d.join(`
`)}`,`var value = ${o.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${o.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${o.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",u.setByOffset("global_idx","best_index")]};e.compute(No("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},Ev=(e,t)=>{Fs(e.inputs);let n=(o,u,l)=>{let d=[];for(let c=0;c<o.rank;c++)(l.indexOf(c)>=0||l.length===0)&&d.push(`input_indices[${c}] = 0;`);return[`${d.join(`
`)}`,`var value = ${o.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${o.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${o.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",u.setByOffset("global_idx","best_index")]};e.compute(No("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},ml=e=>Ie(e)}),rg,fo,ng,ig,og,Ei,ag,Av,Kl=C(()=>{"use strict";ae(),se(),Gl(),ue(),rg=(e,t)=>{let n=e[0],o=e[1],u=e[2],l=e[3],d=e[4],c=e[5];if(d&&c)throw new Error("Attention cannot have both past and attention_bias");if(n.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let a=n.dims[0],r=n.dims[1],i=n.dims[2];if(u.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(o.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(o.dims[0]!==i)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(u.dims[0]!==o.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let s=u.dims[0]/3,p=s,h=p;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let T of t.qkvHiddenSizes)if(T%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");s=t.qkvHiddenSizes[0],p=t.qkvHiddenSizes[1],h=t.qkvHiddenSizes[2]}let m=r;if(s!==p)throw new Error("qkv_hidden_sizes first element should be same as the second");if(u.dims[0]!==s+p+h)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(d){if(p!==h)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(d.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(d.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(d.dims[1]!==a)throw new Error('Input "past" second dimension must be batch_size');if(d.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(d.dims[4]!==p/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=d.dims[3])}let x=m+b,w=-1,y=0;if(l)throw new Error("Mask not supported");if(d)throw new Error("past is not supported");if(c){if(c.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(c.dims[0]!==a||c.dims[1]!==t.numHeads||c.dims[2]!==r||c.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:a,sequenceLength:r,pastSequenceLength:b,kvSequenceLength:m,totalSequenceLength:x,maxSequenceLength:w,inputHiddenSize:i,hiddenSize:s,vHiddenSize:h,headSize:Math.floor(s/t.numHeads),vHeadSize:Math.floor(h/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:y,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},fo=(e,t,n)=>t&&e?`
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
    `,ng=(e,t,n,o,u,l,d,c)=>{let a=je(d?1:l),r=64,i=l/a;i<r&&(r=32);let s=Math.ceil(l/a/r),p=[{type:12,data:t},{type:12,data:n},{type:12,data:o},{type:12,data:u},{type:12,data:i},{type:12,data:s}],h=Xe(e.dataType,a),m=Ke(1,a),b=["type"];d&&b.push("type"),c&&b.push("type");let x=w=>{let y=ee("x",e.dataType,e.dims,a),T=[y],I=d?M("seq_lens",d.dataType,d.dims):void 0;I&&T.push(I);let O=c?M("total_sequence_length_input",c.dataType,c.dims):void 0;O&&T.push(O);let P=Ke(e.dataType),k=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${r}>;
  var<workgroup> thread_sum: array<f32, ${r}>;
  ${w.registerUniforms(k).declareVariables(...T)}
  ${w.mainStart([r,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${fo(I,O,!1)}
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
        x[offset + i] = ${y.type.value}(${P}(1.0) / ${P}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${m}(x[offset + i]);
        x[offset + i] = ${y.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${d?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${y.type.value}(${P}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${r};${h};${a}`,inputDependencies:b},getShaderSource:x,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:u,z:t*n},programUniforms:p})}},ig=(e,t,n,o,u,l,d,c,a)=>{let r=d+l.kvSequenceLength,i=[l.batchSize,l.numHeads,l.sequenceLength,r],s=e>1&&o,p=l.kvNumHeads?l.kvNumHeads:l.numHeads,h=s?[l.batchSize,p,r,l.headSize]:void 0,m=l.nReps?l.nReps:1,b=l.scale===0?1/Math.sqrt(l.headSize):l.scale,x=je(l.headSize),w=l.headSize/x,y=12,T={x:Math.ceil(r/y),y:Math.ceil(l.sequenceLength/y),z:l.batchSize*l.numHeads},I=[{type:12,data:l.sequenceLength},{type:12,data:w},{type:12,data:r},{type:12,data:l.numHeads},{type:12,data:l.headSize},{type:1,data:b},{type:12,data:d},{type:12,data:l.kvSequenceLength},{type:12,data:m}],O=s&&o&&R.size(o.dims)>0,P=["type","type"];O&&P.push("type"),u&&P.push("type"),c&&P.push("type"),a&&P.push("type");let k=[{dims:i,dataType:t.dataType,gpuDataType:0}];s&&k.push({dims:h,dataType:t.dataType,gpuDataType:0});let S=B=>{let q=M("q",t.dataType,t.dims,x),J=M("key",n.dataType,n.dims,x),U=[q,J];if(O){let W=M("past_key",o.dataType,o.dims,x);U.push(W)}u&&U.push(M("attention_bias",u.dataType,u.dims));let D=c?M("seq_lens",c.dataType,c.dims):void 0;D&&U.push(D);let oe=a?M("total_sequence_length_input",a.dataType,a.dims):void 0;oe&&U.push(oe);let $=ee("output",t.dataType,i),N=[$];s&&N.push(ee("present_key",t.dataType,h,x));let j=Ke(1,x),X=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${y}u;

  var<workgroup> tileQ: array<${q.type.storage}, ${y*y}>;
  var<workgroup> tileK: array<${q.type.storage}, ${y*y}>;
  ${B.registerUniforms(X).declareVariables(...U,...N)}
  ${B.mainStart([y,y,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${m===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${m===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${fo(D,oe,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${O&&s?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${s?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${j}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${O&&s?`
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
          value += ${j}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(x){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${x}`)}})()};
        output[outputIdx] = ${$.type.value} (sum * uniforms.alpha) + ${u?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${x};${u!==void 0};${o!==void 0};${e}`,inputDependencies:P},getRunData:()=>({outputs:k,dispatchGroup:T,programUniforms:I}),getShaderSource:S}},og=(e,t,n,o,u,l,d=void 0,c=void 0)=>{let a=l+u.kvSequenceLength,r=u.nReps?u.nReps:1,i=u.vHiddenSize*r,s=e>1&&o,p=u.kvNumHeads?u.kvNumHeads:u.numHeads,h=s?[u.batchSize,p,a,u.headSize]:void 0,m=[u.batchSize,u.sequenceLength,i],b=12,x={x:Math.ceil(u.vHeadSize/b),y:Math.ceil(u.sequenceLength/b),z:u.batchSize*u.numHeads},w=[{type:12,data:u.sequenceLength},{type:12,data:a},{type:12,data:u.vHeadSize},{type:12,data:u.numHeads},{type:12,data:u.headSize},{type:12,data:i},{type:12,data:l},{type:12,data:u.kvSequenceLength},{type:12,data:r}],y=s&&o&&R.size(o.dims)>0,T=["type","type"];y&&T.push("type"),d&&T.push("type"),c&&T.push("type");let I=[{dims:m,dataType:t.dataType,gpuDataType:0}];s&&I.push({dims:h,dataType:t.dataType,gpuDataType:0});let O=P=>{let k=M("probs",t.dataType,t.dims),S=M("v",n.dataType,n.dims),B=[k,S];y&&B.push(M("past_value",o.dataType,o.dims));let q=d?M("seq_lens",d.dataType,d.dims):void 0;d&&B.push(q);let J=c?M("total_sequence_length_input",c.dataType,c.dims):void 0;c&&B.push(J);let U=[ee("output",t.dataType,m)];s&&U.push(ee("present_value",t.dataType,h));let D=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${k.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${k.type.value}, ${b*b}>;
  ${P.registerUniforms(D).declareVariables(...B,...U)}
  ${P.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${r===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${r===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${fo(q,J,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${y&&s?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${s?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${k.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${y&&s?`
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
  }`};return{name:"AttentionScore",shaderCache:{hint:`${o!==void 0};${e}`,inputDependencies:T},getRunData:()=>({outputs:I,dispatchGroup:x,programUniforms:w}),getShaderSource:O}},Ei=(e,t,n,o,u,l,d,c,a,r,i=void 0,s=void 0)=>{let p=Math.min(e.outputCount,1+(d?1:0)+(c?1:0)),h=p>1?d:void 0,m=p>1?c:void 0,b=p>1?r.pastSequenceLength:0,x=b+r.kvSequenceLength,w=a&&R.size(a.dims)>0?a:void 0,y=[t,n];h&&R.size(h.dims)>0&&y.push(h),w&&y.push(w),i&&y.push(i),s&&y.push(s);let T=e.compute(ig(p,t,n,h,w,r,b,i,s),{inputs:y,outputs:p>1?[-1,1]:[-1]})[0];e.compute(ng(T,r.batchSize,r.numHeads,b,r.sequenceLength,x,i,s),{inputs:i&&s?[T,i,s]:[T],outputs:[]});let I=[T,o];m&&R.size(m.dims)>0&&I.push(m),i&&I.push(i),s&&I.push(s),e.compute(og(p,T,o,m,r,b,i,s),{inputs:I,outputs:p>1?[0,2]:[0]})},ag=(e,t)=>{let n=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],o=t.sequenceLength,u=t.inputHiddenSize,l=t.headSize,d=12,c={x:Math.ceil(t.headSize/d),y:Math.ceil(t.sequenceLength/d),z:t.batchSize*t.numHeads},a=[e.inputs[0],e.inputs[1],e.inputs[2]],r=[{type:12,data:o},{type:12,data:u},{type:12,data:l},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],i=s=>{let p=ee("output_q",a[0].dataType,n),h=ee("output_k",a[0].dataType,n),m=ee("output_v",a[0].dataType,n),b=M("input",a[0].dataType,a[0].dims),x=M("weight",a[1].dataType,a[1].dims),w=M("bias",a[2].dataType,a[2].dims),y=b.type.storage,T=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${d}u;
  var<workgroup> tileInput: array<${y}, ${d*d}>;
  var<workgroup> tileWeightQ: array<${y}, ${d*d}>;
  var<workgroup> tileWeightK: array<${y}, ${d*d}>;
  var<workgroup> tileWeightV: array<${y}, ${d*d}>;
  ${s.registerUniforms(T).declareVariables(b,x,w,p,h,m)}
  ${s.mainStart([d,d,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${y}(0);
    var valueK = ${y}(0);
    var valueV = ${y}(0);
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
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:c,programUniforms:r}),getShaderSource:i},{inputs:a,outputs:[-1,-1,-1]})},Av=(e,t)=>{let n=rg(e.inputs,t),[o,u,l]=ag(e,n);return Ei(e,o,u,l,e.inputs[4],void 0,void 0,void 0,e.inputs[5],n)}}),sg,ug,lg,Pv,JE=C(()=>{"use strict";tt(),ae(),se(),Ue(),ue(),sg=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let n=(o,u,l)=>{let d=u.length;if(d!==o.length)throw new Error(`${l}: num dimensions != ${d}`);u.forEach((c,a)=>{if(c!==o[a])throw new Error(`${l}: dim[${a}] do not match`)})};if(e[0].dims.length>1){let o=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);n(e[1].dims,o,"Invalid input scale"),n(e[2].dims,o,"Invalid input B"),n(e[3].dims,o,"Invalid input mean"),n(e[4].dims,o,"Invalid input var")}else n(e[1].dims,[1],"Invalid input scale"),n(e[2].dims,[1],"Invalid input B"),n(e[3].dims,[1],"Invalid input mean"),n(e[4].dims,[1],"Invalid input var")},ug=(e,t)=>{let{epsilon:n,spatial:o,format:u}=t,l=e[0].dims,d=o?je(l[l.length-1]):1,c=u==="NHWC"&&l.length>1?d:1,a=R.size(l)/d,r=o,i=r?l.length:l,s=M("x",e[0].dataType,e[0].dims,d),p=M("scale",e[1].dataType,e[1].dims,c),h=M("bias",e[2].dataType,e[2].dims,c),m=M("inputMean",e[3].dataType,e[3].dims,c),b=M("inputVar",e[4].dataType,e[4].dims,c),x=ee("y",e[0].dataType,i,d),w=()=>{let T="";if(o)T=`let cOffset = ${l.length===1?"0u":u==="NHWC"?`outputIndices[${l.length-1}] / ${d}`:"outputIndices[1]"};`;else if(u==="NCHW")T=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{T=`var cIndices = ${p.type.indices}(0);
                       cIndices[0] = outputIndices[${l.length-1}];`;for(let I=1;I<p.rank;I++)T+=`cIndices[${I}] = outputIndices[${I}];`;T+=`let cOffset = ${p.indicesToOffset("cIndices")};`}return T},y=T=>`
  const epsilon = ${n};
  ${T.registerUniform("outputSize","u32").declareVariables(s,p,h,m,b,x)}
  ${T.mainStart()}
  ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${x.offsetToIndices(`global_idx * ${d}`)};
    ${w()}
    let scale = ${p.getByOffset("cOffset")};
    let bias = ${h.getByOffset("cOffset")};
    let inputMean = ${m.getByOffset("cOffset")};
    let inputVar = ${b.getByOffset("cOffset")};
    let x = ${s.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${x.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${o}_${d}`,inputDependencies:r?["rank","type","type","type","type"]:void 0},getShaderSource:y,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:r?[{type:12,data:a},...ie(l)]:[{type:12,data:a}]})}},lg=e=>Ie(e),Pv=(e,t)=>{let{inputs:n,outputCount:o}=e,u=lg({...t,outputCount:o});if(le.webgpu.validateInputContent&&sg(n,u),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(ug(n,u))}}),dg,cg,kv,QE=C(()=>{"use strict";se(),ue(),dg=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},cg=e=>{let t=e[0].dims,n=e[0].dims[2],o=R.size(t)/4,u=e[0].dataType,l=M("input",u,t,4),d=M("bias",u,[n],4),c=M("residual",u,t,4),a=ee("output",u,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)}}),getShaderSource:r=>`
  const channels = ${n}u / 4;
  ${r.declareVariables(l,d,c,a)}

  ${r.mainStart()}
    ${r.guardAgainstOutOfBoundsWorkgroupSizes(o)}
    let value = ${l.getByOffset("global_idx")}
      + ${d.getByOffset("global_idx % channels")} + ${c.getByOffset("global_idx")};
    ${a.setByOffset("global_idx","value")}
  }`}},kv=e=>{dg(e.inputs),e.compute(cg(e.inputs))}}),pg,$e,Dv,Cv,Nv,zv,Rv,Mv,Fv,Bv,Lv,hg,jv,Uv,Vv,qv,yi,Gv,Io,Wv,Hv,Kv,Xv,Zv,Yv,Jv,Qv,e2,t2,r2,n2,i2,o2,a2,s2,u2,Bs,l2,gl,bl,d2,c2,p2,fg,mg,h2,Xl=C(()=>{"use strict";ae(),se(),Ue(),ue(),pg=(e,t,n,o,u,l,d)=>{let c=Math.ceil(t/4),a="";typeof u=="string"?a=`${u}(a)`:a=u("a");let r=M("inputData",n,[c],4),i=ee("outputData",o,[c],4),s=[{name:"vec_size",type:"u32"}];return d&&s.push(...d),`
      ${e.registerUniforms(s).declareVariables(r,i)}

  ${l??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${r.getByOffset("global_idx")};
    ${i.setByOffset("global_idx",a)}
  }`},$e=(e,t,n,o,u,l=e.dataType,d,c)=>{let a=[{type:12,data:Math.ceil(R.size(e.dims)/4)}];return d&&a.push(...d),{name:t,shaderCache:{hint:u,inputDependencies:["type"]},getShaderSource:r=>pg(r,R.size(e.dims),e.dataType,l,n,o,c),getRunData:r=>({outputs:[{dims:e.dims,dataType:l}],dispatchGroup:{x:Math.ceil(R.size(r[0].dims)/64/4)},programUniforms:a})}},Dv=e=>{e.compute($e(e.inputs[0],"Abs","abs"))},Cv=e=>{e.compute($e(e.inputs[0],"Acos","acos"))},Nv=e=>{e.compute($e(e.inputs[0],"Acosh","acosh"))},zv=e=>{e.compute($e(e.inputs[0],"Asin","asin"))},Rv=e=>{e.compute($e(e.inputs[0],"Asinh","asinh"))},Mv=e=>{e.compute($e(e.inputs[0],"Atan","atan"))},Fv=e=>{e.compute($e(e.inputs[0],"Atanh","atanh"))},Bv=e=>Ie(e),Lv=(e,t)=>{let n;switch(t.to){case 10:n="vec4<f16>";break;case 1:n="vec4<f32>";break;case 12:n="vec4<u32>";break;case 6:n="vec4<i32>";break;case 9:n="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute($e(e.inputs[0],"Cast",n,void 0,t.cacheKey,t.to))},hg=e=>{let t,n,o=e.length>=2&&e[1].data!==0,u=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=o?e[1].getFloat32Array()[0]:-34028234663852886e22,n=u?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=o?e[1].getUint16Array()[0]:64511,n=u?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Ie({min:t,max:n})},jv=(e,t)=>{let n=t||hg(e.inputs),o=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Clip",u=>`clamp(${u}, vec4<${o}>(uniforms.min), vec4<${o}>(uniforms.max))`,void 0,n.cacheKey,void 0,[{type:e.inputs[0].dataType,data:n.min},{type:e.inputs[0].dataType,data:n.max}],[{name:"min",type:o},{name:"max",type:o}]),{inputs:[0]})},Uv=e=>{e.compute($e(e.inputs[0],"Ceil","ceil"))},Vv=e=>{e.compute($e(e.inputs[0],"Cos","cos"))},qv=e=>{e.compute($e(e.inputs[0],"Cosh","cosh"))},yi=e=>Ie(e),Gv=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Elu",o=>`elu_vf32(${o})`,`
  const elu_alpha_ = ${n}(${t.alpha});

  fn elu_f32(a: ${n}) -> ${n} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${n}>) -> vec4<${n}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Io=(e="f32")=>`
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
}`,Wv=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Erf",n=>`erf_vf32(${n})`,Io(t)))},Hv=e=>{e.compute($e(e.inputs[0],"Exp","exp"))},Kv=e=>{e.compute($e(e.inputs[0],"Floor","floor"))},Xv=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Gelu",n=>`0.5 * ${n} * (1.0 + erf_vf32(${n} * 0.7071067811865475))`,Io(t)))},Zv=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"LeakyRelu",o=>`select(leaky_relu_alpha_ * ${o}, ${o}, ${o} >= vec4<${n}>(0.0))`,`const leaky_relu_alpha_ = ${n}(${t.alpha});`,t.cacheKey))},Yv=e=>{e.compute($e(e.inputs[0],"Not",t=>`!${t}`))},Jv=e=>{e.compute($e(e.inputs[0],"Neg",t=>`-${t}`))},Qv=e=>{e.compute($e(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},e2=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Relu",n=>`select(vec4<${t}>(0.0), ${n}, ${n} > vec4<${t}>(0.0))`))},t2=e=>{e.compute($e(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},r2=e=>Ie(e),n2=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSigmoid",o=>`max(vec4<${n}>(0.0), min(vec4<${n}>(1.0), ${t.alpha} * ${o} + vec4<${n}>(${t.beta})))`,void 0,t.cacheKey))},i2=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSwish",n=>`${n} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${n} + vec4<${t}>(0.5)))`))},o2=e=>{e.compute($e(e.inputs[0],"Sin","sin"))},a2=e=>{e.compute($e(e.inputs[0],"Sinh","sinh"))},s2=e=>{e.compute($e(e.inputs[0],"Sqrt","sqrt"))},u2=e=>{e.compute($e(e.inputs[0],"Tan","tan"))},Bs=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,l2=e=>{e.compute($e(e.inputs[0],"Tanh",Bs))},gl=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Bs("v")};
}
`,bl=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,d2=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"FastGelu",bl,gl(t),void 0,e.inputs[0].dataType))},c2=(e,t)=>{let n=Ke(e.inputs[0].dataType);return e.compute($e(e.inputs[0],"ThresholdedRelu",o=>`select(vec4<${n}>(0.0), ${o}, ${o} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${n}>(${t.alpha});`,t.cacheKey)),0},p2=e=>{e.compute($e(e.inputs[0],"Log","log"))},fg=(e,t)=>`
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
`,mg=e=>`quick_gelu_impl(${e})`,h2=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"QuickGelu",mg,fg(n,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),gg,bg,f2,eA=C(()=>{"use strict";se(),ue(),Xl(),gg=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},bg=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let n=M("input",e[0].dataType,e[0].dims,4),o=M("bias",e[0].dataType,[e[0].dims[2]],4),u=ee("output",e[0].dataType,t,4),l=R.size(t)/4,d=Xe(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)}}),getShaderSource:c=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${c.declareVariables(n,o,u)}

  ${Io(d)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes(l)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${u.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},f2=e=>{gg(e.inputs),e.compute(bg(e.inputs))}}),yg,_g,At,m2,g2,b2,y2,_2,w2,v2,x2,$2,T2,tA=C(()=>{"use strict";ae(),se(),ue(),yg=(e,t,n,o,u,l,d,c,a,r,i,s)=>{let p,h;typeof c=="string"?p=h=(y,T)=>`${c}((${y}),(${T}))`:typeof c=="function"?p=h=c:(p=c.scalar,h=c.vector);let m=ee("outputData",i,o.length,4),b=M("aData",a,t.length,4),x=M("bData",r,n.length,4),w;if(u)if(l){let y=R.size(t)===1,T=R.size(n)===1,I=t.length>0&&t[t.length-1]%4===0,O=n.length>0&&n[n.length-1]%4===0;y||T?w=m.setByOffset("global_idx",h(y?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),T?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):w=`
            let outputIndices = ${m.offsetToIndices("global_idx * 4u")};
            let offsetA = ${b.broadcastedIndicesToOffset("outputIndices",m)};
            let offsetB = ${x.broadcastedIndicesToOffset("outputIndices",m)};
            ${m.setByOffset("global_idx",h(d||I?b.getByOffset("offsetA / 4u"):`${b.type.value}(${b.getByOffset("offsetA / 4u")}[offsetA % 4u])`,d||O?x.getByOffset("offsetB / 4u"):`${x.type.value}(${x.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else w=m.setByOffset("global_idx",h(b.getByOffset("global_idx"),x.getByOffset("global_idx")));else{if(!l)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let y=(T,I,O="")=>{let P=`aData[indexA${I}][componentA${I}]`,k=`bData[indexB${I}][componentB${I}]`;return`
            let outputIndices${I} = ${m.offsetToIndices(`global_idx * 4u + ${I}u`)};
            let offsetA${I} = ${b.broadcastedIndicesToOffset(`outputIndices${I}`,m)};
            let offsetB${I} = ${x.broadcastedIndicesToOffset(`outputIndices${I}`,m)};
            let indexA${I} = offsetA${I} / 4u;
            let indexB${I} = offsetB${I} / 4u;
            let componentA${I} = offsetA${I} % 4u;
            let componentB${I} = offsetB${I} % 4u;
            ${T}[${I}] = ${O}(${p(P,k)});
          `};i===9?w=`
            var data = vec4<u32>(0);
            ${y("data",0,"u32")}
            ${y("data",1,"u32")}
            ${y("data",2,"u32")}
            ${y("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:w=`
            ${y("outputData[global_idx]",0)}
            ${y("outputData[global_idx]",1)}
            ${y("outputData[global_idx]",2)}
            ${y("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(b,x,m)}

        ${s??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${w}
      }`},_g=(e,t,n,o,u,l,d=n.dataType)=>{let c=n.dims.map(Number),a=o.dims.map(Number),r=!R.areEqual(c,a),i=c,s=R.size(c),p=!1,h=!1,m=[r];if(r){let b=An.calcShape(c,a,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");i=b.slice(),s=R.size(i);let x=R.size(c)===1,w=R.size(a)===1,y=c.length>0&&c[c.length-1]%4===0,T=a.length>0&&a[a.length-1]%4===0;m.push(x),m.push(w),m.push(y),m.push(T);let I=1;for(let O=1;O<i.length;O++){let P=c[c.length-O],k=a[a.length-O];if(P===k)I*=P;else break}I%4===0?(h=!0,p=!0):(x||w||y||T)&&(p=!0)}else p=!0;return m.push(p),{name:e,shaderCache:{hint:t+m.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>yg(b,c,a,i,p,r,h,u,n.dataType,o.dataType,d,l),getRunData:()=>({outputs:[{dims:i,dataType:d}],dispatchGroup:{x:Math.ceil(s/64/4)},programUniforms:[{type:12,data:Math.ceil(R.size(i)/4)},...ie(c,a,i)]})}},At=(e,t,n,o,u,l)=>{e.compute(_g(t,u??"",e.inputs[0],e.inputs[1],n,o,l))},m2=e=>{At(e,"Add",(t,n)=>`${t}+${n}`)},g2=e=>{At(e,"Div",(t,n)=>`${t}/${n}`)},b2=e=>{At(e,"Equal",{scalar:(t,n)=>`u32(${t}==${n})`,vector:(t,n)=>`vec4<u32>(${t}==${n})`},void 0,void 0,9)},y2=e=>{At(e,"Mul",(t,n)=>`${t}*${n}`)},_2=e=>{let t=M("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;At(e,"Pow",{scalar:(n,o)=>`pow_custom(${n},${o})`,vector:(n,o)=>`pow_vector_custom(${n},${o})`},`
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
      `)},w2=e=>{At(e,"Sub",(t,n)=>`${t}-${n}`)},v2=e=>{At(e,"Greater",{scalar:(t,n)=>`u32(${t}>${n})`,vector:(t,n)=>`vec4<u32>(${t}>${n})`},void 0,void 0,9)},x2=e=>{At(e,"Less",{scalar:(t,n)=>`u32(${t}<${n})`,vector:(t,n)=>`vec4<u32>(${t}<${n})`},void 0,void 0,9)},$2=e=>{At(e,"GreaterOrEqual",{scalar:(t,n)=>`u32(${t}>=${n})`,vector:(t,n)=>`vec4<u32>(${t}>=${n})`},void 0,void 0,9)},T2=e=>{At(e,"LessOrEqual",{scalar:(t,n)=>`u32(${t}<=${n})`,vector:(t,n)=>`vec4<u32>(${t}<=${n})`},void 0,void 0,9)}}),wg,vg,xg,$g,I2,S2,rA=C(()=>{"use strict";ae(),se(),Ue(),ue(),wg=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let n=0,o=e[n],u=o.dataType,l=o.dims.length;e.forEach((d,c)=>{if(c!==n){if(d.dataType!==u)throw new Error("input tensors should be one type");if(d.dims.length!==l)throw new Error("input tensors should have the same shape");d.dims.forEach((a,r)=>{if(r!==t&&a!==o.dims[r])throw new Error("non concat dimensions must match")})}})},vg=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,xg=(e,t)=>{let n=e.length,o=[];for(let u=0;u<n;++u){let l=t.setByOffset("global_idx",e[u].getByIndices("indices"));n===1?o.push(l):u===0?o.push(`if (inputIndex == ${u}u) { ${l} }`):u===n-1?o.push(`else { ${l} }`):o.push(`else if (inputIndex == ${u}) { ${l} }`)}return o.join(`
`)},$g=(e,t,n,o)=>{let u=R.size(n),l=new Array(e.length),d=new Array(e.length),c=0,a=[],r=[],i=[{type:12,data:u}];for(let b=0;b<e.length;++b)c+=e[b].dims[t],l[b]=c,r.push(e[b].dims.length),d[b]=M(`input${b}`,o,r[b]),a.push("rank"),i.push({type:12,data:l[b]});for(let b=0;b<e.length;++b)i.push(...ie(e[b].dims));i.push(...ie(n));let s=ee("output",o,n.length),p=s.indicesGet("indices",t),h=Array.from(Array(l.length).keys()).map(b=>`uniforms.sizeInConcatAxis${b}`).join(","),m=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)b.registerUniform(`sizeInConcatAxis${x}`,"u32");return b.declareVariables(...d,s)})()}

  ${vg(l.length,h)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${s.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${p});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${l.length}u>(${h});
      ${p} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${xg(d,s)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:n,dataType:o}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:i}),getShaderSource:m}},I2=(e,t)=>{let n=e.inputs,o=n[0].dims,u=R.normalizeAxis(t.axis,o.length);wg(n,u);let l=o.slice();l[u]=n.reduce((c,a)=>c+(a.dims.length>u?a.dims[u]:0),0);let d=n.filter(c=>R.size(c.dims)>0);e.compute($g(d,u,l,n[0].dataType),{inputs:d})},S2=e=>Ie({axis:e.axis})}),on,an,sn,Zl,cn=C(()=>{"use strict";ae(),se(),on=(e,t,n="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${n}(uniforms.clip_min)), ${t}(${n}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${n}(uniforms.alpha) * value + ${n}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${n}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},an=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},sn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Zl=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[n,o]=e?.activation_params||[.2,.5];return{activation:t,alpha:n,beta:o}}else if(t==="Clip"){let[n,o]=e?.activation_params||[Y1,J1];return{activation:t,clipMax:o,clipMin:n}}else if(t==="LeakyRelu"){let[n]=e?.activation_params||[.01];return{activation:t,alpha:n}}return{activation:t}}}),Je,O2,Yl=C(()=>{"use strict";Je=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},O2=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),E2,nA=C(()=>{"use strict";E2=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Ti,Jl,Ql=C(()=>{"use strict";ae(),se(),ue(),cn(),Ti=(e,t,n,o,u)=>{let l=o-n;return`
      ${Array.from({length:n}).map((d,c)=>`
      if (${re(t.shape,c,t.rank)} != 1) {
        ${t.indicesSet(e,c,re(u,c+l,o))}
      } else {
        ${t.indicesSet(e,c,0)}
      }`).join("")}
`},Jl=(e,t,n,o,u=!1,l)=>{let d=e[0].dims,c=e[1].dims,a=d[d.length-2],r=c[c.length-1],i=d[d.length-1],s=je(r),p=je(i),h=je(a),m=R.size(n)/s/h,b=e.length>2,x=o?o.slice(0,-2):n.slice(0,-2),w=[R.size(x),a,r],y=[{type:12,data:m},{type:12,data:a},{type:12,data:r},{type:12,data:i}];an(t,y),y.push(...ie(x,d,c)),b&&y.push(...ie(e[2].dims)),y.push(...ie(w));let T=I=>{let O=Wl("batch_dims",e[0].dataType,x.length),P=M("a",e[0].dataType,d.length,p),k=M("b",e[1].dataType,c.length,s),S=ee("output",e[0].dataType,w.length,s),B=Xe(S.type.tensor),q=on(t,S.type.value,B),J=[P,k],U="";if(b){let $=u?s:1;J.push(M("bias",e[2].dataType,e[2].dims.length,$)),U=`${u?`value += bias[col / ${$}];`:`value += ${S.type.value}(bias[row + i]);`}`}let D=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];sn(t,D);let oe=()=>{let $=`var a_data: ${P.type.value};`;for(let N=0;N<p;N++)$+=`
              let b_data${N} = b[(b_offset + (k + ${N}) * uniforms.N + col) / ${s}];`;for(let N=0;N<h;N++){$+=`a_data = a[(a_offset + (row + ${N}) * uniforms.K + k) / ${p}];`;for(let j=0;j<p;j++)$+=`
            values[${N}] = fma(${k.type.value}(a_data${p===1?"":`[${j}]`}), b_data${j}, values[${N}]);
`}return $};return`
  ${I.registerUniforms(D).registerInternalVariables(O).declareVariables(...J,S)}
  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${s})) * ${s};
    var index1 = global_idx / (uniforms.N / ${s});
    let stride1 = uniforms.M / ${h};
    let row = (index1 % stride1) * ${h};
    let batch = index1 / stride1;

    ${n.length===2?"":`let batch_indices = ${O.offsetToIndices("batch")};`}

    var a_indices: ${P.type.indices};
    ${Ti("a_indices",P,P.rank-2,O.rank,"batch_indices")}
    ${P.indicesSet("a_indices",P.rank-2,0)}
    ${P.indicesSet("a_indices",P.rank-1,0)}
    let a_offset = ${P.indicesToOffset("a_indices")};

    var b_indices: ${k.type.indices};
    ${Ti("b_indices",k,k.rank-2,O.rank,"batch_indices")}
    ${k.indicesSet("b_indices",k.rank-2,0)}
    ${k.indicesSet("b_indices",k.rank-1,0)}
    let b_offset = ${k.indicesToOffset("b_indices")};
    var values: array<${S.type.value}, ${h}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${p}) {
      ${oe()}
    }
    for (var i = 0u; i < ${h}u; i++) {
      var value = values[i];
      ${U}
      ${q}
      let cur_indices = ${S.type.indices}(batch, row + i, col);
      let offset = ${S.indicesToOffset("cur_indices")};
      ${S.setByOffset(`offset / ${s}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${s};${p};${h};${u}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:l?l(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:y}),getShaderSource:T}}}),Tg,Ig,yl,Ls,Sg,_l,Og,zo,ed=C(()=>{"use strict";ae(),se(),ue(),cn(),Ql(),Yl(),Tg=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Ig=(e,t)=>e?`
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
        }`,yl=(e,t,n="f32",o,u=!1,l=32,d=!1,c=32)=>{let a=t[1]*e[1],r=t[0]*e[0],i=u?a:l,s=u?l:a,p=i/t[0],h=l/t[1];if(!((u&&p===4&&e[1]===4||!u&&(p===3||p===4))&&i%t[0]===0&&l%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${u} is true, innerElementSize ${p} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${p} must be 3 or 4.
  tileAWidth ${i} must be divisible by workgroupSize[0]${t[0]}. tileInner ${l} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${p}<${n}>, ${i/p}>, ${s}>;
var<workgroup> mm_Bsub: array<array<vec4<${n}>, ${r/e[0]}>, ${l}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${p};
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

  let num_tiles = ${d?`${Math.ceil(c/l)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${d?`i32(globalId.z) * ${c}`:"0"};

  var acc: array<vec4<${n}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${h};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Tg(u,o)}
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
          ${p===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Ig(u,p)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Ls=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Sg=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",_l=(e,t,n="f32",o,u=!1,l=32,d=!1,c=32,a=!1)=>{let r=e[1]*t[1],i=e[0]*t[0],s=u?r:l,p=u?l:r;if(!(p%t[1]===0&&s%t[0]===0&&l%t[1]===0))throw new Error(`tileAHight ${p} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${s} must be divisible by workgroupSize[0]${t[0]}, tileInner ${l} must be divisible by workgroupSize[1]${t[1]}`);let h=p/t[1],m=s/t[0],b=l/t[1],x=a?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${r};
    let globalColStart = i32(workgroupId.x) * ${i};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${p}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${s}; inputCol = inputCol + ${t[0]}) {
          ${Ls(u,o)}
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
      ${Ls(u,o)}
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
      ${Sg(u)}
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
  var<workgroup> mm_Asub : array<array<${n}, ${s}>, ${p}>;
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
    let num_tiles = ${d?`${Math.ceil(c/l)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${d?`i32(globalId.z) * ${c}`:"0"};

    var acc : array<array<${n}, colPerThread>, rowPerThread>;
    ${x}
  }
`},Og=(e,t,n,o,u=!1)=>{let[l,d,c,a]=o,r=Xe(o[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${l.type.indices}) -> ${Je(e,r)} {
      var value = ${Je(e,r)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${d.type.indices};
        ${Ti("aIndices",d,d.rank-2,l.rank,"batchIndices")}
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
        var bIndices: ${c.type.indices};
        ${Ti("bIndices",c,c.rank-2,l.rank,"batchIndices")}
        ${c.indicesSet("bIndices",c.rank-2,"u32(row)")}
        ${c.indicesSet("bIndices",c.rank-1,"u32(colIn)")}
        value = ${c.getByIndices("bIndices")};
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
    `},zo=(e,t,n,o,u=!1,l)=>{let d=e[0].dims,c=e[1].dims,a=d.slice(0,-2),r=c.slice(0,-2),i=o?o.slice(0,-2):n.slice(0,-2),s=R.size(i),p=d[d.length-2],h=d[d.length-1],m=c[c.length-1],b=h%4===0&&m%4===0,x=p<=8?[4,1,1]:[4,4,1],w=[8,8,1],y=[Math.ceil(m/w[0]/x[0]),Math.ceil(p/w[1]/x[1]),Math.ceil(s/w[2]/x[2])],T=b?4:1,I=[...a,p,h/T],O=I.length,P=[...r,h,m/T],k=P.length,S=[s,p,m/T],B=[{type:6,data:p},{type:6,data:m},{type:6,data:h}];an(t,B),B.push(...ie(i,I,P));let q=["rank","rank"],J=e.length>2;J&&(B.push(...ie(e[2].dims)),q.push("rank")),B.push(...ie(S));let U=D=>{let oe=i.length,$=Wl("batchDims",e[0].dataType,oe,1),N=Xe(e[0].dataType),j=M("a",e[0].dataType,O,T),X=M("b",e[1].dataType,k,T),W=ee("result",e[0].dataType,S.length,T),te=[j,X];if(J){let be=u?T:1;te.push(M("bias",e[2].dataType,e[2].dims.length,be))}let L=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];sn(t,L);let Q=Xe(W.type.tensor),K=on(t,W.type.value,Q),G=Og(T,J,K,[$,j,X,W],u);return`
  ${D.registerUniforms(L).registerInternalVariables($).declareVariables(...te,W)}
  ${G}
  ${b?yl(x,w,N,$):_l(x,w,N,$)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${b};${u}`,inputDependencies:q},getRunData:()=>({outputs:[{dims:l?l(n):n,dataType:e[0].dataType}],dispatchGroup:{x:y[0],y:y[1],z:y[2]},programUniforms:B}),getShaderSource:U}}}),Eg,A2,iA=C(()=>{"use strict";ae(),er(),ue(),cn(),Yl(),nA(),ed(),Eg=(e,t,n,o,u=!1,l,d=4,c=4,a=4,r="f32")=>{let i=B=>{switch(B){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${r}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${B} is not supported.`)}},s=B=>{switch(B){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${B} is not supported.`)}},p=e?`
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
    `,m=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",b=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",x=e?"row":"col",w=e?"col":"row",y=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${x} / outWidth;
    let outCol = ${x} % outWidth;

    let WRow = ${w} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${w} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${w} % inChannels;
    var resData = ${Je(d,r)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${m} && xCol >= 0 && xCol < ${b}) {
      ${p}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${i(d)}
    }
    return resData;`,T=e?t&&o?`
    let col = colIn * ${d};
    ${y}`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${y}
    }
    return ${Je(d,r)}(0.0);`:o&&n?`
    let col = colIn * ${d};
    ${y}`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${y}
    }
    return ${Je(d,r)}(0.0);`,I=e?o&&n?s(c):`
    let col = colIn * ${c};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${s(c)}
    }
    return ${Je(c,r)}(0.0);`:`
    let col = colIn * ${c};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${s(c)}
    }
    return ${Je(c,r)}(0.0);`,O=Je(a,r),P=Je(e?d:c,r),k=Je(e?c:d,r),S=on(l,O,r);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${P} {
      ${e?T:I}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${k} {
      ${e?I:T}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${O}) {
      let col = colIn * ${a};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${h}
      ${O2(u)}
      ${S}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},A2=(e,t,n,o,u,l,d,c,a)=>{let r=t.format==="NHWC",i=r?e[0].dims[3]:e[0].dims[1],s=n[0],p=r?n[2]:n[3],h=r?n[1]:n[2],m=r?n[3]:n[1],b=r&&(i%4===0||i%3===0)&&m%4===0,x=r?m:p*h,w=r?p*h:m,y=[8,8,1],T=o<=8?[4,1,1]:[4,4,1],I=[Math.ceil(x/y[0]/T[0]),Math.ceil(w/y[1]/T[1]),Math.ceil(s/y[2]/T[2])];ve("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${I}`);let O=b?r&&i%4!==0?3:4:1,P=y[1]*T[1],k=y[0]*T[0],S=Math.max(y[0]*O,y[1]),B=o%P===0,q=u%k===0,J=l%S===0,U=b?[O,4,4]:[1,1,1],D=[{type:6,data:o},{type:6,data:u},{type:6,data:l},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];an(t,D),D.push(...ie(e[0].dims,e[1].dims));let oe=["rank","rank"];d&&(D.push(...ie(e[2].dims)),oe.push("rank")),D.push(...ie(n));let $=N=>{let j=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];sn(t,j);let X=b?4:1,W=Xe(e[0].dataType),te=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${W}>`:W}) {
        result[flatIndex] = ${b?`vec4<${W}>`:W}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${W}>`:W}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,L=M("x",e[0].dataType,e[0].dims.length,O===3?1:O),Q=M("w",e[1].dataType,e[1].dims.length,X),K=[L,Q],G=ee("result",e[0].dataType,n.length,X);if(d){let be=M("bias",e[2].dataType,e[2].dims.length,X);K.push(be),te+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${W}>`:W} {
          return bias[coords.${r?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${E2("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${N.registerUniforms(j).declareVariables(...K,G)}
        ${te}
        ${Eg(r,B,q,J,d,t,U[0],U[1],U[2],W)}
        ${b?yl(T,y,W,void 0,!r,S):_l(T,y,W,void 0,!r,S,!1,void 0,c)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${O};${b};${B};${q};${J};${P};${k};${S}`,inputDependencies:oe},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:I[0],y:I[1],z:I[2]},programUniforms:D}),getShaderSource:$}}}),Ag,js,oi,Pg,Us,kg,P2,k2,oA=C(()=>{"use strict";ae(),er(),se(),ue(),cn(),Yl(),Ag=e=>{let t=1;for(let n=0;n<e.length;n++)t*=e[n];return t},js=e=>typeof e=="number"?[e,e,e]:e,oi=(e,t)=>t<=1?e:e+(e-1)*(t-1),Pg=(e,t,n,o=1)=>{let u=oi(t,o);return Math.floor((e[0]*(n-1)-n+u)/2)},Us=(e,t,n,o,u)=>{u==null&&(u=Pg(e,t[0],o[0]));let l=[0,0,0,n];for(let d=0;d<3;d++)e[d]+2*u>=t[d]&&(l[d]=Math.trunc((e[d]-t[d]+2*u)/o[d]+1));return l},kg=(e,t,n,o,u,l,d,c,a,r)=>{let i,s,p,h;if(e==="VALID"&&(e=0),typeof e=="number"){i={top:e,bottom:e,left:e,right:e,front:e,back:e};let m=Us([t,n,o,1],[c,a,r],1,[u,l,d],e);s=m[0],p=m[1],h=m[2]}else if(Array.isArray(e)){if(!e.every((b,x,w)=>b===w[0]))throw Error(`Unsupported padding parameter: ${e}`);i={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let m=Us([t,n,o,1],[c,a,r],1,[u,l,d],e[0]);s=m[0],p=m[1],h=m[2]}else if(e==="SAME_UPPER"){s=Math.ceil(t/u),p=Math.ceil(n/l),h=Math.ceil(o/d);let m=(s-1)*u+c-t,b=(p-1)*l+a-n,x=(h-1)*d+r-o,w=Math.floor(m/2),y=m-w,T=Math.floor(b/2),I=b-T,O=Math.floor(x/2),P=x-O;i={top:T,bottom:I,left:O,right:P,front:w,back:y}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:i,outDepth:s,outHeight:p,outWidth:h}},P2=(e,t,n,o,u,l=!1,d="channelsLast")=>{let c,a,r,i,s;if(d==="channelsLast")[c,a,r,i,s]=e;else if(d==="channelsFirst")[c,s,a,r,i]=e;else throw new Error(`Unknown dataFormat ${d}`);let[p,,h,m,b]=t,[x,w,y]=js(n),[T,I,O]=js(o),P=oi(h,T),k=oi(m,I),S=oi(b,O),{padInfo:B,outDepth:q,outHeight:J,outWidth:U}=kg(u,a,r,i,x,w,y,P,k,S),D=l?p*s:p,oe=[0,0,0,0,0];return d==="channelsFirst"?oe=[c,D,q,J,U]:d==="channelsLast"&&(oe=[c,q,J,U,D]),{batchSize:c,dataFormat:d,inDepth:a,inHeight:r,inWidth:i,inChannels:s,outDepth:q,outHeight:J,outWidth:U,outChannels:D,padInfo:B,strideDepth:x,strideHeight:w,strideWidth:y,filterDepth:h,filterHeight:m,filterWidth:b,effectiveFilterDepth:P,effectiveFilterHeight:k,effectiveFilterWidth:S,dilationDepth:T,dilationHeight:I,dilationWidth:O,inShape:e,outShape:oe,filterShape:t}},k2=(e,t,n,o,u,l)=>{let d=l==="channelsLast",c=d?e[0].dims[3]:e[0].dims[1],a=!1,r=[64,1,1],i={x:n.map((y,T)=>T)},s=[Math.ceil(Ag(i.x.map(y=>n[y]))/r[0]),1,1];ve("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${s}`);let p=a?d&&c%4!==0?3:4:1,h=R.size(n),m=[{type:12,data:h},{type:12,data:o},{type:12,data:u},{type:12,data:t.strides},{type:12,data:t.dilations}];an(t,m),m.push(...ie(e[0].dims,e[1].dims));let b=["rank","rank"],x=e.length===3;x&&(m.push(...ie(e[2].dims)),b.push("rank")),m.push(...ie(n));let w=y=>{let T=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:o.length},{name:"pads",type:"u32",length:u.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];sn(t,T);let I=a?4:1,O=Xe(e[0].dataType),P=M("x",e[0].dataType,e[0].dims.length,p===3?1:p),k=M("W",e[1].dataType,e[1].dims.length,I),S=[P,k],B=ee("result",e[0].dataType,n.length,I),q="";if(x){let D=M("bias",e[2].dataType,e[2].dims.length,I);S.push(D),q+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${a?`vec4<${O}>`:O} {
          return bias[${d?re("coords",4,5):re("coords",1,5)}${a?"/ 4":""}];
        }`}let J=Je(p,O),U=on(t,J,O);return`
            ${q}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${O} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${P.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${O} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${k.getByIndices("aIndices")};
            }
          ${y.registerUniforms(T).declareVariables(...S,B)}
          ${y.mainStart()}
          ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${B.offsetToIndices("global_idx")};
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

              var value = ${O}(0);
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
                      ${d?`let xValues = vec4<${O}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${O}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${O}>(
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
                      ${d?`let xValues = vec2<${O}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${O}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${O}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${d?`let xValues = vec3<${O}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${O}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${O}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${x?"value = value + getBiasByOutputCoords(coords)":""};
              ${U}
              result[global_idx] = ${O}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${d};${p};${x}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:s[0],y:s[1],z:s[2]},programUniforms:m}),getShaderSource:w}}}),D2,C2,aA=C(()=>{"use strict";ae(),se(),ue(),cn(),D2=(e,t,n,o)=>{let u=e.length>2,l=u?"value += b[output_channel];":"",d=e[0].dims,c=e[1].dims,a=t.format==="NHWC",r=a?n[3]:n[1],i=r/t.group,s=a&&i>=4?je(r):1,p=R.size(n)/s,h=[{type:12,data:p},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:i}];an(t,h),h.push(...ie(d,[c[0],c[1],c[2],c[3]/s]));let m=u?["rank","rank","rank"]:["rank","rank"];h.push(...ie([n[0],n[1],n[2],n[3]/s]));let b=x=>{let w=ee("output",e[0].dataType,n.length,s),y=Xe(w.type.tensor),T=on(t,w.type.value,y),I=M("x",e[0].dataType,d.length),O=M("w",e[1].dataType,c.length,s),P=[I,O];u&&P.push(M("b",e[2].dataType,e[2].dims,s));let k=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];sn(t,k);let S=a?`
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
            let xVal = ${I.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${O.get("wHeight","wWidth","wInChannel","output_channel")};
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

            let xVal = ${I.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${O.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${x.registerUniforms(k).declareVariables(...P,w)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${w.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${a?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${a?1:2}], outputIndices[${a?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${s} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${a?2:1}];

    var value: ${w.type.value} = ${w.type.value}(0);
    ${S}
    ${l}
    ${T}
    ${w.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${s}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:o?o(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:h}),getShaderSource:b}},C2=(e,t,n,o)=>{let u=e.length>2,l=je(n[3]),d=je(n[2]),c=R.size(n)/l/d,a=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/l],r=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/l],i=[n[0],n[1],n[2],n[3]/l],s=[{type:12,data:c},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];an(t,s),s.push(...ie(a,r,i));let p=(d-1)*t.strides[1]+r[1],h=m=>{let b=ee("output",e[0].dataType,i.length,l),x=Xe(b.type.tensor),w=on(t,b.type.value,x),y=M("x",e[0].dataType,a.length,l),T=M("w",e[1].dataType,r.length,l),I=[y,T];u&&I.push(M("b",e[2].dataType,e[2].dims,l));let O=u?"value += b[output_channel];":"",P=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return sn(t,P),`
  ${m.registerUniforms(P).declareVariables(...I,b)}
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

    var x_vals: array<${y.type.value}, ${p}>;
    var values: array<${b.type.value}, ${d}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${r[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${p}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${y.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${y.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${r[1]}; w_width++) {
          let w_val = ${T.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${d}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${d}u; i++) {
      var value = values[i];
      ${O}
      ${w}
      ${b.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${l};${d};${p};${r[0]};${r[1]}`,inputDependencies:u?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:o?o(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:s}),getShaderSource:h}}}),Dg,mo,Cg,go,wl,Vs,Ng,zg,vl,sA=C(()=>{"use strict";se(),iA(),oA(),ed(),aA(),cn(),Ql(),$r(),Dg=(e,t,n,o,u,l)=>{let d=e[0],c=e.slice(l?1:2,l?3:4),a=c.length,r=t[0],i=t.slice(2).map((p,h)=>p+(p-1)*(n[h]-1)),s=c.map((p,h)=>p+o[h]+o[h+a]).map((p,h)=>Math.floor((p-i[h]+u[h])/u[h]));return s.splice(0,0,d),s.splice(l?3:1,0,r),s},mo=[2,3,1,0],Cg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],o=e[1].dims[1]*t.group;if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},go=(e,t)=>{let n=e.kernelShape.slice();n.length<t[1].dims.length-2&&n.push(...Array(t[1].dims.length-2-n.length).fill(0));for(let l=2;l<t[1].dims.length;++l)n[l-2]===0&&(n[l-2]=t[1].dims[l]);let o=e.pads.slice();Co.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,o,e.format==="NHWC",e.autoPad);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:o}),u},wl=e=>{let t=Zl(e),n=e.format,o=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],u=e.dilations,l=e.group,d=e.kernel_shape,c=e.pads,a=e.strides,r=e.w_is_const();return{autoPad:o,format:n,dilations:u,group:l,kernelShape:d,pads:c,strides:a,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},Vs=(e,t,n,o)=>{let u=n.format==="NHWC",l=Dg(t[0].dims,t[1].dims,n.dilations,n.pads,n.strides,u);if(n.group!==1){let P=[t[0]];if(u){let k=e.kernelCustomData.wT??e.compute(ht(t[1],mo),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=k),P.push(k)}else P.push(t[1]);t.length===3&&P.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&u&&t[1].dims[0]===n.group&&t[1].dims[1]===1&&n.dilations[0]===1&&n.dilations[1]===1?e.compute(C2(P,n,l,o),{inputs:P}):e.compute(D2(P,n,l,o),{inputs:P});return}let d=t.length===3,c=t[0].dims[u?1:2],a=t[0].dims[u?2:3],r=t[0].dims[u?3:1],i=t[1].dims[2],s=t[1].dims[3],p=l[u?1:2],h=l[u?2:3],m=l[u?3:1],b=u&&i===c&&s===a&&n.pads[0]===0&&n.pads[1]===0;if(b||i===1&&s===1&&n.dilations[0]===1&&n.dilations[1]===1&&n.strides[0]===1&&n.strides[1]===1&&n.pads[0]===0&&n.pads[1]===0){let P=l[0],k,S,B,q=[];if(u){let D=e.kernelCustomData.wT??e.compute(ht(t[1],mo),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];if(n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=D),b){let oe=c*a*r;k=t[0].reshape([1,P,oe]),S=D.reshape([1,oe,m]),B=[1,P,m]}else k=t[0].reshape([P,c*a,r]),S=D.reshape([1,r,m]),B=[P,p*h,m];q.push(k),q.push(S)}else k=t[0].reshape([P,r,c*a]),S=t[1].reshape([1,m,r]),B=[P,m,p*h],q.push(S),q.push(k);d&&q.push(t[2]);let J=B[2],U=q[0].dims[q[0].dims.length-1];J<8&&U<8?e.compute(Jl(q,n,l,B,u,o),{inputs:q}):e.compute(zo(q,n,l,B,u,o),{inputs:q});return}let x=!0,w=e.kernelCustomData.wT??e.compute(ht(t[1],mo),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=w);let y=[t[0],w];d&&y.push(t[2]);let T=u?p*h:m,I=u?m:p*h,O=i*s*r;e.compute(A2(y,n,l,T,I,O,d,x,o),{inputs:y})},Ng=(e,t)=>{let n=t.format==="NHWC",o=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&o.push(e.inputs[2]);let u=[0,t.pads[0],0,t.pads[1]],l=[1].concat(t.strides),d=[1].concat(t.dilations),c=[1].concat(t.kernelShape),a=go({...t,pads:u,strides:l,dilations:d,kernelShape:c},o);Vs(e,o,a,r=>n?[r[0],r[2],r[3]]:[r[0],r[1],r[3]])},zg=(e,t,n)=>{let o=n.format==="NHWC"?"channelsLast":"channelsFirst",u=go(n,t),l=n.autoPad==="NOTSET"?n.pads:n.autoPad,d=P2(t[0].dims,t[1].dims,n.strides,n.dilations,l,!1,o);e.compute(k2(t,u,d.outShape,[d.filterDepth,d.filterHeight,d.filterWidth],[d.padInfo.front,d.padInfo.top,d.padInfo.left],o))},vl=(e,t)=>{if(Cg(e.inputs,t),e.inputs[0].dims.length===3)Ng(e,t);else if(e.inputs[0].dims.length===5)zg(e,e.inputs,t);else{let n=go(t,e.inputs);Vs(e,e.inputs,n)}}}),N2,uA=C(()=>{"use strict";ae(),er(),se(),ue(),N2=(e,t,n)=>{let o=e.length>2,u=t.outputShape,l=t.format==="NHWC",d=t.group,c=e[1].dims,a=c[2]/d,r=c[3],i=l?je(a):1,s=l&&r===1&&a>=4,p=s?Math.floor(a/4)*4:Math.floor(a/i)*i,h=a-p,m=l?je(r):1,b=l?r===1?i:m:1,x=R.size(u)/m,w=[Math.ceil(x/64),1,1];ve("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${w}`);let y=["rank","rank"],T=[t.strides[0],t.strides[1]],I=[t.kernelShape[l?1:2],t.kernelShape[l?2:3]],O=[t.dilations[0],t.dilations[1]],P=[I[0]+(t.dilations[0]<=1?0:(t.kernelShape[l?1:2]-1)*(t.dilations[0]-1)),I[1]+(t.dilations[1]<=1?0:(t.kernelShape[l?2:3]-1)*(t.dilations[1]-1))],k=[P[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),P[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],S=[{type:12,data:x},{type:12,data:T},{type:12,data:I},{type:12,data:O},{type:12,data:P},{type:6,data:k},{type:12,data:p},{type:12,data:a},{type:12,data:r},...ie(e[0].dims,e[1].dims)];o&&(S.push(...ie(e[2].dims)),y.push("rank")),S.push(...ie(u));let B=q=>{let J=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:T.length},{name:"filter_dims",type:"u32",length:I.length},{name:"dilations",type:"u32",length:I.length},{name:"effective_filter_dims",type:"u32",length:P.length},{name:"pads",type:"i32",length:k.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],U=Xe(e[0].dataType),D=l?1:2,oe=l?2:3,$=l?3:1,N=M("W",e[1].dataType,e[1].dims.length,b),j=M("Dy",e[0].dataType,e[0].dims.length,i),X=[j,N];o&&X.push(M("bias",e[2].dataType,[u[$]].length,m));let W=ee("result",e[0].dataType,u.length,m),te=()=>{let K="";if(s)i===4?K+=`
        let xValue = ${j.getByOffset("x_offset")};
        let wValue = ${N.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:i===2?K+=`
          dotProd = dotProd + dot(vec4<${U}>(${j.getByOffset("x_offset")}, ${j.getByOffset("x_offset + 1u")}), vec4<${U}>(${N.getByOffset("w_offset")}, ${N.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:i===1&&(K+=`
          dotProd = dotProd + dot(vec4<${U}>(${j.getByOffset("x_offset")}, ${j.getByOffset("x_offset + 1u")}, ${j.getByOffset("x_offset + 2u")}, ${j.getByOffset("x_offset + 3u")}), vec4<${U}>(${N.getByOffset("w_offset")}, ${N.getByOffset("w_offset + 1u")}, ${N.getByOffset("w_offset + 2u")}, ${N.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(K+=`
                  let xValue = ${l?j.getByOffset(`${j.indicesToOffset(`${j.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i}`):j.get("batch","inputChannel","idyR","idyC")};
        `,i===1)K+=`
          let w_offset = ${N.indicesToOffset(`${N.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${N.getByOffset(`w_offset / ${b}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let G=0;G<i;G++)K+=`
            let wValue${G} = ${N.getByOffset(`${N.indicesToOffset(`${N.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${G}, wOutChannel)`)} / ${b}`)};
            dotProd = dotProd + xValue[${G}] * wValue${G};`;return K},L=()=>{if(h===0)return"";if(!s)throw new Error(`packInputAs4 ${s} is not true.`);let K="";if(i===1){K+="dotProd = dotProd";for(let G=0;G<h;G++)K+=`
            + ${j.getByOffset(`x_offset + ${G}`)} * ${N.getByOffset(`w_offset + ${G}`)}`;K+=";"}else if(i===2){if(h!==2)throw new Error(`Invalid inputChannelsRemainder ${h}.`);K+=`
          let xValue = ${j.getByOffset("x_offset")};
          let wValue = ${N.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return K},Q=`
            let outputIndices = ${W.offsetToIndices(`global_idx * ${m}`)};
            let batch = ${W.indicesGet("outputIndices",0)};
            let d1 = ${W.indicesGet("outputIndices",$)};
            let r = ${W.indicesGet("outputIndices",D)};
            let c = ${W.indicesGet("outputIndices",oe)};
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
              let dyR = (${U}(dyRCorner) + ${U}(wR)) / ${U}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${U}(uniforms.Dy_shape[${D}]) || fract(dyR) > 0.0 ||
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
                let dyC = (${U}(dyCCorner) + ${U}(wC)) / ${U}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${U}(uniforms.Dy_shape[${oe}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${s?`
                var x_offset = ${j.indicesToOffset(`${j.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i};
                var w_offset = ${N.indicesToOffset(`${N.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${b};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${s?4:i}) {
                  ${te()}
                  inputChannel = inputChannel + ${s?4:i};
                }
                ${L()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${o?` + bias[d1 / ${m}]`:""};
            ${W.setByOffset("global_idx","value")};
          `;return`
    ${q.registerUniforms(J).declareVariables(...X,W)}
      ${q.mainStart()}
      ${q.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${Q}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${i}${b}${m}${s}${h}`,inputDependencies:y},getRunData:()=>({dispatchGroup:{x:w[0],y:w[1],z:w[2]},outputs:[{dims:n?n(u):u,dataType:e[0].dataType}],programUniforms:S}),getShaderSource:B}}}),Rg,Mg,Fg,qs,z2,Bg,Gs,Lg,R2,lA=C(()=>{"use strict";uA(),cn(),$r(),Rg=(e,t,n,o,u,l)=>(e-1)*t+n+(o-1)*u+1-l,Mg=(e,t,n,o,u)=>{let l=Math.floor(e/2);t==="SAME_UPPER"?(n[o]=l,n[u]=e-l):t==="SAME_LOWER"&&(n[o]=e-l,n[u]=l)},Fg=(e,t,n,o,u,l,d,c,a,r)=>{let i=e.length-2,s=r.length===0;a.length<i&&a.push(...Array(i-a.length).fill(0));let p=e[0],h=t[c?3:1]*u;for(let m=0,b=e.length-i-(c?1:0);m<i;++m,++b){let x=e[b],w=s?x*d[m]:r[m],y=Rg(x,d[m],l[m],t[b],n[m],w);Mg(y,o,l,m,m+i),s&&r.push(d[m]*(x-1)+a[m]+(t[b]-1)*n[m]+1-l[m]-l[m+i])}r.splice(0,0,p),r.splice(c?3:1,0,h)},qs=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((s,p)=>s*p,1)===0){n.length=0;for(let s=2;s<t[1].dims.length;++s)n.push(t[1].dims[s])}let o=e.format==="NHWC";n.splice(0,0,t[1].dims[0]),n.splice(o?3:1,0,t[1].dims[1]);let u=e.pads.slice(),l=e.outputShape.slice(),d=e.outputPadding.slice(),c=t[0].dims,a=e.dilations.slice();if(a.reduce((s,p)=>s+p,0)===0){let s=t[0].dims.length-2;a=new Array(s).fill(1)}let r=e.strides.slice();if(r.reduce((s,p)=>s+p,0)===0){let s=t[0].dims.length-2;r=new Array(s).fill(1)}Fg(c,n,a,e.autoPad,e.group,u,r,o,d,l);let i=Object.assign({},e);return Object.assign(i,{kernelShape:n,pads:u,outputPadding:d,outputShape:l,dilations:a,strides:r}),i},z2=e=>{let t=Zl(e),n=e.format,o=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],u=e.dilations,l=e.group??1,d=e.kernelShape,c=e.pads,a=e.strides,r=e.wIsConst(),i=e.outputPadding,s=e.outputShape;return{autoPad:o,format:n,dilations:u,group:l,kernelShape:d,outputPadding:i,outputShape:s,pads:c,strides:a,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},Bg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],o=e[1].dims[0];if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let u=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==u))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.reduce((d,c)=>d+c,0)>0&&t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.reduce((d,c)=>d+c,0)>0&&t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.reduce((d,c)=>d+c,0)>0&&t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.outputPadding.length!==l&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${l}D`);if(t.kernelShape.reduce((d,c)=>d+c,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Gs=(e,t,n,o)=>{let u=e.kernelCustomData.wT??e.compute(ht(t[1],[2,3,0,1]),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=u);let l=[t[0],u];t.length===3&&l.push(t[2]),e.compute(N2(l,n,o),{inputs:l})},Lg=(e,t)=>{let n=t.format==="NHWC",o=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&o.push(e.inputs[2]);let u=t.kernelShape;(u.length===0||u[0]===0)&&(u=[e.inputs[1].dims[2]]);let l=t.dilations;(l.length===0||l[0]===0)&&(l=[1]);let d=t.strides;(d.length===0||d[0]===0)&&(d=[1]);let c=t.pads;c.length===0&&(c=[0,0]),c=[0,c[0],0,c[1]],d=[1].concat(d),l=[1].concat(l),u=[1].concat(u);let a=t.outputPadding;a=[0].concat(a);let r=qs({...t,pads:c,strides:d,dilations:l,kernelShape:u,outputPadding:a},o);Gs(e,o,r,i=>n?[i[0],i[2],i[3]]:[i[0],i[1],i[3]])},R2=(e,t)=>{if(Bg(e.inputs,t),e.inputs[0].dims.length===3)Lg(e,t);else{let n=qs(t,e.inputs);Gs(e,e.inputs,n)}}}),jg,M2,F2,dA=C(()=>{"use strict";ae(),se(),Ue(),ue(),jg=(e,t,n,o)=>{let u=R.size(t),l=t.length,d=M("input",e,l),c=ee("output",e,l),a=n.dataType===6?n.getInt32Array()[0]:Number(n.getBigInt64Array()[0]),r=R.normalizeAxis(a,l),i=s=>{let p=` i32(${d.indicesGet("inputIndices","uniforms.axis")}) `,h=re("uniforms.input_shape","uniforms.axis",l),m=o.reverse?p+(o.exclusive?" + 1":""):"0",b=o.reverse?h:p+(o.exclusive?"":" + 1");return`
                ${s.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(d,c)}
                ${s.mainStart()}
                  ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${c.offsetToIndices("global_idx")};
                  var sum = ${c.type.value}(0);
                  let first : i32 = ${m};
                  let last : i32 = ${b};
                  for (var i : i32 = first; i < last; i++) {
                    ${d.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${d.getByIndices("inputIndices")};
                  }
                  ${c.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:o.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:[{type:12,data:u},{type:12,data:r},...ie(t,t)]}),getShaderSource:i}},M2=(e,t)=>{let n=e.inputs[0].dims,o=e.inputs[0].dataType,u=e.inputs[1];e.compute(jg(o,n,u,t),{inputs:[0]})},F2=e=>{let t=e.exclusive===1,n=e.reverse===1;return Ie({exclusive:t,reverse:n})}}),Ug,Vg,qg,B2,L2,cA=C(()=>{"use strict";ae(),se(),Ue(),ue(),Ug=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Vg=(e,t,n,o)=>{let u=[];u.push(`fn perm(i: ${o.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`);for(let l=0;l<t;++l)u.push(n.indicesSet("a",e[l],`i[${l}]`));return u.push("return a;}"),u.join(`
`)},qg=(e,t)=>{let n,o,u,l,d,c,a=t.format==="NHWC",r=t.blocksize,i=t.mode==="DCR";a?([n,o,u,l]=e.dims,d=i?[n,o,u,r,r,l/r**2]:[n,o,u,l/r**2,r,r],c=i?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([n,o,u,l]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],d=i?[n,r,r,l/r**2,o,u]:[n,l/r**2,r,r,o,u],c=i?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let s=e.reshape(d),p=s.dims.length,h=e.dataType,m=M("a",h,p),b=ee("output",h,p),x=w=>`
  ${w.registerUniform("output_size","u32").declareVariables(m,b)}

  ${Vg(c,p,m,b)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",m.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:w=>{let y=a?[n,o*r,u*r,l/r**2]:[n,l/r**2,o*r,u*r],T=R.size(y),I=s.dims,O=R.sortBasedOnPerm(I,c);return{outputs:[{dims:y,dataType:w[0].dataType}],dispatchGroup:{x:Math.ceil(T/64)},programUniforms:[{type:12,data:T},...ie(I,O)]}},getShaderSource:x}},B2=(e,t)=>{Ug(e.inputs),e.compute(qg(e.inputs[0],t))},L2=e=>Ie({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Zt,ai,bo,Ws,dr,Gg,Wg,Hg,Hs,Ks,Xs,Kg,Xg,Zs,Zg,j2,U2,pA=C(()=>{"use strict";ae(),se(),Ue(),ue(),Zt=256,ai=512,bo=2*Math.PI,Ws=e=>{let t=[],n=e;for(let o of[4,2,3,5])for(;n%o===0;)t.push(o),n/=o;return n===1?t:void 0},dr=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},Gg=(e,t,n,o,u)=>{let l=n/e,d=ai-o,c=r=>`smem[${d}u + base + ${r*t}u]`,a=`  for (var t = local_idx; t < ${l}u; t += ${Zt}u) {
`;a+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,a+=`    var leg: array<vec2<f32>, 5>;
`;for(let r=0;r<e;r++){let i=`${o}u + t + ${r*l}u`;if(r===0)a+=`    leg[0] = smem[${i}];
`;else{let s=u*bo*r/(e*t);a+=`    { let a = ${dr(s)} * angleUnit; leg[${r}] = cmul(smem[${i}], vec2<f32>(cos(a), sin(a))); }
`}}if(a+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)a+=`    ${c(0)} = leg[0] + leg[1];
    ${c(1)} = leg[0] - leg[1];
`;else if(e===4){let r=u<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";a+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,a+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,a+=`    let oddRot = ${r};
`,a+=`    ${c(0)} = evenSum + oddSum;
    ${c(1)} = evenDiff + oddRot;
`,a+=`    ${c(2)} = evenSum - oddSum;
    ${c(3)} = evenDiff - oddRot;
`}else for(let r=0;r<e;r++){let i=["leg[0]"];for(let s=1;s<e;s++){let p=u*bo*(s*r)/e,h=dr(Math.cos(p)),m=dr(Math.sin(p));i.push(`vec2<f32>(leg[${s}].x*${h} - leg[${s}].y*${m}, leg[${s}].x*${m} + leg[${s}].y*${h})`)}a+=`    ${c(r)} = ${i.join(" + ")};
`}return`${a}  }
  workgroupBarrier();
`},Wg=(e,t,n)=>{let o="",u=1,l=0;for(let d of e)o+=Gg(d,u,t,l,n),u*=d,l=ai-l;return{code:o,resultOffset:l}},Hg=(e,t,n,o,u)=>{let l=e.dims,d=l.length,c=l[d-1],a=l[t],r=n&&o?(a-1)*2:a;u!==void 0&&(r=u);let i=n&&o?1:2,s=o&&!n?Math.floor(r/2)+1:r,p=l.slice();p[t]=s,p[d-1]=i;let h=1;for(let b=t+1;b<d-1;b++)h*=l[b];let m=R.size(l)/c/a;return{dataType:e.dataType,outputDims:p,length:r,signalLength:a,inner:h,batch:m,inputComponents:c,outputComponents:i,outputLength:s,inverse:n,onesided:o}},Hs=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),Ks=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],Xs=(e,t,n)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,n),Kg=e=>{let{dataType:t,length:n,inputComponents:o,outputComponents:u,inverse:l,onesided:d}=e,c=Ke(t),a=l?1:-1,r=l?1/n:1,i=Ws(n),s=p=>{let h=M("x",t,[1]),m=ee("y",t,[1]),b=O=>{let P=`inBase + (${O}) * uniforms.inner * ${o}u`,k=`f32(${h.getByOffset(P)})`,S=o===2?`f32(${h.getByOffset(`${P} + 1u`)})`:"0.0";return`vec2<f32>(${k}, ${S})`},x;if(l&&d){let O=Math.floor(n/2)+1,P=n%2===0?`select(provided, provided - 1u, provided == ${O}u)`:"provided";x=`
    let provided = min(uniforms.signalLength, ${O}u);
    for (var i = local_idx; i < ${n}u; i += ${Zt}u) {
      if (i < provided) { smem[i] = ${b("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${P}; k += ${Zt}u) {
      let h = smem[k];
      smem[${n}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else x=`
    let loadCount = min(uniforms.signalLength, ${n}u);
    for (var i = local_idx; i < ${n}u; i += ${Zt}u) {
      if (i < loadCount) { smem[i] = ${b("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:w,resultOffset:y}=Wg(i,n,a),T=r===1?`smem[${y}u + i]`:`smem[${y}u + i] * ${dr(r)}`,I=u===2?m.setByOffset("off + 1u",`${c}(v.y)`):"";return`
  ${Xs(p,h,m)}
  var<workgroup> smem: array<vec2<f32>, ${2*ai}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${p.mainStart(Zt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${o}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${u}u;
    ${x}
${w}    for (var i = local_idx; i < uniforms.outputLength; i += ${Zt}u) {
      let v = ${T};
      let off = outBase + i * uniforms.inner * ${u}u;
      ${m.setByOffset("off",`${c}(v.x)`)}
      ${I}
    }
  }`};return{name:"DFT",shaderCache:{hint:Hs(e,"fft"),inputDependencies:["type"]},getShaderSource:s,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:Ks(e),dispatchGroup:{x:e.batch}})}},Xg=e=>{let{dataType:t,length:n,inputComponents:o,outputComponents:u,inverse:l,onesided:d}=e,c=Ke(t),a=l?1:-1,r=l?1/n:1,i=s=>{let p=M("x",t,[1]),h=ee("y",t,[1]),m=T=>{let I=`inBase + (${T}) * uniforms.inner * ${o}u`,O=`f32(${p.getByOffset(I)})`,P=o===2?`f32(${p.getByOffset(`${I} + 1u`)})`:"0.0";return`vec2<f32>(${O}, ${P})`},b=l&&d?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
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
      let angle = ${dr(a*bo)} * f32(knMod) / ${dr(n)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${n}u) { knMod -= ${n}u; }`,w=u===2?h.setByOffset("off + 1u",`${c}(v.y)`):"",y=r===1?"acc":`acc * ${dr(r)}`;return`
  ${Xs(s,p,h)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${b}
  ${s.mainStart(Zt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${o}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${u}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${Zt}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${n}u; n++) {${x}
      }
      let v = ${y};
      let off = outBase + k * uniforms.inner * ${u}u;
      ${h.setByOffset("off",`${c}(v.x)`)}
      ${w}
    }
  }`};return{name:"DFT",shaderCache:{hint:Hs(e,"direct"),inputDependencies:["type"]},getShaderSource:i,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:Ks(e),dispatchGroup:{x:e.batch}})}},Zs=e=>{if(!e||e.dataType===0)return;if(R.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},Zg=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let n=t[t.length-1];if(n!==1&&n!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},j2=(e,t)=>{Zg(e.inputs);let n=e.inputs[0],o=n.dims.length,u=t.inverse!==0,l=t.onesided!==0,d=Zs(e.inputs[1]);if(d!==void 0&&d<=0)throw new Error("dft_length must be greater than zero.");let c=R.normalizeAxis(Zs(e.inputs[2])??t.axis,o);if(c===o-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(u&&l&&n.dims[o-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let a=Hg(n,c,u,l,d);if(a.length<=0)throw new Error(`Invalid DFT length: ${a.length}`);let r=a.length<=ai&&Ws(a.length)!==void 0?Kg(a):Xg(a);e.compute(r,{inputs:[0]})},U2=e=>Ie({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),yo,si,Ys,Yg,Jg,Qg,eb,Js,tb,V2,q2,hA=C(()=>{"use strict";ae(),se(),Ue(),ue(),yo="[a-zA-Z]|\\.\\.\\.",si="("+yo+")+",Ys="^"+si+"$",Yg="("+si+",)*"+si,Jg="^"+Yg+"$",Qg=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let n=this.symbolToIndices.get(e);n===void 0?n=[t]:n.push(t),this.symbolToIndices.set(e,n)}},eb=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[n,o]=t.includes("->")?t.split("->",2):[t,""];if(!n.match(RegExp(Jg)))throw new Error("Invalid LHS term");if(n.split(",").forEach((u,l)=>{let d=e[l].dims.slice();if(!u.match(RegExp(Ys)))throw new Error("Invalid LHS term");let c=this.processTerm(u,!0,d,l);this.lhs.push(c)}),o==="")o+=[...this.symbolToInfo.entries()].filter(([u,l])=>l.count===1||u==="...").map(([u])=>u).join("");else if(!o.match(RegExp(si)))throw new Error("Invalid RHS");o.match(RegExp(yo,"g"))?.forEach(u=>{if(u==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let l=this.symbolToInfo.get(u);if(l===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(l.dimValue)}}),this.rhs=this.processTerm(o,!1,this.outputDims)}addSymbol(e,t,n){let o=this.symbolToInfo.get(e);if(o!==void 0){if(o.dimValue!==t&&o.count!==1)throw new Error("Dimension mismatch");o.count++,o.inputIndices.push(n)}else o={count:1,dimValue:t,inputIndices:[n]};this.symbolToInfo.set(e,o)}processTerm(e,t,n,o=-1){let u=n.length,l=!1,d=[],c=0;if(!e.match(RegExp(Ys))&&!t&&e!=="")throw new Error("Invalid LHS term");let a=e.match(RegExp(yo,"g")),r=new Qg(o);return a?.forEach((i,s)=>{if(i==="..."){if(l)throw new Error("Only one ellipsis is allowed per input term");l=!0;let p=u-a.length+1;if(p<0)throw new Error("Ellipsis out of bounds");if(d=n.slice(c,c+p),this.hasEllipsis){if(this.ellipsisDims.length!==d.length||this.ellipsisDims.toString()!==d.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=d;else throw new Error("Ellipsis must be specified in the LHS");for(let h=0;h<d.length;h++){let m=String.fromCharCode(48+h);r.addSymbol(m,s+h),this.addSymbol(m,n[c++],o)}}else r.addSymbol(i,s+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(i,n[c++],o)}),r}},Js=e=>e+"_max",tb=(e,t,n,o)=>{let u=e.map(r=>r.length).map((r,i)=>M(`input${i}`,t,r)),l=R.size(o),d=ee("output",t,o.length),c=[...n.symbolToInfo.keys()].filter(r=>!n.rhs.symbolToIndices.has(r)),a=r=>{let i=[],s="var prod = 1.0;",p="var sum = 0.0;",h="sum += prod;",m=[],b=[],x=[],w=[],y=n.symbolToInfo.size===n.rhs.symbolToIndices.size;n.symbolToInfo.forEach((I,O)=>{if(n.rhs.symbolToIndices.has(O)){let P=n.rhs.symbolToIndices.get(O)?.[0];P!==void 0&&n.lhs.forEach((k,S)=>{if(I.inputIndices.includes(S)){let B=k.symbolToIndices.get(O);if(B===void 0)throw new Error("Invalid symbol error");B.forEach(q=>{i.push(`${u[S].indicesSet(`input${S}Indices`,q,d.indicesGet("outputIndices",P))}`)})}})}else n.lhs.forEach((P,k)=>{if(I.inputIndices.includes(k)){let S=P.symbolToIndices.get(O);if(S===void 0)throw new Error("Invalid symbol error");S.forEach(B=>{m.push(`${u[k].indicesSet(`input${k}Indices`,B,`${O}`)}`)}),w.push(`prod *= ${u[k].getByIndices(`input${k}Indices`)};`)}}),b.push(`for(var ${O}: u32 = 0; ${O} < uniforms.${Js(O)}; ${O}++) {`),x.push("}")});let T=y?[...i,`let sum = ${u.map((I,O)=>I.getByIndices(`input${O}Indices`)).join(" * ")};`]:[...i,p,...b,...m,s,...w,h,...x];return`
            ${r.registerUniforms(c.map(I=>({name:`${Js(I)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...u,d)}

            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${d.offsetToIndices("global_idx")};
            ${u.map((I,O)=>`var input${O}Indices: ${u[O].type.indices};`).join(`
`)}
            ${T.join(`
`)};
            ${d.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:n.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let r=c.filter(s=>n.symbolToInfo.has(s)).map(s=>({type:12,data:n.symbolToInfo.get(s)?.dimValue||0}));r.push({type:12,data:l});let i=e.map((s,p)=>[...ie(s)]).reduce((s,p)=>s.concat(p),r);return i.push(...ie(o)),{outputs:[{dims:o,dataType:t}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:i}},getShaderSource:a}},V2=(e,t)=>{let n=new eb(e.inputs,t.equation),o=n.outputDims,u=e.inputs.map((l,d)=>l.dims);e.compute(tb(u,e.inputs[0].dataType,n,o))},q2=e=>{let t=e.equation.replace(/\s+/g,"");return Ie({equation:t})}}),rb,Qs,nb,ib,G2,fA=C(()=>{"use strict";ae(),se(),ue(),rb=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),o=n.length<t.length?0:n.length-t.length,u=t.length<n.length?0:t.length-n.length;for(;o<n.length&&u<t.length;++o,++u)if(n[o]!==t[u]&&n[o]!==1&&t[u]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Qs=(e,t)=>{let n=e.length-t.length,o=[];for(let u=0;u<n;++u)o.push(e[u]);for(let u=0;u<t.length;++u)o.push(t[u]===1?e[u+n]:t[u]);return o},nb=(e,t)=>e.length>t.length?Qs(e,t):Qs(t,e),ib=e=>{let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),o=nb(t,n),u=e[0].dataType,l=u===9||R.size(t)===1,d=u===9||t.length>0&&t[t.length-1]%4===0?4:1,c=l||o.length>0&&o[o.length-1]%4===0?4:1,a=Math.ceil(R.size(o)/c),r=s=>{let p=M("input",u,t.length,d),h=ee("output",u,o.length,c),m;if(u===9){let b=(x,w,y="")=>`
          let outputIndices${w} = ${h.offsetToIndices(`outputOffset + ${w}u`)};
          let offset${w} = ${p.broadcastedIndicesToOffset(`outputIndices${w}`,h)};
          let index${w} = offset${w} / 4u;
          let component${w} = offset${w} % 4u;
          ${x}[${w}] = ${y}(${p.getByOffset(`index${w}`)}[component${w}]);
        `;m=`
        let outputOffset = global_idx * ${c};
        var data = vec4<u32>(0);
        ${b("data",0,"u32")}
        ${b("data",1,"u32")}
        ${b("data",2,"u32")}
        ${b("data",3,"u32")}
        ${h.setByOffset("global_idx","data")}
      }`}else m=`
        let outputIndices = ${h.offsetToIndices(`global_idx * ${c}`)};
        let inputOffset = ${p.broadcastedIndicesToOffset("outputIndices",h)};
        let data = ${h.type.value}(${p.getByOffset(`inputOffset / ${d}`)});
        ${h.setByOffset("global_idx","data")}
      }`;return`
    ${s.registerUniform("vec_size","u32").declareVariables(p,h)}
    ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${m}`},i=[{type:12,data:a},...ie(t,o)];return{name:"Expand",shaderCache:{hint:`${o.length};${d}${c}`,inputDependencies:["rank"]},getShaderSource:r,getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:i})}},G2=e=>{rb(e.inputs),e.compute(ib(e.inputs),{inputs:[0]})}}),ob,W2,mA=C(()=>{"use strict";ae(),se(),ue(),Xl(),ob=e=>{let t=e[0].dataType,n=R.size(e[0].dims),o=R.size(e[1].dims),u=o%4===0,l=d=>{let c=M("x",t,[1],4),a=M("bias",t,[1],4),r=ee("y",t,[1],4),i=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],s=h=>`
      let bias${h}_offset: u32 = (global_idx * 4 + ${h}) % uniforms.bias_size;
      let bias${h} = ${a.getByOffset(`bias${h}_offset / 4`)}[bias${h}_offset % 4];`,p=u?`
      let bias = ${a.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${s(0)}${s(1)}${s(2)}${s(3)}
      let bias = ${c.type.value}(bias0, bias1, bias2, bias3);`;return`${d.registerUniforms(i).declareVariables(c,a,r)}

    ${gl(Ke(t))}

    ${d.mainStart(Pn)}
      ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${c.getByOffset("global_idx")};
      ${p}
      let x_in = x + bias;
      ${r.setByOffset("global_idx",bl("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${u}`,inputDependencies:["type","type"]},getShaderSource:l,getRunData:d=>({outputs:[{dims:d[0].dims,dataType:d[0].dataType}],programUniforms:[{type:12,data:Math.ceil(n/4)},{type:12,data:o}],dispatchGroup:{x:Math.ceil(n/Pn/4)}})}},W2=e=>{e.inputs.length<2||R.size(e.inputs[1].dims)===0?d2(e):e.compute(ob(e.inputs))}}),ab,sb,H2,K2,gA=C(()=>{"use strict";ae(),se(),Ue(),ue(),ab=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},sb=(e,t)=>{let n=e[0].dims,o=e[1].dims,u=n.length,l=R.normalizeAxis(t.axis,u),d=n.slice(0);d.splice(l,1,...o);let c=n[l],a=e[0].dataType===9?4:1,r=Math.ceil(R.size(d)/a),i=[{type:12,data:r},{type:6,data:c},{type:12,data:l},...ie(e[0].dims,e[1].dims,d)],s=p=>{let h=M("data",e[0].dataType,e[0].dims.length,a),m=M("inputIndices",e[1].dataType,e[1].dims.length),b=ee("output",e[0].dataType,d.length,a),x=y=>{let T=o.length,I=`var indicesIndices${y}  = ${m.type.indices}(0);`;for(let O=0;O<T;O++)I+=`${T>1?`indicesIndices${y}[${O}]`:`indicesIndices${y}`} = ${d.length>1?`outputIndices${y}[uniforms.axis + ${O}]`:`outputIndices${y}`};`;I+=`
          var idx${y} = ${m.getByIndices(`indicesIndices${y}`)};
          if (idx${y} < 0) {
            idx${y} = idx${y} + uniforms.axisDimLimit;
          }
          var dataIndices${y} : ${h.type.indices};
        `;for(let O=0,P=0;O<u;O++)O===l?(I+=`${u>1?`dataIndices${y}[${O}]`:`dataIndices${y}`} = u32(idx${y});`,P+=T):(I+=`${u>1?`dataIndices${y}[${O}]`:`dataIndices${y}`} = ${d.length>1?`outputIndices${y}[${P}]`:`outputIndices${y}`};`,P++);return I},w;if(e[0].dataType===9){let y=(T,I,O="")=>`
          let outputIndices${I} = ${b.offsetToIndices(`outputOffset + ${I}u`)};
          ${x(I)};
          let offset${I} = ${h.indicesToOffset(`dataIndices${I}`)};
          let index${I} = offset${I} / 4u;
          let component${I} = offset${I} % 4u;
          ${T}[${I}] = ${O}(${h.getByOffset(`index${I}`)}[component${I}]);
        `;w=`
        let outputOffset = global_idx * ${a};
        var value = vec4<u32>(0);
        ${y("value",0,"u32")}
        ${y("value",1,"u32")}
        ${y("value",2,"u32")}
        ${y("value",3,"u32")}
        ${b.setByOffset("global_idx","value")}
      `}else w=`
      let outputIndices = ${b.offsetToIndices("global_idx")};
      ${x("")};
      let value = ${h.getByIndices("dataIndices")};
      ${b.setByOffset("global_idx","value")};
      `;return`
      ${p.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(h,m,b)}
      ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${w}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:i}),getShaderSource:s}},H2=e=>Ie({axis:e.axis}),K2=(e,t)=>{let n=e.inputs;ab(n),e.compute(sb(e.inputs,t))}}),ub,X2,Z2,bA=C(()=>{"use strict";ae(),se(),ue(),ub=(e,t,n,o,u,l,d,c,a)=>{let r=[{type:12,data:l},{type:12,data:o},{type:12,data:u},{type:12,data:n},{type:12,data:d},{type:12,data:c},{type:12,data:a}],i=[l];r.push(...ie(t.dims,i));let s=p=>{let h=M("indices_data",t.dataType,t.dims.length),m=ee("input_slice_offsets_data",12,1,1),b=[h,m],x=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:u.length},{name:"sizes_from_slice_dims_data",type:"u32",length:n.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${p.registerUniforms(x).declareVariables(...b)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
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
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${u.length}_${n.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:r}),getShaderSource:s},{inputs:[t],outputs:[-1]})[0]},X2=(e,t)=>{let n=e.inputs,o=n[0].dims,u=n[0].dataType,l=n[1].dims,d=l[l.length-1],c=R.sizeToDimension(l,l.length-1),a=R.sizeFromDimension(o,t.batchDims+d),r=R.sizeToDimension(o,t.batchDims),i=R.sizeFromDimension(o,t.batchDims),s=c/r,p=new Array(d),h=a;for(let I=0;I<d;++I)p[d-1-I]=h,h*=o[t.batchDims+d-1-I];let m=ub(e,n[1],p,t.batchDims,o,c,s,i,d),b=t.batchDims+d;if(b>o.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let x=l.slice(0,-1).concat(o.slice(b)),w=R.size(x),y=[{type:12,data:w},{type:12,data:a},...ie(n[0].dims,m.dims,x)],T=I=>{let O=M("data",n[0].dataType,n[0].dims.length),P=M("slice_offsets",12,m.dims.length),k=ee("output",n[0].dataType,x.length);return`
          ${I.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(O,P,k)}
            ${I.mainStart()}
            ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:u}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:y}),getShaderSource:T},{inputs:[n[0],m]})},Z2=e=>({batchDims:e.batch_dims,cacheKey:""})}),lb,db,Y2,J2,yA=C(()=>{"use strict";ae(),se(),Ue(),ue(),lb=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let n=R.normalizeAxis(t.quantizeAxis,e[0].dims.length),o=t.blockSize,u=e[0],l=e[2],d=e.length===4?e[3]:void 0;if(l.dims.length!==u.dims.length||!u.dims.map((c,a)=>a===n?Math.ceil(c/o)===l.dims[a]:c===l.dims[a]).reduce((c,a)=>c&&a,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(d){if(d.dataType!==u.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(d.dims.length!==l.dims.length||!d.dims.map((c,a)=>c===l.dims[a]).reduce((c,a)=>c&&a,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},db=(e,t)=>{let n=e[0].dims,o=e[1].dims,u=n.length,l=R.normalizeAxis(t.gatherAxis,u),d=R.normalizeAxis(t.quantizeAxis,u),c=n.slice(0);c.splice(l,1,...o);let a=R.size(c),r=e[2].dataType,i=e[0].dataType===22,s=[{type:12,data:a},{type:12,data:d},{type:12,data:l},{type:12,data:t.blockSize},...ie(...e.map((h,m)=>h.dims),c)],p=h=>{let m=M("data",e[0].dataType,e[0].dims.length),b=M("inputIndices",e[1].dataType,e[1].dims.length),x=M("scales",e[2].dataType,e[2].dims.length),w=e.length>3?M("zeroPoint",e[3].dataType,e[3].dims.length):void 0,y=ee("output",r,c.length),T=[m,b,x];w&&T.push(w);let I=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${h.registerUniforms(I).declareVariables(...T,y)}
        ${h.mainStart()}
        let output_indices = ${y.offsetToIndices("global_idx")};
        var indices_indices = ${b.type.indices}(0);
        ${o.length>1?`
          for (var i: u32 = 0; i < ${o.length}; i++) {
            let index = ${y.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${b.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${y.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${m.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${y.indicesGet("output_indices","i")};
          ${m.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${b.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${n[l]};
        }
        ${m.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${c.length}; i++) {
          let index = ${y.indicesGet("output_indices",`i + ${o.length} - 1`)};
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
        ${w?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${w.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${w.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${i?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Ke(r)}(quantized_data - zero_point) * scale;
        ${y.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((h,m)=>m!==1).map(h=>h.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(h,m)=>"rank")},getRunData:()=>({outputs:[{dims:c,dataType:r}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:s}),getShaderSource:p}},Y2=(e,t)=>{let n=e.inputs;lb(n,t),e.compute(db(e.inputs,t))},J2=e=>Ie({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),cb,pb,Q2,ex,_A=C(()=>{"use strict";ae(),se(),Ue(),ue(),cb=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},pb=(e,t)=>{let n=e[0].dims,o=e[0].dataType,u=n.length,l=e[1].dims,d=e[1].dataType,c=R.normalizeAxis(t.axis,u),a=n[c],r=l.slice(0),i=R.size(r),s=M("input",o,u),p=M("indicesInput",d,l.length),h=ee("output",o,r.length),m=[{type:12,data:i},{type:6,data:a},{type:12,data:c}];return m.push(...ie(n,l,r)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:m}),getShaderSource:b=>`
      ${b.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(s,p,h)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${h.offsetToIndices("global_idx")};

      var idx = ${p.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${s.type.indices}(outputIndices);
      ${s.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${s.getByIndices("inputIndices")};

      ${h.setByOffset("global_idx","value")};
  }`}},Q2=e=>Ie({axis:e.axis}),ex=(e,t)=>{let n=e.inputs;cb(n),e.compute(pb(e.inputs,t))}}),hb,fb,tx,rx,wA=C(()=>{"use strict";ae(),se(),ue(),hb=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},fb=(e,t)=>{let n=e[0].dims.slice(),o=e[1].dims.slice(),[u,l,d]=Z1.getShapeOfGemmResult(n,t.transA,o,t.transB,e.length===3?e[2].dims:void 0),c=[u,l];if(!c)throw new Error("Can't use gemm on the given tensors");let a=16,r=Math.ceil(l/a),i=Math.ceil(u/a),s=!0,p=R.size(c),h=[{type:12,data:s?r:p},{type:12,data:u},{type:12,data:l},{type:12,data:d},{type:1,data:t.alpha},{type:1,data:t.beta}],m=["type","type"];e.length===3&&(h.push(...ie(e[2].dims)),m.push("rank")),h.push(...ie(c));let b=w=>{let y="";t.transA&&t.transB?y="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?y="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?y="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(y="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let T=t.alpha===1?"":"value *= uniforms.alpha;",I=M("a",e[0].dataType,e[0].dims),O=M("b",e[1].dataType,e[1].dims),P=I.type.value,k=null,S=[I,O];e.length===3&&(k=M("c",e[2].dataType,e[2].dims.length),S.push(k));let B=ee("output",e[0].dataType,c.length);S.push(B);let q=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${w.registerUniforms(q).declareVariables(...S)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${P}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${y}
    }

    ${T}
    ${k!=null?`let cOffset = ${k.broadcastedIndicesToOffset("vec2(m, n)",B)}; value += ${P}(uniforms.beta) * ${k.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},x=w=>{let y=M("a",e[0].dataType,e[0].dims),T=M("b",e[1].dataType,e[1].dims),I=null,O=[y,T];e.length===3&&(I=M("c",e[2].dataType,e[2].dims.length),O.push(I));let P=ee("output",e[0].dataType,c.length);O.push(P);let k=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],S="",B="";t.transA&&t.transB?(B=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${y.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,S="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(B=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${y.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,S="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(B=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${y.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,S="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(B=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${y.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,S="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let q=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${w.registerUniforms(k).declareVariables(...O)}
  var<workgroup> tile_a: array<array<${y.type.storage}, ${a}>, ${a}>;
  var<workgroup> tile_b: array<array<${T.type.storage}, ${a}>, ${a}>;
  ${w.mainStart([a,a,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${a};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${a};
    let num_tiles = (uniforms.K - 1) / ${a} + 1;
    var k_start = 0u;
    var value = ${P.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${B}
      k_start = k_start + ${a};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${a}; k++) {
        ${S}
      }
      workgroupBarrier();
    }

    ${q}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${I!=null?`let cOffset = ${I.broadcastedIndicesToOffset("vec2(m, n)",P)}; value += ${P.type.value}(uniforms.beta) * ${I.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return s?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:r*i},programUniforms:h}),getShaderSource:x}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:h}),getShaderSource:b}},tx=e=>{let t=e.transA,n=e.transB,o=e.alpha,u=e.beta;return{transA:t,transB:n,alpha:o,beta:u,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},rx=(e,t)=>{hb(e.inputs),e.compute(fb(e.inputs,t))}}),Lt,Yt,Nr,zr,mb,gb,bb,yb,_b,wb,vb,xb,nx,ix,vA=C(()=>{"use strict";ae(),se(),Ue(),ue(),[Lt,Yt,Nr,zr]=[0,1,2,3],mb=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},gb=`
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
`,bb=e=>`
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
`,yb=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,_b=e=>`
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
`,wb=(e,t,n)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Lt}] = batch;
     indices[${Yt}] = channel;`+(()=>{switch(n.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Nr}] = u32(r);
            indices[${zr}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Nr}] = u32(clamp(r, 0, H - 1));
          indices[${zr}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Nr}] = gs_reflect(r, border[1], border[3]);
          indices[${zr}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${n.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,vb=(e,t,n)=>(()=>{switch(n.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Lt}], indices[${Yt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Lt}], indices[${Yt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Lt}], indices[${Yt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Lt}], indices[${Yt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Lt}], indices[${Yt}], border);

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
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Lt}], indices[${Yt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${n.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,xb=(e,t)=>{let n=M("x",e[0].dataType,e[0].dims.length),o=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],u=M("grid",e[1].dataType,o.length,2),l=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(l=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Lt,Yt,Nr,zr]=[0,3,1,2]);let d=ee("output",e[0].dataType,l.length),c=n.type.value,a=R.size(l),r=[{type:12,data:a},...ie(e[0].dims,o,l)],i=s=>`
  ${s.registerUniform("output_size","u32").declareVariables(n,u,d)}
  ${gb}
  ${bb(c)}
  ${yb(t)}
  ${_b(t)}
  ${wb(n,c,t)}

  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Nr}]);
      let W_in = i32(uniforms.x_shape[${zr}]);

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
      var grid_indices = vec3<u32>(indices[${Lt}], indices[${Nr}], indices[${zr}]);
      let nxy = ${u.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${vb(d,c,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:s=>{let p=R.size(l);return{outputs:[{dims:l,dataType:s[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:r}},getShaderSource:i}},nx=(e,t)=>{mb(e.inputs),e.compute(xb(e.inputs,t))},ix=e=>Ie({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),nt,$b,ox,eu,Tb,_i,ax,sx=C(()=>{"use strict";ae(),se(),Ue(),Gl(),Kl(),ue(),$r(),nt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,$b=(e,t)=>{let n=e[0],o=nt(e,1),u=nt(e,2),l=nt(e,3),d=nt(e,4),c=nt(e,5),a=nt(e,6),r=nt(e,7);if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let i=n.dims[0],s=n.dims[1],p=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],h=s,m=0,b=0,x=Math.floor(p/t.numHeads);if(a&&r&&R.size(a.dims)&&R.size(r.dims)){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(a.dims[0]!==i||a.dims[1]!==t.numHeads||a.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(r.dims[0]!==i||r.dims[1]!==t.numHeads||r.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(a.dims[2]!==r.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(r.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');m=a.dims[2],b=a.dims[2]}else if(a&&R.size(a.dims)||r&&R.size(r.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let w;if(o&&R.size(o.dims)>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(o.dims.length<3||o.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==o.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(o.dims.length===3){if(o.dims[2]!==n.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');w=2,h=o.dims[1]}else if(o.dims.length===5){if(o.dims[2]!==t.numHeads||o.dims[3]!==2||o.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(u)throw new Error('Expect "value" be none when "key" has packed kv format.');w=5,h=o.dims[1]}else{if(o.dims[1]!==t.numHeads||o.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');w=0,h=o.dims[2]}}else{if(n.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(n.dims[2]!==t.numHeads||n.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');w=3}if(l&&R.size(l.dims)>0){if(l.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(o&&o.dims.length===5&&o.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let y=m+h,T=0;if(d&&R.size(d.dims)>0){T=8;let k=d.dims;throw k.length===1?k[0]===i?T=1:k[0]===3*i+2&&(T=3):k.length===2&&k[0]===i&&k[1]===y&&(T=5),T===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let I=!1,O=p;if(u&&R.size(u.dims)>0){if(u.dims.length!==3&&u.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==u.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(u.dims.length===3){if(h!==u.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');O=u.dims[2]}else{if(h!==u.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');O=u.dims[1]*u.dims[3],I=!0}}let P=!1;if(d&&R.size(d.dims)>0)throw new Error("Key padding mask is not supported");if(c&&R.size(c.dims)>0){if(c.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(c.dims[0]!==i||c.dims[1]!==t.numHeads||c.dims[2]!==s||c.dims[3]!==y)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:i,sequenceLength:s,pastSequenceLength:m,kvSequenceLength:h,totalSequenceLength:y,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:p,vHiddenSize:O,headSize:x,vHeadSize:Math.floor(O/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:T,scale:t.scale,broadcastResPosBias:P,passPastInKv:I,qkvFormat:w}},ox=e=>Ie({...e}),eu=Ie({perm:[0,2,1,3]}),Tb=(e,t,n,o,u,l,d)=>{let c=[o,u,l],a=R.size(c),r=[{type:12,data:a},{type:12,data:d},{type:12,data:l}],i=s=>{let p=ee("qkv_with_bias",t.dataType,c),h=M("qkv",t.dataType,c),m=M("bias",n.dataType,c),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${s.registerUniforms(b).declareVariables(h,m,p)}
  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:c,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:r}),getShaderSource:i},{inputs:[t,n],outputs:[-1]})[0]},_i=(e,t,n,o,u,l,d,c)=>{let a=l;if(d&&R.size(d.dims)>0){if(o===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return a=Tb(e,l,d,t,o,n*u,c),a=a.reshape([t,o,n,u]),n===1||o===1?a:e.compute(ht(a,eu.perm),{inputs:[a],outputs:[-1]})[0]}else return l.dims.length===3&&(a=l.reshape([t,o,n,u])),n===1||o===1?a:e.compute(ht(a,eu.perm),{inputs:[a],outputs:[-1]})[0]},ax=(e,t)=>{let n=$b(e.inputs,t),o=e.inputs[0],u=nt(e.inputs,1),l=nt(e.inputs,2),d=nt(e.inputs,3),c=nt(e.inputs,4),a=nt(e.inputs,5),r=nt(e.inputs,6),i=nt(e.inputs,7);if(o.dims.length===5)throw new Error("Packed QKV is not implemented");if(u?.dims.length===5)throw new Error("Packed KV is not implemented");let s=u&&l&&u.dims.length===4&&l.dims.length===4,p=_i(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,o,d,0);if(s)return Ei(e,p,u,l,c,void 0,r,i,a,n);if(!u||!l)throw new Error("key and value must be provided");let h=_i(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.headSize,u,d,n.hiddenSize),m=_i(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.vHeadSize,l,d,2*n.hiddenSize);Ei(e,p,h,m,c,void 0,r,i,a,n)}}),Ib,Sb,Ob,Eb,xl,ux,lx,dx=C(()=>{"use strict";ae(),se(),Ue(),ue(),Ib=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Sb=(e,t)=>{let n=[],o=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(u=>n.push(Number(u))),o=n.length),Ie({numOutputs:o,axis:t.axis,splitSizes:n})},Ob=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${re("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Eb=e=>{let t=e.length,n=[];for(let o=0;o<t;++o){let u=e[o].setByIndices("indices","input[global_idx]");t===1?n.push(u):o===0?n.push(`if (output_number == ${o}u) { ${u} }`):o===t-1?n.push(`else { ${u} }`):n.push(`else if (output_number == ${o}) { ${u} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${n.join(`
`)}
      }`},xl=(e,t)=>{let n=e[0].dims,o=R.size(n),u=e[0].dataType,l=R.normalizeAxis(t.axis,n.length),d=new Array(t.numOutputs),c=M("input",u,n.length),a=new Array(t.numOutputs),r=[],i=[],s=0,p=[{type:12,data:o}];for(let m=0;m<t.numOutputs;m++){s+=t.splitSizes[m],a[m]=s;let b=n.slice();b[l]=t.splitSizes[m],i.push(b),d[m]=ee(`output${m}`,u,b.length),r.push({dims:i[m],dataType:e[0].dataType})}p.push({type:12,data:a},...ie(n,...i));let h=m=>`
  ${m.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",a.length).declareVariables(c,...d)}
  ${Ob(a.length)}
  ${Eb(d)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${c.offsetToIndices("global_idx")};
    var index = ${c.indicesGet("indices",l)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${re("uniforms.size_in_split_axis","output_number - 1u",a.length)};
      ${c.indicesSet("indices",l,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:h,getRunData:()=>({outputs:r,dispatchGroup:{x:Math.ceil(o/64)},programUniforms:p})}},ux=(e,t)=>{Ib(e.inputs);let n=e.inputs.length===1?t:Sb(e.inputs,t);e.compute(xl(e.inputs,n),{inputs:[0]})},lx=e=>{let t=e.axis,n=e.splitSizes,o=e.numOutputs<0?n.length:e.numOutputs;if(o!==n.length)throw new Error("numOutputs and splitSizes length must be equal");return Ie({axis:t,numOutputs:o,splitSizes:n})}}),Ab,Ro,cx,px=C(()=>{"use strict";ae(),se(),Ue(),ue(),Ab=(e,t)=>{let[n,o,u,l]=e,{numHeads:d,rotaryEmbeddingDim:c}=t;if(n.dims.length!==3&&n.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${n.dims.length}`);if(!R.areEqual(o.dims,[])&&!R.areEqual(o.dims,[1])&&o.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${o.dims.length}`);if(u.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${u.dims.length}`);if(l.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${l.dims.length}`);if(!R.areEqual(u.dims,l.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(c>0&&d===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let a=n.dims[0],r=n.dims[n.dims.length-2],i=u.dims[0],s=R.sizeFromDimension(n.dims,1)/r,p=c===0?u.dims[1]*2:s/d;if(c>p)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(o.dims.length===2){if(a!==o.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${o.dims[0]}`);if(r!==o.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${o.dims[1]}`)}if(r>i)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(p/2!==u.dims[1]&&c/2!==u.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${u.dims[1]}`)},Ro=(e,t)=>{let{interleaved:n,numHeads:o,rotaryEmbeddingDim:u,scale:l}=t,d=e[0].dims[0],c=R.sizeFromDimension(e[0].dims,1),a=e[0].dims[e[0].dims.length-2],r=c/a,i=e[2].dims[1],s=u===0?i*2:r/o,p=new Array(d,a,r/s,s-i),h=R.computeStrides(p),m=[{type:1,data:l},{type:12,data:p},{type:12,data:h},...e[0].dims.length===3?new Array({type:12,data:[c,r,s,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[c,s,a*s,1]}):[],...ie(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=x=>{let w=M("input",e[0].dataType,e[0].dims.length),y=M("position_ids",e[1].dataType,e[1].dims.length),T=M("cos_cache",e[2].dataType,e[2].dims.length),I=M("sin_cache",e[3].dataType,e[3].dims.length),O=ee("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:p.length},{name:"global_strides",type:"u32",length:h.length},{name:"input_output_strides",type:"u32",length:h.length}]),`
        ${x.declareVariables(w,y,T,I,O)}

        ${x.mainStart(Pn)}
          let half_rotary_emb_dim = uniforms.${T.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${y.broadcastedIndicesToOffset("bsnh.xy",ee("",y.type.tensor,2))};
            let position_id =
                u32(${y.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${n});
            let j = i + select(half_rotary_emb_dim, 1, ${n});
            let re = ${w.getByOffset("i")} * ${T.get("position_id","bsnh[3]")} -
                ${w.getByOffset("j")} * ${I.get("position_id","bsnh[3]")};
            ${O.setByOffset("i","re")}
            let im = ${w.getByOffset("i")} * ${I.get("position_id","bsnh[3]")} +
                ${w.getByOffset("j")} * ${T.get("position_id","bsnh[3]")};
            ${O.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${O.setByOffset("k",w.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Ie({interleaved:n}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(R.size(p)/Pn)},programUniforms:m})}},cx=(e,t)=>{Ab(e.inputs,t),e.compute(Ro(e.inputs,t))}}),Pb,kb,tu,Db,hx,xA=C(()=>{"use strict";Ue(),ae(),Kl(),sx(),dx(),$r(),px(),ue(),Pb=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let n=e[0],o=e[1],u=e[2],l=e[3],d=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let c=!1,a=n.dims[0],r=n.dims[1],i=n.dims.length===3?c?n.dims[2]/3:n.dims[2]:t.numHeads*n.dims[4],s=r,p=0,h=!o||o.dims.length===0,m=Math.floor(h?i/(t.numHeads+2*t.kvNumHeads):i/t.numHeads);h&&(i=m*t.numHeads);let b=l&&l.dims.length!==0,x=d&&d.dims.length!==0;if(b&&l.dims.length===4&&l.dims[0]===a&&l.dims[1]!==t.kvNumHeads&&l.dims[2]===t.kvNumHeads&&l.dims[3]===m)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&x){if(l.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');p=l.dims[2]}else if(b||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let w=1;if(o&&o.dims.length>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(o.dims.length<3||o.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==o.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(o.dims.length===3){if(n.dims[2]%o.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');s=o.dims[1]}else if(o.dims.length===5){if(o.dims[2]!==t.numHeads||o.dims[3]!==2||o.dims[4]!==m)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(u)throw new Error('Expect "value" be none when "key" has packed kv format.');s=o.dims[1]}else{if(o.dims[1]!==t.numHeads||o.dims[3]!==m)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');s=o.dims[2]}}else{if(n.dims.length!==3&&n.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(n.dims.length===5&&(n.dims[2]!==t.numHeads||n.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');w=3}let y=0,T=!1,I=t.kvNumHeads?m*t.kvNumHeads:i;if(u&&u.dims.length>0){if(u.dims.length!==3&&u.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==u.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(u.dims.length===3){if(s!==u.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');I=u.dims[2]}else{if(s!==u.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');I=u.dims[1]*u.dims[3],T=!0}}let O=e.length>4?e[5]:void 0;if(O){if(O.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let P=O.dims.reduce((k,S)=>k*S,1);if(P!==a)throw new Error(`seqlens_k must have batch_size (${a}) elements, got ${P}.`);for(let k=0;k<O.dims.length;k++)if(O.dims[k]!==1&&O.dims[k]!==a)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${a}), got dims[${k}] = ${O.dims[k]}.`)}return{batchSize:a,sequenceLength:r,pastSequenceLength:p,kvSequenceLength:s,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:i,vHiddenSize:I,headSize:m,vHeadSize:Math.floor(I/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:y,scale:t.scale,broadcastResPosBias:!1,passPastInKv:T,qkvFormat:w}},kb=Ie({perm:[0,2,1,3]}),tu=(e,t,n)=>{let o=t,u=n.kvNumHeads;return t.dims.length===3&&n.kvSequenceLength!==0&&(o=t.reshape([n.batchSize,n.kvSequenceLength,u,n.headSize]),o=e.compute(ht(o,kb.perm),{inputs:[o],outputs:[-1]})[0]),o},Db=(e,t,n,o)=>{let u=7,l=["type","type"],d=[e*t],c=e*t,a=[{type:12,data:c},{type:12,data:t},{type:12,data:e}],r=i=>{let s=M("seq_lens",n.dataType,n.dims),p=M("total_seq_lens",o.dataType,o.dims),h=ee("pos_ids",u,d),m=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${i.registerUniforms(m).declareVariables(s,p,h)}
  ${i.mainStart()}
    ${i.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${p.getByOffset("0")});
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
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:d,dataType:u}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:a}),getShaderSource:r}},hx=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let n=Pb(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let o=e.inputs[0],u=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,l=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,d=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,c=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,a=e.inputs.length>4?e.inputs[5]:void 0,r=e.inputs.length>5?e.inputs[6]:void 0,i=n.kvNumHeads?n.kvNumHeads:n.numHeads,s=Ie({axis:2,numOutputs:3,splitSizes:[n.numHeads*n.headSize,i*n.headSize,i*n.headSize]}),[p,h,m]=!u&&!l?e.compute(xl([o],s),{inputs:[o],outputs:[-1,-1,-1]}):[o,u,l],b,x;if(t.doRotary){let I=e.compute(Db(n.batchSize,n.sequenceLength,a,r),{inputs:[a,r],outputs:[-1]})[0],O=e.inputs[7],P=e.inputs[8],k=Ie({interleaved:t.rotaryInterleaved!==0,numHeads:n.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),S=[p,I,O,P],B=[-1];b=e.compute(Ro(S,k),{inputs:S,outputs:B})[0],S.splice(0,1,h);let q=Ie({interleaved:t.rotaryInterleaved!==0,numHeads:n.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});x=e.compute(Ro(S,q),{inputs:S,outputs:B})[0]}let w=_i(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,t.doRotary?b:p,void 0,0),y=tu(e,t.doRotary?x:h,n),T=tu(e,m,n);Ei(e,w,y,T,void 0,void 0,d,c,void 0,n,a,r)}}),ru,Cb,Nb,fx,$A=C(()=>{"use strict";ae(),se(),$r(),ue(),ru=(e,t,n,o,u,l,d,c)=>{let a=je(l),r=a===1?"f32":`vec${a}f`,i=a===1?"vec2f":`mat2x${a}f`,s=u*d,p=64;s===1&&(p=256);let h=[u,d,l/a],m=[u,d,2],b=["rank","type","type"],x=[];x.push(...ie(h,m));let w=y=>{let T=M("x",t.dataType,3,a),I=M("scale",n.dataType,n.dims),O=M("bias",o.dataType,o.dims),P=ee("output",1,3,2),k=[T,I,O,P];return`
  var<workgroup> workgroup_shared : array<${i}, ${p}>;
  const workgroup_size = ${p}u;
  ${y.declareVariables(...k)}
  ${y.mainStart(p)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${r}(0);
    var squared_sum = ${r}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${r}(${T.get("batch","channel","h")});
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
      let sum_final = ${vr("workgroup_shared[0][0]",a)} / f32(hight * ${a});
      let squared_sum_final = ${vr("workgroup_shared[0][1]",a)} / f32(hight * ${a});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${c}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${a};${c};${p}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:m,dataType:1}],dispatchGroup:{x:s},programUniforms:x}),getShaderSource:w},{inputs:[t,n,o],outputs:[-1]})[0]},Cb=(e,t,n)=>{let o=t[0].dims,u=o,l=2,d=o[0],c=o[1],a=R.sizeFromDimension(o,l),r=je(a),i=R.size(u)/r,s=ru(e,t[0],t[1],t[2],d,a,c,n.epsilon),p=[d,c,a/r],h=[d,c],m=["type","none"],b=x=>{let w=M("x",t[0].dataType,p.length,r),y=M("scale_shift",1,h.length,2),T=ee("output",t[0].dataType,p.length,r),I=[w,y,T];return`
  ${x.registerUniform("output_size","u32").declareVariables(...I)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${T.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${y.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${w.getByOffset("global_idx")} * ${T.type.value}(scale_shift.x) + ${T.type.value}(scale_shift.y);
      ${T.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${r}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:u,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},...ie(p,h,p)]}),getShaderSource:b},{inputs:[t[0],s]})},Nb=(e,t,n)=>{let o=t[0].dims,u=o,l=o[0],d=o[o.length-1],c=R.sizeFromDimension(o,1)/d,a=je(d),r=R.size(u)/a,i=[{type:12,data:c},{type:12,data:Math.floor(d/a)}],s=["type","type"],p=!1,h=[0,o.length-1];for(let w=0;w<o.length-2;w++)p=p||o[w+1]!==1,h.push(w+1);p=p&&o[o.length-1]!==1;let m=p?e.compute(ht(e.inputs[0],h),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:o.length},(w,y)=>o[h[y]])),b=ru(e,m,t[1],t[2],l,c,d,n.epsilon),x=w=>{let y=Xe(t[0].dataType),T=a===1?"vec2f":`mat${a}x2f`,I=k=>{let S=k===0?"x":"y",B=a===1?"f32":`vec${a}f`;switch(a){case 1:return`${y}(${B}(scale.${S}))`;case 2:return`vec2<${y}>(${B}(scale[0].${S}, scale[1].${S}))`;case 4:return`vec4<${y}>(${B}(scale[0].${S}, scale[1].${S}, scale[2].${S}, scale[3].${S}))`;default:throw new Error(`Not supported compoents ${a}`)}},O=M("input",t[0].dataType,t[0].dims,a),P=ee("output",t[0].dataType,u,a);return`
  @group(0) @binding(0) var<storage, read> input : array<${O.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${T}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${P.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${w.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${I(0)}, ${I(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${a}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:u,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:i}),getShaderSource:x},{inputs:[t[0],b]})},fx=(e,t)=>{t.format==="NHWC"?Nb(e,e.inputs,t):Cb(e,e.inputs,t)}}),zb,Rb,mx,TA=C(()=>{"use strict";ae(),se(),ue(),zb=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Rb=(e,t,n)=>{let o=t.simplified,u=e[0].dims,l=e[1],d=!o&&e[2],c=u,a=R.normalizeAxis(t.axis,u.length),r=R.sizeToDimension(u,a),i=R.sizeFromDimension(u,a),s=R.size(l.dims),p=d?R.size(d.dims):0;if(s!==i||d&&p!==i)throw new Error(`Size of X.shape()[axis:] == ${i}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${s} and bias size of ${p}`);let h=[];for(let O=0;O<u.length;++O)O<a?h.push(u[O]):h.push(1);let m=je(i),b=["type","type"],x=[{type:12,data:r},{type:1,data:i},{type:12,data:Math.floor(i/m)},{type:1,data:t.epsilon}];d&&b.push("type");let w=n>1,y=n>2,T=O=>{let P=Xe(e[0].dataType),k=[M("x",e[0].dataType,e[0].dims,m),M("scale",l.dataType,l.dims,m)];d&&k.push(M("bias",d.dataType,d.dims,m)),k.push(ee("output",e[0].dataType,c,m)),w&&k.push(ee("mean_data_output",1,h)),y&&k.push(ee("inv_std_output",1,h));let S=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${O.registerUniforms(S).declareVariables(...k)}
  ${O.mainStart()}
    ${O.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${hl("f32",m)};
    var mean_square_vector = ${hl("f32",m)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Sn(P,m,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${vr("mean_vector",m)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${vr("mean_square_vector",m)} / uniforms.norm_size ${o?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Sn(P,m,"x[j + offset]")};
      let f32scale = ${Sn(P,m,"scale[j]")};
      output[j + offset] = ${k[0].type.value}((f32input ${o?"":"- mean"}) * inv_std_dev * f32scale
        ${d?`+ ${Sn(P,m,"bias[j]")}`:""}
      );
    }

    ${w?"mean_data_output[global_idx] = mean":""};
    ${y?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},I=[{dims:c,dataType:e[0].dataType}];return w&&I.push({dims:h,dataType:1}),y&&I.push({dims:h,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${m};${n};${o}`,inputDependencies:b},getRunData:()=>({outputs:I,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:x}),getShaderSource:T}},mx=(e,t)=>{zb(e.inputs),e.compute(Rb(e.inputs,t,e.outputCount))}}),Mb,gx,IA=C(()=>{"use strict";se(),Ql(),ed(),Mb=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},gx=e=>{Mb(e.inputs);let t=An.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let n=t[t.length-1],o=e.inputs[0].dims[e.inputs[0].dims.length-1];if(n<8&&o<8)e.compute(Jl(e.inputs,{activation:""},t));else{let u=t[t.length-2],l=R.size(e.inputs[0].dims.slice(0,-2)),d=R.size(e.inputs[1].dims.slice(0,-2));if(l!==1&&u===1&&d===1){let c=e.inputs[0].reshape([1,l,o]),a=e.inputs[1].reshape([1,o,n]),r=[1,l,n],i=[c,a];e.compute(zo(i,{activation:""},t,r),{inputs:i})}else e.compute(zo(e.inputs,{activation:""},t))}}}),Fb,Bb,Lb,bx,yx,SA=C(()=>{"use strict";ae(),se(),Ue(),ue(),Fb=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let n=e[0],o=n.dims.length;if(n.dims[o-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let u=Math.floor((t.k+t.blockSize-1)/t.blockSize),l=t.blockSize/8*t.bits,d=e[1];if(!R.areEqual(d.dims,[t.n,u,l]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let c=e[2].dims;if(R.size(c)!==t.n*u)throw new Error("scales input size error.");if(e.length===4){let a=e[3].dims,r=t.n*(t.bits===8?u:Math.floor((u*t.bits+7)/8));if(R.size(a)!==r)throw new Error("zeroPoints input size error.")}},Bb=(e,t)=>{let n=e[0].dims,o=n.length,u=n[o-2],l=t.k,d=t.n,c=n.slice(0,o-2),a=R.size(c),r=e[1].dims[2]/4,i=e[0].dataType,s=je(t.k),p=je(r),h=je(d),m=c.concat([u,d]),b=u>1&&d/h%2===0?2:1,x=R.size(m)/h/b,w=64,y=[],T=[a,u,l/s],I=R.convertShape(e[1].dims).slice();I.splice(-1,1,r/p),y.push(...ie(T)),y.push(...ie(I)),y.push(...ie(e[2].dims)),e.length===4&&y.push(...ie(R.convertShape(e[3].dims)));let O=[a,u,d/h];y.push(...ie(O));let P=k=>{let S=T.length,B=M("a",e[0].dataType,S,s),q=M("b",12,I.length,p),J=M("scales",e[2].dataType,e[2].dims.length),U=[B,q,J],D=e.length===4?M("zero_points",12,e[3].dims.length):void 0;D&&U.push(D);let oe=O.length,$=ee("output",e[0].dataType,oe,h),N=Xe(e[0].dataType),j=(()=>{switch(s){case 1:return`array<${N}, 8>`;case 2:return`mat4x2<${N}>`;case 4:return`mat2x4<${N}>`;default:throw new Error(`${s}-component is not supported.`)}})(),X=Math.floor(32/t.bits),W=Math.floor(X/8),te=()=>{let K="";for(let G=0;G<W;G++){let be=G*t.bits*4,we=be+t.bits;K+=`
          // reuse a data (pass ${G})
            var input_offset${G>0?G:""} = ${G===0?B.indicesToOffset(`${B.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${G>0?G:""}: ${j};
            for (var j${G>0?G:""}: u32 = 0; j${G>0?G:""} < ${8/s}; j${G>0?G:""}++) {
              a_data${G>0?G:""}[j${G>0?G:""}] = ${B.getByOffset(`input_offset${G>0?G:""}`)};
              input_offset${G>0?G:""}++;
            }
          `;for(let ye=0;ye<h*b;ye++)K+=`
            b_value = ${p===1?`b${ye}_data`:`b${ye}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${G*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${be}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${we}u) & b_mask);`}
            b_quantized_values = ${j}(${Array.from({length:4},(Ve,Pe)=>`${N}(b_value_lower[${Pe}]), ${N}(b_value_upper[${Pe}])`).join(", ")});
            b_dequantized_values = ${s===1?`${j}(${Array.from({length:8},(Ve,Pe)=>`(b_quantized_values[${Pe}] - ${D?`zero_point${ye}`:"zero_point"}) * scale${ye}`).join(", ")});`:`(b_quantized_values - ${j}(${Array(8).fill(`${D?`zero_point${ye}`:"zero_point"}`).join(",")})) * scale${ye};`};
            workgroup_shared[local_id.x * ${b} + ${Math.floor(ye/h)}]${h>1?`[${ye%h}]`:""} += ${Array.from({length:8/s},(Ve,Pe)=>`${s===1?`a_data${G>0?G:""}[${Pe}] * b_dequantized_values[${Pe}]`:`dot(a_data${G>0?G:""}[${Pe}], b_dequantized_values[${Pe}])`}`).join(" + ")};
          `}return K},L=()=>{let K=`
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
            `;for(let G=0;G<h*b;G++)K+=`
            let scale${G} = ${J.getByOffset("col_index * nBlocksPerCol + block")};
            ${D?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${D.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${G} = ${N}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return K},Q=()=>{let K=`col_index = col * ${h};`;for(let G=0;G<h*b;G++)K+=`
            let b${G}_data = ${q.getByIndices(`${q.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return K+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${j};
            var b_dequantized_values: ${j};`,K};return`
        var<workgroup> workgroup_shared: array<${$.type.value}, ${b*w}>;
        ${k.declareVariables(...U,$)}
        ${k.mainStart([w,1,1])}
          let output_indices = ${$.offsetToIndices(`(global_idx / ${w}) * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${w}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/s};
            ${L()}
            for (var word: u32 = 0; word < ${r}; word += ${p}) {
              ${Q()}
              for (var i: u32 = 0; i < ${p}; i++) {
                ${te()}
                word_offset += ${X/s};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${b}) {
            var output_value: ${$.type.value} = ${$.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${w}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${b};
            }
            ${$.setByIndices(`${$.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${s};${p};${h};${b};${w}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:m,dataType:i}],dispatchGroup:{x},programUniforms:y}),getShaderSource:P}},Lb=(e,t)=>{let n=e[0].dims,o=n.length,u=n[o-2],l=t.k,d=t.n,c=n.slice(0,o-2),a=R.size(c),r=e[1].dims[2]/4,i=e[0].dataType,s=je(t.k),p=je(r),h=c.concat([u,d]),m=128,b=d%8===0?8:d%4===0?4:1,x=m/b,w=Math.floor(32/t.bits),y=x*p*w,T=y/s,I=y/t.blockSize,O=R.size(h)/b,P=[],k=[a,u,l/s],S=R.convertShape(e[1].dims).slice();S.splice(-1,1,r/p),P.push(...ie(k)),P.push(...ie(S)),P.push(...ie(e[2].dims)),e.length===4&&P.push(...ie(R.convertShape(e[3].dims)));let B=[a,u,d];P.push(...ie(B));let q=J=>{let U=k.length,D=M("a",e[0].dataType,U,s),oe=M("b",12,S.length,p),$=M("scales",e[2].dataType,e[2].dims.length),N=[D,oe,$],j=e.length===4?M("zero_points",12,e[3].dims.length):void 0;j&&N.push(j);let X=B.length,W=ee("output",e[0].dataType,X),te=Xe(e[0].dataType),L=()=>{switch(s){case 1:return`
          let a_data0 = vec4<${te}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${te}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${te}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${te}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${s}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${D.type.value}, ${T}>;
        var<workgroup> inter_results: array<array<${W.type.value}, ${x}>, ${b}>;
        ${J.declareVariables(...N,W)}
        ${J.mainStart([x,b,1])}
          let output_indices = ${W.offsetToIndices(`workgroup_index * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${I} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${T};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${T}; a_offset += ${m})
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
            let block = tile * ${I} + local_id.x;
            ${j?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${j.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${te}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${te}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${$.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${oe.getByIndices(`${oe.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/s};
            for (var i: u32 = 0; i < ${p}; i++) {
              let b_value = ${p===1?"b_data":"b_data[i]"};
              ${(()=>{let Q=Math.floor(w/8),K="";for(let G=0;G<Q;G++){let be=G*t.bits*4,we=be+t.bits;K+=`
              ${L()}
              {${t.bits===2?`
                let half_word = b_value >> ${G*16}u;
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
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${s};${p};${x};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:h,dataType:i}],dispatchGroup:{x:O},programUniforms:P}),getShaderSource:q}},bx=(e,t)=>{Fb(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Lb(e.inputs,t)):e.compute(Bb(e.inputs,t))},yx=e=>Ie(e)}),jb,Ub,Vb,qb,Gb,Wb,Hb,Kb,_x,OA=C(()=>{"use strict";ae(),se(),ue(),jb=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Ub=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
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
      `},Vb=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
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
          `},qb=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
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
          `},Gb=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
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
          `},Wb=(e,t,n)=>{switch(n.mode){case 0:return Ub(e,t,n.pads.length);case 1:return Vb(e,t,n.pads.length);case 2:return qb(e,t,n.pads.length);case 3:return Gb(e,t,n.pads.length);default:throw new Error("Invalid mode")}},Hb=(e,t)=>{let n=R.padShape(e[0].dims.slice(),t.pads),o=e[0].dims,u=R.size(n),l=[{type:12,data:u},{type:6,data:t.pads}],d=e.length>=3&&e[2].data;t.mode===0&&l.push({type:d?e[2].dataType:1,data:t.value}),l.push(...ie(e[0].dims,n));let c=["rank"],a=r=>{let i=ee("output",e[0].dataType,n.length),s=M("x",e[0].dataType,o.length),p=s.type.value,h=Wb(i,o.length,t),m=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&m.push({name:"constant_value",type:d?p:"f32"}),`
            ${r.registerUniforms(m).declareVariables(s,i)}
            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${i.offsetToIndices("global_idx")};

            var value = ${p}(0);
            ${h}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${d}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(R.size(n)/64)},programUniforms:l}),getShaderSource:a}},Kb=(e,t)=>{if(e.length>1){let n=e[1].getBigInt64Array(),o=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,u=e[0].dims.length,l=new Int32Array(2*u).fill(0);if(e.length>=4){let c=e[3].getBigInt64Array();for(let a=0;a<c.length;a++)l[Number(c[a])]=Number(n[a]),l[Number(c[a])+u]=Number(n[a+c.length])}else n.forEach((c,a)=>l[Number(a)]=Number(c));let d=[];return l.forEach(c=>d.push(c)),{mode:t.mode,value:o,pads:d}}else return t},_x=(e,t)=>{jb(e.inputs);let n=Kb(e.inputs,t);e.compute(Hb(e.inputs,n),{inputs:[0]})}}),ui,nu,iu,ou,au,Xb,Zb,su,uu,wx,vx,lu,xx,$x,du,Tx,Ix,Sx,Ox,EA=C(()=>{"use strict";tt(),ae(),se(),ue(),ui=e=>{if(le.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},nu=(e,t,n)=>{let o=t.format==="NHWC",u=e.dims.slice();o&&u.splice(1,0,u.pop());let l=Object.hasOwnProperty.call(t,"dilations"),d=t.kernelShape.slice(),c=t.strides.slice(),a=l?t.dilations.slice():[],r=t.pads.slice();Co.adjustPoolAttributes(n,u,d,c,a,r);let i=Co.computePoolOutputShape(n,u,c,a,d,r,t.autoPad,t.ceilMode),s=Object.assign({},t);l?Object.assign(s,{kernelShape:d,strides:c,pads:r,dilations:a,cacheKey:t.cacheKey}):Object.assign(s,{kernelShape:d,strides:c,pads:r,cacheKey:t.cacheKey});let p=i.slice();return p.push(p.splice(1,1)[0]),[s,o?p:i]},iu=(e,t)=>{let n=t.format==="NHWC",o=R.size(e),u=R.size(t.kernelShape),l=[{type:12,data:o},{type:12,data:u}],d=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let c=t.kernelShape[t.kernelShape.length-1],a=t.strides[t.strides.length-1],r=t.pads[t.pads.length/2-1],i=t.pads[t.pads.length-1],s=!!(r+i);l.push({type:12,data:c},{type:12,data:a},{type:12,data:r},{type:12,data:i}),d.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let p=!1;if(t.kernelShape.length===2){let h=t.kernelShape[t.kernelShape.length-2],m=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];p=!!(b+x),l.push({type:12,data:h},{type:12,data:m},{type:12,data:b},{type:12,data:x}),d.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[l,d,!0,s,p]}else{if(n)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let c=R.computeStrides(t.kernelShape);l.push({type:12,data:c},{type:12,data:t.pads},{type:12,data:t.strides}),d.push({name:"kernelStrides",type:"u32",length:c.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let a=t.pads.reduce((r,i)=>r+i);return[l,d,!!a,!1,!1]}},ou=(e,t,n,o,u,l,d,c,a,r,i,s)=>{let p=u.format==="NHWC",h=t.type.value,m=ee("output",t.type.tensor,o);if(u.kernelShape.length<=2){let b="",x="",w="",y=n-(p?2:1);if(i?b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${y}] = indices[${y}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${y}] < 0 || xIndices[${y}]
                      >= uniforms.x_shape[${y}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${l}
                }`:b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${y}] = indices[${y}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${l}
                }`,u.kernelShape.length===2){let T=n-(p?3:2);s?x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${T}] < 0 || xIndices[${T}] >= uniforms.x_shape[${T}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                `,w=`
              }
            `}return`
            ${e.registerUniforms(a).declareVariables(t,m)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${m.offsetToIndices("global_idx")};
              var xIndices = ${m.offsetToIndices("global_idx")};

              var value = ${h}(${c});
              var pad = 0;
              ${x}
              ${b}
              ${w}
              ${d}

              output[global_idx] = value;
            }`}else{if(p)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let b=u.kernelShape.length,x=u.pads.length,w="";return r?w=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${l}
              }`:w=`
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

              var value = ${h}(${c});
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
                  ${w}
              }
              ${d}

              output[global_idx] = value;
            }`}},au=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Xb=e=>`${au(e)};${e.countIncludePad}`,Zb=e=>`${au(e)};${e.storageOrder};${e.dilations}`,su=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),uu=(e,t,n,o)=>{let[u,l]=nu(t,o,n),d=M("x",t.dataType,t.dims.length),c=d.type.value,a="value += x_val;",r="";u.countIncludePad?r+=`value /= ${c}(uniforms.kernelSize);`:r+=`value /= ${c}(i32(uniforms.kernelSize) - pad);`;let[i,s,p,h,m]=iu(l,u);i.push(...ie(t.dims,l));let b=["rank"];return{name:e,shaderCache:{hint:`${o.cacheKey};${p};${h};${m}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(R.size(l)/64)},programUniforms:i}),getShaderSource:x=>ou(x,d,t.dims.length,l.length,u,a,r,0,s,p,h,m)}},wx=e=>{let t=e.count_include_pad!==0,n=su(e);if(n.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let o={countIncludePad:t,...n,cacheKey:""};return{...o,cacheKey:Xb(o)}},vx=(e,t)=>{ui(e.inputs),e.compute(uu("AveragePool",e.inputs[0],!1,t))},lu={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},xx=e=>{let t=e.format;return{format:t,...lu,cacheKey:t}},$x=(e,t)=>{ui(e.inputs),e.compute(uu("GlobalAveragePool",e.inputs[0],!0,t))},du=(e,t,n,o)=>{let[u,l]=nu(t,o,n),d=`
      value = max(x_val, value);
    `,c="",a=M("x",t.dataType,t.dims.length),r=["rank"],[i,s,p,h,m]=iu(l,u);return i.push(...ie(t.dims,l)),{name:e,shaderCache:{hint:`${o.cacheKey};${p};${h};${m}`,inputDependencies:r},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(R.size(l)/64)},programUniforms:i}),getShaderSource:b=>ou(b,a,t.dims.length,l.length,u,d,c,t.dataType===10?-65504:-1e5,s,p,h,m)}},Tx=(e,t)=>{ui(e.inputs),e.compute(du("MaxPool",e.inputs[0],!1,t))},Ix=e=>{let t=e.storage_order,n=e.dilations,o=su(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(o.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let u={storageOrder:t,dilations:n,...o,cacheKey:""};return{...u,cacheKey:Zb(u)}},Sx=e=>{let t=e.format;return{format:t,...lu,cacheKey:t}},Ox=(e,t)=>{ui(e.inputs),e.compute(du("GlobalMaxPool",e.inputs[0],!0,t))}}),Yb,Jb,Ex,Ax,AA=C(()=>{"use strict";ae(),se(),Ue(),ue(),Yb=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((n,o)=>n===e[2].dims[o]).reduce((n,o)=>n&&o,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((u,l)=>l===t.axis||u===e[0].dims[l]).reduce((u,l)=>u&&l,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let n=e[0].dims[t.axis],o=e[1].dims[t.axis];if(t.blockSize<Math.ceil(n/o)||t.blockSize>Math.ceil(n/(o-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Jb=(e,t)=>{let n=R.normalizeAxis(t.axis,e[0].dims.length),o=e[0].dataType,u=o===3,l=e[0].dims,d=e[1].dataType,c=R.size(l),a=o===3||o===2,r=a?[Math.ceil(R.size(e[0].dims)/4)]:e[0].dims,i=e[1].dims,s=e.length>2?e[2]:void 0,p=s?a?[Math.ceil(R.size(s.dims)/4)]:s.dims:void 0,h=i.length===0||i.length===1&&i[0]===1,m=h===!1&&i.length===1,b=je(c),x=h&&(!a||b===4),w=x?b:1,y=x&&!a?b:1,T=M("input",a?12:o,r.length,y),I=M("scale",d,i.length),O=s?M("zero_point",a?12:o,p.length):void 0,P=ee("output",d,l.length,w),k=[T,I];O&&k.push(O);let S=[r,i];s&&S.push(p);let B=[{type:12,data:c/w},{type:12,data:n},{type:12,data:t.blockSize},...ie(...S,l)],q=J=>{let U=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${J.registerUniforms(U).declareVariables(...k,P)}
      ${J.mainStart()}
          ${J.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${P.offsetToIndices("global_idx")};

          // Set input x
          ${a?`
            let input = ${T.getByOffset("global_idx / 4")};
            let x_vec = ${u?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${w===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${T.getByOffset("global_idx")};`};

          // Set scale input
          ${h?`let scale_value= ${I.getByOffset("0")}`:m?`
            let scale_index = ${P.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${I.getByOffset("scale_index")};`:`
            var scale_indices: ${I.type.indices} = output_indices;
            let index = ${I.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${I.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${I.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${O?h?a?`
                let zero_point_input = ${O.getByOffset("0")};
                let zero_point_vec =  ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${O.getByOffset("0")}`:m?a?`
                let zero_point_index = ${P.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${O.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${P.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${O.getByOffset("zero_point_index")};`:a?`
                let zero_point_offset = ${I.indicesToOffset("scale_indices")};
                let zero_point_input = ${O.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${O.getByIndices("scale_indices")};`:`let zero_point_value = ${a?u?"i32":"u32":T.type.value}(0);`};
      // Compute and write output
      ${P.setByOffset("global_idx",`${P.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:O?["rank","rank","rank"]:["rank","rank"]},getShaderSource:q,getRunData:()=>({outputs:[{dims:l,dataType:d}],dispatchGroup:{x:Math.ceil(c/w/64),y:1,z:1},programUniforms:B})}},Ex=(e,t)=>{Yb(e.inputs,t),e.compute(Jb(e.inputs,t))},Ax=e=>Ie({axis:e.axis,blockSize:e.blockSize})}),Qb,ey,Px,PA=C(()=>{"use strict";tt(),ae(),ue(),Qb=(e,t,n)=>{let o=e===t,u=e<t&&n<0,l=e>t&&n>0;if(o||u||l)throw new Error("Range these inputs' contents are invalid.")},ey=(e,t,n,o)=>{let u=Math.abs(Math.ceil((t-e)/n)),l=[u],d=u,c=[{type:12,data:d},{type:o,data:e},{type:o,data:n},...ie(l)],a=r=>{let i=ee("output",o,l.length),s=i.type.value,p=[{name:"outputSize",type:"u32"},{name:"start",type:s},{name:"delta",type:s}];return`
        ${r.registerUniforms(p).declareVariables(i)}
        ${r.mainStart()}
        ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${s}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${o}`},getShaderSource:a,getRunData:()=>({outputs:[{dims:l,dataType:o}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c})}},Px=e=>{let t=0,n=0,o=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],n=e.inputs[1].getInt32Array()[0],o=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],n=e.inputs[1].getFloat32Array()[0],o=e.inputs[2].getFloat32Array()[0]),le.webgpu.validateInputContent&&Qb(t,n,o),e.compute(ey(t,n,o,e.inputs[0].dataType),{inputs:[]})}}),ty,ry,kx,Dx,kA=C(()=>{"use strict";ae(),se(),Ue(),ue(),ty=(e,t,n,o)=>{if(e!=="none"&&o!=="i32"&&o!=="u32"&&o!=="f32")throw new Error(`Input ${o} is not supported with reduction ${e}.`);let u=`{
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
                ${u}max(bitcast<f32>(oldValue), (${n}))${l}`;case"min":return o==="i32"||o==="u32"?`atomicMin(&${t}, bitcast<${o}>(${n}));`:`${u}min(bitcast<${o}>(oldValue), (${n}))${l}`;case"mul":return`${u}(bitcast<${o}>(oldValue) * (${n}))${l}`;default:throw new Error(`Reduction ${e} is not supported.`)}},ry=(e,t)=>{let n=e[0].dims,o=e[1].dims,u=n,l=1,d=Math.ceil(R.sizeToDimension(o,o.length-1)/l),c=o[o.length-1],a=R.sizeFromDimension(n,c),r=[{type:12,data:d},{type:12,data:c},{type:12,data:a},...ie(e[1].dims,e[2].dims,u)],i=s=>{let p=M("indices",e[1].dataType,e[1].dims.length),h=M("updates",e[2].dataType,e[2].dims.length,l),m=t.reduction!=="none"&&t.reduction!==""?nv("output",e[0].dataType,u.length):ee("output",e[0].dataType,u.length,l);return`
      ${s.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(p,h,m)}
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
    ${ty(t.reduction,"output[data_offset + i]","value",m.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:r}),getShaderSource:i}},kx=e=>Ie({reduction:e.reduction}),Dx=(e,t)=>{e.compute(ry(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),ny,iy,oy,cu,ay,sy,uy,ly,dy,cy,py,hy,pu,fy,my,gy,by,yy,Cx,Nx,DA=C(()=>{"use strict";ae(),se(),Ue(),ue(),ny=(e,t)=>{if(e.every(n=>n>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},iy=(e,t,n)=>{t.every(u=>u>=0&&u<n||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let o=new Array(n).fill(1);return t.forEach((u,l)=>o[u]=e[l]),o},oy=(e,t,n,o,u,l)=>{let[d,c,a]=n>10?[1,2,3]:[-1,e.length>1?1:-1,-1],r=e[0].dims.length;if(d>0&&e.length>d&&e[d].dims.length>0)e[d].getFloat32Array().forEach(i=>l.push(i));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(c>0&&e.length>c&&e[c].dims.length===1&&e[c].dims[0]>0){if(e[c].getFloat32Array().forEach(i=>o.push(i)),o.length!==0&&o.length!==r&&n>=18&&o.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");ny(o,t),t.axes.length>0&&iy(o,t.axes,r).forEach((i,s)=>o[s]=i)}if(a>0&&e.length>a&&e[a].dims.length===1&&e[a].dims[0]>0&&(e[a].getBigInt64Array().forEach(i=>u.push(Number(i))),u.length!==0&&u.length!==r&&n>=18&&u.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(o.length!==0&&o.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(u.length!==0&&u.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof o<"u"&&typeof u<"u"&&o.length>0&&u.length>r)throw new Error("Resize requires only of scales or sizes to be specified")},cu=(e,t,n,o)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${o}(big / (${n}));
  let fract = ${o}(big % (${n})) / ${o}(${n});
  return whole + fract;
`,ay=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${cu("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${cu("xResized","lengthOriginal - 1","lengthResized - 1",t)}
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
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",sy=(e,t,n)=>`fn getNearestPixelFromOriginal(xOriginal: ${n}, isDownSample: bool) -> ${n} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",uy=(e,t,n)=>{let o=new Array(n).fill(0).concat(new Array(n).fill(1)),u=e.length===0?o:e.slice();return t.length>0?(t.forEach((l,d)=>{o[l]=u[d],o[d+n]=u[t.length+d]}),o):u},ly=(e,t,n,o)=>{let u=[];if(n.length>0)if(o.length>0){if(e.forEach(l=>u.push(l)),Math.max(...o)>e.length)throw new Error("axes is out of bound");o.forEach((l,d)=>u[l]=n[d])}else n.forEach(l=>u.push(l));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");u=e.map((l,d)=>Math.round(l*t[d]))}return u},dy=(e,t,n)=>{let o=(()=>{switch(n.keepAspectRatioPolicy){case"not_larger":return n.axes.length>0?Math.min(...n.axes.map(l=>t[l]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return n.axes.length>0?Math.max(...n.axes.map(l=>t[l]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let u=e.slice();return n.axes.length>0?(n.axes.forEach(l=>t[l]=o),n.axes.forEach(l=>u[l]=Math.round(e[l]*t[l]))):(t.fill(o,0,t.length),u.forEach((l,d)=>u[d]=Math.round(l*t[d]))),u},cy=(e,t,n,o,u)=>`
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
    }`,py=(e,t,n,o,u,l,d)=>`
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
    }`,hy=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${re("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,pu=(e,t,n,o)=>e.rank>o?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",n,"batch")};
`:"",fy=(e,t,n,o,u)=>{let[l,d,c,a]=n.length===2?[-1,0,1,-1]:[0,2,3,1],r=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${r} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",d,`max(0, min(row, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",c,`max(0, min(col, ${n[c]} - 1))`)};
      ${pu(e,a,l,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${r} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${r} = originalIndices[${d}];
      var col:${r} = originalIndices[${c}];
      ${o?`if (row < 0 || row > (${n[d]} - 1) || col < 0 || col > (${n[c]} - 1)) {
        return ${u};
      }`:""};
      row = max(0, min(row, ${n[d]} - 1));
      col = max(0, min(col, ${n[c]} - 1));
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
    }`},my=(e,t,n,o,u,l,d,c,a,r)=>{let i=n.length===2,s=!0,[p,h]=i?[0,1]:s?[2,3]:[1,2],m=e.type.value,b=x=>{let w=x===p?"row":"col";return`
      fn ${w}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${m} {
        var output_index = ${t.indicesGet("output_indices",x)};
        var originalIdx: ${m} = getOriginalCoordinateFromResizedCoordinate(output_index, ${u[x]},
        ${o[x]}, ${n[x]}, ${l[x]}, ${l[x]} + ${n.length});
        var fractOriginalIdx: ${m} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${c} && (originalIdx < 0 || originalIdx > (${n[x]} - 1))) {
          return ${a};
        }
        var data: array<${m}, 4> = array<${m}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${w}: ${m} = originalIdx + ${m}(i);
          if (${w} < 0 || ${w} >= ${n[x]}) {
            ${r?`coefs[i + 1] = 0.0;
                        continue;`:c?`return ${a};`:`${w} = max(0, min(${w}, ${n[x]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",x,`u32(${w})`)};
          data[i + 1] = ${x===p?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${b(p)};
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
    `},gy=(e,t,n,o,u)=>{let[l,d,c,a,r]=n.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],i=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${i} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",d,`max(0, min(depth, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",c,`max(0, min(height, ${n[c]} - 1))`)};
      ${e.indicesSet("input_indices",a,`max(0, min(width, ${n[a]} - 1))`)};
      ${pu(e,r,l,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${i} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${i} = originalIndices[${d}];
      var height:${i} = originalIndices[${c}];
      var width:${i} = originalIndices[${a}];
      ${o?`if (depth < 0 || depth > (${n[d]} - 1) || height < 0 || height > (${n[c]} - 1) || width < 0 || (width > ${n[a]} - 1)) {
      return ${u};
        }`:""};

    depth = max(0, min(depth, ${n[d]} - 1));
      height = max(0, min(height, ${n[c]} - 1));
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
    }`},by=(e,t,n,o,u,l)=>{let d=e.dims,c=uy(l,t.axes,d.length),a=ly(d,o,u,t.axes),r=o.slice();o.length===0&&(r=d.map((y,T)=>y===0?1:a[T]/y),t.keepAspectRatioPolicy!=="stretch"&&(a=dy(d,r,t)));let i=ee("output",e.dataType,a.length),s=M("input",e.dataType,d.length),p=R.size(a),h=d.length===a.length&&d.every((y,T)=>y===a[T]),m=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,x=s.type.value,w=y=>`
      ${h?"":`
      ${ay(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${hy(s,d)};
              ${sy(t.nearestMode,n,x)};
              ${py(s,i,d,a,r.length,c.length,m)};
              `;case"linear":return`
              ${cy(i,d,a,r.length,c.length)};
              ${(()=>{if(d.length===2||d.length===4)return`${fy(s,i,d,m,b)}`;if(d.length===3||d.length===5)return`${gy(s,i,d,m,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(d.length===2||d.length===4)return`${my(s,i,d,a,r,c,t.cubicCoeffA,m,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${y.registerUniform("output_size","u32").registerUniform("scales","f32",r.length).registerUniform("roi","f32",c.length).declareVariables(s,i)}
      ${y.mainStart()}
        ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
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
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${n}|${r.length>0?t.mode==="cubic"?r:r.length:""}|${u.length>0?u:""}|${c.length>0?c:""}|${h}|${t.mode==="nearest"?d.length:d}`,inputDependencies:["rank"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:[{type:12,data:p},{type:1,data:r},{type:1,data:c},...ie(d,a)]})}},yy=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},Cx=(e,t)=>{let n=[],o=[],u=[],l=yy(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");oy(e.inputs,t,l,n,o,u),e.compute(by(e.inputs[0],t,l,n,o,u),{inputs:[0]})},Nx=e=>{let t=e.antialias,n=e.axes,o=e.coordinateTransformMode,u=e.cubicCoeffA,l=e.excludeOutside!==0,d=e.extrapolationValue,c=e.keepAspectRatioPolicy,a=e.mode,r=e.nearestMode===""?"simple":e.nearestMode;return Ie({antialias:t,axes:n,coordinateTransformMode:o,cubicCoeffA:u,excludeOutside:l,extrapolationValue:d,keepAspectRatioPolicy:c,mode:a,nearestMode:r})}}),_y,wy,zx,CA=C(()=>{"use strict";ae(),se(),ue(),_y=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],n=e[1],o=e[2];if(t.dataType!==n.dataType||t.dataType!==o.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(n.dims.length!==3&&n.dims.length!==2)throw new Error("Skip must be 2D or 3D");let u=t.dims[t.dims.length-1],l=t.dims[t.dims.length-2];if(n.dims[n.dims.length-1]!==u)throw new Error("Skip must have the same hidden size as input");if(n.dims[n.dims.length-2]!==l)throw new Error("Skip must have the same sequence length as input");if(o.dims.length!==1)throw new Error("Gamma must be 1D");if(o.dims[o.dims.length-1]!==u)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let d=e[3];if(d.dims.length!==1)throw new Error("Beta must be 1D");if(d.dims[d.dims.length-1]!==u)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let d=e[4];if(d.dims.length!==1)throw new Error("Bias must be 1D");if(d.dims[d.dims.length-1]!==u)throw new Error("Bias must have the same hidden size as input")}},wy=(e,t,n,o)=>{let u=t.simplified,l=e[0].dims,d=R.size(l),c=l,a=d,r=l.slice(-1)[0],i=o?l.slice(0,-1).concat(1):[],s=!u&&e.length>3,p=e.length>4,h=o&&n>1,m=o&&n>2,b=n>3,x=64,w=je(r),y=[{type:12,data:a},{type:12,data:w},{type:12,data:r},{type:1,data:t.epsilon}],T=O=>{let P=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],k=[M("x",e[0].dataType,e[0].dims,w),M("skip",e[1].dataType,e[1].dims,w),M("gamma",e[2].dataType,e[2].dims,w)];s&&k.push(M("beta",e[3].dataType,e[3].dims,w)),p&&k.push(M("bias",e[4].dataType,e[4].dims,w)),k.push(ee("output",e[0].dataType,c,w)),h&&k.push(ee("mean_output",1,i)),m&&k.push(ee("inv_std_output",1,i)),b&&k.push(ee("input_skip_bias_sum",e[0].dataType,c,w));let S=Xe(e[0].dataType),B=Xe(1,w);return`

      ${O.registerUniforms(P).declareVariables(...k)}
      var<workgroup> sum_shared : array<${B}, ${x}>;
      var<workgroup> sum_squared_shared : array<${B}, ${x}>;

      ${O.mainStart([x,1,1])}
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
          let bias_value = ${p?"bias[offset1d + i]":S+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${b?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Sn(S,w,"value")};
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
        let mean = ${vr("sum",w)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${vr("square_sum",w)} / f32(uniforms.hidden_size) ${u?"":"- mean * mean"} + uniforms.epsilon);
        ${h?"mean_output[global_idx] = mean;":""}
        ${m?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${u?"":`- ${S}(mean)`}) *
            ${S}(inv_std_dev) * gamma[offset1d + i]
            ${s?"+ beta[offset1d + i]":""};
        }
      }`},I=[{dims:c,dataType:e[0].dataType}];return n>1&&I.push({dims:i,dataType:1}),n>2&&I.push({dims:i,dataType:1}),n>3&&I.push({dims:l,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${w};${h};${m};${b}`,inputDependencies:e.map((O,P)=>"type")},getShaderSource:T,getRunData:()=>({outputs:I,dispatchGroup:{x:Math.ceil(a/r)},programUniforms:y})}},zx=(e,t)=>{_y(e.inputs);let n=[0];e.outputCount>1&&n.push(-3),e.outputCount>2&&n.push(-3),e.outputCount>3&&n.push(3),e.compute(wy(e.inputs,t,e.outputCount,!1),{outputs:n})}}),vy,li,xy,hu,$y,Ty,Rx,Mx,NA=C(()=>{"use strict";ae(),se(),Ue(),ue(),vy=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((n,o)=>{if(e[o+1].dataType!==6&&e[o+1].dataType!==7)throw new Error(`Input ${o} must be an array of int32 or int64`)})},li=(e,t)=>{let n=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(o=>n.push(Number(o)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(o=>n.push(Number(o)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return n},xy=(e,t)=>{if(e.length>1){let n=li(e,1),o=li(e,2),u=li(e,3);return u.length===0&&(u=[...Array(e[0].dims.length).keys()]),Ie({starts:n,ends:o,axes:u})}else return t},hu=(e,t,n,o,u)=>{let l=e;return e<0&&(l+=n[o[t]]),u[t]<0?Math.max(0,Math.min(l,n[o[t]]-1)):Math.max(0,Math.min(l,n[o[t]]))},$y=(e,t,n)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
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
      }`,Ty=(e,t)=>{let n=e[0].dims,o=R.size(n),u=t.axes.length>0?R.normalizeAxes(t.axes,n.length):[...Array(n.length).keys()],l=li(e,4);l.forEach(w=>w!==0||(()=>{throw new Error("step cannot be 0")})),l.length===0&&(l=Array(u.length).fill(1));let d=t.starts.map((w,y)=>hu(w,y,n,u,l)),c=t.ends.map((w,y)=>hu(w,y,n,u,l));if(u.length!==d.length||u.length!==c.length)throw new Error("start, ends and axes should have the same number of elements");if(u.length!==n.length)for(let w=0;w<n.length;++w)u.includes(w)||(d.splice(w,0,0),c.splice(w,0,n[w]),l.splice(w,0,1));let a=l.map(w=>Math.sign(w));l.forEach((w,y,T)=>{if(w<0){let I=(c[y]-d[y])/w,O=d[y],P=O+I*l[y];d[y]=P,c[y]=O,T[y]=-w}});let r=n.slice(0);u.forEach((w,y)=>{r[w]=Math.ceil((c[w]-d[w])/l[w])});let i={dims:r,dataType:e[0].dataType},s=ee("output",e[0].dataType,r.length),p=M("input",e[0].dataType,e[0].dims.length),h=R.size(r),m=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:d.length},{name:"signs",type:"i32",length:a.length},{name:"steps",type:"u32",length:l.length}],b=[{type:12,data:h},{type:12,data:d},{type:6,data:a},{type:12,data:l},...ie(e[0].dims,r)],x=w=>`
      ${w.registerUniforms(m).declareVariables(p,s)}
        ${$y(p,s,n)}
        ${w.mainStart()}
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${s.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${s.setByOffset("global_idx",p.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${a.length}_${d.length}_${l.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[i],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:b})}},Rx=(e,t)=>{vy(e.inputs,t);let n=xy(e.inputs,t);e.compute(Ty(e.inputs,n),{inputs:[0]})},Mx=e=>{let t=e.starts,n=e.ends,o=e.axes;return Ie({starts:t,ends:n,axes:o})}}),Iy,Sy,Fx,Bx,zA=C(()=>{"use strict";ae(),se(),Ue(),$r(),ue(),Iy=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Sy=(e,t)=>{let n=e.inputs[0],o=n.dims,u=R.size(o),l=o.length,d=R.normalizeAxis(t.axis,l),c=d<o.length-1,a,r=[];c?(r=Array.from({length:l},(k,S)=>S),r[d]=l-1,r[l-1]=d,a=e.compute(ht(n,r),{inputs:[n],outputs:[-1]})[0]):a=n;let i=a.dims,s=i[l-1],p=u/s,h=je(s),m=s/h,b=64;p===1&&(b=256);let x=(k,S)=>S===4?`max(max(${k}.x, ${k}.y), max(${k}.z, ${k}.w))`:S===2?`max(${k}.x, ${k}.y)`:S===3?`max(max(${k}.x, ${k}.y), ${k}.z)`:k,w=M("x",a.dataType,a.dims,h),y=ee("result",a.dataType,a.dims,h),T=w.type.value,I=Xe(a.dataType)==="f32"?`var threadMax = ${T}(-3.4028234663852886e+38f);`:`var threadMax = ${T}(-65504.0h);`,O=k=>`
      var<workgroup> rowMaxShared : ${T};
      var<workgroup> rowSumShared : ${T};
      var<workgroup> threadShared : array<${T}, ${b}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${T} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${T}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${k.registerUniform("packedCols","i32").declareVariables(w,y)}
      ${k.mainStart(b)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${b};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${I}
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
          rowMaxShared = ${T}(${x("threadShared[0]",h)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${T}(0.0);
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
          rowSumShared = ${T}(${vr("threadShared[0]",h)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${T}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,P=e.compute({name:"Softmax",shaderCache:{hint:`${h};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:i,dataType:a.dataType}],dispatchGroup:{x:p},programUniforms:[{type:6,data:m}]}),getShaderSource:O},{inputs:[a],outputs:[c?-1:0]})[0];c&&e.compute(ht(P,r),{inputs:[P]})},Fx=(e,t)=>{Iy(e.inputs),Sy(e,t)},Bx=e=>Ie({axis:e.axis})}),fu,Oy,Ey,Ay,Lx,RA=C(()=>{"use strict";ae(),se(),ue(),fu=e=>Array.from(e.getBigInt64Array(),Number),Oy=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(fu(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Ey=(e,t)=>{let n=[];for(let o=0;o<e.length;++o)n.push(e[o]*t[o]);return n},Ay=(e,t)=>{let n=e[0].dims,o=t??fu(e[1]),u=Ey(n,o),l=R.size(u),d=e[0].dataType,c=M("input",d,n.length),a=ee("output",d,u.length),r=i=>`
      const inputShape = ${c.indices(...n)};
      ${i.registerUniform("output_size","u32").declareVariables(c,a)}
      ${i.mainStart()}
      ${i.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${a.offsetToIndices("global_idx")};
      var input_indices: ${c.type.indices};
      for (var i = 0; i < ${n.length}; i++) {
        let input_dim_i = ${c.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${a.indicesGet("output_indices","i")}  % input_dim_i;

        ${c.indicesSet("input_indices","i","input_dim_value")}
      }
      ${a.setByOffset("global_idx",c.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${o}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:[{type:12,data:l},...ie(e[0].dims,u)]}),getShaderSource:r}},Lx=e=>{Oy(e.inputs),e.compute(Ay(e.inputs),{inputs:[0]})}}),Py,ky,jx,MA=C(()=>{"use strict";ae(),se(),ue(),Py=(e,t,n,o,u)=>{let l=ee("output_data",u,n.length,4),d=M("a_data",t[1].dataType,t[1].dims.length,4),c=M("b_data",t[2].dataType,t[2].dims.length,4),a=M("c_data",t[0].dataType,t[0].dims.length,4),r,i=(s,p,h)=>`select(${p}, ${s}, ${h})`;if(!o)r=l.setByOffset("global_idx",i(d.getByOffset("global_idx"),c.getByOffset("global_idx"),a.getByOffset("global_idx")));else{let s=(p,h,m="")=>{let b=`a_data[index_a${h}][component_a${h}]`,x=`b_data[index_b${h}][component_b${h}]`,w=`bool(c_data[index_c${h}] & (0xffu << (component_c${h} * 8)))`;return`
            let output_indices${h} = ${l.offsetToIndices(`global_idx * 4u + ${h}u`)};
            let offset_a${h} = ${d.broadcastedIndicesToOffset(`output_indices${h}`,l)};
            let offset_b${h} = ${c.broadcastedIndicesToOffset(`output_indices${h}`,l)};
            let offset_c${h} = ${a.broadcastedIndicesToOffset(`output_indices${h}`,l)};
            let index_a${h} = offset_a${h} / 4u;
            let index_b${h} = offset_b${h} / 4u;
            let index_c${h} = offset_c${h} / 4u;
            let component_a${h} = offset_a${h} % 4u;
            let component_b${h} = offset_b${h} % 4u;
            let component_c${h} = offset_c${h} % 4u;
            ${p}[${h}] = ${m}(${i(b,x,w)});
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
        ${e.registerUniform("vec_size","u32").declareVariables(a,d,c,l)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${r}
      }`},ky=e=>{let t=e[1].dims,n=e[2].dims,o=e[0].dims,u=e[1].dataType,l=!(R.areEqual(t,n)&&R.areEqual(n,o)),d=t,c=R.size(t);if(l){let r=An.calcShape(An.calcShape(t,n,!1),o,!1);if(!r)throw new Error("Can't perform where op on the given tensors");d=r,c=R.size(d)}let a=Math.ceil(c/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:r=>Py(r,e,d,l,u),getRunData:()=>({outputs:[{dims:d,dataType:u}],dispatchGroup:{x:Math.ceil(c/64/4)},programUniforms:[{type:12,data:a},...ie(o,t,n,d)]})}},jx=e=>{e.compute(ky(e.inputs))}}),Ux,FA=C(()=>{"use strict";YE(),Kl(),JE(),QE(),eA(),tA(),rA(),sA(),lA(),dA(),cA(),pA(),hA(),fA(),mA(),gA(),bA(),yA(),_A(),wA(),vA(),xA(),$A(),TA(),IA(),SA(),sx(),OA(),EA(),AA(),PA(),kA(),Hl(),DA(),px(),CA(),NA(),zA(),dx(),RA(),$r(),Xl(),MA(),Ux=new Map([["Abs",[Dv]],["Acos",[Cv]],["Acosh",[Nv]],["Add",[m2]],["ArgMax",[Ev,ml]],["ArgMin",[Ov,ml]],["Asin",[zv]],["Asinh",[Rv]],["Atan",[Mv]],["Atanh",[Fv]],["Attention",[Av]],["AveragePool",[vx,wx]],["BatchNormalization",[Pv]],["BiasAdd",[kv]],["BiasSplitGelu",[f2]],["Cast",[Lv,Bv]],["Ceil",[Uv]],["Clip",[jv]],["Concat",[I2,S2]],["Conv",[vl,wl]],["ConvTranspose",[R2,z2]],["Cos",[Vv]],["Cosh",[qv]],["CumSum",[M2,F2]],["DepthToSpace",[B2,L2]],["DequantizeLinear",[Ex,Ax]],["DFT",[j2,U2]],["Div",[g2]],["Einsum",[V2,q2]],["Elu",[Gv,yi]],["Equal",[b2]],["Erf",[Wv]],["Exp",[Hv]],["Expand",[G2]],["FastGelu",[W2]],["Floor",[Kv]],["FusedConv",[vl,wl]],["Gather",[K2,H2]],["GatherElements",[ex,Q2]],["GatherBlockQuantized",[Y2,J2]],["GatherND",[X2,Z2]],["Gelu",[Xv]],["Gemm",[rx,tx]],["GlobalAveragePool",[$x,xx]],["GlobalMaxPool",[Ox,Sx]],["Greater",[v2]],["GreaterOrEqual",[$2]],["GridSample",[nx,ix]],["GroupQueryAttention",[hx]],["HardSigmoid",[n2,r2]],["HardSwish",[i2]],["InstanceNormalization",[fx]],["LayerNormalization",[mx]],["LeakyRelu",[Zv,yi]],["Less",[x2]],["LessOrEqual",[T2]],["Log",[p2]],["MatMul",[gx]],["MatMulNBits",[bx,yx]],["MaxPool",[Tx,Ix]],["Mul",[y2]],["MultiHeadAttention",[ax,ox]],["Neg",[Jv]],["Not",[Yv]],["Pad",[_x]],["Pow",[_2]],["QuickGelu",[h2,yi]],["Range",[Px]],["Reciprocal",[Qv]],["ReduceMin",[xv]],["ReduceMean",[bv]],["ReduceMax",[vv]],["ReduceSum",[Tv]],["ReduceProd",[$v]],["ReduceL1",[yv]],["ReduceL2",[_v]],["ReduceLogSum",[Sv]],["ReduceLogSumExp",[wv]],["ReduceSumSquare",[Iv]],["Relu",[e2]],["Resize",[Cx,Nx]],["RotaryEmbedding",[cx]],["ScatterND",[Dx,kx]],["Sigmoid",[t2]],["Sin",[o2]],["Sinh",[a2]],["Slice",[Rx,Mx]],["SkipLayerNormalization",[zx]],["Split",[ux,lx]],["Sqrt",[s2]],["Softmax",[Fx,Bx]],["Sub",[w2]],["Tan",[u2]],["Tanh",[l2]],["ThresholdedRelu",[c2,yi]],["Tile",[Lx]],["Transpose",[ov,av]],["Where",[jx]]])}),Vx,BA=C(()=>{"use strict";tt(),er(),ue(),Vx=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n,o,u){Vt(e.programInfo.name);let l=this.backend.device,d=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let c=[];for(let r of t)c.push({binding:c.length,resource:{buffer:r.buffer}});for(let r of n)c.push({binding:c.length,resource:{buffer:r.buffer}});u&&c.push({binding:c.length,resource:u});let a=l.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:c,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let r={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:a,dispatchGroup:o};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(r)}d.setPipeline(e.computePipeline),d.setBindGroup(0,a),d.dispatchWorkgroups(...o),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Dt(e.programInfo.name)}dispose(){}build(e,t){Vt(e.name);let n=this.backend.device,o=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(r=>{n.features.has(r.feature)&&o.push(`enable ${r.extension};`)});let u=iv(t,this.backend.device.limits),l=e.getShaderSource(u),d=`${o.join(`
`)}
${u.additionalImplementations}
${l}`,c=n.createShaderModule({code:d,label:e.name});ve("verbose",()=>`[WebGPU] ${e.name} shader code: ${d}`);let a=n.createComputePipeline({compute:{module:c,entryPoint:"main"},layout:"auto",label:e.name});return Dt(e.name),{programInfo:e,computePipeline:a,uniformVariablesInfo:u.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,n=typeof e=="number"?1:e.y||1,o=typeof e=="number"?1:e.z||1,u=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=u&&n<=u&&o<=u)return[t,n,o];let l=t*n*o,d=Math.ceil(Math.sqrt(l));if(d>u){if(d=Math.ceil(Math.cbrt(l)),d>u)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[d,d,d]}else return[d,d,1]}}}),qx={};un(qx,{WebGpuBackend:()=>Gx});var Dy,Cy,Ny,Gx,LA=C(()=>{"use strict";tt(),ae(),er(),Q1(),XE(),FA(),BA(),Dy=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let n=[];for(let o=0;o<e.length;++o){let u=e[o].dataType;switch(t[o]){case"none":{n.push("");break}case"type":{n.push(`${u}`);break}case"rank":{let l=e[o].dims.length;n.push(`${u};${l}`);break}case"dims":{let l=e[o].dims.join(",");n.push(`${u};${l}`);break}default:throw new Error(`unsupported input dependency: ${t[o]}`)}}return n.join("|")},Cy=(e,t,n)=>{let o=e.name;return e.shaderCache?.hint&&(o+="["+e.shaderCache.hint+"]"),o+=":"+n+`:${Dy(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,o},Ny=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Gx=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let n=[],o={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:n},u=c=>t.features.has(c)&&n.push(c)&&!0;u("chromium-experimental-timestamp-query-inside-passes")||u("timestamp-query"),u("shader-f16"),u("subgroups"),this.device=await t.requestDevice(o);let l=t,d=t.info??(typeof l.requestAdapterInfo=="function"?await l.requestAdapterInfo():void 0);this.adapterInfo=new Ny(d),this.gpuDataManager=rv(this),this.programManager=new Vx(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Vl(e.logLevel,!!e.debug),this.device.onuncapturederror=c=>{c.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${c.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Vt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),n=this.pendingQueries.get(e);for(let o=0;o<t.length/2;o++){let u=n[o],l=u.kernelId,d=this.kernels.get(l),c=d.kernelType,a=d.kernelName,r=u.programName,i=u.inputTensorViews,s=u.outputTensorViews,p=t[o*2],h=t[o*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=p);let m=Number(p-this.queryTimeBase),b=Number(h-this.queryTimeBase);if(!Number.isSafeInteger(m)||!Number.isSafeInteger(b))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:i.map(x=>({dims:x.dims,dataType:Jt(x.dataType)})),outputsMetadata:s.map(x=>({dims:x.dims,dataType:Jt(x.dataType)})),kernelId:l,kernelType:c,kernelName:a,programName:r,startTime:m,endTime:b});else{let x="";i.forEach((y,T)=>{x+=`input[${T}]: [${y.dims}] | ${Jt(y.dataType)}, `});let w="";s.forEach((y,T)=>{w+=`output[${T}]: [${y.dims}] | ${Jt(y.dataType)}, `}),console.log(`[profiling] kernel "${l}|${c}|${a}|${r}" ${x}${w}start time: ${m} ns, execution time: ${b-m} ns`)}So("GPU",`${r}::${p}::${h}`)}e.unmap(),this.pendingQueries.delete(e)}),Dt()}run(e,t,n,o,u,l){Vt(e.name);let d=[];for(let y=0;y<t.length;++y){let T=t[y].data;if(T===0)continue;let I=this.gpuDataManager.get(T);if(!I)throw new Error(`no GPU data for input: ${T}`);d.push(I)}let{outputs:c,dispatchGroup:a,programUniforms:r}=e.getRunData(t),i=n.length===0?c.map((y,T)=>T):n;if(i.length!==c.length)throw new Error(`Output size ${i.length} must be equal to ${c.length}.`);let s=[],p=[];for(let y=0;y<c.length;++y){if(!Number.isInteger(i[y])||i[y]<-3||i[y]>=l)throw new Error(`Invalid output index: ${i[y]}`);if(i[y]===-3)continue;let T=i[y]===-1,I=i[y]===-2,O=T||I?u(c[y].dataType,c[y].dims):o(i[y],c[y].dataType,c[y].dims);if(s.push(O),O.data===0)continue;let P=this.gpuDataManager.get(O.data);if(!P)throw new Error(`no GPU data for output: ${O.data}`);if(T&&this.temporaryData.push(P),I){let k=this.kernelPersistentData.get(this.currentKernelId);k||(k=[],this.kernelPersistentData.set(this.currentKernelId,k)),k.push(P)}p.push(P)}if(d.length!==t.length||p.length!==s.length){if(p.length===0)return Dt(e.name),s;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let h;if(r){let y=0,T=[];r.forEach(k=>{let S=typeof k.data=="number"?[k.data]:k.data;if(S.length===0)return;let B=k.type===10?2:4,q,J;k.type===10?(J=S.length>4?16:S.length>2?8:S.length*B,q=S.length>4?16:B*S.length):(J=S.length<=2?S.length*B:16,q=16),y=Math.ceil(y/J)*J,T.push(y);let U=k.type===10?8:4;y+=S.length>4?Math.ceil(S.length/U)*q:S.length*B});let I=16;y=Math.ceil(y/I)*I;let O=new ArrayBuffer(y);r.forEach((k,S)=>{let B=T[S],q=typeof k.data=="number"?[k.data]:k.data;if(k.type===6)new Int32Array(O,B,q.length).set(q);else if(k.type===12)new Uint32Array(O,B,q.length).set(q);else if(k.type===10)new Uint16Array(O,B,q.length).set(q);else if(k.type===1)new Float32Array(O,B,q.length).set(q);else throw new Error(`Unsupported uniform type: ${Jt(k.type)}`)});let P=this.gpuDataManager.create(y,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(P.buffer,0,O,0,y),this.gpuDataManager.release(P.id),h={offset:0,size:y,buffer:P.buffer}}let m=this.programManager.normalizeDispatchGroupSize(a),b=m[1]===1&&m[2]===1,x=Cy(e,t,b),w=this.programManager.getArtifact(x);if(w||(w=this.programManager.build(e,m),this.programManager.setArtifact(x,w),ve("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),r&&w.uniformVariablesInfo){if(r.length!==w.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${w.uniformVariablesInfo.length}, got ${r.length} in program "${w.programInfo.name}".`);for(let y=0;y<r.length;y++){let T=r[y],I=T.type,O=typeof T.data=="number"?1:T.data.length,[P,k]=w.uniformVariablesInfo[y];if(I!==P||O!==k)throw new Error(`Uniform variable ${y} mismatch: expect type ${P} with size ${k}, got type ${I} with size ${O} in program "${w.programInfo.name}".`)}}if(ve("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${m[0]}x${m[1]}x${m[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let y={kernelId:this.currentKernelId,programName:w.programInfo.name,inputTensorViews:t,outputTensorViews:s};this.pendingKernels.push(y),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(y)}return this.programManager.run(w,d,p,m,h),Dt(e.name),s}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,n,o){let u=Ux.get(e);if(!u)throw new Error(`kernel not implemented: ${e}`);let l={kernelType:e,kernelName:o,kernelEntry:u[0],attributes:[u[1],n]};this.kernels.set(t,l)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let n of t)this.gpuDataManager.release(n.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,n){let o=this.kernels.get(e);if(!o)throw new Error(`kernel not created: ${e}`);let u=o.kernelType,l=o.kernelName,d=o.kernelEntry,c=o.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${u}] ${l}" is not allowed to be called recursively`);this.currentKernelId=e,c[0]&&(c[1]=c[0](c[1]),c[0]=void 0),ve("info",()=>`[WebGPU] Start to run kernel "[${u}] ${l}"...`);let a=this.env.debug;this.temporaryData=[];try{return a&&this.device.pushErrorScope("validation"),d(t,c[1]),0}catch(r){return n.push(Promise.resolve(`[WebGPU] Kernel "[${u}] ${l}" failed. ${r}`)),1}finally{a&&n.push(this.device.popErrorScope().then(r=>r?`GPU validation error for kernel "[${u}] ${l}": ${r.message}`:null));for(let r of this.temporaryData)this.gpuDataManager.release(r.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,n,o){let u=this.sessionExternalDataMapping.get(e);u||(u=new Map,this.sessionExternalDataMapping.set(e,u));let l=u.get(t),d=this.gpuDataManager.registerExternalBuffer(n,o,l);return u.set(t,[d,n]),d}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(n=>this.gpuDataManager.unregisterExternalBuffer(n[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,n){return async()=>{let o=await pl(this,e,t);return ql(o.buffer,n)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ve("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ve("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ve("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),n=e.length;this.pendingKernels=[];for(let o=0;o<n;o++){let u=this.getComputePassEncoder(),l=e[o];this.writeTimestamp(this.pendingDispatchNumber*2),u.setPipeline(l.computePipeline),u.setBindGroup(0,l.bindGroup),u.dispatchWorkgroups(...l.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[o]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),Wx={};un(Wx,{init:()=>Hx});var _o,zy,Hx,jA=C(()=>{"use strict";ae(),er(),se(),KE(),_o=class Kx{constructor(t,n,o,u){this.module=t,this.dataType=n,this.data=o,this.dims=u}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(R.size(t)!==R.size(this.dims))throw new Error("Invalid new shape");return new Kx(this.module,this.dataType,this.data,t)}},zy=class{constructor(e,t,n){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let o=e.PTR_SIZE,u=n/e.PTR_SIZE,l=o===4?"i32":"i64";this.opKernelContext=Number(e.getValue(o*u++,l));let d=Number(e.getValue(o*u++,l));this.outputCount=Number(e.getValue(o*u++,l)),this.customDataOffset=Number(e.getValue(o*u++,"*")),this.customDataSize=Number(e.getValue(o*u++,l));let c=[];for(let a=0;a<d;a++){let r=Number(e.getValue(o*u++,l)),i=Number(e.getValue(o*u++,"*")),s=Number(e.getValue(o*u++,l)),p=[];for(let h=0;h<s;h++)p.push(Number(e.getValue(o*u++,l)));c.push(new _o(e,r,i,p))}this.inputs=c}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let n=t?.inputs?.map(d=>typeof d=="number"?this.inputs[d]:d)??this.inputs,o=t?.outputs??[],u=(d,c,a)=>new _o(this.module,c,this.output(d,a),a),l=(d,c)=>{let a=Qr(d,c);if(!a)throw new Error(`Unsupported data type: ${d}`);let r=a>0?this.backend.gpuDataManager.create(a).id:0;return new _o(this.module,d,r,c)};return this.backend.run(e,n,o,u,l,this.outputCount)}output(e,t){let n=this.module.stackSave();try{let o=this.module.PTR_SIZE,u=o===4?"i32":"i64",l=this.module.stackAlloc((1+t.length)*o);this.module.setValue(l,t.length,u);for(let d=0;d<t.length;d++)this.module.setValue(l+o*(d+1),t[d],u);return this.module._JsepOutput(this.opKernelContext,e,l)}catch(o){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${o}`)}finally{this.module.stackRestore(n)}}},Hx=async(e,t,n,o)=>{let u=t.jsepInit;if(!u)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let l=(LA(),On(qx)).WebGpuBackend,d=new l;await d.initialize(n,o),u("webgpu",[d,c=>d.alloc(Number(c)),c=>d.free(c),(c,a,r,i=!1)=>{if(i)ve("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(c)}, dst=${Number(a)}, size=${Number(r)}`),d.memcpy(Number(c),Number(a));else{ve("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(c)}, gpuDataId=${Number(a)}, size=${Number(r)}`);let s=t.HEAPU8.subarray(Number(c>>>0),Number(c>>>0)+Number(r));d.upload(Number(a),s)}},async(c,a,r)=>{ve("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${c}, dataOffset=${a}, size=${r}`),await d.download(Number(c),()=>t.HEAPU8.subarray(Number(a)>>>0,Number(a+r)>>>0))},(c,a,r)=>d.createKernel(c,Number(a),r,t.UTF8ToString(t._JsepGetNodeName(Number(a)))),c=>d.releaseKernel(c),(c,a,r,i)=>{ve("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${r}, kernel=${c}, contextDataOffset=${a}`);let s=new zy(t,d,Number(a));return d.computeKernel(Number(c),s,i)},()=>d.captureBegin(),()=>d.captureEnd(),()=>d.replay()])}else{let l=new tv(n);u("webnn",[l,()=>l.reserveTensorId(),d=>l.releaseTensorId(d),async(d,c,a,r,i)=>l.ensureTensor(d,c,a,r,i),(d,c)=>{l.uploadTensor(d,c)},async(d,c)=>l.downloadTensor(d,c),(d,c)=>l.registerMLContext(d,c),!!n.trace])}}}),Ry,td,rd,cr,My,mu,Mo,nd,id,gu,od,ad,sd,Xx=C(()=>{"use strict";tt(),GE(),WE(),ae(),dn(),Bl(),X1(),Ry=(e,t)=>{ze()._OrtInit(e,t)!==0&&Ae("Can't initialize onnxruntime.")},td=async e=>{Ry(e.wasm.numThreads,Do(e.logLevel))},rd=async(e,t)=>{ze().asyncInit?.();let n=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(n){if(typeof n.limits!="object"||typeof n.features!="object"||typeof n.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let o=e.webgpu.powerPreference;if(o!==void 0&&o!=="low-power"&&o!=="high-performance")throw new Error(`Invalid powerPreference setting: "${o}"`);let u=e.webgpu.forceFallbackAdapter;if(u!==void 0&&typeof u!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${u}"`);if(n=await navigator.gpu.requestAdapter({powerPreference:o,forceFallbackAdapter:u}),!n)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let o=(jA(),On(Wx)).init;t==="webgpu"&&await o("webgpu",ze(),e,n),t==="webnn"&&await o("webnn",ze(),e)}},cr=new Map,My=e=>{let t=ze(),n=t.stackSave();try{let o=t.PTR_SIZE,u=t.stackAlloc(2*o);t._OrtGetInputOutputCount(e,u,u+o)!==0&&Ae("Can't get session input/output count.");let l=o===4?"i32":"i64";return[Number(t.getValue(u,l)),Number(t.getValue(u+o,l))]}finally{t.stackRestore(n)}},mu=(e,t)=>{let n=ze(),o=n.stackSave(),u=0;try{let l=n.PTR_SIZE,d=n.stackAlloc(2*l);n._OrtGetInputOutputMetadata(e,t,d,d+l)!==0&&Ae("Can't get session input/output metadata.");let c=Number(n.getValue(d,"*"));u=Number(n.getValue(d+l,"*"));let a=n.HEAP32[u/4];if(a===0)return[c,0];let r=n.HEAPU32[u/4+1],i=[];for(let s=0;s<r;s++){let p=Number(n.getValue(u+8+s*l,"*"));i.push(p!==0?n.UTF8ToString(p):Number(n.getValue(u+8+(s+r)*l,"*")))}return[c,a,i]}finally{n.stackRestore(o),u!==0&&n._OrtFree(u)}},Mo=e=>{let t=ze(),n=t._malloc(e.byteLength);if(n===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},nd=async(e,t)=>{let n,o,u=ze();Array.isArray(e)?[n,o]=e:e.buffer===u.HEAPU8.buffer?[n,o]=[e.byteOffset,e.byteLength]:[n,o]=Mo(e);let l=0,d=0,c=0,a=[],r=[],i=[];try{if([d,a]=await K1(t),t?.externalData&&u.mountExternalData){let I=[];for(let O of t.externalData){let P=typeof O=="string"?O:O.path,k=typeof O=="string"?O:O.data;I.push(Ul(k).then(S=>{u.mountExternalData(P,S)}))}await Promise.all(I)}for(let I of t?.executionProviders??[])if((typeof I=="string"?I:I.name)==="webnn"){if(u.shouldTransferToMLTensor=!1,typeof I!="string"){let O=I,P=O?.context,k=O?.gpuDevice,S=O?.deviceType,B=O?.powerPreference;P?u.currentContext=P:k?u.currentContext=await u.webnnCreateMLContext(k):u.currentContext=await u.webnnCreateMLContext({deviceType:S,powerPreference:B})}else u.currentContext=await u.webnnCreateMLContext();break}l=await u._OrtCreateSession(n,o,d),u.webgpuOnCreateSession?.(l),l===0&&Ae("Can't create a session."),u.jsepOnCreateSession?.(),u.currentContext&&(u.webnnRegisterMLContext(l,u.currentContext),u.currentContext=void 0,u.shouldTransferToMLTensor=!0);let[s,p]=My(l),h=!!t?.enableGraphCapture,m=[],b=[],x=[],w=[],y=[];for(let I=0;I<s;I++){let[O,P,k]=mu(l,I);O===0&&Ae("Can't get an input name."),r.push(O);let S=u.UTF8ToString(O);m.push(S),x.push(P===0?{name:S,isTensor:!1}:{name:S,isTensor:!0,type:Jt(P),shape:k})}for(let I=0;I<p;I++){let[O,P,k]=mu(l,I+s);O===0&&Ae("Can't get an output name."),i.push(O);let S=u.UTF8ToString(O);b.push(S),w.push(P===0?{name:S,isTensor:!1}:{name:S,isTensor:!0,type:Jt(P),shape:k});{if(h&&t?.preferredOutputLocation===void 0){y.push("gpu-buffer");continue}let B=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[S]??"cpu",q=u.webnnIsGraphOutput;if(B==="cpu"&&q&&q(l,S)){y.push("ml-tensor-cpu-output");continue}if(B!=="cpu"&&B!=="cpu-pinned"&&B!=="gpu-buffer"&&B!=="ml-tensor")throw new Error(`Not supported preferred output location: ${B}.`);if(h&&B!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${B}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);y.push(B)}}let T=null;return y.some(I=>I==="gpu-buffer"||I==="ml-tensor"||I==="ml-tensor-cpu-output")&&(c=u._OrtCreateBinding(l),c===0&&Ae("Can't create IO binding."),T={handle:c,outputPreferredLocations:y,outputPreferredLocationsEncoded:y.map(I=>I==="ml-tensor-cpu-output"?"ml-tensor":I).map(I=>cl(I))}),cr.set(l,[l,r,i,T,h,!1]),[l,m,b,x,w]}catch(s){throw r.forEach(p=>u._OrtFree(p)),i.forEach(p=>u._OrtFree(p)),c!==0&&u._OrtReleaseBinding(c)!==0&&Ae("Can't release IO binding."),l!==0&&u._OrtReleaseSession(l)!==0&&Ae("Can't release session."),s}finally{u._free(n),d!==0&&u._OrtReleaseSessionOptions(d)!==0&&Ae("Can't release session options."),a.forEach(s=>u._free(s)),u.unmountExternalData?.()}},id=e=>{let t=ze(),n=cr.get(e);if(!n)throw new Error(`cannot release session. invalid session id: ${e}`);let[o,u,l,d,c]=n;d&&(c&&t._OrtClearBoundOutputs(d.handle)!==0&&Ae("Can't clear bound outputs."),t._OrtReleaseBinding(d.handle)!==0&&Ae("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),u.forEach(a=>t._OrtFree(a)),l.forEach(a=>t._OrtFree(a)),t._OrtReleaseSession(o)!==0&&Ae("Can't release session."),cr.delete(e)},gu=async(e,t,n,o,u,l,d=!1)=>{if(!e){t.push(0);return}let c=ze(),a=c.PTR_SIZE,r=e[0],i=e[1],s=e[3],p=s,h,m;if(r==="string"&&(s==="gpu-buffer"||s==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(d&&s!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${l} when enableGraphCapture is true.`);if(s==="gpu-buffer"){let w=e[2].gpuBuffer;m=Qr(Jr(r),i);{let y=c.jsepRegisterBuffer;if(!y)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');h=y(o,l,w,m)}}else if(s==="ml-tensor"){let w=e[2].mlTensor;m=Qr(Jr(r),i);let y=c.webnnRegisterMLTensor;if(!y)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');h=y(o,w,Jr(r),i)}else{let w=e[2];if(Array.isArray(w)){m=a*w.length,h=c._malloc(m),n.push(h);for(let y=0;y<w.length;y++){if(typeof w[y]!="string")throw new TypeError(`tensor data at index ${y} is not a string`);c.setValue(h+y*a,kt(w[y],n),"*")}}else{let y=c.webnnIsGraphInput,T=c.webnnIsGraphOutput;if(r!=="string"&&y&&T){let I=c.UTF8ToString(u);if(y(o,I)||T(o,I)){let O=Jr(r);m=Qr(O,i),p="ml-tensor";let P=c.webnnCreateTemporaryTensor,k=c.webnnUploadTensor;if(!P||!k)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let S=await P(o,O,i);k(S,new Uint8Array(w.buffer,w.byteOffset,w.byteLength)),h=S}else m=w.byteLength,h=c._malloc(m),n.push(h),c.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,m),h)}else m=w.byteLength,h=c._malloc(m),n.push(h),c.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,m),h)}}let b=c.stackSave(),x=c.stackAlloc(4*i.length);try{i.forEach((y,T)=>c.setValue(x+T*a,y,a===4?"i32":"i64"));let w=c._OrtCreateTensor(Jr(r),h,m,x,i.length,cl(p));w===0&&Ae(`Can't create tensor for input/output. session=${o}, index=${l}.`),t.push(w)}finally{c.stackRestore(b)}},od=async(e,t,n,o,u,l)=>{let d=ze(),c=d.PTR_SIZE,a=cr.get(e);if(!a)throw new Error(`cannot run inference. invalid session id: ${e}`);let r=a[0],i=a[1],s=a[2],p=a[3],h=a[4],m=a[5],b=t.length,x=o.length,w=0,y=[],T=[],I=[],O=[],P=[],k=d.stackSave(),S=d.stackAlloc(b*c),B=d.stackAlloc(b*c),q=d.stackAlloc(x*c),J=d.stackAlloc(x*c);try{[w,y]=H1(l),tn("wasm prepareInputOutputTensor");for(let $=0;$<b;$++)await gu(n[$],T,O,e,i[t[$]],t[$],h);for(let $=0;$<x;$++)await gu(u[$],I,O,e,s[o[$]],b+o[$],h);rn("wasm prepareInputOutputTensor");for(let $=0;$<b;$++)d.setValue(S+$*c,T[$],"*"),d.setValue(B+$*c,i[t[$]],"*");for(let $=0;$<x;$++)d.setValue(q+$*c,I[$],"*"),d.setValue(J+$*c,s[o[$]],"*");if(p&&!m){let{handle:$,outputPreferredLocations:N,outputPreferredLocationsEncoded:j}=p;if(i.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${i.length}).`);tn("wasm bindInputsOutputs");for(let X=0;X<b;X++){let W=t[X];await d._OrtBindInput($,i[W],T[X])!==0&&Ae(`Can't bind input[${X}] for session=${e}.`)}for(let X=0;X<x;X++){let W=o[X];u[X]?.[3]?(P.push(I[X]),d._OrtBindOutput($,s[W],I[X],0)!==0&&Ae(`Can't bind pre-allocated output[${X}] for session=${e}.`)):d._OrtBindOutput($,s[W],0,j[W])!==0&&Ae(`Can't bind output[${X}] to ${N[X]} for session=${e}.`)}rn("wasm bindInputsOutputs"),cr.set(e,[r,i,s,p,h,!0])}d.jsepOnRunStart?.(r),d.webnnOnRunStart?.(r);let U;p?U=await d._OrtRunWithBinding(r,p.handle,x,q,w):U=await d._OrtRun(r,B,S,b,J,x,q,w),U!==0&&Ae("failed to call OrtRun().");let D=[],oe=[];tn("wasm ProcessOutputTensor");for(let $=0;$<x;$++){let N=Number(d.getValue(q+$*c,"*"));if(N===I[$]||P.includes(I[$])){D.push(u[$]),N!==I[$]&&d._OrtReleaseTensor(N)!==0&&Ae("Can't release tensor.");continue}let j=d.stackSave(),X=d.stackAlloc(4*c),W=!1,te,L=0;try{d._OrtGetTensorData(N,X,X+c,X+2*c,X+3*c)!==0&&Ae(`Can't access output tensor data on index ${$}.`);let Q=c===4?"i32":"i64",K=Number(d.getValue(X,Q));L=d.getValue(X+c,"*");let G=d.getValue(X+c*2,"*"),be=Number(d.getValue(X+c*3,Q)),we=[];for(let Pe=0;Pe<be;Pe++)we.push(Number(d.getValue(G+Pe*c,Q)));d._OrtFree(G)!==0&&Ae("Can't free memory for tensor dims.");let ye=we.reduce((Pe,Le)=>Pe*Le,1);te=Jt(K);let Ve=p?.outputPreferredLocations[o[$]];if(te==="string"){if(Ve==="gpu-buffer"||Ve==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Pe=[];for(let Le=0;Le<ye;Le++){let at=d.getValue(L+Le*c,"*"),Sr=d.getValue(L+(Le+1)*c,"*"),qi=Le===ye-1?void 0:Sr-at;Pe.push(d.UTF8ToString(at,qi))}D.push([te,we,Pe,"cpu"])}else if(Ve==="gpu-buffer"&&ye>0){let Pe=d.jsepGetBuffer;if(!Pe)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Le=Pe(L),at=Qr(K,ye);if(at===void 0||!Ll(te))throw new Error(`Unsupported data type: ${te}`);W=!0,D.push([te,we,{gpuBuffer:Le,download:d.jsepCreateDownloader(Le,at,te),dispose:()=>{d._OrtReleaseTensor(N)!==0&&Ae("Can't release tensor.")}},"gpu-buffer"])}else if(Ve==="ml-tensor"&&ye>0){let Pe=d.webnnEnsureTensor,Le=d.webnnIsGraphInputOutputTypeSupported;if(!Pe||!Le)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Qr(K,ye)===void 0||!jl(te))throw new Error(`Unsupported data type: ${te}`);if(!Le(e,te,!1))throw new Error(`preferredLocation "ml-tensor" for ${te} output is not supported by current WebNN Context.`);let at=await Pe(e,L,K,we,!1);W=!0,D.push([te,we,{mlTensor:at,download:d.webnnCreateMLTensorDownloader(L,te),dispose:()=>{d.webnnReleaseTensorId(L),d._OrtReleaseTensor(N)}},"ml-tensor"])}else if(Ve==="ml-tensor-cpu-output"&&ye>0){let Pe=d.webnnCreateMLTensorDownloader(L,te)(),Le=D.length;W=!0,oe.push((async()=>{let at=[Le,await Pe];return d.webnnReleaseTensorId(L),d._OrtReleaseTensor(N),at})()),D.push([te,we,[],"cpu"])}else{let Pe=Go(te),Le=new Pe(ye);new Uint8Array(Le.buffer,Le.byteOffset,Le.byteLength).set(d.HEAPU8.subarray(L,L+Le.byteLength)),D.push([te,we,Le,"cpu"])}}finally{d.stackRestore(j),te==="string"&&L&&d._free(L),W||d._OrtReleaseTensor(N)}}p&&!h&&(d._OrtClearBoundOutputs(p.handle)!==0&&Ae("Can't clear bound outputs."),cr.set(e,[r,i,s,p,h,!1]));for(let[$,N]of await Promise.all(oe))D[$][2]=N;return rn("wasm ProcessOutputTensor"),D}finally{d.webnnOnRunEnd?.(r),d.stackRestore(k),T.forEach(U=>d._OrtReleaseTensor(U)),I.forEach(U=>d._OrtReleaseTensor(U)),O.forEach(U=>d._free(U)),w!==0&&d._OrtReleaseRunOptions(w),y.forEach(U=>d._free(U))}},ad=e=>{let t=ze(),n=cr.get(e);if(!n)throw new Error("invalid session id");let o=n[0],u=t._OrtEndProfiling(o);u===0&&Ae("Can't get an profile file name."),t._OrtFree(u)},sd=e=>{let t=[];for(let n of e){let o=n[2];!Array.isArray(o)&&"buffer"in o&&t.push(o.buffer)}return t}}),pr,yt,wn,di,ci,wo,bu,vo,Rr,Mr,Fy,Zx,Yx,Jx,Qx,e$,t$,r$,n$=C(()=>{"use strict";tt(),Xx(),dn(),Ml(),pr=()=>!!le.wasm.proxy&&typeof document<"u",wn=!1,di=!1,ci=!1,vo=new Map,Rr=(e,t)=>{let n=vo.get(e);n?n.push(t):vo.set(e,[t])},Mr=()=>{if(wn||!di||ci||!yt)throw new Error("worker not ready")},Fy=e=>{switch(e.data.type){case"init-wasm":wn=!1,e.data.err?(ci=!0,bu[1](e.data.err)):(di=!0,bu[0]()),wo&&(URL.revokeObjectURL(wo),wo=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=vo.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},Zx=async()=>{if(!di){if(wn)throw new Error("multiple calls to 'initWasm()' detected.");if(ci)throw new Error("previous call to 'initWasm()' failed.");if(wn=!0,pr())return new Promise((e,t)=>{yt?.terminate(),G1().then(([n,o])=>{try{yt=o,yt.onerror=l=>t(l),yt.onmessage=Fy,bu=[e,t];let u={type:"init-wasm",in:le};!u.in.wasm.wasmPaths&&(n||dl)&&(u.in.wasm.wasmPaths={wasm:new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href}),yt.postMessage(u),wo=n}catch(u){t(u)}},t)});try{await Fl(le.wasm),await td(le),di=!0}catch(e){throw ci=!0,e}finally{wn=!1}}},Yx=async e=>{if(pr())return Mr(),new Promise((t,n)=>{Rr("init-ep",[t,n]);let o={type:"init-ep",in:{epName:e,env:le}};yt.postMessage(o)});await rd(le,e)},Jx=async e=>pr()?(Mr(),new Promise((t,n)=>{Rr("copy-from",[t,n]);let o={type:"copy-from",in:{buffer:e}};yt.postMessage(o,[e.buffer])})):Mo(e),Qx=async(e,t)=>{if(pr()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Mr(),new Promise((n,o)=>{Rr("create",[n,o]);let u={type:"create",in:{model:e,options:{...t}}},l=[];e instanceof Uint8Array&&l.push(e.buffer),yt.postMessage(u,l)})}else return nd(e,t)},e$=async e=>{if(pr())return Mr(),new Promise((t,n)=>{Rr("release",[t,n]);let o={type:"release",in:e};yt.postMessage(o)});id(e)},t$=async(e,t,n,o,u,l)=>{if(pr()){if(n.some(d=>d[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(u.some(d=>d))throw new Error("pre-allocated output tensor is not supported for proxy.");return Mr(),new Promise((d,c)=>{Rr("run",[d,c]);let a=n,r={type:"run",in:{sessionId:e,inputIndices:t,inputs:a,outputIndices:o,options:l}};yt.postMessage(r,sd(a))})}else return od(e,t,n,o,u,l)},r$=async e=>{if(pr())return Mr(),new Promise((t,n)=>{Rr("end-profiling",[t,n]);let o={type:"end-profiling",in:e};yt.postMessage(o)});ad(e)}}),yu,By,i$,UA=C(()=>{"use strict";tt(),n$(),ae(),Rl(),X1(),yu=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},By=e=>{switch(e[3]){case"cpu":return new ot(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Ll(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:o,dispose:u}=e[2];return ot.fromGpuBuffer(n,{dataType:t,dims:e[1],download:o,dispose:u})}case"ml-tensor":{let t=e[0];if(!jl(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:o,dispose:u}=e[2];return ot.fromMLTensor(n,{dataType:t,dims:e[1],download:o,dispose:u})}default:throw new Error(`invalid data location: ${e[3]}`)}},i$=class{async fetchModelAndCopyToWasmMemory(e){return Jx(await Ul(e))}async loadModel(e,t){Vt();let n;typeof e=="string"?n=await this.fetchModelAndCopyToWasmMemory(e):n=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Qx(n,t),Dt()}async dispose(){return e$(this.sessionId)}async run(e,t,n){Vt();let o=[],u=[];Object.entries(e).forEach(s=>{let p=s[0],h=s[1],m=this.inputNames.indexOf(p);if(m===-1)throw new Error(`invalid input '${p}'`);o.push(h),u.push(m)});let l=[],d=[];Object.entries(t).forEach(s=>{let p=s[0],h=s[1],m=this.outputNames.indexOf(p);if(m===-1)throw new Error(`invalid output '${p}'`);l.push(h),d.push(m)});let c=o.map((s,p)=>yu(s,()=>`input "${this.inputNames[u[p]]}"`)),a=l.map((s,p)=>s?yu(s,()=>`output "${this.outputNames[d[p]]}"`):null),r=await t$(this.sessionId,u,c,d,a,n),i={};for(let s=0;s<r.length;s++)i[this.outputNames[d[s]]]=l[s]??By(r[s]);return Dt(),i}startProfiling(){}endProfiling(){r$(this.sessionId)}}}),o$={};un(o$,{OnnxruntimeWebAssemblyBackend:()=>Tl,initializeFlags:()=>$l,wasmBackend:()=>a$});var $l,Tl,a$,VA=C(()=>{"use strict";tt(),n$(),UA(),$l=()=>{(typeof le.wasm.initTimeout!="number"||le.wasm.initTimeout<0)&&(le.wasm.initTimeout=0);let e=le.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),le.wasm.simd=!1),typeof le.wasm.proxy!="boolean"&&(le.wasm.proxy=!1),typeof le.wasm.trace!="boolean"&&(le.wasm.trace=!1),typeof le.wasm.numThreads!="number"||!Number.isInteger(le.wasm.numThreads)||le.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)le.wasm.numThreads=1;else{let t=typeof navigator>"u"?_u("node:os").cpus().length:navigator.hardwareConcurrency;le.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Tl=class{async init(e){$l(),await Zx(),await Yx(e)}async createInferenceSessionHandler(e,t){let n=new i$;return await n.loadModel(e,t),n}},a$=new Tl});tt();tt();tt();var qA="1.30.0";{let e=(UE(),On(F1)).onnxjsBackend;en("webgl",e,-10)}{let e=(VA(),On(o$)).wasmBackend;en("webgpu",e,5),en("webnn",e,5),en("cpu",e,10),en("wasm",e,10)}Object.defineProperty(le.versions,"web",{value:qA,enumerable:!0});var l$={landmarker:"64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff",swapperFp16:"c4eccca86ad177586c85c28bf1a64a9d9ed237e283a15818d831f7facfd3f420",swapperFp32:"a290273ed497312095dac48cdef20feec9d5208298223dd01288ab202b54bea7",arcface:"4c06341c33c2ca1f86781dab0e829f88ad5b64be9fba56e56bc9ebdefc619e43",segmenter:"c6748b1253a99067ef71f7e26ca71096cd449baefa8f101900ea23016507e0e0",hyperswap:"c0e98a8a03a238f461ed3d2570e426b49f46745ee400854a60dceeb70c246add"},E4={url:"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",sha256:l$.landmarker,bytes:3758596},A4={url:"https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/1/selfie_multiclass_256x256.tflite",sha256:l$.segmenter,bytes:16371837},WA="heisenbert-faceswap-models-v1";async function d$(e){let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(n=>n.toString(16).padStart(2,"0")).join("")}var ud=3,s$=8*1024*1024;function HA(e){try{return new URL(e,typeof location>"u"?void 0:location.href).host}catch{return e.split(/[?#]/)[0]}}var Gt=class extends Error{model;stage;host;status;retryable;attempts=0;constructor(t,n,o,u,l=!1,d,c){let a=HA(o),r={swapper:"\u63DB\u9762\u6A21\u578B",hyperswap:"\u9AD8\u6E05\u63DB\u9762\u6A21\u578B",arcface:"\u8EAB\u4EFD\u6A21\u578B",landmarker:"\u4EBA\u81C9\u8FFD\u8E64\u6A21\u578B",segmenter:"\u906E\u64CB\u6A21\u578B"},i={configuration:"\u6AA2\u67E5\u8A2D\u5B9A",fetch:"\u9023\u63A5\u4E0B\u8F09\u4F86\u6E90",response:"\u6AA2\u67E5\u4F86\u6E90\u56DE\u61C9",read:"\u8B80\u53D6\u6A21\u578B\u5167\u5BB9",verify:"\u6821\u9A57\u6A21\u578B"};super(`${r[t]?`${r[t]}\uFF08${t}\uFF09`:t}\u4E0B\u8F09\u5931\u6557\uFF1A${i[n]} [${n}]\uFF0C\u4F86\u6E90 ${a}${d===void 0?n==="fetch"?"\uFF08\u672A\u6536\u5230 HTTP \u56DE\u61C9\uFF09":"":` (HTTP ${d})`}\u3002${u}`,{cause:c}),this.name="ModelDownloadError",this.model=t,this.stage=n,this.host=a,this.status=d,this.retryable=l}},Wo=(e,t)=>t?.aborted||e instanceof Error&&e.name==="AbortError",u$=e=>e instanceof Error?e.message:String(e);async function KA(e,t,n,o,u){u?.throwIfAborted();let l;try{l=await fetch(n,{signal:u,credentials:"omit"})}catch(i){throw Wo(i,u)?i:new Gt(e,"fetch",n,u$(i),!0,void 0,i)}if(!l.ok)throw await l.body?.cancel().catch(()=>{}),new Gt(e,"response",n,l.statusText||"The host rejected the model request.",l.status===429||l.status>=500,l.status);if(!l.body)throw new Gt(e,"response",n,"The host returned no model body.",!1,l.status);if(l.headers.get("content-type")?.toLowerCase().startsWith("text/html"))throw await l.body.cancel().catch(()=>{}),new Gt(e,"response",n,"The host answers with a web page, not a model.",!1,l.status);let d=Number(l.headers.get("content-length"))||t.bytes||0,c=l.body.getReader(),a=new Uint8Array(d),r=0;try{for(;;){let i;try{i=await c.read()}catch(p){throw Wo(p,u)?p:new Gt(e,"read",n,`Reading stopped after ${r} bytes${d?` of ${d}`:""}. ${u$(p)}${r>s$?" Automatic restart is disabled after a large partial download.":""}`,r<=s$,l.status,p)}if(u?.throwIfAborted(),i.done)break;let s=i.value;if(r+s.byteLength>a.byteLength){let p=new Uint8Array(Math.max(r+s.byteLength,a.byteLength*2));p.set(a.subarray(0,r)),a=p}a.set(s,r),r+=s.byteLength,o?.({model:e,loaded:r,total:Math.max(d,r)})}}finally{c.releaseLock()}if(r<a.byteLength&&(a=a.slice(0,r)),t.sha256&&await d$(a.buffer)!==t.sha256.toLowerCase())throw new Gt(e,"verify",n,"The model didn\u2019t match its fingerprint; not used.",!1,l.status);return u?.throwIfAborted(),a.buffer}async function c$(e,t,n,o){o?.throwIfAborted();let u=[...new Set([t.url,...t.fallbackUrls??[]])];if(u.length>1&&!t.sha256)throw new Gt(e,"configuration",t.url,"Fallback URLs require one shared SHA-256 fingerprint.");let l=t.sha256?.toLowerCase(),d=typeof caches<"u"?await caches.open(WA).catch(()=>null):null,c=t.url,a=await d?.match(c).catch(()=>{}),r=async h=>{await d?.put(c,new Response(h,{headers:{"content-type":"application/octet-stream",...l&&{"x-sha256":l}}})).catch(()=>{})};if(a&&(!l||!a.headers.get("x-sha256")||a.headers.get("x-sha256")?.toLowerCase()===l)){let h;try{h=await a.arrayBuffer()}catch(m){if(Wo(m,o))throw m}if(o?.throwIfAborted(),h&&(!l||a.headers.get("x-sha256")||await d$(h)===l))return l&&!a.headers.get("x-sha256")&&await r(h),o?.throwIfAborted(),n?.({model:e,loaded:h.byteLength,total:h.byteLength}),h}let i=0,s=!1,p;for(let h of u){for(;i<ud;){i++;try{let m=await KA(e,t,h,n,o);return await r(m),o?.throwIfAborted(),m}catch(m){if(Wo(m,o)||!(m instanceof Gt)||(m.attempts=i,!m.retryable))throw m;if(p=m,!s&&i<ud){s=!0;continue}break}}if(i>=ud)break}throw p.message+=`\uFF08\u5DF2\u5617\u8A66 ${i} \u6B21\u8ACB\u6C42\uFF0C\u81EA\u52D5\u5617\u8A66\u5DF2\u505C\u6B62\u3002\uFF09`,p}function XA(e,t){let n=e.triangles,o=new Float32Array(n.length/3);for(let u=0;u<o.length;u++){let l=n[u*3]*2,d=n[u*3+1]*2,c=n[u*3+2]*2;o[u]=(t[d]-t[l])*(t[c+1]-t[l+1])-(t[d+1]-t[l+1])*(t[c]-t[l])}return o}function Ho(e,t){let n=XA(e,t),o=e.triangles,u=n.length,l=n.reduce((i,s)=>i+s,0)>=0?1:-1,d=n.map(i=>i*l<0?1:0),c=new Uint8Array(e.weights.length),a=!0;for(let i=0;i<u;i++)d[i]&&(e.contour[o[i*3]]||e.contour[o[i*3+1]]||e.contour[o[i*3+2]])&&(c[o[i*3]]=c[o[i*3+1]]=c[o[i*3+2]]=1);for(;a;){a=!1;for(let i=0;i<u;i++){if(!d[i])continue;let[s,p,h]=[o[i*3],o[i*3+1],o[i*3+2]];(c[s]||c[p]||c[h])&&!(c[s]&&c[p]&&c[h])&&(c[s]=c[p]=c[h]=1,a=!0)}}let r=e.weights.slice();for(let i=0;i<u;i++){if(d[i])continue;let s=[o[i*3],o[i*3+1],o[i*3+2]];if(s.some(p=>c[p]))for(let p of s)r[p]=c[p]?0:Math.min(r[p],.5)}return{front:l,away:d,weights:r}}var ZA=[[38.2946,51.6963],[73.5318,51.5014],[56.0252,71.7366],[41.5493,92.3655],[70.7299,92.2041]];function ld(e){let t=e%112===0?e/112:e/128,n=e%112===0?0:8*t;return ZA.map(([o,u])=>[o*t+n,u*t])}function dd(e,t){let n=e.length,o=0,u=0,l=0,d=0;for(let p=0;p<n;p++)o+=e[p][0],u+=e[p][1],l+=t[p][0],d+=t[p][1];o/=n,u/=n,l/=n,d/=n;let c=0,a=0,r=0;for(let p=0;p<n;p++){let h=e[p][0]-o,m=e[p][1]-u,b=t[p][0]-l,x=t[p][1]-d;c+=h*b+m*x,a+=h*x-m*b,r+=h*h+m*m}let i=r?c/r:1,s=r?a/r:0;return[i,-s,l-(i*o-s*u),s,i,d-(s*o+i*u)]}function f$([e,t,n,o,u,l]){let d=e*u-t*o;return[u/d,-t/d,(t*l-n*u)/d,-o/d,e/d,(n*o-e*l)/d]}var Ko=([e,t,n,o,u,l],[d,c])=>[e*d+t*c+n,o*d+u*c+l],m$=([e,t,n,o,u,l])=>[e,o,t,u,n,l],YA=[468,473],p$=[[33,133],[362,263]],JA=1,h$=[61,291];function cd(e,t,n,o=3){let u=i=>[e[i*o]*t,e[i*o+1]*n],l=(i,s)=>{let p=u(i),h=u(s);return[(p[0]+h[0])/2,(p[1]+h[1])/2]},d=e.length>=478*o,c=i=>{let s=l(p$[i][0],p$[i][1]);if(!d)return s;let p=u(YA[i]);return[p[0]*.6+s[0]*.4,p[1]*.6+s[1]*.4]},a=[c(0),c(1)].sort((i,s)=>i[0]-s[0]),r=[u(h$[0]),u(h$[1])].sort((i,s)=>i[0]-s[0]);return[a[0],a[1],u(JA),r[0],r[1]]}var pd=[{center:468,rim:[33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7]},{center:473,rim:[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249]}],Ci={upper:[78,191,80,81,82,13,312,311,310,415,308],lower:[78,95,88,178,87,14,317,402,318,324,308]},g$=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];var QA=70,eP=Object.freeze({eyes:12,mouth:16,skin:90,contour:120});function b$(e,t,n=1){let o=Number.isFinite(n)?Math.max(0,Math.min(1,n)):1,u=o===0?1/0:Math.max(0,e)/Math.max(o,.001),l=i=>Math.min(1,u/i);if(!t){let i=l(QA);return[i,i,i,i]}let{eyes:d,mouth:c,skin:a,contour:r}=eP;return[l(d),l(c),l(a),l(r)]}function y$(e){let t=Array.from({length:e.weights.length},()=>new Set);for(let n=0;n<e.triangles.length;n+=3){let[o,u,l]=e.triangles.subarray(n,n+3);t[o].add(u).add(l),t[u].add(o).add(l),t[l].add(o).add(u)}return t}function Xo(e,t,n){let o=new Int32Array(e.length).fill(-1),u=[];for(let l of t)l<e.length&&o[l]===-1&&(o[l]=0,u.push(l));for(let l=0;l<u.length;l++){let d=u[l];if(!(o[d]>=n))for(let c of e[d])o[c]===-1&&(o[c]=o[d]+1,u.push(c))}return o}function _$(e){let t=[...pd.flatMap(({center:u,rim:l})=>[u,...l]),70,63,105,66,107,55,65,52,53,46,336,296,334,293,300,276,283,282,295,285,168,6,197],n=Xo(y$(e),t,3),o=Float32Array.from(n,u=>u===0||u===1?1:u===2?.75:u===3?.25:0);for(let u of[1,4,10,152,0,17,61,291,...Ci.upper,...Ci.lower])u<o.length&&(o[u]=0);return o}function w$(e){let t=e.weights.length,n=y$(e),o=Xo(n,pd.flatMap(({center:a,rim:r})=>[a,...r]),2),u=Xo(n,[...Ci.upper,...Ci.lower,61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185],2),l=Xo(n,Array.from(e.contour.keys()).filter(a=>e.contour[a]),2),d=a=>a===0?1:a===1?.75:a===2?.25:0,c=new Float32Array(t*4);for(let a=0;a<t;a++){let r=d(o[a]),i=d(u[a]),s=r+i,p=r/Math.max(1,s),h=i/Math.max(1,s),m=Math.max(0,1-p-h),b=m*d(l[a]);c.set([p,h,m-b,b],a*4)}return c}var Tr=Object.freeze({radiusPixels:1.5,maxShift:.025,edgeLow:.04,edgeHigh:.12,specularLow:.82,specularHigh:.97}),v$=e=>Number.isFinite(e)?Math.max(0,Math.min(1,e)):0;var x$=`
float cameraLuminance(vec2 p) {
  return dot(texture(currentFrame, p).rgb, vec3(0.2126, 0.7152, 0.0722));
}
float cameraSkinDetail(vec2 p) {
  vec2 stepUv = vec2(${Tr.radiusPixels.toFixed(3)}) / size;
  float center = cameraLuminance(p);
  float left = cameraLuminance(p - vec2(stepUv.x, 0.0));
  float right = cameraLuminance(p + vec2(stepUv.x, 0.0));
  float up = cameraLuminance(p - vec2(0.0, stepUv.y));
  float down = cameraLuminance(p + vec2(0.0, stepUv.y));
  float highpass = center - (left + right + up + down) * 0.25;
  float edge = max(max(abs(center - left), abs(center - right)), max(abs(center - up), abs(center - down)));
  float safe = (1.0 - smoothstep(${Tr.edgeLow.toFixed(3)}, ${Tr.edgeHigh.toFixed(3)}, edge)) * (1.0 - smoothstep(${Tr.specularLow.toFixed(3)}, ${Tr.specularHigh.toFixed(3)}, center));
  return highpass * safe;
}`;var tP=`#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,rP=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D frame;
out vec4 color;
void main() { color = texture(frame, uv); }`,nP=`#version 300 es
in vec2 pos;      // pixels, this frame
in vec2 tex;      // 0..1 in the swapped face
in vec2 previousTex; // the same landmark in the previous result's own crop
in float weight;  // 0 at the contour, 1 inside
in vec4 region;   // continuous weights: eyes, mouth, skin, contour (sum = 1)
in float keepEye; // current camera eye/brow/glasses band, not a detected glasses outline
uniform vec2 size;
out vec2 uv;
out vec2 previousUv;
out float w;
out vec4 regionWeights;
out float eyePreserveWeight;
void main() {
  uv = tex; previousUv = previousTex; w = weight; regionWeights = region; eyePreserveWeight = keepEye;
  gl_Position = vec4(pos.x / size.x * 2.0 - 1.0, 1.0 - pos.y / size.y * 2.0, 0.0, 1.0);
}`,iP=`#version 300 es
precision highp float;
in vec2 uv;
in vec2 previousUv;
in float w;
in vec4 regionWeights;
in float eyePreserveWeight;
uniform sampler2D face;
uniform sampler2D previousFace;
uniform sampler2D currentFrame; // this camera frame, never a previous neural crop
uniform bool hasPrevious;
uniform sampler2D skin;   // 0 where something is in front of the face, over the whole frame (white when occlusion is off)
uniform mat3 ride;        // from this frame's pixels to where they were when that mask was made
uniform vec2 size;
uniform float strength;
uniform vec4 fades;       // independent compositing clocks, not independent AI generators
uniform float preserveEyes;
uniform float detailTransfer;
out vec4 color;
float cropWeight(vec2 p) {
  vec2 e = smoothstep(0.0, 0.06, p) * smoothstep(0.0, 0.06, 1.0 - p);
  return e.x * e.y;
}
${x$}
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
  // Transfer only a small current-camera luminance residual in the interior skin.
  // This preserves some TARGET skin/identity cues; it is not model-generated resolution.
  float detailSkin = smoothstep(0.9, 1.0, regionWeights.z) * (1.0 - smoothstep(0.0, 0.05, regionWeights.x + regionWeights.y + regionWeights.w)) * (1.0 - smoothstep(0.0, 0.05, eyePreserveWeight));
  if (detailTransfer > 0.0 && detailSkin > 0.0) {
    // Same top-left camera orientation as FRAME_VS; gl_FragCoord itself is bottom-left.
    vec2 frameUv = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size;
    float detail = clamp(cameraSkinDetail(frameUv) * detailTransfer * detailSkin, -${Tr.maxShift.toFixed(3)}, ${Tr.maxShift.toFixed(3)});
    rgb = clamp(rgb + vec3(detail), 0.0, 1.0);
  }
  // A hand or mic in front of the face stays in front, its edge given a little extra room (the mask is low resolution).
  float s = smoothstep(0.45, 0.85, texture(skin, (ride * vec3(gl_FragCoord.x, size.y - gl_FragCoord.y, 1.0)).xy / size).r);
  color = vec4(rgb, w * coverage * s * strength * (1.0 - preserveEyes * smoothstep(0.0, 1.0, eyePreserveWeight)));
}`;function $$(e,t,n){let o=e.createProgram();for(let[u,l]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let d=e.createShader(u);if(e.shaderSource(d,l),e.compileShader(d),!e.getShaderParameter(d,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(d)??"shader");e.attachShader(o,d)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(o)??"program");return o}function hd(e){let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}var Ni=class{canvas;gl;frameProg;faceProg;previousTexLocation;frameTex;skinTex;posBuf;weightBuf;mesh;slots;current=-1;hasPrevious=!1;regionalUpdates=!1;preserveEyes=!1;detailTransfer=0;transitionScale=1;count;constructor(t){this.canvas=new OffscreenCanvas(2,2);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!n)throw new Error("WebGL2 is needed to draw the swapped face.");this.gl=n,this.frameProg=$$(n,tP,rP),this.faceProg=$$(n,nP,iP),this.previousTexLocation=n.getAttribLocation(this.faceProg,"previousTex"),this.frameTex=hd(n),this.skinTex=hd(n),n.pixelStorei(n.UNPACK_ALIGNMENT,1),this.setSkin(null);let o=t.weights.length,u=(i,s,p)=>{let h=n.createBuffer();return n.bindBuffer(s,h),n.bufferData(s,i,p),h};this.posBuf=u(new Float32Array(o*2),n.ARRAY_BUFFER,n.DYNAMIC_DRAW),this.mesh=t;let l=this.weightBuf=u(t.weights,n.ARRAY_BUFFER,n.DYNAMIC_DRAW),d=u(w$(t),n.ARRAY_BUFFER,n.STATIC_DRAW),c=u(_$(t),n.ARRAY_BUFFER,n.STATIC_DRAW),a=u(t.triangles,n.ELEMENT_ARRAY_BUFFER,n.STATIC_DRAW),r=(i,s,p)=>{let h=n.getAttribLocation(this.faceProg,i);n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(h),n.vertexAttribPointer(h,p,n.FLOAT,!1,0,0)};this.slots=[0,1].map(()=>{let i=u(new Float32Array(o*2),n.ARRAY_BUFFER,n.DYNAMIC_DRAW),s=n.createVertexArray();return n.bindVertexArray(s),r("pos",this.posBuf,2),r("tex",i,2),r("previousTex",i,2),r("weight",l,1),r("region",d,4),r("keepEye",c,1),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,a),n.bindVertexArray(null),{tex:hd(n),texBuf:i,vao:s,since:0}}),this.count=t.triangles.length}setFace(t,n){let o=this.gl;this.hasPrevious=this.current>=0,this.current=(this.current+1)%2;let u=this.slots[this.current];o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,u.tex),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,t),o.bindBuffer(o.ARRAY_BUFFER,u.texBuf),o.bufferSubData(o.ARRAY_BUFFER,0,n),u.since=performance.now()}clearFace(){this.current=-1,this.hasPrevious=!1}setRegionalUpdates(t){this.regionalUpdates=t}setPreserveEyes(t){this.preserveEyes=t}setDetailTransfer(t){this.detailTransfer=v$(t)}setTransitionScale(t){this.transitionScale=t}setSkin(t){let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.skinTex),t?n.texImage2D(n.TEXTURE_2D,0,n.R8,t.width,t.height,0,n.RED,n.UNSIGNED_BYTE,t.data):n.texImage2D(n.TEXTURE_2D,0,n.R8,1,1,0,n.RED,n.UNSIGNED_BYTE,new Uint8Array([255]))}drawFrame(t,n,o){let u=this.gl;(this.canvas.width!==n||this.canvas.height!==o)&&(this.canvas.width=n,this.canvas.height=o),u.viewport(0,0,n,o),u.disable(u.BLEND),u.disable(u.CULL_FACE),u.useProgram(this.frameProg),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,this.frameTex),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,t),u.drawArrays(u.TRIANGLES,0,3)}place(t){let n=this.gl,{front:o,weights:u}=Ho(this.mesh,t);n.bindBuffer(n.ARRAY_BUFFER,this.posBuf),n.bufferSubData(n.ARRAY_BUFFER,0,t),n.bindBuffer(n.ARRAY_BUFFER,this.weightBuf),n.bufferSubData(n.ARRAY_BUFFER,0,u),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.frontFace(o>0?n.CW:n.CCW)}beginFaces(t,n,o,[u,l,d,c,a,r]=[1,0,0,0,1,0]){let i=this.gl;i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.useProgram(this.faceProg),i.uniform2f(i.getUniformLocation(this.faceProg,"size"),t,n),i.uniform1i(i.getUniformLocation(this.faceProg,"hasPrevious"),0),i.uniform4f(i.getUniformLocation(this.faceProg,"fades"),1,1,1,1),i.uniform1f(i.getUniformLocation(this.faceProg,"preserveEyes"),this.preserveEyes?1:0),i.uniformMatrix3fv(i.getUniformLocation(this.faceProg,"ride"),!1,[u,c,0,l,a,0,d,r,1]),i.activeTexture(i.TEXTURE1),this.setSkin(o),i.uniform1i(i.getUniformLocation(this.faceProg,"skin"),1),i.uniform1i(i.getUniformLocation(this.faceProg,"face"),0),i.uniform1i(i.getUniformLocation(this.faceProg,"previousFace"),2),i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,this.frameTex),i.uniform1i(i.getUniformLocation(this.faceProg,"currentFrame"),3),i.uniform1f(i.getUniformLocation(this.faceProg,"detailTransfer"),this.detailTransfer)}drawFace(t,n=t){let o=this.gl;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,t.tex),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,n.tex),o.bindVertexArray(t.vao),o.bindBuffer(o.ARRAY_BUFFER,n.texBuf),o.vertexAttribPointer(this.previousTexLocation,2,o.FLOAT,!1,0,0),o.drawElements(o.TRIANGLES,this.count,o.UNSIGNED_SHORT,0)}drawStill(t,n,o,u,l){let d=this.gl;if(this.drawFrame(t,n,o),!!u.length){this.beginFaces(n,o,l);for(let c of u)this.current=-1,this.setFace(c.image,c.uv),this.hasPrevious=!1,this.place(c.points),d.uniform1f(d.getUniformLocation(this.faceProg,"strength"),1),this.drawFace(this.slots[this.current]);d.bindVertexArray(null)}}draw(t,n,o,u,l,d=null,c){let a=this.gl;if(this.drawFrame(t,n,o),!u||this.current<0||l<=.001)return!1;this.beginFaces(n,o,d,c),this.place(u);let r=this.slots[this.current],i=b$(performance.now()-r.since,this.regionalUpdates,this.transitionScale),s=this.hasPrevious&&i.some(p=>p<1);return a.uniform1f(a.getUniformLocation(this.faceProg,"strength"),l),a.uniform4f(a.getUniformLocation(this.faceProg,"fades"),...i),a.uniform1i(a.getUniformLocation(this.faceProg,"hasPrevious"),s?1:0),this.drawFace(r,s?this.slots[(this.current+1)%2]:r),a.bindVertexArray(null),!0}};function T$(e){let t=[];return e.webgpu.available&&t.push("webgpu"),e.webnn&&t.push("webnn"),t.push("wasm"),t}function Zo(e,t){let n={graphOptimizationLevel:e==="wasm"?"all":"basic",enableCpuMemArena:!1};return e==="webgpu"?{...n,executionProviders:[{name:"webgpu",preferredLayout:"NHWC"}]}:e==="webnn"?{...n,executionProviders:[{name:"webnn",deviceType:"gpu",powerPreference:"high-performance"}]}:{...n,executionProviders:["wasm"],intraOpNumThreads:t.wasmThreads?Math.max(1,Math.min(8,t.cores-1)):1}}var Yo=class{y=null;filter(t,n){return this.y=this.y===null?t:n*t+(1-n)*this.y,this.y}last(){return this.y}reset(){this.y=null}},I$=(e,t)=>1/(1+1/(2*Math.PI*e*t)),zi=class{x=new Yo;dx=new Yo;t=null;minCutoff;beta;dCutoff;maxCutoff;constructor(t=1.2,n=.02,o=1,u=1/0){this.minCutoff=t,this.beta=n,this.dCutoff=o,this.maxCutoff=Math.max(t,u)}filter(t,n){let o=this.t===null?.03333333333333333:Math.max(.001,(n-this.t)/1e3);this.t=n;let u=this.x.last(),l=u===null?0:(t-u)/o,d=this.dx.filter(l,I$(this.dCutoff,o));return this.x.filter(t,I$(Math.min(this.maxCutoff,this.minCutoff+this.beta*Math.abs(d)),o))}reset(){this.x.reset(),this.dx.reset(),this.t=null}},fd=class{filters=[];minCutoff;beta;tuning;constructor(t=1.2,n=.02,o){this.minCutoff=t,this.beta=n,this.tuning=o}filter(t,n){for(;this.filters.length<t.length;){let o=this.tuning?.(this.filters.length);this.filters.push(o?new zi(o.minCutoff,o.beta,1,o.maxCutoff):new zi(this.minCutoff,this.beta))}return t.map((o,u)=>this.filters[u].filter(o,n))}reset(){this.filters=[]}};function oP(e,t){return t===null?e:e+2*Math.PI*Math.round((t-e)/(2*Math.PI))}var aP=[6,10,21,54,67,93,103,109,127,162,168,197,234,251,284,297,323,332,338,356,389,454],sP=new Set([33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7,263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249,468,469,470,471,472,473,474,475,476,477]),uP=new Set([61,146,91,181,84,17,314,405,321,375,291,308,324,318,402,317,14,87,178,88,95,78,191,80,81,82,13,312,311,310,415]),lP=new Set([70,63,105,66,107,55,65,52,53,46,336,296,334,293,300,285,295,282,283,276]),Jo=class{pose=[0,1,2,3].map(()=>new zi(1.5,.2,5));shape;ref=null;radius=1;anchors=[];pointCount=0;lastAngle=null;constructor(t=3,n=.02){this.shape=new fd(t,n,o=>{if(this.pointCount<468)return null;let u=o>>1;return sP.has(u)?{minCutoff:Math.max(t,14),beta:.12,maxCutoff:36}:uP.has(u)?{minCutoff:Math.max(t,12),beta:.1,maxCutoff:30}:lP.has(u)?{minCutoff:Math.max(t,8),beta:.08,maxCutoff:24}:null})}filter(t,n){let o=t.length/2;if(o===0)return[];o!==this.pointCount&&(this.reset(),this.pointCount=o,this.anchors=o>=468?aP:Array.from({length:o},(D,oe)=>oe));let u=0,l=0;for(let D of this.anchors)u+=t[D*2],l+=t[D*2+1];u/=this.anchors.length,l/=this.anchors.length;let d=Array.from(t,(D,oe)=>D-(oe%2?l:u));this.ref||(this.ref=d,this.radius=Math.sqrt(this.anchors.reduce((D,oe)=>D+d[oe*2]**2+d[oe*2+1]**2,0)/this.anchors.length)||1);let c=this.ref,a=0,r=0,i=0;for(let D of this.anchors){let oe=D*2;a+=c[oe]*d[oe]+c[oe+1]*d[oe+1],r+=c[oe]*d[oe+1]-c[oe+1]*d[oe],i+=c[oe]**2+c[oe+1]**2}let s=Math.hypot(a,r)/i||1,p=oP(Math.atan2(r,a),this.lastAngle);this.lastAngle=p;let h=Math.cos(-p)/s,m=Math.sin(-p)/s,b=[];for(let D=0;D<d.length;D+=2)b.push(h*d[D]-m*d[D+1],m*d[D]+h*d[D+1]);let x=this.radius,[w,y,T,I]=this.pose,O=w.filter(u,n),P=y.filter(l,n),k=Math.exp(T.filter(Math.log(s)*x,n)/x),S=I.filter(p*x,n)/x,B=this.shape.filter(b,n),q=Math.cos(S)*k,J=Math.sin(S)*k,U=[];for(let D=0;D<B.length;D+=2)U.push(O+q*B[D]-J*B[D+1],P+J*B[D]+q*B[D+1]);return U}reset(){this.pose.forEach(t=>t.reset()),this.shape.reset(),this.ref=null,this.lastAngle=null,this.anchors=[],this.pointCount=0,this.radius=1}};var md=1e3;var S$=(e,t)=>Number.isFinite(e)&&Number.isFinite(t)&&t>=e&&t-e<=md,Qo=class{values=null;target=null;width=0;height=0;acceptedTs=-1/0;updatedAt=null;staleValue=!0;rejection=null;coverMs;revealMs;hysteresis;maxAgeMs;resetGapMs;maxStepMs;constructor({coverMs:t=0,revealMs:n=150,hysteresis:o=4,maxAgeMs:u=md,resetGapMs:l=1500,maxStepMs:d=50}={}){this.coverMs=Number.isFinite(t)?Math.max(0,Math.min(20,t)):0,this.revealMs=Number.isFinite(n)?Math.max(1,n):150,this.hysteresis=Number.isFinite(o)?Math.max(0,Math.min(32,o)):4,this.maxAgeMs=Number.isFinite(u)?Math.max(1,u):md,this.resetGapMs=Number.isFinite(l)?Math.max(this.maxAgeMs,l):Math.max(this.maxAgeMs,1500),this.maxStepMs=Number.isFinite(d)?Math.max(1,Math.min(100,d)):50}get stale(){return this.staleValue}get rejectedReason(){return this.rejection}get lastAcceptedTs(){return Number.isFinite(this.acceptedTs)?this.acceptedTs:null}update(t,n){let o=Number.isInteger(t.width)&&Number.isInteger(t.height)&&t.width>0&&t.height>0&&t.data instanceof Uint8Array&&t.data.length===t.width*t.height,u=Number.isFinite(n)&&(this.updatedAt===null||n>=this.updatedAt),l=()=>Number.isFinite(n)&&n>=this.acceptedTs&&n-this.acceptedTs<=this.maxAgeMs,d=b=>(this.rejection=b,this.staleValue=!l(),u&&(this.updatedAt=n),this.snapshot(o?t.width:1,o?t.height:1,n));if(!u)return d("invalid-clock");if(!o||!Number.isFinite(t.ts))return d("invalid-mask");if(t.ts>n)return d("future-mask");if(t.ts<this.acceptedTs)return d("backdated-mask");if(n-t.ts>this.maxAgeMs)return d("stale-mask");if(t.ts===this.acceptedTs&&(t.width!==this.width||t.height!==this.height))return d("duplicate-resolution");let c=this.values!==null,a=c&&(t.width!==this.width||t.height!==this.height),r=c&&t.ts-this.acceptedTs>this.resetGapMs,i=this.updatedAt===null?0:Math.min(this.maxStepMs,n-this.updatedAt);!c||a||r?(this.width=t.width,this.height=t.height,this.values=c?new Float32Array(t.data.length):Float32Array.from(t.data),this.target=t.data.slice(),i=0):t.ts>this.acceptedTs&&(this.target=t.data.slice()),this.acceptedTs=t.ts,this.updatedAt=n,this.staleValue=!1,this.rejection=null;let s=this.values,p=this.target,h=255*i/this.revealMs,m=this.coverMs===0?1/0:255*i/this.coverMs;for(let b=0;b<s.length;b++){let x=p[b],w=s[b];x===0?s[b]=0:x<w?s[b]=Math.max(x,w-m):(x===255||x-w>this.hysteresis)&&(s[b]=Math.min(x,w+h))}return this.snapshot(this.width,this.height,n)}reset(){this.values=null,this.target=null,this.width=this.height=0,this.acceptedTs=-1/0,this.updatedAt=null,this.staleValue=!0,this.rejection=null}snapshot(t,n,o){let u=this.values?this.width:t,l=this.values?this.height:n,d=new Uint8Array(u*l);if(this.values)for(let c=0;c<d.length;c++)d[c]=Math.round(this.values[c]);return{data:d,width:u,height:l,ts:this.values?this.acceptedTs:Number.isFinite(o)?o:0}}};function ea(e,t){let n=0,o=0,u;do u=e[t++],n+=(u&127)*2**o,o+=7;while(u&128);return[n,t]}function*gd(e,t,n){let o=t;for(;o<n;){let u;[u,o]=ea(e,o);let l=Math.floor(u/8),d=u&7;if(d===0){let[c,a]=ea(e,o);yield{field:l,wire:d,start:o,end:a,value:c},o=a}else if(d===2){let[c,a]=ea(e,o);yield{field:l,wire:d,start:a,end:a+c,value:c},o=a+c}else if(d===5)yield{field:l,wire:d,start:o,end:o+4,value:0},o+=4;else if(d===1)yield{field:l,wire:d,start:o,end:o+8,value:0},o+=8;else throw new Error(`Unsupported protobuf wire type ${d}`)}}function O$(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n;for(let u of gd(t,0,t.length))u.field===7&&u.wire===2&&(n=u);if(!n)throw new Error("Not an ONNX model (no graph).");let o=null;for(let u of gd(t,n.start,n.end)){if(u.field!==5||u.wire!==2)continue;let l=[],d=0,c,a;for(let i of gd(t,u.start,u.end))if(i.field===1&&i.wire===0)l.push(i.value);else if(i.field===1&&i.wire===2)for(let s=i.start;s<i.end;){let[p,h]=ea(t,s);l.push(p),s=h}else i.field===2?d=i.value:i.field===9?c=i:i.field===4&&i.wire===2&&(a=i);if(l.length!==2||l[0]!==512||l[1]!==512)continue;let r=c??a;if(r){if(d===1)o=new Float32Array(new Uint8Array(t.subarray(r.start,r.end)).buffer);else if(d===10){let i=new Uint16Array(new Uint8Array(t.subarray(r.start,r.end)).buffer);o=Float32Array.from(i,dP)}}}if(!o||o.length!==512*512)throw new Error("No 512\xD7512 identity projection found in the swap model.");return o}function dP(e){let t=e&32768?-1:1,n=e>>10&31,o=e&1023;return n===0?t*2**-14*(o/1024):n===31?o?NaN:t*(1/0):t*2**(n-15)*(1+o/1024)}function E$(e,t){let n=Rn(e),o=new Float32Array(512);for(let u=0;u<512;u++){let l=0;for(let d=0;d<512;d++)l+=n[d]*t[d*512+u];o[u]=l}return Rn(o)}function Rn(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return t=Math.sqrt(t)||1,e.map(n=>n/t)}function bd(e,t,n){let o=new Float32Array(e.length);for(let u=0;u<e.length;u++)o[u]=e[u]*(1-n)+t[u]*n;return Rn(o)}function yd(e,t=8){if(e.length<2)return e;let n=e.slice().sort((l,d)=>l.yaw-d.yaw),o=[],u=Number.isFinite(t)?Math.max(0,t):8;for(let l of n){let d=o[o.length-1];d&&l.yaw-d[0].yaw<=u?d.push(l):o.push([l])}return o.map(l=>{if(l.length===1)return l[0];let d=new Float32Array(l[0].latent.length);for(let r of l)for(let i=0;i<d.length;i++)d[i]+=r.latent[i];let a=d.reduce((r,i)=>r+i*i,0)>1e-8?Rn(d):l.reduce((r,i)=>Math.abs(i.yaw)<Math.abs(r.yaw)?i:r).latent;return{yaw:l.reduce((r,i)=>r+i.yaw,0)/l.length,latent:a}})}function ta(e,t){if(e=yd(e),e.length===1||t<=e[0].yaw)return e[0].latent;for(let n=1;n<e.length;n++){let o=e[n-1],u=e[n];if(t<=u.yaw)return bd(o.latent,u.latent,(t-o.yaw)/(u.yaw-o.yaw||1))}return e[e.length-1].latent}var Wt=Object.freeze({meanStrength:.4,directionalStrength:.85,mean:.08,directional:.1,pixelShift:.14,smoothing:.4,coefficientStep:.025});function D$(){return{initialized:!1,coefficients:new Float64Array(9)}}function A$(e){e.initialized=!1,e.coefficients.fill(0)}var _d=(e,t)=>Math.max(-t,Math.min(t,e));function P$(e,t,n){let o=0,u=0,l=0,d=0,c=0,a=0,r=new Float64Array(9);for(let b=0;b<t;b++){let x=b*6,w=e[x],y=e[x+1],T=e[x+2]*(n?.[b]??1);o+=T,u+=T*w,l+=T*y,d+=T*w*w,c+=T*w*y,a+=T*y*y;for(let I=0;I<3;I++){let O=T*e[x+3+I],P=I*3;r[P]+=O,r[P+1]+=w*O,r[P+2]+=y*O}}if(o<1e-6)return null;let i=d-u*u/o,s=c-u*l/o,p=a-l*l/o,h=i*p-s*s,m=new Float64Array(9);for(let b=0;b<3;b++){let x=b*3,w=r[x+1]-u*r[x]/o,y=r[x+2]-l*r[x]/o,T=h>o*o*1e-6?(w*p-y*s)/h:0,I=h>o*o*1e-6?(y*i-w*s)/h:0;m[x]=(r[x]-T*u-I*l)/o,m[x+1]=T,m[x+2]=I}return m.every(Number.isFinite)?m:null}function k$(e){for(let t=0;t<3;t++){let n=t*3;e[n]=_d(e[n],Wt.mean);let o=Math.abs(e[n+1])+Math.abs(e[n+2]);o>Wt.directional&&(e[n+1]*=Wt.directional/o,e[n+2]*=Wt.directional/o)}}function C$(e,t,n,o,u,l){let d=o*u;if(!Number.isInteger(o)||!Number.isInteger(u)||o<=0||u<=0||e.length!==d*3||t.length!==d*4||n.length!==d*4)throw new RangeError("Lighting requires matching NCHW RGB and aligned RGBA crop dimensions.");if(l.coefficients.length!==9)throw new RangeError("Lighting state requires nine coefficients.");l.coefficients.every(Number.isFinite)||A$(l);let c=Math.max(1,Math.ceil(Math.max(o,u)/64)),a=new Float64Array(Math.ceil(o/c)*Math.ceil(u/c)*6),r=0,i=0;for(let h=0;h<u;h+=c)for(let m=0;m<o;m+=c){let b=0,x=0,w=0,y=0,T=0,I=0,O=Math.min(o,m+c),P=Math.min(u,h+c);for(let k=h;k<P;k++)for(let S=m;S<O;S++){let B=k*o+S,q=n[B*4+3]/255;if(q<.5||t[B*4+3]<128)continue;let J=e[B],U=e[d+B],D=e[2*d+B];!Number.isFinite(J)||!Number.isFinite(U)||!Number.isFinite(D)||(b+=q,x+=q*(2*(S+.5)/o-1),w+=q*(2*(k+.5)/u-1),y+=q*(t[B*4]/255-J),T+=q*(t[B*4+1]/255-U),I+=q*(t[B*4+2]/255-D),i++)}b>0&&(a.set([x/b,w/b,b/((O-m)*(P-h)),y/b,T/b,I/b],r*6),r++)}let s=r>=12&&i>=24?P$(a,r):null;if(s){let h=new Float64Array(r);for(let w=0;w<r;w++){let y=w*6,T=0;for(let I=0;I<3;I++){let O=I*3,P=a[y+3+I]-s[O]-s[O+1]*a[y]-s[O+2]*a[y+1];T+=P*P}h[w]=Math.sqrt(T/3)}let m=h.slice().sort()[Math.floor(r/2)],b=Math.max(.025,Math.min(.15,m*4.685)),x=h.map(w=>w>=b?0:(1-(w/b)**2)**2);s=P$(a,r,x)??s;for(let w=0;w<3;w++)s[w*3]*=Wt.meanStrength,s[w*3+1]*=Wt.directionalStrength,s[w*3+2]*=Wt.directionalStrength;k$(s);for(let w=0;w<9;w++)l.coefficients[w]=l.initialized?l.coefficients[w]+_d((s[w]-l.coefficients[w])*Wt.smoothing,Wt.coefficientStep):s[w];k$(l.coefficients),l.initialized=!0}else A$(l);let p=0;for(let h=0;h<u;h++)for(let m=0;m<o;m++){let b=h*o+m,x=2*(m+.5)/o-1,w=2*(h+.5)/u-1;for(let y=0;y<3;y++){let T=y*d+b,I=e[T],O=y*3;if(!Number.isFinite(I)){e[T]=0,p++;continue}let P=l.coefficients[O]+l.coefficients[O+1]*x+l.coefficients[O+2]*w;e[T]=Math.max(0,Math.min(1,I+_d(P,Wt.pixelShift)))}}return{applied:s!==null,samples:r,validPixels:i,invalidGeneratedValues:p,coefficients:Array.from(l.coefficients)}}var pn=Object.freeze({holdMs:180,occludedFraction:.12,freshPatchMs:350,staleFadeMs:180,maskFadeMs:100,recoverMs:100}),wd=e=>Math.max(0,Math.min(1,e)),ra=class{phase="lost";opacity=0;lastNow=-1/0;lastTrackedAt=-1/0;commitVersion=0;lastCommitAt=-1/0;requiredCommitVersion=0;needsFresh=!0;recoveryStartedAt=null;recoveryFrom=0;maskLostAt=null;wasCovered=!1;wasStale=!1;resetVersion=-1;commit(t){if(!Number.isFinite(t))throw new RangeError("TemporalFace.commit needs a finite monotonic time.");t<this.lastCommitAt||(this.lastCommitAt=t,this.commitVersion++)}reset(){this.phase="lost",this.opacity=0,this.lastTrackedAt=-1/0,this.requiredCommitVersion=this.commitVersion,this.needsFresh=!0,this.recoveryStartedAt=null,this.recoveryFrom=0,this.maskLostAt=null,this.wasCovered=!1,this.wasStale=!1,this.resetVersion=this.commitVersion}awaitFresh(){this.requiredCommitVersion=this.commitVersion,this.needsFresh=!0,this.recoveryStartedAt=null}lose(t){let n=this.phase!=="lost"||t&&this.resetVersion!==this.commitVersion;return this.reset(),{opacity:0,allowHeldGeometry:!1,reset:n,phase:"lost"}}advanceRecovery(t,n,o,u){if(this.needsFresh&&t.tracked&&t.maskFresh&&!o&&this.commitVersion>this.requiredCommitVersion&&(this.needsFresh=!1,this.recoveryStartedAt=n,this.recoveryFrom=this.opacity),this.needsFresh)return this.opacity=Math.min(this.opacity,u),!1;let l=this.recoveryStartedAt===null?1:wd((n-this.recoveryStartedAt)/pn.recoverMs);return this.opacity=Math.min(this.recoveryFrom+(1-this.recoveryFrom)*l,u),l===1&&(this.recoveryStartedAt=null),l===1}frame(t){if(!Number.isFinite(t.now))throw new RangeError("TemporalFace.frame needs a finite monotonic time.");let n=Math.max(this.lastNow,t.now);if(this.lastNow=n,!t.compatible||!t.hasPatch||!Number.isFinite(t.patchAge)||t.patchAge<0)return this.lose(t.hasPatch);let o=t.maskFresh&&Number.isFinite(t.occludedFraction)&&t.occludedFraction>=pn.occludedFraction,u=!t.tracked&&this.opacity>0&&o&&t.motionStable&&n-this.lastTrackedAt<=pn.holdMs;if(!t.tracked&&!u)return this.lose(t.hasPatch);t.tracked&&(this.lastTrackedAt=n);let l=t.patchAge>pn.freshPatchMs;l&&!this.wasStale&&this.awaitFresh(),this.wasStale=l;let d=wd(1-(t.patchAge-pn.freshPatchMs)/pn.staleFadeMs);!t.maskFresh&&this.maskLostAt===null?(this.maskLostAt=n,this.awaitFresh()):t.maskFresh&&this.maskLostAt!==null&&(this.maskLostAt=null,this.awaitFresh());let c=this.maskLostAt===null?1:wd(1-(n-this.maskLostAt)/pn.maskFadeMs),a=Math.min(d,c);return o||u?(!this.wasCovered&&!(this.needsFresh&&this.opacity===0)&&this.awaitFresh(),this.wasCovered=!0,this.phase="cover-hold",u?(this.awaitFresh(),this.opacity=Math.min(this.opacity,a)):this.advanceRecovery(t,n,l,a),{opacity:this.opacity,allowHeldGeometry:u,reset:!1,phase:this.phase}):(this.wasCovered&&(this.wasCovered=!1,this.awaitFresh()),this.phase=this.advanceRecovery(t,n,l,a)?"live":"recover",{opacity:this.opacity,allowHeldGeometry:!1,reset:!1,phase:this.phase})}};var na={yaw:6,pitch:.045,mouthOpen:.045,mouthWidth:.065,leftEye:.04,rightEye:.04},ia=Object.keys(na),Ri=e=>!!e&&ia.every(t=>Number.isFinite(e[t]));function N$(e,t,n,o){if(e.length<468*3||t<=0||n<=0||!Number.isFinite(o))return null;let u=y=>[e[y*3]*t,e[y*3+1]*n],l=(y,T)=>{let I=u(y),O=u(T);return Math.hypot(I[0]-O[0],I[1]-O[1])},d=u(33),c=u(263),a=u(1),r=u(152),i=l(33,263),s=l(10,152),p=l(61,291);if(i<4||s<4||p<2||l(33,133)<1||l(263,362)<1)return null;let h=-(c[1]-d[1])/i,m=(c[0]-d[0])/i,b=(d[0]+c[0])/2,x=(d[1]+c[1])/2;(r[0]-b)*h+(r[1]-x)*m<0&&(h*=-1,m*=-1);let w={yaw:o,pitch:((a[0]-b)*h+(a[1]-x)*m)/s,mouthOpen:l(13,14)/p,mouthWidth:p/i,leftEye:(l(159,145)+l(158,153))/(2*l(33,133)),rightEye:(l(386,374)+l(385,380))/(2*l(263,362))};return Ri(w)?w:null}function Mi(e,t){return!Ri(e)||!Ri(t)||e.mouthOpen>=.1!=t.mouthOpen>=.1||e.leftEye<.11!=t.leftEye<.11||e.rightEye<.11!=t.rightEye<.11?!1:ia.every(n=>Math.abs(e[n]-t[n])<=na[n])}var oa=class{maxEntries;maxBytes;maxAgeMs;refreshAfterMs;entries=[];identityEpoch=0;nextId=0;hits=0;misses=0;evictions=0;generated=0;bytes=0;constructor({maxEntries:t=24,maxBytes:n=8*1024*1024,maxAgeMs:o=800,refreshAfterMs:u=250}={}){this.maxEntries=Math.max(1,t),this.maxBytes=Math.max(1,n),this.maxAgeMs=Math.max(1,o),this.refreshAfterMs=Math.min(this.maxAgeMs,Math.max(0,u))}clear(t=this.identityEpoch){this.entries=[],this.bytes=0,this.identityEpoch=t}put(t,n){if(t.provenance!=="neural")throw new Error("The atlas only accepts generated neural face patches.");let{image:o,uv:u,signature:l,capturedAtMs:d}=t;if(t.identityEpoch!==this.identityEpoch||!Ri(l)||!Number.isFinite(n)||!Number.isFinite(d)||n<d||n-d>this.maxAgeMs)return null;if(o.width<1||o.height<1||o.data.length!==o.width*o.height*4)throw new Error("Invalid neural patch dimensions.");if(!u.length||u.length%2||!u.every(Number.isFinite))throw new Error("Invalid neural patch UVs.");let c=o.data.byteLength+u.byteLength;if(c>this.maxBytes)return null;this.prune(n);let a=this.entries.findIndex(i=>Mi(i.signature,l)&&ia.every(s=>Math.abs(i.signature[s]-l[s])<=na[s]*.25));for(a>=0&&this.removeAt(a);this.entries.length>=this.maxEntries||this.bytes+c>this.maxBytes;)this.evictOldest();let r={id:++this.nextId,identityEpoch:t.identityEpoch,signature:{...l},pixels:o.data.slice(),width:o.width,height:o.height,uv:u.slice(),capturedAtMs:d,lastUsedAtMs:n,bytes:c};return this.entries.push(r),this.bytes+=c,this.generated++,r}lookup(t,n,o,u=!0){this.prune(o);let l=null,d=1/0;if(t===this.identityEpoch&&Ri(n))for(let c of this.entries){if(!Mi(c.signature,n))continue;let a=ia.reduce((r,i)=>r+((c.signature[i]-n[i])/na[i])**2,0)+(o-c.capturedAtMs)/this.maxAgeMs*.1;a<d&&(d=a,l=c)}return l?(l.lastUsedAtMs=o,u&&this.hits++):u&&this.misses++,l}fresh(t,n){return n-t.capturedAtMs<=this.refreshAfterMs}snapshot(){return{atlasHits:this.hits,atlasMisses:this.misses,atlasEntries:this.entries.length,atlasBytes:this.bytes,atlasEvictions:this.evictions,atlasGenerated:this.generated,atlasMaxAgeMs:this.maxAgeMs,atlasRefreshAfterMs:this.refreshAfterMs}}prune(t){for(let n=this.entries.length-1;n>=0;n--)(t<this.entries[n].capturedAtMs||t-this.entries[n].capturedAtMs>this.maxAgeMs)&&(this.removeAt(n),this.evictions++)}evictOldest(){let t=0;for(let n=1;n<this.entries.length;n++)this.entries[n].lastUsedAtMs<this.entries[t].lastUsedAtMs&&(t=n);this.removeAt(t),this.evictions++}removeAt(t){this.bytes-=this.entries[t].bytes,this.entries.splice(t,1)}};var cP=350;function aa(e,t,n,o,u=!1){return u&&e&&t&&(e={...e,leftEye:t.leftEye,rightEye:t.rightEye}),Number.isFinite(o)&&Number.isFinite(n)&&o>=n&&o-n<=cP&&Mi(e,t)}function z$(e,t){if(!e||t.at<=e.at)return 1;let n=Math.max(.001,(t.at-e.at)/1e3),o=Math.max(.001,t.span,e.span),u=Math.hypot(t.x-e.x,t.y-e.y)/o/n,l=Math.abs((t.signature?.yaw||0)-(e.signature?.yaw||0))/n;return u>.35||l>15||!Mi(e.signature,t.signature)?0:1}var Ee=128,Sd=0,Od=255,pP=.3,Fd=null,Bn=null,mn=null,ji="wasm",gn,Ed=null,Ln=null,Bi=null,da=0,hn=null,V$=0,q$=0,ha=0,ca=0,Ad=0,Pd=0,kd=new Jo,sa=!1,fa=new Map,Ui=!0,ma=new Map,mt,vd=null,Ir,Mn=null,xd=0,ua=0;var ba=new OffscreenCanvas(Ee,Ee),G$=ba.getContext("2d"),pa=new OffscreenCanvas(Ee,Ee),la=pa.getContext("2d",{willReadFrequently:!0}),fn=384,Bd=()=>{let e=new OffscreenCanvas(fn,fn);return{canvas:e,ctx:e.getContext("2d",{willReadFrequently:!0}),ox:0,oy:0,k:1}},W$=Bd(),R$=Bd(),M$=Bd(),H$=new OffscreenCanvas(Ee,Ee),Nt=H$.getContext("2d",{willReadFrequently:!0}),jn=[],K$=0,Rt=0,tr=new oa,Vi=!1,Dd=!1,F$=0,ga=0,zt=null,Un=null,Vn=new ra,Cd=new Qo,Fi=0,Nd=0,zd={safeToPresent:!1,tracked:!1,opacity:0,phase:"lost",patchAgeMs:null},$d=0,Td=0,bn=!0,qn=!1,X$=0,B$=!1,Fn=null,Li=!1,rt=null,L$=Promise.resolve(),Ld=e=>{let t=L$.then(e);return L$=t.catch(()=>{}),t},ft=(e,t=[])=>self.postMessage(e,t),Z$=e=>e<=0?0:e>=1?1:e*e*(3-2*e),Y$=(e,t)=>t<=0?1:(performance.now()-e)/t;function Rd(e){if(!Bi)return null;let t=ta(Bi,e);if(!Ln)return t;let n=Z$(Y$(V$,q$));return n>=1?(Ln=null,t):bd(ta(Ln,e),t,n)}var j$=e=>yd(e.map(t=>({latent:Ed?E$(t.embedding,Ed):Rn(t.embedding),yaw:t.yaw}))),hP=.3,Md=()=>ha+(ca-ha)*Z$(Y$(Ad,Pd));async function fP(e,t){let n=await kn.create(new Uint8Array(e),Zo(t,gn));return{run:async(o,u)=>(await n.run({target:new ot("float32",o,[1,3,Ee,Ee]),source:new ot("float32",u,[1,512])})).output.data,release:()=>n.release()}}async function Id(e,t){let n=null,o=new Float32Array(3*Ee*Ee).fill(.5),u=new Float32Array(512).fill(.04),l=t.filter(d=>d!=="wasm").length>1;for(let d of t){if(d==="wasm"&&n)break;try{let c=performance.now(),a=await fP(e,d);await a.run(o,u),ft({type:"log",message:`${d}: ready in ${Math.round(performance.now()-c)} ms`});let r=1/0;if(l&&d!=="wasm"){for(let i=0;i<5;i++){let s=performance.now();await a.run(o,u),r=Math.min(r,performance.now()-s)}ft({type:"log",message:`${d}: ${r.toFixed(1)} ms per swap`})}!n||r<n.ms?(await n?.s.release(),n={s:a,b:d,ms:r}):await a.release()}catch(c){ft({type:"log",message:`${d} unavailable: ${c instanceof Error?c.message:c}`})}}if(!n)throw new Error("No way to run the face model on this device.");return n}function J$(e,t,n){return pa.width!==n&&(pa.width=n,pa.height=n),la.setTransform(...m$(t)),la.drawImage(e,0,0),la.setTransform(1,0,0,1,0,0),la.getImageData(0,0,n,n)}function jd(e,t,n){let o=1/0,u=1/0,l=-1/0,d=-1/0;for(let p of g$){let h=n[p*2],m=n[p*2+1];o=Math.min(o,h),u=Math.min(u,m),l=Math.max(l,h),d=Math.max(d,m)}let c=1.6*Math.max(l-o,d-u),a=(o+l-c)/2,r=(u+d-c)/2,i=fn/c;e.ctx.clearRect(0,0,fn,fn),e.ctx.drawImage(t,a,r,c,c,0,0,fn,fn),e.ox=a,e.oy=r,e.k=i;let s=new Float32Array(n.length);for(let p=0;p<n.length;p+=2)s[p]=(n[p]-a)*i,s[p+1]=(n[p+1]-r)*i;return s}function mP(e,t,n){return new ot("float32",Q$(e,t,n),[1,3,e.height,e.width])}function Q$(e,t,n){let o=e.width*e.height,u=e.data,l=new Float32Array(3*o);for(let d=0;d<o;d++)l[d]=(u[d*4]-t)/n,l[o+d]=(u[d*4+1]-t)/n,l[2*o+d]=(u[d*4+2]-t)/n;return l}function gP(e){let t=e.map(u=>u*Ee),{away:n}=Ho(Ir,t);Nt.clearRect(0,0,Ee,Ee),Nt.filter="blur(3px)",Nt.fillStyle="#fff",Nt.beginPath();let o=Ir.triangles;for(let u=0;u<n.length;u++){let[l,d,c]=[o[u*3],o[u*3+1],o[u*3+2]];u>=Ir.skin||n[u]||Ir.weights[l]<1||Ir.weights[d]<1||Ir.weights[c]<1||(Nt.moveTo(t[l*2],t[l*2+1]),Nt.lineTo(t[d*2],t[d*2+1]),Nt.lineTo(t[c*2],t[c*2+1]),Nt.closePath())}return Nt.fill("nonzero"),Nt.filter="none",Nt.getImageData(0,0,Ee,Ee).data}async function bP(e,t,n,o){let u=performance.now(),l=Rt,d=await Ld(()=>Fd.run(Q$(e,Sd,Od),n));if(K$++,l!==Rt)return new ImageData(Ee,Ee);for(let w=0;w<d.length;w++)d[w]=(d[w]*Od+Sd)/255;let c=Ee*Ee,a=e.data,r=[0,0,0],i=[0,0,0],s=0;for(let w=0;w<c;w++)if(!(t[w*4+3]/255<.5)){s++;for(let T=0;T<3;T++)r[T]+=a[w*4+T],i[T]+=d[T*c+w]*255}let p=s?[0,1,2].map(w=>(r[w]-i[w])/s*pP):[0,0,0],h=ma.get(o),m=Ui?[0,0,0]:h?h.map((w,y)=>w+(p[y]-w)*.4):p;if(Ui){let w=fa.get(o);w||(w=D$(),fa.set(o,w)),C$(d,a,t,Ee,Ee,w)}ma.set(o,m);let b=new ImageData(Ee,Ee),x=b.data;for(let w=0;w<c;w++)x[w*4]=d[w]*255+m[0],x[w*4+1]=d[c+w]*255+m[1],x[w*4+2]=d[2*c+w]*255+m[2],x[w*4+3]=255;return jn.push(performance.now()-u),jn.length>30&&jn.shift(),b}async function eT(e,t,n,o,u=null){let l=dd(cd(t,1,1,2),ld(Ee)),d=J$(e.canvas,l,Ee),c=t.length/2,a=new Float32Array(c*2);for(let i=0;i<c;i++){let[s,p]=Ko(l,[t[i*2],t[i*2+1]]);a[i*2]=s/Ee,a[i*2+1]=p/Ee}let r=gP(a);if(u){let{mask:i,w:s,h:p,ride:h=[1,0,0,0,1,0]}=u,m=f$(l),b=i.width/s,x=i.height/p;for(let w=0;w<Ee;w++)for(let y=0;y<Ee;y++){let[T,I]=Ko(m,[y+.5,w+.5]),[O,P]=Ko(h,[T/e.k+e.ox,I/e.k+e.oy]),k=Math.floor(O*b),S=Math.floor(P*x);k>=0&&S>=0&&k<i.width&&S<i.height&&i.data[S*i.width+k]<128&&(r[(w*Ee+y)*4+3]=0)}}return{image:await bP(d,r,n,o),uv:a}}async function U$(e,t){if(!Bn){if(!mn)throw new Error("The identity model isn\u2019t loaded.");Bn=await kn.create(new Uint8Array(mn),Zo(ji==="webnn"?"webgpu":ji,gn)).catch(()=>kn.create(new Uint8Array(mn),Zo("wasm",gn))),mn=null}let n=new Float32Array(t.length/3*2);for(let c=0;c<n.length/2;c++)n[c*2]=t[c*3]*e.width,n[c*2+1]=t[c*3+1]*e.height;let o=jd(R$,e,n),u=J$(R$.canvas,dd(cd(o,1,1,2),ld(112)),112),l=Bn,d=await Ld(()=>l.run({[l.inputNames[0]]:mP(u,127.5,127.5)}));return new Float32Array(d[l.outputNames[0]].data)}function tT(e,t=!1){e.id!==Un&&(bn&&!aa(e.signature,zt,e.capturedAtMs,performance.now(),qn)||(G$.putImageData(new ImageData(e.pixels,e.width,e.height),0,0),mt.setFace(ba,e.uv),Un=e.id,rt={signature:e.signature,at:e.capturedAtMs},t&&Vn.commit(performance.now())))}async function yP(e,t,n,o,u,l,d,c){let a=Rt,r=ga,{image:i,uv:s}=await eT(W$,e,t,"live",u&&{mask:u,w:n,h:o,ride:l});if(!(a!==Rt||r!==ga)){if(bn&&!aa(d,zt,c,performance.now(),qn)){X$++;return}if(Vi){tr.put({provenance:"neural",identityEpoch:a,signature:d,image:i,uv:s,capturedAtMs:c},performance.now());let p=tr.lookup(Rt,zt,performance.now(),!1);p&&tT(p,!0);return}G$.putImageData(i,0,0),mt.setFace(ba,s),rt={signature:d,at:c},Vn.commit(performance.now())}}function _P(e,t,n,o){if(!e||!t)return 0;let u=0,l=0;for(let d=0;d<t.length;d+=12){let c=Math.round(t[d]*e.width/n),a=Math.round(t[d+1]*e.height/o);c>=0&&a>=0&&c<e.width&&a<e.height&&(u+=1-e.data[a*e.width+c]/255,l++)}return l?u/l:0}function wP(e,t,n,o){let u="displayWidth"in e?e.displayWidth:e.width,l="displayHeight"in e?e.displayHeight:e.height,d=performance.now(),c=Md();zt=t?N$(t,u,l,n):null;let a=Li;if(t){let I={x:t[3],y:t[4],span:Math.hypot(t[99]-t[789],t[100]-t[790]),at:o,signature:zt};a=z$(Fn,I)>0,Li=a,mt.setTransitionScale(bn&&!a?0:1),Fn=I}let r=Mn?Cd.update(Mn,o):null,i=!!r&&!Cd.stale&&S$(r.ts,o),s=hn?.points??null,p=_P(r,s,u,l),h=zt??Fn?.signature??null,m=!bn||!!(rt?.signature&&h&&Math.abs(rt.signature.yaw-h.yaw)<=12&&Math.abs(rt.signature.pitch-h.pitch)<=.08),b=Vn.frame({now:d,tracked:!!t,compatible:m,hasPatch:!!rt,patchAge:rt?d-rt.at:1/0,maskFresh:!Mn||i,occludedFraction:p,motionStable:a});Fi=b.opacity;let x=null;if(t){let I=Array.from({length:t.length/3*2},(O,P)=>t[Math.floor(P/2)*3+P%2]*(P%2?l:u));x=Float32Array.from(kd.filter(I,o)),hn={points:x,ts:o}}else b.allowHeldGeometry&&hn&&o-hn.ts<=180?x=hn.points:(kd.reset(),hn=null,Fn=null,Li=!1);b.reset&&rt&&(mt.clearFace(),rt=null,Un=null);let w=[1,0,0,0,1,0];if(t&&x){da+=(n-da)*hP;let I=Rd(da),O=Vi&&c>.001&&I?tr.lookup(Rt,zt,d):null;O&&bn&&!aa(O.signature,zt,O.capturedAtMs,d,qn)&&(O=null),O&&tT(O);let P=!!O&&tr.fresh(O,d);if(P&&!sa&&F$++,c>.001&&!sa&&I&&Fd&&!P){sa=!0;let k=jd(W$,e,x);yP(k,I,u,l,r,w,zt,d).catch(S=>ft({type:"log",message:`swap failed: ${S}`})).finally(()=>{sa=!1})}}B$=b.phase!=="live";let y=mt.draw(e,u,l,x,c*Fi,r,w),T=rt?Math.max(0,d-rt.at):null;return zd={safeToPresent:!!(y&&t&&rt&&m&&Fi>=.999&&T!==null&&T<=350&&(!Mn||i)),tracked:!!t,opacity:Fi,phase:b.phase,patchAgeMs:T},y&&r&&(xd+=Math.max(0,o-r.ts),ua++),$d++,d-Td>1e3&&(ft({type:"stats",neuralRuns:K$,fps:$d*1e3/(d-Td||1),inferMs:jn.length?jn.reduce((I,O)=>I+O,0)/jn.length:0,backend:ji,maskAgeMs:ua?Math.round(xd/ua):null,experiments:{atlasEnabled:Vi,regionalUpdates:Dd,...tr.snapshot(),atlasRefreshSkips:F$,motionGuard:bn,preserveEyes:qn,lightingEnabled:Ui,motionRejected:X$,motionHolding:B$,recoveryOpacity:Fi,detailTransfer:Nd,occludedFraction:p,occlusionMaskStale:!!Mn&&!i}}),$d=0,Td=d,xd=0,ua=0),mt.canvas}self.onmessage=async e=>{let t=e.data;try{if(t.type==="init"){if(gn=t.caps,t.runtimeParts?.length){let a=t.runtimeParts.reduce((s,p)=>s+(p.bytes||0),0),r=new Uint8Array(a),i=0;for(let s=0;s<t.runtimeParts.length;s++){let p=await c$(`runtime-part-${s+1}`,t.runtimeParts[s]);if(i+p.byteLength>a)throw new Error("AI runtime parts exceed declared size");r.set(new Uint8Array(p),i),i+=p.byteLength}if(i!==a)throw new Error("AI runtime parts are incomplete");le.wasm.wasmBinary=r}t.wasmPaths&&(le.wasm.wasmPaths=t.wasmPaths),le.wasm.numThreads=gn.wasmThreads?Math.max(1,Math.min(8,gn.cores-1)):1;let n=t.model==="hyperswap";[Ee,Sd,Od]=n?[256,127.5,127.5]:[128,0,255];for(let a of[ba,H$])a.width=Ee,a.height=Ee;Ed=n?null:O$(t.swapper);let o=T$(gn).filter(a=>!(n&&a==="webnn")),u=t.swapper,{backend:l,fallback:d}=t,c=l==="auto"?await Id(u,o):await Id(u,[l]).catch(a=>{if(!d)throw a;return Id(u,o.filter(r=>r!==l))});Fd=c.s,ji=c.b,mn=t.arcface??null,Ir=t.mesh,mt=new Ni(t.mesh),tr.clear(Rt),t.masks&&(t.masks.onmessage=a=>{Mn=a.data}),ft({type:"ready",backend:ji})}else if(t.type==="experiments"){let n=Vi!==t.atlas;Vi=t.atlas,Dd=t.regions,mt.setRegionalUpdates(Dd),qn=t.preserveEyes??!1,bn=t.motionGuard??!0,mt.setPreserveEyes(qn),Nd=Math.max(0,Math.min(1,Number(t.detailTransfer)||0)),mt.setDetailTransfer(Nd);let o=t.lighting??!0;o!==Ui&&(fa.clear(),ma.clear(),ga++,tr.clear(Rt),rt=null,Un=null,mt.clearFace(),Vn.reset()),Ui=o,(n||t.clearAtlas)&&(ga++,tr.clear(Rt),Un=null,zt=null,mt.clearFace(),rt=null,Fn=null,Li=!1,Vn.reset())}else if(t.type==="release-arcface")await Ld(async()=>{Bn&&(await Bn.release(),Bn=null),mn=null}),ft({type:"released",id:t.id});else if(t.type==="arcface")mn=t.bytes;else if(t.type==="identity"){Rt++,tr.clear(Rt),Un=null,zt=null,mt?.clearFace(),hn=null,kd.reset(),ma.clear(),fa.clear(),rt=null,Fn=null,Li=!1,Vn.reset(),Cd.reset();let n=t.views?null:t.embedding??(t.image&&t.landmarks?await U$(t.image,t.landmarks):null);t.image?.close();let o=t.views??(n?[{embedding:n,yaw:0}]:null);if(!o?.length)throw new Error("No face found in that picture.");Ln=Bi?Ln?[{latent:Rd(da),yaw:0}]:Bi:null,Bi=j$(o),V$=performance.now(),q$=Ln?t.morphMs:0,ca===0&&(ha=Md(),ca=1,Ad=performance.now(),Pd=t.morphMs||300);let u=o.reduce((l,d)=>Math.abs(d.yaw)<Math.abs(l.yaw)?d:l).embedding.slice();ft({type:"identity",id:t.id,embedding:u},[u.buffer])}else if(t.type==="embed"){let n=[];for(let o of t.faces)n.push(await U$(t.image,o));t.image.close(),ft({type:"embeddings",id:t.id,embeddings:n},n.map(o=>o.buffer))}else if(t.type==="still"){let n=t.frame.width,o=t.frame.height,u=[];for(let d of t.faces){let c=d.identity?ta(j$(d.identity),d.yaw):Rd(d.yaw);if(!c)continue;let a=jd(M$,t.frame,d.points),{image:r,uv:i}=await eT(M$,a,c,d.key,t.mask&&{mask:t.mask,w:n,h:o});u.push({image:r,uv:i,points:d.points})}vd??=new Ni(Ir),vd.drawStill(t.frame,n,o,u,t.mask),t.frame.close();let l=vd.canvas.transferToImageBitmap();ft({type:"frame",id:t.id,frame:l},[l])}else if(t.type==="strength")ha=Md(),ca=t.value,Ad=performance.now(),Pd=t.ms;else if(t.type==="frame"){let n=wP(t.frame,t.landmarks,t.yaw,t.ts);if(typeof VideoFrame<"u"&&t.frame instanceof VideoFrame){let u=new VideoFrame(n,{timestamp:t.frame.timestamp});t.frame.close(),ft({type:"frame",id:t.id,frame:u,presentation:zd},[u])}else{t.frame.close();let u=n.transferToImageBitmap();ft({type:"frame",id:t.id,frame:u,presentation:zd},[u])}}}catch(n){t.type==="frame"&&t.frame.close?.(),ft({type:"error",id:"id"in t?t.id:void 0,message:n instanceof Error?n.message:String(n)})}};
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
