var Nr=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var ES=Object.create,Uo=Object.defineProperty,AS=Object.getOwnPropertyDescriptor,PS=Object.getOwnPropertyNames,kS=Object.getPrototypeOf,DS=Object.prototype.hasOwnProperty,Iu=(e=>typeof Nr<"u"?Nr:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof Nr<"u"?Nr:t)[n]}):e)(function(e){if(typeof Nr<"u")return Nr.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),C=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(o){throw n=[o],o}},ne=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},pn=(e,t)=>{for(var n in t)Uo(e,n,{get:t[n],enumerable:!0})},Jy=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let u of PS(t))!DS.call(e,u)&&u!==n&&Uo(e,u,{get:()=>t[u],enumerable:!(o=AS(t,u))||o.enumerable});return e},ce=(e,t,n)=>(n=e!=null?ES(kS(e)):{},Jy(t||!e||!e.__esModule?Uo(n,"default",{value:e,enumerable:!0}):n,e)),Cn=e=>Jy(Uo({},"__esModule",{value:!0}),e),Qn,lr,on,Kp,Qy,e0=C(()=>{"use strict";Qn=new Map,lr=[],on=(e,t,n)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let o=Qn.get(e);if(o===void 0)Qn.set(e,{backend:t,priority:n});else{if(o.priority>n)return;if(o.priority===n&&o.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let u=lr.indexOf(e);u!==-1&&lr.splice(u,1);for(let l=0;l<lr.length;l++)if(Qn.get(lr[l]).priority<=n){lr.splice(l,0,e);return}lr.push(e)}return}throw new TypeError("not a valid backend")},Kp=async e=>{let t=Qn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{return n||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(o){return n||(t.error=`${o}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Qy=async e=>{let t=e.executionProviders||[],n=t.map(a=>typeof a=="string"?a:a.name),o=n.length===0?lr:n,u,l=[],d=new Set;for(let a of o){let r=await Kp(a);typeof r=="string"?l.push({name:a,err:r}):(u||(u=r),u===r&&d.add(a))}if(!u)throw new Error(`no available backend found. ERR: ${l.map(a=>`[${a.name}] ${a.err}`).join(", ")}`);for(let{name:a,err:r}of l)n.includes(a)&&console.warn(`removing requested execution provider "${a}" from session options because it is not available: ${r}`);let c=t.filter(a=>d.has(typeof a=="string"?a:a.name));return[u,new Proxy(e,{get:(a,r)=>r==="executionProviders"?c:Reflect.get(a,r)})]}}),CS=C(()=>{"use strict";e0()}),t0,NS=C(()=>{"use strict";t0="1.30.0"}),Xa,Je,r0=C(()=>{"use strict";NS(),Xa="warning",Je={wasm:{},webgl:{},webgpu:{},versions:{common:t0},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Xa=e}},get logLevel(){return Xa}},Object.defineProperty(Je,"logLevel",{enumerable:!0})}),le,zS=C(()=>{"use strict";r0(),le=Je}),n0,i0,RS=C(()=>{"use strict";n0=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let o=n.getContext("2d");if(o!=null){let u,l;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],l=e.dims[3]):(u=e.dims[3],l=e.dims[2]);let d=t?.format!==void 0?t.format:"RGB",c=t?.norm,a,r;c===void 0||c.mean===void 0?a=[255,255,255,255]:typeof c.mean=="number"?a=[c.mean,c.mean,c.mean,c.mean]:(a=[c.mean[0],c.mean[1],c.mean[2],0],c.mean[3]!==void 0&&(a[3]=c.mean[3])),c===void 0||c.bias===void 0?r=[0,0,0,0]:typeof c.bias=="number"?r=[c.bias,c.bias,c.bias,c.bias]:(r=[c.bias[0],c.bias[1],c.bias[2],0],c.bias[3]!==void 0&&(r[3]=c.bias[3]));let i=l*u,s=0,p=i,h=i*2,m=-1;d==="RGBA"?(s=0,p=i,h=i*2,m=i*3):d==="RGB"?(s=0,p=i,h=i*2):d==="RBG"&&(s=0,h=i,p=i*2);for(let b=0;b<l;b++)for(let x=0;x<u;x++){let w=(e.data[s++]-r[0])*a[0],y=(e.data[p++]-r[1])*a[1],T=(e.data[h++]-r[2])*a[2],S=m===-1?255:(e.data[m++]-r[3])*a[3];o.fillStyle="rgba("+w+","+y+","+T+","+S+")",o.fillRect(x,b,1,1)}if("toDataURL"in n)return n.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},i0=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),o;if(n!=null){let u,l,d;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],l=e.dims[1],d=e.dims[3]):(u=e.dims[3],l=e.dims[2],d=e.dims[1]);let c=t!==void 0&&t.format!==void 0?t.format:"RGB",a=t?.norm,r,i;a===void 0||a.mean===void 0?r=[255,255,255,255]:typeof a.mean=="number"?r=[a.mean,a.mean,a.mean,a.mean]:(r=[a.mean[0],a.mean[1],a.mean[2],255],a.mean[3]!==void 0&&(r[3]=a.mean[3])),a===void 0||a.bias===void 0?i=[0,0,0,0]:typeof a.bias=="number"?i=[a.bias,a.bias,a.bias,a.bias]:(i=[a.bias[0],a.bias[1],a.bias[2],0],a.bias[3]!==void 0&&(i[3]=a.bias[3]));let s=l*u;if(t!==void 0&&(t.format!==void 0&&d===4&&t.format!=="RGBA"||d===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let p=4,h=0,m=1,b=2,x=3,w=0,y=s,T=s*2,S=-1;c==="RGBA"?(w=0,y=s,T=s*2,S=s*3):c==="RGB"?(w=0,y=s,T=s*2):c==="RBG"&&(w=0,T=s,y=s*2),o=n.createImageData(u,l);for(let E=0;E<l*u;h+=p,m+=p,b+=p,x+=p,E++)o.data[h]=(e.data[w++]-i[0])*r[0],o.data[m]=(e.data[y++]-i[1])*r[1],o.data[b]=(e.data[T++]-i[2])*r[2],o.data[x]=S===-1?255:(e.data[S++]-i[3])*r[3]}else throw new Error("Can not access image data");return o}}),so,o0,a0,s0,u0,l0,MS=C(()=>{"use strict";Dl(),so=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:n,width:o}=t,u=t.norm??{mean:255,bias:0},l,d;typeof u.mean=="number"?l=[u.mean,u.mean,u.mean,u.mean]:l=[u.mean[0],u.mean[1],u.mean[2],u.mean[3]??255],typeof u.bias=="number"?d=[u.bias,u.bias,u.bias,u.bias]:d=[u.bias[0],u.bias[1],u.bias[2],u.bias[3]??0];let c=t.format!==void 0?t.format:"RGBA",a=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",r=n*o,i=a==="RGBA"?new Float32Array(r*4):new Float32Array(r*3),s=4,p=0,h=1,m=2,b=3,x=0,w=r,y=r*2,T=-1;c==="RGB"&&(s=3,p=0,h=1,m=2,b=-1),a==="RGBA"?T=r*3:a==="RBG"?(x=0,y=r,w=r*2):a==="BGR"&&(y=0,w=r,x=r*2);for(let S=0;S<r;S++,p+=s,m+=s,h+=s,b+=s)i[x++]=(e[p]+d[0])/l[0],i[w++]=(e[h]+d[1])/l[1],i[y++]=(e[m]+d[2])/l[2],T!==-1&&b!==-1&&(i[T++]=(e[b]+d[3])/l[3]);return a==="RGBA"?new ht("float32",i,[1,4,n,o]):new ht("float32",i,[1,3,n,o])},o0=async(e,t)=>{let n=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,o=typeof ImageData<"u"&&e instanceof ImageData,u=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,l=typeof e=="string",d,c=t??{},a=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},r=i=>typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||i instanceof OffscreenCanvas?i.getContext("2d"):null;if(n){let i=a();i.width=e.width,i.height=e.height;let s=r(i);if(s!=null){let p=e.height,h=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(p=t.resizedHeight,h=t.resizedWidth),t!==void 0){if(c=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");c.tensorFormat="RGBA",c.height=p,c.width=h}else c.tensorFormat="RGBA",c.height=p,c.width=h;s.drawImage(e,0,0),d=s.getImageData(0,0,h,p).data}else throw new Error("Can not access image data")}else if(o){let i,s;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(i=t.resizedHeight,s=t.resizedWidth):(i=e.height,s=e.width),t!==void 0&&(c=t),c.format="RGBA",c.height=i,c.width=s,t!==void 0){let p=a();p.width=s,p.height=i;let h=r(p);if(h!=null)h.putImageData(e,0,0),d=h.getImageData(0,0,s,i).data;else throw new Error("Can not access image data")}else d=e.data}else if(u){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let i=a();i.width=e.width,i.height=e.height;let s=r(i);if(s!=null){let p=e.height,h=e.width;return s.drawImage(e,0,0,h,p),d=s.getImageData(0,0,h,p).data,c.height=p,c.width=h,so(d,c)}else throw new Error("Can not access image data")}else{if(l)return new Promise((i,s)=>{let p=a(),h=r(p);if(!e||!h)return s();let m=new Image;m.crossOrigin="Anonymous",m.src=e,m.onload=()=>{p.width=m.width,p.height=m.height,h.drawImage(m,0,0,p.width,p.height);let b=h.getImageData(0,0,p.width,p.height);c.height=p.height,c.width=p.width,i(so(b.data,c))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(d!==void 0)return so(d,c);throw new Error("Input data provided is not supported - aborted tensor creation")},a0=(e,t)=>{let{width:n,height:o,download:u,dispose:l}=t,d=[1,o,n,4];return new ht({location:"texture",type:"float32",texture:e,dims:d,download:u,dispose:l})},s0=(e,t)=>{let{dataType:n,dims:o,download:u,dispose:l}=t;return new ht({location:"gpu-buffer",type:n??"float32",gpuBuffer:e,dims:o,download:u,dispose:l})},u0=(e,t)=>{let{dataType:n,dims:o,download:u,dispose:l}=t;return new ht({location:"ml-tensor",type:n??"float32",mlTensor:e,dims:o,download:u,dispose:l})},l0=(e,t,n)=>new ht({location:"cpu-pinned",type:e,data:t,dims:n??[t.length]})}),Qr,gi,Za,d0,FS=C(()=>{"use strict";Qr=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),gi=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Za=!1,d0=()=>{if(!Za){Za=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,n=globalThis.Float16Array,o=typeof n<"u"&&n.from;e&&(Qr.set("int64",BigInt64Array),gi.set(BigInt64Array,"int64")),t&&(Qr.set("uint64",BigUint64Array),gi.set(BigUint64Array,"uint64")),o?(Qr.set("float16",n),gi.set(n,"float16")):Qr.set("float16",Uint16Array)}}}),c0,p0,BS=C(()=>{"use strict";Dl(),c0=e=>{let t=1;for(let n=0;n<e.length;n++){let o=e[n];if(typeof o!="number"||!Number.isSafeInteger(o))throw new TypeError(`dims[${n}] must be an integer, got: ${o}`);if(o<0)throw new RangeError(`dims[${n}] must be a non-negative integer, got: ${o}`);t*=o}return t},p0=(e,t)=>{switch(e.location){case"cpu":return new ht(e.type,e.data,t);case"cpu-pinned":return new ht({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new ht({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new ht({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new ht({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),ht,Dl=C(()=>{"use strict";RS(),MS(),FS(),BS(),ht=class{constructor(e,t,n){d0();let o,u;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,o=e.type,u=e.dims,e.location){case"cpu-pinned":{let d=Qr.get(o);if(!d)throw new TypeError(`unsupported type "${o}" to create tensor from pinned buffer`);if(!(e.data instanceof d))throw new TypeError(`buffer should be of type ${d.name}`);this.cpuData=e.data;break}case"texture":{if(o!=="float32")throw new TypeError(`unsupported type "${o}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(o!=="float32"&&o!=="float16"&&o!=="int32"&&o!=="int64"&&o!=="uint32"&&o!=="uint8"&&o!=="bool"&&o!=="uint4"&&o!=="int4")throw new TypeError(`unsupported type "${o}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(o!=="float32"&&o!=="float16"&&o!=="int32"&&o!=="int64"&&o!=="uint32"&&o!=="uint64"&&o!=="int8"&&o!=="uint8"&&o!=="bool"&&o!=="uint4"&&o!=="int4")throw new TypeError(`unsupported type "${o}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let d,c;if(typeof e=="string")if(o=e,c=n,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");d=t}else{let a=Qr.get(e);if(a===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&a===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${a.name} as data.`);e==="uint64"||e==="int64"?d=a.from(t,BigInt):d=a.from(t)}else if(t instanceof a)d=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")d=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&a!==Uint16Array)d=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${o} tensor's data must be type of ${a}`)}else if(c=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let a=typeof e[0];if(a==="string")o="string",d=e;else if(a==="boolean")o="bool",d=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${a}.`)}else if(e instanceof Uint8ClampedArray)o="uint8",d=Uint8Array.from(e);else{let a=gi.get(e.constructor);if(a===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);o=a,d=e}if(c===void 0)c=[d.length];else if(!Array.isArray(c))throw new TypeError("A tensor's dims must be a number array");u=c,this.cpuData=d,this.dataLocation="cpu"}let l=c0(u);if(this.cpuData&&l!==this.cpuData.length&&!((o==="uint4"||o==="int4")&&Math.ceil(l/2)===this.cpuData.length))throw new Error(`Tensor's size(${l}) does not match data length(${this.cpuData.length}).`);this.type=o,this.dims=u,this.size=l}static async fromImage(e,t){return o0(e,t)}static fromTexture(e,t){return a0(e,t)}static fromGpuBuffer(e,t){return s0(e,t)}static fromMLTensor(e,t){return u0(e,t)}static fromPinnedBuffer(e,t,n){return l0(e,t,n)}toDataURL(e){return n0(this,e)}toImageData(e){return i0(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return p0(this,e)}}}),ot,h0=C(()=>{"use strict";Dl(),ot=ht}),Po,Ya,Vt,Ct,an,sn,f0=C(()=>{"use strict";r0(),Po=(e,t)=>{(typeof Je.trace>"u"?!Je.wasm.trace:!Je.trace)||console.timeStamp(`${e}::ORT::${t}`)},Ya=(e,t)=>{let n=new Error().stack?.split(/\r\n|\r|\n/g)||[],o=!1;for(let u=0;u<n.length;u++){if(o&&!n[u].includes("TRACE_FUNC")){let l=`FUNC_${e}::${n[u].trim().split(" ")[1]}`;t&&(l+=`::${t}`),Po("CPU",l);return}n[u].includes("TRACE_FUNC")&&(o=!0)}},Vt=e=>{(typeof Je.trace>"u"?!Je.wasm.trace:!Je.trace)||Ya("BEGIN",e)},Ct=e=>{(typeof Je.trace>"u"?!Je.wasm.trace:!Je.trace)||Ya("END",e)},an=e=>{(typeof Je.trace>"u"?!Je.wasm.trace:!Je.trace)||console.time(`ORT::${e}`)},sn=e=>{(typeof Je.trace>"u"?!Je.wasm.trace:!Je.trace)||console.timeEnd(`ORT::${e}`)}}),m0,LS=C(()=>{"use strict";e0(),h0(),f0(),m0=class g0{constructor(t){this.handler=t}async run(t,n,o){Vt(),an("InferenceSession.run");let u={},l={};if(typeof t!="object"||t===null||t instanceof ot||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let d=!0;if(typeof n=="object"){if(n===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(n instanceof ot)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(n)){if(n.length===0)throw new TypeError("'fetches' cannot be an empty array.");d=!1;for(let r of n){if(typeof r!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(r)===-1)throw new RangeError(`'fetches' contains invalid output name: ${r}.`);u[r]=null}if(typeof o=="object"&&o!==null)l=o;else if(typeof o<"u")throw new TypeError("'options' must be an object.")}else{let r=!1,i=Object.getOwnPropertyNames(n);for(let s of this.outputNames)if(i.indexOf(s)!==-1){let p=n[s];(p===null||p instanceof ot)&&(r=!0,d=!1,u[s]=p)}if(r){if(typeof o=="object"&&o!==null)l=o;else if(typeof o<"u")throw new TypeError("'options' must be an object.")}else l=n}}else if(typeof n<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let r of this.inputNames)if(typeof t[r]>"u")throw new Error(`input '${r}' is missing in 'feeds'.`);if(d)for(let r of this.outputNames)u[r]=null;let c=await this.handler.run(t,u,l),a={};for(let r in c)if(Object.hasOwnProperty.call(c,r)){let i=c[r];i instanceof ot?a[r]=i:a[r]=new ot(i.type,i.data,i.dims)}return sn("InferenceSession.run"),Ct(),a}async release(){return this.handler.dispose()}static async create(t,n,o,u){Vt(),an("InferenceSession.create");let l,d={};if(typeof t=="string"){if(l=t,typeof n=="object"&&n!==null)d=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(l=t,typeof n=="object"&&n!==null)d=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let i=t,s=0,p=t.byteLength;if(typeof n=="object"&&n!==null)d=n;else if(typeof n=="number"){if(s=n,!Number.isSafeInteger(s))throw new RangeError("'byteOffset' must be an integer.");if(s<0||s>=i.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${i.byteLength}).`);if(p=t.byteLength-s,typeof o=="number"){if(p=o,!Number.isSafeInteger(p))throw new RangeError("'byteLength' must be an integer.");if(p<=0||s+p>i.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${i.byteLength-s}].`);if(typeof u=="object"&&u!==null)d=u;else if(typeof u<"u")throw new TypeError("'options' must be an object.")}else if(typeof o<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof n<"u")throw new TypeError("'options' must be an object.");l=new Uint8Array(i,s,p)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[c,a]=await Qy(d),r=await c.createInferenceSessionHandler(l,a);return sn("InferenceSession.create"),Ct(),new g0(r)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Mn,jS=C(()=>{"use strict";LS(),Mn=m0}),US=C(()=>{"use strict"}),VS=C(()=>{"use strict"}),qS=C(()=>{"use strict"}),GS=C(()=>{"use strict"}),WS={};pn(WS,{InferenceSession:()=>Mn,TRACE:()=>Po,TRACE_EVENT_BEGIN:()=>an,TRACE_EVENT_END:()=>sn,TRACE_FUNC_BEGIN:()=>Vt,TRACE_FUNC_END:()=>Ct,Tensor:()=>ot,env:()=>le,registerBackend:()=>on});var rt=C(()=>{"use strict";CS(),zS(),jS(),h0(),US(),VS(),f0(),qS(),GS()});function en(e,t,n,o){if(t===void 0)return HS(e);if(n===void 0)uo(e,t,1);else if(typeof n=="number"&&o===void 0)uo(e,t,n);else if(typeof n=="string"&&o===void 0)uo(e,n,1,t);else if(typeof n=="string"&&typeof o=="number")uo(e,n,o,t);else throw new TypeError("input is valid")}function HS(e){return{verbose:en.verbose.bind(null,e),info:en.info.bind(null,e),warning:en.warning.bind(null,e),error:en.error.bind(null,e),fatal:en.fatal.bind(null,e)}}function uo(e,t,n,o){let u=kn[o||""]||kn[""];Ou[e]<Ou[u.minimalSeverity]||(u.logDateTime&&(t=`${new Date().toISOString()}|${t}`),u.logSourceLocation,b0[u.provider].log(e,t,o))}var Xp,Zp,Ou,b0,Ja,kn,We,Qa,es,y0,ei,Nt=C(()=>{"use strict";Xp=class{log(e,t,n){}},Zp=class{log(e,t,n){console.log(`${this.color(e)} ${n?"\x1B[35m"+n+"\x1B[0m ":""}${t}`)}color(e){switch(e){case"verbose":return"\x1B[34;40mv\x1B[0m";case"info":return"\x1B[32mi\x1B[0m";case"warning":return"\x1B[30;43mw\x1B[0m";case"error":return"\x1B[31;40me\x1B[0m";case"fatal":return"\x1B[101mf\x1B[0m";default:throw new Error(`unsupported severity: ${e}`)}}},Ou={verbose:1e3,info:2e3,warning:4e3,error:5e3,fatal:6e3},b0={none:new Xp,console:new Zp},Ja={provider:"console",minimalSeverity:"warning",logDateTime:!0,logSourceLocation:!1},kn={"":Ja},(e=>{function t(r,i){e("verbose",r,i)}e.verbose=t;function n(r,i){e("info",r,i)}e.info=n;function o(r,i){e("warning",r,i)}e.warning=o;function u(r,i){e("error",r,i)}e.error=u;function l(r,i){e("fatal",r,i)}e.fatal=l;function d(r){kn={},c("",r||{})}e.reset=d;function c(r,i){if(r==="*")d(i);else{let s=kn[r]||Ja;kn[r]={provider:i.provider||s.provider,minimalSeverity:i.minimalSeverity||s.minimalSeverity,logDateTime:i.logDateTime===void 0?s.logDateTime:i.logDateTime,logSourceLocation:i.logSourceLocation===void 0?s.logSourceLocation:i.logSourceLocation}}}e.set=c;function a(r){let i={};r.logLevel&&(i.minimalSeverity=r.logLevel),c("",i)}e.setWithEnv=a})(en||={}),We=en,Qa=class{constructor(e,t,n,o,u,l){this.category=e,this.name=t,this.startTime=n,this.endCallback=o,this.timer=u,this.ctx=l}async end(){return this.endCallback(this)}async checkTimer(){if(this.ctx===void 0||this.timer===void 0)throw new Error("No webgl timer found");return this.ctx.endTimer(),this.ctx.waitForQueryAndGetTime(this.timer)}},es=class{constructor(e,t,n,o){this.category=e,this.name=t,this.startTime=n,this.endTime=o}},y0=class{constructor(e,t,n){this._started=!1,this._flushPointer=0,this._started=!1,this._maxNumberEvents=e===void 0?1e4:e,this._flushBatchSize=t===void 0?10:t,this._flushIntervalInMilliseconds=n===void 0?5e3:n}static create(e){return e===void 0?new this:new this(e.maxNumberEvents,e.flushBatchSize,e.flushIntervalInMilliseconds)}start(){this._started=!0,this._timingEvents=[],this._flushTime=ei(),this._flushPointer=0}stop(){for(this._started=!1;this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer])}event(e,t,n,o){let u=this._started?this.begin(e,t,o):void 0,l=!1,d=n();if(d&&typeof d.then=="function")return l=!0,new Promise((c,a)=>{d.then(async r=>{u&&await u.end(),c(r)},async r=>{u&&await u.end(),a(r)})});if(!l&&u){let c=u.end();if(c&&typeof c.then=="function")return new Promise((a,r)=>{c.then(()=>{a(d)},i=>{r(i)})})}return d}begin(e,t,n){if(!this._started)throw new Error("profiler is not started yet");if(n===void 0){let o=ei();return this.flush(o),new Qa(e,t,o,u=>this.endSync(u))}else{let o=n.beginTimer();return new Qa(e,t,0,async u=>this.end(u),o,n)}}async end(e){let t=await e.checkTimer();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new es(e.category,e.name,e.startTime,t)),this.flush(t))}endSync(e){let t=ei();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new es(e.category,e.name,e.startTime,t)),this.flush(t))}logOneEvent(e){We.verbose(`Profiler.${e.category}`,`${(e.endTime-e.startTime).toFixed(2)}ms on event '${e.name}' at ${e.endTime.toFixed(2)}`)}flush(e){if(this._timingEvents.length-this._flushPointer>=this._flushBatchSize||e-this._flushTime>=this._flushIntervalInMilliseconds){for(let t=this._flushPointer;this._flushPointer<t+this._flushBatchSize&&this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer]);this._flushTime=ei()}}get started(){return this._started}},ei=typeof performance<"u"&&performance.now?()=>performance.now():Date.now});function KS(e,t,n){for(let o of n){let u=o[0],l=o[1],d=o[2],c=o[3],a=o[4];if(e.opType===u){for(let r of t)if((r.domain===l||r.domain==="ai.onnx"&&l==="")&&XS(r.version,d))return{opImpl:c,opInit:a}}}throw new TypeError(`cannot resolve operator '${e.opType}' with opsets: ${t.map(o=>`${o.domain||"ai.onnx"} v${o.version}`).join(", ")}`)}function XS(e,t){if(t.endsWith("+")){let n=Number.parseInt(t.substring(0,t.length-1),10);return!isNaN(n)&&n<=e}else if(t.split("-").length===2){let n=t.split("-"),o=Number.parseInt(n[0],10),u=Number.parseInt(n[1],10);return!isNaN(o)&&!isNaN(u)&&o<=e&&e<=u}else return Number.parseInt(t,10)===e}var ZS=C(()=>{"use strict"}),YS=ne(e=>{"use strict";e.__esModule=!0;var t=(function(){function n(o){if(!o)throw new TypeError("Invalid argument; `value` has no value.");this.value=n.EMPTY,o&&n.isGuid(o)&&(this.value=o)}return n.isGuid=function(o){var u=o.toString();return o&&(o instanceof n||n.validator.test(u))},n.create=function(){return new n([n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-"))},n.createEmpty=function(){return new n("emptyguid")},n.parse=function(o){return new n(o)},n.raw=function(){return[n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-")},n.gen=function(o){for(var u="",l=0;l<o;l++)u+=((1+Math.random())*65536|0).toString(16).substring(1);return u},n.prototype.equals=function(o){return n.isGuid(o)&&this.value===o.toString()},n.prototype.isEmpty=function(){return this.value===n.EMPTY},n.prototype.toString=function(){return this.value},n.prototype.toJSON=function(){return{value:this.value}},n.validator=new RegExp("^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$","i"),n.EMPTY="00000000-0000-0000-0000-000000000000",n})();e.Guid=t});function Ne(e,t,n){this.low=e|0,this.high=t|0,this.unsigned=!!n}function tt(e){return(e&&e.__isLong__)===!0}function Yp(e){var t=Math.clz32(e&-e);return e?31-t:t}function zr(e,t){var n,o,u;return t?(e>>>=0,(u=0<=e&&e<256)&&(o=Au[e],o)?o:(n=Oe(e,0,!0),u&&(Au[e]=n),n)):(e|=0,(u=-128<=e&&e<128)&&(o=Eu[e],o)?o:(n=Oe(e,e<0?-1:0,!1),u&&(Eu[e]=n),n))}function $t(e,t){if(isNaN(e))return t?jt:xt;if(t){if(e<0)return jt;if(e>=Pu)return Cu}else{if(e<=-ku)return it;if(e+1>=ku)return Du}return e<0?$t(-e,t).neg():Oe(e%tn|0,e/tn|0,t)}function Oe(e,t,n){return new Ne(e,t,n)}function Cl(e,t,n){if(e.length===0)throw Error("empty string");if(typeof t=="number"?(n=t,t=!1):t=!!t,e==="NaN"||e==="Infinity"||e==="+Infinity"||e==="-Infinity")return t?jt:xt;if(n=n||10,n<2||36<n)throw RangeError("radix");var o;if((o=e.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return Cl(e.substring(1),t,n).neg();for(var u=$t(Ti(n,8)),l=xt,d=0;d<e.length;d+=8){var c=Math.min(8,e.length-d),a=parseInt(e.substring(d,d+c),n);if(c<8){var r=$t(Ti(n,c));l=l.mul(r).add($t(a))}else l=l.mul(u),l=l.add($t(a))}return l.unsigned=t,l}function yt(e,t){return typeof e=="number"?$t(e,t):typeof e=="string"?Cl(e,t):Oe(e.low,e.high,typeof t=="boolean"?t:e.unsigned)}var lt,Eu,Au,Ti,ts,Jp,tn,Pu,ku,rs,xt,jt,Rr,ns,lo,Du,Cu,it,q,un,_0=C(()=>{lt=null;try{lt=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}Ne.prototype.__isLong__,Object.defineProperty(Ne.prototype,"__isLong__",{value:!0}),Ne.isLong=tt,Eu={},Au={},Ne.fromInt=zr,Ne.fromNumber=$t,Ne.fromBits=Oe,Ti=Math.pow,Ne.fromString=Cl,Ne.fromValue=yt,ts=65536,Jp=1<<24,tn=ts*ts,Pu=tn*tn,ku=Pu/2,rs=zr(Jp),xt=zr(0),Ne.ZERO=xt,jt=zr(0,!0),Ne.UZERO=jt,Rr=zr(1),Ne.ONE=Rr,ns=zr(1,!0),Ne.UONE=ns,lo=zr(-1),Ne.NEG_ONE=lo,Du=Oe(-1,2147483647,!1),Ne.MAX_VALUE=Du,Cu=Oe(-1,-1,!0),Ne.MAX_UNSIGNED_VALUE=Cu,it=Oe(0,-2147483648,!1),Ne.MIN_VALUE=it,q=Ne.prototype,q.toInt=function(){return this.unsigned?this.low>>>0:this.low},q.toNumber=function(){return this.unsigned?(this.high>>>0)*tn+(this.low>>>0):this.high*tn+(this.low>>>0)},q.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(it)){var t=$t(e),n=this.div(t),o=n.mul(t).sub(this);return n.toString(e)+o.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var u=$t(Ti(e,6),this.unsigned),l=this,d="";;){var c=l.div(u),a=l.sub(c.mul(u)).toInt()>>>0,r=a.toString(e);if(l=c,l.isZero())return r+d;for(;r.length<6;)r="0"+r;d=""+r+d}},q.getHighBits=function(){return this.high},q.getHighBitsUnsigned=function(){return this.high>>>0},q.getLowBits=function(){return this.low},q.getLowBitsUnsigned=function(){return this.low>>>0},q.getNumBitsAbs=function(){if(this.isNegative())return this.eq(it)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1},q.isSafeInteger=function(){var e=this.high>>21;return e?this.unsigned?!1:e===-1&&!(this.low===0&&this.high===-2097152):!0},q.isZero=function(){return this.high===0&&this.low===0},q.eqz=q.isZero,q.isNegative=function(){return!this.unsigned&&this.high<0},q.isPositive=function(){return this.unsigned||this.high>=0},q.isOdd=function(){return(this.low&1)===1},q.isEven=function(){return(this.low&1)===0},q.equals=function(e){return tt(e)||(e=yt(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low},q.eq=q.equals,q.notEquals=function(e){return!this.eq(e)},q.neq=q.notEquals,q.ne=q.notEquals,q.lessThan=function(e){return this.comp(e)<0},q.lt=q.lessThan,q.lessThanOrEqual=function(e){return this.comp(e)<=0},q.lte=q.lessThanOrEqual,q.le=q.lessThanOrEqual,q.greaterThan=function(e){return this.comp(e)>0},q.gt=q.greaterThan,q.greaterThanOrEqual=function(e){return this.comp(e)>=0},q.gte=q.greaterThanOrEqual,q.ge=q.greaterThanOrEqual,q.compare=function(e){if(tt(e)||(e=yt(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1},q.comp=q.compare,q.negate=function(){return!this.unsigned&&this.eq(it)?it:this.not().add(Rr)},q.neg=q.negate,q.add=function(e){tt(e)||(e=yt(e));var t=this.high>>>16,n=this.high&65535,o=this.low>>>16,u=this.low&65535,l=e.high>>>16,d=e.high&65535,c=e.low>>>16,a=e.low&65535,r=0,i=0,s=0,p=0;return p+=u+a,s+=p>>>16,p&=65535,s+=o+c,i+=s>>>16,s&=65535,i+=n+d,r+=i>>>16,i&=65535,r+=t+l,r&=65535,Oe(s<<16|p,r<<16|i,this.unsigned)},q.subtract=function(e){return tt(e)||(e=yt(e)),this.add(e.neg())},q.sub=q.subtract,q.multiply=function(e){if(this.isZero())return this;if(tt(e)||(e=yt(e)),lt){var t=lt.mul(this.low,this.high,e.low,e.high);return Oe(t,lt.get_high(),this.unsigned)}if(e.isZero())return this.unsigned?jt:xt;if(this.eq(it))return e.isOdd()?it:xt;if(e.eq(it))return this.isOdd()?it:xt;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(rs)&&e.lt(rs))return $t(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,o=this.high&65535,u=this.low>>>16,l=this.low&65535,d=e.high>>>16,c=e.high&65535,a=e.low>>>16,r=e.low&65535,i=0,s=0,p=0,h=0;return h+=l*r,p+=h>>>16,h&=65535,p+=u*r,s+=p>>>16,p&=65535,p+=l*a,s+=p>>>16,p&=65535,s+=o*r,i+=s>>>16,s&=65535,s+=u*a,i+=s>>>16,s&=65535,s+=l*c,i+=s>>>16,s&=65535,i+=n*r+o*a+u*c+l*d,i&=65535,Oe(p<<16|h,i<<16|s,this.unsigned)},q.mul=q.multiply,q.divide=function(e){if(tt(e)||(e=yt(e)),e.isZero())throw Error("division by zero");if(lt){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?lt.div_u:lt.div_s)(this.low,this.high,e.low,e.high);return Oe(t,lt.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?jt:xt;var n,o,u;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return jt;if(e.gt(this.shru(1)))return ns;u=jt}else{if(this.eq(it)){if(e.eq(Rr)||e.eq(lo))return it;if(e.eq(it))return Rr;var l=this.shr(1);return n=l.div(e).shl(1),n.eq(xt)?e.isNegative()?Rr:lo:(o=this.sub(e.mul(n)),u=n.add(o.div(e)),u)}else if(e.eq(it))return this.unsigned?jt:xt;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();u=xt}for(o=this;o.gte(e);){n=Math.max(1,Math.floor(o.toNumber()/e.toNumber()));for(var d=Math.ceil(Math.log(n)/Math.LN2),c=d<=48?1:Ti(2,d-48),a=$t(n),r=a.mul(e);r.isNegative()||r.gt(o);)n-=c,a=$t(n,this.unsigned),r=a.mul(e);a.isZero()&&(a=Rr),u=u.add(a),o=o.sub(r)}return u},q.div=q.divide,q.modulo=function(e){if(tt(e)||(e=yt(e)),lt){var t=(this.unsigned?lt.rem_u:lt.rem_s)(this.low,this.high,e.low,e.high);return Oe(t,lt.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))},q.mod=q.modulo,q.rem=q.modulo,q.not=function(){return Oe(~this.low,~this.high,this.unsigned)},q.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},q.clz=q.countLeadingZeros,q.countTrailingZeros=function(){return this.low?Yp(this.low):Yp(this.high)+32},q.ctz=q.countTrailingZeros,q.and=function(e){return tt(e)||(e=yt(e)),Oe(this.low&e.low,this.high&e.high,this.unsigned)},q.or=function(e){return tt(e)||(e=yt(e)),Oe(this.low|e.low,this.high|e.high,this.unsigned)},q.xor=function(e){return tt(e)||(e=yt(e)),Oe(this.low^e.low,this.high^e.high,this.unsigned)},q.shiftLeft=function(e){return tt(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):Oe(0,this.low<<e-32,this.unsigned)},q.shl=q.shiftLeft,q.shiftRight=function(e){return tt(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):Oe(this.high>>e-32,this.high>=0?0:-1,this.unsigned)},q.shr=q.shiftRight,q.shiftRightUnsigned=function(e){return tt(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low>>>e|this.high<<32-e,this.high>>>e,this.unsigned):e===32?Oe(this.high,0,this.unsigned):Oe(this.high>>>e-32,0,this.unsigned)},q.shru=q.shiftRightUnsigned,q.shr_u=q.shiftRightUnsigned,q.rotateLeft=function(e){var t;return tt(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?Oe(this.high,this.low,this.unsigned):e<32?(t=32-e,Oe(this.low<<e|this.high>>>t,this.high<<e|this.low>>>t,this.unsigned)):(e-=32,t=32-e,Oe(this.high<<e|this.low>>>t,this.low<<e|this.high>>>t,this.unsigned))},q.rotl=q.rotateLeft,q.rotateRight=function(e){var t;return tt(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?Oe(this.high,this.low,this.unsigned):e<32?(t=32-e,Oe(this.high<<t|this.low>>>e,this.low<<t|this.high>>>e,this.unsigned)):(e-=32,t=32-e,Oe(this.low<<t|this.high>>>e,this.high<<t|this.low>>>e,this.unsigned))},q.rotr=q.rotateRight,q.toSigned=function(){return this.unsigned?Oe(this.low,this.high,!1):this},q.toUnsigned=function(){return this.unsigned?this:Oe(this.low,this.high,!0)},q.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()},q.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]},q.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]},Ne.fromBytes=function(e,t,n){return n?Ne.fromBytesLE(e,t):Ne.fromBytesBE(e,t)},Ne.fromBytesLE=function(e,t){return new Ne(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)},Ne.fromBytesBE=function(e,t){return new Ne(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)},typeof BigInt=="function"&&(Ne.fromBigInt=function(e,t){var n=Number(BigInt.asIntN(32,e)),o=Number(BigInt.asIntN(32,e>>BigInt(32)));return Oe(n,o,t)},Ne.fromValue=function(e,t){return typeof e=="bigint"?Ne.fromBigInt(e,t):yt(e,t)},q.toBigInt=function(){var e=BigInt(this.low>>>0),t=BigInt(this.unsigned?this.high>>>0:this.high);return t<<BigInt(32)|e}),un=Ne}),w0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ArgType=void 0;var t;(function(n){n[n.INPUT=0]="INPUT",n[n.OUTPUT=1]="OUTPUT"})(t||(e.ArgType=t={}))}),Nl=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.SIZE_PREFIX_LENGTH=e.FILE_IDENTIFIER_LENGTH=e.SIZEOF_INT=e.SIZEOF_SHORT=void 0,e.SIZEOF_SHORT=2,e.SIZEOF_INT=4,e.FILE_IDENTIFIER_LENGTH=4,e.SIZE_PREFIX_LENGTH=4}),v0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.isLittleEndian=e.float64=e.float32=e.int32=void 0,e.int32=new Int32Array(2),e.float32=new Float32Array(e.int32.buffer),e.float64=new Float64Array(e.int32.buffer),e.isLittleEndian=new Uint16Array(new Uint8Array([1,0]).buffer)[0]===1}),x0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=void 0;var t;(function(n){n[n.UTF8_BYTES=1]="UTF8_BYTES",n[n.UTF16_STRING=2]="UTF16_STRING"})(t||(e.Encoding=t={}))}),$0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ByteBuffer=void 0;var t=Nl(),n=x0(),o=v0(),u=class T0{constructor(d){this.bytes_=d,this.position_=0,this.text_decoder_=new TextDecoder}static allocate(d){return new T0(new Uint8Array(d))}clear(){this.position_=0}bytes(){return this.bytes_}position(){return this.position_}setPosition(d){this.position_=d}capacity(){return this.bytes_.length}readInt8(d){return this.readUint8(d)<<24>>24}readUint8(d){return this.bytes_[d]}readInt16(d){return this.readUint16(d)<<16>>16}readUint16(d){return this.bytes_[d]|this.bytes_[d+1]<<8}readInt32(d){return this.bytes_[d]|this.bytes_[d+1]<<8|this.bytes_[d+2]<<16|this.bytes_[d+3]<<24}readUint32(d){return this.readInt32(d)>>>0}readInt64(d){return BigInt.asIntN(64,BigInt(this.readUint32(d))+(BigInt(this.readUint32(d+4))<<BigInt(32)))}readUint64(d){return BigInt.asUintN(64,BigInt(this.readUint32(d))+(BigInt(this.readUint32(d+4))<<BigInt(32)))}readFloat32(d){return o.int32[0]=this.readInt32(d),o.float32[0]}readFloat64(d){return o.int32[o.isLittleEndian?0:1]=this.readInt32(d),o.int32[o.isLittleEndian?1:0]=this.readInt32(d+4),o.float64[0]}writeInt8(d,c){this.bytes_[d]=c}writeUint8(d,c){this.bytes_[d]=c}writeInt16(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8}writeUint16(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8}writeInt32(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8,this.bytes_[d+2]=c>>16,this.bytes_[d+3]=c>>24}writeUint32(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8,this.bytes_[d+2]=c>>16,this.bytes_[d+3]=c>>24}writeInt64(d,c){this.writeInt32(d,Number(BigInt.asIntN(32,c))),this.writeInt32(d+4,Number(BigInt.asIntN(32,c>>BigInt(32))))}writeUint64(d,c){this.writeUint32(d,Number(BigInt.asUintN(32,c))),this.writeUint32(d+4,Number(BigInt.asUintN(32,c>>BigInt(32))))}writeFloat32(d,c){o.float32[0]=c,this.writeInt32(d,o.int32[0])}writeFloat64(d,c){o.float64[0]=c,this.writeInt32(d,o.int32[o.isLittleEndian?0:1]),this.writeInt32(d+4,o.int32[o.isLittleEndian?1:0])}getBufferIdentifier(){if(this.bytes_.length<this.position_+t.SIZEOF_INT+t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: ByteBuffer is too short to contain an identifier.");let d="";for(let c=0;c<t.FILE_IDENTIFIER_LENGTH;c++)d+=String.fromCharCode(this.readInt8(this.position_+t.SIZEOF_INT+c));return d}__offset(d,c){let a=d-this.readInt32(d);return c<this.readInt16(a)?this.readInt16(a+c):0}__union(d,c){return d.bb_pos=c+this.readInt32(c),d.bb=this,d}__string(d,c){d+=this.readInt32(d);let a=this.readInt32(d);d+=t.SIZEOF_INT;let r=this.bytes_.subarray(d,d+a);return c===n.Encoding.UTF8_BYTES?r:this.text_decoder_.decode(r)}__union_with_string(d,c){return typeof d=="string"?this.__string(c):this.__union(d,c)}__indirect(d){return d+this.readInt32(d)}__vector(d){return d+this.readInt32(d)+t.SIZEOF_INT}__vector_len(d){return this.readInt32(d+this.readInt32(d))}__has_identifier(d){if(d.length!=t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: file identifier must be length "+t.FILE_IDENTIFIER_LENGTH);for(let c=0;c<t.FILE_IDENTIFIER_LENGTH;c++)if(d.charCodeAt(c)!=this.readInt8(this.position()+t.SIZEOF_INT+c))return!1;return!0}createScalarList(d,c){let a=[];for(let r=0;r<c;++r){let i=d(r);i!==null&&a.push(i)}return a}createObjList(d,c){let a=[];for(let r=0;r<c;++r){let i=d(r);i!==null&&a.push(i.unpack())}return a}};e.ByteBuffer=u}),JS=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Builder=void 0;var t=$0(),n=Nl(),o=class S0{constructor(l){this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null,this.text_encoder=new TextEncoder;let d;l?d=l:d=1024,this.bb=t.ByteBuffer.allocate(d),this.space=d}clear(){this.bb.clear(),this.space=this.bb.capacity(),this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null}forceDefaults(l){this.force_defaults=l}dataBuffer(){return this.bb}asUint8Array(){return this.bb.bytes().subarray(this.bb.position(),this.bb.position()+this.offset())}prep(l,d){l>this.minalign&&(this.minalign=l);let c=~(this.bb.capacity()-this.space+d)+1&l-1;for(;this.space<c+l+d;){let a=this.bb.capacity();this.bb=S0.growByteBuffer(this.bb),this.space+=this.bb.capacity()-a}this.pad(c)}pad(l){for(let d=0;d<l;d++)this.bb.writeInt8(--this.space,0)}writeInt8(l){this.bb.writeInt8(this.space-=1,l)}writeInt16(l){this.bb.writeInt16(this.space-=2,l)}writeInt32(l){this.bb.writeInt32(this.space-=4,l)}writeInt64(l){this.bb.writeInt64(this.space-=8,l)}writeFloat32(l){this.bb.writeFloat32(this.space-=4,l)}writeFloat64(l){this.bb.writeFloat64(this.space-=8,l)}addInt8(l){this.prep(1,0),this.writeInt8(l)}addInt16(l){this.prep(2,0),this.writeInt16(l)}addInt32(l){this.prep(4,0),this.writeInt32(l)}addInt64(l){this.prep(8,0),this.writeInt64(l)}addFloat32(l){this.prep(4,0),this.writeFloat32(l)}addFloat64(l){this.prep(8,0),this.writeFloat64(l)}addFieldInt8(l,d,c){(this.force_defaults||d!=c)&&(this.addInt8(d),this.slot(l))}addFieldInt16(l,d,c){(this.force_defaults||d!=c)&&(this.addInt16(d),this.slot(l))}addFieldInt32(l,d,c){(this.force_defaults||d!=c)&&(this.addInt32(d),this.slot(l))}addFieldInt64(l,d,c){(this.force_defaults||d!==c)&&(this.addInt64(d),this.slot(l))}addFieldFloat32(l,d,c){(this.force_defaults||d!=c)&&(this.addFloat32(d),this.slot(l))}addFieldFloat64(l,d,c){(this.force_defaults||d!=c)&&(this.addFloat64(d),this.slot(l))}addFieldOffset(l,d,c){(this.force_defaults||d!=c)&&(this.addOffset(d),this.slot(l))}addFieldStruct(l,d,c){d!=c&&(this.nested(d),this.slot(l))}nested(l){if(l!=this.offset())throw new TypeError("FlatBuffers: struct must be serialized inline.")}notNested(){if(this.isNested)throw new TypeError("FlatBuffers: object serialization must not be nested.")}slot(l){this.vtable!==null&&(this.vtable[l]=this.offset())}offset(){return this.bb.capacity()-this.space}static growByteBuffer(l){let d=l.capacity();if(d&3221225472)throw new Error("FlatBuffers: cannot grow buffer beyond 2 gigabytes.");let c=d<<1,a=t.ByteBuffer.allocate(c);return a.setPosition(c-d),a.bytes().set(l.bytes(),c-d),a}addOffset(l){this.prep(n.SIZEOF_INT,0),this.writeInt32(this.offset()-l+n.SIZEOF_INT)}startObject(l){this.notNested(),this.vtable==null&&(this.vtable=[]),this.vtable_in_use=l;for(let d=0;d<l;d++)this.vtable[d]=0;this.isNested=!0,this.object_start=this.offset()}endObject(){if(this.vtable==null||!this.isNested)throw new Error("FlatBuffers: endObject called without startObject");this.addInt32(0);let l=this.offset(),d=this.vtable_in_use-1;for(;d>=0&&this.vtable[d]==0;d--);let c=d+1;for(;d>=0;d--)this.addInt16(this.vtable[d]!=0?l-this.vtable[d]:0);let a=2;this.addInt16(l-this.object_start);let r=(c+a)*n.SIZEOF_SHORT;this.addInt16(r);let i=0,s=this.space;e:for(d=0;d<this.vtables.length;d++){let p=this.bb.capacity()-this.vtables[d];if(r==this.bb.readInt16(p)){for(let h=n.SIZEOF_SHORT;h<r;h+=n.SIZEOF_SHORT)if(this.bb.readInt16(s+h)!=this.bb.readInt16(p+h))continue e;i=this.vtables[d];break}}return i?(this.space=this.bb.capacity()-l,this.bb.writeInt32(this.space,i-l)):(this.vtables.push(this.offset()),this.bb.writeInt32(this.bb.capacity()-l,this.offset()-l)),this.isNested=!1,l}finish(l,d,c){let a=c?n.SIZE_PREFIX_LENGTH:0;if(d){let r=d;if(this.prep(this.minalign,n.SIZEOF_INT+n.FILE_IDENTIFIER_LENGTH+a),r.length!=n.FILE_IDENTIFIER_LENGTH)throw new TypeError("FlatBuffers: file identifier must be length "+n.FILE_IDENTIFIER_LENGTH);for(let i=n.FILE_IDENTIFIER_LENGTH-1;i>=0;i--)this.writeInt8(r.charCodeAt(i))}this.prep(this.minalign,n.SIZEOF_INT+a),this.addOffset(l),a&&this.addInt32(this.bb.capacity()-this.space),this.bb.setPosition(this.space)}finishSizePrefixed(l,d){this.finish(l,d,!0)}requiredField(l,d){let c=this.bb.capacity()-l,a=c-this.bb.readInt32(c);if(!(d<this.bb.readInt16(a)&&this.bb.readInt16(a+d)!=0))throw new TypeError("FlatBuffers: field "+d+" must be set")}startVector(l,d,c){this.notNested(),this.vector_num_elems=d,this.prep(n.SIZEOF_INT,l*d),this.prep(c,l*d)}endVector(){return this.writeInt32(this.vector_num_elems),this.offset()}createSharedString(l){if(!l)return 0;if(this.string_maps||(this.string_maps=new Map),this.string_maps.has(l))return this.string_maps.get(l);let d=this.createString(l);return this.string_maps.set(l,d),d}createString(l){if(l==null)return 0;let d;return l instanceof Uint8Array?d=l:d=this.text_encoder.encode(l),this.addInt8(0),this.startVector(1,d.length,1),this.bb.setPosition(this.space-=d.length),this.bb.bytes().set(d,this.space),this.endVector()}createByteVector(l){return l==null?0:(this.startVector(1,l.length,1),this.bb.setPosition(this.space-=l.length),this.bb.bytes().set(l,this.space),this.endVector())}createObjectOffset(l){return l===null?0:typeof l=="string"?this.createString(l):l.pack(this)}createObjectOffsetList(l){let d=[];for(let c=0;c<l.length;++c){let a=l[c];if(a!==null)d.push(this.createObjectOffset(a));else throw new TypeError("FlatBuffers: Argument for createObjectOffsetList cannot contain null.")}return d}createStructOffsetList(l,d){return d(this,l.length),this.createObjectOffsetList(l.slice().reverse()),this.endVector()}};e.Builder=o}),ke=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=e.ByteBuffer=e.Builder=e.isLittleEndian=e.int32=e.float64=e.float32=e.SIZE_PREFIX_LENGTH=e.SIZEOF_SHORT=e.SIZEOF_INT=e.FILE_IDENTIFIER_LENGTH=void 0;var t=Nl();Object.defineProperty(e,"FILE_IDENTIFIER_LENGTH",{enumerable:!0,get:function(){return t.FILE_IDENTIFIER_LENGTH}}),Object.defineProperty(e,"SIZEOF_INT",{enumerable:!0,get:function(){return t.SIZEOF_INT}}),Object.defineProperty(e,"SIZEOF_SHORT",{enumerable:!0,get:function(){return t.SIZEOF_SHORT}}),Object.defineProperty(e,"SIZE_PREFIX_LENGTH",{enumerable:!0,get:function(){return t.SIZE_PREFIX_LENGTH}});var n=v0();Object.defineProperty(e,"float32",{enumerable:!0,get:function(){return n.float32}}),Object.defineProperty(e,"float64",{enumerable:!0,get:function(){return n.float64}}),Object.defineProperty(e,"int32",{enumerable:!0,get:function(){return n.int32}}),Object.defineProperty(e,"isLittleEndian",{enumerable:!0,get:function(){return n.isLittleEndian}});var o=JS();Object.defineProperty(e,"Builder",{enumerable:!0,get:function(){return o.Builder}});var u=$0();Object.defineProperty(e,"ByteBuffer",{enumerable:!0,get:function(){return u.ByteBuffer}});var l=x0();Object.defineProperty(e,"Encoding",{enumerable:!0,get:function(){return l.Encoding}})}),I0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ArgTypeAndIndex=void 0;var u=o(ke()),l=w0(),d=class Ur{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsArgTypeAndIndex(a,r){return(r||new Ur).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsArgTypeAndIndex(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Ur).__init(a.readInt32(a.position())+a.position(),a)}argType(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readInt8(this.bb_pos+a):l.ArgType.INPUT}index(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readUint32(this.bb_pos+a):0}static startArgTypeAndIndex(a){a.startObject(2)}static addArgType(a,r){a.addFieldInt8(0,r,l.ArgType.INPUT)}static addIndex(a,r){a.addFieldInt32(1,r,0)}static endArgTypeAndIndex(a){return a.endObject()}static createArgTypeAndIndex(a,r,i){return Ur.startArgTypeAndIndex(a),Ur.addArgType(a,r),Ur.addIndex(a,i),Ur.endArgTypeAndIndex(a)}};e.ArgTypeAndIndex=d}),O0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.AttributeType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.INT=2]="INT",n[n.STRING=3]="STRING",n[n.TENSOR=4]="TENSOR",n[n.GRAPH=5]="GRAPH",n[n.FLOATS=6]="FLOATS",n[n.INTS=7]="INTS",n[n.STRINGS=8]="STRINGS",n[n.TENSORS=9]="TENSORS",n[n.GRAPHS=10]="GRAPHS",n[n.SPARSE_TENSOR=11]="SPARSE_TENSOR",n[n.SPARSE_TENSORS=12]="SPARSE_TENSORS"})(t||(e.AttributeType=t={}))}),E0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.NodeType=void 0;var t;(function(n){n[n.Primitive=0]="Primitive",n[n.Fused=1]="Fused"})(t||(e.NodeType=t={}))}),A0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,p)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Node=void 0;var u=o(ke()),l=W0(),d=E0(),c=class Ye{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsNode(r,i){return(i||new Ye).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsNode(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Ye).__init(r.readInt32(r.position())+r.position(),r)}name(r){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,r):null}docString(r){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__string(this.bb_pos+i,r):null}domain(r){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.__string(this.bb_pos+i,r):null}sinceVersion(){let r=this.bb.__offset(this.bb_pos,10);return r?this.bb.readInt32(this.bb_pos+r):0}index(){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint32(this.bb_pos+r):0}opType(r){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb_pos+i,r):null}type(){let r=this.bb.__offset(this.bb_pos,16);return r?this.bb.readInt32(this.bb_pos+r):d.NodeType.Primitive}executionProviderType(r){let i=this.bb.__offset(this.bb_pos,18);return i?this.bb.__string(this.bb_pos+i,r):null}inputs(r,i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}inputsLength(){let r=this.bb.__offset(this.bb_pos,20);return r?this.bb.__vector_len(this.bb_pos+r):0}outputs(r,i){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}outputsLength(){let r=this.bb.__offset(this.bb_pos,22);return r?this.bb.__vector_len(this.bb_pos+r):0}attributes(r,i){let s=this.bb.__offset(this.bb_pos,24);return s?(i||new l.Attribute).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+r*4),this.bb):null}attributesLength(){let r=this.bb.__offset(this.bb_pos,24);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCounts(r){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.readInt32(this.bb.__vector(this.bb_pos+i)+r*4):0}inputArgCountsLength(){let r=this.bb.__offset(this.bb_pos,26);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCountsArray(){let r=this.bb.__offset(this.bb_pos,26);return r?new Int32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+r),this.bb.__vector_len(this.bb_pos+r)):null}implicitInputs(r,i){let s=this.bb.__offset(this.bb_pos,28);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}implicitInputsLength(){let r=this.bb.__offset(this.bb_pos,28);return r?this.bb.__vector_len(this.bb_pos+r):0}static startNode(r){r.startObject(13)}static addName(r,i){r.addFieldOffset(0,i,0)}static addDocString(r,i){r.addFieldOffset(1,i,0)}static addDomain(r,i){r.addFieldOffset(2,i,0)}static addSinceVersion(r,i){r.addFieldInt32(3,i,0)}static addIndex(r,i){r.addFieldInt32(4,i,0)}static addOpType(r,i){r.addFieldOffset(5,i,0)}static addType(r,i){r.addFieldInt32(6,i,d.NodeType.Primitive)}static addExecutionProviderType(r,i){r.addFieldOffset(7,i,0)}static addInputs(r,i){r.addFieldOffset(8,i,0)}static createInputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startInputsVector(r,i){r.startVector(4,i,4)}static addOutputs(r,i){r.addFieldOffset(9,i,0)}static createOutputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startOutputsVector(r,i){r.startVector(4,i,4)}static addAttributes(r,i){r.addFieldOffset(10,i,0)}static createAttributesVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startAttributesVector(r,i){r.startVector(4,i,4)}static addInputArgCounts(r,i){r.addFieldOffset(11,i,0)}static createInputArgCountsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addInt32(i[s]);return r.endVector()}static startInputArgCountsVector(r,i){r.startVector(4,i,4)}static addImplicitInputs(r,i){r.addFieldOffset(12,i,0)}static createImplicitInputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startImplicitInputsVector(r,i){r.startVector(4,i,4)}static endNode(r){return r.endObject()}static createNode(r,i,s,p,h,m,b,x,w,y,T,S,E,P){return Ye.startNode(r),Ye.addName(r,i),Ye.addDocString(r,s),Ye.addDomain(r,p),Ye.addSinceVersion(r,h),Ye.addIndex(r,m),Ye.addOpType(r,b),Ye.addType(r,x),Ye.addExecutionProviderType(r,w),Ye.addInputs(r,y),Ye.addOutputs(r,T),Ye.addAttributes(r,S),Ye.addInputArgCounts(r,E),Ye.addImplicitInputs(r,P),Ye.endNode(r)}};e.Node=c}),P0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.EdgeEnd=void 0;var t=class{constructor(){this.bb=null,this.bb_pos=0}__init(n,o){return this.bb_pos=n,this.bb=o,this}nodeIndex(){return this.bb.readUint32(this.bb_pos)}srcArgIndex(){return this.bb.readInt32(this.bb_pos+4)}dstArgIndex(){return this.bb.readInt32(this.bb_pos+8)}static sizeOf(){return 12}static createEdgeEnd(n,o,u,l){return n.prep(4,12),n.writeInt32(l),n.writeInt32(u),n.writeInt32(o),n.offset()}};e.EdgeEnd=t}),k0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodeEdge=void 0;var u=o(ke()),l=P0(),d=class fr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsNodeEdge(a,r){return(r||new fr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsNodeEdge(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new fr).__init(a.readInt32(a.position())+a.position(),a)}nodeIndex(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readUint32(this.bb_pos+a):0}inputEdges(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+a*12,this.bb):null}inputEdgesLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}outputEdges(a,r){let i=this.bb.__offset(this.bb_pos,8);return i?(r||new l.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+a*12,this.bb):null}outputEdgesLength(){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__vector_len(this.bb_pos+a):0}static startNodeEdge(a){a.startObject(3)}static addNodeIndex(a,r){a.addFieldInt32(0,r,0)}static addInputEdges(a,r){a.addFieldOffset(1,r,0)}static startInputEdgesVector(a,r){a.startVector(12,r,4)}static addOutputEdges(a,r){a.addFieldOffset(2,r,0)}static startOutputEdgesVector(a,r){a.startVector(12,r,4)}static endNodeEdge(a){return a.endObject()}static createNodeEdge(a,r,i,s){return fr.startNodeEdge(a),fr.addNodeIndex(a,r),fr.addInputEdges(a,i),fr.addOutputEdges(a,s),fr.endNodeEdge(a)}};e.NodeEdge=d}),D0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(c,a);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[a]}}),Object.defineProperty(d,r,i)}:function(d,c,a,r){r===void 0&&(r=a),d[r]=c[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),o=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var a={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(a,c,r[i]);return n(a,c),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodesToOptimizeIndices=void 0;var u=o(ke()),l=class wt{constructor(){this.bb=null,this.bb_pos=0}__init(c,a){return this.bb_pos=c,this.bb=a,this}static getRootAsNodesToOptimizeIndices(c,a){return(a||new wt).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsNodesToOptimizeIndices(c,a){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(a||new wt).__init(c.readInt32(c.position())+c.position(),c)}nodeIndices(c){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readUint32(this.bb.__vector(this.bb_pos+a)+c*4):0}nodeIndicesLength(){let c=this.bb.__offset(this.bb_pos,4);return c?this.bb.__vector_len(this.bb_pos+c):0}nodeIndicesArray(){let c=this.bb.__offset(this.bb_pos,4);return c?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+c),this.bb.__vector_len(this.bb_pos+c)):null}numInputs(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.readUint32(this.bb_pos+c):0}numOutputs(){let c=this.bb.__offset(this.bb_pos,8);return c?this.bb.readUint32(this.bb_pos+c):0}hasVariadicInput(){let c=this.bb.__offset(this.bb_pos,10);return c?!!this.bb.readInt8(this.bb_pos+c):!1}hasVariadicOutput(){let c=this.bb.__offset(this.bb_pos,12);return c?!!this.bb.readInt8(this.bb_pos+c):!1}numVariadicInputs(){let c=this.bb.__offset(this.bb_pos,14);return c?this.bb.readUint32(this.bb_pos+c):0}numVariadicOutputs(){let c=this.bb.__offset(this.bb_pos,16);return c?this.bb.readUint32(this.bb_pos+c):0}static startNodesToOptimizeIndices(c){c.startObject(7)}static addNodeIndices(c,a){c.addFieldOffset(0,a,0)}static createNodeIndicesVector(c,a){c.startVector(4,a.length,4);for(let r=a.length-1;r>=0;r--)c.addInt32(a[r]);return c.endVector()}static startNodeIndicesVector(c,a){c.startVector(4,a,4)}static addNumInputs(c,a){c.addFieldInt32(1,a,0)}static addNumOutputs(c,a){c.addFieldInt32(2,a,0)}static addHasVariadicInput(c,a){c.addFieldInt8(3,+a,0)}static addHasVariadicOutput(c,a){c.addFieldInt8(4,+a,0)}static addNumVariadicInputs(c,a){c.addFieldInt32(5,a,0)}static addNumVariadicOutputs(c,a){c.addFieldInt32(6,a,0)}static endNodesToOptimizeIndices(c){return c.endObject()}static createNodesToOptimizeIndices(c,a,r,i,s,p,h,m){return wt.startNodesToOptimizeIndices(c),wt.addNodeIndices(c,a),wt.addNumInputs(c,r),wt.addNumOutputs(c,i),wt.addHasVariadicInput(c,s),wt.addHasVariadicOutput(c,p),wt.addNumVariadicInputs(c,h),wt.addNumVariadicOutputs(c,m),wt.endNodesToOptimizeIndices(c)}};e.NodesToOptimizeIndices=l}),C0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecord=void 0;var u=o(ke()),l=D0(),d=class Nu{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsRuntimeOptimizationRecord(a,r){return(r||new Nu).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsRuntimeOptimizationRecord(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Nu).__init(a.readInt32(a.position())+a.position(),a)}actionId(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}nodesToOptimizeIndices(a){let r=this.bb.__offset(this.bb_pos,6);return r?(a||new l.NodesToOptimizeIndices).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}producedOpIds(a,r){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+a*4,r):null}producedOpIdsLength(){let a=this.bb.__offset(this.bb_pos,10);return a?this.bb.__vector_len(this.bb_pos+a):0}static startRuntimeOptimizationRecord(a){a.startObject(4)}static addActionId(a,r){a.addFieldOffset(0,r,0)}static addNodesToOptimizeIndices(a,r){a.addFieldOffset(1,r,0)}static addProducedOpIds(a,r){a.addFieldOffset(3,r,0)}static createProducedOpIdsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startProducedOpIdsVector(a,r){a.startVector(4,r,4)}static endRuntimeOptimizationRecord(a){return a.endObject()}};e.RuntimeOptimizationRecord=d}),N0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecordContainerEntry=void 0;var u=o(ke()),l=C0(),d=class Vr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsRuntimeOptimizationRecordContainerEntry(a,r){return(r||new Vr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsRuntimeOptimizationRecordContainerEntry(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Vr).__init(a.readInt32(a.position())+a.position(),a)}optimizerName(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}runtimeOptimizationRecords(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.RuntimeOptimizationRecord).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}runtimeOptimizationRecordsLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}static startRuntimeOptimizationRecordContainerEntry(a){a.startObject(2)}static addOptimizerName(a,r){a.addFieldOffset(0,r,0)}static addRuntimeOptimizationRecords(a,r){a.addFieldOffset(1,r,0)}static createRuntimeOptimizationRecordsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startRuntimeOptimizationRecordsVector(a,r){a.startVector(4,r,4)}static endRuntimeOptimizationRecordContainerEntry(a){let r=a.endObject();return a.requiredField(r,4),r}static createRuntimeOptimizationRecordContainerEntry(a,r,i){return Vr.startRuntimeOptimizationRecordContainerEntry(a),Vr.addOptimizerName(a,r),Vr.addRuntimeOptimizationRecords(a,i),Vr.endRuntimeOptimizationRecordContainerEntry(a)}};e.RuntimeOptimizationRecordContainerEntry=d}),z0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizations=void 0;var u=o(ke()),l=N0(),d=class On{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsRuntimeOptimizations(a,r){return(r||new On).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsRuntimeOptimizations(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new On).__init(a.readInt32(a.position())+a.position(),a)}records(a,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.RuntimeOptimizationRecordContainerEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}recordsLength(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__vector_len(this.bb_pos+a):0}static startRuntimeOptimizations(a){a.startObject(1)}static addRecords(a,r){a.addFieldOffset(0,r,0)}static createRecordsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startRecordsVector(a,r){a.startVector(4,r,4)}static endRuntimeOptimizations(a){return a.endObject()}static createRuntimeOptimizations(a,r){return On.startRuntimeOptimizations(a),On.addRecords(a,r),On.endRuntimeOptimizations(a)}};e.RuntimeOptimizations=d}),Vo=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TensorDataType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.UINT8=2]="UINT8",n[n.INT8=3]="INT8",n[n.UINT16=4]="UINT16",n[n.INT16=5]="INT16",n[n.INT32=6]="INT32",n[n.INT64=7]="INT64",n[n.STRING=8]="STRING",n[n.BOOL=9]="BOOL",n[n.FLOAT16=10]="FLOAT16",n[n.DOUBLE=11]="DOUBLE",n[n.UINT32=12]="UINT32",n[n.UINT64=13]="UINT64",n[n.COMPLEX64=14]="COMPLEX64",n[n.COMPLEX128=15]="COMPLEX128",n[n.BFLOAT16=16]="BFLOAT16",n[n.FLOAT8E4M3FN=17]="FLOAT8E4M3FN",n[n.FLOAT8E4M3FNUZ=18]="FLOAT8E4M3FNUZ",n[n.FLOAT8E5M2=19]="FLOAT8E5M2",n[n.FLOAT8E5M2FNUZ=20]="FLOAT8E5M2FNUZ"})(t||(e.TensorDataType=t={}))}),qo=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Tensor=void 0;var u=o(ke()),l=Vo(),d=class vt{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsTensor(a,r){return(r||new vt).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsTensor(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new vt).__init(a.readInt32(a.position())+a.position(),a)}name(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}docString(a){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,a):null}dims(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+a*8):BigInt(0)}dimsLength(){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__vector_len(this.bb_pos+a):0}dataType(){let a=this.bb.__offset(this.bb_pos,10);return a?this.bb.readInt32(this.bb_pos+a):l.TensorDataType.UNDEFINED}rawData(a){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint8(this.bb.__vector(this.bb_pos+r)+a):0}rawDataLength(){let a=this.bb.__offset(this.bb_pos,12);return a?this.bb.__vector_len(this.bb_pos+a):0}rawDataArray(){let a=this.bb.__offset(this.bb_pos,12);return a?new Uint8Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+a),this.bb.__vector_len(this.bb_pos+a)):null}stringData(a,r){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+a*4,r):null}stringDataLength(){let a=this.bb.__offset(this.bb_pos,14);return a?this.bb.__vector_len(this.bb_pos+a):0}externalDataOffset(){let a=this.bb.__offset(this.bb_pos,16);return a?this.bb.readInt64(this.bb_pos+a):BigInt("-1")}static startTensor(a){a.startObject(7)}static addName(a,r){a.addFieldOffset(0,r,0)}static addDocString(a,r){a.addFieldOffset(1,r,0)}static addDims(a,r){a.addFieldOffset(2,r,0)}static createDimsVector(a,r){a.startVector(8,r.length,8);for(let i=r.length-1;i>=0;i--)a.addInt64(r[i]);return a.endVector()}static startDimsVector(a,r){a.startVector(8,r,8)}static addDataType(a,r){a.addFieldInt32(3,r,l.TensorDataType.UNDEFINED)}static addRawData(a,r){a.addFieldOffset(4,r,0)}static createRawDataVector(a,r){a.startVector(1,r.length,1);for(let i=r.length-1;i>=0;i--)a.addInt8(r[i]);return a.endVector()}static startRawDataVector(a,r){a.startVector(1,r,1)}static addStringData(a,r){a.addFieldOffset(5,r,0)}static createStringDataVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startStringDataVector(a,r){a.startVector(4,r,4)}static addExternalDataOffset(a,r){a.addFieldInt64(6,r,BigInt("-1"))}static endTensor(a){return a.endObject()}static createTensor(a,r,i,s,p,h,m,b){return vt.startTensor(a),vt.addName(a,r),vt.addDocString(a,i),vt.addDims(a,s),vt.addDataType(a,p),vt.addRawData(a,h),vt.addStringData(a,m),vt.addExternalDataOffset(a,b),vt.endTensor(a)}};e.Tensor=d}),R0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SparseTensor=void 0;var u=o(ke()),l=qo(),d=class zu{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsSparseTensor(a,r){return(r||new zu).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsSparseTensor(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new zu).__init(a.readInt32(a.position())+a.position(),a)}values(a){let r=this.bb.__offset(this.bb_pos,4);return r?(a||new l.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}indices(a){let r=this.bb.__offset(this.bb_pos,6);return r?(a||new l.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}dims(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+a*8):BigInt(0)}dimsLength(){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__vector_len(this.bb_pos+a):0}static startSparseTensor(a){a.startObject(3)}static addValues(a,r){a.addFieldOffset(0,r,0)}static addIndices(a,r){a.addFieldOffset(1,r,0)}static addDims(a,r){a.addFieldOffset(2,r,0)}static createDimsVector(a,r){a.startVector(8,r.length,8);for(let i=r.length-1;i>=0;i--)a.addInt64(r[i]);return a.endVector()}static startDimsVector(a,r){a.startVector(8,r,8)}static endSparseTensor(a){return a.endObject()}};e.SparseTensor=d}),M0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,p)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.MapType=void 0;var u=o(ke()),l=Vo(),d=Go(),c=class Ru{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsMapType(r,i){return(i||new Ru).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsMapType(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Ru).__init(r.readInt32(r.position())+r.position(),r)}keyType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):l.TensorDataType.UNDEFINED}valueType(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new d.TypeInfo).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startMapType(r){r.startObject(2)}static addKeyType(r,i){r.addFieldInt32(0,i,l.TensorDataType.UNDEFINED)}static addValueType(r,i){r.addFieldOffset(1,i,0)}static endMapType(r){return r.endObject()}};e.MapType=c}),F0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SequenceType=void 0;var u=o(ke()),l=Go(),d=class En{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsSequenceType(a,r){return(r||new En).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsSequenceType(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new En).__init(a.readInt32(a.position())+a.position(),a)}elemType(a){let r=this.bb.__offset(this.bb_pos,4);return r?(a||new l.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startSequenceType(a){a.startObject(1)}static addElemType(a,r){a.addFieldOffset(0,r,0)}static endSequenceType(a){return a.endObject()}static createSequenceType(a,r){return En.startSequenceType(a),En.addElemType(a,r),En.endSequenceType(a)}};e.SequenceType=d}),B0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValueType=void 0;var t;(function(n){n[n.UNKNOWN=0]="UNKNOWN",n[n.VALUE=1]="VALUE",n[n.PARAM=2]="PARAM"})(t||(e.DimensionValueType=t={}))}),L0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValue=void 0;var u=o(ke()),l=B0(),d=class mr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsDimensionValue(a,r){return(r||new mr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsDimensionValue(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new mr).__init(a.readInt32(a.position())+a.position(),a)}dimType(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readInt8(this.bb_pos+a):l.DimensionValueType.UNKNOWN}dimValue(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readInt64(this.bb_pos+a):BigInt("0")}dimParam(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__string(this.bb_pos+r,a):null}static startDimensionValue(a){a.startObject(3)}static addDimType(a,r){a.addFieldInt8(0,r,l.DimensionValueType.UNKNOWN)}static addDimValue(a,r){a.addFieldInt64(1,r,BigInt("0"))}static addDimParam(a,r){a.addFieldOffset(2,r,0)}static endDimensionValue(a){return a.endObject()}static createDimensionValue(a,r,i,s){return mr.startDimensionValue(a),mr.addDimType(a,r),mr.addDimValue(a,i),mr.addDimParam(a,s),mr.endDimensionValue(a)}};e.DimensionValue=d}),j0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Dimension=void 0;var u=o(ke()),l=L0(),d=class qr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsDimension(a,r){return(r||new qr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsDimension(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new qr).__init(a.readInt32(a.position())+a.position(),a)}value(a){let r=this.bb.__offset(this.bb_pos,4);return r?(a||new l.DimensionValue).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}denotation(a){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,a):null}static startDimension(a){a.startObject(2)}static addValue(a,r){a.addFieldOffset(0,r,0)}static addDenotation(a,r){a.addFieldOffset(1,r,0)}static endDimension(a){return a.endObject()}static createDimension(a,r,i){return qr.startDimension(a),qr.addValue(a,r),qr.addDenotation(a,i),qr.endDimension(a)}};e.Dimension=d}),U0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Shape=void 0;var u=o(ke()),l=j0(),d=class An{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsShape(a,r){return(r||new An).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsShape(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new An).__init(a.readInt32(a.position())+a.position(),a)}dim(a,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.Dimension).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}dimLength(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__vector_len(this.bb_pos+a):0}static startShape(a){a.startObject(1)}static addDim(a,r){a.addFieldOffset(0,r,0)}static createDimVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startDimVector(a,r){a.startVector(4,r,4)}static endShape(a){return a.endObject()}static createShape(a,r){return An.startShape(a),An.addDim(a,r),An.endShape(a)}};e.Shape=d}),V0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,p)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TensorTypeAndShape=void 0;var u=o(ke()),l=U0(),d=Vo(),c=class Mu{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsTensorTypeAndShape(r,i){return(i||new Mu).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsTensorTypeAndShape(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Mu).__init(r.readInt32(r.position())+r.position(),r)}elemType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):d.TensorDataType.UNDEFINED}shape(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.Shape).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startTensorTypeAndShape(r){r.startObject(2)}static addElemType(r,i){r.addFieldInt32(0,i,d.TensorDataType.UNDEFINED)}static addShape(r,i){r.addFieldOffset(1,i,0)}static endTensorTypeAndShape(r){return r.endObject()}};e.TensorTypeAndShape=c}),q0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfoValue=void 0,e.unionToTypeInfoValue=l,e.unionListToTypeInfoValue=d;var t=M0(),n=F0(),o=V0(),u;(function(c){c[c.NONE=0]="NONE",c[c.tensor_type=1]="tensor_type",c[c.sequence_type=2]="sequence_type",c[c.map_type=3]="map_type"})(u||(e.TypeInfoValue=u={}));function l(c,a){switch(u[c]){case"NONE":return null;case"tensor_type":return a(new o.TensorTypeAndShape);case"sequence_type":return a(new n.SequenceType);case"map_type":return a(new t.MapType);default:return null}}function d(c,a,r){switch(u[c]){case"NONE":return null;case"tensor_type":return a(r,new o.TensorTypeAndShape);case"sequence_type":return a(r,new n.SequenceType);case"map_type":return a(r,new t.MapType);default:return null}}}),Go=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfo=void 0;var u=o(ke()),l=q0(),d=class gr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsTypeInfo(a,r){return(r||new gr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsTypeInfo(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new gr).__init(a.readInt32(a.position())+a.position(),a)}denotation(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}valueType(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readUint8(this.bb_pos+a):l.TypeInfoValue.NONE}value(a){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__union(a,this.bb_pos+r):null}static startTypeInfo(a){a.startObject(3)}static addDenotation(a,r){a.addFieldOffset(0,r,0)}static addValueType(a,r){a.addFieldInt8(1,r,l.TypeInfoValue.NONE)}static addValue(a,r){a.addFieldOffset(2,r,0)}static endTypeInfo(a){return a.endObject()}static createTypeInfo(a,r,i,s){return gr.startTypeInfo(a),gr.addDenotation(a,r),gr.addValueType(a,i),gr.addValue(a,s),gr.endTypeInfo(a)}};e.TypeInfo=d}),G0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ValueInfo=void 0;var u=o(ke()),l=Go(),d=class Fu{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsValueInfo(a,r){return(r||new Fu).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsValueInfo(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Fu).__init(a.readInt32(a.position())+a.position(),a)}name(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}docString(a){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,a):null}type(a){let r=this.bb.__offset(this.bb_pos,8);return r?(a||new l.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startValueInfo(a){a.startObject(3)}static addName(a,r){a.addFieldOffset(0,r,0)}static addDocString(a,r){a.addFieldOffset(1,r,0)}static addType(a,r){a.addFieldOffset(2,r,0)}static endValueInfo(a){return a.endObject()}};e.ValueInfo=d}),zl=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,h,m,b){b===void 0&&(b=m);var x=Object.getOwnPropertyDescriptor(h,m);(!x||("get"in x?!h.__esModule:x.writable||x.configurable))&&(x={enumerable:!0,get:function(){return h[m]}}),Object.defineProperty(p,b,x)}:function(p,h,m,b){b===void 0&&(b=m),p[b]=h[m]}),n=e&&e.__setModuleDefault||(Object.create?function(p,h){Object.defineProperty(p,"default",{enumerable:!0,value:h})}:function(p,h){p.default=h}),o=e&&e.__importStar||(function(){var p=function(h){return p=Object.getOwnPropertyNames||function(m){var b=[];for(var x in m)Object.prototype.hasOwnProperty.call(m,x)&&(b[b.length]=x);return b},p(h)};return function(h){if(h&&h.__esModule)return h;var m={};if(h!=null)for(var b=p(h),x=0;x<b.length;x++)b[x]!=="default"&&t(m,h,b[x]);return n(m,h),m}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Graph=void 0;var u=o(ke()),l=A0(),d=k0(),c=z0(),a=R0(),r=qo(),i=G0(),s=class Bu{constructor(){this.bb=null,this.bb_pos=0}__init(h,m){return this.bb_pos=h,this.bb=m,this}static getRootAsGraph(h,m){return(m||new Bu).__init(h.readInt32(h.position())+h.position(),h)}static getSizePrefixedRootAsGraph(h,m){return h.setPosition(h.position()+u.SIZE_PREFIX_LENGTH),(m||new Bu).__init(h.readInt32(h.position())+h.position(),h)}initializers(h,m){let b=this.bb.__offset(this.bb_pos,4);return b?(m||new r.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}initializersLength(){let h=this.bb.__offset(this.bb_pos,4);return h?this.bb.__vector_len(this.bb_pos+h):0}nodeArgs(h,m){let b=this.bb.__offset(this.bb_pos,6);return b?(m||new i.ValueInfo).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodeArgsLength(){let h=this.bb.__offset(this.bb_pos,6);return h?this.bb.__vector_len(this.bb_pos+h):0}nodes(h,m){let b=this.bb.__offset(this.bb_pos,8);return b?(m||new l.Node).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodesLength(){let h=this.bb.__offset(this.bb_pos,8);return h?this.bb.__vector_len(this.bb_pos+h):0}maxNodeIndex(){let h=this.bb.__offset(this.bb_pos,10);return h?this.bb.readUint32(this.bb_pos+h):0}nodeEdges(h,m){let b=this.bb.__offset(this.bb_pos,12);return b?(m||new d.NodeEdge).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodeEdgesLength(){let h=this.bb.__offset(this.bb_pos,12);return h?this.bb.__vector_len(this.bb_pos+h):0}inputs(h,m){let b=this.bb.__offset(this.bb_pos,14);return b?this.bb.__string(this.bb.__vector(this.bb_pos+b)+h*4,m):null}inputsLength(){let h=this.bb.__offset(this.bb_pos,14);return h?this.bb.__vector_len(this.bb_pos+h):0}outputs(h,m){let b=this.bb.__offset(this.bb_pos,16);return b?this.bb.__string(this.bb.__vector(this.bb_pos+b)+h*4,m):null}outputsLength(){let h=this.bb.__offset(this.bb_pos,16);return h?this.bb.__vector_len(this.bb_pos+h):0}sparseInitializers(h,m){let b=this.bb.__offset(this.bb_pos,18);return b?(m||new a.SparseTensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}sparseInitializersLength(){let h=this.bb.__offset(this.bb_pos,18);return h?this.bb.__vector_len(this.bb_pos+h):0}runtimeOptimizations(h){let m=this.bb.__offset(this.bb_pos,20);return m?(h||new c.RuntimeOptimizations).__init(this.bb.__indirect(this.bb_pos+m),this.bb):null}static startGraph(h){h.startObject(9)}static addInitializers(h,m){h.addFieldOffset(0,m,0)}static createInitializersVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startInitializersVector(h,m){h.startVector(4,m,4)}static addNodeArgs(h,m){h.addFieldOffset(1,m,0)}static createNodeArgsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodeArgsVector(h,m){h.startVector(4,m,4)}static addNodes(h,m){h.addFieldOffset(2,m,0)}static createNodesVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodesVector(h,m){h.startVector(4,m,4)}static addMaxNodeIndex(h,m){h.addFieldInt32(3,m,0)}static addNodeEdges(h,m){h.addFieldOffset(4,m,0)}static createNodeEdgesVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodeEdgesVector(h,m){h.startVector(4,m,4)}static addInputs(h,m){h.addFieldOffset(5,m,0)}static createInputsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startInputsVector(h,m){h.startVector(4,m,4)}static addOutputs(h,m){h.addFieldOffset(6,m,0)}static createOutputsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startOutputsVector(h,m){h.startVector(4,m,4)}static addSparseInitializers(h,m){h.addFieldOffset(7,m,0)}static createSparseInitializersVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startSparseInitializersVector(h,m){h.startVector(4,m,4)}static addRuntimeOptimizations(h,m){h.addFieldOffset(8,m,0)}static endGraph(h){return h.endObject()}};e.Graph=s}),W0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,i,s,p){p===void 0&&(p=s);var h=Object.getOwnPropertyDescriptor(i,s);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[s]}}),Object.defineProperty(r,p,h)}:function(r,i,s,p){p===void 0&&(p=s),r[p]=i[s]}),n=e&&e.__setModuleDefault||(Object.create?function(r,i){Object.defineProperty(r,"default",{enumerable:!0,value:i})}:function(r,i){r.default=i}),o=e&&e.__importStar||(function(){var r=function(i){return r=Object.getOwnPropertyNames||function(s){var p=[];for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(p[p.length]=h);return p},r(i)};return function(i){if(i&&i.__esModule)return i;var s={};if(i!=null)for(var p=r(i),h=0;h<p.length;h++)p[h]!=="default"&&t(s,i,p[h]);return n(s,i),s}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Attribute=void 0;var u=o(ke()),l=O0(),d=zl(),c=qo(),a=class Lu{constructor(){this.bb=null,this.bb_pos=0}__init(i,s){return this.bb_pos=i,this.bb=s,this}static getRootAsAttribute(i,s){return(s||new Lu).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsAttribute(i,s){return i.setPosition(i.position()+u.SIZE_PREFIX_LENGTH),(s||new Lu).__init(i.readInt32(i.position())+i.position(),i)}name(i){let s=this.bb.__offset(this.bb_pos,4);return s?this.bb.__string(this.bb_pos+s,i):null}docString(i){let s=this.bb.__offset(this.bb_pos,6);return s?this.bb.__string(this.bb_pos+s,i):null}type(){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.readInt32(this.bb_pos+i):l.AttributeType.UNDEFINED}f(){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.readFloat32(this.bb_pos+i):0}i(){let i=this.bb.__offset(this.bb_pos,12);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}s(i){let s=this.bb.__offset(this.bb_pos,14);return s?this.bb.__string(this.bb_pos+s,i):null}t(i){let s=this.bb.__offset(this.bb_pos,16);return s?(i||new c.Tensor).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}g(i){let s=this.bb.__offset(this.bb_pos,18);return s?(i||new d.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}floats(i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.readFloat32(this.bb.__vector(this.bb_pos+s)+i*4):0}floatsLength(){let i=this.bb.__offset(this.bb_pos,20);return i?this.bb.__vector_len(this.bb_pos+i):0}floatsArray(){let i=this.bb.__offset(this.bb_pos,20);return i?new Float32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+i),this.bb.__vector_len(this.bb_pos+i)):null}ints(i){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.readInt64(this.bb.__vector(this.bb_pos+s)+i*8):BigInt(0)}intsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}strings(i,s){let p=this.bb.__offset(this.bb_pos,24);return p?this.bb.__string(this.bb.__vector(this.bb_pos+p)+i*4,s):null}stringsLength(){let i=this.bb.__offset(this.bb_pos,24);return i?this.bb.__vector_len(this.bb_pos+i):0}tensors(i,s){let p=this.bb.__offset(this.bb_pos,26);return p?(s||new c.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}tensorsLength(){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.__vector_len(this.bb_pos+i):0}graphs(i,s){let p=this.bb.__offset(this.bb_pos,28);return p?(s||new d.Graph).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}graphsLength(){let i=this.bb.__offset(this.bb_pos,28);return i?this.bb.__vector_len(this.bb_pos+i):0}static startAttribute(i){i.startObject(13)}static addName(i,s){i.addFieldOffset(0,s,0)}static addDocString(i,s){i.addFieldOffset(1,s,0)}static addType(i,s){i.addFieldInt32(2,s,l.AttributeType.UNDEFINED)}static addF(i,s){i.addFieldFloat32(3,s,0)}static addI(i,s){i.addFieldInt64(4,s,BigInt("0"))}static addS(i,s){i.addFieldOffset(5,s,0)}static addT(i,s){i.addFieldOffset(6,s,0)}static addG(i,s){i.addFieldOffset(7,s,0)}static addFloats(i,s){i.addFieldOffset(8,s,0)}static createFloatsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addFloat32(s[p]);return i.endVector()}static startFloatsVector(i,s){i.startVector(4,s,4)}static addInts(i,s){i.addFieldOffset(9,s,0)}static createIntsVector(i,s){i.startVector(8,s.length,8);for(let p=s.length-1;p>=0;p--)i.addInt64(s[p]);return i.endVector()}static startIntsVector(i,s){i.startVector(8,s,8)}static addStrings(i,s){i.addFieldOffset(10,s,0)}static createStringsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startStringsVector(i,s){i.startVector(4,s,4)}static addTensors(i,s){i.addFieldOffset(11,s,0)}static createTensorsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startTensorsVector(i,s){i.startVector(4,s,4)}static addGraphs(i,s){i.addFieldOffset(12,s,0)}static createGraphsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startGraphsVector(i,s){i.startVector(4,s,4)}static endAttribute(i){return i.endObject()}};e.Attribute=a}),H0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(c,a);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[a]}}),Object.defineProperty(d,r,i)}:function(d,c,a,r){r===void 0&&(r=a),d[r]=c[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),o=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var a={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(a,c,r[i]);return n(a,c),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedKernelCreateInfos=void 0;var u=o(ke()),l=class Gr{constructor(){this.bb=null,this.bb_pos=0}__init(c,a){return this.bb_pos=c,this.bb=a,this}static getRootAsDeprecatedKernelCreateInfos(c,a){return(a||new Gr).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsDeprecatedKernelCreateInfos(c,a){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(a||new Gr).__init(c.readInt32(c.position())+c.position(),c)}nodeIndices(c){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.readUint32(this.bb.__vector(this.bb_pos+a)+c*4):0}nodeIndicesLength(){let c=this.bb.__offset(this.bb_pos,4);return c?this.bb.__vector_len(this.bb_pos+c):0}nodeIndicesArray(){let c=this.bb.__offset(this.bb_pos,4);return c?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+c),this.bb.__vector_len(this.bb_pos+c)):null}kernelDefHashes(c){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.readUint64(this.bb.__vector(this.bb_pos+a)+c*8):BigInt(0)}kernelDefHashesLength(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.__vector_len(this.bb_pos+c):0}static startDeprecatedKernelCreateInfos(c){c.startObject(2)}static addNodeIndices(c,a){c.addFieldOffset(0,a,0)}static createNodeIndicesVector(c,a){c.startVector(4,a.length,4);for(let r=a.length-1;r>=0;r--)c.addInt32(a[r]);return c.endVector()}static startNodeIndicesVector(c,a){c.startVector(4,a,4)}static addKernelDefHashes(c,a){c.addFieldOffset(1,a,0)}static createKernelDefHashesVector(c,a){c.startVector(8,a.length,8);for(let r=a.length-1;r>=0;r--)c.addInt64(a[r]);return c.endVector()}static startKernelDefHashesVector(c,a){c.startVector(8,a,8)}static endDeprecatedKernelCreateInfos(c){return c.endObject()}static createDeprecatedKernelCreateInfos(c,a,r){return Gr.startDeprecatedKernelCreateInfos(c),Gr.addNodeIndices(c,a),Gr.addKernelDefHashes(c,r),Gr.endDeprecatedKernelCreateInfos(c)}};e.DeprecatedKernelCreateInfos=l}),QS=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(c,a);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[a]}}),Object.defineProperty(d,r,i)}:function(d,c,a,r){r===void 0&&(r=a),d[r]=c[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),o=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var a={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(a,c,r[i]);return n(a,c),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedNodeIndexAndKernelDefHash=void 0;var u=o(ke()),l=class Wr{constructor(){this.bb=null,this.bb_pos=0}__init(c,a){return this.bb_pos=c,this.bb=a,this}static getRootAsDeprecatedNodeIndexAndKernelDefHash(c,a){return(a||new Wr).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsDeprecatedNodeIndexAndKernelDefHash(c,a){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(a||new Wr).__init(c.readInt32(c.position())+c.position(),c)}nodeIndex(){let c=this.bb.__offset(this.bb_pos,4);return c?this.bb.readUint32(this.bb_pos+c):0}kernelDefHash(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.readUint64(this.bb_pos+c):BigInt("0")}static startDeprecatedNodeIndexAndKernelDefHash(c){c.startObject(2)}static addNodeIndex(c,a){c.addFieldInt32(0,a,0)}static addKernelDefHash(c,a){c.addFieldInt64(1,a,BigInt("0"))}static endDeprecatedNodeIndexAndKernelDefHash(c){return c.endObject()}static createDeprecatedNodeIndexAndKernelDefHash(c,a,r){return Wr.startDeprecatedNodeIndexAndKernelDefHash(c),Wr.addNodeIndex(c,a),Wr.addKernelDefHash(c,r),Wr.endDeprecatedNodeIndexAndKernelDefHash(c)}};e.DeprecatedNodeIndexAndKernelDefHash=l}),K0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSubGraphSessionState=void 0;var u=o(ke()),l=X0(),d=class ju{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsDeprecatedSubGraphSessionState(a,r){return(r||new ju).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsDeprecatedSubGraphSessionState(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new ju).__init(a.readInt32(a.position())+a.position(),a)}graphId(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}sessionState(a){let r=this.bb.__offset(this.bb_pos,6);return r?(a||new l.DeprecatedSessionState).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startDeprecatedSubGraphSessionState(a){a.startObject(2)}static addGraphId(a,r){a.addFieldOffset(0,r,0)}static addSessionState(a,r){a.addFieldOffset(1,r,0)}static endDeprecatedSubGraphSessionState(a){let r=a.endObject();return a.requiredField(r,4),r}};e.DeprecatedSubGraphSessionState=d}),X0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,p)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSessionState=void 0;var u=o(ke()),l=H0(),d=K0(),c=class Hr{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsDeprecatedSessionState(r,i){return(i||new Hr).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsDeprecatedSessionState(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Hr).__init(r.readInt32(r.position())+r.position(),r)}kernels(r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.DeprecatedKernelCreateInfos).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}subGraphSessionStates(r,i){let s=this.bb.__offset(this.bb_pos,6);return s?(i||new d.DeprecatedSubGraphSessionState).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+r*4),this.bb):null}subGraphSessionStatesLength(){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__vector_len(this.bb_pos+r):0}static startDeprecatedSessionState(r){r.startObject(2)}static addKernels(r,i){r.addFieldOffset(0,i,0)}static addSubGraphSessionStates(r,i){r.addFieldOffset(1,i,0)}static createSubGraphSessionStatesVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startSubGraphSessionStatesVector(r,i){r.startVector(4,i,4)}static endDeprecatedSessionState(r){return r.endObject()}static createDeprecatedSessionState(r,i,s){return Hr.startDeprecatedSessionState(r),Hr.addKernels(r,i),Hr.addSubGraphSessionStates(r,s),Hr.endDeprecatedSessionState(r)}};e.DeprecatedSessionState=c}),Z0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrArgsEntry=void 0;var u=o(ke()),l=I0(),d=class Kr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsKernelTypeStrArgsEntry(a,r){return(r||new Kr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsKernelTypeStrArgsEntry(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Kr).__init(a.readInt32(a.position())+a.position(),a)}kernelTypeStr(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}args(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.ArgTypeAndIndex).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}argsLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}static startKernelTypeStrArgsEntry(a){a.startObject(2)}static addKernelTypeStr(a,r){a.addFieldOffset(0,r,0)}static addArgs(a,r){a.addFieldOffset(1,r,0)}static createArgsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startArgsVector(a,r){a.startVector(4,r,4)}static endKernelTypeStrArgsEntry(a){let r=a.endObject();return a.requiredField(r,4),r}static createKernelTypeStrArgsEntry(a,r,i){return Kr.startKernelTypeStrArgsEntry(a),Kr.addKernelTypeStr(a,r),Kr.addArgs(a,i),Kr.endKernelTypeStrArgsEntry(a)}};e.KernelTypeStrArgsEntry=d}),Y0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OpIdKernelTypeStrArgsEntry=void 0;var u=o(ke()),l=Z0(),d=class Xr{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsOpIdKernelTypeStrArgsEntry(a,r){return(r||new Xr).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsOpIdKernelTypeStrArgsEntry(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Xr).__init(a.readInt32(a.position())+a.position(),a)}opId(a){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,a):null}kernelTypeStrArgs(a,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.KernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}kernelTypeStrArgsLength(){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__vector_len(this.bb_pos+a):0}static startOpIdKernelTypeStrArgsEntry(a){a.startObject(2)}static addOpId(a,r){a.addFieldOffset(0,r,0)}static addKernelTypeStrArgs(a,r){a.addFieldOffset(1,r,0)}static createKernelTypeStrArgsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startKernelTypeStrArgsVector(a,r){a.startVector(4,r,4)}static endOpIdKernelTypeStrArgsEntry(a){let r=a.endObject();return a.requiredField(r,4),r}static createOpIdKernelTypeStrArgsEntry(a,r,i){return Xr.startOpIdKernelTypeStrArgsEntry(a),Xr.addOpId(a,r),Xr.addKernelTypeStrArgs(a,i),Xr.endOpIdKernelTypeStrArgsEntry(a)}};e.OpIdKernelTypeStrArgsEntry=d}),J0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,a,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(a,r);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[r]}}),Object.defineProperty(c,i,s)}:function(c,a,r,i){i===void 0&&(i=r),c[i]=a[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,a){Object.defineProperty(c,"default",{enumerable:!0,value:a})}:function(c,a){c.default=a}),o=e&&e.__importStar||(function(){var c=function(a){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(a)};return function(a){if(a&&a.__esModule)return a;var r={};if(a!=null)for(var i=c(a),s=0;s<i.length;s++)i[s]!=="default"&&t(r,a,i[s]);return n(r,a),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrResolver=void 0;var u=o(ke()),l=Y0(),d=class Pn{constructor(){this.bb=null,this.bb_pos=0}__init(a,r){return this.bb_pos=a,this.bb=r,this}static getRootAsKernelTypeStrResolver(a,r){return(r||new Pn).__init(a.readInt32(a.position())+a.position(),a)}static getSizePrefixedRootAsKernelTypeStrResolver(a,r){return a.setPosition(a.position()+u.SIZE_PREFIX_LENGTH),(r||new Pn).__init(a.readInt32(a.position())+a.position(),a)}opKernelTypeStrArgs(a,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.OpIdKernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+a*4),this.bb):null}opKernelTypeStrArgsLength(){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__vector_len(this.bb_pos+a):0}static startKernelTypeStrResolver(a){a.startObject(1)}static addOpKernelTypeStrArgs(a,r){a.addFieldOffset(0,r,0)}static createOpKernelTypeStrArgsVector(a,r){a.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)a.addOffset(r[i]);return a.endVector()}static startOpKernelTypeStrArgsVector(a,r){a.startVector(4,r,4)}static endKernelTypeStrResolver(a){return a.endObject()}static createKernelTypeStrResolver(a,r){return Pn.startKernelTypeStrResolver(a),Pn.addOpKernelTypeStrArgs(a,r),Pn.endKernelTypeStrResolver(a)}};e.KernelTypeStrResolver=d}),Q0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(c,a);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[a]}}),Object.defineProperty(d,r,i)}:function(d,c,a,r){r===void 0&&(r=a),d[r]=c[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),o=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var a={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(a,c,r[i]);return n(a,c),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OperatorSetId=void 0;var u=o(ke()),l=class Zr{constructor(){this.bb=null,this.bb_pos=0}__init(c,a){return this.bb_pos=c,this.bb=a,this}static getRootAsOperatorSetId(c,a){return(a||new Zr).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsOperatorSetId(c,a){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(a||new Zr).__init(c.readInt32(c.position())+c.position(),c)}domain(c){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__string(this.bb_pos+a,c):null}version(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.readInt64(this.bb_pos+c):BigInt("0")}static startOperatorSetId(c){c.startObject(2)}static addDomain(c,a){c.addFieldOffset(0,a,0)}static addVersion(c,a){c.addFieldInt64(1,a,BigInt("0"))}static endOperatorSetId(c){return c.endObject()}static createOperatorSetId(c,a,r){return Zr.startOperatorSetId(c),Zr.addDomain(c,a),Zr.addVersion(c,r),Zr.endOperatorSetId(c)}};e.OperatorSetId=l}),e_=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,a,r){r===void 0&&(r=a);var i=Object.getOwnPropertyDescriptor(c,a);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[a]}}),Object.defineProperty(d,r,i)}:function(d,c,a,r){r===void 0&&(r=a),d[r]=c[a]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),o=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(a){var r=[];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var a={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(a,c,r[i]);return n(a,c),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.StringStringEntry=void 0;var u=o(ke()),l=class Yr{constructor(){this.bb=null,this.bb_pos=0}__init(c,a){return this.bb_pos=c,this.bb=a,this}static getRootAsStringStringEntry(c,a){return(a||new Yr).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsStringStringEntry(c,a){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(a||new Yr).__init(c.readInt32(c.position())+c.position(),c)}key(c){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__string(this.bb_pos+a,c):null}value(c){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__string(this.bb_pos+a,c):null}static startStringStringEntry(c){c.startObject(2)}static addKey(c,a){c.addFieldOffset(0,a,0)}static addValue(c,a){c.addFieldOffset(1,a,0)}static endStringStringEntry(c){return c.endObject()}static createStringStringEntry(c,a,r){return Yr.startStringStringEntry(c),Yr.addKey(c,a),Yr.addValue(c,r),Yr.endStringStringEntry(c)}};e.StringStringEntry=l}),t_=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,i,s,p){p===void 0&&(p=s);var h=Object.getOwnPropertyDescriptor(i,s);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[s]}}),Object.defineProperty(r,p,h)}:function(r,i,s,p){p===void 0&&(p=s),r[p]=i[s]}),n=e&&e.__setModuleDefault||(Object.create?function(r,i){Object.defineProperty(r,"default",{enumerable:!0,value:i})}:function(r,i){r.default=i}),o=e&&e.__importStar||(function(){var r=function(i){return r=Object.getOwnPropertyNames||function(s){var p=[];for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(p[p.length]=h);return p},r(i)};return function(i){if(i&&i.__esModule)return i;var s={};if(i!=null)for(var p=r(i),h=0;h<p.length;h++)p[h]!=="default"&&t(s,i,p[h]);return n(s,i),s}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Model=void 0;var u=o(ke()),l=zl(),d=Q0(),c=e_(),a=class Uu{constructor(){this.bb=null,this.bb_pos=0}__init(i,s){return this.bb_pos=i,this.bb=s,this}static getRootAsModel(i,s){return(s||new Uu).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsModel(i,s){return i.setPosition(i.position()+u.SIZE_PREFIX_LENGTH),(s||new Uu).__init(i.readInt32(i.position())+i.position(),i)}irVersion(){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}opsetImport(i,s){let p=this.bb.__offset(this.bb_pos,6);return p?(s||new d.OperatorSetId).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}opsetImportLength(){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__vector_len(this.bb_pos+i):0}producerName(i){let s=this.bb.__offset(this.bb_pos,8);return s?this.bb.__string(this.bb_pos+s,i):null}producerVersion(i){let s=this.bb.__offset(this.bb_pos,10);return s?this.bb.__string(this.bb_pos+s,i):null}domain(i){let s=this.bb.__offset(this.bb_pos,12);return s?this.bb.__string(this.bb_pos+s,i):null}modelVersion(){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}docString(i){let s=this.bb.__offset(this.bb_pos,16);return s?this.bb.__string(this.bb_pos+s,i):null}graph(i){let s=this.bb.__offset(this.bb_pos,18);return s?(i||new l.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}graphDocString(i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb_pos+s,i):null}metadataProps(i,s){let p=this.bb.__offset(this.bb_pos,22);return p?(s||new c.StringStringEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}metadataPropsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}static startModel(i){i.startObject(10)}static addIrVersion(i,s){i.addFieldInt64(0,s,BigInt("0"))}static addOpsetImport(i,s){i.addFieldOffset(1,s,0)}static createOpsetImportVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startOpsetImportVector(i,s){i.startVector(4,s,4)}static addProducerName(i,s){i.addFieldOffset(2,s,0)}static addProducerVersion(i,s){i.addFieldOffset(3,s,0)}static addDomain(i,s){i.addFieldOffset(4,s,0)}static addModelVersion(i,s){i.addFieldInt64(5,s,BigInt("0"))}static addDocString(i,s){i.addFieldOffset(6,s,0)}static addGraph(i,s){i.addFieldOffset(7,s,0)}static addGraphDocString(i,s){i.addFieldOffset(8,s,0)}static addMetadataProps(i,s){i.addFieldOffset(9,s,0)}static createMetadataPropsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startMetadataPropsVector(i,s){i.startVector(4,s,4)}static endModel(i){return i.endObject()}};e.Model=a}),eI=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(a,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(a,s,p)}:function(a,r,i,s){s===void 0&&(s=i),a[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(a,r){Object.defineProperty(a,"default",{enumerable:!0,value:r})}:function(a,r){a.default=r}),o=e&&e.__importStar||(function(){var a=function(r){return a=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},a(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=a(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.InferenceSession=void 0;var u=o(ke()),l=J0(),d=t_(),c=class Vu{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsInferenceSession(r,i){return(i||new Vu).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsInferenceSession(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Vu).__init(r.readInt32(r.position())+r.position(),r)}static bufferHasIdentifier(r){return r.__has_identifier("ORTM")}ortVersion(r){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,r):null}model(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new d.Model).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}kernelTypeStrResolver(r){let i=this.bb.__offset(this.bb_pos,10);return i?(r||new l.KernelTypeStrResolver).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startInferenceSession(r){r.startObject(4)}static addOrtVersion(r,i){r.addFieldOffset(0,i,0)}static addModel(r,i){r.addFieldOffset(1,i,0)}static addKernelTypeStrResolver(r,i){r.addFieldOffset(3,i,0)}static endInferenceSession(r){return r.endObject()}static finishInferenceSessionBuffer(r,i){r.finish(i,"ORTM")}static finishSizePrefixedInferenceSessionBuffer(r,i){r.finish(i,"ORTM",!0)}};e.InferenceSession=c}),tI,rI,qu,kt,nI,iI,oI,aI,sI,uI,lI,dI,r_,n_,cI,pI,hI,fI,i_,mI,gI,bI,yI,_I,wI,vI,xI,$I,TI,SI,II,OI,Io,o_,EI,a_,AI,PI=C(()=>{"use strict";tI=ce(w0()),rI=ce(I0()),qu=ce(W0()),kt=ce(O0()),nI=ce(H0()),iI=ce(QS()),oI=ce(X0()),aI=ce(K0()),sI=ce(j0()),uI=ce(L0()),lI=ce(B0()),dI=ce(P0()),r_=ce(zl()),n_=ce(eI()),cI=ce(Z0()),pI=ce(J0()),hI=ce(M0()),fI=ce(t_()),i_=ce(A0()),mI=ce(k0()),gI=ce(E0()),bI=ce(D0()),yI=ce(Y0()),_I=ce(Q0()),wI=ce(C0()),vI=ce(N0()),xI=ce(z0()),$I=ce(F0()),TI=ce(U0()),SI=ce(R0()),II=ce(e_()),OI=ce(qo()),Io=ce(Vo()),o_=ce(V0()),EI=ce(Go()),a_=ce(q0()),AI=ce(G0())}),Wo=C(()=>{"use strict";PI()}),kI=ne((e,t)=>{"use strict";t.exports=n;function n(o,u){for(var l=new Array(arguments.length-1),d=0,c=2,a=!0;c<arguments.length;)l[d++]=arguments[c++];return new Promise(function(r,i){l[d]=function(s){if(a)if(a=!1,s)i(s);else{for(var p=new Array(arguments.length-1),h=0;h<p.length;)p[h++]=arguments[h];r.apply(null,p)}};try{o.apply(u||null,l)}catch(s){a&&(a=!1,i(s))}})}}),DI=ne(e=>{"use strict";var t=e;t.length=function(d){var c=d.length;if(!c)return 0;for(var a=0;--c%4>1&&d.charAt(c)==="=";)++a;return Math.ceil(d.length*3)/4-a};var n=new Array(64),o=new Array(123);for(u=0;u<64;)o[n[u]=u<26?u+65:u<52?u+71:u<62?u-4:u-59|43]=u++;var u;t.encode=function(d,c,a){for(var r=null,i=[],s=0,p=0,h;c<a;){var m=d[c++];switch(p){case 0:i[s++]=n[m>>2],h=(m&3)<<4,p=1;break;case 1:i[s++]=n[h|m>>4],h=(m&15)<<2,p=2;break;case 2:i[s++]=n[h|m>>6],i[s++]=n[m&63],p=0;break}s>8191&&((r||(r=[])).push(String.fromCharCode.apply(String,i)),s=0)}return p&&(i[s++]=n[h],i[s++]=61,p===1&&(i[s++]=61)),r?(s&&r.push(String.fromCharCode.apply(String,i.slice(0,s))),r.join("")):String.fromCharCode.apply(String,i.slice(0,s))};var l="invalid encoding";t.decode=function(d,c,a){for(var r=a,i=0,s,p=0;p<d.length;){var h=d.charCodeAt(p++);if(h===61&&i>1)break;if((h=o[h])===void 0)throw Error(l);switch(i){case 0:s=h,i=1;break;case 1:c[a++]=s<<2|(h&48)>>4,s=h,i=2;break;case 2:c[a++]=(s&15)<<4|(h&60)>>2,s=h,i=3;break;case 3:c[a++]=(s&3)<<6|h,i=0;break}}if(i===1)throw Error(l);return a-r},t.test=function(d){return/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(d)}}),CI=ne((e,t)=>{"use strict";t.exports=n;function n(){this._listeners=Object.create(null)}n.prototype.on=function(o,u,l){return(this._listeners[o]||(this._listeners[o]=[])).push({fn:u,ctx:l||this}),this},n.prototype.off=function(o,u){if(o===void 0)this._listeners=Object.create(null);else if(u===void 0)this._listeners[o]=[];else{var l=this._listeners[o];if(!l)return this;for(var d=0;d<l.length;)l[d].fn===u?l.splice(d,1):++d}return this},n.prototype.emit=function(o){var u=this._listeners[o];if(u){for(var l=[],d=1;d<arguments.length;)l.push(arguments[d++]);for(d=0;d<u.length;)u[d].fn.apply(u[d++].ctx,l)}return this}}),NI=ne((e,t)=>{"use strict";t.exports=n(n);function n(c){return typeof Float32Array<"u"?(function(){var a=new Float32Array([-0]),r=new Uint8Array(a.buffer),i=r[3]===128;function s(b,x,w){a[0]=b,x[w]=r[0],x[w+1]=r[1],x[w+2]=r[2],x[w+3]=r[3]}function p(b,x,w){a[0]=b,x[w]=r[3],x[w+1]=r[2],x[w+2]=r[1],x[w+3]=r[0]}c.writeFloatLE=i?s:p,c.writeFloatBE=i?p:s;function h(b,x){return r[0]=b[x],r[1]=b[x+1],r[2]=b[x+2],r[3]=b[x+3],a[0]}function m(b,x){return r[3]=b[x],r[2]=b[x+1],r[1]=b[x+2],r[0]=b[x+3],a[0]}c.readFloatLE=i?h:m,c.readFloatBE=i?m:h})():(function(){function a(i,s,p,h){var m=s<0?1:0;if(m&&(s=-s),s===0)i(1/s>0?0:2147483648,p,h);else if(isNaN(s))i(2143289344,p,h);else if(s>34028234663852886e22)i((m<<31|2139095040)>>>0,p,h);else if(s<11754943508222875e-54)i((m<<31|Math.round(s/1401298464324817e-60))>>>0,p,h);else{var b=Math.floor(Math.log(s)/Math.LN2),x=Math.round(s*Math.pow(2,-b)*8388608)&8388607;i((m<<31|b+127<<23|x)>>>0,p,h)}}c.writeFloatLE=a.bind(null,o),c.writeFloatBE=a.bind(null,u);function r(i,s,p){var h=i(s,p),m=(h>>31)*2+1,b=h>>>23&255,x=h&8388607;return b===255?x?NaN:m*(1/0):b===0?m*1401298464324817e-60*x:m*Math.pow(2,b-150)*(x+8388608)}c.readFloatLE=r.bind(null,l),c.readFloatBE=r.bind(null,d)})(),typeof Float64Array<"u"?(function(){var a=new Float64Array([-0]),r=new Uint8Array(a.buffer),i=r[7]===128;function s(b,x,w){a[0]=b,x[w]=r[0],x[w+1]=r[1],x[w+2]=r[2],x[w+3]=r[3],x[w+4]=r[4],x[w+5]=r[5],x[w+6]=r[6],x[w+7]=r[7]}function p(b,x,w){a[0]=b,x[w]=r[7],x[w+1]=r[6],x[w+2]=r[5],x[w+3]=r[4],x[w+4]=r[3],x[w+5]=r[2],x[w+6]=r[1],x[w+7]=r[0]}c.writeDoubleLE=i?s:p,c.writeDoubleBE=i?p:s;function h(b,x){return r[0]=b[x],r[1]=b[x+1],r[2]=b[x+2],r[3]=b[x+3],r[4]=b[x+4],r[5]=b[x+5],r[6]=b[x+6],r[7]=b[x+7],a[0]}function m(b,x){return r[7]=b[x],r[6]=b[x+1],r[5]=b[x+2],r[4]=b[x+3],r[3]=b[x+4],r[2]=b[x+5],r[1]=b[x+6],r[0]=b[x+7],a[0]}c.readDoubleLE=i?h:m,c.readDoubleBE=i?m:h})():(function(){function a(i,s,p,h,m,b){var x=h<0?1:0;if(x&&(h=-h),h===0)i(0,m,b+s),i(1/h>0?0:2147483648,m,b+p);else if(isNaN(h))i(0,m,b+s),i(2146959360,m,b+p);else if(h>17976931348623157e292)i(0,m,b+s),i((x<<31|2146435072)>>>0,m,b+p);else{var w;if(h<22250738585072014e-324)w=h/5e-324,i(w>>>0,m,b+s),i((x<<31|w/4294967296)>>>0,m,b+p);else{var y=Math.floor(Math.log(h)/Math.LN2);y===1024&&(y=1023),w=h*Math.pow(2,-y),i(w*4503599627370496>>>0,m,b+s),i((x<<31|y+1023<<20|w*1048576&1048575)>>>0,m,b+p)}}}c.writeDoubleLE=a.bind(null,o,0,4),c.writeDoubleBE=a.bind(null,u,4,0);function r(i,s,p,h,m){var b=i(h,m+s),x=i(h,m+p),w=(x>>31)*2+1,y=x>>>20&2047,T=4294967296*(x&1048575)+b;return y===2047?T?NaN:w*(1/0):y===0?w*5e-324*T:w*Math.pow(2,y-1075)*(T+4503599627370496)}c.readDoubleLE=r.bind(null,l,0,4),c.readDoubleBE=r.bind(null,d,4,0)})(),c}function o(c,a,r){a[r]=c&255,a[r+1]=c>>>8&255,a[r+2]=c>>>16&255,a[r+3]=c>>>24}function u(c,a,r){a[r]=c>>>24,a[r+1]=c>>>16&255,a[r+2]=c>>>8&255,a[r+3]=c&255}function l(c,a){return(c[a]|c[a+1]<<8|c[a+2]<<16|c[a+3]<<24)>>>0}function d(c,a){return(c[a]<<24|c[a+1]<<16|c[a+2]<<8|c[a+3])>>>0}}),zI=ne((e,t)=>{"use strict";t.exports=n;function n(o){try{if(typeof Iu!="function")return null;var u=Iu(o);return u&&(u.length||Object.keys(u).length)?u:null}catch{return null}}}),RI=ne(e=>{"use strict";var t=e,n="\uFFFD";t.length=function(o){for(var u=0,l=0,d=0;d<o.length;++d)l=o.charCodeAt(d),l<128?u+=1:l<2048?u+=2:(l&64512)===55296&&(o.charCodeAt(d+1)&64512)===56320?(++d,u+=4):u+=3;return u},t.read=function(o,u,l){if(l-u<1)return"";for(var d="",c=u;c<l;){var a=o[c++];if(a<=127)d+=String.fromCharCode(a);else if(a>=192&&a<224){var r=(a&31)<<6|o[c++]&63;d+=r>=128?String.fromCharCode(r):n}else if(a>=224&&a<240){var i=(a&15)<<12|(o[c++]&63)<<6|o[c++]&63;d+=i>=2048?String.fromCharCode(i):n}else if(a>=240){var s=(a&7)<<18|(o[c++]&63)<<12|(o[c++]&63)<<6|o[c++]&63;s<65536||s>1114111?d+=n:(s-=65536,d+=String.fromCharCode(55296+(s>>10)),d+=String.fromCharCode(56320+(s&1023)))}}return d},t.write=function(o,u,l){for(var d=l,c,a,r=0;r<o.length;++r)c=o.charCodeAt(r),c<128?u[l++]=c:c<2048?(u[l++]=c>>6|192,u[l++]=c&63|128):(c&64512)===55296&&((a=o.charCodeAt(r+1))&64512)===56320?(c=65536+((c&1023)<<10)+(a&1023),++r,u[l++]=c>>18|240,u[l++]=c>>12&63|128,u[l++]=c>>6&63|128,u[l++]=c&63|128):(u[l++]=c>>12|224,u[l++]=c>>6&63|128,u[l++]=c&63|128);return l-d}}),MI=ne((e,t)=>{"use strict";t.exports=n;function n(o,u,l){var d=l||8192,c=d>>>1,a=null,r=d;return function(i){if(i<1||i>c)return o(i);r+i>d&&(a=o(d),r=0);var s=u.call(a,r,r+=i);return r&7&&(r=(r|7)+1),s}}}),FI=ne((e,t)=>{"use strict";t.exports=o;var n=hn();function o(c,a){this.lo=c>>>0,this.hi=a>>>0}var u=o.zero=new o(0,0);u.toNumber=function(){return 0},u.zzEncode=u.zzDecode=function(){return this},u.length=function(){return 1};var l=o.zeroHash="\0\0\0\0\0\0\0\0";o.fromNumber=function(c){if(c===0)return u;var a=c<0;a&&(c=-c);var r=c>>>0,i=(c-r)/4294967296>>>0;return a&&(i=~i>>>0,r=~r>>>0,++r>4294967295&&(r=0,++i>4294967295&&(i=0))),new o(r,i)},o.from=function(c){if(typeof c=="number")return o.fromNumber(c);if(n.isString(c))if(n.Long)c=n.Long.fromString(c);else return o.fromNumber(parseInt(c,10));return c.low||c.high?new o(c.low>>>0,c.high>>>0):u},o.prototype.toNumber=function(c){if(!c&&this.hi>>>31){var a=~this.lo+1>>>0,r=~this.hi>>>0;return a||(r=r+1>>>0),-(a+r*4294967296)}return this.lo+this.hi*4294967296},o.prototype.toLong=function(c){return n.Long?new n.Long(this.lo|0,this.hi|0,!!c):{low:this.lo|0,high:this.hi|0,unsigned:!!c}};var d=String.prototype.charCodeAt;o.fromHash=function(c){return c===l?u:new o((d.call(c,0)|d.call(c,1)<<8|d.call(c,2)<<16|d.call(c,3)<<24)>>>0,(d.call(c,4)|d.call(c,5)<<8|d.call(c,6)<<16|d.call(c,7)<<24)>>>0)},o.prototype.toHash=function(){return String.fromCharCode(this.lo&255,this.lo>>>8&255,this.lo>>>16&255,this.lo>>>24,this.hi&255,this.hi>>>8&255,this.hi>>>16&255,this.hi>>>24)},o.prototype.zzEncode=function(){var c=this.hi>>31;return this.hi=((this.hi<<1|this.lo>>>31)^c)>>>0,this.lo=(this.lo<<1^c)>>>0,this},o.prototype.zzDecode=function(){var c=-(this.lo&1);return this.lo=((this.lo>>>1|this.hi<<31)^c)>>>0,this.hi=(this.hi>>>1^c)>>>0,this},o.prototype.length=function(){var c=this.lo,a=(this.lo>>>28|this.hi<<4)>>>0,r=this.hi>>>24;return r===0?a===0?c<16384?c<128?1:2:c<2097152?3:4:a<16384?a<128?5:6:a<2097152?7:8:r<128?9:10}}),BI=ne((e,t)=>{(function(n,o){function u(l){return l.default||l}typeof define=="function"&&define.amd?define([],function(){var l={};return o(l),u(l)}):typeof e=="object"?(o(e),typeof t=="object"&&(t.exports=u(e))):(function(){var l={};o(l),n.Long=u(l)})()})(typeof globalThis<"u"?globalThis:typeof self<"u"?self:e,function(n){"use strict";Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o=null;try{o=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function u($,N,U){this.low=$|0,this.high=N|0,this.unsigned=!!U}u.prototype.__isLong__,Object.defineProperty(u.prototype,"__isLong__",{value:!0});function l($){return($&&$.__isLong__)===!0}function d($){var N=Math.clz32($&-$);return $?31-N:N}u.isLong=l;var c={},a={};function r($,N){var U,X,W;return N?($>>>=0,(W=0<=$&&$<256)&&(X=a[$],X)?X:(U=s($,0,!0),W&&(a[$]=U),U)):($|=0,(W=-128<=$&&$<128)&&(X=c[$],X)?X:(U=s($,$<0?-1:0,!1),W&&(c[$]=U),U))}u.fromInt=r;function i($,N){if(isNaN($))return N?P:E;if(N){if($<0)return P;if($>=y)return Z}else{if($<=-T)return V;if($+1>=T)return j}return $<0?i(-$,N).neg():s($%w|0,$/w|0,N)}u.fromNumber=i;function s($,N,U){return new u($,N,U)}u.fromBits=s;var p=Math.pow;function h($,N,U){if($.length===0)throw Error("empty string");if(typeof N=="number"?(U=N,N=!1):N=!!N,$==="NaN"||$==="Infinity"||$==="+Infinity"||$==="-Infinity")return N?P:E;if(U=U||10,U<2||36<U)throw RangeError("radix");var X;if((X=$.indexOf("-"))>0)throw Error("interior hyphen");if(X===0)return h($.substring(1),N,U).neg();for(var W=i(p(U,8)),te=E,L=0;L<$.length;L+=8){var Q=Math.min(8,$.length-L),K=parseInt($.substring(L,L+Q),U);if(Q<8){var G=i(p(U,Q));te=te.mul(G).add(i(K))}else te=te.mul(W),te=te.add(i(K))}return te.unsigned=N,te}u.fromString=h;function m($,N){return typeof $=="number"?i($,N):typeof $=="string"?h($,N):s($.low,$.high,typeof N=="boolean"?N:$.unsigned)}u.fromValue=m;var b=65536,x=1<<24,w=b*b,y=w*w,T=y/2,S=r(x),E=r(0);u.ZERO=E;var P=r(0,!0);u.UZERO=P;var k=r(1);u.ONE=k;var I=r(1,!0);u.UONE=I;var M=r(-1);u.NEG_ONE=M;var j=s(-1,2147483647,!1);u.MAX_VALUE=j;var Z=s(-1,-1,!0);u.MAX_UNSIGNED_VALUE=Z;var V=s(0,-2147483648,!1);u.MIN_VALUE=V;var D=u.prototype;D.toInt=function(){return this.unsigned?this.low>>>0:this.low},D.toNumber=function(){return this.unsigned?(this.high>>>0)*w+(this.low>>>0):this.high*w+(this.low>>>0)},D.toString=function($){if($=$||10,$<2||36<$)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(V)){var N=i($),U=this.div(N),X=U.mul(N).sub(this);return U.toString($)+X.toInt().toString($)}else return"-"+this.neg().toString($);for(var W=i(p($,6),this.unsigned),te=this,L="";;){var Q=te.div(W),K=te.sub(Q.mul(W)).toInt()>>>0,G=K.toString($);if(te=Q,te.isZero())return G+L;for(;G.length<6;)G="0"+G;L=""+G+L}},D.getHighBits=function(){return this.high},D.getHighBitsUnsigned=function(){return this.high>>>0},D.getLowBits=function(){return this.low},D.getLowBitsUnsigned=function(){return this.low>>>0},D.getNumBitsAbs=function(){if(this.isNegative())return this.eq(V)?64:this.neg().getNumBitsAbs();for(var $=this.high!=0?this.high:this.low,N=31;N>0&&($&1<<N)==0;N--);return this.high!=0?N+33:N+1},D.isSafeInteger=function(){var $=this.high>>21;return $?this.unsigned?!1:$===-1&&!(this.low===0&&this.high===-2097152):!0},D.isZero=function(){return this.high===0&&this.low===0},D.eqz=D.isZero,D.isNegative=function(){return!this.unsigned&&this.high<0},D.isPositive=function(){return this.unsigned||this.high>=0},D.isOdd=function(){return(this.low&1)===1},D.isEven=function(){return(this.low&1)===0},D.equals=function($){return l($)||($=m($)),this.unsigned!==$.unsigned&&this.high>>>31===1&&$.high>>>31===1?!1:this.high===$.high&&this.low===$.low},D.eq=D.equals,D.notEquals=function($){return!this.eq($)},D.neq=D.notEquals,D.ne=D.notEquals,D.lessThan=function($){return this.comp($)<0},D.lt=D.lessThan,D.lessThanOrEqual=function($){return this.comp($)<=0},D.lte=D.lessThanOrEqual,D.le=D.lessThanOrEqual,D.greaterThan=function($){return this.comp($)>0},D.gt=D.greaterThan,D.greaterThanOrEqual=function($){return this.comp($)>=0},D.gte=D.greaterThanOrEqual,D.ge=D.greaterThanOrEqual,D.compare=function($){if(l($)||($=m($)),this.eq($))return 0;var N=this.isNegative(),U=$.isNegative();return N&&!U?-1:!N&&U?1:this.unsigned?$.high>>>0>this.high>>>0||$.high===this.high&&$.low>>>0>this.low>>>0?-1:1:this.sub($).isNegative()?-1:1},D.comp=D.compare,D.negate=function(){return!this.unsigned&&this.eq(V)?V:this.not().add(k)},D.neg=D.negate,D.add=function($){l($)||($=m($));var N=this.high>>>16,U=this.high&65535,X=this.low>>>16,W=this.low&65535,te=$.high>>>16,L=$.high&65535,Q=$.low>>>16,K=$.low&65535,G=0,be=0,we=0,ye=0;return ye+=W+K,we+=ye>>>16,ye&=65535,we+=X+Q,be+=we>>>16,we&=65535,be+=U+L,G+=be>>>16,be&=65535,G+=N+te,G&=65535,s(we<<16|ye,G<<16|be,this.unsigned)},D.subtract=function($){return l($)||($=m($)),this.add($.neg())},D.sub=D.subtract,D.multiply=function($){if(this.isZero())return this;if(l($)||($=m($)),o){var N=o.mul(this.low,this.high,$.low,$.high);return s(N,o.get_high(),this.unsigned)}if($.isZero())return this.unsigned?P:E;if(this.eq(V))return $.isOdd()?V:E;if($.eq(V))return this.isOdd()?V:E;if(this.isNegative())return $.isNegative()?this.neg().mul($.neg()):this.neg().mul($).neg();if($.isNegative())return this.mul($.neg()).neg();if(this.lt(S)&&$.lt(S))return i(this.toNumber()*$.toNumber(),this.unsigned);var U=this.high>>>16,X=this.high&65535,W=this.low>>>16,te=this.low&65535,L=$.high>>>16,Q=$.high&65535,K=$.low>>>16,G=$.low&65535,be=0,we=0,ye=0,Ve=0;return Ve+=te*G,ye+=Ve>>>16,Ve&=65535,ye+=W*G,we+=ye>>>16,ye&=65535,ye+=te*K,we+=ye>>>16,ye&=65535,we+=X*G,be+=we>>>16,we&=65535,we+=W*K,be+=we>>>16,we&=65535,we+=te*Q,be+=we>>>16,we&=65535,be+=U*G+X*K+W*Q+te*L,be&=65535,s(ye<<16|Ve,be<<16|we,this.unsigned)},D.mul=D.multiply,D.divide=function($){if(l($)||($=m($)),$.isZero())throw Error("division by zero");if(o){if(!this.unsigned&&this.high===-2147483648&&$.low===-1&&$.high===-1)return this;var N=(this.unsigned?o.div_u:o.div_s)(this.low,this.high,$.low,$.high);return s(N,o.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?P:E;var U,X,W;if(this.unsigned){if($.unsigned||($=$.toUnsigned()),$.gt(this))return P;if($.gt(this.shru(1)))return I;W=P}else{if(this.eq(V)){if($.eq(k)||$.eq(M))return V;if($.eq(V))return k;var te=this.shr(1);return U=te.div($).shl(1),U.eq(E)?$.isNegative()?k:M:(X=this.sub($.mul(U)),W=U.add(X.div($)),W)}else if($.eq(V))return this.unsigned?P:E;if(this.isNegative())return $.isNegative()?this.neg().div($.neg()):this.neg().div($).neg();if($.isNegative())return this.div($.neg()).neg();W=E}for(X=this;X.gte($);){U=Math.max(1,Math.floor(X.toNumber()/$.toNumber()));for(var L=Math.ceil(Math.log(U)/Math.LN2),Q=L<=48?1:p(2,L-48),K=i(U),G=K.mul($);G.isNegative()||G.gt(X);)U-=Q,K=i(U,this.unsigned),G=K.mul($);K.isZero()&&(K=k),W=W.add(K),X=X.sub(G)}return W},D.div=D.divide,D.modulo=function($){if(l($)||($=m($)),o){var N=(this.unsigned?o.rem_u:o.rem_s)(this.low,this.high,$.low,$.high);return s(N,o.get_high(),this.unsigned)}return this.sub(this.div($).mul($))},D.mod=D.modulo,D.rem=D.modulo,D.not=function(){return s(~this.low,~this.high,this.unsigned)},D.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},D.clz=D.countLeadingZeros,D.countTrailingZeros=function(){return this.low?d(this.low):d(this.high)+32},D.ctz=D.countTrailingZeros,D.and=function($){return l($)||($=m($)),s(this.low&$.low,this.high&$.high,this.unsigned)},D.or=function($){return l($)||($=m($)),s(this.low|$.low,this.high|$.high,this.unsigned)},D.xor=function($){return l($)||($=m($)),s(this.low^$.low,this.high^$.high,this.unsigned)},D.shiftLeft=function($){return l($)&&($=$.toInt()),($&=63)===0?this:$<32?s(this.low<<$,this.high<<$|this.low>>>32-$,this.unsigned):s(0,this.low<<$-32,this.unsigned)},D.shl=D.shiftLeft,D.shiftRight=function($){return l($)&&($=$.toInt()),($&=63)===0?this:$<32?s(this.low>>>$|this.high<<32-$,this.high>>$,this.unsigned):s(this.high>>$-32,this.high>=0?0:-1,this.unsigned)},D.shr=D.shiftRight,D.shiftRightUnsigned=function($){return l($)&&($=$.toInt()),($&=63)===0?this:$<32?s(this.low>>>$|this.high<<32-$,this.high>>>$,this.unsigned):$===32?s(this.high,0,this.unsigned):s(this.high>>>$-32,0,this.unsigned)},D.shru=D.shiftRightUnsigned,D.shr_u=D.shiftRightUnsigned,D.rotateLeft=function($){var N;return l($)&&($=$.toInt()),($&=63)===0?this:$===32?s(this.high,this.low,this.unsigned):$<32?(N=32-$,s(this.low<<$|this.high>>>N,this.high<<$|this.low>>>N,this.unsigned)):($-=32,N=32-$,s(this.high<<$|this.low>>>N,this.low<<$|this.high>>>N,this.unsigned))},D.rotl=D.rotateLeft,D.rotateRight=function($){var N;return l($)&&($=$.toInt()),($&=63)===0?this:$===32?s(this.high,this.low,this.unsigned):$<32?(N=32-$,s(this.high<<N|this.low>>>$,this.low<<N|this.high>>>$,this.unsigned)):($-=32,N=32-$,s(this.low<<N|this.high>>>$,this.high<<N|this.low>>>$,this.unsigned))},D.rotr=D.rotateRight,D.toSigned=function(){return this.unsigned?s(this.low,this.high,!1):this},D.toUnsigned=function(){return this.unsigned?this:s(this.low,this.high,!0)},D.toBytes=function($){return $?this.toBytesLE():this.toBytesBE()},D.toBytesLE=function(){var $=this.high,N=this.low;return[N&255,N>>>8&255,N>>>16&255,N>>>24,$&255,$>>>8&255,$>>>16&255,$>>>24]},D.toBytesBE=function(){var $=this.high,N=this.low;return[$>>>24,$>>>16&255,$>>>8&255,$&255,N>>>24,N>>>16&255,N>>>8&255,N&255]},u.fromBytes=function($,N,U){return U?u.fromBytesLE($,N):u.fromBytesBE($,N)},u.fromBytesLE=function($,N){return new u($[0]|$[1]<<8|$[2]<<16|$[3]<<24,$[4]|$[5]<<8|$[6]<<16|$[7]<<24,N)},u.fromBytesBE=function($,N){return new u($[4]<<24|$[5]<<16|$[6]<<8|$[7],$[0]<<24|$[1]<<16|$[2]<<8|$[3],N)},typeof BigInt=="function"&&(u.fromBigInt=function($,N){var U=Number(BigInt.asIntN(32,$)),X=Number(BigInt.asIntN(32,$>>BigInt(32)));return s(U,X,N)},u.fromValue=function($,N){return typeof $=="bigint"?u.fromBigInt($,N):m($,N)},D.toBigInt=function(){var $=BigInt(this.low>>>0),N=BigInt(this.unsigned?this.high>>>0:this.high);return N<<BigInt(32)|$});var oe=n.default=u})}),hn=ne(e=>{"use strict";var t=e;t.asPromise=kI(),t.base64=DI(),t.EventEmitter=CI(),t.float=NI(),t.inquire=zI(),t.utf8=RI(),t.pool=MI(),t.LongBits=FI();function n(l){return l==="__proto__"||l==="prototype"||l==="constructor"}t.isUnsafeProperty=n,t.isNode=!!(typeof global<"u"&&global&&global.process&&global.process.versions&&global.process.versions.node),t.global=t.isNode&&global||typeof window<"u"&&window||typeof self<"u"&&self||e,t.emptyArray=Object.freeze?Object.freeze([]):[],t.emptyObject=Object.freeze?Object.freeze({}):{},t.isInteger=Number.isInteger||function(l){return typeof l=="number"&&isFinite(l)&&Math.floor(l)===l},t.isString=function(l){return typeof l=="string"||l instanceof String},t.isObject=function(l){return l&&typeof l=="object"},t.isset=t.isSet=function(l,d){var c=l[d];return c!=null&&Object.hasOwnProperty.call(l,d)?typeof c!="object"||(Array.isArray(c)?c.length:Object.keys(c).length)>0:!1},t.Buffer=(function(){try{var l=t.global.Buffer;return l.prototype.utf8Write?l:null}catch{return null}})(),t._Buffer_from=null,t._Buffer_allocUnsafe=null,t.newBuffer=function(l){return typeof l=="number"?t.Buffer?t._Buffer_allocUnsafe(l):new t.Array(l):t.Buffer?t._Buffer_from(l):typeof Uint8Array>"u"?l:new Uint8Array(l)},t.Array=typeof Uint8Array<"u"?Uint8Array:Array,t.Long=t.global.dcodeIO&&t.global.dcodeIO.Long||t.global.Long||(function(){try{var l=BI();return l&&l.isLong?l:null}catch{return null}})(),t.key2Re=/^true|false|0|1$/,t.key32Re=/^-?(?:0|[1-9][0-9]*)$/,t.key64Re=/^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/,t.longToHash=function(l){return l?t.LongBits.from(l).toHash():t.LongBits.zeroHash},t.longFromHash=function(l,d){var c=t.LongBits.fromHash(l);return t.Long?t.Long.fromBits(c.lo,c.hi,d):c.toNumber(!!d)};function o(l){var d=typeof arguments[arguments.length-1]=="boolean",c=d?arguments.length-1:arguments.length;d=d&&arguments[arguments.length-1];for(var a=1;a<c;++a){var r=arguments[a];if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)!n(i[s])&&(l[i[s]]===void 0||!d)&&(l[i[s]]=r[i[s]])}return l}t.merge=o,t.nestingLimit=32,t.recursionLimit=100,t.makeProp=function(l,d){Object.defineProperty(l,d,{enumerable:!0,configurable:!0,writable:!0})},t.lcFirst=function(l){return l.charAt(0).toLowerCase()+l.substring(1)};function u(l){function d(c,a){if(!(this instanceof d))return new d(c,a);Object.defineProperty(this,"message",{get:function(){return c}}),Error.captureStackTrace?Error.captureStackTrace(this,d):Object.defineProperty(this,"stack",{value:new Error().stack||""}),a&&o(this,a)}return d.prototype=Object.create(Error.prototype,{constructor:{value:d,writable:!0,enumerable:!1,configurable:!0},name:{get:function(){return l},set:void 0,enumerable:!1,configurable:!0},toString:{value:function(){return this.name+": "+this.message},writable:!0,enumerable:!1,configurable:!0}}),d}t.newError=u,t.ProtocolError=u("ProtocolError"),t.oneOfGetter=function(l){for(var d={},c=0;c<l.length;++c)d[l[c]]=1;return function(){for(var a=Object.keys(this),r=a.length-1;r>-1;--r)if(d[a[r]]===1&&this[a[r]]!==void 0&&this[a[r]]!==null)return a[r]}},t.oneOfSetter=function(l){return function(d){for(var c=0;c<l.length;++c)l[c]!==d&&delete this[l[c]]}},t.toJSONOptions={longs:String,enums:String,bytes:String,json:!0},t._configure=function(){var l=t.Buffer;if(!l){t._Buffer_from=t._Buffer_allocUnsafe=null;return}t._Buffer_from=l.from!==Uint8Array.from&&l.from||function(d,c){return new l(d,c)},t._Buffer_allocUnsafe=l.allocUnsafe||function(d){return new l(d)}}}),s_=ne((e,t)=>{"use strict";t.exports=i;var n=hn(),o,u=n.LongBits,l=n.base64,d=n.utf8;function c(y,T,S){this.fn=y,this.len=T,this.next=void 0,this.val=S}function a(){}function r(y){this.head=y.head,this.tail=y.tail,this.len=y.len,this.next=y.states}function i(){this.len=0,this.head=new c(a,0,0),this.tail=this.head,this.states=null}var s=function(){return n.Buffer?function(){return(i.create=function(){return new o})()}:function(){return new i}};i.create=s(),i.alloc=function(y){return new n.Array(y)},n.Array!==Array&&(i.alloc=n.pool(i.alloc,n.Array.prototype.subarray)),i.prototype._push=function(y,T,S){return this.tail=this.tail.next=new c(y,T,S),this.len+=T,this};function p(y,T,S){T[S]=y&255}function h(y,T,S){for(;y>127;)T[S++]=y&127|128,y>>>=7;T[S]=y}function m(y,T){this.len=y,this.next=void 0,this.val=T}m.prototype=Object.create(c.prototype),m.prototype.fn=h,i.prototype.uint32=function(y){return this.len+=(this.tail=this.tail.next=new m((y=y>>>0)<128?1:y<16384?2:y<2097152?3:y<268435456?4:5,y)).len,this},i.prototype.int32=function(y){return(y|=0)<0?this._push(b,10,u.fromNumber(y)):this.uint32(y)},i.prototype.sint32=function(y){return this.uint32((y<<1^y>>31)>>>0)};function b(y,T,S){for(var E=y.lo,P=y.hi;P;)T[S++]=E&127|128,E=(E>>>7|P<<25)>>>0,P>>>=7;for(;E>127;)T[S++]=E&127|128,E=E>>>7;T[S++]=E}i.prototype.uint64=function(y){var T=u.from(y);return this._push(b,T.length(),T)},i.prototype.int64=i.prototype.uint64,i.prototype.sint64=function(y){var T=u.from(y).zzEncode();return this._push(b,T.length(),T)},i.prototype.bool=function(y){return this._push(p,1,y?1:0)};function x(y,T,S){T[S]=y&255,T[S+1]=y>>>8&255,T[S+2]=y>>>16&255,T[S+3]=y>>>24}i.prototype.fixed32=function(y){return this._push(x,4,y>>>0)},i.prototype.sfixed32=i.prototype.fixed32,i.prototype.fixed64=function(y){var T=u.from(y);return this._push(x,4,T.lo)._push(x,4,T.hi)},i.prototype.sfixed64=i.prototype.fixed64,i.prototype.float=function(y){return this._push(n.float.writeFloatLE,4,y)},i.prototype.double=function(y){return this._push(n.float.writeDoubleLE,8,y)};var w=n.Array.prototype.set?function(y,T,S){T.set(y,S)}:function(y,T,S){for(var E=0;E<y.length;++E)T[S+E]=y[E]};i.prototype.bytes=function(y){var T=y.length>>>0;if(!T)return this._push(p,1,0);if(n.isString(y)){var S=i.alloc(T=l.length(y));l.decode(y,S,0),y=S}return this.uint32(T)._push(w,T,y)},i.prototype.string=function(y){var T=d.length(y);return T?this.uint32(T)._push(d.write,T,y):this._push(p,1,0)},i.prototype.fork=function(){return this.states=new r(this),this.head=this.tail=new c(a,0,0),this.len=0,this},i.prototype.reset=function(){return this.states?(this.head=this.states.head,this.tail=this.states.tail,this.len=this.states.len,this.states=this.states.next):(this.head=this.tail=new c(a,0,0),this.len=0),this},i.prototype.ldelim=function(){var y=this.head,T=this.tail,S=this.len;return this.reset().uint32(S),S&&(this.tail.next=y.next,this.tail=T,this.len+=S),this},i.prototype.finish=function(){for(var y=this.head.next,T=this.constructor.alloc(this.len),S=0;y;)y.fn(y.val,T,S),S+=y.len,y=y.next;return T},i._configure=function(y){o=y,i.create=s(),o._configure()}}),LI=ne((e,t)=>{"use strict";t.exports=u;var n=s_();(u.prototype=Object.create(n.prototype)).constructor=u;var o=hn();function u(){n.call(this)}u._configure=function(){u.alloc=o._Buffer_allocUnsafe,u.writeBytesBuffer=o.Buffer&&o.Buffer.prototype instanceof Uint8Array&&o.Buffer.prototype.set.name==="set"?function(d,c,a){c.set(d,a)}:function(d,c,a){if(d.copy)d.copy(c,a,0,d.length);else for(var r=0;r<d.length;)c[a++]=d[r++]}},u.prototype.bytes=function(d){o.isString(d)&&(d=o._Buffer_from(d,"base64"));var c=d.length>>>0;return this.uint32(c),c&&this._push(u.writeBytesBuffer,c,d),this};function l(d,c,a){d.length<40?o.utf8.write(d,c,a):c.utf8Write?c.utf8Write(d,a):c.write(d,a)}u.prototype.string=function(d){var c=o.Buffer.byteLength(d);return this.uint32(c),c&&this._push(l,c,d),this},u._configure()}),u_=ne((e,t)=>{"use strict";t.exports=c;var n=hn(),o,u=n.LongBits,l=n.utf8;function d(h,m){return RangeError("index out of range: "+h.pos+" + "+(m||1)+" > "+h.len)}function c(h){this.buf=h,this.pos=0,this.len=h.length}var a=typeof Uint8Array<"u"?function(h){if(h instanceof Uint8Array||Array.isArray(h))return new c(h);throw Error("illegal buffer")}:function(h){if(Array.isArray(h))return new c(h);throw Error("illegal buffer")},r=function(){return n.Buffer?function(h){return(c.create=function(m){return n.Buffer.isBuffer(m)?new o(m):a(m)})(h)}:a};c.create=r(),c.prototype._slice=n.Array.prototype.subarray||n.Array.prototype.slice,c.prototype.uint32=(function(){var h=4294967295;return function(){if(h=(this.buf[this.pos]&127)>>>0,this.buf[this.pos++]<128||(h=(h|(this.buf[this.pos]&127)<<7)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<14)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<21)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&15)<<28)>>>0,this.buf[this.pos++]<128))return h;if((this.pos+=5)>this.len)throw this.pos=this.len,d(this,10);return h}})(),c.prototype.int32=function(){return this.uint32()|0},c.prototype.sint32=function(){var h=this.uint32();return h>>>1^-(h&1)|0};function i(){var h=new u(0,0),m=0;if(this.len-this.pos>4){for(;m<4;++m)if(h.lo=(h.lo|(this.buf[this.pos]&127)<<m*7)>>>0,this.buf[this.pos++]<128)return h;if(h.lo=(h.lo|(this.buf[this.pos]&127)<<28)>>>0,h.hi=(h.hi|(this.buf[this.pos]&127)>>4)>>>0,this.buf[this.pos++]<128)return h;m=0}else{for(;m<3;++m){if(this.pos>=this.len)throw d(this);if(h.lo=(h.lo|(this.buf[this.pos]&127)<<m*7)>>>0,this.buf[this.pos++]<128)return h}return h.lo=(h.lo|(this.buf[this.pos++]&127)<<m*7)>>>0,h}if(this.len-this.pos>4){for(;m<5;++m)if(h.hi=(h.hi|(this.buf[this.pos]&127)<<m*7+3)>>>0,this.buf[this.pos++]<128)return h}else for(;m<5;++m){if(this.pos>=this.len)throw d(this);if(h.hi=(h.hi|(this.buf[this.pos]&127)<<m*7+3)>>>0,this.buf[this.pos++]<128)return h}throw Error("invalid varint encoding")}c.prototype.bool=function(){return this.uint32()!==0};function s(h,m){return(h[m-4]|h[m-3]<<8|h[m-2]<<16|h[m-1]<<24)>>>0}c.prototype.fixed32=function(){if(this.pos+4>this.len)throw d(this,4);return s(this.buf,this.pos+=4)},c.prototype.sfixed32=function(){if(this.pos+4>this.len)throw d(this,4);return s(this.buf,this.pos+=4)|0};function p(){if(this.pos+8>this.len)throw d(this,8);return new u(s(this.buf,this.pos+=4),s(this.buf,this.pos+=4))}c.prototype.float=function(){if(this.pos+4>this.len)throw d(this,4);var h=n.float.readFloatLE(this.buf,this.pos);return this.pos+=4,h},c.prototype.double=function(){if(this.pos+8>this.len)throw d(this,4);var h=n.float.readDoubleLE(this.buf,this.pos);return this.pos+=8,h},c.prototype.bytes=function(){var h=this.uint32(),m=this.pos,b=this.pos+h;if(b>this.len)throw d(this,h);if(this.pos+=h,Array.isArray(this.buf))return this.buf.slice(m,b);if(m===b){var x=n.Buffer;return x?x.alloc(0):new this.buf.constructor(0)}return this._slice.call(this.buf,m,b)},c.prototype.string=function(){var h=this.bytes();return l.read(h,0,h.length)},c.prototype.skip=function(h){if(typeof h=="number"){if(this.pos+h>this.len)throw d(this,h);this.pos+=h}else do if(this.pos>=this.len)throw d(this);while(this.buf[this.pos++]&128);return this},c.recursionLimit=n.recursionLimit,c.prototype.skipType=function(h,m){if(m===void 0&&(m=0),m>c.recursionLimit)throw Error("maximum nesting depth exceeded");switch(h){case 0:this.skip();break;case 1:this.skip(8);break;case 2:this.skip(this.uint32());break;case 3:for(;(h=this.uint32()&7)!==4;)this.skipType(h,m+1);break;case 5:this.skip(4);break;default:throw Error("invalid wire type "+h+" at offset "+this.pos)}return this},c._configure=function(h){o=h,c.create=r(),o._configure();var m=n.Long?"toLong":"toNumber";n.merge(c.prototype,{int64:function(){return i.call(this)[m](!1)},uint64:function(){return i.call(this)[m](!0)},sint64:function(){return i.call(this).zzDecode()[m](!1)},fixed64:function(){return p.call(this)[m](!0)},sfixed64:function(){return p.call(this)[m](!1)}})}}),jI=ne((e,t)=>{"use strict";t.exports=u;var n=u_();(u.prototype=Object.create(n.prototype)).constructor=u;var o=hn();function u(l){n.call(this,l)}u._configure=function(){o.Buffer&&(u.prototype._slice=o.Buffer.prototype.slice)},u.prototype.string=function(){var l=this.uint32();return this.buf.utf8Slice?this.buf.utf8Slice(this.pos,this.pos=Math.min(this.pos+l,this.len)):this.buf.toString("utf-8",this.pos,this.pos=Math.min(this.pos+l,this.len))},u._configure()}),UI=ne((e,t)=>{"use strict";t.exports=o;var n=hn();(o.prototype=Object.create(n.EventEmitter.prototype)).constructor=o;function o(u,l,d){if(typeof u!="function")throw TypeError("rpcImpl must be a function");n.EventEmitter.call(this),this.rpcImpl=u,this.requestDelimited=!!l,this.responseDelimited=!!d}o.prototype.rpcCall=function u(l,d,c,a,r){if(!a)throw TypeError("request must be specified");var i=this;if(!r)return n.asPromise(u,i,l,d,c,a);if(!i.rpcImpl){setTimeout(function(){r(Error("already ended"))},0);return}try{return i.rpcImpl(l,d[i.requestDelimited?"encodeDelimited":"encode"](a).finish(),function(s,p){if(s)return i.emit("error",s,l),r(s);if(p===null){i.end(!0);return}if(!(p instanceof c))try{p=c[i.responseDelimited?"decodeDelimited":"decode"](p)}catch(h){return i.emit("error",h,l),r(h)}return i.emit("data",p,l),r(null,p)})}catch(s){i.emit("error",s,l),setTimeout(function(){r(s)},0);return}},o.prototype.end=function(u){return this.rpcImpl&&(u||this.rpcImpl(null,null,null),this.rpcImpl=null,this.emit("end").off()),this}}),VI=ne(e=>{"use strict";var t=e;t.Service=UI()}),qI=ne((e,t)=>{"use strict";t.exports=Object.create(null)}),GI=ne(e=>{"use strict";var t=e;t.build="minimal",t.Writer=s_(),t.BufferWriter=LI(),t.Reader=u_(),t.BufferReader=jI(),t.util=hn(),t.rpc=VI(),t.roots=qI(),t.configure=n;function n(){t.util._configure(),t.Writer._configure(t.BufferWriter),t.Reader._configure(t.BufferReader)}n()}),WI=ne((e,t)=>{"use strict";t.exports=GI()}),Ci=ne((e,t)=>{"use strict";var n=WI(),o=n.Reader,u=n.Writer,l=n.util,d=n.roots.default||(n.roots.default={});d.onnx=(function(){var c={};return c.Version=(function(){var a={},r=Object.create(a);return r[a[0]="_START_VERSION"]=0,r[a[1]="IR_VERSION_2017_10_10"]=1,r[a[2]="IR_VERSION_2017_10_30"]=2,r[a[3]="IR_VERSION_2017_11_3"]=3,r[a[4]="IR_VERSION_2019_1_22"]=4,r[a[5]="IR_VERSION_2019_3_18"]=5,r[a[6]="IR_VERSION_2019_9_19"]=6,r[a[7]="IR_VERSION_2020_5_8"]=7,r[a[8]="IR_VERSION_2021_7_30"]=8,r[a[9]="IR_VERSION"]=9,r})(),c.AttributeProto=(function(){function a(r){if(this.floats=[],this.ints=[],this.strings=[],this.tensors=[],this.graphs=[],this.sparseTensors=[],this.typeProtos=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.name="",a.prototype.refAttrName="",a.prototype.docString="",a.prototype.type=0,a.prototype.f=0,a.prototype.i=l.Long?l.Long.fromBits(0,0,!1):0,a.prototype.s=l.newBuffer([]),a.prototype.t=null,a.prototype.g=null,a.prototype.sparseTensor=null,a.prototype.tp=null,a.prototype.floats=l.emptyArray,a.prototype.ints=l.emptyArray,a.prototype.strings=l.emptyArray,a.prototype.tensors=l.emptyArray,a.prototype.graphs=l.emptyArray,a.prototype.sparseTensors=l.emptyArray,a.prototype.typeProtos=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.f!=null&&Object.hasOwnProperty.call(r,"f")&&i.uint32(21).float(r.f),r.i!=null&&Object.hasOwnProperty.call(r,"i")&&i.uint32(24).int64(r.i),r.s!=null&&Object.hasOwnProperty.call(r,"s")&&i.uint32(34).bytes(r.s),r.t!=null&&Object.hasOwnProperty.call(r,"t")&&d.onnx.TensorProto.encode(r.t,i.uint32(42).fork()).ldelim(),r.g!=null&&Object.hasOwnProperty.call(r,"g")&&d.onnx.GraphProto.encode(r.g,i.uint32(50).fork()).ldelim(),r.floats!=null&&r.floats.length){i.uint32(58).fork();for(var s=0;s<r.floats.length;++s)i.float(r.floats[s]);i.ldelim()}if(r.ints!=null&&r.ints.length){i.uint32(66).fork();for(var s=0;s<r.ints.length;++s)i.int64(r.ints[s]);i.ldelim()}if(r.strings!=null&&r.strings.length)for(var s=0;s<r.strings.length;++s)i.uint32(74).bytes(r.strings[s]);if(r.tensors!=null&&r.tensors.length)for(var s=0;s<r.tensors.length;++s)d.onnx.TensorProto.encode(r.tensors[s],i.uint32(82).fork()).ldelim();if(r.graphs!=null&&r.graphs.length)for(var s=0;s<r.graphs.length;++s)d.onnx.GraphProto.encode(r.graphs[s],i.uint32(90).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(106).string(r.docString),r.tp!=null&&Object.hasOwnProperty.call(r,"tp")&&d.onnx.TypeProto.encode(r.tp,i.uint32(114).fork()).ldelim(),r.typeProtos!=null&&r.typeProtos.length)for(var s=0;s<r.typeProtos.length;++s)d.onnx.TypeProto.encode(r.typeProtos[s],i.uint32(122).fork()).ldelim();if(r.type!=null&&Object.hasOwnProperty.call(r,"type")&&i.uint32(160).int32(r.type),r.refAttrName!=null&&Object.hasOwnProperty.call(r,"refAttrName")&&i.uint32(170).string(r.refAttrName),r.sparseTensor!=null&&Object.hasOwnProperty.call(r,"sparseTensor")&&d.onnx.SparseTensorProto.encode(r.sparseTensor,i.uint32(178).fork()).ldelim(),r.sparseTensors!=null&&r.sparseTensors.length)for(var s=0;s<r.sparseTensors.length;++s)d.onnx.SparseTensorProto.encode(r.sparseTensors[s],i.uint32(186).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.AttributeProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.name=r.string();break}case 21:{p.refAttrName=r.string();break}case 13:{p.docString=r.string();break}case 20:{p.type=r.int32();break}case 2:{p.f=r.float();break}case 3:{p.i=r.int64();break}case 4:{p.s=r.bytes();break}case 5:{p.t=d.onnx.TensorProto.decode(r,r.uint32());break}case 6:{p.g=d.onnx.GraphProto.decode(r,r.uint32());break}case 22:{p.sparseTensor=d.onnx.SparseTensorProto.decode(r,r.uint32());break}case 14:{p.tp=d.onnx.TypeProto.decode(r,r.uint32());break}case 7:{if(p.floats&&p.floats.length||(p.floats=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.floats.push(r.float());else p.floats.push(r.float());break}case 8:{if(p.ints&&p.ints.length||(p.ints=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.ints.push(r.int64());else p.ints.push(r.int64());break}case 9:{p.strings&&p.strings.length||(p.strings=[]),p.strings.push(r.bytes());break}case 10:{p.tensors&&p.tensors.length||(p.tensors=[]),p.tensors.push(d.onnx.TensorProto.decode(r,r.uint32()));break}case 11:{p.graphs&&p.graphs.length||(p.graphs=[]),p.graphs.push(d.onnx.GraphProto.decode(r,r.uint32()));break}case 23:{p.sparseTensors&&p.sparseTensors.length||(p.sparseTensors=[]),p.sparseTensors.push(d.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 15:{p.typeProtos&&p.typeProtos.length||(p.typeProtos=[]),p.typeProtos.push(d.onnx.TypeProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&!l.isString(r.refAttrName))return"refAttrName: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.type!=null&&r.hasOwnProperty("type"))switch(r.type){default:return"type: enum value expected";case 0:case 1:case 2:case 3:case 4:case 5:case 11:case 13:case 6:case 7:case 8:case 9:case 10:case 12:case 14:break}if(r.f!=null&&r.hasOwnProperty("f")&&typeof r.f!="number")return"f: number expected";if(r.i!=null&&r.hasOwnProperty("i")&&!l.isInteger(r.i)&&!(r.i&&l.isInteger(r.i.low)&&l.isInteger(r.i.high)))return"i: integer|Long expected";if(r.s!=null&&r.hasOwnProperty("s")&&!(r.s&&typeof r.s.length=="number"||l.isString(r.s)))return"s: buffer expected";if(r.t!=null&&r.hasOwnProperty("t")){var i=d.onnx.TensorProto.verify(r.t);if(i)return"t."+i}if(r.g!=null&&r.hasOwnProperty("g")){var i=d.onnx.GraphProto.verify(r.g);if(i)return"g."+i}if(r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")){var i=d.onnx.SparseTensorProto.verify(r.sparseTensor);if(i)return"sparseTensor."+i}if(r.tp!=null&&r.hasOwnProperty("tp")){var i=d.onnx.TypeProto.verify(r.tp);if(i)return"tp."+i}if(r.floats!=null&&r.hasOwnProperty("floats")){if(!Array.isArray(r.floats))return"floats: array expected";for(var s=0;s<r.floats.length;++s)if(typeof r.floats[s]!="number")return"floats: number[] expected"}if(r.ints!=null&&r.hasOwnProperty("ints")){if(!Array.isArray(r.ints))return"ints: array expected";for(var s=0;s<r.ints.length;++s)if(!l.isInteger(r.ints[s])&&!(r.ints[s]&&l.isInteger(r.ints[s].low)&&l.isInteger(r.ints[s].high)))return"ints: integer|Long[] expected"}if(r.strings!=null&&r.hasOwnProperty("strings")){if(!Array.isArray(r.strings))return"strings: array expected";for(var s=0;s<r.strings.length;++s)if(!(r.strings[s]&&typeof r.strings[s].length=="number"||l.isString(r.strings[s])))return"strings: buffer[] expected"}if(r.tensors!=null&&r.hasOwnProperty("tensors")){if(!Array.isArray(r.tensors))return"tensors: array expected";for(var s=0;s<r.tensors.length;++s){var i=d.onnx.TensorProto.verify(r.tensors[s]);if(i)return"tensors."+i}}if(r.graphs!=null&&r.hasOwnProperty("graphs")){if(!Array.isArray(r.graphs))return"graphs: array expected";for(var s=0;s<r.graphs.length;++s){var i=d.onnx.GraphProto.verify(r.graphs[s]);if(i)return"graphs."+i}}if(r.sparseTensors!=null&&r.hasOwnProperty("sparseTensors")){if(!Array.isArray(r.sparseTensors))return"sparseTensors: array expected";for(var s=0;s<r.sparseTensors.length;++s){var i=d.onnx.SparseTensorProto.verify(r.sparseTensors[s]);if(i)return"sparseTensors."+i}}if(r.typeProtos!=null&&r.hasOwnProperty("typeProtos")){if(!Array.isArray(r.typeProtos))return"typeProtos: array expected";for(var s=0;s<r.typeProtos.length;++s){var i=d.onnx.TypeProto.verify(r.typeProtos[s]);if(i)return"typeProtos."+i}}return null},a.fromObject=function(r){if(r instanceof d.onnx.AttributeProto)return r;var i=new d.onnx.AttributeProto;switch(r.name!=null&&(i.name=String(r.name)),r.refAttrName!=null&&(i.refAttrName=String(r.refAttrName)),r.docString!=null&&(i.docString=String(r.docString)),r.type){default:if(typeof r.type=="number"){i.type=r.type;break}break;case"UNDEFINED":case 0:i.type=0;break;case"FLOAT":case 1:i.type=1;break;case"INT":case 2:i.type=2;break;case"STRING":case 3:i.type=3;break;case"TENSOR":case 4:i.type=4;break;case"GRAPH":case 5:i.type=5;break;case"SPARSE_TENSOR":case 11:i.type=11;break;case"TYPE_PROTO":case 13:i.type=13;break;case"FLOATS":case 6:i.type=6;break;case"INTS":case 7:i.type=7;break;case"STRINGS":case 8:i.type=8;break;case"TENSORS":case 9:i.type=9;break;case"GRAPHS":case 10:i.type=10;break;case"SPARSE_TENSORS":case 12:i.type=12;break;case"TYPE_PROTOS":case 14:i.type=14;break}if(r.f!=null&&(i.f=Number(r.f)),r.i!=null&&(l.Long?(i.i=l.Long.fromValue(r.i)).unsigned=!1:typeof r.i=="string"?i.i=parseInt(r.i,10):typeof r.i=="number"?i.i=r.i:typeof r.i=="object"&&(i.i=new l.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber())),r.s!=null&&(typeof r.s=="string"?l.base64.decode(r.s,i.s=l.newBuffer(l.base64.length(r.s)),0):r.s.length>=0&&(i.s=r.s)),r.t!=null){if(typeof r.t!="object")throw TypeError(".onnx.AttributeProto.t: object expected");i.t=d.onnx.TensorProto.fromObject(r.t)}if(r.g!=null){if(typeof r.g!="object")throw TypeError(".onnx.AttributeProto.g: object expected");i.g=d.onnx.GraphProto.fromObject(r.g)}if(r.sparseTensor!=null){if(typeof r.sparseTensor!="object")throw TypeError(".onnx.AttributeProto.sparseTensor: object expected");i.sparseTensor=d.onnx.SparseTensorProto.fromObject(r.sparseTensor)}if(r.tp!=null){if(typeof r.tp!="object")throw TypeError(".onnx.AttributeProto.tp: object expected");i.tp=d.onnx.TypeProto.fromObject(r.tp)}if(r.floats){if(!Array.isArray(r.floats))throw TypeError(".onnx.AttributeProto.floats: array expected");i.floats=[];for(var s=0;s<r.floats.length;++s)i.floats[s]=Number(r.floats[s])}if(r.ints){if(!Array.isArray(r.ints))throw TypeError(".onnx.AttributeProto.ints: array expected");i.ints=[];for(var s=0;s<r.ints.length;++s)l.Long?(i.ints[s]=l.Long.fromValue(r.ints[s])).unsigned=!1:typeof r.ints[s]=="string"?i.ints[s]=parseInt(r.ints[s],10):typeof r.ints[s]=="number"?i.ints[s]=r.ints[s]:typeof r.ints[s]=="object"&&(i.ints[s]=new l.LongBits(r.ints[s].low>>>0,r.ints[s].high>>>0).toNumber())}if(r.strings){if(!Array.isArray(r.strings))throw TypeError(".onnx.AttributeProto.strings: array expected");i.strings=[];for(var s=0;s<r.strings.length;++s)typeof r.strings[s]=="string"?l.base64.decode(r.strings[s],i.strings[s]=l.newBuffer(l.base64.length(r.strings[s])),0):r.strings[s].length>=0&&(i.strings[s]=r.strings[s])}if(r.tensors){if(!Array.isArray(r.tensors))throw TypeError(".onnx.AttributeProto.tensors: array expected");i.tensors=[];for(var s=0;s<r.tensors.length;++s){if(typeof r.tensors[s]!="object")throw TypeError(".onnx.AttributeProto.tensors: object expected");i.tensors[s]=d.onnx.TensorProto.fromObject(r.tensors[s])}}if(r.graphs){if(!Array.isArray(r.graphs))throw TypeError(".onnx.AttributeProto.graphs: array expected");i.graphs=[];for(var s=0;s<r.graphs.length;++s){if(typeof r.graphs[s]!="object")throw TypeError(".onnx.AttributeProto.graphs: object expected");i.graphs[s]=d.onnx.GraphProto.fromObject(r.graphs[s])}}if(r.sparseTensors){if(!Array.isArray(r.sparseTensors))throw TypeError(".onnx.AttributeProto.sparseTensors: array expected");i.sparseTensors=[];for(var s=0;s<r.sparseTensors.length;++s){if(typeof r.sparseTensors[s]!="object")throw TypeError(".onnx.AttributeProto.sparseTensors: object expected");i.sparseTensors[s]=d.onnx.SparseTensorProto.fromObject(r.sparseTensors[s])}}if(r.typeProtos){if(!Array.isArray(r.typeProtos))throw TypeError(".onnx.AttributeProto.typeProtos: array expected");i.typeProtos=[];for(var s=0;s<r.typeProtos.length;++s){if(typeof r.typeProtos[s]!="object")throw TypeError(".onnx.AttributeProto.typeProtos: object expected");i.typeProtos[s]=d.onnx.TypeProto.fromObject(r.typeProtos[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.floats=[],s.ints=[],s.strings=[],s.tensors=[],s.graphs=[],s.typeProtos=[],s.sparseTensors=[]),i.defaults){if(s.name="",s.f=0,l.Long){var p=new l.Long(0,0,!1);s.i=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.i=i.longs===String?"0":0;i.bytes===String?s.s="":(s.s=[],i.bytes!==Array&&(s.s=l.newBuffer(s.s))),s.t=null,s.g=null,s.docString="",s.tp=null,s.type=i.enums===String?"UNDEFINED":0,s.refAttrName="",s.sparseTensor=null}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.f!=null&&r.hasOwnProperty("f")&&(s.f=i.json&&!isFinite(r.f)?String(r.f):r.f),r.i!=null&&r.hasOwnProperty("i")&&(typeof r.i=="number"?s.i=i.longs===String?String(r.i):r.i:s.i=i.longs===String?l.Long.prototype.toString.call(r.i):i.longs===Number?new l.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber():r.i),r.s!=null&&r.hasOwnProperty("s")&&(s.s=i.bytes===String?l.base64.encode(r.s,0,r.s.length):i.bytes===Array?Array.prototype.slice.call(r.s):r.s),r.t!=null&&r.hasOwnProperty("t")&&(s.t=d.onnx.TensorProto.toObject(r.t,i)),r.g!=null&&r.hasOwnProperty("g")&&(s.g=d.onnx.GraphProto.toObject(r.g,i)),r.floats&&r.floats.length){s.floats=[];for(var h=0;h<r.floats.length;++h)s.floats[h]=i.json&&!isFinite(r.floats[h])?String(r.floats[h]):r.floats[h]}if(r.ints&&r.ints.length){s.ints=[];for(var h=0;h<r.ints.length;++h)typeof r.ints[h]=="number"?s.ints[h]=i.longs===String?String(r.ints[h]):r.ints[h]:s.ints[h]=i.longs===String?l.Long.prototype.toString.call(r.ints[h]):i.longs===Number?new l.LongBits(r.ints[h].low>>>0,r.ints[h].high>>>0).toNumber():r.ints[h]}if(r.strings&&r.strings.length){s.strings=[];for(var h=0;h<r.strings.length;++h)s.strings[h]=i.bytes===String?l.base64.encode(r.strings[h],0,r.strings[h].length):i.bytes===Array?Array.prototype.slice.call(r.strings[h]):r.strings[h]}if(r.tensors&&r.tensors.length){s.tensors=[];for(var h=0;h<r.tensors.length;++h)s.tensors[h]=d.onnx.TensorProto.toObject(r.tensors[h],i)}if(r.graphs&&r.graphs.length){s.graphs=[];for(var h=0;h<r.graphs.length;++h)s.graphs[h]=d.onnx.GraphProto.toObject(r.graphs[h],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.tp!=null&&r.hasOwnProperty("tp")&&(s.tp=d.onnx.TypeProto.toObject(r.tp,i)),r.typeProtos&&r.typeProtos.length){s.typeProtos=[];for(var h=0;h<r.typeProtos.length;++h)s.typeProtos[h]=d.onnx.TypeProto.toObject(r.typeProtos[h],i)}if(r.type!=null&&r.hasOwnProperty("type")&&(s.type=i.enums===String?d.onnx.AttributeProto.AttributeType[r.type]===void 0?r.type:d.onnx.AttributeProto.AttributeType[r.type]:r.type),r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&(s.refAttrName=r.refAttrName),r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")&&(s.sparseTensor=d.onnx.SparseTensorProto.toObject(r.sparseTensor,i)),r.sparseTensors&&r.sparseTensors.length){s.sparseTensors=[];for(var h=0;h<r.sparseTensors.length;++h)s.sparseTensors[h]=d.onnx.SparseTensorProto.toObject(r.sparseTensors[h],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.AttributeProto"},a.AttributeType=(function(){var r={},i=Object.create(r);return i[r[0]="UNDEFINED"]=0,i[r[1]="FLOAT"]=1,i[r[2]="INT"]=2,i[r[3]="STRING"]=3,i[r[4]="TENSOR"]=4,i[r[5]="GRAPH"]=5,i[r[11]="SPARSE_TENSOR"]=11,i[r[13]="TYPE_PROTO"]=13,i[r[6]="FLOATS"]=6,i[r[7]="INTS"]=7,i[r[8]="STRINGS"]=8,i[r[9]="TENSORS"]=9,i[r[10]="GRAPHS"]=10,i[r[12]="SPARSE_TENSORS"]=12,i[r[14]="TYPE_PROTOS"]=14,i})(),a})(),c.ValueInfoProto=(function(){function a(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.name="",a.prototype.type=null,a.prototype.docString="",a.create=function(r){return new a(r)},a.encode=function(r,i){return i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.type!=null&&Object.hasOwnProperty.call(r,"type")&&d.onnx.TypeProto.encode(r.type,i.uint32(18).fork()).ldelim(),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(26).string(r.docString),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.ValueInfoProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.name=r.string();break}case 2:{p.type=d.onnx.TypeProto.decode(r,r.uint32());break}case 3:{p.docString=r.string();break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.type!=null&&r.hasOwnProperty("type")){var i=d.onnx.TypeProto.verify(r.type);if(i)return"type."+i}return r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString)?"docString: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.ValueInfoProto)return r;var i=new d.onnx.ValueInfoProto;if(r.name!=null&&(i.name=String(r.name)),r.type!=null){if(typeof r.type!="object")throw TypeError(".onnx.ValueInfoProto.type: object expected");i.type=d.onnx.TypeProto.fromObject(r.type)}return r.docString!=null&&(i.docString=String(r.docString)),i},a.toObject=function(r,i){i||(i={});var s={};return i.defaults&&(s.name="",s.type=null,s.docString=""),r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.type!=null&&r.hasOwnProperty("type")&&(s.type=d.onnx.TypeProto.toObject(r.type,i)),r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ValueInfoProto"},a})(),c.NodeProto=(function(){function a(r){if(this.input=[],this.output=[],this.attribute=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.input=l.emptyArray,a.prototype.output=l.emptyArray,a.prototype.name="",a.prototype.opType="",a.prototype.domain="",a.prototype.attribute=l.emptyArray,a.prototype.docString="",a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)i.uint32(10).string(r.input[s]);if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)i.uint32(18).string(r.output[s]);if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(26).string(r.name),r.opType!=null&&Object.hasOwnProperty.call(r,"opType")&&i.uint32(34).string(r.opType),r.attribute!=null&&r.attribute.length)for(var s=0;s<r.attribute.length;++s)d.onnx.AttributeProto.encode(r.attribute[s],i.uint32(42).fork()).ldelim();return r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(50).string(r.docString),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(58).string(r.domain),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.NodeProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.input&&p.input.length||(p.input=[]),p.input.push(r.string());break}case 2:{p.output&&p.output.length||(p.output=[]),p.output.push(r.string());break}case 3:{p.name=r.string();break}case 4:{p.opType=r.string();break}case 7:{p.domain=r.string();break}case 5:{p.attribute&&p.attribute.length||(p.attribute=[]),p.attribute.push(d.onnx.AttributeProto.decode(r,r.uint32()));break}case 6:{p.docString=r.string();break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i)if(!l.isString(r.input[i]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i)if(!l.isString(r.output[i]))return"output: string[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.opType!=null&&r.hasOwnProperty("opType")&&!l.isString(r.opType))return"opType: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain))return"domain: string expected";if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var i=0;i<r.attribute.length;++i){var s=d.onnx.AttributeProto.verify(r.attribute[i]);if(s)return"attribute."+s}}return r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString)?"docString: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.NodeProto)return r;var i=new d.onnx.NodeProto;if(r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.NodeProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s)i.input[s]=String(r.input[s])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.NodeProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s)i.output[s]=String(r.output[s])}if(r.name!=null&&(i.name=String(r.name)),r.opType!=null&&(i.opType=String(r.opType)),r.domain!=null&&(i.domain=String(r.domain)),r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.NodeProto.attribute: array expected");i.attribute=[];for(var s=0;s<r.attribute.length;++s){if(typeof r.attribute[s]!="object")throw TypeError(".onnx.NodeProto.attribute: object expected");i.attribute[s]=d.onnx.AttributeProto.fromObject(r.attribute[s])}}return r.docString!=null&&(i.docString=String(r.docString)),i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.input=[],s.output=[],s.attribute=[]),i.defaults&&(s.name="",s.opType="",s.docString="",s.domain=""),r.input&&r.input.length){s.input=[];for(var p=0;p<r.input.length;++p)s.input[p]=r.input[p]}if(r.output&&r.output.length){s.output=[];for(var p=0;p<r.output.length;++p)s.output[p]=r.output[p]}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.opType!=null&&r.hasOwnProperty("opType")&&(s.opType=r.opType),r.attribute&&r.attribute.length){s.attribute=[];for(var p=0;p<r.attribute.length;++p)s.attribute[p]=d.onnx.AttributeProto.toObject(r.attribute[p],i)}return r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.NodeProto"},a})(),c.TrainingInfoProto=(function(){function a(r){if(this.initializationBinding=[],this.updateBinding=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.initialization=null,a.prototype.algorithm=null,a.prototype.initializationBinding=l.emptyArray,a.prototype.updateBinding=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.initialization!=null&&Object.hasOwnProperty.call(r,"initialization")&&d.onnx.GraphProto.encode(r.initialization,i.uint32(10).fork()).ldelim(),r.algorithm!=null&&Object.hasOwnProperty.call(r,"algorithm")&&d.onnx.GraphProto.encode(r.algorithm,i.uint32(18).fork()).ldelim(),r.initializationBinding!=null&&r.initializationBinding.length)for(var s=0;s<r.initializationBinding.length;++s)d.onnx.StringStringEntryProto.encode(r.initializationBinding[s],i.uint32(26).fork()).ldelim();if(r.updateBinding!=null&&r.updateBinding.length)for(var s=0;s<r.updateBinding.length;++s)d.onnx.StringStringEntryProto.encode(r.updateBinding[s],i.uint32(34).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TrainingInfoProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.initialization=d.onnx.GraphProto.decode(r,r.uint32());break}case 2:{p.algorithm=d.onnx.GraphProto.decode(r,r.uint32());break}case 3:{p.initializationBinding&&p.initializationBinding.length||(p.initializationBinding=[]),p.initializationBinding.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 4:{p.updateBinding&&p.updateBinding.length||(p.updateBinding=[]),p.updateBinding.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.initialization!=null&&r.hasOwnProperty("initialization")){var i=d.onnx.GraphProto.verify(r.initialization);if(i)return"initialization."+i}if(r.algorithm!=null&&r.hasOwnProperty("algorithm")){var i=d.onnx.GraphProto.verify(r.algorithm);if(i)return"algorithm."+i}if(r.initializationBinding!=null&&r.hasOwnProperty("initializationBinding")){if(!Array.isArray(r.initializationBinding))return"initializationBinding: array expected";for(var s=0;s<r.initializationBinding.length;++s){var i=d.onnx.StringStringEntryProto.verify(r.initializationBinding[s]);if(i)return"initializationBinding."+i}}if(r.updateBinding!=null&&r.hasOwnProperty("updateBinding")){if(!Array.isArray(r.updateBinding))return"updateBinding: array expected";for(var s=0;s<r.updateBinding.length;++s){var i=d.onnx.StringStringEntryProto.verify(r.updateBinding[s]);if(i)return"updateBinding."+i}}return null},a.fromObject=function(r){if(r instanceof d.onnx.TrainingInfoProto)return r;var i=new d.onnx.TrainingInfoProto;if(r.initialization!=null){if(typeof r.initialization!="object")throw TypeError(".onnx.TrainingInfoProto.initialization: object expected");i.initialization=d.onnx.GraphProto.fromObject(r.initialization)}if(r.algorithm!=null){if(typeof r.algorithm!="object")throw TypeError(".onnx.TrainingInfoProto.algorithm: object expected");i.algorithm=d.onnx.GraphProto.fromObject(r.algorithm)}if(r.initializationBinding){if(!Array.isArray(r.initializationBinding))throw TypeError(".onnx.TrainingInfoProto.initializationBinding: array expected");i.initializationBinding=[];for(var s=0;s<r.initializationBinding.length;++s){if(typeof r.initializationBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.initializationBinding: object expected");i.initializationBinding[s]=d.onnx.StringStringEntryProto.fromObject(r.initializationBinding[s])}}if(r.updateBinding){if(!Array.isArray(r.updateBinding))throw TypeError(".onnx.TrainingInfoProto.updateBinding: array expected");i.updateBinding=[];for(var s=0;s<r.updateBinding.length;++s){if(typeof r.updateBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.updateBinding: object expected");i.updateBinding[s]=d.onnx.StringStringEntryProto.fromObject(r.updateBinding[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.initializationBinding=[],s.updateBinding=[]),i.defaults&&(s.initialization=null,s.algorithm=null),r.initialization!=null&&r.hasOwnProperty("initialization")&&(s.initialization=d.onnx.GraphProto.toObject(r.initialization,i)),r.algorithm!=null&&r.hasOwnProperty("algorithm")&&(s.algorithm=d.onnx.GraphProto.toObject(r.algorithm,i)),r.initializationBinding&&r.initializationBinding.length){s.initializationBinding=[];for(var p=0;p<r.initializationBinding.length;++p)s.initializationBinding[p]=d.onnx.StringStringEntryProto.toObject(r.initializationBinding[p],i)}if(r.updateBinding&&r.updateBinding.length){s.updateBinding=[];for(var p=0;p<r.updateBinding.length;++p)s.updateBinding[p]=d.onnx.StringStringEntryProto.toObject(r.updateBinding[p],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TrainingInfoProto"},a})(),c.ModelProto=(function(){function a(r){if(this.opsetImport=[],this.metadataProps=[],this.trainingInfo=[],this.functions=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.irVersion=l.Long?l.Long.fromBits(0,0,!1):0,a.prototype.opsetImport=l.emptyArray,a.prototype.producerName="",a.prototype.producerVersion="",a.prototype.domain="",a.prototype.modelVersion=l.Long?l.Long.fromBits(0,0,!1):0,a.prototype.docString="",a.prototype.graph=null,a.prototype.metadataProps=l.emptyArray,a.prototype.trainingInfo=l.emptyArray,a.prototype.functions=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.irVersion!=null&&Object.hasOwnProperty.call(r,"irVersion")&&i.uint32(8).int64(r.irVersion),r.producerName!=null&&Object.hasOwnProperty.call(r,"producerName")&&i.uint32(18).string(r.producerName),r.producerVersion!=null&&Object.hasOwnProperty.call(r,"producerVersion")&&i.uint32(26).string(r.producerVersion),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(34).string(r.domain),r.modelVersion!=null&&Object.hasOwnProperty.call(r,"modelVersion")&&i.uint32(40).int64(r.modelVersion),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(50).string(r.docString),r.graph!=null&&Object.hasOwnProperty.call(r,"graph")&&d.onnx.GraphProto.encode(r.graph,i.uint32(58).fork()).ldelim(),r.opsetImport!=null&&r.opsetImport.length)for(var s=0;s<r.opsetImport.length;++s)d.onnx.OperatorSetIdProto.encode(r.opsetImport[s],i.uint32(66).fork()).ldelim();if(r.metadataProps!=null&&r.metadataProps.length)for(var s=0;s<r.metadataProps.length;++s)d.onnx.StringStringEntryProto.encode(r.metadataProps[s],i.uint32(114).fork()).ldelim();if(r.trainingInfo!=null&&r.trainingInfo.length)for(var s=0;s<r.trainingInfo.length;++s)d.onnx.TrainingInfoProto.encode(r.trainingInfo[s],i.uint32(162).fork()).ldelim();if(r.functions!=null&&r.functions.length)for(var s=0;s<r.functions.length;++s)d.onnx.FunctionProto.encode(r.functions[s],i.uint32(202).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.ModelProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.irVersion=r.int64();break}case 8:{p.opsetImport&&p.opsetImport.length||(p.opsetImport=[]),p.opsetImport.push(d.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 2:{p.producerName=r.string();break}case 3:{p.producerVersion=r.string();break}case 4:{p.domain=r.string();break}case 5:{p.modelVersion=r.int64();break}case 6:{p.docString=r.string();break}case 7:{p.graph=d.onnx.GraphProto.decode(r,r.uint32());break}case 14:{p.metadataProps&&p.metadataProps.length||(p.metadataProps=[]),p.metadataProps.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 20:{p.trainingInfo&&p.trainingInfo.length||(p.trainingInfo=[]),p.trainingInfo.push(d.onnx.TrainingInfoProto.decode(r,r.uint32()));break}case 25:{p.functions&&p.functions.length||(p.functions=[]),p.functions.push(d.onnx.FunctionProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&!l.isInteger(r.irVersion)&&!(r.irVersion&&l.isInteger(r.irVersion.low)&&l.isInteger(r.irVersion.high)))return"irVersion: integer|Long expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var i=0;i<r.opsetImport.length;++i){var s=d.onnx.OperatorSetIdProto.verify(r.opsetImport[i]);if(s)return"opsetImport."+s}}if(r.producerName!=null&&r.hasOwnProperty("producerName")&&!l.isString(r.producerName))return"producerName: string expected";if(r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&!l.isString(r.producerVersion))return"producerVersion: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain))return"domain: string expected";if(r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&!l.isInteger(r.modelVersion)&&!(r.modelVersion&&l.isInteger(r.modelVersion.low)&&l.isInteger(r.modelVersion.high)))return"modelVersion: integer|Long expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.graph!=null&&r.hasOwnProperty("graph")){var s=d.onnx.GraphProto.verify(r.graph);if(s)return"graph."+s}if(r.metadataProps!=null&&r.hasOwnProperty("metadataProps")){if(!Array.isArray(r.metadataProps))return"metadataProps: array expected";for(var i=0;i<r.metadataProps.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.metadataProps[i]);if(s)return"metadataProps."+s}}if(r.trainingInfo!=null&&r.hasOwnProperty("trainingInfo")){if(!Array.isArray(r.trainingInfo))return"trainingInfo: array expected";for(var i=0;i<r.trainingInfo.length;++i){var s=d.onnx.TrainingInfoProto.verify(r.trainingInfo[i]);if(s)return"trainingInfo."+s}}if(r.functions!=null&&r.hasOwnProperty("functions")){if(!Array.isArray(r.functions))return"functions: array expected";for(var i=0;i<r.functions.length;++i){var s=d.onnx.FunctionProto.verify(r.functions[i]);if(s)return"functions."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.ModelProto)return r;var i=new d.onnx.ModelProto;if(r.irVersion!=null&&(l.Long?(i.irVersion=l.Long.fromValue(r.irVersion)).unsigned=!1:typeof r.irVersion=="string"?i.irVersion=parseInt(r.irVersion,10):typeof r.irVersion=="number"?i.irVersion=r.irVersion:typeof r.irVersion=="object"&&(i.irVersion=new l.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber())),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.ModelProto.opsetImport: array expected");i.opsetImport=[];for(var s=0;s<r.opsetImport.length;++s){if(typeof r.opsetImport[s]!="object")throw TypeError(".onnx.ModelProto.opsetImport: object expected");i.opsetImport[s]=d.onnx.OperatorSetIdProto.fromObject(r.opsetImport[s])}}if(r.producerName!=null&&(i.producerName=String(r.producerName)),r.producerVersion!=null&&(i.producerVersion=String(r.producerVersion)),r.domain!=null&&(i.domain=String(r.domain)),r.modelVersion!=null&&(l.Long?(i.modelVersion=l.Long.fromValue(r.modelVersion)).unsigned=!1:typeof r.modelVersion=="string"?i.modelVersion=parseInt(r.modelVersion,10):typeof r.modelVersion=="number"?i.modelVersion=r.modelVersion:typeof r.modelVersion=="object"&&(i.modelVersion=new l.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber())),r.docString!=null&&(i.docString=String(r.docString)),r.graph!=null){if(typeof r.graph!="object")throw TypeError(".onnx.ModelProto.graph: object expected");i.graph=d.onnx.GraphProto.fromObject(r.graph)}if(r.metadataProps){if(!Array.isArray(r.metadataProps))throw TypeError(".onnx.ModelProto.metadataProps: array expected");i.metadataProps=[];for(var s=0;s<r.metadataProps.length;++s){if(typeof r.metadataProps[s]!="object")throw TypeError(".onnx.ModelProto.metadataProps: object expected");i.metadataProps[s]=d.onnx.StringStringEntryProto.fromObject(r.metadataProps[s])}}if(r.trainingInfo){if(!Array.isArray(r.trainingInfo))throw TypeError(".onnx.ModelProto.trainingInfo: array expected");i.trainingInfo=[];for(var s=0;s<r.trainingInfo.length;++s){if(typeof r.trainingInfo[s]!="object")throw TypeError(".onnx.ModelProto.trainingInfo: object expected");i.trainingInfo[s]=d.onnx.TrainingInfoProto.fromObject(r.trainingInfo[s])}}if(r.functions){if(!Array.isArray(r.functions))throw TypeError(".onnx.ModelProto.functions: array expected");i.functions=[];for(var s=0;s<r.functions.length;++s){if(typeof r.functions[s]!="object")throw TypeError(".onnx.ModelProto.functions: object expected");i.functions[s]=d.onnx.FunctionProto.fromObject(r.functions[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.opsetImport=[],s.metadataProps=[],s.trainingInfo=[],s.functions=[]),i.defaults){if(l.Long){var p=new l.Long(0,0,!1);s.irVersion=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.irVersion=i.longs===String?"0":0;if(s.producerName="",s.producerVersion="",s.domain="",l.Long){var p=new l.Long(0,0,!1);s.modelVersion=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.modelVersion=i.longs===String?"0":0;s.docString="",s.graph=null}if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&(typeof r.irVersion=="number"?s.irVersion=i.longs===String?String(r.irVersion):r.irVersion:s.irVersion=i.longs===String?l.Long.prototype.toString.call(r.irVersion):i.longs===Number?new l.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber():r.irVersion),r.producerName!=null&&r.hasOwnProperty("producerName")&&(s.producerName=r.producerName),r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&(s.producerVersion=r.producerVersion),r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&(typeof r.modelVersion=="number"?s.modelVersion=i.longs===String?String(r.modelVersion):r.modelVersion:s.modelVersion=i.longs===String?l.Long.prototype.toString.call(r.modelVersion):i.longs===Number?new l.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber():r.modelVersion),r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.graph!=null&&r.hasOwnProperty("graph")&&(s.graph=d.onnx.GraphProto.toObject(r.graph,i)),r.opsetImport&&r.opsetImport.length){s.opsetImport=[];for(var h=0;h<r.opsetImport.length;++h)s.opsetImport[h]=d.onnx.OperatorSetIdProto.toObject(r.opsetImport[h],i)}if(r.metadataProps&&r.metadataProps.length){s.metadataProps=[];for(var h=0;h<r.metadataProps.length;++h)s.metadataProps[h]=d.onnx.StringStringEntryProto.toObject(r.metadataProps[h],i)}if(r.trainingInfo&&r.trainingInfo.length){s.trainingInfo=[];for(var h=0;h<r.trainingInfo.length;++h)s.trainingInfo[h]=d.onnx.TrainingInfoProto.toObject(r.trainingInfo[h],i)}if(r.functions&&r.functions.length){s.functions=[];for(var h=0;h<r.functions.length;++h)s.functions[h]=d.onnx.FunctionProto.toObject(r.functions[h],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ModelProto"},a})(),c.StringStringEntryProto=(function(){function a(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.key="",a.prototype.value="",a.create=function(r){return new a(r)},a.encode=function(r,i){return i||(i=u.create()),r.key!=null&&Object.hasOwnProperty.call(r,"key")&&i.uint32(10).string(r.key),r.value!=null&&Object.hasOwnProperty.call(r,"value")&&i.uint32(18).string(r.value),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.StringStringEntryProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.key=r.string();break}case 2:{p.value=r.string();break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){return typeof r!="object"||r===null?"object expected":r.key!=null&&r.hasOwnProperty("key")&&!l.isString(r.key)?"key: string expected":r.value!=null&&r.hasOwnProperty("value")&&!l.isString(r.value)?"value: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.StringStringEntryProto)return r;var i=new d.onnx.StringStringEntryProto;return r.key!=null&&(i.key=String(r.key)),r.value!=null&&(i.value=String(r.value)),i},a.toObject=function(r,i){i||(i={});var s={};return i.defaults&&(s.key="",s.value=""),r.key!=null&&r.hasOwnProperty("key")&&(s.key=r.key),r.value!=null&&r.hasOwnProperty("value")&&(s.value=r.value),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.StringStringEntryProto"},a})(),c.TensorAnnotation=(function(){function a(r){if(this.quantParameterTensorNames=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.tensorName="",a.prototype.quantParameterTensorNames=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.tensorName!=null&&Object.hasOwnProperty.call(r,"tensorName")&&i.uint32(10).string(r.tensorName),r.quantParameterTensorNames!=null&&r.quantParameterTensorNames.length)for(var s=0;s<r.quantParameterTensorNames.length;++s)d.onnx.StringStringEntryProto.encode(r.quantParameterTensorNames[s],i.uint32(18).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TensorAnnotation;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.tensorName=r.string();break}case 2:{p.quantParameterTensorNames&&p.quantParameterTensorNames.length||(p.quantParameterTensorNames=[]),p.quantParameterTensorNames.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.tensorName!=null&&r.hasOwnProperty("tensorName")&&!l.isString(r.tensorName))return"tensorName: string expected";if(r.quantParameterTensorNames!=null&&r.hasOwnProperty("quantParameterTensorNames")){if(!Array.isArray(r.quantParameterTensorNames))return"quantParameterTensorNames: array expected";for(var i=0;i<r.quantParameterTensorNames.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.quantParameterTensorNames[i]);if(s)return"quantParameterTensorNames."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.TensorAnnotation)return r;var i=new d.onnx.TensorAnnotation;if(r.tensorName!=null&&(i.tensorName=String(r.tensorName)),r.quantParameterTensorNames){if(!Array.isArray(r.quantParameterTensorNames))throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: array expected");i.quantParameterTensorNames=[];for(var s=0;s<r.quantParameterTensorNames.length;++s){if(typeof r.quantParameterTensorNames[s]!="object")throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: object expected");i.quantParameterTensorNames[s]=d.onnx.StringStringEntryProto.fromObject(r.quantParameterTensorNames[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.quantParameterTensorNames=[]),i.defaults&&(s.tensorName=""),r.tensorName!=null&&r.hasOwnProperty("tensorName")&&(s.tensorName=r.tensorName),r.quantParameterTensorNames&&r.quantParameterTensorNames.length){s.quantParameterTensorNames=[];for(var p=0;p<r.quantParameterTensorNames.length;++p)s.quantParameterTensorNames[p]=d.onnx.StringStringEntryProto.toObject(r.quantParameterTensorNames[p],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorAnnotation"},a})(),c.GraphProto=(function(){function a(r){if(this.node=[],this.initializer=[],this.sparseInitializer=[],this.input=[],this.output=[],this.valueInfo=[],this.quantizationAnnotation=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.node=l.emptyArray,a.prototype.name="",a.prototype.initializer=l.emptyArray,a.prototype.sparseInitializer=l.emptyArray,a.prototype.docString="",a.prototype.input=l.emptyArray,a.prototype.output=l.emptyArray,a.prototype.valueInfo=l.emptyArray,a.prototype.quantizationAnnotation=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.node!=null&&r.node.length)for(var s=0;s<r.node.length;++s)d.onnx.NodeProto.encode(r.node[s],i.uint32(10).fork()).ldelim();if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(18).string(r.name),r.initializer!=null&&r.initializer.length)for(var s=0;s<r.initializer.length;++s)d.onnx.TensorProto.encode(r.initializer[s],i.uint32(42).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(82).string(r.docString),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)d.onnx.ValueInfoProto.encode(r.input[s],i.uint32(90).fork()).ldelim();if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)d.onnx.ValueInfoProto.encode(r.output[s],i.uint32(98).fork()).ldelim();if(r.valueInfo!=null&&r.valueInfo.length)for(var s=0;s<r.valueInfo.length;++s)d.onnx.ValueInfoProto.encode(r.valueInfo[s],i.uint32(106).fork()).ldelim();if(r.quantizationAnnotation!=null&&r.quantizationAnnotation.length)for(var s=0;s<r.quantizationAnnotation.length;++s)d.onnx.TensorAnnotation.encode(r.quantizationAnnotation[s],i.uint32(114).fork()).ldelim();if(r.sparseInitializer!=null&&r.sparseInitializer.length)for(var s=0;s<r.sparseInitializer.length;++s)d.onnx.SparseTensorProto.encode(r.sparseInitializer[s],i.uint32(122).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.GraphProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.node&&p.node.length||(p.node=[]),p.node.push(d.onnx.NodeProto.decode(r,r.uint32()));break}case 2:{p.name=r.string();break}case 5:{p.initializer&&p.initializer.length||(p.initializer=[]),p.initializer.push(d.onnx.TensorProto.decode(r,r.uint32()));break}case 15:{p.sparseInitializer&&p.sparseInitializer.length||(p.sparseInitializer=[]),p.sparseInitializer.push(d.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 10:{p.docString=r.string();break}case 11:{p.input&&p.input.length||(p.input=[]),p.input.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 12:{p.output&&p.output.length||(p.output=[]),p.output.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 13:{p.valueInfo&&p.valueInfo.length||(p.valueInfo=[]),p.valueInfo.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 14:{p.quantizationAnnotation&&p.quantizationAnnotation.length||(p.quantizationAnnotation=[]),p.quantizationAnnotation.push(d.onnx.TensorAnnotation.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var i=0;i<r.node.length;++i){var s=d.onnx.NodeProto.verify(r.node[i]);if(s)return"node."+s}}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.initializer!=null&&r.hasOwnProperty("initializer")){if(!Array.isArray(r.initializer))return"initializer: array expected";for(var i=0;i<r.initializer.length;++i){var s=d.onnx.TensorProto.verify(r.initializer[i]);if(s)return"initializer."+s}}if(r.sparseInitializer!=null&&r.hasOwnProperty("sparseInitializer")){if(!Array.isArray(r.sparseInitializer))return"sparseInitializer: array expected";for(var i=0;i<r.sparseInitializer.length;++i){var s=d.onnx.SparseTensorProto.verify(r.sparseInitializer[i]);if(s)return"sparseInitializer."+s}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i){var s=d.onnx.ValueInfoProto.verify(r.input[i]);if(s)return"input."+s}}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i){var s=d.onnx.ValueInfoProto.verify(r.output[i]);if(s)return"output."+s}}if(r.valueInfo!=null&&r.hasOwnProperty("valueInfo")){if(!Array.isArray(r.valueInfo))return"valueInfo: array expected";for(var i=0;i<r.valueInfo.length;++i){var s=d.onnx.ValueInfoProto.verify(r.valueInfo[i]);if(s)return"valueInfo."+s}}if(r.quantizationAnnotation!=null&&r.hasOwnProperty("quantizationAnnotation")){if(!Array.isArray(r.quantizationAnnotation))return"quantizationAnnotation: array expected";for(var i=0;i<r.quantizationAnnotation.length;++i){var s=d.onnx.TensorAnnotation.verify(r.quantizationAnnotation[i]);if(s)return"quantizationAnnotation."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.GraphProto)return r;var i=new d.onnx.GraphProto;if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.GraphProto.node: array expected");i.node=[];for(var s=0;s<r.node.length;++s){if(typeof r.node[s]!="object")throw TypeError(".onnx.GraphProto.node: object expected");i.node[s]=d.onnx.NodeProto.fromObject(r.node[s])}}if(r.name!=null&&(i.name=String(r.name)),r.initializer){if(!Array.isArray(r.initializer))throw TypeError(".onnx.GraphProto.initializer: array expected");i.initializer=[];for(var s=0;s<r.initializer.length;++s){if(typeof r.initializer[s]!="object")throw TypeError(".onnx.GraphProto.initializer: object expected");i.initializer[s]=d.onnx.TensorProto.fromObject(r.initializer[s])}}if(r.sparseInitializer){if(!Array.isArray(r.sparseInitializer))throw TypeError(".onnx.GraphProto.sparseInitializer: array expected");i.sparseInitializer=[];for(var s=0;s<r.sparseInitializer.length;++s){if(typeof r.sparseInitializer[s]!="object")throw TypeError(".onnx.GraphProto.sparseInitializer: object expected");i.sparseInitializer[s]=d.onnx.SparseTensorProto.fromObject(r.sparseInitializer[s])}}if(r.docString!=null&&(i.docString=String(r.docString)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.GraphProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s){if(typeof r.input[s]!="object")throw TypeError(".onnx.GraphProto.input: object expected");i.input[s]=d.onnx.ValueInfoProto.fromObject(r.input[s])}}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.GraphProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s){if(typeof r.output[s]!="object")throw TypeError(".onnx.GraphProto.output: object expected");i.output[s]=d.onnx.ValueInfoProto.fromObject(r.output[s])}}if(r.valueInfo){if(!Array.isArray(r.valueInfo))throw TypeError(".onnx.GraphProto.valueInfo: array expected");i.valueInfo=[];for(var s=0;s<r.valueInfo.length;++s){if(typeof r.valueInfo[s]!="object")throw TypeError(".onnx.GraphProto.valueInfo: object expected");i.valueInfo[s]=d.onnx.ValueInfoProto.fromObject(r.valueInfo[s])}}if(r.quantizationAnnotation){if(!Array.isArray(r.quantizationAnnotation))throw TypeError(".onnx.GraphProto.quantizationAnnotation: array expected");i.quantizationAnnotation=[];for(var s=0;s<r.quantizationAnnotation.length;++s){if(typeof r.quantizationAnnotation[s]!="object")throw TypeError(".onnx.GraphProto.quantizationAnnotation: object expected");i.quantizationAnnotation[s]=d.onnx.TensorAnnotation.fromObject(r.quantizationAnnotation[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.node=[],s.initializer=[],s.input=[],s.output=[],s.valueInfo=[],s.quantizationAnnotation=[],s.sparseInitializer=[]),i.defaults&&(s.name="",s.docString=""),r.node&&r.node.length){s.node=[];for(var p=0;p<r.node.length;++p)s.node[p]=d.onnx.NodeProto.toObject(r.node[p],i)}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.initializer&&r.initializer.length){s.initializer=[];for(var p=0;p<r.initializer.length;++p)s.initializer[p]=d.onnx.TensorProto.toObject(r.initializer[p],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.input&&r.input.length){s.input=[];for(var p=0;p<r.input.length;++p)s.input[p]=d.onnx.ValueInfoProto.toObject(r.input[p],i)}if(r.output&&r.output.length){s.output=[];for(var p=0;p<r.output.length;++p)s.output[p]=d.onnx.ValueInfoProto.toObject(r.output[p],i)}if(r.valueInfo&&r.valueInfo.length){s.valueInfo=[];for(var p=0;p<r.valueInfo.length;++p)s.valueInfo[p]=d.onnx.ValueInfoProto.toObject(r.valueInfo[p],i)}if(r.quantizationAnnotation&&r.quantizationAnnotation.length){s.quantizationAnnotation=[];for(var p=0;p<r.quantizationAnnotation.length;++p)s.quantizationAnnotation[p]=d.onnx.TensorAnnotation.toObject(r.quantizationAnnotation[p],i)}if(r.sparseInitializer&&r.sparseInitializer.length){s.sparseInitializer=[];for(var p=0;p<r.sparseInitializer.length;++p)s.sparseInitializer[p]=d.onnx.SparseTensorProto.toObject(r.sparseInitializer[p],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.GraphProto"},a})(),c.TensorProto=(function(){function a(r){if(this.dims=[],this.floatData=[],this.int32Data=[],this.stringData=[],this.int64Data=[],this.externalData=[],this.doubleData=[],this.uint64Data=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.dims=l.emptyArray,a.prototype.dataType=0,a.prototype.segment=null,a.prototype.floatData=l.emptyArray,a.prototype.int32Data=l.emptyArray,a.prototype.stringData=l.emptyArray,a.prototype.int64Data=l.emptyArray,a.prototype.name="",a.prototype.docString="",a.prototype.rawData=l.newBuffer([]),a.prototype.externalData=l.emptyArray,a.prototype.dataLocation=0,a.prototype.doubleData=l.emptyArray,a.prototype.uint64Data=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.dims!=null&&r.dims.length){i.uint32(10).fork();for(var s=0;s<r.dims.length;++s)i.int64(r.dims[s]);i.ldelim()}if(r.dataType!=null&&Object.hasOwnProperty.call(r,"dataType")&&i.uint32(16).int32(r.dataType),r.segment!=null&&Object.hasOwnProperty.call(r,"segment")&&d.onnx.TensorProto.Segment.encode(r.segment,i.uint32(26).fork()).ldelim(),r.floatData!=null&&r.floatData.length){i.uint32(34).fork();for(var s=0;s<r.floatData.length;++s)i.float(r.floatData[s]);i.ldelim()}if(r.int32Data!=null&&r.int32Data.length){i.uint32(42).fork();for(var s=0;s<r.int32Data.length;++s)i.int32(r.int32Data[s]);i.ldelim()}if(r.stringData!=null&&r.stringData.length)for(var s=0;s<r.stringData.length;++s)i.uint32(50).bytes(r.stringData[s]);if(r.int64Data!=null&&r.int64Data.length){i.uint32(58).fork();for(var s=0;s<r.int64Data.length;++s)i.int64(r.int64Data[s]);i.ldelim()}if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(66).string(r.name),r.rawData!=null&&Object.hasOwnProperty.call(r,"rawData")&&i.uint32(74).bytes(r.rawData),r.doubleData!=null&&r.doubleData.length){i.uint32(82).fork();for(var s=0;s<r.doubleData.length;++s)i.double(r.doubleData[s]);i.ldelim()}if(r.uint64Data!=null&&r.uint64Data.length){i.uint32(90).fork();for(var s=0;s<r.uint64Data.length;++s)i.uint64(r.uint64Data[s]);i.ldelim()}if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(98).string(r.docString),r.externalData!=null&&r.externalData.length)for(var s=0;s<r.externalData.length;++s)d.onnx.StringStringEntryProto.encode(r.externalData[s],i.uint32(106).fork()).ldelim();return r.dataLocation!=null&&Object.hasOwnProperty.call(r,"dataLocation")&&i.uint32(112).int32(r.dataLocation),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TensorProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{if(p.dims&&p.dims.length||(p.dims=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.dims.push(r.int64());else p.dims.push(r.int64());break}case 2:{p.dataType=r.int32();break}case 3:{p.segment=d.onnx.TensorProto.Segment.decode(r,r.uint32());break}case 4:{if(p.floatData&&p.floatData.length||(p.floatData=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.floatData.push(r.float());else p.floatData.push(r.float());break}case 5:{if(p.int32Data&&p.int32Data.length||(p.int32Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.int32Data.push(r.int32());else p.int32Data.push(r.int32());break}case 6:{p.stringData&&p.stringData.length||(p.stringData=[]),p.stringData.push(r.bytes());break}case 7:{if(p.int64Data&&p.int64Data.length||(p.int64Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.int64Data.push(r.int64());else p.int64Data.push(r.int64());break}case 8:{p.name=r.string();break}case 12:{p.docString=r.string();break}case 9:{p.rawData=r.bytes();break}case 13:{p.externalData&&p.externalData.length||(p.externalData=[]),p.externalData.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 14:{p.dataLocation=r.int32();break}case 10:{if(p.doubleData&&p.doubleData.length||(p.doubleData=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.doubleData.push(r.double());else p.doubleData.push(r.double());break}case 11:{if(p.uint64Data&&p.uint64Data.length||(p.uint64Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.uint64Data.push(r.uint64());else p.uint64Data.push(r.uint64());break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var i=0;i<r.dims.length;++i)if(!l.isInteger(r.dims[i])&&!(r.dims[i]&&l.isInteger(r.dims[i].low)&&l.isInteger(r.dims[i].high)))return"dims: integer|Long[] expected"}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&!l.isInteger(r.dataType))return"dataType: integer expected";if(r.segment!=null&&r.hasOwnProperty("segment")){var s=d.onnx.TensorProto.Segment.verify(r.segment);if(s)return"segment."+s}if(r.floatData!=null&&r.hasOwnProperty("floatData")){if(!Array.isArray(r.floatData))return"floatData: array expected";for(var i=0;i<r.floatData.length;++i)if(typeof r.floatData[i]!="number")return"floatData: number[] expected"}if(r.int32Data!=null&&r.hasOwnProperty("int32Data")){if(!Array.isArray(r.int32Data))return"int32Data: array expected";for(var i=0;i<r.int32Data.length;++i)if(!l.isInteger(r.int32Data[i]))return"int32Data: integer[] expected"}if(r.stringData!=null&&r.hasOwnProperty("stringData")){if(!Array.isArray(r.stringData))return"stringData: array expected";for(var i=0;i<r.stringData.length;++i)if(!(r.stringData[i]&&typeof r.stringData[i].length=="number"||l.isString(r.stringData[i])))return"stringData: buffer[] expected"}if(r.int64Data!=null&&r.hasOwnProperty("int64Data")){if(!Array.isArray(r.int64Data))return"int64Data: array expected";for(var i=0;i<r.int64Data.length;++i)if(!l.isInteger(r.int64Data[i])&&!(r.int64Data[i]&&l.isInteger(r.int64Data[i].low)&&l.isInteger(r.int64Data[i].high)))return"int64Data: integer|Long[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.rawData!=null&&r.hasOwnProperty("rawData")&&!(r.rawData&&typeof r.rawData.length=="number"||l.isString(r.rawData)))return"rawData: buffer expected";if(r.externalData!=null&&r.hasOwnProperty("externalData")){if(!Array.isArray(r.externalData))return"externalData: array expected";for(var i=0;i<r.externalData.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.externalData[i]);if(s)return"externalData."+s}}if(r.dataLocation!=null&&r.hasOwnProperty("dataLocation"))switch(r.dataLocation){default:return"dataLocation: enum value expected";case 0:case 1:break}if(r.doubleData!=null&&r.hasOwnProperty("doubleData")){if(!Array.isArray(r.doubleData))return"doubleData: array expected";for(var i=0;i<r.doubleData.length;++i)if(typeof r.doubleData[i]!="number")return"doubleData: number[] expected"}if(r.uint64Data!=null&&r.hasOwnProperty("uint64Data")){if(!Array.isArray(r.uint64Data))return"uint64Data: array expected";for(var i=0;i<r.uint64Data.length;++i)if(!l.isInteger(r.uint64Data[i])&&!(r.uint64Data[i]&&l.isInteger(r.uint64Data[i].low)&&l.isInteger(r.uint64Data[i].high)))return"uint64Data: integer|Long[] expected"}return null},a.fromObject=function(r){if(r instanceof d.onnx.TensorProto)return r;var i=new d.onnx.TensorProto;if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.TensorProto.dims: array expected");i.dims=[];for(var s=0;s<r.dims.length;++s)l.Long?(i.dims[s]=l.Long.fromValue(r.dims[s])).unsigned=!1:typeof r.dims[s]=="string"?i.dims[s]=parseInt(r.dims[s],10):typeof r.dims[s]=="number"?i.dims[s]=r.dims[s]:typeof r.dims[s]=="object"&&(i.dims[s]=new l.LongBits(r.dims[s].low>>>0,r.dims[s].high>>>0).toNumber())}if(r.dataType!=null&&(i.dataType=r.dataType|0),r.segment!=null){if(typeof r.segment!="object")throw TypeError(".onnx.TensorProto.segment: object expected");i.segment=d.onnx.TensorProto.Segment.fromObject(r.segment)}if(r.floatData){if(!Array.isArray(r.floatData))throw TypeError(".onnx.TensorProto.floatData: array expected");i.floatData=[];for(var s=0;s<r.floatData.length;++s)i.floatData[s]=Number(r.floatData[s])}if(r.int32Data){if(!Array.isArray(r.int32Data))throw TypeError(".onnx.TensorProto.int32Data: array expected");i.int32Data=[];for(var s=0;s<r.int32Data.length;++s)i.int32Data[s]=r.int32Data[s]|0}if(r.stringData){if(!Array.isArray(r.stringData))throw TypeError(".onnx.TensorProto.stringData: array expected");i.stringData=[];for(var s=0;s<r.stringData.length;++s)typeof r.stringData[s]=="string"?l.base64.decode(r.stringData[s],i.stringData[s]=l.newBuffer(l.base64.length(r.stringData[s])),0):r.stringData[s].length>=0&&(i.stringData[s]=r.stringData[s])}if(r.int64Data){if(!Array.isArray(r.int64Data))throw TypeError(".onnx.TensorProto.int64Data: array expected");i.int64Data=[];for(var s=0;s<r.int64Data.length;++s)l.Long?(i.int64Data[s]=l.Long.fromValue(r.int64Data[s])).unsigned=!1:typeof r.int64Data[s]=="string"?i.int64Data[s]=parseInt(r.int64Data[s],10):typeof r.int64Data[s]=="number"?i.int64Data[s]=r.int64Data[s]:typeof r.int64Data[s]=="object"&&(i.int64Data[s]=new l.LongBits(r.int64Data[s].low>>>0,r.int64Data[s].high>>>0).toNumber())}if(r.name!=null&&(i.name=String(r.name)),r.docString!=null&&(i.docString=String(r.docString)),r.rawData!=null&&(typeof r.rawData=="string"?l.base64.decode(r.rawData,i.rawData=l.newBuffer(l.base64.length(r.rawData)),0):r.rawData.length>=0&&(i.rawData=r.rawData)),r.externalData){if(!Array.isArray(r.externalData))throw TypeError(".onnx.TensorProto.externalData: array expected");i.externalData=[];for(var s=0;s<r.externalData.length;++s){if(typeof r.externalData[s]!="object")throw TypeError(".onnx.TensorProto.externalData: object expected");i.externalData[s]=d.onnx.StringStringEntryProto.fromObject(r.externalData[s])}}switch(r.dataLocation){default:if(typeof r.dataLocation=="number"){i.dataLocation=r.dataLocation;break}break;case"DEFAULT":case 0:i.dataLocation=0;break;case"EXTERNAL":case 1:i.dataLocation=1;break}if(r.doubleData){if(!Array.isArray(r.doubleData))throw TypeError(".onnx.TensorProto.doubleData: array expected");i.doubleData=[];for(var s=0;s<r.doubleData.length;++s)i.doubleData[s]=Number(r.doubleData[s])}if(r.uint64Data){if(!Array.isArray(r.uint64Data))throw TypeError(".onnx.TensorProto.uint64Data: array expected");i.uint64Data=[];for(var s=0;s<r.uint64Data.length;++s)l.Long?(i.uint64Data[s]=l.Long.fromValue(r.uint64Data[s])).unsigned=!0:typeof r.uint64Data[s]=="string"?i.uint64Data[s]=parseInt(r.uint64Data[s],10):typeof r.uint64Data[s]=="number"?i.uint64Data[s]=r.uint64Data[s]:typeof r.uint64Data[s]=="object"&&(i.uint64Data[s]=new l.LongBits(r.uint64Data[s].low>>>0,r.uint64Data[s].high>>>0).toNumber(!0))}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dims=[],s.floatData=[],s.int32Data=[],s.stringData=[],s.int64Data=[],s.doubleData=[],s.uint64Data=[],s.externalData=[]),i.defaults&&(s.dataType=0,s.segment=null,s.name="",i.bytes===String?s.rawData="":(s.rawData=[],i.bytes!==Array&&(s.rawData=l.newBuffer(s.rawData))),s.docString="",s.dataLocation=i.enums===String?"DEFAULT":0),r.dims&&r.dims.length){s.dims=[];for(var p=0;p<r.dims.length;++p)typeof r.dims[p]=="number"?s.dims[p]=i.longs===String?String(r.dims[p]):r.dims[p]:s.dims[p]=i.longs===String?l.Long.prototype.toString.call(r.dims[p]):i.longs===Number?new l.LongBits(r.dims[p].low>>>0,r.dims[p].high>>>0).toNumber():r.dims[p]}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&(s.dataType=r.dataType),r.segment!=null&&r.hasOwnProperty("segment")&&(s.segment=d.onnx.TensorProto.Segment.toObject(r.segment,i)),r.floatData&&r.floatData.length){s.floatData=[];for(var p=0;p<r.floatData.length;++p)s.floatData[p]=i.json&&!isFinite(r.floatData[p])?String(r.floatData[p]):r.floatData[p]}if(r.int32Data&&r.int32Data.length){s.int32Data=[];for(var p=0;p<r.int32Data.length;++p)s.int32Data[p]=r.int32Data[p]}if(r.stringData&&r.stringData.length){s.stringData=[];for(var p=0;p<r.stringData.length;++p)s.stringData[p]=i.bytes===String?l.base64.encode(r.stringData[p],0,r.stringData[p].length):i.bytes===Array?Array.prototype.slice.call(r.stringData[p]):r.stringData[p]}if(r.int64Data&&r.int64Data.length){s.int64Data=[];for(var p=0;p<r.int64Data.length;++p)typeof r.int64Data[p]=="number"?s.int64Data[p]=i.longs===String?String(r.int64Data[p]):r.int64Data[p]:s.int64Data[p]=i.longs===String?l.Long.prototype.toString.call(r.int64Data[p]):i.longs===Number?new l.LongBits(r.int64Data[p].low>>>0,r.int64Data[p].high>>>0).toNumber():r.int64Data[p]}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.rawData!=null&&r.hasOwnProperty("rawData")&&(s.rawData=i.bytes===String?l.base64.encode(r.rawData,0,r.rawData.length):i.bytes===Array?Array.prototype.slice.call(r.rawData):r.rawData),r.doubleData&&r.doubleData.length){s.doubleData=[];for(var p=0;p<r.doubleData.length;++p)s.doubleData[p]=i.json&&!isFinite(r.doubleData[p])?String(r.doubleData[p]):r.doubleData[p]}if(r.uint64Data&&r.uint64Data.length){s.uint64Data=[];for(var p=0;p<r.uint64Data.length;++p)typeof r.uint64Data[p]=="number"?s.uint64Data[p]=i.longs===String?String(r.uint64Data[p]):r.uint64Data[p]:s.uint64Data[p]=i.longs===String?l.Long.prototype.toString.call(r.uint64Data[p]):i.longs===Number?new l.LongBits(r.uint64Data[p].low>>>0,r.uint64Data[p].high>>>0).toNumber(!0):r.uint64Data[p]}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.externalData&&r.externalData.length){s.externalData=[];for(var p=0;p<r.externalData.length;++p)s.externalData[p]=d.onnx.StringStringEntryProto.toObject(r.externalData[p],i)}return r.dataLocation!=null&&r.hasOwnProperty("dataLocation")&&(s.dataLocation=i.enums===String?d.onnx.TensorProto.DataLocation[r.dataLocation]===void 0?r.dataLocation:d.onnx.TensorProto.DataLocation[r.dataLocation]:r.dataLocation),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorProto"},a.DataType=(function(){var r={},i=Object.create(r);return i[r[0]="UNDEFINED"]=0,i[r[1]="FLOAT"]=1,i[r[2]="UINT8"]=2,i[r[3]="INT8"]=3,i[r[4]="UINT16"]=4,i[r[5]="INT16"]=5,i[r[6]="INT32"]=6,i[r[7]="INT64"]=7,i[r[8]="STRING"]=8,i[r[9]="BOOL"]=9,i[r[10]="FLOAT16"]=10,i[r[11]="DOUBLE"]=11,i[r[12]="UINT32"]=12,i[r[13]="UINT64"]=13,i[r[14]="COMPLEX64"]=14,i[r[15]="COMPLEX128"]=15,i[r[16]="BFLOAT16"]=16,i[r[17]="FLOAT8E4M3FN"]=17,i[r[18]="FLOAT8E4M3FNUZ"]=18,i[r[19]="FLOAT8E5M2"]=19,i[r[20]="FLOAT8E5M2FNUZ"]=20,i})(),a.Segment=(function(){function r(i){if(i)for(var s=Object.keys(i),p=0;p<s.length;++p)i[s[p]]!=null&&(this[s[p]]=i[s[p]])}return r.prototype.begin=l.Long?l.Long.fromBits(0,0,!1):0,r.prototype.end=l.Long?l.Long.fromBits(0,0,!1):0,r.create=function(i){return new r(i)},r.encode=function(i,s){return s||(s=u.create()),i.begin!=null&&Object.hasOwnProperty.call(i,"begin")&&s.uint32(8).int64(i.begin),i.end!=null&&Object.hasOwnProperty.call(i,"end")&&s.uint32(16).int64(i.end),s},r.encodeDelimited=function(i,s){return this.encode(i,s).ldelim()},r.decode=function(i,s){i instanceof o||(i=o.create(i));for(var p=s===void 0?i.len:i.pos+s,h=new d.onnx.TensorProto.Segment;i.pos<p;){var m=i.uint32();switch(m>>>3){case 1:{h.begin=i.int64();break}case 2:{h.end=i.int64();break}default:i.skipType(m&7);break}}return h},r.decodeDelimited=function(i){return i instanceof o||(i=new o(i)),this.decode(i,i.uint32())},r.verify=function(i){return typeof i!="object"||i===null?"object expected":i.begin!=null&&i.hasOwnProperty("begin")&&!l.isInteger(i.begin)&&!(i.begin&&l.isInteger(i.begin.low)&&l.isInteger(i.begin.high))?"begin: integer|Long expected":i.end!=null&&i.hasOwnProperty("end")&&!l.isInteger(i.end)&&!(i.end&&l.isInteger(i.end.low)&&l.isInteger(i.end.high))?"end: integer|Long expected":null},r.fromObject=function(i){if(i instanceof d.onnx.TensorProto.Segment)return i;var s=new d.onnx.TensorProto.Segment;return i.begin!=null&&(l.Long?(s.begin=l.Long.fromValue(i.begin)).unsigned=!1:typeof i.begin=="string"?s.begin=parseInt(i.begin,10):typeof i.begin=="number"?s.begin=i.begin:typeof i.begin=="object"&&(s.begin=new l.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber())),i.end!=null&&(l.Long?(s.end=l.Long.fromValue(i.end)).unsigned=!1:typeof i.end=="string"?s.end=parseInt(i.end,10):typeof i.end=="number"?s.end=i.end:typeof i.end=="object"&&(s.end=new l.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber())),s},r.toObject=function(i,s){s||(s={});var p={};if(s.defaults){if(l.Long){var h=new l.Long(0,0,!1);p.begin=s.longs===String?h.toString():s.longs===Number?h.toNumber():h}else p.begin=s.longs===String?"0":0;if(l.Long){var h=new l.Long(0,0,!1);p.end=s.longs===String?h.toString():s.longs===Number?h.toNumber():h}else p.end=s.longs===String?"0":0}return i.begin!=null&&i.hasOwnProperty("begin")&&(typeof i.begin=="number"?p.begin=s.longs===String?String(i.begin):i.begin:p.begin=s.longs===String?l.Long.prototype.toString.call(i.begin):s.longs===Number?new l.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber():i.begin),i.end!=null&&i.hasOwnProperty("end")&&(typeof i.end=="number"?p.end=s.longs===String?String(i.end):i.end:p.end=s.longs===String?l.Long.prototype.toString.call(i.end):s.longs===Number?new l.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber():i.end),p},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TensorProto.Segment"},r})(),a.DataLocation=(function(){var r={},i=Object.create(r);return i[r[0]="DEFAULT"]=0,i[r[1]="EXTERNAL"]=1,i})(),a})(),c.SparseTensorProto=(function(){function a(r){if(this.dims=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.values=null,a.prototype.indices=null,a.prototype.dims=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.values!=null&&Object.hasOwnProperty.call(r,"values")&&d.onnx.TensorProto.encode(r.values,i.uint32(10).fork()).ldelim(),r.indices!=null&&Object.hasOwnProperty.call(r,"indices")&&d.onnx.TensorProto.encode(r.indices,i.uint32(18).fork()).ldelim(),r.dims!=null&&r.dims.length){i.uint32(26).fork();for(var s=0;s<r.dims.length;++s)i.int64(r.dims[s]);i.ldelim()}return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.SparseTensorProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.values=d.onnx.TensorProto.decode(r,r.uint32());break}case 2:{p.indices=d.onnx.TensorProto.decode(r,r.uint32());break}case 3:{if(p.dims&&p.dims.length||(p.dims=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.dims.push(r.int64());else p.dims.push(r.int64());break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.values!=null&&r.hasOwnProperty("values")){var i=d.onnx.TensorProto.verify(r.values);if(i)return"values."+i}if(r.indices!=null&&r.hasOwnProperty("indices")){var i=d.onnx.TensorProto.verify(r.indices);if(i)return"indices."+i}if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var s=0;s<r.dims.length;++s)if(!l.isInteger(r.dims[s])&&!(r.dims[s]&&l.isInteger(r.dims[s].low)&&l.isInteger(r.dims[s].high)))return"dims: integer|Long[] expected"}return null},a.fromObject=function(r){if(r instanceof d.onnx.SparseTensorProto)return r;var i=new d.onnx.SparseTensorProto;if(r.values!=null){if(typeof r.values!="object")throw TypeError(".onnx.SparseTensorProto.values: object expected");i.values=d.onnx.TensorProto.fromObject(r.values)}if(r.indices!=null){if(typeof r.indices!="object")throw TypeError(".onnx.SparseTensorProto.indices: object expected");i.indices=d.onnx.TensorProto.fromObject(r.indices)}if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.SparseTensorProto.dims: array expected");i.dims=[];for(var s=0;s<r.dims.length;++s)l.Long?(i.dims[s]=l.Long.fromValue(r.dims[s])).unsigned=!1:typeof r.dims[s]=="string"?i.dims[s]=parseInt(r.dims[s],10):typeof r.dims[s]=="number"?i.dims[s]=r.dims[s]:typeof r.dims[s]=="object"&&(i.dims[s]=new l.LongBits(r.dims[s].low>>>0,r.dims[s].high>>>0).toNumber())}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dims=[]),i.defaults&&(s.values=null,s.indices=null),r.values!=null&&r.hasOwnProperty("values")&&(s.values=d.onnx.TensorProto.toObject(r.values,i)),r.indices!=null&&r.hasOwnProperty("indices")&&(s.indices=d.onnx.TensorProto.toObject(r.indices,i)),r.dims&&r.dims.length){s.dims=[];for(var p=0;p<r.dims.length;++p)typeof r.dims[p]=="number"?s.dims[p]=i.longs===String?String(r.dims[p]):r.dims[p]:s.dims[p]=i.longs===String?l.Long.prototype.toString.call(r.dims[p]):i.longs===Number?new l.LongBits(r.dims[p].low>>>0,r.dims[p].high>>>0).toNumber():r.dims[p]}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.SparseTensorProto"},a})(),c.TensorShapeProto=(function(){function a(r){if(this.dim=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.dim=l.emptyArray,a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.dim!=null&&r.dim.length)for(var s=0;s<r.dim.length;++s)d.onnx.TensorShapeProto.Dimension.encode(r.dim[s],i.uint32(10).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TensorShapeProto;r.pos<s;){var h=r.uint32();h>>>3===1?(p.dim&&p.dim.length||(p.dim=[]),p.dim.push(d.onnx.TensorShapeProto.Dimension.decode(r,r.uint32()))):r.skipType(h&7)}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dim!=null&&r.hasOwnProperty("dim")){if(!Array.isArray(r.dim))return"dim: array expected";for(var i=0;i<r.dim.length;++i){var s=d.onnx.TensorShapeProto.Dimension.verify(r.dim[i]);if(s)return"dim."+s}}return null},a.fromObject=function(r){if(r instanceof d.onnx.TensorShapeProto)return r;var i=new d.onnx.TensorShapeProto;if(r.dim){if(!Array.isArray(r.dim))throw TypeError(".onnx.TensorShapeProto.dim: array expected");i.dim=[];for(var s=0;s<r.dim.length;++s){if(typeof r.dim[s]!="object")throw TypeError(".onnx.TensorShapeProto.dim: object expected");i.dim[s]=d.onnx.TensorShapeProto.Dimension.fromObject(r.dim[s])}}return i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dim=[]),r.dim&&r.dim.length){s.dim=[];for(var p=0;p<r.dim.length;++p)s.dim[p]=d.onnx.TensorShapeProto.Dimension.toObject(r.dim[p],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorShapeProto"},a.Dimension=(function(){function r(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}r.prototype.dimValue=null,r.prototype.dimParam=null,r.prototype.denotation="";var i;return Object.defineProperty(r.prototype,"value",{get:l.oneOfGetter(i=["dimValue","dimParam"]),set:l.oneOfSetter(i)}),r.create=function(s){return new r(s)},r.encode=function(s,p){return p||(p=u.create()),s.dimValue!=null&&Object.hasOwnProperty.call(s,"dimValue")&&p.uint32(8).int64(s.dimValue),s.dimParam!=null&&Object.hasOwnProperty.call(s,"dimParam")&&p.uint32(18).string(s.dimParam),s.denotation!=null&&Object.hasOwnProperty.call(s,"denotation")&&p.uint32(26).string(s.denotation),p},r.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},r.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TensorShapeProto.Dimension;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.dimValue=s.int64();break}case 2:{m.dimParam=s.string();break}case 3:{m.denotation=s.string();break}default:s.skipType(b&7);break}}return m},r.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},r.verify=function(s){if(typeof s!="object"||s===null)return"object expected";var p={};if(s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(p.value=1,!l.isInteger(s.dimValue)&&!(s.dimValue&&l.isInteger(s.dimValue.low)&&l.isInteger(s.dimValue.high))))return"dimValue: integer|Long expected";if(s.dimParam!=null&&s.hasOwnProperty("dimParam")){if(p.value===1)return"value: multiple values";if(p.value=1,!l.isString(s.dimParam))return"dimParam: string expected"}return s.denotation!=null&&s.hasOwnProperty("denotation")&&!l.isString(s.denotation)?"denotation: string expected":null},r.fromObject=function(s){if(s instanceof d.onnx.TensorShapeProto.Dimension)return s;var p=new d.onnx.TensorShapeProto.Dimension;return s.dimValue!=null&&(l.Long?(p.dimValue=l.Long.fromValue(s.dimValue)).unsigned=!1:typeof s.dimValue=="string"?p.dimValue=parseInt(s.dimValue,10):typeof s.dimValue=="number"?p.dimValue=s.dimValue:typeof s.dimValue=="object"&&(p.dimValue=new l.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber())),s.dimParam!=null&&(p.dimParam=String(s.dimParam)),s.denotation!=null&&(p.denotation=String(s.denotation)),p},r.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.denotation=""),s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(typeof s.dimValue=="number"?h.dimValue=p.longs===String?String(s.dimValue):s.dimValue:h.dimValue=p.longs===String?l.Long.prototype.toString.call(s.dimValue):p.longs===Number?new l.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber():s.dimValue,p.oneofs&&(h.value="dimValue")),s.dimParam!=null&&s.hasOwnProperty("dimParam")&&(h.dimParam=s.dimParam,p.oneofs&&(h.value="dimParam")),s.denotation!=null&&s.hasOwnProperty("denotation")&&(h.denotation=s.denotation),h},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TensorShapeProto.Dimension"},r})(),a})(),c.TypeProto=(function(){function a(i){if(i)for(var s=Object.keys(i),p=0;p<s.length;++p)i[s[p]]!=null&&(this[s[p]]=i[s[p]])}a.prototype.tensorType=null,a.prototype.sequenceType=null,a.prototype.mapType=null,a.prototype.optionalType=null,a.prototype.sparseTensorType=null,a.prototype.denotation="";var r;return Object.defineProperty(a.prototype,"value",{get:l.oneOfGetter(r=["tensorType","sequenceType","mapType","optionalType","sparseTensorType"]),set:l.oneOfSetter(r)}),a.create=function(i){return new a(i)},a.encode=function(i,s){return s||(s=u.create()),i.tensorType!=null&&Object.hasOwnProperty.call(i,"tensorType")&&d.onnx.TypeProto.Tensor.encode(i.tensorType,s.uint32(10).fork()).ldelim(),i.sequenceType!=null&&Object.hasOwnProperty.call(i,"sequenceType")&&d.onnx.TypeProto.Sequence.encode(i.sequenceType,s.uint32(34).fork()).ldelim(),i.mapType!=null&&Object.hasOwnProperty.call(i,"mapType")&&d.onnx.TypeProto.Map.encode(i.mapType,s.uint32(42).fork()).ldelim(),i.denotation!=null&&Object.hasOwnProperty.call(i,"denotation")&&s.uint32(50).string(i.denotation),i.sparseTensorType!=null&&Object.hasOwnProperty.call(i,"sparseTensorType")&&d.onnx.TypeProto.SparseTensor.encode(i.sparseTensorType,s.uint32(66).fork()).ldelim(),i.optionalType!=null&&Object.hasOwnProperty.call(i,"optionalType")&&d.onnx.TypeProto.Optional.encode(i.optionalType,s.uint32(74).fork()).ldelim(),s},a.encodeDelimited=function(i,s){return this.encode(i,s).ldelim()},a.decode=function(i,s){i instanceof o||(i=o.create(i));for(var p=s===void 0?i.len:i.pos+s,h=new d.onnx.TypeProto;i.pos<p;){var m=i.uint32();switch(m>>>3){case 1:{h.tensorType=d.onnx.TypeProto.Tensor.decode(i,i.uint32());break}case 4:{h.sequenceType=d.onnx.TypeProto.Sequence.decode(i,i.uint32());break}case 5:{h.mapType=d.onnx.TypeProto.Map.decode(i,i.uint32());break}case 9:{h.optionalType=d.onnx.TypeProto.Optional.decode(i,i.uint32());break}case 8:{h.sparseTensorType=d.onnx.TypeProto.SparseTensor.decode(i,i.uint32());break}case 6:{h.denotation=i.string();break}default:i.skipType(m&7);break}}return h},a.decodeDelimited=function(i){return i instanceof o||(i=new o(i)),this.decode(i,i.uint32())},a.verify=function(i){if(typeof i!="object"||i===null)return"object expected";var s={};if(i.tensorType!=null&&i.hasOwnProperty("tensorType")){s.value=1;{var p=d.onnx.TypeProto.Tensor.verify(i.tensorType);if(p)return"tensorType."+p}}if(i.sequenceType!=null&&i.hasOwnProperty("sequenceType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.Sequence.verify(i.sequenceType);if(p)return"sequenceType."+p}}if(i.mapType!=null&&i.hasOwnProperty("mapType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.Map.verify(i.mapType);if(p)return"mapType."+p}}if(i.optionalType!=null&&i.hasOwnProperty("optionalType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.Optional.verify(i.optionalType);if(p)return"optionalType."+p}}if(i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.SparseTensor.verify(i.sparseTensorType);if(p)return"sparseTensorType."+p}}return i.denotation!=null&&i.hasOwnProperty("denotation")&&!l.isString(i.denotation)?"denotation: string expected":null},a.fromObject=function(i){if(i instanceof d.onnx.TypeProto)return i;var s=new d.onnx.TypeProto;if(i.tensorType!=null){if(typeof i.tensorType!="object")throw TypeError(".onnx.TypeProto.tensorType: object expected");s.tensorType=d.onnx.TypeProto.Tensor.fromObject(i.tensorType)}if(i.sequenceType!=null){if(typeof i.sequenceType!="object")throw TypeError(".onnx.TypeProto.sequenceType: object expected");s.sequenceType=d.onnx.TypeProto.Sequence.fromObject(i.sequenceType)}if(i.mapType!=null){if(typeof i.mapType!="object")throw TypeError(".onnx.TypeProto.mapType: object expected");s.mapType=d.onnx.TypeProto.Map.fromObject(i.mapType)}if(i.optionalType!=null){if(typeof i.optionalType!="object")throw TypeError(".onnx.TypeProto.optionalType: object expected");s.optionalType=d.onnx.TypeProto.Optional.fromObject(i.optionalType)}if(i.sparseTensorType!=null){if(typeof i.sparseTensorType!="object")throw TypeError(".onnx.TypeProto.sparseTensorType: object expected");s.sparseTensorType=d.onnx.TypeProto.SparseTensor.fromObject(i.sparseTensorType)}return i.denotation!=null&&(s.denotation=String(i.denotation)),s},a.toObject=function(i,s){s||(s={});var p={};return s.defaults&&(p.denotation=""),i.tensorType!=null&&i.hasOwnProperty("tensorType")&&(p.tensorType=d.onnx.TypeProto.Tensor.toObject(i.tensorType,s),s.oneofs&&(p.value="tensorType")),i.sequenceType!=null&&i.hasOwnProperty("sequenceType")&&(p.sequenceType=d.onnx.TypeProto.Sequence.toObject(i.sequenceType,s),s.oneofs&&(p.value="sequenceType")),i.mapType!=null&&i.hasOwnProperty("mapType")&&(p.mapType=d.onnx.TypeProto.Map.toObject(i.mapType,s),s.oneofs&&(p.value="mapType")),i.denotation!=null&&i.hasOwnProperty("denotation")&&(p.denotation=i.denotation),i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")&&(p.sparseTensorType=d.onnx.TypeProto.SparseTensor.toObject(i.sparseTensorType,s),s.oneofs&&(p.value="sparseTensorType")),i.optionalType!=null&&i.hasOwnProperty("optionalType")&&(p.optionalType=d.onnx.TypeProto.Optional.toObject(i.optionalType,s),s.oneofs&&(p.value="optionalType")),p},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TypeProto"},a.Tensor=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&p.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&d.onnx.TensorShapeProto.encode(s.shape,p.uint32(18).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Tensor;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.elemType=s.int32();break}case 2:{m.shape=d.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!l.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var p=d.onnx.TensorShapeProto.verify(s.shape);if(p)return"shape."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Tensor)return s;var p=new d.onnx.TypeProto.Tensor;if(s.elemType!=null&&(p.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.Tensor.shape: object expected");p.shape=d.onnx.TensorShapeProto.fromObject(s.shape)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=0,h.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(h.shape=d.onnx.TensorShapeProto.toObject(s.shape,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Tensor"},i})(),a.Sequence=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&d.onnx.TypeProto.encode(s.elemType,p.uint32(10).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Sequence;s.pos<h;){var b=s.uint32();b>>>3===1?m.elemType=d.onnx.TypeProto.decode(s,s.uint32()):s.skipType(b&7)}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var p=d.onnx.TypeProto.verify(s.elemType);if(p)return"elemType."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Sequence)return s;var p=new d.onnx.TypeProto.Sequence;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Sequence.elemType: object expected");p.elemType=d.onnx.TypeProto.fromObject(s.elemType)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=d.onnx.TypeProto.toObject(s.elemType,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Sequence"},i})(),a.Map=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.keyType=0,i.prototype.valueType=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.keyType!=null&&Object.hasOwnProperty.call(s,"keyType")&&p.uint32(8).int32(s.keyType),s.valueType!=null&&Object.hasOwnProperty.call(s,"valueType")&&d.onnx.TypeProto.encode(s.valueType,p.uint32(18).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Map;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.keyType=s.int32();break}case 2:{m.valueType=d.onnx.TypeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.keyType!=null&&s.hasOwnProperty("keyType")&&!l.isInteger(s.keyType))return"keyType: integer expected";if(s.valueType!=null&&s.hasOwnProperty("valueType")){var p=d.onnx.TypeProto.verify(s.valueType);if(p)return"valueType."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Map)return s;var p=new d.onnx.TypeProto.Map;if(s.keyType!=null&&(p.keyType=s.keyType|0),s.valueType!=null){if(typeof s.valueType!="object")throw TypeError(".onnx.TypeProto.Map.valueType: object expected");p.valueType=d.onnx.TypeProto.fromObject(s.valueType)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.keyType=0,h.valueType=null),s.keyType!=null&&s.hasOwnProperty("keyType")&&(h.keyType=s.keyType),s.valueType!=null&&s.hasOwnProperty("valueType")&&(h.valueType=d.onnx.TypeProto.toObject(s.valueType,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Map"},i})(),a.Optional=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&d.onnx.TypeProto.encode(s.elemType,p.uint32(10).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Optional;s.pos<h;){var b=s.uint32();b>>>3===1?m.elemType=d.onnx.TypeProto.decode(s,s.uint32()):s.skipType(b&7)}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var p=d.onnx.TypeProto.verify(s.elemType);if(p)return"elemType."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Optional)return s;var p=new d.onnx.TypeProto.Optional;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Optional.elemType: object expected");p.elemType=d.onnx.TypeProto.fromObject(s.elemType)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=d.onnx.TypeProto.toObject(s.elemType,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Optional"},i})(),a.SparseTensor=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&p.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&d.onnx.TensorShapeProto.encode(s.shape,p.uint32(18).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof o||(s=o.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.SparseTensor;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.elemType=s.int32();break}case 2:{m.shape=d.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof o||(s=new o(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!l.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var p=d.onnx.TensorShapeProto.verify(s.shape);if(p)return"shape."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.SparseTensor)return s;var p=new d.onnx.TypeProto.SparseTensor;if(s.elemType!=null&&(p.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.SparseTensor.shape: object expected");p.shape=d.onnx.TensorShapeProto.fromObject(s.shape)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=0,h.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(h.shape=d.onnx.TensorShapeProto.toObject(s.shape,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.SparseTensor"},i})(),a})(),c.OperatorSetIdProto=(function(){function a(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.domain="",a.prototype.version=l.Long?l.Long.fromBits(0,0,!1):0,a.create=function(r){return new a(r)},a.encode=function(r,i){return i||(i=u.create()),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(10).string(r.domain),r.version!=null&&Object.hasOwnProperty.call(r,"version")&&i.uint32(16).int64(r.version),i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.OperatorSetIdProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.domain=r.string();break}case 2:{p.version=r.int64();break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){return typeof r!="object"||r===null?"object expected":r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain)?"domain: string expected":r.version!=null&&r.hasOwnProperty("version")&&!l.isInteger(r.version)&&!(r.version&&l.isInteger(r.version.low)&&l.isInteger(r.version.high))?"version: integer|Long expected":null},a.fromObject=function(r){if(r instanceof d.onnx.OperatorSetIdProto)return r;var i=new d.onnx.OperatorSetIdProto;return r.domain!=null&&(i.domain=String(r.domain)),r.version!=null&&(l.Long?(i.version=l.Long.fromValue(r.version)).unsigned=!1:typeof r.version=="string"?i.version=parseInt(r.version,10):typeof r.version=="number"?i.version=r.version:typeof r.version=="object"&&(i.version=new l.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber())),i},a.toObject=function(r,i){i||(i={});var s={};if(i.defaults)if(s.domain="",l.Long){var p=new l.Long(0,0,!1);s.version=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.version=i.longs===String?"0":0;return r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.version!=null&&r.hasOwnProperty("version")&&(typeof r.version=="number"?s.version=i.longs===String?String(r.version):r.version:s.version=i.longs===String?l.Long.prototype.toString.call(r.version):i.longs===Number?new l.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber():r.version),s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.OperatorSetIdProto"},a})(),c.OperatorStatus=(function(){var a={},r=Object.create(a);return r[a[0]="EXPERIMENTAL"]=0,r[a[1]="STABLE"]=1,r})(),c.FunctionProto=(function(){function a(r){if(this.input=[],this.output=[],this.attribute=[],this.attributeProto=[],this.node=[],this.opsetImport=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return a.prototype.name="",a.prototype.input=l.emptyArray,a.prototype.output=l.emptyArray,a.prototype.attribute=l.emptyArray,a.prototype.attributeProto=l.emptyArray,a.prototype.node=l.emptyArray,a.prototype.docString="",a.prototype.opsetImport=l.emptyArray,a.prototype.domain="",a.create=function(r){return new a(r)},a.encode=function(r,i){if(i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)i.uint32(34).string(r.input[s]);if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)i.uint32(42).string(r.output[s]);if(r.attribute!=null&&r.attribute.length)for(var s=0;s<r.attribute.length;++s)i.uint32(50).string(r.attribute[s]);if(r.node!=null&&r.node.length)for(var s=0;s<r.node.length;++s)d.onnx.NodeProto.encode(r.node[s],i.uint32(58).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(66).string(r.docString),r.opsetImport!=null&&r.opsetImport.length)for(var s=0;s<r.opsetImport.length;++s)d.onnx.OperatorSetIdProto.encode(r.opsetImport[s],i.uint32(74).fork()).ldelim();if(r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(82).string(r.domain),r.attributeProto!=null&&r.attributeProto.length)for(var s=0;s<r.attributeProto.length;++s)d.onnx.AttributeProto.encode(r.attributeProto[s],i.uint32(90).fork()).ldelim();return i},a.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},a.decode=function(r,i){r instanceof o||(r=o.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.FunctionProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.name=r.string();break}case 4:{p.input&&p.input.length||(p.input=[]),p.input.push(r.string());break}case 5:{p.output&&p.output.length||(p.output=[]),p.output.push(r.string());break}case 6:{p.attribute&&p.attribute.length||(p.attribute=[]),p.attribute.push(r.string());break}case 11:{p.attributeProto&&p.attributeProto.length||(p.attributeProto=[]),p.attributeProto.push(d.onnx.AttributeProto.decode(r,r.uint32()));break}case 7:{p.node&&p.node.length||(p.node=[]),p.node.push(d.onnx.NodeProto.decode(r,r.uint32()));break}case 8:{p.docString=r.string();break}case 9:{p.opsetImport&&p.opsetImport.length||(p.opsetImport=[]),p.opsetImport.push(d.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 10:{p.domain=r.string();break}default:r.skipType(h&7);break}}return p},a.decodeDelimited=function(r){return r instanceof o||(r=new o(r)),this.decode(r,r.uint32())},a.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i)if(!l.isString(r.input[i]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i)if(!l.isString(r.output[i]))return"output: string[] expected"}if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var i=0;i<r.attribute.length;++i)if(!l.isString(r.attribute[i]))return"attribute: string[] expected"}if(r.attributeProto!=null&&r.hasOwnProperty("attributeProto")){if(!Array.isArray(r.attributeProto))return"attributeProto: array expected";for(var i=0;i<r.attributeProto.length;++i){var s=d.onnx.AttributeProto.verify(r.attributeProto[i]);if(s)return"attributeProto."+s}}if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var i=0;i<r.node.length;++i){var s=d.onnx.NodeProto.verify(r.node[i]);if(s)return"node."+s}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var i=0;i<r.opsetImport.length;++i){var s=d.onnx.OperatorSetIdProto.verify(r.opsetImport[i]);if(s)return"opsetImport."+s}}return r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain)?"domain: string expected":null},a.fromObject=function(r){if(r instanceof d.onnx.FunctionProto)return r;var i=new d.onnx.FunctionProto;if(r.name!=null&&(i.name=String(r.name)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.FunctionProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s)i.input[s]=String(r.input[s])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.FunctionProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s)i.output[s]=String(r.output[s])}if(r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.FunctionProto.attribute: array expected");i.attribute=[];for(var s=0;s<r.attribute.length;++s)i.attribute[s]=String(r.attribute[s])}if(r.attributeProto){if(!Array.isArray(r.attributeProto))throw TypeError(".onnx.FunctionProto.attributeProto: array expected");i.attributeProto=[];for(var s=0;s<r.attributeProto.length;++s){if(typeof r.attributeProto[s]!="object")throw TypeError(".onnx.FunctionProto.attributeProto: object expected");i.attributeProto[s]=d.onnx.AttributeProto.fromObject(r.attributeProto[s])}}if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.FunctionProto.node: array expected");i.node=[];for(var s=0;s<r.node.length;++s){if(typeof r.node[s]!="object")throw TypeError(".onnx.FunctionProto.node: object expected");i.node[s]=d.onnx.NodeProto.fromObject(r.node[s])}}if(r.docString!=null&&(i.docString=String(r.docString)),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.FunctionProto.opsetImport: array expected");i.opsetImport=[];for(var s=0;s<r.opsetImport.length;++s){if(typeof r.opsetImport[s]!="object")throw TypeError(".onnx.FunctionProto.opsetImport: object expected");i.opsetImport[s]=d.onnx.OperatorSetIdProto.fromObject(r.opsetImport[s])}}return r.domain!=null&&(i.domain=String(r.domain)),i},a.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.input=[],s.output=[],s.attribute=[],s.node=[],s.opsetImport=[],s.attributeProto=[]),i.defaults&&(s.name="",s.docString="",s.domain=""),r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.input&&r.input.length){s.input=[];for(var p=0;p<r.input.length;++p)s.input[p]=r.input[p]}if(r.output&&r.output.length){s.output=[];for(var p=0;p<r.output.length;++p)s.output[p]=r.output[p]}if(r.attribute&&r.attribute.length){s.attribute=[];for(var p=0;p<r.attribute.length;++p)s.attribute[p]=r.attribute[p]}if(r.node&&r.node.length){s.node=[];for(var p=0;p<r.node.length;++p)s.node[p]=d.onnx.NodeProto.toObject(r.node[p],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.opsetImport&&r.opsetImport.length){s.opsetImport=[];for(var p=0;p<r.opsetImport.length;++p)s.opsetImport[p]=d.onnx.OperatorSetIdProto.toObject(r.opsetImport[p],i)}if(r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.attributeProto&&r.attributeProto.length){s.attributeProto=[];for(var p=0;p<r.attributeProto.length;++p)s.attributeProto[p]=d.onnx.AttributeProto.toObject(r.attributeProto[p],i)}return s},a.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},a.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.FunctionProto"},a})(),c})(),t.exports=d});function ko(e,t){if(!e)throw new Error(typeof t=="string"?t:t())}function Gu(e){return new TextDecoder().decode(e)}var Fe,bi,Qp,qt,l_,pt,Ut,he,Wu,Do,Ai,Pi,De=C(()=>{"use strict";_0(),Fe=ce(Ci()),Fn(),bi=class{static arraysEqual(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}},Qp=class{static preprocessInputShapes(e,t){let n=e.length===1?[1,e[0]]:e,o=t.length===1?[t[0],1]:t;return[n,o]}static postprocessOutputShape(e,t,n){t===1&&e.splice(e.length-2,1),n===1&&e.pop()}static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},qt=class yi{static calcShape(t,n,o=!1){let u=t.length,l=n.length;if(u===0)return n;if(l===0)return t;let d=Math.max(t.length,n.length),c=new Array(d);if(o){if(u<2||l<2)return;let a=Qp.calcMatMulShape([t[u-2],t[u-1]],[n[l-2],n[l-1]]);if(a===void 0)return;[c[d-2],c[d-1]]=a}for(let a=o?3:1;a<=d;a++){let r=u-a<0?1:t[u-a],i=l-a<0?1:n[l-a];if(r!==i&&r>1&&i>1)return;c[d-a]=Math.max(r,i)}return c}static index(t,n){let o=new Array(n.length);return yi.fillIndex(t,n,o),o}static fillIndex(t,n,o){let u=t.length-n.length;for(let l=0;l<n.length;l++)o[l]=t[u+l]%n[l]}static calc(t,n,o,u,l){let d=yi.calcShape(t.dims,n.dims);if(d){if(u&&!he.areEqual(d,t.dims))return;let c=he.size(d),a=u?t:new ft(d,l||t.type);if(d.length===0)a.set([],o(t.get([]),n.get([])));else{let r=new Array(d.length),i=new Array(t.dims.length),s=new Array(n.dims.length),p=0,h=0,m=!1,b=!1;t.dims.length===0&&(p=t.get([]),m=!0),n.dims.length===0&&(h=n.get([]),b=!0);let x;for(let w=0;w<c;w++){x=w;for(let y=d.length-1;y>=0;y--)r[y]=x%d[y],x=Math.floor(x/d[y]);m||(yi.fillIndex(r,t.dims,i),p=t.get(i)),b||(yi.fillIndex(r,n.dims,s),h=n.get(s)),a.set(r,o(p,h))}}return a}}static isValidBroadcast(t,n){let o=t.length,u=n.length;if(o>u)return!1;for(let l=1;l<=o;l++)if(t[o-l]!==1&&t[o-l]!==n[u-l])return!1;return!0}static getBroadcastDims(t,n){let o=t.length,u=[];for(let l=0;l<o;l++){let d=o-1-l,c=t[d]||1;(n[n.length-1-l]||1)>1&&c===1&&u.unshift(d)}return u}},l_=class{static getShapeOfGemmResult(e,t,n,o,u){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let l,d,c;t?(l=e[1],d=e[0]):(l=e[0],d=e[1]);let a=-1;if(o?(c=n[0],a=1):(c=n[1],a=0),n[a]!==d)throw new Error("dimension mismatch");if(l<=0||c<=0||d<=0)throw new Error("invalid shape specified");if(u&&!qt.isValidBroadcast(u,[l,c]))throw new Error("gemm: invalid bias shape for broadcast");return[l,c,d]}},pt=class Hu{static tensorDataTypeFromProto(t){switch(t){case Fe.onnx.TensorProto.DataType.INT8:return"int8";case Fe.onnx.TensorProto.DataType.UINT8:return"uint8";case Fe.onnx.TensorProto.DataType.BOOL:return"bool";case Fe.onnx.TensorProto.DataType.INT16:return"int16";case Fe.onnx.TensorProto.DataType.UINT16:return"uint16";case Fe.onnx.TensorProto.DataType.INT32:return"int32";case Fe.onnx.TensorProto.DataType.UINT32:return"uint32";case Fe.onnx.TensorProto.DataType.FLOAT:return"float32";case Fe.onnx.TensorProto.DataType.DOUBLE:return"float64";case Fe.onnx.TensorProto.DataType.STRING:return"string";case Fe.onnx.TensorProto.DataType.INT64:return"int32";case Fe.onnx.TensorProto.DataType.UINT64:return"uint32";default:throw new Error(`unsupported data type: ${Fe.onnx.TensorProto.DataType[t]}`)}}static tensorDataTypeStringToEnum(t){switch(t){case"int8":return Fe.onnx.TensorProto.DataType.INT8;case"uint8":return Fe.onnx.TensorProto.DataType.UINT8;case"bool":return Fe.onnx.TensorProto.DataType.BOOL;case"int16":return Fe.onnx.TensorProto.DataType.INT16;case"uint16":return Fe.onnx.TensorProto.DataType.UINT16;case"int32":return Fe.onnx.TensorProto.DataType.INT32;case"uint32":return Fe.onnx.TensorProto.DataType.UINT32;case"float32":return Fe.onnx.TensorProto.DataType.FLOAT;case"float64":return Fe.onnx.TensorProto.DataType.DOUBLE;case"string":return Fe.onnx.TensorProto.DataType.STRING;case"int64":return Fe.onnx.TensorProto.DataType.INT64;case"uint64":return Fe.onnx.TensorProto.DataType.UINT64;default:throw new Error(`unsupported data type: ${t}`)}}static tensorDimsFromProto(t){return t.map(n=>un.isLong(n)?n.toNumber():n)}static tensorValueTypeFromProto(t){return{tensorType:Hu.tensorDataTypeFromProto(t.elemType),shape:{dims:Hu.tensorDimsFromProto(t.shape.dim.map(n=>n.dimValue))}}}static tensorDimsFromORTFormat(t){let n=[];for(let o=0;o<t.dimsLength();o++)n.push(Ut.longToNumber(t.dims(o)));return n}static tensorAttributesFromORTFormat(t){let n=[];for(let o=0;o<t.attributesLength();o++)n.push(t.attributes(o));return n}},Ut=class{static longToNumber(e){return un.isLong(e)?e.toNumber():typeof e=="bigint"?Number(e):e}static isLong(e){return un.isLong(e)||typeof e=="bigint"}},he=class br{static size(t){return br.getSizeFromDimensionRange(t,0,t.length)}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return br.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return br.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,o){let u=1;for(let l=n;l<o;l++){if(t[l]<=0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains 0 or negative values in them.");u*=t[l]}return u}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let o=new Array(n);o[n-1]=1,o[n-2]=t[n-1];for(let u=n-3;u>=0;--u)o[u]=o[u+1]*t[u+1];return o}static transpose(t){return t.slice().reverse()}static indicesToOffset(t,n,o){o===void 0&&(o=t.length);let u=0;for(let l=0;l<o;++l)u+=n[l]*t[l];return u}static offsetToIndices(t,n){let o=n.length;if(o===0)return[];if(o===1)return[t*n[0]];let u=new Array(n.length);for(let l=0;l<u.length-1;++l)u[l]=Math.floor(t/n[l]),t-=u[l]*n[l];return u[u.length-1]=t,u}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(o=>this.normalizeAxis(o,n))}static incrementIndex(t,n,o){if(n.length===0||t.length===0)throw new Error("Index incrementing unsupported for scalar Tensor");if(o===void 0)o=n.length;else if(o<=0||o>n.length)throw new Error("Incorrect axis to increment on");for(let u=o-1;u>=0&&(t[u]++,!(t[u]<n[u]));--u)t[u]=0}static calculateReshapedDims(t,n){if(n.length===0){if(t.length===0||br.size(t)===1)return[];throw new Error("cannot reshape to a scalar Tensor")}let o=n.length,u=new Array(o),l=-1,d=1;for(let a=0;a<o;a++){if(n[a]<-1)throw new Error("a dimension in shape hints cannot be less than -1");if(n[a]===-1){if(l!==-1)throw new Error("at most one dimension in shape hints can be -1");l=a}else{if(n[a]===0){if(a>=t.length)throw new Error("the dimension with value zero exceeds the dimension size of the input tensor");u[a]=t[a]}else u[a]=n[a];d*=u[a]}}let c=br.size(t);if(l!==-1){if(c%d!==0)throw new Error(`the input tensor cannot be reshaped to the requested shape. Input shape: [${t}] Output shape: [${n}]`);u[l]=c/d}else if(d!==c)throw new Error("reshapedDims and originalDims don't have matching sizes");return u}static sortBasedOnPerm(t,n){return n?n.map(o=>t[o]):t.slice().reverse()}static padShape(t,n){let o=t.length;return t.map((u,l)=>u+n[l]+n[l+o])}static areEqual(t,n){return t.length!==n.length?!1:t.every((o,u)=>o===n[u])}static validateDimsAndCalcSize(t){if(t.length>6)throw new TypeError("Only rank 0 to 6 is supported for tensor shape.");let n=1;for(let o of t){if(!Number.isInteger(o))throw new TypeError(`Invalid shape: ${o} is not an integer`);if(o<0||o>2147483647)throw new TypeError(`Invalid shape: length ${o} is not allowed`);n*=o}return n}static flattenShape(t,n){n<0&&(n+=t.length);let o=t.reduce((l,d)=>l*d,1),u=t.slice(n).reduce((l,d)=>l*d,1);return[o/u,u]}static squeezeShape(t,n){let o=new Array;n=br.normalizeAxes(n,t.length);for(let u=0;u<t.length;u++){let l=n.indexOf(u)>=0;if(l&&t[u]!==1)throw new Error("squeeze an axis of size different than 1");(n.length===0&&t[u]>1||n.length>0&&!l)&&o.push(t[u])}return o}static unsqueezeShape(t,n){let o=new Array(t.length+n.length);o.fill(0);for(let l=0;l<n.length;l++){let d=br.normalizeAxis(n[l],o.length);if(d>=o.length)throw new Error("'axes' has an out of range axis");if(o[d]!==0)throw new Error("'axes' has a duplicate axis");o[d]=1}let u=0;for(let l=0;l<o.length;l++)o[l]===0&&(o[l]=t[u++]);if(u!==t.length)throw new Error("the unsqueezed dimension could not be established");return o}},Wu=class d_{static splitShape(t,n,o,u){if(o.length===0){if(!u)throw new Error("need to know number of outputs when the 'split' attribute is not specified");d_.determineSplit(t[n],u,o)}let l=[],d=[0];for(let c=0;c<o.length;++c){c!==0&&d.push(d[c-1]+o[c-1]);let a=t.slice();a[n]=o[c],l.push(a)}return[l,d]}static determineSplit(t,n,o){if(t%n!==0)throw new Error("cannot split tensor to equal sized parts");for(let u=0;u<n;++u)o.push(t/n)}},Do=class yr{static adjustPoolAttributes(t,n,o,u,l,d){if(!t&&o.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let c=0;c<n.length-2;c++)c>=o.length?o.push(n[c+2]):o[c]=n[c+2];for(let c=0;c<o.length;c++)if(c<u.length){if(u[c]<0)throw new Error("strides should be greater than or equal to 1")}else u.push(1);for(let c=0;c<o.length;c++)if(c<l.length){if(l[c]<0)throw new Error("dilations should be greater than or equal to 1")}else l.push(1);for(let c=0;c<o.length*2;c++)if(c<d.length){if(d[c]<0)throw new Error("pad should be greater than or equal to 1")}else d.push(0);for(let c=0;c<o.length;c++){if(o[c]<=0)throw new Error("kernel shapes need to be greater than 0");if(d[c]>=o[c]||d[c+o.length]>=o[c])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,o,u,l,d){if(d){if(l.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(u.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let c=0;c<t.length-2;c++)yr.adjustPadAndReturnShape(t[c+2],n[c],o[c],u[c],l,c,c+t.length-2,d)}}static computePoolOutputShape(t,n,o,u,l,d,c,a=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let r=[n[0],n[1]];return yr.computeShapeHelper(t,n,r,o,u,l,d,c,a),r}static computeConvOutputShape(t,n,o,u,l,d,c){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let a=[t[0],n[0]];return yr.computeShapeHelper(!1,t,a,o,u,l,d,c),a}static computeShapeHelper(t,n,o,u,l,d,c,a,r=0){if(t)for(let i=0;i<n.length-2;i++)o.push(1);else for(let i=0;i<n.length-2;i++)o.push(yr.adjustPadAndReturnShape(n[i+2],u[i],l[i],d[i],c,i,i+n.length-2,a,r))}static computeOutputSize(t,n,o,u,l){let d=Math.floor(t/n)+1;return l===1&&(d=Math.ceil(t/n)+1,(d-1)*n>=o+u&&(d-=1)),d}static adjustPadAndReturnShape(t,n,o,u,l,d,c,a,r=0){let i=o*(u-1)+1;if(a&&a!=="NOTSET")switch(a){case"VALID":return l[d]=0,l[c]=0,yr.computeOutputSize(t-i,n,t,0,r);case"SAME_LOWER":case"SAME_UPPER":if(o!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let s=(Math.floor((t+n-1)/n)-1)*n+u-t;return l[d]=Math.floor(a==="SAME_LOWER"?(s+1)/2:s/2),l[c]=s-l[d],yr.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}default:throw new Error("Unsupported AutoPad type")}else return yr.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}},Ai=-34028234663852886e22,Pi=34028234663852886e22});function HI(e){switch(e){case"bool":case"int8":case"uint8":return 1;case"int16":case"uint16":return 2;case"int32":case"uint32":case"float32":return 4;case"float64":return 8;default:throw new Error(`cannot calculate sizeof() on type ${e}`)}}function eh(e){switch(e){case ge.onnx.TensorProto.DataType.UINT8:case ge.onnx.TensorProto.DataType.INT8:case ge.onnx.TensorProto.DataType.BOOL:return 1;case ge.onnx.TensorProto.DataType.UINT16:case ge.onnx.TensorProto.DataType.INT16:return 2;case ge.onnx.TensorProto.DataType.FLOAT:case ge.onnx.TensorProto.DataType.INT32:case ge.onnx.TensorProto.DataType.UINT32:return 4;case ge.onnx.TensorProto.DataType.INT64:case ge.onnx.TensorProto.DataType.DOUBLE:case ge.onnx.TensorProto.DataType.UINT64:return 8;default:throw new Error(`cannot calculate sizeof() on type ${ge.onnx.TensorProto.DataType[e]}`)}}function KI(e,t){return new(c_(t))(e)}function c_(e){switch(e){case"bool":case"uint8":return Uint8Array;case"int8":return Int8Array;case"int16":return Int16Array;case"uint16":return Uint16Array;case"int32":return Int32Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"float32":return Float32Array;case"float64":return Float64Array;default:throw new Error("unspecified error")}}function Ku(e,t){if(t===ge.onnx.TensorProto.DataType.INT64||t===Io.TensorDataType.INT64){if(e.greaterThanOrEqual(2147483648)||e.lessThan(-2147483648))throw new TypeError("int64 is not supported")}else if(t===ge.onnx.TensorProto.DataType.UINT32||t===Io.TensorDataType.UINT32||t===ge.onnx.TensorProto.DataType.UINT64||t===Io.TensorDataType.UINT64){if(e.greaterThanOrEqual(4294967296)||e.lessThan(0))throw new TypeError("uint64 is not supported")}else throw new TypeError(`not a LONG type: ${ge.onnx.TensorProto.DataType[t]}`);return e.toNumber()}function th(e,t,n){switch(t){case ge.onnx.TensorProto.DataType.BOOL:case ge.onnx.TensorProto.DataType.UINT8:return e.getUint8(n);case ge.onnx.TensorProto.DataType.INT8:return e.getInt8(n);case ge.onnx.TensorProto.DataType.UINT16:return e.getUint16(n,!0);case ge.onnx.TensorProto.DataType.INT16:return e.getInt16(n,!0);case ge.onnx.TensorProto.DataType.FLOAT:return e.getFloat32(n,!0);case ge.onnx.TensorProto.DataType.INT32:return e.getInt32(n,!0);case ge.onnx.TensorProto.DataType.UINT32:return e.getUint32(n,!0);case ge.onnx.TensorProto.DataType.INT64:return Ku(un.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!1),t);case ge.onnx.TensorProto.DataType.DOUBLE:return e.getFloat64(n,!0);case ge.onnx.TensorProto.DataType.UINT64:return Ku(un.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!0),t);default:throw new Error(`cannot read from DataView for type ${ge.onnx.TensorProto.DataType[t]}`)}}var rh,ge,ft,Fn=C(()=>{"use strict";rh=ce(YS()),_0(),Wo(),ge=ce(Ci()),De(),ft=class Oo{constructor(t,n,o,u,l,d=rh.Guid.create()){this.dims=t,this.type=n,this.dataProvider=o,this.asyncDataProvider=u,this.cache=l,this.dataId=d,this.size=he.validateDimsAndCalcSize(t);let c=this.size,a=o===void 0&&u===void 0&&l===void 0;if(l!==void 0&&l.length!==c)throw new RangeError("Input dims doesn't match data length.");if(n==="string"){if(l!==void 0&&(!Array.isArray(l)||!l.every(r=>typeof r=="string")))throw new TypeError("cache should be a string array");a&&(this.cache=new Array(c))}else{if(l!==void 0){let r=c_(n);if(!(l instanceof r))throw new TypeError(`cache should be type ${r.name}`)}if(a){let r=new ArrayBuffer(c*HI(n));this.cache=KI(r,n)}}}get data(){if(this.cache===void 0){let t=this.dataProvider(this.dataId);if(t.length!==this.size)throw new Error("Length of data provided by the Data Provider is inconsistent with the dims of this Tensor.");this.cache=t}return this.cache}get stringData(){if(this.type!=="string")throw new TypeError("data type is not string");return this.data}get integerData(){switch(this.type){case"uint8":case"int8":case"uint16":case"int16":case"int32":case"uint32":case"bool":return this.data;default:throw new TypeError("data type is not integer (uint8, int8, uint16, int16, int32, uint32, bool)")}}get floatData(){switch(this.type){case"float32":case"float64":return this.data;default:throw new TypeError("data type is not float (float32, float64)")}}get numberData(){if(this.type!=="string")return this.data;throw new TypeError("type cannot be non-number (string)")}get(t){return this.data[he.indicesToOffset(t,this.strides)]}set(t,n){this.data[he.indicesToOffset(t,this.strides)]=n}async getData(){return this.cache===void 0&&(this.cache=await this.asyncDataProvider(this.dataId)),this.cache}get strides(){return this._strides||(this._strides=he.computeStrides(this.dims)),this._strides}static fromProto(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=pt.tensorDataTypeFromProto(t.dataType),o=pt.tensorDimsFromProto(t.dims),u=new Oo(o,n);if(n==="string")t.stringData.forEach((l,d)=>{u.data[d]=Gu(l)});else if(t.rawData&&typeof t.rawData.byteLength=="number"&&t.rawData.byteLength>0){let l=u.data,d=new DataView(t.rawData.buffer,t.rawData.byteOffset,t.rawData.byteLength),c=eh(t.dataType),a=t.rawData.byteLength/c;if(t.rawData.byteLength%c!==0)throw new Error("invalid buffer length");if(l.length!==a)throw new Error("buffer length mismatch");for(let r=0;r<a;r++){let i=th(d,t.dataType,r*c);l[r]=i}}else{let l;switch(t.dataType){case ge.onnx.TensorProto.DataType.FLOAT:l=t.floatData;break;case ge.onnx.TensorProto.DataType.INT32:case ge.onnx.TensorProto.DataType.INT16:case ge.onnx.TensorProto.DataType.UINT16:case ge.onnx.TensorProto.DataType.INT8:case ge.onnx.TensorProto.DataType.UINT8:case ge.onnx.TensorProto.DataType.BOOL:l=t.int32Data;break;case ge.onnx.TensorProto.DataType.INT64:l=t.int64Data;break;case ge.onnx.TensorProto.DataType.DOUBLE:l=t.doubleData;break;case ge.onnx.TensorProto.DataType.UINT32:case ge.onnx.TensorProto.DataType.UINT64:l=t.uint64Data;break;default:throw new Error("unspecific error")}if(l==null)throw new Error("failed to populate data from a tensorproto value");let d=u.data;if(d.length!==l.length)throw new Error("array length mismatch");for(let c=0;c<l.length;c++){let a=l[c];un.isLong(a)?d[c]=Ku(a,t.dataType):d[c]=a}}return u}static fromData(t,n,o){return new Oo(n,o,void 0,void 0,t)}static fromOrtTensor(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=pt.tensorDimsFromORTFormat(t),o=pt.tensorDataTypeFromProto(t.dataType()),u=new Oo(n,o);if(o==="string")for(let l=0;l<t.stringDataLength();l++)u.data[l]=t.stringData(l);else if(t.rawDataArray()&&typeof t.rawDataLength()=="number"&&t.rawDataLength()>0){let l=u.data,d=new DataView(t.rawDataArray().buffer,t.rawDataArray().byteOffset,t.rawDataLength()),c=eh(t.dataType()),a=t.rawDataLength()/c;if(t.rawDataLength()%c!==0)throw new Error("invalid buffer length");if(l.length!==a)throw new Error("buffer length mismatch");for(let r=0;r<a;r++){let i=th(d,t.dataType(),r*c);l[r]=i}}return u}}});function Te(e){return e===1?p_:h_}function XI(e){let t=Te(e);return`${t.version}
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
  `}var p_,h_,qe=C(()=>{"use strict";p_={version:"",attribute:"attribute",varyingVertex:"varying",varyingFrag:"varying",texture2D:"texture2D",output:"gl_FragColor",outputDeclaration:""},h_={version:"#version 300 es",attribute:"in",varyingVertex:"out",varyingFrag:"in",texture2D:"texture",output:"outputColor",outputDeclaration:"out vec4 outputColor;"}}),Ie=C(()=>{"use strict"});async function nh(e,t=o=>0,n){return new Promise((o,u)=>{let l=0,d=()=>{if(e()){o();return}l++;let c=t(l);if(n!=null&&l>=n){u();return}setTimeout(d,c)};d()})}function is(e){return ko(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)}function JI(e){return ko(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)+"AtOutCoords"}function ti(e,t){let n=JSON.parse(JSON.stringify(e));return n=t,n}function ri(e,t){return t.map(n=>e[n]).join(", ")}function vr(e){if(e<=1)return"int";if(e===2)return"ivec2";if(e===3)return"ivec3";if(e===4)return"ivec4";if(e===5)return"ivec5";if(e===6)return"ivec6";throw Error(`GPU for rank ${e} is not yet supported`)}function Nn(e=6){return["x","y","z","w","u","v"].slice(0,e)}var er=C(()=>{"use strict";De()});function QI(e,t){return Nn(t).map(n=>`${e}.${n}`)}function Rl(e,t){return t===1?[e]:QI(e,t)}function Ni(){return`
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
  `}var Bn=C(()=>{"use strict";er()});function eO(e,t,n){if(e===0)return"false";if(e===1)return`rc > ${t[0]}`;let o="";for(let u=e-2;u<e;u++)o+=`${n[u]} >= ${t[u-e+2]}`,u<e-1&&(o+="||");return o}function tO(e,t){let n=e.length;if(n===0)return"getA(), 0, 0, 0";if(n===1)return`getA(rc),
            rc + 1 >= ${e[0]} ? 0. : getA(rc + 1),
            0, 0`;let o="r, c",u="r, cp1",l="rp1, c",d="rp1, cp1",c="";if(n>2)for(let a=0;a<n-2;++a)c=c+`${t[a]},`;return`getA(${c}${o}),
          rEdge ? 0. : getA(${c}${l}),
          cEdge ? 0. : getA(${c}${u}),
          rEdge || cEdge ? 0. : getA(${c}${d})`}function rO(e,t,n,o){return e===0||e===1?"":`
    int r = ${t[e-2]};
    int c = ${t[e-1]};
    int rp1 = ${t[e-2]} + 1;
    int cp1 = ${t[e-1]} + 1;
    bool rEdge = rp1 >= ${o};
    bool cEdge = cp1 >= ${n};
    `}var os,ih,f_,nO=C(()=>{"use strict";qe(),Ie(),er(),Bn(),os={name:"pack",inputNames:["A"],inputTypes:[1]},ih=(e,t)=>{let n=Te(e.session.backend.glContext.version),o=t.dims,u=o.length,l=t.dims.length,d=vr(l),c=Rl("rc",l),a=rO(l,c,o[o.length-2],o[o.length-1]),r;u===0?r=[1,1]:u===1?r=[o[0],1]:r=[o[l-1],o[l-2]];let i=eO(l,r,c),s=tO(o,c),p=`
        void main() {
          ${d} rc = getOutputCoords();

          if(${i}) {
            ${n.output} = vec4(0);
          } else {
            ${a}

            ${n.output} = vec4(${s});
          }
        }
      `;return{...os,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:2},shaderSource:p}},f_=(e,t)=>({...os,get:()=>ih(e,t)})});function oh(e){if(e.length===0)return[1,1,1];let t=1;for(let n=0;n<e.length-2;++n)t*=e[n];return[t,e.length>1?e[e.length-2]:1,e[e.length-1]]}function iO(e,t){let n=!1;return e.length===0||t.length===0?n=!0:e.length<2||t.length<2?n=e[e.length-1]===t[t.length-1]:n=e[e.length-1]===t[t.length-1]&&e[e.length-2]===t[t.length-2],n}function oO(e){let t=he.computeStrides(e),n=["b","r","c"],o="index";return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t.map((u,l)=>{let d=`int ${n[l]} = ${o} / ${u}`,c=l===t.length-1?`int ${n[l+1]} = ${o} - ${n[l]} * ${u}`:`index -= ${n[l]} * ${u}`;return`${d}; ${c};`}).join("")}
      return ivec3(b, r, c);
    }
  `}function aO(e){let t=he.computeStrides(e);return`
  int getFlattenedIndex(ivec3 coords) {
    // reverse y, z order
    return coords.x * ${t[0]} + coords.z * ${t[1]} + coords.y;
  }
`}var ah,sh,m_,sO=C(()=>{"use strict";De(),qe(),Ie(),Bn(),ah=e=>({name:"Reshape (packed)",inputTypes:[2],inputNames:["A"],cacheHint:`${e}`}),sh=(e,t,n,o)=>{let u=t.dims,l=o,d="";for(let r=0;r<4;r++){let i="";switch(r){case 0:i="outputCoords = rc;";break;case 1:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z);";break;case 2:i="outputCoords = ivec3(rc.x, rc.y, rc.z+1);";break;case 3:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z+1);";break;default:throw new Error}d+=`
        ${i}
        ${r>0?"if(outputCoords.y < rows && outputCoords.z < cols){":""}
          int flattenedIndex = getFlattenedIndex(outputCoords);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flattenedIndex);
          vec2 innerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${r}] = getChannel(getA(inputRC.x, inputRC.y, inputRC.z), innerDims);

        ${r>0?"}":""}
      `}let c=Te(e.session.backend.glContext.version),a=`
      ${oO(u)}
      ${aO(l)}
      ${Ni()}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.0);

        ivec3 outputCoords;
        int rows = ${l[2]};
        int cols = ${l[1]};

        ${d}
        ${c.output} = result;
      }
    `;return{...n,output:{dims:l,type:t.type,textureType:2},shaderSource:a,hasMain:!0}},m_=(e,t,n)=>{let o=ah(n);return{...o,get:()=>sh(e,t,o,n)}}}),Xu,uO=C(()=>{"use strict";qe(),Ie(),Xu=(e,t)=>{let n=t.shape,o=Te(e.session.backend.glContext.version),u=`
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
    }`,l={name:"Uint8Encode",inputTypes:[0],inputNames:["X"],output:{dims:n,type:t.tensor.type,textureType:3},shaderSource:u,hasMain:!0};return e.executeProgram(l,[t.tensor])}});function lO(e,t){if(e===1)return"rc";let n="";for(let o=0;o<e;o++)n+=t[o],o<e-1&&(n+=",");return n}var as,uh,g_,dO=C(()=>{"use strict";qe(),Ie(),er(),Bn(),as={name:"unpack",inputNames:["A"],inputTypes:[2]},uh=(e,t)=>{let n=t.dims.length,o=Rl("rc",n),u=o.slice(-2),l=vr(n),d=Ni(),c=t.dims.length===0?"":lO(n,o),a=n<=1?"rc":`vec2(${u.join(",")})`,r=Te(e.session.backend.glContext.version),i=`
    ${d}
    void main() {
      ${l} rc = getOutputCoords();

       // Sample the texture with the coords to get the rgba channel value.
       vec4 packedInput = getA(${c});

       ${r.output} = vec4(getChannel(packedInput, ${a}), 0, 0, 0);
     }
   `;return{...as,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:i}},g_=(e,t)=>({...as,get:()=>uh(e,t)})}),b_,Zu,y_,Co=C(()=>{"use strict";Nt(),b_=class{constructor(e,t=1){if(t===1)this.internalFormat=e.R32F,this.format=e.RED,this.textureType=e.FLOAT,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA32F,this.format=e.RGBA,this.textureType=e.FLOAT,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){let n,o;return e.constructor!==Float32Array&&(We.warning("Encoder","data was not of type Float32; creating new Float32Array"),o=new Float32Array(e)),t*this.channelSize>e.length?(We.warning("Encoder","Source data too small. Allocating larger array"),o=e,n=this.allocate(t*this.channelSize),o.forEach((u,l)=>n[l]=u)):(o=e,n=o),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,o)=>o%4===0).subarray(0,t):e.subarray(0,t)}},Zu=class{constructor(e,t=1,n){if(t!==1&&t!==4)throw new Error(`Invalid number of channels: ${t}`);this.internalFormat=e.RGBA,this.format=e.RGBA,this.channelSize=t,this.textureType=n||e.FLOAT}encode(e,t){let n=e;return this.channelSize===1&&(We.verbose("Encoder","Exploding into a larger array"),n=this.allocate(t),e.forEach((o,u)=>n[u*4]=o)),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,o)=>o%4===0).subarray(0,t):e.subarray(0,t)}},y_=class{constructor(e,t=1){if(this.channelSize=4,t===1)this.internalFormat=e.ALPHA,this.format=e.ALPHA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA,this.format=e.RGBA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}allocate(e){return new Uint8Array(e*this.channelSize)}decode(e,t){if(e instanceof Uint8Array)return e.subarray(0,t);throw new Error(`Invalid array type: ${e.constructor}`)}}}),Si,__,Yu,cO=C(()=>{"use strict";De(),Ie(),Si=(e,t,n)=>{let o=n===0||n===1?1:4,u=n===2,l=n===1||n===2,d=n===4?t.length-1:void 0,c=n===4?t.map((a,r)=>r===t.length-1?a*4:a):void 0;return Yu(e,t,o,c,{isPacked:u,reverseWH:l,breakAxis:d})},__=(e,t,n)=>{let o=Si(e,t,n);return[o.width,o.height]},Yu=(e,t,n=1,o,u)=>{let l=!!(u&&u.isPacked),[d,c]=e.computeTextureWH(l&&o||t,u),a=t.length,r=t.slice(0);if(a===0&&(r=[1]),n===1)o=t;else if(l){if(n!==4)throw new Error("a packed texture must be 4-channel");o=t,a>0&&(r[a-1]=Math.ceil(r[a-1]/2)),a>1&&(r[a-2]=Math.ceil(r[a-2]/2))}else if(!o)throw new Error("Unpacked shape is needed when using channels > 1");return{width:d,height:c,channels:n,isPacked:l,shape:r,strides:he.computeStrides(r),unpackedShape:o,reversedWH:u&&u.reverseWH}}}),lh,w_,pO=C(()=>{"use strict";Nt(),Fn(),De(),nO(),sO(),uO(),dO(),Co(),cO(),Ie(),lh=(e,t)=>{let n=t.map(u=>`${u.unpackedShape.join(",")};${u.width}x${u.height}`).join("_"),o=e.name;return e.cacheHint&&(o+="["+e.cacheHint+"]"),o+=":"+n,o},w_=class{constructor(e){this.session=e,this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map}calculateTextureWidthAndHeight(e,t){return __(this.session.layoutStrategy,e,t)}executeProgram(e,t){if(t.length<e.inputNames.length)throw new Error(`Input size mustn't be less than ${e.inputNames.length}.`);if(e.inputNames.length!==e.inputTypes.length)throw new Error("input names size does not match input types");let n=[];for(let a=0;a<e.inputNames.length;++a)n[a]=this.getOrCreateTextureData(t[a],e.inputTypes[a]);let o=lh(e,n),u=this.session.programManager.getArtifact(o),l=u?u.programInfo:typeof e.get=="function"?e.get():e,d=Si(this.session.layoutStrategy,l.output.dims,l.output.textureType),c=this.createTextureData(d,l.output.type);return u||(u=this.session.programManager.build(l,n,c),this.session.programManager.setArtifact(o,u)),this.runProgram(u,n,c),c}run(e,t){return this.executeProgram(e,t).tensor}runProgram(e,t,n){for(let o=0;o<t.length;++o)if(!!t[o].isPacked!=(e.programInfo.inputTypes[o]===2))throw new Error(`input[${o}] property packed inconsistent`);if(!!n.isPacked!=(e.programInfo.output.textureType===2))throw new Error("output property packed inconsistent");this.session.programManager.run(e,t,n)}getOrCreateTextureData(e,t){let n=this.getTextureData(e.dataId,t===2);if(!n&&(n=this.getTextureData(e.dataId,t!==2),n))return t===2?this.pack(n):this.unpack(n);if(!n){let o=Si(this.session.layoutStrategy,e.dims,t);if(t===4){let u=e.dims;if(u.length===4){let l=[u[0],Math.ceil(u[1]*u[2]*u[3]/4)],d=Si(this.session.layoutStrategy,l,t),c=e.numberData;if(u[1]*u[2]*u[3]%4!==0){let a=u[0],r=u[1]*u[2]*u[3],i=Math.ceil(r*1/4)*4,s=a*i;c=new Float32Array(s);for(let p=0;p<a;++p){let h=p*r,m=p*i+p%1*r;c.set(e.numberData.subarray(h,h+r),m)}}return this.createTextureData(d,e.type,c,e,1)}}if(t===2){let u=Yu(this.session.layoutStrategy,e.dims,1,[],{reverseWH:!0}),l=this.createTextureData(u,e.type,e.numberData,e,1);n=this.pack(l)}else n=this.createTextureData(o,e.type,e.numberData,e,1)}return n}createTextureDataFromLayoutBindTensor(e,t,n,o){return this.createTextureData(e,t,n,o,1)}createTextureData(e,t,n,o,u){We.verbose("InferenceHandler",`Creating TextureData: layout:[${JSON.stringify(e)}]`);let l=this.session.textureManager.createTextureFromLayout(t,e,n,u);return this.createTextureDataFromTexture(e,t,l,o)}reshapeUnpacked(e,t){let n=this.getOrCreateTextureData(e,0),o={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:he.computeStrides(t),unpackedShape:t};return this.createTextureDataFromTexture(o,e.type,n.texture).tensor}reshapePacked(e,t){let n=this.getOrCreateTextureData(e,2);if(iO(e.dims,t)){let c={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:he.computeStrides(t),unpackedShape:t,isPacked:!0};return this.createTextureDataFromTexture(c,e.type,n.texture).tensor}let o=oh(e.dims),u=oh(t),l=this.reshapePacked(e,o),d=this.run(m_(this,l,u),[l]);return this.reshapePacked(d,t)}cast(e,t){let n=this.getOrCreateTextureData(e,0);return this.createTextureDataFromTexture(n,t,n.texture).tensor}createTextureDataFromTexture(e,t,n,o,u){let l={...e,tensor:o||new ft(e.unpackedShape,t,d=>this.readTexture(l),async d=>this.readTextureAsync(l),void 0,u),texture:n};return this.setTextureData(l.tensor.dataId,l,e.isPacked),l}getTextureData(e,t=!1){return this.session.isInitializer(e)?this.session.getTextureData(e,t):t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){this.session.isInitializer(e)?this.session.setTextureData(e,t,n):(n?this.packedTextureDataCache:this.unpackedTextureDataCache).set(e,t)}isTextureLayoutCached(e,t=!1){return!!this.getTextureData(e.dataId,t)}dispose(){this.session.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.unpackedTextureDataCache=new Map}readTexture(e){return e.isPacked?this.readTexture(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTexture(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(Xu(this,e))}async readTextureAsync(e){return e.isPacked?this.readTextureAsync(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTextureAsync(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(Xu(this,e))}pack(e){return this.executeProgram(f_(this,e.tensor),[e.tensor])}unpack(e){return this.executeProgram(g_(this,e.tensor),[e.tensor])}}}),dh,Be,et=C(()=>{"use strict";dh=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Be=e=>new dh(e)}),ss,v_,x_,ch,ph,hO=C(()=>{"use strict";et(),qe(),Ie(),ss={name:"BatchNormalization",inputNames:["A","Scale","B","Mean","Variance"],inputTypes:[0,0,0,0,0]},v_=(e,t,n)=>(ph(t),[e.run({...ss,cacheHint:n.cacheKey,get:()=>ch(e,t,n)},t)]),x_=e=>{let t=e.attributes.getFloat("epsilon",1e-5),n=e.attributes.getFloat("momentum",.9),o=e.attributes.getInt("spatial",1);return Be({epsilon:t,momentum:n,spatial:o})},ch=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),u=t[0].dims.length,[l,d]=e.calculateTextureWidthAndHeight(t[1].dims,0),c=`
  float process(int[${u}] indices) {
    vec2 position = offsetToCoords(indices[1], ${l}, ${d});
    float scale = getColorAsFloat(${o.texture2D}(Scale, position));
    float mean = getColorAsFloat(${o.texture2D}(Mean, position));
    float variance = getColorAsFloat(${o.texture2D}(Variance, position));
    float b = getColorAsFloat(${o.texture2D}(B, position));

    return scale * ( (_A(indices) - mean) / sqrt(variance + float(${n.epsilon})) ) + b;
  }`;return{...ss,output:{dims:t[0].dims,type:t[0].type,textureType:0},shaderSource:c}},ph=e=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs.");let t=e[0],n=e[1],o=e[2],u=e[3],l=e[4];if(t.dims.length<3||n.dims.length!==1||o.dims.length!==1||u.dims.length!==1||l.dims.length!==1)throw new Error("invalid input shape.");if(n.dims[0]!==t.dims[1]||o.dims[0]!==t.dims[1]||u.dims[0]!==t.dims[1]||l.dims[0]!==t.dims[1])throw new Error("invalid input shape.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||o.type!=="float32"&&o.type!=="float64"||u.type!=="float32"&&u.type!=="float64"||l.type!=="float32"&&l.type!=="float64")throw new Error("invalid input tensor types.")}}),$_,Ln,J,Ju,T_,$r=C(()=>{"use strict";$_=class{constructor(e,t,n,o){this.glContext=e,this.programInfo=t,this.inputTextureLayouts=n,this.outputTextureLayout=o}},Ln=class{constructor(e){this.context=e}},J=class{constructor(e,t){this.routineBody=e,this.dependencies=t}},Ju=class{constructor(e,t,n){this.name=e,n?this.dependencies=n:this.dependencies=[],t&&(this.routineBody=t)}addDependency(e){e&&this.dependencies.push(e)}},T_=class{static returnOrderedNodes(e){if(!e||e.length===0)return[];if(e.length===1)return e;let t=new Set,n=new Set,o=new Array;return this.createOrderedNodes(e,t,n,o),o}static createOrderedNodes(e,t,n,o){for(let u=0;u<e.length;++u)this.dfsTraverse(e[u],t,n,o)}static dfsTraverse(e,t,n,o){if(!e||n.has(e.name))return;if(t.has(e.name))throw new Error("Cyclic dependency detected. Can't topologically sort routines needed for shader.");t.add(e.name);let u=e.dependencies;if(u&&u.length>0)for(let l=0;l<u.length;++l)this.dfsTraverse(u[l],t,n,o);o.push(e),n.add(e.name),t.delete(e.name)}}});function fO(){let e="add_";return{body:`
  float ${e}(float a, float b) {
    return a + b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 + v2;
  }
  `,name:e,type:0}}function mO(){let e="div_";return{body:`
  float ${e}(float a, float b) {
    return a / b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 / v2;
  }
  `,name:e,type:0}}function gO(){let e="mul_";return{body:`
  float ${e}(float a, float b) {
    return a * b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 * v2;
  }
  `,name:e,type:0}}function bO(){let e="sub_";return{body:`
  float ${e}(float a, float b) {
    return a - b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 - v2;
  }
  `,name:e,type:0}}function yO(){let e="equal_";return{body:`
  float ${e}(float a, float b) {
    return float(a == b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(equal(v1, v2));
  }
  `,name:e,type:0}}function _O(){let e="greater_";return{body:`
  float ${e}(float a, float b) {
    return float(a > b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r > v2.r ,
      v1.g > v2.g,
      v1.b > v2.b,
      v1.a > v2.a );
  }
  `,name:e,type:0}}function wO(){let e="less_";return{body:`
  float ${e}(float a, float b) {
    return float(a < b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r < v2.r ,
                v1.g < v2.g,
                v1.b < v2.b,
                v1.a < v2.a );
  }
  `,name:e,type:0}}function vO(){let e="and_";return{body:`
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
  `,name:e,type:0}}function xO(){return{body:`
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
  `,name:"or_",type:0}}function $O(){let e="xor_";return{body:`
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
  `,name:e,type:0}}function TO(){return IO("pow")}function SO(){let e="prelu_";return{body:`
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
  `,name:e,type:0}}function IO(e){let t=`${e}_`;return{body:`
  float ${t}(float a, float b) {
    return ${e}(a, b);
  }
  vec4 ${t}(vec4 v1, vec4 v2) {
    return ${e}(v1, v2);
  }
  `,name:t,type:0}}var dt,hh,S_,I_,O_,E_,A_,P_,k_,D_,C_,N_,z_,R_,OO=C(()=>{"use strict";De(),$r(),qe(),Ie(),dt=(e,t,n,o=t[0].type,u)=>{let l=e.session.pack?2:0;return{name:n.name,inputNames:["A","B"],inputTypes:[l,l],cacheHint:u,get:()=>hh(e,t,n,o)}},hh=(e,t,n,o=t[0].type)=>{let u=e.session.pack?2:0,l=!he.areEqual(t[0].dims,t[1].dims),d=t[0].dims,c=e.session.pack;if(l){let i=qt.calcShape(t[0].dims,t[1].dims,!1);if(!i)throw new Error("Can't perform binary op on the given tensors");d=i;let s=d.length,p=t[0].dims.length!==0?t[0].dims.length:1,h=t[1].dims.length!==0?t[1].dims.length:1,m=t[0].dims.length!==0?"bcastIndices_A(indices, aindices);":"aindices[0] = 0;",b=t[1].dims.length!==0?"bcastIndices_B(indices, bindices);":"bindices[0] = 0;",x=Te(e.session.backend.glContext.version),w=c?`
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
    `;return{name:n.name,inputNames:["A","B"],inputTypes:[u,u],output:{dims:t[0].dims,type:o,textureType:u},shaderSource:r,hasMain:!0}},S_=(e,t)=>[e.run(dt(e,t,fO()),t)],I_=(e,t)=>[e.run(dt(e,t,vO(),"bool"),t)],O_=(e,t)=>[e.run(dt(e,t,mO()),t)],E_=(e,t)=>[e.run(dt(e,t,yO(),"bool"),t)],A_=(e,t)=>[e.run(dt(e,t,_O(),"bool"),t)],P_=(e,t)=>[e.run(dt(e,t,wO(),"bool"),t)],k_=(e,t)=>[e.run(dt(e,t,gO()),t)],D_=(e,t)=>[e.run(dt(e,t,xO(),"bool"),t)],C_=(e,t)=>[e.run(dt(e,t,TO()),t)],N_=(e,t)=>[e.run(dt(e,t,SO()),t)],z_=(e,t)=>[e.run(dt(e,t,bO()),t)],R_=(e,t)=>[e.run(dt(e,t,$O(),"bool"),t)]}),M_,F_,fh,EO=C(()=>{"use strict";De(),M_=(e,t,n)=>(fh(t),[e.cast(t[0],n)]),F_=e=>pt.tensorDataTypeFromProto(e.attributes.getInt("to")),fh=e=>{if(!e||e.length!==1)throw new Error("Cast requires 1 input.");if(e[0].type==="string")throw new Error("Invalid input type.")}}),mh,gh,B_,ni,AO=C(()=>{"use strict";qe(),Ie(),er(),Bn(),mh=(e,t)=>({name:"Concat (packed)",inputNames:Array.from({length:e},(n,o)=>`X${o}`),inputTypes:Array(e).fill(2),cacheHint:t}),gh=(e,t,n,o)=>{let u=n[0].dims.slice();if(o>=u.length||o<-1*u.length)throw new Error("axis specified for concat doesn't match input dimensionality");o<0&&(o=u.length+o);let l=u.slice(0);for(let E=1;E<n.length;E++){let P=n[E].dims.slice();for(let k=0;k<u.length;k++)if(k===o)l[o]+=P[k];else if(u[k]!==P[k])throw new Error("non concat dimensions must match")}let d=l.length,c=Rl("coords",d),a=vr(d),r=Ni(),i=n.map(E=>E.dims),s=Nn(d),p=new Array(i.length-1);p[0]=i[0][o];for(let E=1;E<p.length;E++)p[E]=p[E-1]+i[E][o];let h=s[o],m=s.slice(-2),b=s.join(),x=`if (${h} < ${p[0]}) {
        return getChannel(
            getX0(${b}), vec2(${m.join()}));
        }`;for(let E=1;E<p.length;E++){let P=p[E-1];x+=`
            if (${h} < ${p[E]}  && ${h} >= ${p[E-1]}) {
              return getChannel(
                getX${E}(${ni(s,h,P)}),
                vec2(${ni(m,h,P)}));
            }`}let w=p.length,y=p[p.length-1];x+=`
            return getChannel(
              getX${w}(${ni(s,h,y)}),
              vec2(${ni(m,h,y)}));`;let T=Te(e.session.backend.glContext.version),S=`
          ${r}
          float getValue(${s.map(E=>"int "+E)}) {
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
        `;return{...t,output:{dims:l,type:n[0].type,textureType:2},shaderSource:S,hasMain:!0}},B_=(e,t,n)=>{let o=mh(t.length,n.cacheKey);return{...o,get:()=>gh(e,o,t,n.axis)}},ni=(e,t,n)=>{let o=e.indexOf(t);return e.map((u,l)=>l===o?`${u} - ${n}`:u).join()}}),L_,bh,yh,_h,us,wh,vh,xh,j_,$h,PO=C(()=>{"use strict";et(),Ie(),AO(),L_=(e,t,n)=>($h(t),e.session.pack&&t[0].dims.length>1?[e.run(B_(e,t,n),t)]:[e.run(_h(e,t,n),t)]),bh=(e,t)=>({name:"Concat",inputNames:Array.from({length:e},(n,o)=>`X${o}`),inputTypes:Array(e).fill(0),cacheHint:t}),yh=(e,t,n,o)=>{let u=n[0].dims.slice();if(o>=u.length||o<-1*u.length)throw new Error("axis specified for concat doesn't match input dimensionality");o<0&&(o=u.length+o);let l=u.slice(0);for(let h=1;h<n.length;h++){let m=n[h].dims.slice();for(let b=0;b<u.length;b++)if(b===o)l[o]+=m[b];else if(u[b]!==m[b])throw new Error("non concat dimensions must match")}let d=l.length,c=new Array(n.length),a=0;for(let h=0;h<c.length;++h)a+=n[h].dims[o],c[h]=a;let r="";n.length<5?r=us(c):r=wh(c);let i=vh(n.length,d),s=xh(c),p=`
        ${i}
        ${s}
        ${r}
        float process(int indices[${d}]) {
          int textureIndex = getTextureWhereDataResides (indices[${o}]);

          if(textureIndex != 0) {
            indices[${o}] = indices[${o}] - int(getSizeInConcatAxisValueFromIndex(textureIndex-int(1)));
          }

          return fetchDataFromCorrectTexture(textureIndex, indices);
        }`;return{...t,output:{dims:l,type:n[0].type,textureType:0},shaderSource:p}},_h=(e,t,n)=>{let o=bh(t.length,n.cacheKey);return{...o,get:()=>yh(e,o,t,n.axis)}},us=e=>`int getTextureWhereDataResides(int index) {
      ${e.map((t,n)=>`if(index<${t}) {return ${n};}
`).join("")}
    }`,wh=e=>us(e),vh=(e,t)=>{let n=[`float fetchDataFromCorrectTexture(int textureIndex, int indices[${t}]) {`];for(let o=0;o<e;++o)o===0?n.push(`	if (textureIndex == ${o}) { return _X${o}(indices); }`):o===e-1?n.push(`	else { return _X${o}(indices); }`):n.push(`	else if (textureIndex == ${o}) { return _X${o}(indices); }`);return n.push("	}"),n.join(`
`)},xh=e=>{let t=["int getSizeInConcatAxisValueFromIndex(int index) {"];for(let n=0;n<e.length;++n)n===0?t.push(`	if (index == ${n}) { return ${e[n]}; }`):n===e.length-1?t.push(`	else { return ${e[n]}; }`):t.push(`	else if (index == ${n}) { return ${e[n]}; }`);return t.push("	}"),t.join(`
`)},j_=e=>Be({axis:e.attributes.getInt("axis")}),$h=e=>{if(!e||e.length<1)throw new Error("too few inputs");let t=e[0].type,n=e[0].dims.length;if(t==="string")throw new Error("string tensor is not supported yet");for(let o of e){if(o.type!==t)throw new Error("input tensors should be one type");if(o.dims.length!==n)throw new Error("input tensors should have the same shape")}}});function kO(){return Tt("abs")}function DO(){return Tt("acos")}function CO(){return Tt("asin")}function NO(){return Tt("atan")}function zO(){return Tt("ceil")}function RO(){return Tt("cos")}function MO(e){return{body:`
  const float alpha = float(${e});

  float elu_(float a) {
    return a >= 0.0 ? a: (exp(a) - 1.0) * alpha;
  }
  vec4 elu_(vec4 v) {
    return vec4(elu_(v.x), elu_(v.y), elu_(v.z), elu_(v.w));
  }
  `,name:"elu",type:0}}function FO(){return Tt("exp")}function BO(){return Tt("floor")}function U_(e,t){let n="clip";return{body:`
  const float min = float(${e});
  const float max = float(${t});

  float ${n}_(float a) {
    return clamp(a, min, max);
  }
  vec4 ${n}_(vec4 v) {
    return clamp(v, min, max);
  }
  `,name:n,type:0}}function LO(){let e="indentity";return{body:`
  float ${e}_(float a) {
    return a;
  }
  vec4 ${e}_(vec4 v) {
    return v;
  }
  `,name:e,type:0}}function jO(e){let t="leakyRelu";return{body:`
  const float alpha = float(${e});

  float ${t}_(float a) {
    return a < 0.0 ? a * alpha : a;
  }
  vec4 ${t}_(vec4 v) {
    return vec4(${t}_(v.x), ${t}_(v.y), ${t}_(v.z), ${t}_(v.w));
  }
  `,name:t,type:0}}function UO(){return Tt("log")}function VO(){return{body:`
  float neg_(float a) {
    return -a;
  }
  vec4 neg_(vec4 v) {
    return -v;
  }
  `,name:"neg",type:0}}function qO(){return{body:`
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
  `,name:"not",type:0}}function GO(){return Tt("sin")}function V_(){let e="relu";return{body:`
  float ${e}_(float a) {
    return max( a, 0.0 );
  }
  vec4 ${e}_(vec4 v) {
    return max( v, 0.0 );
  }
  `,name:e,type:0}}function q_(){let e="sigmoid";return{body:`
  float ${e}_(float a) {
    return 1.0 / (1.0 + exp(-a));
  }
  vec4 ${e}_(vec4 v) {
    return 1.0 / (1.0 + exp(-v));
  }
  `,name:e,type:0}}function WO(){return Tt("sqrt")}function HO(){return Tt("tan")}function KO(){let e="tanh";return{body:`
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
  `,name:e,type:0}}function Tt(e){return{body:`
  float ${e}_(float a) {
    return ${e}(a);
  }
  vec4 ${e}_(vec4 v) {
    return ${e}(v);
  }
  `,name:e,type:0}}var Th,Ge,G_,W_,H_,K_,Qu,X_,Z_,Sh,Y_,J_,Q_,ew,tw,rw,el,nw,iw,ow,aw,sw,uw,lw,dw,cw,pw,hw,fw=C(()=>{"use strict";et(),De(),$r(),qe(),Ie(),Th=(e,t,n,o)=>{let u=e.session.pack?2:0,l=Te(e.session.backend.glContext.version);return{...t,output:{dims:n.dims,type:n.type,textureType:u},shaderSource:`
     ${o.body}
     void main() {
       vec4 v = ${l.texture2D}(A, TexCoords);
       v = ${o.name}_(v);
       ${l.output} = v;
     }
     `,hasMain:!0}},Ge=(e,t,n,o)=>{let u=e.session.pack?2:0,l={name:n.name,inputTypes:[u],inputNames:["A"],cacheHint:o};return{...l,get:()=>Th(e,l,t,n)}},G_=(e,t)=>[e.run(Ge(e,t[0],kO()),t)],W_=(e,t)=>[e.run(Ge(e,t[0],DO()),t)],H_=(e,t)=>[e.run(Ge(e,t[0],CO()),t)],K_=(e,t)=>[e.run(Ge(e,t[0],NO()),t)],Qu=(e,t,n)=>[e.run(Ge(e,t[0],U_(n.min,n.max),n.cacheKey),t)],X_=e=>Be({min:e.attributes.getFloat("min",Ai),max:e.attributes.getFloat("max",Pi)}),Z_=(e,t)=>{let n=Sh(e,t);return Qu(e,[t[0]],n)},Sh=(e,t)=>{if(t.length>=3&&(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)))throw new Error("dynamic clip attributes are not allowed");let n=t.length>=3?t[1].numberData[0]:Ai,o=t.length>=3?t[2].numberData[0]:Pi;return Be({min:n,max:o})},Y_=(e,t)=>[e.run(Ge(e,t[0],zO()),t)],J_=(e,t)=>[e.run(Ge(e,t[0],RO()),t)],Q_=(e,t,n)=>[e.run(Ge(e,t[0],MO(n.alpha),n.cacheKey),t)],ew=e=>Be({alpha:e.attributes.getFloat("alpha",1)}),tw=(e,t)=>[e.run(Ge(e,t[0],FO()),t)],rw=(e,t)=>[e.run(Ge(e,t[0],BO()),t)],el=(e,t)=>[e.run(Ge(e,t[0],LO()),t)],nw=(e,t,n)=>[e.run(Ge(e,t[0],jO(n.alpha),n.cacheKey),t)],iw=e=>Be({alpha:e.attributes.getFloat("alpha",.01)}),ow=(e,t)=>[e.run(Ge(e,t[0],UO()),t)],aw=(e,t)=>[e.run(Ge(e,t[0],VO()),t)],sw=(e,t)=>[e.run(Ge(e,t[0],qO()),t)],uw=(e,t)=>[e.run(Ge(e,t[0],V_()),t)],lw=(e,t)=>[e.run(Ge(e,t[0],q_()),t)],dw=(e,t)=>[e.run(Ge(e,t[0],GO()),t)],cw=(e,t)=>[e.run(Ge(e,t[0],WO()),t)],pw=(e,t)=>[e.run(Ge(e,t[0],HO()),t)],hw=(e,t)=>[e.run(Ge(e,t[0],KO()),t)]});function zi(e){let t;switch(e.activation){case"Relu":t=V_();break;case"Sigmoid":t=q_();break;case"Clip":t=U_(e.clipMin,e.clipMax);break;default:return{activationFunction:"",applyActivation:""}}let n=t.name,o=t.body,u=`value = ${n}_(value);`;return{activationFunction:o,applyActivation:u}}var Ho,jn=C(()=>{"use strict";De(),fw(),Ho=e=>{let t=e.getString("activation","");if(t==="Clip"){let[n,o]=e.getFloats("activation_params",[Ai,Pi]);return{activation:t,clipMax:o,clipMin:n,activationCacheKey:`${t}:${n},${o}`}}return{activation:t,activationCacheKey:t}}}),Ih,Oh,mw,XO=C(()=>{"use strict";Nt(),qe(),Ie(),Bl(),jn(),Ih=(e,t)=>({name:"GroupedConv",inputNames:e?["X","W","Bias"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),Oh=(e,t,n,o)=>{let u=t.length>2?"value += getBias(output_channel);":"",l=t[0].dims.slice(),d=t[1].dims.slice(),c=d[0]/o.group;We.verbose("GroupedConv",`autpPad:${o.autoPad}, dilations:${o.dilations}, group:${o.group}, kernelShape:${o.kernelShape}, pads:${o.pads}, strides:${o.strides}`);let a=Ii(l,d,o.dilations,o.pads,o.strides),r=Te(e.session.backend.glContext.version),{activationFunction:i,applyActivation:s}=zi(o),p=`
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
`;return{...n,output:{dims:a,type:t[0].type,textureType:0},shaderSource:p,hasMain:!0}},mw=(e,t,n)=>{let o=Ih(t.length>2,n.cacheKey);return{...o,get:()=>Oh(e,t,o,n)}}}),Eh,Ah,gw,ZO=C(()=>{"use strict";qe(),Ie(),Bn(),Eh=e=>({name:"Im2Col (packed)",inputNames:["A"],inputTypes:[2],cacheHint:e}),Ah=(e,t,n,o,u,l)=>{let d=n.dims,c=o.dims,a=2,r=3,i=u.length,s=[c[1]*c[2]*c[3],u[2]*u[3]],p=c[2]*c[3],h=Ni(),m=Te(e.session.backend.glContext.version),b="";for(let w=0;w<=1;w++)for(let y=0;y<=1;y++)b+=`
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
            `;return{...t,output:{dims:s,type:n.type,textureType:2},shaderSource:x,hasMain:!0}},gw=(e,t,n,o,u)=>{let l=Eh(u.cacheKey);return{...l,get:()=>Ah(e,l,t,n,o,u)}}});function YO(e,t,n){let o=t[0].dims,u=t[1].dims,l=qt.calcShape(o,u,!0);if(!l)throw new Error("Can't use matmul on the given tensors");let d=vr(l.length),c=Nn(),{activationFunction:a,applyActivation:r}=zi(n),i=t.length>2,s=i?"value += getBiasForMatmul();":"",p=i?`${yw(d,c,t[2].dims,l,!1)}`:"",h=l.length,m=o.length,b=u.length,x=o[o.length-1],w=`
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
    }`;return{...e,output:{dims:l,type:t[0].type,textureType:0},shaderSource:w}}function bw(e,t){let n=vw(e.length>2,t.activationCacheKey);return{...n,get:()=>YO(n,e,t)}}function yw(e,t,n,o,u){let l="",d=n.length,c=o.length,a=c-d;c<2&&d>0?l="coords":l=n.map((p,h)=>`coords.${t[h+a]}`).join(", ");let r=qt.getBroadcastDims(n,o).map(p=>`coords.${t[p+a]} = 0;`).join(`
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
}`}var _w,ww,vw,Ph,Ml=C(()=>{"use strict";De(),Ie(),er(),jn(),xw(),_w=(e,t,n)=>(Ph(t),e.session.pack?[e.run(Fl(e,t,n),t)]:[e.run(bw(t,n),t)]),ww=e=>Ho(e.attributes),vw=(e,t)=>({name:"MatMul",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),Ph=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64")throw new Error("inputs should be float type");if(e[0].type!==e[1].type)throw new Error("inputs types should match")}});function JO(e,t,n,o){let u=[],l=[],d=n[0].dims,c=n[1].dims,a=d.length,r=c.length,i=o.length,s=i-a,p=i-r;u=d.map((y,T)=>`coords.${t[T+s]}`),u[a-1]="i*2",u.join(", "),l=c.map((y,T)=>`coords.${t[T+p]}`),l[r-2]="i*2",l.join(", ");let h=qt.getBroadcastDims(d,o),m=qt.getBroadcastDims(c,o),b=h.map(y=>`coords.${t[y+s]} = 0;`).join(`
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
}`}function QO(e,t){let n="";for(let o=0;o<t-2;o++)n+=`rc.${e[o]}, `;return n+=`rc.${e[t-2]}, i*2`,n}function eE(e,t){let n="";for(let o=0;o<t-2;o++)n+=`rc.${e[o]}, `;return n+=`i*2, rc.${e[t-1]}`,n}var kh,Dh,Fl,xw=C(()=>{"use strict";De(),qe(),Ie(),er(),jn(),Ml(),kh=(e,t)=>({name:"MatMul (packed)",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[2,2,2]:[2,2],cacheHint:t}),Dh=(e,t,n,o)=>{let u=n.length>2,l=u?"value += getBiasForMatmul();":"",d=n[0].dims,c=n[1].dims,a=qt.calcShape(d,c,!0),r=!he.areEqual(n[0].dims,n[1].dims);if(!a)throw new Error("Can't use matmul on the given tensors");let i=d[d.length-1],s=Math.ceil(i/2),p=d.length,h=c.length,m=Te(e.session.backend.glContext.version),b=vr(a.length),x=a.length,w=Nn(),{activationFunction:y,applyActivation:T}=zi(o),S=u?`${yw(b,w,n[2].dims,a,!0)}`:"",E=r?`${JO(b,w,n,a)}`:"",P=r?"getAAtOutCoordsMatmul(i)":`getA(${QO(w,p)})`,k=r?"getBAtOutCoordsMatmul(i)":`getB(${eE(w,h)})`,I=r?"":`${b} rc =
          getOutputCoords(); int lastDim = rc.${w[x-1]}; rc.${w[x-1]} =
          rc.${w[x-2]}; rc.${w[x-2]} = lastDim;
      `,M=`
            ${E}
            ${S}
            ${y}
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
              ${T}
              ${m.output} = value;
            }`;return{...t,output:{dims:a,type:n[0].type,textureType:2},shaderSource:M,hasMain:!0}},Fl=(e,t,n)=>{let o=kh(t.length>2,n.activationCacheKey);return{...o,get:()=>Dh(e,o,t,n)}}}),$w,tE=C(()=>{"use strict";Bl(),ZO(),xw(),$w=(e,t,n)=>{let o=t[0].dims,u=t[1].dims,l=Ii(o,u,n.dilations,n.pads,n.strides),d=e.run(gw(e,t[0],t[1],l,n),[t[0]]),c=e.reshapePacked(t[1],[u[0],u[1]*u[2]*u[3]]),a=t.length===3?[c,d,t[2]]:[c,d],r=e.run(Fl(e,a,n),a);return e.reshapePacked(r,l)}}),Ch,Nh,Tw,tl,Sw=C(()=>{"use strict";Ie(),Ch=e=>({name:"Im2Col",inputNames:["X"],inputTypes:[0],cacheHint:e}),Nh=(e,t,n,o,u,l)=>{let d=n.dims,c=o.dims,a=u.length,r=tl(d,c,u,4),i=`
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
        `;return{...t,output:{dims:r,type:n.type,textureType:4},shaderSource:i}},Tw=(e,t,n,o,u)=>{let l=Ch(u.cacheKey);return{...l,get:()=>Nh(e,l,t,n,o,u)}},tl=(e,t,n,o=4)=>[n[0],n[2],n[3],Math.ceil(e[1]*t[2]*t[3]/o)]}),zh,Rh,Iw,rE=C(()=>{"use strict";De(),qe(),Ie(),jn(),Sw(),zh=(e,t)=>({name:"ConvDotProduct",inputNames:e?["Im2Col","K","B"]:["Im2Col","K"],inputTypes:e?[0,4,0]:[0,4],cacheKey:t.activationCacheKey}),Rh=(e,t,n,o,u)=>{let l=n[0].dims,d=n[1].dims,c=[d[0],Math.ceil(l[1]*d[2]*d[3]/4)],a=tl(l,d,o),[r,i]=e.calculateTextureWidthAndHeight(c,4),s=he.computeStrides(a),[p,h]=e.calculateTextureWidthAndHeight(a,4),m=o.length,b=n.length<3?"0.0":"_B(b)",x=Math.ceil(l[1]*d[2]*d[3]/4),{activationFunction:w,applyActivation:y}=zi(u),T=Te(e.session.backend.glContext.version),S=`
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
}`;return{...t,output:{dims:o,type:n[0].type,textureType:0},shaderSource:S}},Iw=(e,t,n,o)=>{let u=zh(t.length>2,o);return{...u,get:()=>Rh(e,u,t,n,o)}}}),Ii,rl,Mh,Fh,Bh,Lh,nl,jh,Bl=C(()=>{"use strict";et(),De(),XO(),tE(),rE(),jn(),Sw(),Ml(),Ii=(e,t,n,o,u)=>{let l=e[0],d=e.slice(2),c=d.length,a=t[0],r=t.slice(2).map((s,p)=>s+(s-1)*(n[p]-1)),i=d.map((s,p)=>s+o[p]+o[p+c]).map((s,p)=>Math.floor((s-r[p]+u[p])/u[p]));return[l,a].concat(...i)},rl=(e,t,n)=>(jh(t,n),Mh(e,t,n)),Mh=(e,t,n)=>{let o=Lh(n,t),u=e.session.pack,l=o.kernelShape[0]===1&&o.kernelShape[1]===1;return o.group>1?[e.run(mw(e,t,o),t)]:l&&u?[Fh(e,t,o)]:u&&t[0].dims.length===4&&t[0].dims[0]===1&&!l?[$w(e,t,o)]:[Bh(e,t,o)]},Fh=(e,t,n)=>{let o=t[0].dims,u=t[1].dims,l=Ii(o,u,n.dilations,n.pads,n.strides),d=e.reshapeUnpacked(t[0],[o[1],o[2]*o[3]]),c=e.reshapeUnpacked(t[1],[u[0],u[1]]),a=t.length>2?[c,d,t[2]]:[c,d],r=e.run(bw(a,n),a);return e.reshapeUnpacked(r,l)},Bh=(e,t,n)=>{let o=t[0].dims,u=t[1].dims,l=Ii(o,u,n.dilations,n.pads,n.strides),d=e.run(Tw(e,t[0],t[1],l,n),[t[0]]),c=t.length===3?[d,t[1],t[2]]:[d,t[1]];return e.run(Iw(e,t,l,n),c)},Lh=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let l=2;l<t[1].dims.length;++l)n.push(t[1].dims[l]);let o=e.pads.slice();Do.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,o,e.autoPad);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:o,cacheKey:e.cacheKey}),u},nl=e=>{let t=e.attributes,n=Ho(t),o=t.getString("auto_pad","NOTSET"),u=t.getInts("dilations",[1,1]),l=t.getInt("group",1),d=t.getInts("kernel_shape",[]),c=t.getInts("pads",[0,0,0,0]),a=t.getInts("strides",[1,1]);return Be({autoPad:o,dilations:u,group:l,kernelShape:d,pads:c,strides:a,...n})},jh=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],o=e[1].dims[1]*t.group;if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("Conv input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("Conv input(bias) should be float tensor")}}),Uh,Vh,qh,Ow,Gh,Wh,Hh,Kh,Xh,Zh,Ew,Yh,nE=C(()=>{"use strict";et(),qe(),Ie(),jn(),Uh=(e,t,n,o,u,l)=>(e-1)*t+n+(o-1)*u+1-l,Vh=(e,t,n,o,u)=>{let l=Math.floor(e/2);t==="SAME_UPPER"?(n[o]=l,n[u]=e-l):t==="SAME_LOWER"&&(n[o]=e-l,n[u]=l)},qh=(e,t,n,o,u,l,d,c)=>{let a=e.length-2,r=c.length===0;for(let i=0;i<a;++i){let s=r?e[i+2]*l[i]:c[i],p=Uh(e[i+2],l[i],u[i],t[i],n[i],s);Vh(p,o,u,i,i+a),r&&c.push(l[i]*(e[i+2]-1)+d[i]+(t[i]-1)*n[i]+1-u[i]-u[i+a])}},Ow=(e,t,n)=>(Yh(t,n),Gh(e,t,n)),Gh=(e,t,n)=>{let o=Zh(n,t);return[Xh(e,t,o)]},Wh=(e,t)=>({name:"ConvTranspose",inputNames:e?["X","W","B"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),Hh=(e,t,n,o)=>{let u=t.length>2?"getB(output_channel)":"0.0",l=t[0].dims,d=t[1].dims,c=d[1],a=d[0]/o.group,r=[t[0].dims[0],t[1].dims[1]*o.group,...o.outputShape],i=Te(e.session.backend.glContext.version),{activationFunction:s,applyActivation:p}=zi(o),h=`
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
`;return{...n,output:{dims:r,type:t[0].type,textureType:0},shaderSource:h,hasMain:!0}},Kh=(e,t,n)=>{let o=Wh(t.length>2,n.cacheKey);return{...o,get:()=>Hh(e,t,o,n)}},Xh=(e,t,n)=>e.run(Kh(e,t,n),t),Zh=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let c=2;c<t[1].dims.length;++c)n.push(t[1].dims[c]);let o=e.pads.slice(),u=e.outputShape.slice(),l=t[0].dims;qh(l,n,e.dilations,e.autoPad,o,e.strides,e.outputPadding,u);let d=Object.assign({},e);return Object.assign(d,{kernelShape:n,pads:o,outputShape:u,cacheKey:e.cacheKey}),d},Ew=e=>{let t=e.attributes,n=Ho(t),o=t.getString("auto_pad","NOTSET"),u=t.getInts("dilations",[1,1]),l=t.getInt("group",1),d=t.getInts("kernel_shape",[]),c=t.getInts("output_padding",[0,0]),a=t.getInts("output_shape",[]),r=t.getInts("pads",[0,0,0,0]),i=t.getInts("strides",[1,1]);return Be({autoPad:o,dilations:u,group:l,kernelShape:d,outputPadding:c,outputShape:a,pads:r,strides:i,...n})},Yh=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],o=e[1].dims[0];if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let u=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==u))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.outputPadding.length!==l)throw new Error(`output_padding should be ${l}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("ConvTranspose input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("ConvTranspose input(bias) should be float tensor")}}),ls,ki,Aw,Jh,ds,Qh,ef,tf,Ll=C(()=>{"use strict";et(),De(),Ie(),ls={name:"Transpose",inputNames:["A"],inputTypes:[0]},ki=(e,t,n)=>(tf(t),[e.run({...ls,cacheHint:n.cacheKey,get:()=>Jh(e,t[0],n.perm)},t)]),Aw=e=>Be({perm:e.attributes.getInts("perm",[])}),Jh=(e,t,n)=>{let o=t.dims;n=ds(o,n);let u=Qh(o,n),l=o.length,d=`
      ${ef("perm",n,l)}
      float process(int indices[${l}]) {
        int a[${l}];
        perm(a, indices);
        return _A(a);
      }`;return{...ls,output:{dims:u,type:t.type,textureType:0},shaderSource:d}},ds=(e,t)=>(t&&t.length!==e.length&&(t=[...e.keys()].reverse()),t),Qh=(e,t)=>(t=ds(e,t),he.sortBasedOnPerm(e,t)),ef=(e,t,n)=>{let o=[];o.push(`void ${e}(out int a[${n}], int src[${n}]) {`);for(let u=0;u<n;++u)o.push(`	a[${t[u]}]=src[${u}];`);return o.push("	}"),o.join(`
`)},tf=e=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("input should be float tensor")}}),Pw,kw,rf,iE=C(()=>{"use strict";Ll(),Pw=(e,t,n)=>{rf(t);let o=n.blocksize,u=o*o,l=n.mode==="DCR"?[0,3,4,1,5,2]:[0,1,4,2,5,3],d=n.mode==="DCR"?[t[0].dims[0],o,o,t[0].dims[1]/u,t[0].dims[2],t[0].dims[3]]:[t[0].dims[0],t[0].dims[1]/u,o,o,t[0].dims[2],t[0].dims[3]],c=e.reshapeUnpacked(t[0],d),a={perm:l,cacheKey:`${l}`},[r]=ki(e,[c],a),i=[t[0].dims[0],t[0].dims[1]/u,t[0].dims[2]*o,t[0].dims[3]*o];return[e.reshapeUnpacked(r,i)]},kw=e=>{let t=e.attributes.getInt("blocksize");if(t<1)throw new Error(`blocksize must be >= 1, but got : ${t} for DepthToSpace`);let n=e.attributes.getString("mode","DCR");if(n!=="DCR"&&n!=="CRD")throw new Error(`unrecognized mode: ${n} for DepthToSpace`);return{mode:n,blocksize:t}},rf=e=>{if(e.length!==1)throw new Error(`DepthToSpace expect 1 inputs, but got ${e.length}`);if(e[0].type==="string"||e[0].dims.length!==4)throw new TypeError("DepthToSpace input should be a 4-D numeric tensor")}}),Dw,Cw,nf,oE=C(()=>{"use strict";De(),Dw=(e,t,n)=>{nf(t,n);let o=he.flattenShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],o)]},Cw=e=>e.attributes.getInt("axis",1),nf=(e,t)=>{if(!e||e.length!==1)throw new Error("Flatten requires 1 input.");let n=e[0].dims.length;if(n===0)throw new Error("scalar tensor is not supported.");if(t<-n||t>n)throw new Error("Invalid axis");if(e[0].type==="string")throw new Error("string tensor is not supported.")}}),Ri,Ko=C(()=>{"use strict";Ri=["float32","float64","int32","int16","int8","uint16","uint32","uint8"]}),Nw,zw,of,af,sf,uf,aE=C(()=>{"use strict";et(),Ko(),De(),Ie(),Nw=(e,t,n)=>(uf(t,n.axis),[e.run(sf(e,t,n),t)]),zw=e=>Be({axis:e.attributes.getInt("axis",0)}),of={name:"Gather",inputNames:["A","B"],inputTypes:[0,0]},af=(e,t,n,o)=>{let u=n[0].dims.slice(),l=n[1].dims.slice(),d=new Array(u.length+l.length-1);o=he.normalizeAxis(o,u.length);let c=[];for(let p=0;p<d.length;p++)p<o?(d[p]=u[p],c.push(`inputIdx[${p}] = outputIdx[${p}];`)):p<o+l.length?(d[p]=l[p-o],c.push(`indexDataIdx[${p-o}] = outputIdx[${p}];`)):(d[p]=u[p-l.length+1],c.push(`inputIdx[${p-l.length+1}] = outputIdx[${p}];`));let a=d.length||1,r=u.length,i=l.length||1,s=`
      float process(int outputIdx[${a}]) {
        int inputIdx[${r}];
        int indexDataIdx[${i}];
        indexDataIdx[0] = 0;
        ${c.join(`
        `)}
        int idx = int(_B(indexDataIdx));
        inputIdx[${o}] = idx < 0 ? idx + ${u[o]} : idx;
        return _A(inputIdx);
      }`;return{...t,output:{dims:d,type:n[0].type,textureType:0},shaderSource:s}},sf=(e,t,n)=>{let o={...of,cacheHint:n.cacheKey};return{...o,get:()=>af(e,o,t,n.axis)}},uf=(e,t)=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.");let n=e[0].dims.length;if(n<1)throw new Error("Invalid input shape.");if(t<-n||t>n-1)throw new Error("Invalid axis.");if(Ri.indexOf(e[0].type)===-1)throw new Error("Invaid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invaid input type.")}}),il,cs,Rw,Mw,lf,df,cf,sE=C(()=>{"use strict";et(),De(),Ie(),il=(e,t,n)=>(cf(t,n),[e.run(lf(t,n),t)]),cs=(e,t)=>{let n=e.attributes.getInt("transA",0)!==0,o=e.attributes.getInt("transB",0)!==0,u=e.attributes.getFloat("alpha",1),l=e.attributes.getFloat("beta",1);return Be({transA:n,transB:o,alpha:u,beta:l,isOptionalC:t})},Rw=e=>cs(e,!1),Mw=e=>cs(e,!0),lf=(e,t)=>{let n={name:"Gemm",inputNames:e.length===3?["A","B","C"]:["A","B"],inputTypes:e.length===3?[0,0,0]:[0,0],key:t.cacheKey};return{...n,get:()=>df(n,e,t)}},df=(e,t,n)=>{let o=t[0].dims.slice(),u=t[1].dims.slice(),[l,d]=l_.getShapeOfGemmResult(o,n.transA,u,n.transB,t.length===3?t[2].dims:void 0),c=[l,d];if(!c)throw new Error("Can't use gemm on the given tensors");let a=o[o.length-1],r="";n.transA&&(a=o[0]),n.transA&&n.transB?r="value += _A_T(a) * _B_T(b);":n.transA&&!n.transB?r="value += _A_T(a) * _B(b);":!n.transA&&n.transB?r="value += _A(a) * _B_T(b);":!n.transA&&!n.transB&&(r="value += _A(a) * _B(b);");let i=c.length,s=t.length===3?`int c[${t[2].dims.length}];`:"",p=t.length===3?"bcastIndices_C(indices, c);":"",h=t.length===3?"value += beta * _C(c);":"",m=`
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
      }`;return{...e,output:{dims:c,type:t[0].type,textureType:0},variables:[{name:"alpha",type:"float",data:n.alpha},{name:"beta",type:"float",data:n.beta}],shaderSource:m}},cf=(e,t)=>{if(!e)throw new Error("Input is missing");if(t.isOptionalC&&(e.length<2||e.length>3))throw new Error("Invaid input shape.");if(!t.isOptionalC&&e.length!==3)throw new Error("Gemm requires 3 inputs");if(e.length===3&&e[2].dims.length!==1&&e[2].dims.length!==2)throw new Error("Invalid input shape of C");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64"||e.length===3&&e[2].type!=="float32"&&e[2].type!=="float64")throw new Error("Invalid input type.");if(e[0].type!==e[1].type||e.length===3&&e[0].type!==e[2].type)throw new Error("Input types are mismatched")}}),Fw,Bw,pf,hf,ff,mf,gf,uE=C(()=>{"use strict";et(),Ie(),Fw=(e,t,n)=>(gf(t),[e.run(ff(e,t,n),t)]),Bw=e=>{let t=e.attributes.getFloat("scale"),n=e.attributes.getFloats("bias");return Be({scale:t,bias:n})},pf={name:"ImageScaler",inputNames:["X"],inputTypes:[0]},hf=(e,t,n,o)=>{let u=n[0].dims.slice(),l=u.length,d=`
      ${mf(o.bias.length)}
      float process(int indices[${l}]) {
        return _X(indices) * scale + getBias(bias, indices[1]);
      }`;return{...t,output:{dims:u,type:n[0].type,textureType:0},variables:[{name:"bias",type:"float",arrayLength:o.bias.length,data:o.bias},{name:"scale",type:"float",data:o.scale}],shaderSource:d}},ff=(e,t,n)=>{let o={...pf,cacheHint:n.cacheKey};return{...o,get:()=>hf(e,o,t,n)}},mf=e=>{let t=[`float getBias(float bias[${e}], int channel) {`];for(let n=0;n<e;++n)n===0?t.push(`	if (channel == ${n}) { return bias[${n}]; }`):n===e-1?t.push(`	else { return bias[${n}]; }`):t.push(`	else if (channel == ${n}) { return bias[${n}]; }`);return t.push("	}"),t.join(`
`)},gf=e=>{if(!e||e.length!==1)throw new Error("ImageScaler requires 1 input.");if(e[0].dims.length!==4)throw new Error("Invalid input shape.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")}}),Lw,jw,ps,bf,yf,_f,wf,vf,xf,lE=C(()=>{"use strict";qe(),Ie(),Lw=(e,t,n)=>{xf(t);let o=e.run(yf(t[0]),t);return[e.run(vf(e,t[0],n,o.dims),[t[0],o,t[1],t[2]])]},jw=e=>e.attributes.getFloat("epsilon",1e-5),ps={name:"InstanceNormalization_MeanAndVariance",inputNames:["X"],inputTypes:[0]},bf=(e,t)=>{let n=t.dims.slice(),o=n[1],u=n[2]*n[3],l=[n[0],o],d=`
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
      }`;return{...e,output:{dims:l,type:t.type,textureType:4},shaderSource:d}},yf=e=>({...ps,get:()=>bf(ps,e)}),_f={name:"InstanceNormalization_ComputeOutput",inputNames:["X","MeanAndVariance","Scale","B"],inputTypes:[0,4,0,0]},wf=(e,t,n,o,u)=>{let l=Te(e.session.backend.glContext.version),[d,c]=e.calculateTextureWidthAndHeight(u,4),[a,r]=[d/4,c],i=`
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
      }`;return{...t,output:{dims:n.dims,type:n.type,textureType:0},variables:[{name:"epsilon",type:"float",data:o}],shaderSource:i}},vf=(e,t,n,o)=>{let u={..._f,cacheHint:`${n}`};return{...u,get:()=>wf(e,u,t,n,o)}},xf=e=>{if(!e||e.length!==3)throw new Error("InstanceNormalization requires 3 inputs.");let t=e[0],n=e[1],o=e[2];if(t.dims.length<3||n.dims.length!==1||o.dims.length!==1)throw new Error("Invalid input shape.");if(n.dims[0]!==t.dims[1]||o.dims[0]!==t.dims[1])throw new Error("Input shapes are mismatched.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||o.type!=="float32"&&o.type!=="float64")throw new Error("Invalid input type.");if(e[0].dims.length!==4)throw new Error("Only support 4-D input shape.")}});function dE(e,t){let n=e[0].dims[1],o=e[0].dims.length,u=-Math.floor((t.size-1)/2),l=Math.ceil((t.size-1)/2),d=`float(${t.alpha}) / float(${t.size})`,c=`float(${t.bias})`,a=`float(${t.beta})`,r=`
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
    }`;return{...jl,cacheHint:t.cacheKey,output:{dims:e[0].dims,type:e[0].type,textureType:0},shaderSource:r}}function cE(e,t){return{...jl,cacheHint:t.cacheKey,get:()=>dE(e,t)}}var Uw,Vw,jl,$f,pE=C(()=>{"use strict";et(),Ie(),Uw=(e,t,n)=>($f(t),[e.run(cE(t,n),t)]),Vw=e=>{let t=e.attributes.getFloat("alpha",1e-4),n=e.attributes.getFloat("beta",.75),o=e.attributes.getFloat("bias",1),u=e.attributes.getInt("size");return Be({alpha:t,beta:n,bias:o,size:u})},jl={name:"LRN",inputNames:["X"],inputTypes:[0]},$f=e=>{if(!e||e.length!==1)throw new Error("LRN requires 1 input.");if(e[0].dims.length!==4)throw new Error('currently only support LRN for input with "NCHW" format');if(e[0].type!=="float32")throw new Error("input should be float type")}}),Tf,ol,qw,Gw,Ww,Sf,If,Of,Ef,Af,Pf,kf,Df,hE=C(()=>{"use strict";et(),De(),qe(),Ie(),Tf={name:"Pad",inputNames:["A"],inputTypes:[0]},ol=(e,t,n)=>(Of(t),[e.run({...Tf,cacheHint:n.cacheKey,get:()=>If(e,t[0],n)},t)]),qw=e=>{let t=e.attributes.getString("mode","constant"),n=e.attributes.getFloat("value",0),o=e.attributes.getInts("pads");return Be({mode:t,value:n,pads:o})},Gw=(e,t,n)=>{Ef(t);let o=Sf(e,t,n);return ol(e,[t[0]],o)},Ww=e=>e.attributes.getString("mode","constant"),Sf=(e,t,n)=>{if(!e.session.isInitializer(t[1].dataId)||t.length>=3&&!e.session.isInitializer(t[2].dataId))throw new Error("dynamic pad attributes are not allowed");let o=Array.from(t[1].integerData),u=t.length>=3?t[2].floatData[0]:0;return Be({mode:n,pads:o,value:u})},If=(e,t,n)=>{let o=he.padShape(t.dims.slice(),n.pads),u=o.length,l=`
      ${Af(e,t,n)}
      float process(int[${u}] indices) {
          return padA(indices);
      }`;return{name:"Pad",inputNames:["A"],inputTypes:[0],output:{dims:o,type:t.type,textureType:0},shaderSource:l}},Of=e=>{if(!e||e.length!==1)throw new Error("Pad requires 1 input");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},Ef=e=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Pad requires 2 or 3 inputs");if(e[1].type!=="int32")throw new Error("Invalid input type.");if(e.length>=3&&e[2].type==="string")throw new Error("Invalid input type.")},Af=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),[u,l]=e.calculateTextureWidthAndHeight(t.dims,0),d=he.computeStrides(t.dims);switch(n.mode){case"constant":return Pf(o,t.dims,d,u,l,n.pads,n.value);case"reflect":return kf(o,t.dims,d,u,l,n.pads);case"edge":return Df(o,t.dims,d,u,l,n.pads);default:throw new Error("Invalid mode")}},Pf=(e,t,n,o,u,l,d)=>{let c=t.length,a="";for(let r=c-1;r>=0;--r)a+=`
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
      `},kf=(e,t,n,o,u,l)=>{let d=t.length,c="";for(let a=d-1;a>=0;--a)c+=`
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
      `},Df=(e,t,n,o,u,l)=>{let d=t.length,c="";for(let a=d-1;a>=0;--a)c+=`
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
      `}}),Hw,Kw,hs,Xw,Zw,Yw,Jw,fs,ms,Cf,gs,Qw,ii,bs,oi,Nf,fE=C(()=>{"use strict";et(),De(),Ie(),Hw=(e,t,n)=>{ii(t);let o={name:"AveragePool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...o,get:()=>hs(t,o,!1,n)},t)]},Kw=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),o=e.attributes.getInt("count_include_pad",0)!==0,u=e.attributes.getInts("kernel_shape"),l=e.attributes.getInts("strides",[]),d=e.attributes.getInts("pads",[]);if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");return Be({autoPad:t,ceilMode:n,countIncludePad:o,kernelShape:u,strides:l,pads:d})},hs=(e,t,n,o)=>{let[u,l]=ms(e,o,n),d=he.size(u.kernelShape),c="value += _X(x);",a="";u.countIncludePad?a+=`value /= float(${d});`:a+=`value /= float(${d} - pad);`;let r=`
        ${bs(e[0].dims,u,c,a,"0.0")}
      `;return{...t,output:{dims:l,type:e[0].type,textureType:0},shaderSource:r}},Xw=(e,t,n)=>{ii(t);let o={name:"GlobalAveragePool",inputNames:["X"],inputTypes:[0],cacheHint:`${n.countIncludePad}`};return[e.run({...o,get:()=>hs(t,o,!0,n)},t)]},Zw=e=>{let t=e.attributes.getInt("count_include_pad",0)!==0;return Be({autoPad:"",ceilMode:0,countIncludePad:t,kernelShape:[],strides:[],pads:[]})},Yw=(e,t,n)=>{ii(t);let o={name:"MaxPool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...o,get:()=>fs(t,o,!1,n)},t)]},Jw=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),o=e.attributes.getInts("kernel_shape"),u=e.attributes.getInts("strides",[]),l=e.attributes.getInts("pads",[]),d=e.attributes.getInt("storage_order",0),c=e.attributes.getInts("dilations",[]);if(d!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");return Be({autoPad:t,ceilMode:n,countIncludePad:!1,kernelShape:o,strides:u,pads:l,storageOrder:d,dilations:c})},fs=(e,t,n,o)=>{let[u,l]=ms(e,o,n),d=`
      ${bs(e[0].dims,u,`
      value = max(_X(x), value);
    `,"","-1e5")}
    `;return{...t,output:{dims:l,type:e[0].type,textureType:0},shaderSource:d}},ms=(e,t,n)=>{let o=e[0].dims.slice(),u=Object.hasOwnProperty.call(t,"dilations"),l=t.kernelShape.slice(),d=t.strides.slice(),c=u?t.dilations.slice():[],a=t.pads.slice();Do.adjustPoolAttributes(n,o,l,d,c,a);let r=Do.computePoolOutputShape(n,o,d,c,l,a,t.autoPad),i=Object.assign({},t);return u?Object.assign(i,{kernelShape:l,strides:d,pads:a,dilations:c,cacheKey:t.cacheKey}):Object.assign(i,{kernelShape:l,strides:d,pads:a,cacheKey:t.cacheKey}),[i,r]},Cf={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[],cacheKey:""},gs={name:"GlobalMaxPool",inputNames:["X"],inputTypes:[0]},Qw=(e,t)=>(ii(t),[e.run({...gs,get:()=>fs(t,gs,!0,Cf)},t)]),ii=e=>{if(!e||e.length!==1)throw new Error("Pool ops requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},bs=(e,t,n,o,u)=>{let l=e.length;if(t.kernelShape.length<=2){let d=t.kernelShape[t.kernelShape.length-1],c=t.strides[t.strides.length-1],a=t.pads[t.pads.length/2-1],r=t.pads[t.pads.length-1],i=e[l-1],s="",p="",h="";if(a+r!==0?s=`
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
      `}else{let d=he.size(t.kernelShape),c=he.computeStrides(t.kernelShape),a=c.length,r=t.pads.length,i=Nf(a),s=oi(e,"inputDims"),p=oi(t.pads,"pads"),h=oi(c,"kernelStrides"),m=oi(t.strides,"strides"),b=t.pads.reduce((w,y)=>w+y),x="";return b?x=`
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
      `}},oi=(e,t)=>{let n="";for(let o=0;o<e.length;o++)n+=`
      ${t}[${o}] = ${e[o]};
    `;return n},Nf=e=>`
  void offsetToIndices(int offset, int[${e}] strides, out int[${e}] indices) {
    if (${e} == 0) {
      return;
    }
    for (int i = 0; i < ${e} - 1; ++i) {
      indices[i] = offset / strides[i];
      offset -= indices[i] * strides[i];
    }
    indices[${e} - 1] = offset;
  }`}),dr,_r,zf,Rf,e1,t1,r1,n1,i1,o1,a1,mE=C(()=>{"use strict";et(),Ko(),De(),Ie(),dr=(e,t,n,o,u)=>{Rf(t);let l={name:o,inputNames:["A"],inputTypes:[0]};return[e.run({...l,cacheHint:n.cacheKey,get:()=>zf(e,t,n,o,u,l)},t)]},_r=e=>{let t=e.attributes.getInts("axes",[]),n=e.attributes.getInt("keepdims",1)===1;return Be({axes:t,keepDims:n})},zf=(e,t,n,o,u,l)=>{let d=[],c=t[0].dims.length||1,a=[],r=he.normalizeAxes(n.axes,t[0].dims.length),i=u(t,r),s=i[1];for(let h=0;h<t[0].dims.length;h++)r.indexOf(h)>=0||r.length===0?(n.keepDims&&d.push(1),s=`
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
      }`;return{...l,output:{dims:d,type:t[0].type,textureType:0},shaderSource:p}},Rf=e=>{if(!e||e.length!==1)throw new Error("Reduce op requires 1 input.");if(Ri.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},e1=(e,t,n)=>dr(e,t,n,"ReduceSum",()=>["value = 0.0;","value += _A(inputIdx);",""]),t1=(e,t,n)=>dr(e,t,n,"ReduceMean",(o,u)=>{let l=1;for(let d=0;d<o[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&(l*=o[0].dims[d]);return["value = 0.0;","value += _A(inputIdx);",`value /= ${l}.;`]}),r1=(e,t,n)=>dr(e,t,n,"ReduceMax",(o,u)=>{let l=[];for(let d=0;d<o[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`inputIdx[${d}] = 0;`);return[`${l.join(`
`)}
value = _A(inputIdx);`,"value = max(value, _A(inputIdx));",""]}),n1=(e,t,n)=>dr(e,t,n,"ReduceMin",(o,u)=>{let l=[];for(let d=0;d<o[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`inputIdx[${d}] = 0;`);return[`${l.join(`
`)}
value = _A(inputIdx);`,"value = min(value, _A(inputIdx));",""]}),i1=(e,t,n)=>dr(e,t,n,"ReduceProd",()=>["value = 1.0;","value *= _A(inputIdx);",""]),o1=(e,t,n)=>dr(e,t,n,"ReduceLogSum",()=>["value = 0.0;","value += _A(inputIdx);","value = log(value);"]),a1=(e,t,n)=>dr(e,t,n,"ReduceLogSumSquare",()=>["float t; value = 0.0;","t = _A(inputIdx); value += t * t;",""])}),s1,gE=C(()=>{"use strict";De(),s1=(e,t)=>{let n=he.calculateReshapedDims(t[0].dims,t[1].integerData);return e.session.pack?[e.reshapePacked(t[0],n)]:[e.reshapeUnpacked(t[0],n)]}}),ys,al,u1,l1,Oi,Mf,sl,No,d1=C(()=>{"use strict";et(),qe(),Ie(),ys={name:"Upsample",inputNames:["X"],inputTypes:[0]},al=(e,t,n)=>(sl(t,n),[e.run({...ys,cacheHint:n.cacheKey,get:()=>Mf(e,t,n)},t)]),u1=e=>Oi(e,7),l1=e=>Oi(e,9),Oi=(e,t)=>{let n=t>=10,o=e.attributes.getString("mode","nearest");if(o!=="nearest"&&o!=="linear"&&(t<11||o!=="cubic"))throw new Error(`unrecognized mode: ${o}`);let u=[];t<9&&(u=e.attributes.getFloats("scales"),No(u,o,n));let l=e.attributes.getFloat("extrapolation_value",0),d=t>10?e.attributes.getString("coordinate_transformation_mode","half_pixel"):"asymmetric";if(["asymmetric","pytorch_half_pixel","tf_half_pixel_for_nn","align_corners","tf_crop_and_resize","half_pixel"].indexOf(d)===-1)throw new Error(`coordinate_transform_mode '${d}' is not supported`);let c=d==="tf_crop_and_resize",a=c,r=o==="nearest"&&t>=11?e.attributes.getString("nearest_mode","round_prefer_floor"):"";if(["round_prefer_floor","round_prefer_ceil","floor","ceil",""].indexOf(r)===-1)throw new Error(`nearest_mode '${r}' is not supported`);let i=e.attributes.getFloat("cubic_coeff_a",-.75),s=e.attributes.getInt("exclude_outside",0)!==0;if(s&&o!=="cubic")throw new Error("exclude_outside can be set to 1 only when mode is CUBIC.");let p=t<11?!0:o==="nearest"&&d==="asymmetric"&&r==="floor",h=0,m=0,b=0;return t>10?e.inputs.length>2?(h=1,m=2,b=3):(m=1,b=2):t===9&&(m=1),Be({opset:t,isResize:n,mode:o,scales:u,extrapolationValue:l,coordinateTransformMode:d,useExtrapolation:a,needRoiInput:c,nearestMode:r,cubicCoefficientA:i,excludeOutside:s,useNearest2xOptimization:p,roiInputIdx:h,scalesInputIdx:m,sizesInputIdx:b})},Mf=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),[u,l]=e.calculateTextureWidthAndHeight(t[0].dims,0),d=t[0].dims.map((b,x)=>Math.floor(b*n.scales[x])),[c,a]=e.calculateTextureWidthAndHeight(d,0),r=d.length,i=new Array(r),s=new Array(r),p=`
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
    }`;return{...ys,output:{dims:d,type:t[0].type,textureType:0},shaderSource:m,variables:[{name:"scales",type:"int",arrayLength:n.scales.length,data:n.scales.map(b=>Math.ceil(b))}]}},sl=(e,t)=>{if(!e||t.opset<9&&e.length!==1||t.opset>=9&&t.opset<11&&e.length!==2||t.opset>=11&&e.length<2)throw new Error("invalid inputs.");if(t.scales.length>0&&e[0].dims.length!==t.scales.length)throw new Error("Invalid input shape.");if(e[0].type==="string")throw new Error("Invalid input tensor types.")},No=(e,t,n)=>{if(n){for(let o of e)if(o<=0)throw new Error("Scale value should be greater than 0.")}else for(let o of e)if(o<1)throw new Error("Scale value should be greater than or equal to 1.");if((t==="linear"||t==="cubic")&&e.length!==2&&(e.length!==4||e[0]!==1||e[1]!==1))throw new Error(`'Linear' mode and 'Cubic' mode only support 2-D inputs ('Bilinear', 'Bicubic')         or 4-D inputs with the corresponding outermost 2 scale values being 1         in the ${n?"Resize":"Upsample"} opeartor.`)}}),co,ul,c1,p1,Ff,Bf,Lf,jf,bE=C(()=>{"use strict";qe(),Ie(),er(),Bn(),d1(),co={name:"Resize",inputNames:["A"],inputTypes:[2]},ul=(e,t,n)=>(sl(t,n),[e.run({...co,cacheHint:n.cacheKey,get:()=>Ff(e,t,n)},t)]),c1=e=>Oi(e,10),p1=e=>Oi(e,11),Ff=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),[u,l]=Bf(t,n);if(u.every(y=>y===1)&&n.coordinateTransformMode!=="tf_crop_and_resize")return{...co,output:{dims:l,type:t[0].type,textureType:2},hasMain:!0,shaderSource:`void main() {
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
                `;break;default:throw new Error(`resize (packed) does not support coordinateTransformMode:                                 '${n.coordinateTransformMode}'`)}let b=vr(d),x=Ni(),w=`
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
        `;return{...co,output:{dims:l,type:t[0].type,textureType:2},hasMain:!0,shaderSource:w}},Bf=(e,t)=>{let n=e[0].dims,o=t.scales,u;if(o.length===0){let d=e[t.scalesInputIdx];if(d&&d.size!==0){if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");o=Lf(d,t.mode,t.isResize)}else{let c=e[t.sizesInputIdx];if(!c||c.size===0)throw new Error("Either scales or sizes MUST be provided as input.");u=Array.from(c.integerData),o=jf(u,n,t.mode,t.isResize)}}else if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");let l=u||n.map((d,c)=>Math.floor(d*o[c]));return[o,l]},Lf=(e,t,n)=>{let o=Array.from(e.floatData);return No(o,t,n),o},jf=(e,t,n,o)=>{let u=t.length,l=new Array(u);for(let d=0,c=u;d<c;d++)if(t[d]===0){if(e[d]!==0)throw new Error("Input dim is zero but required output dim is non-zero.");l[d]=1}else l[d]=e[d]/t[d];return No(l,n,o),l}}),h1,Uf,yE=C(()=>{"use strict";Fn(),h1=(e,t)=>(Uf(t),[new ft([t[0].dims.length],"int32",void 0,void 0,new Int32Array(t[0].dims))]),Uf=e=>{if(!e||e.length!==1)throw new Error("Shape requires 1 input.")}}),po,f1,m1,_s,Vf,g1,qf,Gf,_E=C(()=>{"use strict";et(),Ko(),De(),Ie(),po={name:"Slice",inputNames:["A"],inputTypes:[0]},f1=(e,t,n)=>(Vf(t),[e.run({...po,cacheHint:n.cacheKey,get:()=>_s(e,t[0],n)},t)]),m1=e=>{let t=e.attributes.getInts("starts"),n=e.attributes.getInts("ends"),o=e.attributes.getInts("axes",[]);return Be({starts:t,ends:n,axes:o})},_s=(e,t,n)=>{let o=n.axes.length===0?t.dims.slice(0).map((i,s)=>s):n.axes,u=he.normalizeAxes(o,t.dims.length),l=n.starts.map((i,s)=>i>t.dims[u[s]]-1?t.dims[u[s]]:he.normalizeAxis(i,t.dims[u[s]])),d=n.ends.map((i,s)=>i>t.dims[u[s]]-1?t.dims[u[s]]:he.normalizeAxis(i,t.dims[u[s]])),c=t.dims.slice(),a=[];for(let i=0;i<u.length;i++)c[u[i]]=d[i]-l[i],l[i]>0&&a.push(`outputIdx[${u[i]}] += ${l[i]};`);let r=`
      float process(int outputIdx[${c.length}]) {
        ${a.join(`
      `)}
        return _A(outputIdx);
      }`;return{...po,output:{dims:c,type:t.type,textureType:0},shaderSource:r}},Vf=e=>{if(!e||e.length!==1)throw new Error("Slice requires 1 input.");if(Ri.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},g1=(e,t)=>{Gf(t);let n=qf(e,t);return[e.run({...po,cacheHint:n.cacheKey,get:()=>_s(e,t[0],n)},[t[0]])]},qf=(e,t)=>{if(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)||t.length>=4&&!e.session.isInitializer(t[3].dataId)||t.length>=5&&!e.session.isInitializer(t[4].dataId))throw new Error("dynamic slice attributes are not allowed");if(t.length>=5&&t[4].integerData.some(d=>d!==1))throw new Error("currently non-1 steps is not supported for Slice");let n=Array.from(t[1].integerData),o=Array.from(t[2].integerData),u=t.length>=4?Array.from(t[3].integerData):[],l=`${u};${n};${o}`;return{starts:n,ends:o,axes:u,cacheKey:l}},Gf=e=>{if(!e||e.length<3||e.length>5)throw new Error("Invalid input number.");if(e[1].type!=="int32"||e[1].dims.length!==1)throw new Error("Invalid input type.");if(e[2].type!=="int32"||e[2].dims.length!==1)throw new Error("Invalid input type.");if(e.length>=4&&(e[3].type!=="int32"||e[3].dims.length!==1))throw new Error("Invalid input type.");if(e.length>=5&&(e[4].type!=="int32"||e[4].dims.length!==1))throw new Error("Invalid input type.")}}),ws,vs,xs,b1,y1,_1,w1,$s,Wf,Hf,Kf,Ts,wE=C(()=>{"use strict";et(),De(),qe(),Ie(),Ll(),ws={name:"SoftmaxComputeMax",inputNames:["A"],inputTypes:[0]},vs={name:"SoftmaxComputeScale",inputNames:["A","Max"],inputTypes:[0,0]},xs={name:"SoftMax",inputNames:["A","Max","Norm"],inputTypes:[0,0,0]},b1=(e,t,n)=>{Ts(t);let o=t[0].dims.slice(),u=he.normalizeAxis(n.axis,o.length),l=he.sizeToDimension(o,u),d=he.sizeFromDimension(o,u);return $s(e,t,n,l,d)},y1=e=>Be({axis:e.attributes.getInt("axis",1)}),_1=e=>Be({axis:e.attributes.getInt("axis",-1)}),w1=(e,t,n)=>{Ts(t);let o=t[0].dims.slice(),u=he.normalizeAxis(n.axis,o.length),l=o.length,d=u!==l-1,c=[],a=[],r=[],i;d&&(a=Array.from({length:l}).map((m,b)=>b),a[u]=l-1,a[l-1]=u,a.map(m=>c.push(o[m])),i=Be({perm:a}),r=ki(e,t,i));let s=d?he.sizeToDimension(c,l-1):he.sizeToDimension(o,l-1),p=d?he.sizeFromDimension(c,l-1):he.sizeFromDimension(o,l-1),h=$s(e,d?r:t,n,s,p);return d?ki(e,h,i):h},$s=(e,t,n,o,u)=>{let l=Wf(e,t[0],o,u,[o]),d=e.run({...ws,cacheHint:n.cacheKey,get:()=>l},t),c=Hf(e,t[0],o,u,l.output.dims,[o]),a=e.run({...vs,cacheHint:n.cacheKey,get:()=>c},[t[0],d]),r=Kf(e,t[0],o,u,l.output.dims,c.output.dims);return[e.run({...xs,cacheHint:n.cacheKey,get:()=>r},[t[0],d,a])]},Wf=(e,t,n,o,u)=>{let[l,d]=e.calculateTextureWidthAndHeight(t.dims,0),c=u.length;if(n<1||o<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1)throw new Error("Dimensionality of the output should be 1");if(u[0]!==n)throw new Error("Shape of the output should be equal to logical row count");let a=Te(e.session.backend.glContext.version),r=`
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
      }`;return{...ws,output:{dims:u,type:t.type,textureType:0},shaderSource:r}},Hf=(e,t,n,o,u,l)=>{let[d,c]=e.calculateTextureWidthAndHeight(t.dims,0),a=l.length;if(n<1||o<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(l.length!==1)throw new Error("Dimensionality of the output should be 1");if(l[0]!==n)throw new Error("Shape of the output should be equal to logical row count");if(u.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(u[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=Te(e.session.backend.glContext.version),i=`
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
      }`;return{...vs,output:{dims:l,type:t.type,textureType:0},shaderSource:i}},Kf=(e,t,n,o,u,l)=>{let[d,c]=e.calculateTextureWidthAndHeight(t.dims,0),a=t.dims.length;if(n<1||o<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1||l.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(u[0]!==n||l[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=`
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
    }`;return{...xs,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:r}},Ts=e=>{if(!e||e.length!==1)throw new Error("Softmax requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type")}}),Ss,v1,x1,Xf,Zf,Yf,vE=C(()=>{"use strict";et(),De(),Ie(),Ss={name:"Split",inputNames:["A"],inputTypes:[0]},v1=(e,t,n)=>{Yf(t);let o=he.normalizeAxis(n.axis,t[0].dims.length),u=Xf(e,t,o,n),l=[];for(let d=0;d<u;++d)l.push(e.run({...Ss,cacheHint:`${n.cacheKey};${d}`,get:()=>Zf(e,t[0],n,o,d)},t));return l},x1=e=>{let t=e.attributes.getInt("axis",0),n=e.attributes.getInts("split",[]),o=e.outputs.length;return Be({axis:t,split:n,numOutputs:o})},Xf=(e,t,n,o)=>{let[,u]=Wu.splitShape(t[0].dims,n,o.split,o.numOutputs);return u.length},Zf=(e,t,n,o,u)=>{let[l,d]=Wu.splitShape(t.dims,o,n.split,n.numOutputs),c=d[u],a=l[u],r=`
      float process(int indices[${a.length}]) {
        indices[${o}] += ${c};
        return _A(indices);
      }
    `;return{...Ss,cacheHint:`${n.cacheKey}:${u}`,output:{dims:a,type:t.type,textureType:0},shaderSource:r}},Yf=e=>{if(!e||e.length!==1)throw new Error("Split requires one input.");if(e[0].type!=="int8"&&e[0].type!=="uint8"&&e[0].type!=="int16"&&e[0].type!=="uint16"&&e[0].type!=="int32"&&e[0].type!=="uint32"&&e[0].type!=="float32"&&e[0].type!=="float64"&&e[0].type!=="bool")throw new Error("Invalid input type.")}}),ll,$1,T1,Jf,Qf,xE=C(()=>{"use strict";De(),ll=(e,t,n)=>{Jf(t);let o=he.squeezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],o)]},$1=(e,t)=>(Qf(t),ll(e,[t[0]],Array.from(t[1].integerData))),T1=e=>e.attributes.getInts("axes"),Jf=e=>{if(!e||e.length!==1)throw new Error("Squeeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},Qf=e=>{if(!e||e.length!==2)throw new Error("Squeeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),S1,em,tm,$E=C(()=>{"use strict";qe(),Ie(),S1=(e,t)=>{tm(t);let n={name:"Sum",inputNames:t.map((o,u)=>`X${u}`),inputTypes:new Array(t.length).fill(0)};return[e.run({...n,get:()=>em(e,t,n)},t)]},em=(e,t,n)=>{let o=Te(e.session.backend.glContext.version),u=t[0].dims.slice(),l=`
      void main() {
        vec4 result = ${t.map((d,c)=>`${o.texture2D}(X${c},TexCoords)`).join(" + ")};
        ${o.output} = result;
      }
    `;return{...n,output:{dims:u,type:t[0].type,textureType:0},hasMain:!0,shaderSource:l}},tm=e=>{if(!e||e.length===0)throw new Error("Sum requires inputs.");let t=e[0].dims.length;for(let n=1;n<e.length;n++){if(t!==e[n].dims.length)throw new Error("Input shapes are mismatched.");for(let o=0;o<t;o++)if(e[0].dims[o]!==e[n].dims[o])throw new Error("Input shapes are not matched.")}if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.");for(let n=1;n<e.length;n++)if(e[0].type!==e[n].type)throw new Error("Input types are not matched.")}}),I1,rm,nm,TE=C(()=>{"use strict";Ko(),Ie(),I1=(e,t)=>{nm(t);let n={name:"Tile",inputNames:["A"],inputTypes:[0]};return[e.run({...n,get:()=>rm(e,t,n)},t)]},rm=(e,t,n)=>{let o=t[0].dims.slice(),u=new Array(o.length),l=[];for(let a=0;a<o.length;a++)u[a]=o[a]*t[1].numberData[a],l.push(`inputIdx[${a}] = int(mod(float(outputIdx[${a}]), ${o[a]}.));`);let d=u.length,c=`
      float process(int outputIdx[${d}]) {
        int inputIdx[${d}];
        ${l.join(`
`)}
        return _A(inputIdx);
      }
    `;return{...n,output:{dims:u,type:t[0].type,textureType:0},shaderSource:c}},nm=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 input.");if(e[1].dims.length!==1)throw new Error("The second input shape must 1 dimension.");if(e[1].dims[0]!==e[0].dims.length)throw new Error("Invalid input shape.");if(Ri.indexOf(e[0].type)===-1)throw new Error("Invalid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invalid repeat type.")}}),dl,O1,E1,im,om,SE=C(()=>{"use strict";De(),dl=(e,t,n)=>{im(t);let o=he.unsqueezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],o)]},O1=(e,t)=>(om(t),dl(e,[t[0]],Array.from(t[1].integerData))),E1=e=>e.attributes.getInts("axes"),im=e=>{if(!e||e.length!==1)throw new Error("Unsqueeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},om=e=>{if(!e||e.length!==2)throw new Error("Unsqueeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),A1,IE=C(()=>{"use strict";hO(),OO(),EO(),PO(),Bl(),nE(),iE(),oE(),aE(),sE(),uE(),lE(),pE(),Ml(),hE(),fE(),mE(),gE(),bE(),yE(),_E(),wE(),vE(),xE(),$E(),TE(),Ll(),fw(),SE(),d1(),A1=[["Abs","","6+",G_],["Acos","","7+",W_],["Add","","7+",S_],["And","","7+",I_],["Asin","","7+",H_],["Atan","","7+",K_],["AveragePool","","7+",Hw,Kw],["BatchNormalization","","7+",v_,x_],["Cast","","6+",M_,F_],["Ceil","","6+",Y_],["Clip","","6-10",Qu,X_],["Clip","","11+",Z_],["Concat","","4+",L_,j_],["Conv","","1+",rl,nl],["ConvTranspose","","1+",Ow,Ew],["Cos","","7+",J_],["Div","","7+",O_],["Dropout","","7+",el],["DepthToSpace","","1+",Pw,kw],["Equal","","7+",E_],["Elu","","6+",Q_,ew],["Exp","","6+",tw],["Flatten","","1+",Dw,Cw],["Floor","","6+",rw],["FusedConv","com.microsoft","1+",rl,nl],["Gather","","1+",Nw,zw],["Gemm","","7-10",il,Rw],["Gemm","","11+",il,Mw],["GlobalAveragePool","","1+",Xw,Zw],["GlobalMaxPool","","1+",Qw],["Greater","","7+",A_],["Identity","","1+",el],["ImageScaler","","1+",Fw,Bw],["InstanceNormalization","","6+",Lw,jw],["LeakyRelu","","6+",nw,iw],["Less","","7+",P_],["LRN","","1+",Uw,Vw],["Log","","6+",ow],["MatMul","","1+",_w,ww],["MaxPool","","1+",Yw,Jw],["Mul","","7+",k_],["Neg","","6+",aw],["Not","","1+",sw],["Or","","7+",D_],["Pad","","2-10",ol,qw],["Pad","","11+",Gw,Ww],["Pow","","7+",C_],["PRelu","","7+",N_],["ReduceLogSum","","1+",o1,_r],["ReduceMax","","1+",r1,_r],["ReduceMean","","1+",t1,_r],["ReduceMin","","1+",n1,_r],["ReduceProd","","1+",i1,_r],["ReduceSum","","1-12",e1,_r],["ReduceSumSquare","","1+",a1,_r],["Relu","","6+",uw],["Reshape","","5+",s1],["Resize","","10",ul,c1],["Resize","","11+",ul,p1],["Shape","","1+",h1],["Sigmoid","","6+",lw],["Sin","","7+",dw],["Slice","","10+",g1],["Slice","","1-9",f1,m1],["Softmax","","1-12",b1,y1],["Softmax","","13+",w1,_1],["Split","","2-12",v1,x1],["Sqrt","","6+",cw],["Squeeze","","1-12",ll,T1],["Squeeze","","13+",$1],["Sub","","7+",z_],["Sum","","6+",S1],["Tan","","7+",pw],["Tanh","","6+",hw],["Tile","","6+",I1],["Transpose","","1+",ki,Aw],["Upsample","","7-8",al,u1],["Upsample","","9",al,l1],["Unsqueeze","","1-12",dl,E1],["Unsqueeze","","13+",O1],["Xor","","7+",R_]]});function OE(e){let t={},n;for(;(n=cl.exec(e))!==null;){let o=n[3].split(",").map(u=>{let l=u.trim().split(" ");return l&&l.length===2?{type:l[0],name:l[1]}:null}).filter(u=>u!==null);t[n[2]]={params:o,body:n[4]}}for(let o in t){let u=P1.replace("__FUNC__",o),l=new RegExp(u,"gm");for(;(n=l.exec(e))!==null;){let d=n[1],c=n[2],a=n[3].split(","),r=d?`${d} ${c};`:"",i=t[o].body,s="";t[o].params.forEach((h,m)=>{h&&(s+=`${h.type} ${h.name} = ${a[m]};
`)}),i=`${s}
 ${i}`,i=i.replace("return",`${c} = `);let p=`
      ${r}
      {
        ${i}
      }
      `;e=e.replace(n[0],p)}}return e=e.replace(cl,""),e}var cl,P1,EE=C(()=>{"use strict";cl=/@inline[\s\n\r]+(\w+)[\s\n\r]+([0-9a-zA-Z_]+)\s*\(([^)]*)\)\s*{(([^}]|[\n\r])*)}/gm,P1="(\\w+)?\\s+([_0-9a-zA-Z]+)\\s+=\\s+__FUNC__\\((.*)\\)\\s*;"});function _i(e,t){let n=[],o=[],u=t!=null&&Array.isArray(t)&&t.length===0,l=t==null||u?null:AE(t,e).sort(),d=0;for(let c=0;c<e.length;++c){if(l!=null){if(l[d]===c&&e[c]!==1)throw new Error(`Can't squeeze axis ${c} since its dim '${e[c]}' is not 1`);(l[d]==null||l[d]>c)&&e[c]===1&&(n.push(e[c]),o.push(c)),l[d]<=c&&d++}e[c]!==1&&(n.push(e[c]),o.push(c))}return{newShape:n,keptDims:o}}function AE(e,t){let n=t.length;return e=e==null?t.map((o,u)=>u):[].concat(e),ko(e.every(o=>o>=-n&&o<n),()=>`All values in axis param must be in range [-${n}, ${n}) but got axis ${e}`),ko(e.every(PE),()=>`All values in axis param must be integers but got axis ${e}`),e.map(o=>o<0?n+o:o)}function PE(e){return e%1===0}function kE(e){if(e.length===0)return 1;let t=e[0];for(let n=1;n<e.length;n++)t*=e[n];return t}function am(e){let t=Math.ceil(Math.sqrt(e));return[t,Math.ceil(e/t)]}var k1,D1=C(()=>{"use strict";Nt(),De(),k1=class{constructor(e){this.maxTextureSize=e}computeTextureWH(e,t){let n=this.computeTexture(e,t);return t&&t.isPacked&&(n[0]/=2,n[1]/=2),t&&t.reverseWH?[n[1],n[0]]:n}computeTexture(e,t){let n=t&&t.isPacked;if(e.length===0)return n?[2,2]:[1,1];let o=this.maxTextureSize;if(t&&t.breakAxis!==void 0){let d=t.breakAxis>=e.length?1:e.slice(t.breakAxis).reduce((a,r)=>a*r),c=t.breakAxis<=0?1:e.slice(0,t.breakAxis).reduce((a,r)=>a*r);if(d>o||c>o)We.verbose("TextureLayout",`Given width/height preferences were unattainable: shape:${e}, breakAxis:${t.breakAxis}`);else return[d,c]}let u=e.slice(0);n&&(o=o*2,u=u.map((d,c)=>c>=u.length-2?u[c]%2===0?u[c]:u[c]+1:u[c]),u.length===1&&(u=[2,u[0]])),u.length!==2&&(u=_i(u).newShape);let l=kE(u);return u.length<=1&&l<=o?[1,l]:u.length===2&&u[0]<=o&&u[1]<=o?u:u.length===3&&u[0]*u[1]<=o&&u[2]<=o?[u[0]*u[1],u[2]]:u.length===3&&u[0]<=o&&u[1]*u[2]<=o?[u[0],u[1]*u[2]]:u.length===4&&u[0]*u[1]*u[2]<=o&&u[3]<=o?[u[0]*u[1]*u[2],u[3]]:u.length===4&&u[0]<=o&&u[1]*u[2]*u[3]<=o?[u[0],u[1]*u[2]*u[3]]:n?am(l/4).map(d=>d*2):am(l)}}}),C1,DE=C(()=>{"use strict";De(),$r(),qe(),D1(),er(),C1=class extends Ln{constructor(e){super(e)}getFunctions(){return{...this.offsetToCoords(),...this.coordsToOffset(),...this.toVec(),...this.valueFrom(),...this.getCommonUtilFuncs(),...this.getInputsSamplingSnippets(),...this.getOutputSamplingSnippet()}}getCustomTypes(){return{}}offsetToCoords(){let e="offsetToCoords";return{offsetToCoords:new J(`
      vec2 ${e}(int offset, int width, int height) {
        int t = offset / width;
        int s = offset - t*width;
        vec2 coords = (vec2(s,t) + vec2(0.5,0.5)) / vec2(width, height);
        return coords;
      }
      `)}}coordsToOffset(){let e="coordsToOffset";return{coordsToOffset:new J(`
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
    `,d="floatTextureSetRGBA";return o[d]=new J(l),o}getUnpackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],o={},u="getOutputCoords";switch(t.length){case 0:o[u]=this.getOutputScalarCoords();break;case 1:o[u]=this.getOutputUnpacked1DCoords(t,n);break;case 2:o[u]=this.getOutputUnpacked2DCoords(t,n);break;case 3:o[u]=this.getOutputUnpacked3DCoords(t,n);break;case 4:o[u]=this.getOutputUnpacked4DCoords(t,n);break;case 5:o[u]=this.getOutputUnpacked5DCoords(t,n);break;case 6:o[u]=this.getOutputUnpacked6DCoords(t,n);break;default:throw new Error(`Unsupported output dimensionality: ${t.length}`)}let l=`
        void setOutput(float val) {
          ${Te(this.context.glContext.version).output} = vec4(val, 0, 0, 0);
        }
    `,d="floatTextureSetR";return o[d]=new J(l),o}getOutputScalarCoords(){return new J(`
      int getOutputCoords() {
        return 0;
      }
    `)}getOutputPacked1DCoords(e,t){let n=t,o="";return n[0]===1?(o=`
          int getOutputCoords() {
            return 2 * int(TexCoords.y * ${n[1]}.0);
          }
        `,new J(o)):n[1]===1?(o=`
          int getOutputCoords() {
            return 2 * int(TexCoords.x * ${n[0]}.0);
          }
        `,new J(o)):(o=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                 vec2(${n[0]}, ${n[1]}));
          return 2 * (resTexRC.y * ${n[0]} + resTexRC.x);
        }
      `,new J(o))}getOutputPacked2DCoords(e,t){let n="";if(bi.arraysEqual(e,t))return n=`
        ivec2 getOutputCoords() {
          return 2 * ivec2(TexCoords.xy * vec2(${t[0]}, ${t[1]}));
        }
      `,new J(n);let o=t,u=Math.ceil(e[1]/2);return n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${o[0]}, ${o[1]}));

          int index = resTexRC.y * ${o[0]} + resTexRC.x;

          // reverse r and c order for packed texture
          int r = imod(index, ${u}) * 2;
          int c = 2 * (index / ${u});

          return ivec2(r, c);
        }
      `,new J(n)}getOutputPacked3DCoords(e,t){let n=[t[0],t[1]],o=Math.ceil(e[2]/2),u=o*Math.ceil(e[1]/2),l=`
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
      `;return new J(l)}getOutputPackedNDCoords(e,t){let n=[t[0],t[1]],o=Math.ceil(e[e.length-1]/2),u=o*Math.ceil(e[e.length-2]/2),l=u,d="",c="b, r, c";for(let r=2;r<e.length-1;r++)l*=e[e.length-r-1],d=`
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
    `;return new J(a)}getOutputUnpacked1DCoords(e,t){let n=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          return resTexRC.y * ${t[0]} + resTexRC.x;
        }
      `;return new J(n)}getOutputUnpacked2DCoords(e,t){let n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          int r = index / ${e[1]};
          int c = index - r * ${e[1]};
          return ivec2(r, c);
        }
      `;return new J(n)}getOutputUnpacked3DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let c=o-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d"],d=u.map((c,a)=>{let r=`int ${l[a]} = index / ${c}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${c}`:`index -= ${l[a]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec3(r, c, d);
        }
      `,new J(n)}getOutputUnpacked4DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let c=o-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d","d2"],d=u.map((c,a)=>{let r=`int ${l[a]} = index / ${c}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${c}`:`index -= ${l[a]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
      ivec4 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec4(r, c, d, d2);
        }
      `,new J(n)}getOutputUnpacked5DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let c=o-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d","d2","d3"],d=u.map((c,a)=>{let r=`int ${l[a]} = index / ${c}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${c}`:`index -= ${l[a]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
      ivec5 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec5(r, c, d, d2, d3);
        }
      `,new J(n)}getOutputUnpacked6DCoords(e,t){let n="",o=e.length,u=null;o<2&&(u=[]),u=new Array(o-1),u[o-2]=e[o-1];for(let c=o-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d","d2","d3","d4"],d=u.map((c,a)=>{let r=`int ${l[a]} = index / ${c}`,i=a===u.length-1?`int ${l[a+1]} = index - ${l[a]} * ${c}`:`index -= ${l[a]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
     ivec6 getOutputCoords() {
         ivec2 resTexRC = ivec2(TexCoords.xy *
                               vec2(${t[0]}, ${t[1]}));
         int index = resTexRC.y * ${t[0]} + resTexRC.x;
         ${d}
         return ivec6(r, c, d, d2, d3, d4);
       }
     `,new J(n)}getCommonUtilFuncs(){let e={},t="uvFromFlat";e[t]=new J(`
    vec2 uvFromFlat(int texNumR, int texNumC, int index) {
      int texC = index / texNumR;
      int texR = index - texC * texNumR;
      // TODO: swap texR, texC order in following function so row is corresponding to u and column is corresponding to
      //       v.
      return (vec2(texR, texC) + halfCR) / vec2(texNumR, texNumC);
    }
    `),t="packedUVfrom1D",e[t]=new J(`
      vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
        int texelIndex = index / 2;
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="packedUVfrom2D",e[t]=new J(`
      vec2 packedUVfrom2D(int texNumR, int texNumC, int texelsInLogicalRow, int row, int col) {
        int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="packedUVfrom3D",e[t]=new J(`
      vec2 packedUVfrom3D(int texNumR, int texNumC,
          int texelsInBatch, int texelsInLogicalRow, int b,
          int row, int col) {
        int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = index / texNumC;
        int texC = index - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="sampleTexture";let n=Te(this.context.glContext.version);return e[t]=new J(`
        float sampleTexture(sampler2D textureSampler, vec2 uv) {
            return ${n.texture2D}(textureSampler, uv).r;
        }`),e}getInputsSamplingSnippets(){let e={},t=this.context.outputTextureLayout;return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o],l=is(n);u.isPacked?e[l]=this.getPackedSamplerFromInput(l,n,u):e[l]=this.getUnpackedSamplerFromInput(l,n,u);let d=JI(n);u.unpackedShape.length<=t.unpackedShape.length&&(u.isPacked?e[d]=this.getPackedSamplerAtOutputCoords(d,u,t,n):e[d]=this.getUnpackedSamplerAtOutputCoords(d,u,t,n))}),e}getPackedSamplerAtOutputCoords(e,t,n,o){let u=t.unpackedShape,l=n.unpackedShape,d=is(o),c=u.length,a=l.length,r=qt.getBroadcastDims(u,l),i=vr(a),s=a-c,p,h=Nn();c===0?p="":a<2&&r.length>=1?p="coords = 0;":p=r.map(S=>`coords.${h[S+s]} = 0;`).join(`
`);let m="";a<2&&c>0?m="coords":m=u.map((S,E)=>`coords.${h[E+s]}`).join(", ");let b="return outputValue;",x=he.size(u)===1,w=he.size(l)===1;if(c===1&&!x&&!w)b=`
        return vec4(outputValue.xy, outputValue.xy);
      `;else if(x&&!w)a===1?b=`
          return vec4(outputValue.x, outputValue.x, 0., 0.);
        `:b=`
          return vec4(outputValue.x);
        `;else if(r.length){let S=c-2,E=c-1;r.indexOf(S)>-1&&r.indexOf(E)>-1?b="return vec4(outputValue.x);":r.indexOf(S)>-1?b="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":r.indexOf(E)>-1&&(b="return vec4(outputValue.xx, outputValue.zz);")}let y=`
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
    `;return new J(T,["coordinates.getOutputCoords"])}getUnpackedSamplerAtOutputCoords(e,t,n,o){let u=[n.width,n.height],l=[t.width,t.height],d=t.unpackedShape.length,c=n.unpackedShape.length,a=t.unpackedShape,r=n.unpackedShape,i=is(o);if(d===c&&bi.arraysEqual(l,u)){let y=`
          float ${e}() {
            return sampleTexture(${o}, TexCoords);
          }
        `;return new J(y,["coordinates.sampleTexture"])}let s=vr(c),p=qt.getBroadcastDims(a,r),h=c-d,m,b=Nn();d===0?m="":c<2&&p.length>=1?m="coords = 0;":m=p.map(y=>`coords.${b[y+h]} = 0;`).join(`
`);let x="";c<2&&d>0?x="coords":x=t.unpackedShape.map((y,T)=>`coords.${b[T+h]}`).join(", ");let w=`
        float ${e}() {
          ${s} coords = getOutputCoords();
          ${m}
          return ${i}(${x});
        }
      `;return new J(w,["coordinates.getOutputCoords"])}getPackedSamplerFromInput(e,t,n){switch(n.unpackedShape.length){case 0:return this.getPackedSamplerScalar(e,t);case 1:return this.getPackedSampler1D(e,t,n);case 2:return this.getPackedSampler2D(e,t,n);case 3:return this.getPackedSampler3D(e,t,n);default:return this.getPackedSamplerND(e,t,n)}}getUnpackedSamplerFromInput(e,t,n){let o=n.unpackedShape;switch(o.length){case 0:return this.getUnpackedSamplerScalar(e,t,n);case 1:return this.getUnpackedSampler1D(e,t,n);case 2:return this.getUnpackedSampler2D(e,t,n);case 3:return this.getUnpackedSampler3D(e,t,n);case 4:return this.getUnpackedSampler4D(e,t,n);case 5:return this.getUnpackedSampler5D(e,t,n);case 6:return this.getUnpackedSampler6D(e,t,n);default:throw new Error(`Unsupported dimension ${o.length}-D`)}}getPackedSamplerScalar(e,t){let n=Te(this.context.glContext.version),o=`
          vec4 ${e}() {
            return ${n.texture2D}(${t}, halfCR);
          }
        `;return new J(o)}getPackedSampler1D(e,t,n){let o=[n.width,n.height],u=[o[1],o[0]],l=Te(this.context.glContext.version),d=`vec4 ${e}(int index) {
      vec2 uv = packedUVfrom1D(
      ${u[0]}, ${u[1]}, index);
      return ${l.texture2D}(${t}, uv);
    }`;return new J(d,["coordinates.packedUVfrom1D"])}getPackedSampler2D(e,t,n){let o=n.unpackedShape,u=[n.width,n.height],l=Te(this.context.glContext.version),d=u[0],c=u[1];if(u!=null&&bi.arraysEqual(o,u)){let s=`vec4 ${e}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${c}.0, ${d}.0);
        return ${l.texture2D}(${t}, uv);
      }`;return new J(s)}let a=u,r=Math.ceil(o[1]/2),i=`vec4 ${e}(int row, int col) {
      vec2 uv = packedUVfrom2D(${a[1]}, ${a[0]}, ${r}, row, col);
      return ${l.texture2D}(${t}, uv);
    }`;return new J(i,["coordinates.packedUVfrom2D"])}getPackedSampler3D(e,t,n){let o=n.unpackedShape,u=[n.width,n.height],l=[u[0],u[1]],d=Te(this.context.glContext.version);if(o[0]===1){let p=o.slice(1),h=[1,2],m=ti(o,p),b=["b","row","col"],x=JSON.parse(JSON.stringify(n));x.unpackedShape=m;let w=this.getPackedSamplerFromInput(e,t,x),y=`${w.routineBody}
      vec4 ${e}(int b, int row, int col) {
        return ${e}(${ri(b,h)});
      } `;return new J(y,w.dependencies)}let c=l[0],a=l[1],r=Math.ceil(o[2]/2),i=r*Math.ceil(o[1]/2),s=`vec4 ${e}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${a}, ${c}, ${i}, ${r}, b, row, col);
      return ${d.texture2D}(${t}, uv);}`;return new J(s,["coordinates.packedUVfrom3D"])}getPackedSamplerND(e,t,n){let o=n.unpackedShape,u=o.length,l=[n.width,n.height],d=Te(this.context.glContext.version),c=[l[0],l[1]],a=c[1],r=c[0],i=Math.ceil(o[u-1]/2),s=i*Math.ceil(o[u-2]/2),p="int b, int row, int col",h=`b * ${s} + (row / 2) * ${i} + (col / 2)`;for(let b=2;b<u-1;b++)p=`int b${b}, `+p,s*=o[u-b-1],h=`b${b} * ${s} + `+h;let m=`vec4 ${e}(${p}) {
      int index = ${h};
      int texR = index / ${r};
      int texC = index - texR * ${r};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}, ${a});
      return ${d.texture2D}(${t}, uv);
    }`;return new J(m)}getUnpackedSamplerScalar(e,t,n){let[o,u]=[n.width,n.height];if(o===1&&u===1){let d=`
          float ${e}() {
            return sampleTexture(${t}, halfCR);
          }
        `;return new J(d,["coordinates.sampleTexture"])}let l=`
        float ${e}() {
          int offset_${t} = coordsToOffset(TexCoords, ${o}, ${u});
          vec2 uv = uvFromFlat(${o}, ${u}, offset_${t});
          return sampleTexture(${t}, uv);
        }
      `;return new J(l,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler1D(e,t,n){let o=n.width,u=n.height;if(u===1&&o===1){let d=`
        float ${e}(int index) {
          return sampleTexture(${t}, halfCR);
        }
      `;return new J(d,["coordinates.sampleTexture"])}if(u===1){let d=`
          float ${e}(int index) {
            vec2 uv = vec2((float(index) + 0.5) / ${o}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new J(d,["coordinates.sampleTexture"])}if(o===1){let d=`
          float ${e}(int index) {
            vec2 uv = vec2(0.5, (float(index) + 0.5) / ${u}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new J(d,["coordinates.sampleTexture"])}let l=`
        float ${e}(int index) {
          vec2 uv = uvFromFlat(${o}, ${u}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new J(l,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler2D(e,t,n){let o=n.unpackedShape,u=[n.height,n.width];if(u!=null&&bi.arraysEqual(o,u)){let s=u[1],p=u[0],h=`
          float ${e}(int row, int col) {
            vec2 uv = (vec2(row, col) + halfCR) / vec2(${s}.0, ${p}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new J(h,["coordinates.sampleTexture"])}let{newShape:l,keptDims:d}=_i(o),c=l;if(c.length<o.length){let s=ti(o,c),p=JSON.parse(JSON.stringify(n));p.unpackedShape=s;let h=["col","row"],m=`
          ${this.getUnpackedSamplerFromInput(e,t,p).routineBody}
          float ${e}(int row, int col) {
            return ${e}(${ri(h,d)});
          }
        `;return new J(m,["coordinates.sampleTexture"])}let a=u[1],r=u[0];if(r===1){let s=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${a}, ${r});
            float index = dot(vec3(row, col, offset_${t}), vec3(${o[1]}, 1, 1));
            vec2 uv = vec2(0.5, (index + 0.5) / ${a}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new J(s,["coordinates.sampleTexture","coordinates.coordsToOffset"])}if(a===1){let s=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${a}, ${r});
            float index = dot(vec3(row, col, offset_${t}), vec3(${o[1]}, 1, 1));
            vec2 uv = vec2((index + 0.5) / ${r}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new J(s,["coordinates.sampleTexture","coordinates.coordsToOffset"])}let i=`
        float ${e}(int row, int col) {
          int index = col * ${o[1]} + row;
          vec2 uv = uvFromFlat(${a}, ${r}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new J(i,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler3D(e,t,n){let o=n.unpackedShape,u=o[1]*o[2],l=o[2],{newShape:d,keptDims:c}=_i(o),a=d;if(a.length<o.length){let p=ti(o,a),h=["batch","col","row"],m=JSON.parse(JSON.stringify(n));m.unpackedShape=p;let b=this.getUnpackedSamplerFromInput(e,t,m),x=c.reverse(),w=`
          ${b.routineBody}
          float ${e}(int batch, int row, int col) {
            return ${e}(${ri(h,x)});
          }
        `;return new J(w,b.dependencies)}let r=n.width,i=n.height,s=`
          float ${e}(int depth, int row, int col) {
            // Explicitly use integer operations as dot() only works on floats.
            int index = depth * ${u} + col * ${l} + row;
            vec2 uv = uvFromFlat(${r}, ${i}, index);
            return sampleTexture(${t}, uv);
          }
      `;return new J(s,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler4D(e,t,n){let o=n.unpackedShape,u=o[3],l=o[2]*u,d=o[1]*l,c=n.width,a=n.height,r=`
        float ${e}(int row, int col, int depth, int depth2) {
          int index = row * ${d} + col * ${l} +
              depth2 * ${u} + depth;
          vec2 uv = uvFromFlat(${c}, ${a}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new J(r,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler5D(e,t,n){let o=n.unpackedShape,u=o[4],l=o[3]*u,d=o[2]*l,c=o[1]*d,{newShape:a,keptDims:r}=_i(o);if(a.length<o.length){let h=ti(o,a),m=["row","col","depth","depth2","depth3"],b=JSON.parse(JSON.stringify(n));b.unpackedShape=h;let x=`
          ${this.getUnpackedSamplerFromInput(e,t,b).routineBody}
          float ${e}(int row, int col, int depth, int depth2, int depth3) {
            return ${e}(${ri(m,r)});
          }
        `;return new J(x,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let i=n.width,s=n.height,p=`
        float ${e}(int row, int col, int depth, int depth2, int depth3) {
          int index = row * ${c} + col * ${d} + depth * ${l} +
          depth3 * ${u} + depth2;
          vec2 uv = uvFromFlat(${i}, ${s}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new J(p,["coordinates.sampleTexture","coordinates.uvFromFlat"])}getUnpackedSampler6D(e,t,n){let o=n.unpackedShape,u=o[5],l=o[4]*u,d=o[3]*l,c=o[2]*d,a=o[1]*c,{newShape:r,keptDims:i}=_i(o);if(r.length<o.length){let m=ti(o,r),b=["row","col","depth","depth2","depth3","depth4"],x=JSON.parse(JSON.stringify(n));x.unpackedShape=m;let w=`
            ${this.getUnpackedSamplerFromInput(e,t,x).routineBody}
            float ${e}(int row, int col, int depth,
              int depth2, int depth3, int depth4) {
              return ${e}(${ri(b,i)});
            }
          `;return new J(w,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let s=n.width,p=n.height,h=`
          float ${e}(int row, int col, int depth,
            int depth2, int depth3, int depth4) {
            int index = row * ${a} + col * ${c} + depth * ${d} +
            depth2 * ${l} + depth3 * ${u} + depth4;
            vec2 uv = uvFromFlat(${s}, ${p}, index);
            return sampleTexture(${t}, uv);
          }
        `;return new J(h,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}toVec(){let e=this.context.outputTextureLayout,t=e.shape.length,n=e.strides,o=e.width,u=e.height,l=[];for(let c=0;c<t-1;++c)l.push(`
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
    `;return{toVec:new J(d,["coordinates.coordsToOffset"])}}valueFrom(){let e={};return this.context.programInfo.inputNames.forEach((t,n)=>{let o=this.context.inputTextureLayouts[n],u=(o.unpackedShape.length>0?o.unpackedShape:o.shape).length,l=`_${t}`;e[l]=new J(this.getValueFromSingle(t,u,o.width,o.height,!1),[`shapeUtils.indicesToOffset${l}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"]),l=l+"_T",e[l]=new J(this.getValueFromSingle(t,u,o.width,o.height,!0),[`shapeUtils.indicesToOffset${l}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"])}),e}getValueFromSingle(e,t,n,o,u){let l=`_${e}`;u&&(l=l+"_T");let d=Te(this.context.glContext.version);return`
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
        `}}}),N1,CE=C(()=>{"use strict";$r(),N1=class pl extends Ln{constructor(t){super(t)}getFunctions(){return{...this.encodeFloat32(),...this.decodeFloat32()}}getCustomTypes(){return{}}encodeFloat32(){return{encode:new J(`highp vec4 encode(highp float f) {
        return vec4(f, 0.0, 0.0, 0.0);
      }
        `)}}decodeFloat32(){return{decode:new J(`highp float decode(highp vec4 rgba) {
        return rgba.r;
      }
        `)}}encodeUint8(){let t=pl.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{encode:new J(`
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
        `)}}decodeUint8(){let t=pl.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{decode:new J(`
        highp float decode(highp vec4 rgba) {
          rgba = rgba * 255.0; // values need to be de-normalized from [0,1] to [0,255]
          ${t}
          highp float Sign = 1.0 - step(128.0,rgba[0])*2.0;
          highp float Exponent = 2.0 * mod(rgba[0],128.0) + step(128.0,rgba[1]) - 127.0;
          highp float Mantissa = mod(rgba[1],128.0)*65536.0 + rgba[2]*256.0 +rgba[3] + float(0x800000);
          highp float Result =  Sign * exp2(Exponent) * (Mantissa * exp2(-23.0 ));
          return Result;
      }
        `)}}static isLittleEndian(){let t=new ArrayBuffer(4),n=new Uint32Array(t),o=new Uint8Array(t);if(n[0]=3735928559,o[0]===239)return!0;if(o[0]===222)return!1;throw new Error("unknown endianness")}}}),z1,NE=C(()=>{"use strict";$r(),qe(),z1=class extends Ln{constructor(e){super(e)}getFunctions(){return{...this.setFragColor(),...this.getColorAsFloat()}}getCustomTypes(){return{}}setFragColor(){let e=Te(this.context.glContext.version);return{setFragColor:new J(`
        void setFragColor(float value) {
            ${e.output} = encode(value);
        }
        `,["encoding.encode"])}}getColorAsFloat(){return{getColorAsFloat:new J(`
        float getColorAsFloat(vec4 color) {
            return decode(color);
        }
        `,["encoding.decode"])}}}}),R1,zE=C(()=>{"use strict";$r(),R1=class wi extends Ln{constructor(t){super(t)}getFunctions(){return{...this.bcastIndex(),...this.bcastMatmulIndex(),...this.offsetToIndices(),...this.indicesToOffset(),...this.incrementIndices()}}getCustomTypes(){return{}}bcastIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((o,u)=>{let l=this.context.inputTextureLayouts[u].unpackedShape;if(l.length<=t){let d=l.length,c=t-d,a=`bcastIndices_${o}`,r="";for(let s=0;s<d;++s)r+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${c+s}]), ${l[s]}.0) );
          `;let i=`
        void ${a} (int bcastedIndices[${t}], out int realIndices[${d}]) {
          ${r}
        }
        `;n[a]=new J(i)}}),n}bcastMatmulIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((o,u)=>{let l=this.context.inputTextureLayouts[u].shape;if(!(l.length<2||l.length>t)){let d=l.length,c=t-d,a=`bcastMatmulIndices_${o}`,r="";for(let s=0;s<d-2;++s)r+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${c+s}]), ${l[s]}.0) );
          `;let i=`
        void ${a}(int bcastedIndices[${t}], out int realIndices[${d}]) {
          ${r}
          realIndices[${d-1}] = bcastedIndices[${t-1}];
          realIndices[${d-2}] = bcastedIndices[${t-2}];
        }
        `;n[a]=new J(i)}}),n}indicesToOffset(){let t={};return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o].shape,l=this.context.inputTextureLayouts[o].strides,d=u.length,c=`indicesToOffset_${n}`;t[c]=new J(wi.indexToOffsetSingle(c,d,l)),c=`indicesToOffset_${n}_T`,t[c]=new J(wi.indexToOffsetSingle(c,d,l.slice().reverse()))}),t}static indexToOffsetSingle(t,n,o){let u="";for(let l=n-1;l>=0;--l)u+=`
        offset += indices[${l}] * ${o[l]};
        `;return`
      int ${t}(int indices[${n}]) {
        int offset = 0;
        ${u}
        return offset;
      }
      `}offsetToIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,o)=>{let u=this.context.inputTextureLayouts[o].shape,l=this.context.inputTextureLayouts[o].strides,d=u.length,c=`offsetToIndices_${n}`;t[c]=new J(wi.offsetToIndicesSingle(c,d,l)),c=`offsetToIndices_${n}_T`,t[c]=new J(wi.offsetToIndicesSingle(c,d,l.slice().reverse()))}),t}static offsetToIndicesSingle(t,n,o){let u=[];for(let l=0;l<n-1;++l)u.push(`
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
        `;t[d]=new J(a)}),t}}}),M1,RE=C(()=>{"use strict";$r(),M1=class extends Ln{constructor(e){super(e)}getCustomTypes(){return{}}getFunctions(){return{...this.binaryVecFunctions(),...this.copyVec(),...this.setVecItem(),...this.getVecItem()}}binaryVecFunctions(){let e=this.context.outputTextureLayout.shape.length,t={add:"+=",sub:"-=",mul:"*=",div:"/="},n={};for(let o in t){let u=`${o}Vec`,l="";for(let c=0;c<e;++c)l+=`
          dest[${c}] ${t[o]} src[${c}];
          `;let d=`
        void ${u}(int src[${e}], out int dest[${e}]) {
          ${l}
        }
        `;n[u]=new J(d)}return n}copyVec(){let e=this.context.outputTextureLayout.shape.length,t="";for(let o=0;o<e;++o)t+=`
        dest[${o}] = src[${o}];
        `;let n=`
      void copyVec(int src[${e}], out int dest[${e}]) {
        ${t}
      }
      `;return{copyVec:new J(n)}}setVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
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
        `;return{setVecItem:new J(n)}}getVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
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
    `;return{getVecItem:new J(n)}}}}),hl,ME=C(()=>{"use strict";DE(),CE(),NE(),zE(),RE(),hl={encoding:N1,fragcolor:z1,vec:M1,shapeUtils:R1,coordinates:C1}}),F1,FE=C(()=>{"use strict";$r(),EE(),ME(),qe(),F1=class{constructor(e,t,n,o){this.libs={},this.glslLibRoutineDependencyGraph={},this.context=new $_(e,t,n,o),Object.keys(hl).forEach(l=>{let d=new hl[l](this.context);this.libs[l]=d});let u=this.glslLibRoutineDependencyGraph;for(let l in this.libs){let d=this.libs[l].getFunctions();for(let c in d){let a=l+"."+c,r;u[a]?(r=u[a],r.routineBody=d[c].routineBody):(r=new Ju(a,d[c].routineBody),u[a]=r);let i=d[c].dependencies;if(i)for(let s=0;s<i.length;++s)if(u[i[s]])r.addDependency(u[i[s]]);else{let p=new Ju(i[s]);u[i[s]]=p,r.addDependency(p)}}}}preprocess(){let e=this.context.programInfo,t=e.shaderSource;return this.context.programInfo.hasMain||(t=`${t}
      ${YI(this.context.glContext.version,this.context.outputTextureLayout.shape.length)}`),t=OE(t),`${ZI(this.context.glContext.version)}
    ${this.getUniforms(e.inputNames,e.variables)}
    ${this.getImports(t)}
    ${t}`}getImports(e){let t=this.selectGlslLibRoutinesToBeIncluded(e);if(t.length===0)return"";let n="";for(let o=0;o<t.length;++o)if(t[o].routineBody)n+=t[o].routineBody+`
`;else throw new Error(`Missing body for the Glsl Library routine: ${t[o].name}`);return n}selectGlslLibRoutinesToBeIncluded(e){let t=[];return Object.keys(this.glslLibRoutineDependencyGraph).forEach(n=>{let o=n.split(".")[1];e.indexOf(o)!==-1&&t.push(this.glslLibRoutineDependencyGraph[n])}),T_.returnOrderedNodes(t)}getUniforms(e,t){let n=[];if(e)for(let o of e)n.push(`uniform sampler2D ${o};`);if(t)for(let o of t)n.push(`uniform ${o.type} ${o.name}${o.arrayLength?`[${o.arrayLength}]`:""};`);return n.join(`
`)}}}),B1,BE=C(()=>{"use strict";rt(),Nt(),FE(),qe(),B1=class{constructor(e,t,n){this.profiler=e,this.glContext=t,this.textureLayoutStrategy=n,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n){this.profiler.event("op",`ProgramManager.run ${e.programInfo.name??"unknown kernel"}`,()=>{let o=this.glContext.gl,u=e.program;o.useProgram(u);try{this.bindOutput(n),this.attributesBound||this.bindAttributes(e.attribLocations),this.bindUniforms(e.uniformLocations,e.programInfo.variables??[],t)}catch(l){throw We.error("ProgramManager",e.programInfo.shaderSource),l}this.profiler.event("backend","GlContext.draw()",()=>{this.glContext.draw()})},this.glContext)}dispose(){this.vertexShader&&this.glContext.deleteShader(this.vertexShader),this.repo.forEach(e=>this.glContext.deleteProgram(e.program))}build(e,t,n){return this.profiler.event("backend","ProgramManager.build",()=>{let o=new F1(this.glContext,e,t,n),u=o.preprocess(),l=this.compile(u);return{programInfo:e,program:l,uniformLocations:this.getUniformLocations(l,o.context.programInfo.inputNames,o.context.programInfo.variables),attribLocations:this.getAttribLocations(l)}})}compile(e){if(!this.vertexShader){We.verbose("ProrgramManager","Compiling and caching Vertex shader for the first time");let o=XI(this.glContext.version);this.vertexShader=this.glContext.compileShader(o,this.glContext.gl.VERTEX_SHADER)}le.debug&&We.verbose("ProrgramManager",`FragShader:
${e}
`);let t=this.glContext.compileShader(e,this.glContext.gl.FRAGMENT_SHADER),n=this.glContext.createProgram(this.vertexShader,t);return this.glContext.deleteShader(t),n}bindOutput(e){let t=e.width,n=e.height;We.verbose("ProrgramManager",`Binding output texture to Framebuffer: w/h=${t}/${n}, shape=${e.shape}, type=${e.tensor.type}`),this.glContext.attachFramebuffer(e.texture,t,n)}bindAttributes(e){let t=e.position,n=e.textureCoord;this.glContext.setVertexAttributes(t,n),this.attributesBound=!0}bindUniforms(e,t,n){let o=this.glContext.gl,u=0;for(let{name:l,type:d,location:c,arrayLength:a}of e){let r=t.find(i=>i.name===l)?.data;if(d!=="sampler2D"&&!r)throw new Error(`variable '${l}' does not have data defined in program info`);switch(d){case"sampler2D":this.bindTexture(n[u],c,u),u++;break;case"float":a?o.uniform1fv(c,r):o.uniform1f(c,r);break;case"int":a?o.uniform1iv(c,r):o.uniform1i(c,r);break;default:throw new Error(`Uniform not implemented: ${d}`)}}}bindTexture(e,t,n){this.glContext.bindTextureToUniform(e.texture,n,t)}getAttribLocations(e){return{position:this.getAttribLocation(e,"position"),textureCoord:this.getAttribLocation(e,"textureCoord")}}getUniformLocations(e,t,n){let o=[];if(t)for(let u of t)o.push({name:u,type:"sampler2D",location:this.getUniformLocation(e,u)});if(n)for(let u of n)o.push({...u,location:this.getUniformLocation(e,u.name)});return o}getUniformLocation(e,t){let n=this.glContext.gl.getUniformLocation(e,t);if(n===null)throw new Error(`Uniform ${t} not found.`);return n}getAttribLocation(e,t){return this.glContext.gl.getAttribLocation(e,t)}}}),L1,LE=C(()=>{"use strict";Nt(),Co(),L1=class{constructor(e,t,n,o){this.glContext=e,this.layoutStrategy=t,this.profiler=n,this.config=o,this.pendingRead=new Map,o.reuseTextures&&(this.inUseTextures=new Map,this.idleTextures=new Map,this.textureLookup=new Map)}createTextureFromLayout(e,t,n,o){let u=this.toEncoderType(e),l=this.glContext.getEncoder(u,t.channels||1,o);if(t.isPacked&&o===1)throw new Error("not implemented");let d=t.width,c=t.height,a,r;if(this.config.reuseTextures){a=`${d}x${c}_${l.format}_${l.internalFormat}_${l.textureType}`,r=this.inUseTextures.get(a),r||(r=[],this.inUseTextures.set(a,r));let s=this.idleTextures.get(a);if(s&&s.length>0){let p=s.pop();return r.push(p),o===1&&this.glContext.updateTexture(p,d,c,l,this.toTextureData(e,n)),p}}We.verbose("TextureManager",`Creating new texture of size ${t.width}x${t.height}`);let i=this.glContext.allocateTexture(d,c,l,this.toTextureData(e,n));return this.config.reuseTextures&&(r.push(i),this.textureLookup.set(i,a)),i}readTexture(e,t,n){return n||(n=1),this.profiler.event("backend","TextureManager.readTexture",()=>{let o=e.shape.reduce((l,d)=>l*d)*n,u=this.glContext.readTexture(e.texture,e.width,e.height,o,this.toEncoderType(t),n);return this.toTensorData(t,u)})}async readTextureAsync(e,t,n){let o=e.tensor.dataId;if(n||(n=1),this.pendingRead.has(o)){let u=this.pendingRead.get(o);return new Promise(l=>u?.push(l))}return this.profiler.event("backend","TextureManager.readTextureAsync",async()=>{this.pendingRead.set(o,[]);let u=e.shape.reduce((a,r)=>a*r)*n;await this.glContext.createAndWaitForFence();let l=this.glContext.readTexture(e.texture,e.width,e.height,u,this.toEncoderType(t),n),d=this.toTensorData(t,l),c=this.pendingRead.get(o);return this.pendingRead.delete(o),c?.forEach(a=>a(d)),d})}readUint8TextureAsFloat(e){return this.profiler.event("backend","TextureManager.readUint8TextureAsFloat",()=>{let t=e.shape.reduce((o,u)=>o*u),n=this.glContext.readTexture(e.texture,e.width,e.height,t*4,"byte",4);return new Float32Array(n.buffer,n.byteOffset,t)})}releaseTexture(e,t){let n;if(this.config.reuseTextures&&(n=this.textureLookup.get(e.texture),n)){t&&this.textureLookup.delete(n);let o=this.inUseTextures.get(n);if(o){let u=o.indexOf(e.texture);if(u!==-1){o.splice(u,1);let l=this.idleTextures.get(n);l||(l=[],this.idleTextures.set(n,l)),l.push(e.texture)}}}(!n||t)&&(We.verbose("TextureManager",`Deleting texture of size ${e.width}x${e.height}`),this.glContext.deleteTexture(e.texture))}toTensorData(e,t){switch(e){case"int16":return t instanceof Int16Array?t:Int16Array.from(t);case"int32":return t instanceof Int32Array?t:Int32Array.from(t);case"int8":return t instanceof Int8Array?t:Int8Array.from(t);case"uint16":return t instanceof Uint16Array?t:Uint16Array.from(t);case"uint32":return t instanceof Uint32Array?t:Uint32Array.from(t);case"uint8":case"bool":return t instanceof Uint8Array?t:Uint8Array.from(t);case"float32":return t instanceof Float32Array?t:Float32Array.from(t);case"float64":return t instanceof Float64Array?t:Float64Array.from(t);default:throw new Error(`TensorData type ${e} is not supported`)}}toTextureData(e,t){if(t)return t instanceof Float32Array?t:new Float32Array(t)}toEncoderType(e){return"float"}clearActiveTextures(){this.glContext.clearActiveTextures()}}}),j1,jE=C(()=>{"use strict";Nt(),ZS(),pO(),IE(),BE(),D1(),LE(),j1=class{constructor(e,t){this.backend=e,this.context=t,this.layoutStrategy=new k1(e.glContext.maxTextureSize),this.programManager=new B1(this.context.profiler,e.glContext,this.layoutStrategy),this.textureManager=new L1(e.glContext,this.layoutStrategy,this.context.profiler,{reuseTextures:e.textureCacheMode==="full"}),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map,this.pack=e.pack,this.pack2unpackMap=new Map,this.unpack2packMap=new Map}createInferenceHandler(){return new w_(this)}onGraphInitialized(e){let t=e.getValues().filter(n=>n.from===-1&&n.tensor).map(n=>n.tensor.dataId);this.initializers=new Set(t)}isInitializer(e){return this.initializers?this.initializers.has(e):!1}addInitializer(e){this.initializers.add(e)}getTextureData(e,t){return t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){We.verbose("WebGLSessionHandler","Storing Texture data in cache"),n?this.packedTextureDataCache.set(e,t):this.unpackedTextureDataCache.set(e,t)}dispose(){this.programManager.dispose(),this.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.unpackedTextureDataCache=new Map}resolve(e,t,n){let o=KS(e,t,A1);return{impl:o.opImpl,context:o.opInit?o.opInit(e,n):e}}}});function UE(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}var fl,VE=C(()=>{"use strict";rt(),Co(),Co(),er(),fl=class{constructor(e,t){this.frameBufferBound=!1,this.itemsToPoll=[],this.gl=e,this.version=t,this.getExtensions(),this.vertexbuffer=this.createVertexbuffer(),this.framebuffer=this.createFramebuffer(),this.queryVitalParameters()}allocateTexture(e,t,n,o){let u=this.gl,l=u.createTexture();u.bindTexture(u.TEXTURE_2D,l),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE);let d=o?n.encode(o,e*t):null;return u.texImage2D(u.TEXTURE_2D,0,n.internalFormat,e,t,0,n.format,n.textureType,d),this.checkError(),l}updateTexture(e,t,n,o,u){let l=this.gl;l.bindTexture(l.TEXTURE_2D,e);let d=o.encode(u,t*n);l.texSubImage2D(l.TEXTURE_2D,0,0,0,t,n,o.format,o.textureType,d),this.checkError()}attachFramebuffer(e,t,n){let o=this.gl;o.bindTexture(o.TEXTURE_2D,e),o.bindFramebuffer(o.FRAMEBUFFER,this.framebuffer),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0),this.checkError(),o.viewport(0,0,t,n),o.scissor(0,0,t,n)}readTexture(e,t,n,o,u,l){let d=this.gl;l||(l=1),this.frameBufferBound||this.attachFramebuffer(e,t,n);let c=this.getEncoder(u,l),a=c.allocate(t*n);return d.bindTexture(d.TEXTURE_2D,e),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,e,0),d.readPixels(0,0,t,n,d.RGBA,c.textureType,a),this.checkError(),c.decode(a,o)}isFramebufferReady(){return!0}getActiveTexture(){let e=this.gl;return`TEXTURE${e.getParameter(this.gl.ACTIVE_TEXTURE)-e.TEXTURE0}`}getTextureBinding(){return this.gl.getParameter(this.gl.TEXTURE_BINDING_2D)}getFramebufferBinding(){return this.gl.getParameter(this.gl.FRAMEBUFFER_BINDING)}setVertexAttributes(e,t){let n=this.gl;n.vertexAttribPointer(e,3,n.FLOAT,!1,20,0),n.enableVertexAttribArray(e),t!==-1&&(n.vertexAttribPointer(t,2,n.FLOAT,!1,20,12),n.enableVertexAttribArray(t)),this.checkError()}createProgram(e,t){let n=this.gl,o=n.createProgram();return n.attachShader(o,e),n.attachShader(o,t),n.linkProgram(o),o}compileShader(e,t){let n=this.gl,o=n.createShader(t);if(!o)throw new Error(`createShader() returned null with type ${t}`);if(n.shaderSource(o,e),n.compileShader(o),n.getShaderParameter(o,n.COMPILE_STATUS)===!1)throw new Error(`Failed to compile shader: ${n.getShaderInfoLog(o)}
Shader source:
${e}`);return o}deleteShader(e){this.gl.deleteShader(e)}bindTextureToUniform(e,t,n){let o=this.gl;o.activeTexture(o.TEXTURE0+t),this.checkError(),o.bindTexture(o.TEXTURE_2D,e),this.checkError(),o.uniform1i(n,t),this.checkError()}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4),this.checkError()}checkError(){if(le.debug){let e=this.gl,t=e.getError(),n="";switch(t){case e.NO_ERROR:return;case e.INVALID_ENUM:n="INVALID_ENUM";break;case e.INVALID_VALUE:n="INVALID_VALUE";break;case e.INVALID_OPERATION:n="INVALID_OPERATION";break;case e.INVALID_FRAMEBUFFER_OPERATION:n="INVALID_FRAMEBUFFER_OPERATION";break;case e.OUT_OF_MEMORY:n="OUT_OF_MEMORY";break;case e.CONTEXT_LOST_WEBGL:n="CONTEXT_LOST_WEBGL";break;default:n=`Unknown WebGL Error: ${t.toString(16)}`}throw new Error(n)}}deleteTexture(e){this.gl.deleteTexture(e)}deleteProgram(e){this.gl.deleteProgram(e)}getEncoder(e,t,n=0){if(this.version===2)return new b_(this.gl,t);switch(e){case"float":return n===1||this.isRenderFloat32Supported?new Zu(this.gl,t):new Zu(this.gl,t,this.textureHalfFloatExtension.HALF_FLOAT_OES);case"int":throw new Error("not implemented");case"byte":return new y_(this.gl,t);default:throw new Error(`Invalid dataType: ${e}`)}}clearActiveTextures(){let e=this.gl;for(let t=0;t<this.maxTextureImageUnits;++t)e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,null)}dispose(){if(this.disposed)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(this.framebuffer),e.bindBuffer(e.ARRAY_BUFFER,null),e.deleteBuffer(this.vertexbuffer),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null),e.finish(),this.disposed=!0}createDefaultGeometry(){return new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0])}createVertexbuffer(){let e=this.gl,t=e.createBuffer();if(!t)throw new Error("createBuffer() returned null");let n=this.createDefaultGeometry();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),this.checkError(),t}createFramebuffer(){let e=this.gl.createFramebuffer();if(!e)throw new Error("createFramebuffer returned null");return e}queryVitalParameters(){let e=this.gl;if(this.isFloatTextureAttachableToFrameBuffer=this.checkFloatTextureAttachableToFrameBuffer(),this.isRenderFloat32Supported=this.checkRenderFloat32(),this.isFloat32DownloadSupported=this.checkFloat32Download(),this.version===1&&!this.textureHalfFloatExtension&&!this.isRenderFloat32Supported)throw new Error("both float32 and float16 TextureType are not supported");this.isBlendSupported=!this.isRenderFloat32Supported||this.checkFloat32Blend(),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.maxTextureImageUnits=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),this.version}getExtensions(){this.version===2?(this.colorBufferFloatExtension=this.gl.getExtension("EXT_color_buffer_float"),this.disjointTimerQueryWebgl2Extension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")):(this.textureFloatExtension=this.gl.getExtension("OES_texture_float"),this.textureHalfFloatExtension=this.gl.getExtension("OES_texture_half_float"))}checkFloatTextureAttachableToFrameBuffer(){let e=this.gl,t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t);let n=this.version===2?e.RGBA32F:e.RGBA;e.texImage2D(e.TEXTURE_2D,0,n,1,1,0,e.RGBA,e.FLOAT,null);let o=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let u=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(t),e.deleteFramebuffer(o),u}checkRenderFloat32(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension)return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Download(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension||!this.gl.getExtension("WEBGL_color_buffer_float"))return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Blend(){let e=this.gl,t,n,o,u,l;try{t=e.createTexture(),n=e.createFramebuffer(),e.bindTexture(e.TEXTURE_2D,t);let d=this.version===2?e.RGBA32F:e.RGBA;return e.texImage2D(e.TEXTURE_2D,0,d,1,1,0,e.RGBA,e.FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.enable(e.BLEND),o=e.createShader(e.VERTEX_SHADER),!o||(e.shaderSource(o,"void main(){}"),e.compileShader(o),u=e.createShader(e.FRAGMENT_SHADER),!u)||(e.shaderSource(u,"precision highp float;void main(){gl_FragColor=vec4(0.5);}"),e.compileShader(u),l=e.createProgram(),!l)?!1:(e.attachShader(l,o),e.attachShader(l,u),e.linkProgram(l),e.useProgram(l),e.drawArrays(e.POINTS,0,1),e.getError()===e.NO_ERROR)}finally{e.disable(e.BLEND),l&&e.deleteProgram(l),o&&e.deleteShader(o),u&&e.deleteShader(u),n&&(e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(n)),t&&(e.bindTexture(e.TEXTURE_2D,null),e.deleteTexture(t))}}beginTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension,n=e.createQuery();return e.beginQuery(t.TIME_ELAPSED_EXT,n),n}else throw new Error("WebGL1 profiling currently not supported.")}endTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension;e.endQuery(t.TIME_ELAPSED_EXT);return}else throw new Error("WebGL1 profiling currently not supported")}isTimerResultAvailable(e){let t=!1,n=!1;if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let o=this.gl,u=this.disjointTimerQueryWebgl2Extension;t=o.getQueryParameter(e,o.QUERY_RESULT_AVAILABLE),n=o.getParameter(u.GPU_DISJOINT_EXT)}else throw new Error("WebGL1 profiling currently not supported");return t&&!n}getTimerResult(e){let t=0;if(this.version===2){let n=this.gl;t=n.getQueryParameter(e,n.QUERY_RESULT),n.deleteQuery(e)}else throw new Error("WebGL1 profiling currently not supported");return t/1e6}async waitForQueryAndGetTime(e){return await nh(()=>this.isTimerResultAvailable(e)),this.getTimerResult(e)}async createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n=e,o=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),o===null?t=()=>!0:t=()=>{let u=n.clientWaitSync(o,0,0);return u===n.ALREADY_SIGNALED||u===n.CONDITION_SATISFIED},{query:o,isFencePassed:t}}async pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=UE(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}async addItemToPoll(e,t){this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),!(this.itemsToPoll.length>1)&&await nh(()=>(this.pollItems(),this.itemsToPoll.length===0))}}});function U1(e){let t;if((!e||e==="webgl2")&&"webgl2"in Jr?t=Jr.webgl2:(!e||e==="webgl")&&"webgl"in Jr&&(t=Jr.webgl),!t)try{let o=GE();t=sm(o,e)}catch{let o=qE();t=sm(o,e)}e=e||t.version===1?"webgl":"webgl2";let n=t.gl;return Jr[e]=t,n.isContextLost()?(delete Jr[e],U1(e)):(n.disable(n.DEPTH_TEST),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.disable(n.DITHER),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SAMPLE_COVERAGE),n.enable(n.SCISSOR_TEST),n.enable(n.CULL_FACE),n.cullFace(n.BACK),t)}function sm(e,t){let n={alpha:!1,depth:!1,antialias:!1,stencil:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!1,failIfMajorPerformanceCaveat:!1},o,u=n;if((!t||t==="webgl2")&&(o=e.getContext("webgl2",u),o))try{return new fl(o,2)}catch(l){We.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl2'. Error: ${l}`)}if((!t||t==="webgl")&&(o=e.getContext("webgl",u)||e.getContext("experimental-webgl",u),o))try{return new fl(o,1)}catch(l){We.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl' or 'experimental-webgl'. Error: ${l}`)}throw new Error("WebGL is not supported")}function qE(){if(typeof document>"u")throw new TypeError("failed to create canvas: document is not supported");let e=document.createElement("canvas");return e.width=1,e.height=1,e}function GE(){if(typeof OffscreenCanvas>"u")throw new TypeError("failed to create offscreen canvas: OffscreenCanvas is not supported");return new OffscreenCanvas(1,1)}var Jr,WE=C(()=>{"use strict";Nt(),VE(),Jr={}}),V1,HE=C(()=>{"use strict";rt(),Nt(),jE(),WE(),V1=class{get contextId(){return le.webgl.contextId}set contextId(e){le.webgl.contextId=e}get matmulMaxBatchSize(){return le.webgl.matmulMaxBatchSize}set matmulMaxBatchSize(e){le.webgl.matmulMaxBatchSize=e}get textureCacheMode(){return le.webgl.textureCacheMode}set textureCacheMode(e){le.webgl.textureCacheMode=e}get pack(){return le.webgl.pack}set pack(e){le.webgl.pack=e}get async(){return le.webgl.async}set async(e){le.webgl.async=e}initialize(){try{return this.glContext=U1(this.contextId),typeof this.matmulMaxBatchSize!="number"&&(this.matmulMaxBatchSize=16),typeof this.textureCacheMode!="string"&&(this.textureCacheMode="full"),typeof this.pack!="boolean"&&(this.pack=!1),typeof this.async!="boolean"&&(this.async=!1),We.setWithEnv(le),le.webgl.context||Object.defineProperty(le.webgl,"context",{value:this.glContext.gl}),We.verbose("WebGLBackend",`Created WebGLContext: ${typeof this.glContext} with matmulMaxBatchSize: ${this.matmulMaxBatchSize}; textureCacheMode: ${this.textureCacheMode}; pack: ${this.pack}; async: ${this.async}.`),!0}catch(e){return We.warning("WebGLBackend",`Unable to initialize WebGLBackend. ${e}`),!1}}createSessionHandler(e){return new j1(this,e)}dispose(){this.glContext.dispose()}}});async function q1(e){if(e){let t=typeof e=="string"?[e]:e;for(let n of t){let o=Ul.get(n);if(o)return o;let u=await KE(n);if(u)return u}}else return q1(["webgl"]);throw new Error("no available backend to use")}async function KE(e){let t=G1;if(typeof t[e]<"u"&&XE(t[e])){let n=t[e],o=n.initialize();if(typeof o=="object"&&"then"in o&&(o=await o),o)return Ul.set(e,n),n}}function XE(e){let t=e;return"initialize"in t&&typeof t.initialize=="function"&&"createSessionHandler"in t&&typeof t.createSessionHandler=="function"&&"dispose"in t&&typeof t.dispose=="function"}var Ul,G1,ZE=C(()=>{"use strict";HE(),Ul=new Map,G1={webgl:new V1}}),um,W1,YE=C(()=>{"use strict";Nt(),um=class{constructor(e,t){this.op=e,this.node=t}},W1=class{constructor(e,t,n){this.graph=e,this.profiler=n,this.initialize(t)}initialize(e){this.profiler.event("session","ExecutionPlan.initialize",()=>{let t=this.graph.getNodes();if(t.length!==e.length)throw new Error("The size of nodes and OPs do not match.");this._ops=e.map((n,o)=>new um(n,t[o])),this.reset(),this._starter=[],this._ops.forEach((n,o)=>{let u=!0;for(let l of n.node.inputs)if(!this._values[l]&&this.graph.getInputIndices().indexOf(l)===-1){u=!1;break}u&&this._starter.push(o)})})}reset(){this._values=this.graph.getValues().map(e=>e.tensor)}async execute(e,t){return this.profiler.event("session","ExecutionPlan.execute",async()=>{this.reset();let n=e.createInferenceHandler(),o=this.graph.getInputIndices();if(t.length!==o.length)throw new Error(`number of input tensors don't match the number of inputs to the model: actual: ${t.length} expected: ${o.length}`);t.forEach((r,i)=>{let s=o[i];this._values[s]=r});let u=this._starter.slice(0),l=this.graph.getValues(),d=this.graph.getNodes(),c=0;for(;c<u.length;){let r=u[c++],i=this._ops[r],s=i.node.inputs.map(b=>this._values[b]);if(s.indexOf(void 0)!==-1)throw new Error(`unresolved input detected: op: ${i.node}`);let p=s;We.verbose("ExecPlan",`Running op:${i.node.name} (${p.map((b,x)=>`'${i.node.inputs[x]}': ${b.type}[${b.dims.join(",")}]`).join(", ")})`);let h=await this.profiler.event("node",i.node.name,async()=>i.op.impl(n,p,i.op.context));if(h.length!==i.node.outputs.length)throw new Error("the size of output does not match model definition.");h.forEach((b,x)=>{let w=i.node.outputs[x];if(this._values[w])throw new Error(`output [${w}] already has value: op:${i.node.name}`);this._values[w]=b});let m=new Set;h.forEach((b,x)=>{let w=i.node.outputs[x];for(let y of l[w].to){let T=d[y],S=!0;for(let E of T.inputs)if(!this._values[E]){S=!1;break}S&&m.add(y)}}),u.push(...m)}let a=[];for(let r=0;r<this.graph.getOutputIndices().length;r++){let i=this.graph.getOutputIndices()[r],s=this._values[i];if(s===void 0)throw new Error(`required output [${i}] does not have value`);i===0?await s.getData():s.data,a.push(s)}return We.verbose("ExecPlan","disposing of inferenceHandler"),n.dispose(),a})}}}),_e,ml,JE=C(()=>{"use strict";Wo(),_e=ce(Ci()),Fn(),De(),ml=class vi{constructor(t){if(this._attributes=new Map,t!=null){for(let n of t)n instanceof _e.onnx.AttributeProto?this._attributes.set(n.name,[vi.getValue(n),vi.getType(n)]):n instanceof qu.Attribute&&this._attributes.set(n.name(),[vi.getValue(n),vi.getType(n)]);if(this._attributes.size<t.length)throw new Error("duplicated attribute names")}}set(t,n,o){this._attributes.set(t,[o,n])}delete(t){this._attributes.delete(t)}getFloat(t,n){return this.get(t,"float",n)}getInt(t,n){return this.get(t,"int",n)}getString(t,n){return this.get(t,"string",n)}getTensor(t,n){return this.get(t,"tensor",n)}getFloats(t,n){return this.get(t,"floats",n)}getInts(t,n){return this.get(t,"ints",n)}getStrings(t,n){return this.get(t,"strings",n)}getTensors(t,n){return this.get(t,"tensors",n)}get(t,n,o){let u=this._attributes.get(t);if(u===void 0){if(o!==void 0)return o;throw new Error(`required attribute not found: ${t}`)}if(u[1]!==n)throw new Error(`type mismatch: expected ${n} but got ${u[1]}`);return u[0]}static getType(t){let n=t instanceof _e.onnx.AttributeProto?t.type:t.type();switch(n){case _e.onnx.AttributeProto.AttributeType.FLOAT:return"float";case _e.onnx.AttributeProto.AttributeType.INT:return"int";case _e.onnx.AttributeProto.AttributeType.STRING:return"string";case _e.onnx.AttributeProto.AttributeType.TENSOR:return"tensor";case _e.onnx.AttributeProto.AttributeType.FLOATS:return"floats";case _e.onnx.AttributeProto.AttributeType.INTS:return"ints";case _e.onnx.AttributeProto.AttributeType.STRINGS:return"strings";case _e.onnx.AttributeProto.AttributeType.TENSORS:return"tensors";default:throw new Error(`attribute type is not supported yet: ${_e.onnx.AttributeProto.AttributeType[n]}`)}}static getValue(t){let n=t instanceof _e.onnx.AttributeProto?t.type:t.type();if(n===_e.onnx.AttributeProto.AttributeType.GRAPH||n===_e.onnx.AttributeProto.AttributeType.GRAPHS)throw new Error("graph attribute is not supported yet");let o=this.getValueNoCheck(t);if(n===_e.onnx.AttributeProto.AttributeType.INT&&Ut.isLong(o))return Ut.longToNumber(o);if(n===_e.onnx.AttributeProto.AttributeType.INTS){let u=o,l=new Array(u.length);for(let d=0;d<u.length;d++){let c=u[d];l[d]=Ut.longToNumber(c)}return l}if(n===_e.onnx.AttributeProto.AttributeType.TENSOR)return t instanceof _e.onnx.AttributeProto?ft.fromProto(o):ft.fromOrtTensor(o);if(n===_e.onnx.AttributeProto.AttributeType.TENSORS){if(t instanceof _e.onnx.AttributeProto)return o.map(u=>ft.fromProto(u));if(t instanceof qu.Attribute)return o.map(u=>ft.fromOrtTensor(u))}return n===_e.onnx.AttributeProto.AttributeType.STRING&&t instanceof _e.onnx.AttributeProto?Gu(o):n===_e.onnx.AttributeProto.AttributeType.STRINGS&&t instanceof _e.onnx.AttributeProto?o.map(Gu):o}static getValueNoCheck(t){return t instanceof _e.onnx.AttributeProto?this.getValueNoCheckFromOnnxFormat(t):this.getValueNoCheckFromOrtFormat(t)}static getValueNoCheckFromOnnxFormat(t){switch(t.type){case _e.onnx.AttributeProto.AttributeType.FLOAT:return t.f;case _e.onnx.AttributeProto.AttributeType.INT:return t.i;case _e.onnx.AttributeProto.AttributeType.STRING:return t.s;case _e.onnx.AttributeProto.AttributeType.TENSOR:return t.t;case _e.onnx.AttributeProto.AttributeType.GRAPH:return t.g;case _e.onnx.AttributeProto.AttributeType.FLOATS:return t.floats;case _e.onnx.AttributeProto.AttributeType.INTS:return t.ints;case _e.onnx.AttributeProto.AttributeType.STRINGS:return t.strings;case _e.onnx.AttributeProto.AttributeType.TENSORS:return t.tensors;case _e.onnx.AttributeProto.AttributeType.GRAPHS:return t.graphs;default:throw new Error(`unsupported attribute type: ${_e.onnx.AttributeProto.AttributeType[t.type]}`)}}static getValueNoCheckFromOrtFormat(t){switch(t.type()){case kt.AttributeType.FLOAT:return t.f();case kt.AttributeType.INT:return t.i();case kt.AttributeType.STRING:return t.s();case kt.AttributeType.TENSOR:return t.t();case kt.AttributeType.GRAPH:return t.g();case kt.AttributeType.FLOATS:return t.floatsArray();case kt.AttributeType.INTS:{let n=[];for(let o=0;o<t.intsLength();o++)n.push(t.ints(o));return n}case kt.AttributeType.STRINGS:{let n=[];for(let o=0;o<t.stringsLength();o++)n.push(t.strings(o));return n}case kt.AttributeType.TENSORS:{let n=[];for(let o=0;o<t.tensorsLength();o++)n.push(t.tensors(o));return n}default:throw new Error(`unsupported attribute type: ${kt.AttributeType[t.type()]}`)}}}}),Is,gl,Zt,Os,lm,QE=C(()=>{"use strict";JE(),Wo(),Is=ce(Ci()),Fn(),De(),gl={from:(e,t)=>new lm(e,t)},Zt=class{constructor(e){this._from=void 0,this._to=[],this.tensor=void 0,this.type=void 0,e&&(this.type=pt.tensorValueTypeFromProto(e.type.tensorType))}get from(){return this._from}get to(){return this._to}},Os=class{constructor(e,t){e instanceof Is.onnx.NodeProto?(this.name=e.name,this.opType=e.opType,this.attributes=new ml(e.attribute)):e instanceof i_.Node&&(this.name=t??e.name(),this.opType=e.opType(),this.attributes=new ml(pt.tensorAttributesFromORTFormat(e))),this.inputs=[],this.outputs=[],this.executeNode=!0}},lm=class{constructor(e,t){if(!e)throw new TypeError("graph is empty");this.buildGraph(e),this.transformGraph(t),this.checkIsAcyclic()}getInputIndices(){return this._allInputIndices}getInputNames(){return this._allInputNames}getOutputIndices(){return this._allOutputIndices}getOutputNames(){return this._allOutputNames}getValues(){return this._allData}getNodes(){return this._nodes}buildGraph(e){if(e instanceof Is.onnx.GraphProto)this.buildGraphFromOnnxFormat(e);else if(e instanceof r_.Graph)this.buildGraphFromOrtFormat(e);else throw new TypeError("Graph type is not supported.")}buildGraphFromOnnxFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map;if(!e.input)throw new Error("missing information in graph: input");let o=[];for(let u of e.input){if(t.has(u.name))throw new Error(`duplicated input name: ${u.name}`);let l=this._allData.push(new Zt(u))-1;t.set(u.name,l),o.push(u.name)}if(!e.initializer)throw new Error("missing information in graph: initializer");for(let u of e.initializer){let l=t.get(u.name);if(l===void 0){let d=new Zt;d.type={shape:{dims:pt.tensorDimsFromProto(u.dims)},tensorType:pt.tensorDataTypeFromProto(u.dataType)},l=this._allData.push(d)-1,t.set(u.name,l)}this._allData[l]._from=-1,this._allData[l].tensor=ft.fromProto(u)}for(let u=0;u<this._allData.length;u++)this._allData[u].tensor||(this._allInputIndices.push(u),this._allInputNames.push(o[u]));if(!e.output)throw new Error("missing information in graph: output");for(let u of e.output){if(t.has(u.name))throw new Error(`duplicated output name: ${u.name}`);let l=this._allData.push(new Zt(u))-1;t.set(u.name,l),this._allOutputIndices.push(l),this._allOutputNames.push(u.name)}if(!e.node)throw new Error("missing information in graph: node");for(let u of e.node){if(!u.name)for(let d=0;;d++){let c=`unnamed_${u.opType}_${d}`;if(!n.has(c)){u.name=c;break}}if(n.has(u.name))throw new Error(`duplicated node name: ${u.name}`);let l=this._nodes.push(new Os(u))-1;n.set(u.name,l)}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.node[u];if(!d.output)throw new Error(`missing output for node: ${d.name}`);for(let c of d.output){let a=t.get(c);if(typeof a>"u"&&(a=this._allData.push(new Zt)-1,t.set(c,a)),l.outputs.push(a),this._allData[a]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${a}`);if(this._allData[a]._from=u,d.opType==="Constant"){if(!d.attribute||d.attribute.length!==1||!d.attribute[0].t)throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(!d.output||d.output.length!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");l.outputs.pop(),l.executeNode=!1,this._allData[a]._from=-1,this._allData[a].tensor=ft.fromProto(d.attribute[0].t)}}}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.node[u];if(!d.input)throw new Error(`missing input for node: ${d.name}`);for(let c of d.input){let a=t.get(c);if(typeof a>"u"){if(c===""&&(d.input.length===3||d.input.length===4)&&d.opType==="Resize")continue;throw new Error(`unrecognized input '${c}' for node: ${d.name}`)}l.inputs.push(a),this._allData[a]._to.push(u)}}return!0}buildGraphFromOrtFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map,o=[];for(let u=0;u<e.inputsLength();u++){let l=e.inputs(u);if(t.has(l))throw new Error(`duplicated input name: ${l}`);for(let d=0;d<e.nodeArgsLength();d++)if(e.nodeArgs(d)?.name()===l){let c=new Zt;if(e.nodeArgs(d)?.type()?.valueType()!==a_.TypeInfoValue.tensor_type)throw new Error("Unexpected value type for the nodeArg.");let a=e.nodeArgs(d).type().value(new o_.TensorTypeAndShape),r=pt.tensorDataTypeFromProto(a.elemType()),i=a.shape(),s=[];for(let h=0;h<i.dimLength();h++)s.push(Ut.longToNumber(i.dim(h).value().dimValue()));c.type={shape:{dims:s},tensorType:r};let p=this._allData.push(c)-1;t.set(l,p),o.push(l)}}for(let u=0;u<e.initializersLength();u++){let l=e.initializers(u),d=t.get(l.name());if(d===void 0){let c=new Zt,a=pt.tensorDimsFromORTFormat(l),r=pt.tensorDataTypeFromProto(l.dataType());c.type={shape:{dims:a},tensorType:r},d=this._allData.push(c)-1,t.set(l.name(),d)}this._allData[d]._from=-1,this._allData[d].tensor=ft.fromOrtTensor(l)}for(let u=0;u<this._allData.length;u++)this._allData[u].tensor||(this._allInputIndices.push(u),this._allInputNames.push(o[u]));for(let u=0;u<e.outputsLength();u++){let l=e.outputs(u);if(t.has(l))throw new Error(`duplicated output name: ${l}`);let d=this._allData.push(new Zt)-1;t.set(l,d),this._allOutputIndices.push(d),this._allOutputNames.push(l)}if(!e.nodes)throw new Error("missing information in graph: node");for(let u=0;u<e.nodesLength();u++){let l=e.nodes(u),d=l.name();if(!d)for(let a=0;d=`unnamed_${l.opType()}_${a}`,!!n.has(d);a++);if(n.has(d))throw new Error(`duplicated node name: ${d}`);let c=this._nodes.push(new Os(l,d))-1;n.set(d,c)}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.nodes(u);if(d==null)throw new Error(`No node exists at index ${u}`);if(d?.outputsLength()===0)throw new Error(`missing output for node: ${d.name}`);for(let c=0;c<d?.outputsLength();c++){let a=d?.outputs(c),r=t.get(a);if(typeof r>"u"&&(r=this._allData.push(new Zt)-1,t.set(a,r)),l.outputs.push(r),this._allData[r]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${r}`);if(this._allData[r]._from=u,d.opType()==="Constant"){if(d.attributesLength()!==1||!d.attributes(0).t())throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(d.outputsLength()!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");l.outputs.pop(),l.executeNode=!1,this._allData[r]._from=-1,this._allData[r].tensor=ft.fromOrtTensor(d.attributes(0).t())}}}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.nodes(u);if(d.inputsLength()===0)throw new Error(`missing input for node: ${d.name}`);for(let c=0;c<d.inputsLength();c++){let a=d.inputs(c),r=t.get(a);if(typeof r>"u")throw new Error(`unrecognized input '${a}' for node: ${d.name()}`);l.inputs.push(r),this._allData[r]._to.push(u)}}}checkIsAcyclic(){let e=new Set;this._allInputIndices.forEach(o=>{this._allData[o]._to.forEach(u=>{e.add(u)})});let t=Array.from(e),n=new Array(this._nodes.length).fill("white");for(;t.length>0;){let o=t.pop();n[o]==="gray"?n[o]="black":(t.push(o),n[o]="gray",this._nodes[o].outputs.forEach(u=>{let l=this._allData[u];if(typeof l.tensor<"u")throw new Error("node outputs should not be initialized");if(l._from!==o)throw new Error("from property of the Value object doesn't match index of Node being processed");l._to.forEach(d=>{if(n[d]==="gray")throw new Error("model graph is cyclic");n[d]==="white"&&t.push(d)})}))}}transformGraph(e){this.removeAllIdentityNodes(),this.removeAllDropoutNodes(),this.fuseConvActivationNodes(),e&&e.transformGraph(this),this.finalizeGraph()}finalizeGraph(){let e=0,t=new Array(this._nodes.length,0),n=0;for(let o=0;o<this._nodes.length;o++)t[o]=n,this._nodes[o].executeNode?(n!==o&&(this._nodes[n]=this._nodes[o]),n++):this._nodes[o].outputs.forEach(u=>{this._allData[u]._from=-2});this._nodes.splice(n,this._nodes.length-n);for(let o=0;o<this._allData.length;o++){let u=this._allData[o];u._from!==void 0&&u._from!==-1&&u._from!==-2&&(u._from=t[u._from]);for(let l=0;l<u._to.length;l++)if(u._to[l]>=0)u._to[l]=t[u._to[l]];else throw new Error("Trying to update a removed node")}e=0;for(let o=0;o<this._allData.length;o++){if(this._allData[o].from===-2&&this._allOutputIndices.indexOf(o+e)===-1){e++,this._allData.splice(o,1),o--;continue}if(e>0){let u=-1;this._allData[o].from!==void 0&&this._allData[o].from!==-1?(u=this._nodes[this._allData[o].from].outputs.indexOf(o+e),u!==-1&&(this._nodes[this._allData[o].from].outputs[u]=o)):(u=this._allInputIndices.indexOf(o+e),u!==-1&&(this._allInputIndices[u]=o)),this._allData[o].to.forEach(l=>{u=this._nodes[l].inputs.indexOf(o+e),u!==-1&&(this._nodes[l].inputs[u]=o)}),this._allData[o].to.length===0&&(u=this._allOutputIndices.indexOf(o+e),u!==-1&&(this._allOutputIndices[u]=o))}}}deleteNode(e){let t=this._nodes[e];if(t.outputs.length>1){for(let d=1;d<t.outputs.length;d++)if(this._allData[t.outputs[d]].to.length>0)throw new Error("Node deletion with more than one output connected to other nodes is not supported. ")}t.executeNode=!1;let n=t.inputs[0],o=t.outputs[0],u=this._allData[o].to;for(let d=0;d<t.inputs.length;d++){let c=this._allData[t.inputs[d]].to.indexOf(e);if(c===-1)throw new Error("The Value object doesn't have the current Node in it's 'to' property ");this._allData[t.inputs[d]].to.splice(c,1)}this._allData[o]._to=[];let l=this._allOutputIndices.indexOf(o);if(l!==-1&&(this._allOutputIndices[l]=n),u&&u.length>0)for(let d of u){let c=this._nodes[d].inputs.indexOf(o);if(c===-1)throw new Error("The Node object doesn't have the output Value in it's 'inputs' property ");this._nodes[d].inputs[c]=n,this._allData[n].to.push(d)}}removeAllDropoutNodes(){let e=0;for(let t of this._nodes){if(t.opType==="Dropout"){if(t.inputs.length!==1)throw new Error("Dropout nodes should only contain one input. ");if(t.outputs.length!==1&&t.outputs.length!==2)throw new Error("Dropout nodes should contain either 1 or 2 output(s)");if(t.outputs.length===2&&this._allData[t.outputs[1]]._to.length!==0)throw new Error("Dropout nodes's second output should not be referenced by other nodes");this.deleteNode(e)}e++}}removeAllIdentityNodes(){let e=0;for(let t of this._nodes)t.opType==="Identity"&&this.deleteNode(e),e++}isActivation(e){switch(e.opType){case"Relu":case"Sigmoid":case"Clip":return!0;default:return!1}}fuseConvActivationNodes(){for(let e of this._nodes)if(e.opType==="Conv"){let t=this._allData[e.outputs[0]]._to;if(t.length===1&&this.isActivation(this._nodes[t[0]])){let n=this._nodes[t[0]];if(n.opType==="Clip")if(n.inputs.length===1)try{e.attributes.set("activation_params","floats",[n.attributes.getFloat("min"),n.attributes.getFloat("max")])}catch{e.attributes.set("activation_params","floats",[Ai,Pi])}else if(n.inputs.length>=3&&this._allData[n.inputs[1]].tensor!==void 0&&this._allData[n.inputs[2]].tensor!==void 0)e.attributes.set("activation_params","floats",[this._allData[n.inputs[1]].tensor.floatData[0],this._allData[n.inputs[2]].tensor.floatData[0]]);else continue;e.attributes.set("activation","string",n.opType),this.deleteNode(t[0])}}}}}),dm,cm,H1,eA=C(()=>{"use strict";dm=ce(ke()),QE(),Wo(),cm=ce(Ci()),De(),H1=class{constructor(){}load(e,t,n){let o;if(!n)try{this.loadFromOnnxFormat(e,t);return}catch(u){if(n!==void 0)throw u;o=u}try{this.loadFromOrtFormat(e,t)}catch(u){throw n!==void 0?u:new Error(`Failed to load model as ONNX format: ${o}
as ORT format: ${u}`)}}loadFromOnnxFormat(e,t){let n=cm.onnx.ModelProto.decode(e);if(Ut.longToNumber(n.irVersion)<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=n.opsetImport.map(o=>({domain:o.domain,version:Ut.longToNumber(o.version)})),this._graph=gl.from(n.graph,t)}loadFromOrtFormat(e,t){let n=new dm.ByteBuffer(e),o=n_.InferenceSession.getRootAsInferenceSession(n).model();if(Ut.longToNumber(o.irVersion())<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=[];for(let u=0;u<o.opsetImportLength();u++){let l=o.opsetImport(u);this._opsets.push({domain:l?.domain(),version:Ut.longToNumber(l.version())})}this._graph=gl.from(o.graph(),t)}get graph(){return this._graph}get opsets(){return this._opsets}}}),K1,tA=C(()=>{"use strict";ZE(),YE(),Nt(),eA(),K1=class{constructor(e={}){this._initialized=!1,this.backendHint=e.backendHint,this.profiler=y0.create(e.profiler),this.context={profiler:this.profiler,graphInputTypes:[],graphInputDims:[]}}get inputNames(){return this._model.graph.getInputNames()}get outputNames(){return this._model.graph.getOutputNames()}startProfiling(){this.profiler.start()}endProfiling(){this.profiler.stop()}async loadModel(e,t,n){await this.profiler.event("session","Session.loadModel",async()=>{let o=await q1(this.backendHint);if(this.sessionHandler=o.createSessionHandler(this.context),this._model=new H1,typeof e=="string"){let u=e.endsWith(".ort");{let l=await(await fetch(e)).arrayBuffer();this.initialize(new Uint8Array(l),u)}}else if(ArrayBuffer.isView(e))this.initialize(e);else{let u=new Uint8Array(e,t||0,n||e.byteLength);this.initialize(u)}})}initialize(e,t){if(this._initialized)throw new Error("already initialized");this.profiler.event("session","Session.initialize",()=>{let n=this.sessionHandler.transformGraph?this.sessionHandler:void 0;this._model.load(e,n,t),this.sessionHandler.onGraphInitialized&&this.sessionHandler.onGraphInitialized(this._model.graph),this.initializeOps(this._model.graph),this._executionPlan=new W1(this._model.graph,this._ops,this.profiler)}),this._initialized=!0}async run(e){if(!this._initialized)throw new Error("session not initialized yet");return this.profiler.event("session","Session.run",async()=>{let t=this.normalizeAndValidateInputs(e),n=await this._executionPlan.execute(this.sessionHandler,t);return this.createOutput(n)})}normalizeAndValidateInputs(e){let t=this._model.graph.getInputNames();if(Array.isArray(e)){if(e.length!==t.length)throw new Error(`incorrect input array length: expected ${t.length} but got ${e.length}`)}else{if(e.size!==t.length)throw new Error(`incorrect input map size: expected ${t.length} but got ${e.size}`);let n=new Array(e.size),o=0;for(let u=0;u<t.length;++u){let l=e.get(t[u]);if(!l)throw new Error(`missing input tensor for: '${name}'`);n[o++]=l}e=n}if(!this.context.graphInputTypes||this.context.graphInputTypes.length===0||!this.context.graphInputDims||this.context.graphInputDims.length===0){let n=this._model.graph.getInputIndices(),o=this._model.graph.getValues(),u=new Array(n.length);for(let l=0;l<n.length;++l){let d=o[n[l]];u[l]=d.type.shape.dims,this.context.graphInputTypes.push(d.type.tensorType),this.context.graphInputDims.push(e[l].dims)}this.validateInputTensorDims(u,e,!0)}else this.validateInputTensorDims(this.context.graphInputDims,e,!1);return this.validateInputTensorTypes(this.context.graphInputTypes,e),e}validateInputTensorTypes(e,t){for(let n=0;n<t.length;n++){let o=e[n],u=t[n].type;if(o!==u)throw new Error(`input tensor[${n}] check failed: expected type '${o}' but got ${u}`)}}validateInputTensorDims(e,t,n){for(let o=0;o<t.length;o++){let u=e[o],l=t[o].dims;if(!this.compareTensorDims(u,l,n))throw new Error(`input tensor[${o}] check failed: expected shape '[${u.join(",")}]' but got [${l.join(",")}]`)}}compareTensorDims(e,t,n){if(e.length!==t.length)return!1;for(let o=0;o<e.length;++o)if(e[o]!==t[o]&&(!n||e[o]!==0))return!1;return!0}createOutput(e){let t=this._model.graph.getOutputNames();if(e.length!==t.length)throw new Error("expected number of outputs do not match number of generated outputs");let n=new Map;for(let o=0;o<t.length;++o)n.set(t[o],e[o]);return n}initializeOps(e){let t=e.getNodes();this._ops=new Array(t.length);for(let n=0;n<t.length;n++)this._ops[n]=this.sessionHandler.resolve(t[n],this._model.opsets,e)}}}),X1,rA=C(()=>{"use strict";rt(),Fn(),X1=class{constructor(e){this.session=e,this.inputNames=this.session.inputNames,this.outputNames=this.session.outputNames}get inputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}get outputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}async dispose(){}async run(e,t,n){let o=new Map;for(let d in e)if(Object.hasOwnProperty.call(e,d)){let c=e[d];o.set(d,new ft(c.dims,c.type,void 0,void 0,c.data))}let u=await this.session.run(o),l={};return u.forEach((d,c)=>{l[c]=new ot(d.type,d.data,d.dims)}),l}startProfiling(){this.session.startProfiling()}endProfiling(){this.session.endProfiling()}}}),Z1={};pn(Z1,{onnxjsBackend:()=>Y1});var pm,Y1,nA=C(()=>{"use strict";tA(),rA(),pm=class{async init(){}async createInferenceSessionHandler(e,t){let n=new K1(t);return typeof e=="string"?await n.loadModel(e):await n.loadModel(e),new X1(n)}},Y1=new pm}),Vl=C(()=>{"use strict"}),J1={};pn(J1,{default:()=>Q1});var Es,As,Q1,iA=C(()=>{"use strict";s$(),fn(),ql(),Es="ort-wasm-proxy-worker",As=globalThis.self?.name===Es,As&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case"init-wasm":Gl(n.wasm).then(()=>{ud(n).then(()=>{postMessage({type:t})},o=>{postMessage({type:t,err:o})})},o=>{postMessage({type:t,err:o})});break;case"init-ep":{let{epName:o,env:u}=n;ld(u,o).then(()=>{postMessage({type:t})},l=>{postMessage({type:t,err:l})});break}case"copy-from":{let{buffer:o}=n,u=jo(o);postMessage({type:t,out:u});break}case"create":{let{model:o,options:u}=n;dd(o,u).then(l=>{postMessage({type:t,out:l})},l=>{postMessage({type:t,err:l})});break}case"release":cd(n),postMessage({type:t});break;case"run":{let{sessionId:o,inputIndices:u,inputs:l,outputIndices:d,options:c}=n;pd(o,u,l,d,new Array(d.length).fill(null),c).then(a=>{a.some(r=>r[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:a},fd([...l,...a]))},a=>{postMessage({type:t,err:a})});break}case"end-profiling":hd(n),postMessage({type:t});break;default:}}catch(o){postMessage({type:t,err:o})}}),Q1=As?null:e=>new Worker(e??ct,{type:"module",name:Es})}),ev={};pn(ev,{default:()=>tv});async function hm(e={}){var t=e,n=!!globalThis.window,o=!!globalThis.WorkerGlobalScope,u=o&&self.name?.startsWith("em-pthread");t.mountExternalData=(f,g)=>{f.startsWith("./")&&(f=f.substring(2)),(t.ad||(t.ad=new Map)).set(f,g)},t.unmountExternalData=()=>{delete t.ad,delete t.Yd,delete t.Xd,delete t.be},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let l=f=>async(...g)=>{try{if(t.$c)throw Error("Session already started");let v=t.$c={Nd:g[0],errors:[]},_=await f(...g);if(t.$c!==v)throw Error("Session mismatch");t.hd?.flush();let O=v.errors;if(0<O.length){let A=await Promise.all(O);if(A=A.filter(z=>z),0<A.length)throw Error(A.join(`
`))}return _}finally{t.$c=null}};t.jsepInit=(f,g)=>{if(f==="webgpu"){[t.hd,t.Dd,t.Hd,t.jd,t.Gd,t.bc,t.Id,t.Kd,t.Ed,t.Fd,t.Jd]=g;let v=t.hd;t.jsepRegisterBuffer=(_,O,A,z)=>v.registerBuffer(_,O,A,z),t.jsepGetBuffer=_=>v.getBuffer(_),t.jsepCreateDownloader=(_,O,A)=>v.createDownloader(_,O,A),t.jsepOnCreateSession=_=>{v.onCreateSession(_)},t.jsepOnReleaseSession=_=>{v.onReleaseSession(_)},t.jsepOnRunStart=_=>v.onRunStart(_),t.Ld=(_,O)=>{v.upload(_,O)}}else if(f==="webnn"){let v=g[0];[t.Vd,t.vd,t.webnnEnsureTensor,t.wd,t.webnnDownloadTensor,t.Ud,t.webnnEnableTraceEvent]=g.slice(1),t.webnnReleaseTensorId=t.vd,t.webnnUploadTensor=t.wd,t.webnnRegisterMLContext=t.Ud,t.webnnOnRunStart=_=>v.onRunStart(_),t.webnnOnRunEnd=v.onRunEnd.bind(v),t.webnnOnReleaseSession=_=>{v.onReleaseSession(_)},t.webnnCreateMLTensorDownloader=(_,O)=>v.createMLTensorDownloader(_,O),t.webnnRegisterMLTensor=(_,O,A,z)=>v.registerMLTensor(_,O,A,z),t.webnnCreateMLContext=_=>v.createMLContext(_),t.webnnRegisterGraphInput=v.registerGraphInput.bind(v),t.webnnIsGraphInput=v.isGraphInput.bind(v),t.webnnRegisterGraphOutput=v.registerGraphOutput.bind(v),t.webnnIsGraphOutput=v.isGraphOutput.bind(v),t.webnnCreateTemporaryTensor=v.createTemporaryTensor.bind(v),t.webnnIsGraphInputOutputTypeSupported=v.isGraphInputOutputTypeSupported.bind(v)}};let d=()=>{let f=g=>(...v)=>{let _=Ft;return v=g(...v),Ft!=_?new Promise((O,A)=>{Ra={resolve:O,reject:A}}):v};(()=>{for(let g of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])t[g]=f(t[g])})(),l!==void 0&&(t._OrtRun=l(t._OrtRun),t._OrtRunWithBinding=l(t._OrtRunWithBinding)),d=void 0};t.asyncInit=()=>{d?.()};var c,a,r=(f,g)=>{throw g},i=import.meta.url,s="";if(n||o){try{s=new URL(".",i).href}catch{}o&&(a=f=>{var g=new XMLHttpRequest;return g.open("GET",f,!1),g.responseType="arraybuffer",g.send(null),new Uint8Array(g.response)}),c=async f=>{if(k(f))return new Promise((v,_)=>{var O=new XMLHttpRequest;O.open("GET",f,!0),O.responseType="arraybuffer",O.onload=()=>{O.status==200||O.status==0&&O.response?v(O.response):_(O.status)},O.onerror=_,O.send(null)});var g=await fetch(f,{credentials:"same-origin"});if(g.ok)return g.arrayBuffer();throw Error(g.status+" : "+g.url)}}var p,h,m,b,x,w,y=console.log.bind(console),T=console.error.bind(console),S=y,E=T,P=!1,k=f=>f.startsWith("file://");function I(){or.buffer!=Z.buffer&&K()}if(u){let f=function(g){try{var v=g.data,_=v.Vc;if(_==="load"){let O=[];self.onmessage=A=>O.push(A),w=()=>{postMessage({Vc:"loaded"});for(let A of O)f(A);self.onmessage=f};for(let A of v.Ad)t[A]&&!t[A].proxy||(t[A]=(...z)=>{postMessage({Vc:"callHandler",yd:A,args:z})},A=="print"&&(S=t[A]),A=="printErr"&&(E=t[A]));or=v.Rd,K(),h=v.Sd,ye(),ao()}else if(_==="run"){(function(O){var A=(I(),N)[O+52>>>2>>>0];O=(I(),N)[O+56>>>2>>>0],np(A,A-O),pe(A)})(v.Uc),ja(v.Uc,0,0,1,0,0),nc(),Ca(v.Uc),j||(Yc(),j=!0);try{bT(v.Pd,v.ed)}catch(O){if(O!="unwind")throw O}}else v.target!=="setimmediate"&&(_==="checkMailbox"?j&&Qi():_&&(E(`worker: received unknown command ${_}`),E(v)))}catch(O){throw Jc(),O}};var M=f,j=!1;self.onunhandledrejection=g=>{throw g.reason||g},self.onmessage=f}var Z,V,D,oe,$,N,U,X,W,te,L,Q=!1;function K(){var f=or.buffer;t.HEAP8=Z=new Int8Array(f),D=new Int16Array(f),t.HEAPU8=V=new Uint8Array(f),oe=new Uint16Array(f),t.HEAP32=$=new Int32Array(f),t.HEAPU32=N=new Uint32Array(f),U=new Float32Array(f),X=new Float64Array(f),W=new BigInt64Array(f),te=new BigUint64Array(f)}function G(){Q=!0,u?w():Xt.ub()}function be(f){throw E(f="Aborted("+f+")"),P=!0,f=new WebAssembly.RuntimeError(f+". Build with -sASSERTIONS for more info."),x?.(f),f}function we(){return{a:{ma:U3,hb:j3,g:yT,J:_T,f:wT,o:vT,i:xT,$:$T,b:TT,S:ST,Ha:lc,n:IT,aa:hc,Ya:fc,Da:mc,Fa:gc,Za:bc,Wa:yc,Pa:_c,Va:wc,ka:vc,Ea:xc,Ba:$c,Xa:Tc,Ca:Sc,cb:OT,fa:AT,wa:PT,ua:DT,ea:NT,N:zT,H:RT,va:MT,_:qT,xa:GT,Sa:WT,za:KT,Ia:XT,sa:ZT,ga:YT,Ra:Ca,$a:JT,Q:r3,r:s3,c:ka,ib:u3,y:l3,M:d3,D:c3,l:p3,s:Cc,jb:h3,I:f3,R:m3,j:g3,u:b3,q:y3,k:_3,Ma:w3,Na:v3,Oa:x3,Ka:Mc,La:Fc,ta:Bc,eb:T3,bb:O3,v:E3,ba:A3,ha:P3,ab:S3,V:k3,_a:D3,Aa:C3,F:$3,U:N3,la:io,ya:R3,gb:z3,fb:M3,Ta:Vc,Ua:qc,Ga:Ia,T:Gc,Ja:Wc,ja:Hc,Qa:Kc,ia:Xc,lb:SS,na:wS,mb:TS,oa:_S,G:uS,e:W3,t:q3,w:V3,B:rS,nb:gS,Z:mS,x:X3,pa:bS,X:vS,ca:fS,ob:hS,pb:pS,O:nS,qb:dS,qa:cS,rb:lS,L:aS,Y:yS,d:G3,A:K3,m:H3,kb:IS,p:Y3,z:J3,C:Z3,E:Q3,K:iS,ra:sS,P:xS,da:oS,W:$S,sb:tS,tb:eS,h:B3,a:or,db:Sa}}}async function ye(){function f(_,O){var A=Xt=_.exports;_={};for(let[z,B]of Object.entries(A))typeof B=="function"?(A=QT(B),_[z]=A):_[z]=B;return Xt=_,Xt=(function(){var z=Xt,B=Y=>de=>Y(de)>>>0,H=Y=>()=>Y()>>>0;return(z=Object.assign({},z)).vb=B(z.vb),z.Zb=H(z.Zb),z.$b=B(z.$b),z.nc=B(z.nc),z.oc=H(z.oc),z.sc=B(z.sc),z})(),tc.push(Xt.ac),Zc=(_=Xt).vb,Yc=_.wb,t._OrtInit=_.xb,t._OrtGetLastError=_.yb,t._OrtCreateSessionOptions=_.zb,t._OrtAppendExecutionProvider=_.Ab,t._OrtAddFreeDimensionOverride=_.Bb,t._OrtAddSessionConfigEntry=_.Cb,t._OrtReleaseSessionOptions=_.Db,t._OrtCreateSession=_.Eb,t._OrtReleaseSession=_.Fb,t._OrtGetInputOutputCount=_.Gb,t._OrtGetInputOutputMetadata=_.Hb,t._OrtFree=_.Ib,t._OrtCreateTensor=_.Jb,t._OrtGetTensorData=_.Kb,t._OrtReleaseTensor=_.Lb,t._OrtCreateRunOptions=_.Mb,t._OrtAddRunConfigEntry=_.Nb,t._OrtReleaseRunOptions=_.Ob,t._OrtCreateBinding=_.Pb,t._OrtBindInput=_.Qb,t._OrtBindOutput=_.Rb,t._OrtClearBoundOutputs=_.Sb,t._OrtReleaseBinding=_.Tb,t._OrtRunWithBinding=_.Ub,t._OrtRun=_.Vb,t._OrtEndProfiling=_.Wb,t._JsepOutput=_.Xb,t._JsepGetNodeName=_.Yb,oo=_.Zb,Bt=t._free=_._b,Yn=t._malloc=_.$b,ja=_.cc,Jc=_.dc,Qc=_.ec,ep=_.fc,Ua=_.gc,tp=_.hc,rp=_.ic,me=_.jc,Jn=_.kc,np=_.lc,pe=_.mc,Va=_.nc,fe=_.oc,ip=_.pc,qa=_.qc,op=_.rc,ap=_.sc,sp=_.tc,Ga=_.uc,up=_.vc,lp=_.wc,dp=_.xc,cp=_.yc,pp=_.zc,hp=_.Ac,fp=_.Bc,mp=_.Cc,gp=_.Dc,bp=_.Ec,yp=_.Fc,_p=_.Gc,wp=_.Hc,vp=_.Ic,xp=_.Jc,$p=_.Kc,Tp=_.Lc,Sp=_.Mc,Ip=_.Nc,Op=_.Oc,Ep=_.Pc,Ap=_.Qc,Pp=_.Sc,kp=_.Tc,Dp=_.cd,Cp=_.dd,Np=_.id,zp=_.nd,Rp=_.od,Mp=_.pd,Fp=_.qd,Bp=_.rd,Lp=_.sd,jp=_.td,Up=_.ud,Vp=_.zd,qp=_.Zd,Gp=_._d,Wp=_.$d,Hp=_.ae,h=O,Xt}var g,v=we();return t.instantiateWasm?new Promise(_=>{t.instantiateWasm(v,(O,A)=>{_(f(O,A))})}):u?f(new WebAssembly.Instance(h,we()),h):(L??=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",s):s+"ort-wasm-simd-threaded.jsep.wasm":new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href,g=await(async function(_){var O=L;if(!p&&!k(O))try{var A=fetch(O,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(A,_)}catch(z){E(`wasm streaming compile failed: ${z}`),E("falling back to ArrayBuffer instantiation")}return(async function(z,B){try{var H=await(async function(Y){if(!p)try{var de=await c(Y);return new Uint8Array(de)}catch{}if(Y==L&&p)Y=new Uint8Array(p);else{if(!a)throw"both async and sync fetching of the wasm failed";Y=a(Y)}return Y})(z);return await WebAssembly.instantiate(H,B)}catch(Y){E(`failed to asynchronously prepare wasm: ${Y}`),be(Y)}})(O,_)})(v),f(g.instance,g.module))}class Ve{name="ExitStatus";constructor(g){this.message=`Program terminated with exit(${g})`,this.status=g}}var Pe=f=>{f.terminate(),f.onmessage=()=>{}},Le=[],ut=0,Pr=null,Ki=f=>{ir.length==0&&(oc(),ic(ir[0]));var g=ir.pop();if(!g)return 6;Xn.push(g),kr[f.Uc]=g,g.Uc=f.Uc;var v={Vc:"run",Pd:f.Od,ed:f.ed,Uc:f.Uc};return g.postMessage(v,f.md),0},nr=0,Me=(f,g,...v)=>{var _,O=16*v.length,A=fe(),z=Va(O),B=z>>>3;for(_ of v)typeof _=="bigint"?((I(),W)[B++>>>0]=1n,(I(),W)[B++>>>0]=_):((I(),W)[B++>>>0]=0n,(I(),X)[B++>>>0]=_);return f=Qc(f,0,O,z,g),pe(A),f};function Sa(f){if(u)return Me(0,1,f);if(m=f,!(0<nr)){for(var g of Xn)Pe(g);for(g of ir)Pe(g);ir=[],Xn=[],kr={},P=!0}r(0,new Ve(f))}function ec(f){if(u)return Me(1,0,f);Ia(f)}var Ia=f=>{if(m=f,u)throw ec(f),"unwind";Sa(f)},ir=[],Xn=[],tc=[],kr={},rc=f=>{var g=f.Uc;delete kr[g],ir.push(f),Xn.splice(Xn.indexOf(f),1),f.Uc=0,ep(g)};function nc(){tc.forEach(f=>f())}var ic=f=>new Promise(g=>{f.onmessage=O=>{var A=O.data;if(O=A.Vc,A.bd&&A.bd!=oo()){var z=kr[A.bd];z?z.postMessage(A,A.md):E(`Internal error! Worker sent a message "${O}" to target pthread ${A.bd}, but that thread no longer exists!`)}else O==="checkMailbox"?Qi():O==="spawnThread"?Ki(A):O==="cleanupThread"?Ji(()=>{rc(kr[A.Qd])}):O==="loaded"?(f.loaded=!0,g(f)):A.target==="setimmediate"?f.postMessage(A):O==="uncaughtException"?f.onerror(A.error):O==="callHandler"?t[A.yd](...A.args):O&&E(`worker sent an unknown command ${O}`)},f.onerror=O=>{throw E(`worker sent an error! ${O.filename}:${O.lineno}: ${O.message}`),O};var v,_=[];for(v of[])t.propertyIsEnumerable(v)&&_.push(v);f.postMessage({Vc:"load",Ad:_,Rd:or,Sd:h})});function oc(){var f=new Worker((()=>{let g=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new g("ort.all.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});ir.push(f)}var or,bT=(f,g)=>{nr=0,f=Ga(f,g),0<nr?m=f:Ua(f)},Xi=[],Zi=0;function yT(f){var g=new Oa(f>>>=0);return(I(),Z)[g.Wc+12>>>0]==0&&(ac(g,!0),Zi--),sc(g,!1),Xi.push(g),ap(f)}var Tn=0,_T=()=>{me(0,0);var f=Xi.pop();ip(f.gd),Tn=0};function ac(f,g){g=g?1:0,(I(),Z)[f.Wc+12>>>0]=g}function sc(f,g){g=g?1:0,(I(),Z)[f.Wc+13>>>0]=g}class Oa{constructor(g){this.gd=g,this.Wc=g-24}}var Ea=f=>{var g=Tn;if(!g)return Jn(0),0;var v=new Oa(g);(I(),N)[v.Wc+16>>>2>>>0]=g;var _=(I(),N)[v.Wc+4>>>2>>>0];if(!_)return Jn(0),g;for(var O of f){if(O===0||O===_)break;if(op(O,_,v.Wc+16))return Jn(O),g}return Jn(_),g};function wT(){return Ea([])}function vT(f){return Ea([f>>>0])}function xT(f,g,v,_){return Ea([f>>>0,g>>>0,v>>>0,_>>>0])}var $T=()=>{var f=Xi.pop();f||be("no exception to throw");var g=f.gd;throw(I(),Z)[f.Wc+13>>>0]==0&&(Xi.push(f),sc(f,!0),ac(f,!1),Zi++),qa(g),Tn=g};function TT(f,g,v){var _=new Oa(f>>>=0);throw g>>>=0,v>>>=0,(I(),N)[_.Wc+16>>>2>>>0]=0,(I(),N)[_.Wc+4>>>2>>>0]=g,(I(),N)[_.Wc+8>>>2>>>0]=v,qa(f),Zi++,Tn=f}var ST=()=>Zi;function uc(f,g,v,_){return u?Me(2,1,f,g,v,_):lc(f,g,v,_)}function lc(f,g,v,_){if(f>>>=0,g>>>=0,v>>>=0,_>>>=0,!globalThis.SharedArrayBuffer)return 6;var O=[];return u&&O.length===0?uc(f,g,v,_):(f={Od:v,Uc:f,ed:_,md:O},u?(f.Vc="spawnThread",postMessage(f,O),0):Ki(f))}function IT(f){throw Tn||=f>>>0,Tn}var dc=globalThis.TextDecoder&&new TextDecoder,cc=(f,g,v,_)=>{if(v=g+v,_)return v;for(;f[g]&&!(g>=v);)++g;return g},pc=(f,g=0,v,_)=>{if(16<(v=cc(f,g>>>=0,v,_))-g&&f.buffer&&dc)return dc.decode(f.buffer instanceof ArrayBuffer?f.subarray(g,v):f.slice(g,v));for(_="";g<v;){var O=f[g++];if(128&O){var A=63&f[g++];if((224&O)==192)_+=String.fromCharCode((31&O)<<6|A);else{var z=63&f[g++];65536>(O=(240&O)==224?(15&O)<<12|A<<6|z:(7&O)<<18|A<<12|z<<6|63&f[g++])?_+=String.fromCharCode(O):(O-=65536,_+=String.fromCharCode(55296|O>>10,56320|1023&O))}}else _+=String.fromCharCode(O)}return _},He=(f,g,v)=>(f>>>=0)?pc((I(),V),f,g,v):"";function hc(f,g,v){return u?Me(3,1,f,g,v):0}function fc(f,g){if(u)return Me(4,1,f,g)}function mc(f,g){if(u)return Me(5,1,f,g)}function gc(f,g,v){if(u)return Me(6,1,f,g,v)}function bc(f,g,v){return u?Me(7,1,f,g,v):0}function yc(f,g){if(u)return Me(8,1,f,g)}function _c(f,g,v){if(u)return Me(9,1,f,g,v)}function wc(f,g,v,_){if(u)return Me(10,1,f,g,v,_)}function vc(f,g,v,_){if(u)return Me(11,1,f,g,v,_)}function xc(f,g,v,_){if(u)return Me(12,1,f,g,v,_)}function $c(f){if(u)return Me(13,1,f)}function Tc(f,g){if(u)return Me(14,1,f,g)}function Sc(f,g,v){if(u)return Me(15,1,f,g,v)}var OT=()=>be(""),Mt=f=>{f>>>=0;for(var g="";;){var v=(I(),V)[f++>>>0];if(!v)return g;g+=String.fromCharCode(v)}},Aa={},Pa={},ET={},Sn=class extends Error{constructor(f){super(f),this.name="BindingError"}};function Kt(f,g,v={}){return(function(_,O,A={}){var z=O.name;if(!_)throw new Sn(`type "${z}" must have a positive integer typeid pointer`);if(Pa.hasOwnProperty(_)){if(A.Bd)return;throw new Sn(`Cannot register type '${z}' twice`)}Pa[_]=O,delete ET[_],Aa.hasOwnProperty(_)&&(O=Aa[_],delete Aa[_],O.forEach(B=>B()))})(f,g,v)}var Ic=(f,g,v)=>{switch(g){case 1:return v?_=>(I(),Z)[_>>>0]:_=>(I(),V)[_>>>0];case 2:return v?_=>(I(),D)[_>>>1>>>0]:_=>(I(),oe)[_>>>1>>>0];case 4:return v?_=>(I(),$)[_>>>2>>>0]:_=>(I(),N)[_>>>2>>>0];case 8:return v?_=>(I(),W)[_>>>3>>>0]:_=>(I(),te)[_>>>3>>>0];default:throw new TypeError(`invalid integer width (${g}): ${f}`)}};function AT(f,g,v,_,O){f>>>=0,v>>>=0,g=Mt(g>>>0);let A=z=>z;if(_=_===0n){let z=8*v;A=B=>BigInt.asUintN(z,B),O=A(O)}Kt(f,{name:g,Rc:A,Yc:(z,B)=>(typeof B=="number"&&(B=BigInt(B)),B),Xc:Ic(g,v,!_),Zc:null})}function PT(f,g,v,_){Kt(f>>>=0,{name:g=Mt(g>>>0),Rc:function(O){return!!O},Yc:function(O,A){return A?v:_},Xc:function(O){return this.Rc((I(),V)[O>>>0])},Zc:null})}var Oc=[],Dr=[0,1,,1,null,1,!0,1,!1,1];function ka(f){9<(f>>>=0)&&--Dr[f+1]===0&&(Dr[f]=void 0,Oc.push(f))}var bt=f=>{if(!f)throw new Sn(`Cannot use deleted val. handle = ${f}`);return Dr[f]},St=f=>{switch(f){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let g=Oc.pop()||Dr.length;return Dr[g]=f,Dr[g+1]=1,g}};function Da(f){return this.Rc((I(),N)[f>>>2>>>0])}var kT={name:"emscripten::val",Rc:f=>{var g=bt(f);return ka(f),g},Yc:(f,g)=>St(g),Xc:Da,Zc:null};function DT(f){return Kt(f>>>0,kT)}var CT=(f,g)=>{switch(g){case 4:return function(v){return this.Rc((I(),U)[v>>>2>>>0])};case 8:return function(v){return this.Rc((I(),X)[v>>>3>>>0])};default:throw new TypeError(`invalid float width (${g}): ${f}`)}};function NT(f,g,v){v>>>=0,Kt(f>>>=0,{name:g=Mt(g>>>0),Rc:_=>_,Yc:(_,O)=>O,Xc:CT(g,v),Zc:null})}function zT(f,g,v,_,O){f>>>=0,v>>>=0,g=Mt(g>>>0);let A=B=>B;if(_===0){var z=32-8*v;A=B=>B<<z>>>z,O=A(O)}Kt(f,{name:g,Rc:A,Yc:(B,H)=>H,Xc:Ic(g,v,_!==0),Zc:null})}function RT(f,g,v){function _(A){var z=(I(),N)[A>>>2>>>0];return A=(I(),N)[A+4>>>2>>>0],new O((I(),Z).buffer,A,z)}var O=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][g];Kt(f>>>=0,{name:v=Mt(v>>>0),Rc:_,Xc:_},{Bd:!0})}var ar=(f,g,v)=>{var _=(I(),V);if(g>>>=0,0<v){var O=g;v=g+v-1;for(var A=0;A<f.length;++A){var z=f.codePointAt(A);if(127>=z){if(g>=v)break;_[g++>>>0]=z}else if(2047>=z){if(g+1>=v)break;_[g++>>>0]=192|z>>6,_[g++>>>0]=128|63&z}else if(65535>=z){if(g+2>=v)break;_[g++>>>0]=224|z>>12,_[g++>>>0]=128|z>>6&63,_[g++>>>0]=128|63&z}else{if(g+3>=v)break;_[g++>>>0]=240|z>>18,_[g++>>>0]=128|z>>12&63,_[g++>>>0]=128|z>>6&63,_[g++>>>0]=128|63&z,A++}}_[g>>>0]=0,f=g-O}else f=0;return f},Yi=f=>{for(var g=0,v=0;v<f.length;++v){var _=f.charCodeAt(v);127>=_?g++:2047>=_?g+=2:55296<=_&&57343>=_?(g+=4,++v):g+=3}return g};function MT(f,g){Kt(f>>>=0,{name:g=Mt(g>>>0),Rc(v){var _=(I(),N)[v>>>2>>>0];return _=He(v+4,_,!0),Bt(v),_},Yc(v,_){_ instanceof ArrayBuffer&&(_=new Uint8Array(_));var O=typeof _=="string";if(!(O||ArrayBuffer.isView(_)&&_.BYTES_PER_ELEMENT==1))throw new Sn("Cannot pass non-string to std::string");var A=O?Yi(_):_.length,z=Yn(4+A+1),B=z+4;return(I(),N)[z>>>2>>>0]=A,O?ar(_,B,A+1):(I(),V).set(_,B>>>0),v!==null&&v.push(Bt,z),z},Xc:Da,Zc(v){Bt(v)}})}var Ec=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,FT=(f,g,v)=>{if(f>>>=1,16<(g=cc((I(),oe),f,g/2,v))-f&&Ec)return Ec.decode((I(),oe).slice(f,g));for(v="";f<g;++f){var _=(I(),oe)[f>>>0];v+=String.fromCharCode(_)}return v},BT=(f,g,v)=>{if(v??=2147483647,2>v)return 0;var _=g;v=(v-=2)<2*f.length?v/2:f.length;for(var O=0;O<v;++O){var A=f.charCodeAt(O);(I(),D)[g>>>1>>>0]=A,g+=2}return(I(),D)[g>>>1>>>0]=0,g-_},LT=f=>2*f.length,jT=(f,g,v)=>{var _="";f>>>=2;for(var O=0;!(O>=g/4);O++){var A=(I(),N)[f+O>>>0];if(!A&&!v)break;_+=String.fromCodePoint(A)}return _},UT=(f,g,v)=>{if(g>>>=0,v??=2147483647,4>v)return 0;var _=g;v=_+v-4;for(var O=0;O<f.length;++O){var A=f.codePointAt(O);if(65535<A&&O++,(I(),$)[g>>>2>>>0]=A,(g+=4)+4>v)break}return(I(),$)[g>>>2>>>0]=0,g-_},VT=f=>{for(var g=0,v=0;v<f.length;++v)65535<f.codePointAt(v)&&v++,g+=4;return g};function qT(f,g,v){if(f>>>=0,g>>>=0,v=Mt(v>>>=0),g===2)var _=FT,O=BT,A=LT;else _=jT,O=UT,A=VT;Kt(f,{name:v,Rc:z=>{var B=(I(),N)[z>>>2>>>0];return B=_(z+4,B*g,!0),Bt(z),B},Yc:(z,B)=>{if(typeof B!="string")throw new Sn(`Cannot pass non-string to C++ string type ${v}`);var H=A(B),Y=Yn(4+H+g);return(I(),N)[Y>>>2>>>0]=H/g,O(B,Y+4,H+g),z!==null&&z.push(Bt,Y),Y},Xc:Da,Zc(z){Bt(z)}})}function GT(f,g){Kt(f>>>=0,{Cd:!0,name:g=Mt(g>>>0),Rc:()=>{},Yc:()=>{}})}function WT(f){ja(f>>>0,!o,1,!n,131072,!1),nc()}var Ji=f=>{if(!P)try{if(f(),!(0<nr))try{u?oo()&&Ua(m):Ia(m)}catch(g){g instanceof Ve||g=="unwind"||r(0,g)}}catch(g){g instanceof Ve||g=="unwind"||r(0,g)}},HT=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Ca(f){f>>>=0,HT||(Atomics.waitAsync((I(),$),f>>>2,f).value.then(Qi),f+=128,Atomics.store((I(),$),f>>>2,1))}var Qi=()=>Ji(()=>{var f=oo();f&&(Ca(f),rp())});function KT(f,g){(f>>>=0)==g>>>0?setTimeout(Qi):u?postMessage({bd:f,Vc:"checkMailbox"}):(f=kr[f])&&f.postMessage({Vc:"checkMailbox"})}var Na=[];function XT(f,g,v,_,O){for(g>>>=0,O>>>=0,Na.length=0,v=O>>>3,_=O+_>>>3;v<_;){var A;A=(I(),W)[v++>>>0]?(I(),W)[v++>>>0]:(I(),X)[v++>>>0],Na.push(A)}return(g?Wa[g]:L3[f])(...Na)}var ZT=()=>{nr=0};function YT(f){f>>>=0,u?postMessage({Vc:"cleanupThread",Qd:f}):rc(kr[f])}function JT(f){}var eo=f=>{try{f()}catch(g){be(g)}};function QT(f){var g=(...v)=>{to.push(f);try{return f(...v)}finally{P||(to.pop(),Ft&&sr===1&&to.length===0&&(sr=0,nr+=1,eo(Gp),typeof Fibers<"u"&&Fibers.de()))}};return kc.set(f,g),g}var sr=0,Ft=null,Ac=0,to=[],za=new Map,Pc=new Map,kc=new Map,e3=0,Ra=null,t3=[],Dc=f=>(function(g){if(!P){if(sr===0){var v=!1,_=!1;g((O=0)=>{if(!P&&(Ac=O,v=!0,_)){sr=2,eo(()=>Wp(Ft)),typeof MainLoop<"u"&&MainLoop.xd&&MainLoop.resume(),O=!1;try{var A=(function(){var H=(I(),$)[Ft+8>>>2>>>0];return H=Pc.get(H),H=kc.get(H),--nr,H()})()}catch(H){A=H,O=!0}var z=!1;if(!Ft){var B=Ra;B&&(Ra=null,(O?B.reject:B.resolve)(A),z=!0)}if(O&&!z)throw A}}),_=!0,v||(sr=1,Ft=(function(){var O=Yn(65548),A=O+12;if((I(),N)[O>>>2>>>0]=A,(I(),N)[O+4>>>2>>>0]=A+65536,A=to[0],!za.has(A)){var z=e3++;za.set(A,z),Pc.set(z,A)}return A=za.get(A),(I(),$)[O+8>>>2>>>0]=A,O})(),typeof MainLoop<"u"&&MainLoop.xd&&MainLoop.pause(),eo(()=>qp(Ft)))}else sr===2?(sr=0,eo(Hp),Bt(Ft),Ft=null,t3.forEach(Ji)):be(`invalid state: ${sr}`);return Ac}})(g=>{f().then(g)});function r3(f){return f>>>=0,Dc(async()=>{var g=await bt(f);return St(g)})}var Ma=[],n3=f=>{var g=Ma.length;return Ma.push(f),g},i3=(f,g)=>{for(var v=Array(f),_=0;_<f;++_){var O=_,A=(I(),N)[g+4*_>>>2>>>0],z=Pa[A];if(z===void 0)throw f=`parameter ${_}`,A=Zc(A),g=Mt(A),Bt(A),new Sn(`${f} has unknown type ${g}`);v[O]=z}return v},o3=(f,g,v)=>{var _=[];return f=f(_,v),_.length&&((I(),N)[g>>>2>>>0]=St(_)),f},a3={},ro=f=>{var g=a3[f];return g===void 0?Mt(f):g};function s3(f,g,v){var[_,...O]=i3(f,g>>>0);g=_.Yc.bind(_);var A=O.map(H=>H.Xc.bind(H));f--;var z={toValue:bt};switch(f=A.map((H,Y)=>{var de=`argFromPtr${Y}`;return z[de]=H,`${de}(args${Y?"+"+8*Y:""})`}),v){case 0:var B="toValue(handle)";break;case 2:B="new (toValue(handle))";break;case 3:B="";break;case 1:z.getStringOrSymbol=ro,B="toValue(handle)[getStringOrSymbol(methodName)]"}return B+=`(${f})`,_.Cd||(z.toReturnWire=g,z.emval_returnValue=o3,B=`return emval_returnValue(toReturnWire, destructorsRef, ${B})`),B=`return function (handle, methodName, destructorsRef, args) {
  ${B}
  }`,v=new Function(Object.keys(z),B)(...Object.values(z)),B=`methodCaller<(${O.map(H=>H.name)}) => ${_.name}>`,n3(Object.defineProperty(v,"name",{value:B}))}function u3(f,g){return g>>>=0,(f=bt(f>>>0))==bt(g)}function l3(f){return(f>>>=0)?(f=ro(f),St(globalThis[f])):St(globalThis)}function d3(f){return f=ro(f>>>0),St(t[f])}function c3(f,g){return g>>>=0,f=bt(f>>>0),g=bt(g),St(f[g])}function p3(f){9<(f>>>=0)&&(Dr[f+1]+=1)}function Cc(f,g,v,_,O){return Ma[f>>>0](g>>>0,v>>>0,_>>>0,O>>>0)}function h3(f,g,v,_,O){return Cc(f>>>0,g>>>0,v>>>0,_>>>0,O>>>0)}function f3(){return St([])}function m3(f){f=bt(f>>>0);for(var g=Array(f.length),v=0;v<f.length;v++)g[v]=f[v];return St(g)}function g3(f){return St(ro(f>>>0))}function b3(){return St({})}function y3(f){for(var g=bt(f>>>=0);g.length;){var v=g.pop();g.pop()(v)}ka(f)}function _3(f,g,v){g>>>=0,v>>>=0,f=bt(f>>>0),g=bt(g),v=bt(v),f[g]=v}function w3(f,g){f=-9007199254740992>f||9007199254740992<f?NaN:Number(f),g>>>=0,f=new Date(1e3*f),(I(),$)[g>>>2>>>0]=f.getUTCSeconds(),(I(),$)[g+4>>>2>>>0]=f.getUTCMinutes(),(I(),$)[g+8>>>2>>>0]=f.getUTCHours(),(I(),$)[g+12>>>2>>>0]=f.getUTCDate(),(I(),$)[g+16>>>2>>>0]=f.getUTCMonth(),(I(),$)[g+20>>>2>>>0]=f.getUTCFullYear()-1900,(I(),$)[g+24>>>2>>>0]=f.getUTCDay(),f=(f.getTime()-Date.UTC(f.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(I(),$)[g+28>>>2>>>0]=f}var Nc=f=>f%4==0&&(f%100!=0||f%400==0),zc=[0,31,60,91,121,152,182,213,244,274,305,335],Rc=[0,31,59,90,120,151,181,212,243,273,304,334];function v3(f,g){f=-9007199254740992>f||9007199254740992<f?NaN:Number(f),g>>>=0,f=new Date(1e3*f),(I(),$)[g>>>2>>>0]=f.getSeconds(),(I(),$)[g+4>>>2>>>0]=f.getMinutes(),(I(),$)[g+8>>>2>>>0]=f.getHours(),(I(),$)[g+12>>>2>>>0]=f.getDate(),(I(),$)[g+16>>>2>>>0]=f.getMonth(),(I(),$)[g+20>>>2>>>0]=f.getFullYear()-1900,(I(),$)[g+24>>>2>>>0]=f.getDay();var v=(Nc(f.getFullYear())?zc:Rc)[f.getMonth()]+f.getDate()-1|0;(I(),$)[g+28>>>2>>>0]=v,(I(),$)[g+36>>>2>>>0]=-60*f.getTimezoneOffset(),v=new Date(f.getFullYear(),6,1).getTimezoneOffset();var _=new Date(f.getFullYear(),0,1).getTimezoneOffset();f=0|(v!=_&&f.getTimezoneOffset()==Math.min(_,v)),(I(),$)[g+32>>>2>>>0]=f}function x3(f){f>>>=0;var g=new Date((I(),$)[f+20>>>2>>>0]+1900,(I(),$)[f+16>>>2>>>0],(I(),$)[f+12>>>2>>>0],(I(),$)[f+8>>>2>>>0],(I(),$)[f+4>>>2>>>0],(I(),$)[f>>>2>>>0],0),v=(I(),$)[f+32>>>2>>>0],_=g.getTimezoneOffset(),O=new Date(g.getFullYear(),6,1).getTimezoneOffset(),A=new Date(g.getFullYear(),0,1).getTimezoneOffset(),z=Math.min(A,O);return 0>v?(I(),$)[f+32>>>2>>>0]=+(O!=A&&z==_):0<v!=(z==_)&&(O=Math.max(A,O),g.setTime(g.getTime()+6e4*((0<v?z:O)-_))),(I(),$)[f+24>>>2>>>0]=g.getDay(),v=(Nc(g.getFullYear())?zc:Rc)[g.getMonth()]+g.getDate()-1|0,(I(),$)[f+28>>>2>>>0]=v,(I(),$)[f>>>2>>>0]=g.getSeconds(),(I(),$)[f+4>>>2>>>0]=g.getMinutes(),(I(),$)[f+8>>>2>>>0]=g.getHours(),(I(),$)[f+12>>>2>>>0]=g.getDate(),(I(),$)[f+16>>>2>>>0]=g.getMonth(),(I(),$)[f+20>>>2>>>0]=g.getYear(),f=g.getTime(),BigInt(isNaN(f)?-1:f/1e3)}function Mc(f,g,v,_,O,A,z){return u?Me(16,1,f,g,v,_,O,A,z):-52}function Fc(f,g,v,_,O,A){if(u)return Me(17,1,f,g,v,_,O,A)}var Zn={},$3=()=>performance.timeOrigin+performance.now();function Bc(f,g){if(u)return Me(18,1,f,g);if(Zn[f]&&(clearTimeout(Zn[f].id),delete Zn[f]),!g)return 0;var v=setTimeout(()=>{delete Zn[f],Ji(()=>tp(f,performance.timeOrigin+performance.now()))},g);return Zn[f]={id:v,ce:g},0}function T3(f,g,v,_){f>>>=0,g>>>=0,v>>>=0,_>>>=0;var O=new Date().getFullYear(),A=new Date(O,0,1).getTimezoneOffset();O=new Date(O,6,1).getTimezoneOffset();var z=Math.max(A,O);(I(),N)[f>>>2>>>0]=60*z,(I(),$)[g>>>2>>>0]=+(A!=O),f=(g=B=>{var H=Math.abs(B);return`UTC${0<=B?"-":"+"}${String(Math.floor(H/60)).padStart(2,"0")}${String(H%60).padStart(2,"0")}`})(A),g=g(O),O<A?(ar(f,v,17),ar(g,_,17)):(ar(f,_,17),ar(g,v,17))}var S3=()=>Date.now(),I3=1;function O3(f,g,v){if(v>>>=0,!(0<=f&&3>=f))return 28;if(f===0)f=Date.now();else{if(!I3)return 52;f=performance.timeOrigin+performance.now()}return f=Math.round(1e6*f),(I(),W)[v>>>3>>>0]=BigInt(f),0}var Fa=[],Lc=(f,g)=>{Fa.length=0;for(var v;v=(I(),V)[f++>>>0];){var _=v!=105;g+=(_&=v!=112)&&g%8?4:0,Fa.push(v==112?(I(),N)[g>>>2>>>0]:v==106?(I(),W)[g>>>3>>>0]:v==105?(I(),$)[g>>>2>>>0]:(I(),X)[g>>>3>>>0]),g+=_?8:4}return Fa};function E3(f,g,v){return f>>>=0,g=Lc(g>>>0,v>>>0),Wa[f](...g)}function A3(f,g,v){return f>>>=0,g=Lc(g>>>0,v>>>0),Wa[f](...g)}var P3=()=>{};function k3(f,g){return E(He(f>>>0,g>>>0))}var D3=()=>{throw nr+=1,"unwind"};function C3(){return 4294901760}var N3=()=>navigator.hardwareConcurrency,Cr={},no=f=>{var g;return(g=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(f))?+g[1]:(g=/:(\d+):\d+(?:\)|$)/.exec(f))?2147483648|+g[1]:0},jc=f=>{for(var g of f)(f=no(g))&&(Cr[f]=g)};function z3(){var f=Error().stack.toString().split(`
`);return f[0]=="Error"&&f.shift(),jc(f),Cr.kd=no(f[3]),Cr.Md=f,Cr.kd}function io(f){if(!(f=Cr[f>>>0]))return 0;var g;if(g=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(f))f=g[1];else if(g=/^\s+at (.*) \(.*\)$/.exec(f))f=g[1];else{if(!(g=/^(.+?)@/.exec(f)))return 0;f=g[1]}Bt(io.ld??0),g=Yi(f)+1;var v=Yn(g);return v&&ar(f,v,g),io.ld=v,io.ld}function R3(f){f>>>=0;var g=(I(),V).length;if(f<=g||4294901760<f)return!1;for(var v=1;4>=v;v*=2){var _=g*(1+.2/v);_=Math.min(_,f+100663296);e:{_=(Math.min(4294901760,65536*Math.ceil(Math.max(f,_)/65536))-or.buffer.byteLength+65535)/65536|0;try{or.grow(_),K();var O=1;break e}catch{}O=void 0}if(O)return!0}return!1}function M3(f,g,v){if(f>>>=0,g>>>=0,Cr.kd==f)var _=Cr.Md;else(_=Error().stack.toString().split(`
`))[0]=="Error"&&_.shift(),jc(_);for(var O=3;_[O]&&no(_[O])!=f;)++O;for(f=0;f<v&&_[f+O];++f)(I(),$)[g+4*f>>>2>>>0]=no(_[f+O]);return f}var Ba,La={},Uc=()=>{if(!Ba){var f,g={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(f in La)La[f]===void 0?delete g[f]:g[f]=La[f];var v=[];for(f in g)v.push(`${f}=${g[f]}`);Ba=v}return Ba};function Vc(f,g){if(u)return Me(19,1,f,g);f>>>=0,g>>>=0;var v,_=0,O=0;for(v of Uc()){var A=g+_;(I(),N)[f+O>>>2>>>0]=A,_+=ar(v,A,1/0)+1,O+=4}return 0}function qc(f,g){if(u)return Me(20,1,f,g);f>>>=0,g>>>=0;var v=Uc();for(var _ of((I(),N)[f>>>2>>>0]=v.length,f=0,v))f+=Yi(_)+1;return(I(),N)[g>>>2>>>0]=f,0}function Gc(f){return u?Me(21,1,f):52}function Wc(f,g,v,_,O){return u?Me(22,1,f,g,v,_,O):52}function Hc(f,g,v,_){return u?Me(23,1,f,g,v,_):52}function Kc(f,g,v,_){return u?Me(24,1,f,g,v,_):70}var F3=[null,[],[]];function Xc(f,g,v,_){if(u)return Me(25,1,f,g,v,_);g>>>=0,v>>>=0,_>>>=0;for(var O=0,A=0;A<v;A++){var z=(I(),N)[g>>>2>>>0],B=(I(),N)[g+4>>>2>>>0];g+=8;for(var H=0;H<B;H++){var Y=f,de=(I(),V)[z+H>>>0],xe=F3[Y];de===0||de===10?((Y===1?S:E)(pc(xe)),xe.length=0):xe.push(de)}O+=B}return(I(),N)[_>>>2>>>0]=O,0}function B3(f){return f>>>0}u||(function(){for(var f=t.numThreads-1;f--;)oc();Le.push(async()=>{var g=(async function(){if(!u)return Promise.all(ir.map(ic))})();ut++,await g,--ut==0&&Pr&&(g=Pr,Pr=null,g())})})(),u||(or=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),K()),t.wasmBinary&&(p=t.wasmBinary),t.stackSave=()=>fe(),t.stackRestore=f=>pe(f),t.stackAlloc=f=>Va(f),t.setValue=function(f,g,v="i8"){switch(v.endsWith("*")&&(v="*"),v){case"i1":case"i8":(I(),Z)[f>>>0]=g;break;case"i16":(I(),D)[f>>>1>>>0]=g;break;case"i32":(I(),$)[f>>>2>>>0]=g;break;case"i64":(I(),W)[f>>>3>>>0]=BigInt(g);break;case"float":(I(),U)[f>>>2>>>0]=g;break;case"double":(I(),X)[f>>>3>>>0]=g;break;case"*":(I(),N)[f>>>2>>>0]=g;break;default:be(`invalid type for setValue: ${v}`)}},t.getValue=function(f,g="i8"){switch(g.endsWith("*")&&(g="*"),g){case"i1":case"i8":return(I(),Z)[f>>>0];case"i16":return(I(),D)[f>>>1>>>0];case"i32":return(I(),$)[f>>>2>>>0];case"i64":return(I(),W)[f>>>3>>>0];case"float":return(I(),U)[f>>>2>>>0];case"double":return(I(),X)[f>>>3>>>0];case"*":return(I(),N)[f>>>2>>>0];default:be(`invalid type for getValue: ${g}`)}},t.UTF8ToString=He,t.stringToUTF8=ar,t.lengthBytesUTF8=Yi;var Zc,Yc,oo,Bt,Yn,ja,Jc,Qc,ep,Ua,tp,rp,me,Jn,np,pe,Va,fe,ip,qa,op,ap,sp,Ga,up,lp,dp,cp,pp,hp,fp,mp,gp,bp,yp,_p,wp,vp,xp,$p,Tp,Sp,Ip,Op,Ep,Ap,Pp,kp,Dp,Cp,Np,zp,Rp,Mp,Fp,Bp,Lp,jp,Up,Vp,qp,Gp,Wp,Hp,Xt,L3=[Sa,ec,uc,hc,fc,mc,gc,bc,yc,_c,wc,vc,xc,$c,Tc,Sc,Mc,Fc,Bc,Vc,qc,Gc,Wc,Hc,Kc,Xc],Wa={1086876:(f,g,v,_,O)=>{if(t===void 0||!t.ad)return 1;if((f=He(Number(f>>>0))).startsWith("./")&&(f=f.substring(2)),!(f=t.ad.get(f)))return 2;if(g=Number(g>>>0),v=Number(v>>>0),_=Number(_>>>0),g+v>f.byteLength)return 3;try{let A=f.subarray(g,g+v);switch(O){case 0:(I(),V).set(A,_>>>0);break;case 1:t.Td?t.Td(_,A):t.Ld(_,A);break;default:return 4}return 0}catch{return 4}},1087700:(f,g,v)=>{t.wd(f,(I(),V).subarray(g>>>0,g+v>>>0))},1087764:()=>t.Vd(),1087806:f=>{t.vd(f)},1087843:()=>{t.Ed()},1087874:()=>{t.Fd()},1087903:()=>{t.Jd()},1087928:f=>t.Dd(f),1087961:f=>t.Hd(f),1087993:(f,g,v)=>{t.jd(Number(f),Number(g),Number(v),!0)},1088056:(f,g,v)=>{t.jd(Number(f),Number(g),Number(v))},1088113:()=>typeof wasmOffsetConverter<"u",1088170:f=>{t.bc("Abs",f,void 0)},1088221:f=>{t.bc("Neg",f,void 0)},1088272:f=>{t.bc("Floor",f,void 0)},1088325:f=>{t.bc("Ceil",f,void 0)},1088377:f=>{t.bc("Reciprocal",f,void 0)},1088435:f=>{t.bc("Sqrt",f,void 0)},1088487:f=>{t.bc("Exp",f,void 0)},1088538:f=>{t.bc("Erf",f,void 0)},1088589:f=>{t.bc("Sigmoid",f,void 0)},1088644:(f,g,v)=>{t.bc("HardSigmoid",f,{alpha:g,beta:v})},1088723:f=>{t.bc("HardSwish",f,void 0)},1088780:f=>{t.bc("Log",f,void 0)},1088831:f=>{t.bc("Sin",f,void 0)},1088882:f=>{t.bc("Cos",f,void 0)},1088933:f=>{t.bc("Tan",f,void 0)},1088984:f=>{t.bc("Asin",f,void 0)},1089036:f=>{t.bc("Acos",f,void 0)},1089088:f=>{t.bc("Atan",f,void 0)},1089140:f=>{t.bc("Sinh",f,void 0)},1089192:f=>{t.bc("Cosh",f,void 0)},1089244:f=>{t.bc("Asinh",f,void 0)},1089297:f=>{t.bc("Acosh",f,void 0)},1089350:f=>{t.bc("Atanh",f,void 0)},1089403:f=>{t.bc("Tanh",f,void 0)},1089455:f=>{t.bc("Not",f,void 0)},1089506:(f,g,v)=>{t.bc("Clip",f,{min:g,max:v})},1089575:f=>{t.bc("Clip",f,void 0)},1089627:(f,g)=>{t.bc("Elu",f,{alpha:g})},1089685:f=>{t.bc("Gelu",f,void 0)},1089737:f=>{t.bc("Relu",f,void 0)},1089789:(f,g)=>{t.bc("LeakyRelu",f,{alpha:g})},1089853:(f,g)=>{t.bc("ThresholdedRelu",f,{alpha:g})},1089923:(f,g)=>{t.bc("Cast",f,{to:g})},1089981:f=>{t.bc("Add",f,void 0)},1090032:f=>{t.bc("Sub",f,void 0)},1090083:f=>{t.bc("Mul",f,void 0)},1090134:f=>{t.bc("Div",f,void 0)},1090185:f=>{t.bc("Pow",f,void 0)},1090236:f=>{t.bc("Equal",f,void 0)},1090289:f=>{t.bc("Greater",f,void 0)},1090344:f=>{t.bc("GreaterOrEqual",f,void 0)},1090406:f=>{t.bc("Less",f,void 0)},1090458:f=>{t.bc("LessOrEqual",f,void 0)},1090517:(f,g,v,_,O)=>{t.bc("ReduceMean",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1090692:(f,g,v,_,O)=>{t.bc("ReduceMax",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1090866:(f,g,v,_,O)=>{t.bc("ReduceMin",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1091040:(f,g,v,_,O)=>{t.bc("ReduceProd",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1091215:(f,g,v,_,O)=>{t.bc("ReduceSum",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1091389:(f,g,v,_,O)=>{t.bc("ReduceL1",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1091562:(f,g,v,_,O)=>{t.bc("ReduceL2",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1091735:(f,g,v,_,O)=>{t.bc("ReduceLogSum",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1091912:(f,g,v,_,O)=>{t.bc("ReduceSumSquare",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1092092:(f,g,v,_,O)=>{t.bc("ReduceLogSumExp",f,{keepDims:!!g,noopWithEmptyAxes:!!v,axes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1092272:f=>{t.bc("Where",f,void 0)},1092325:(f,g,v)=>{t.bc("Transpose",f,{perm:g?Array.from((I(),$).subarray(Number(g)>>>0,Number(v)>>>0)):[]})},1092449:(f,g,v,_)=>{t.bc("DepthToSpace",f,{blocksize:g,mode:He(v),format:_?"NHWC":"NCHW"})},1092582:(f,g,v,_)=>{t.bc("DepthToSpace",f,{blocksize:g,mode:He(v),format:_?"NHWC":"NCHW"})},1092715:(f,g,v,_)=>{t.bc("DFT",f,{axis:g,inverse:v,onesided:_})},1092807:(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re,ur)=>{t.bc("ConvTranspose",f,{format:H?"NHWC":"NCHW",autoPad:g,dilations:[v],group:_,kernelShape:[O],pads:[A,z],strides:[B],wIsConst:()=>!!(I(),Z)[Y>>>0],outputPadding:de?Array.from((I(),$).subarray(Number(de)>>>0,Number(xe)>>>0)):[],outputShape:Ce?Array.from((I(),$).subarray(Number(Ce)>>>0,Number(Re)>>>0)):[],activation:He(ur)})},1093240:(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re)=>{t.bc("ConvTranspose",f,{format:B?"NHWC":"NCHW",autoPad:g,dilations:Array.from((I(),$).subarray(Number(v)>>>0,(Number(v)>>>0)+2>>>0)),group:_,kernelShape:Array.from((I(),$).subarray(Number(O)>>>0,(Number(O)>>>0)+2>>>0)),pads:Array.from((I(),$).subarray(Number(A)>>>0,(Number(A)>>>0)+4>>>0)),strides:Array.from((I(),$).subarray(Number(z)>>>0,(Number(z)>>>0)+2>>>0)),wIsConst:()=>!!(I(),Z)[H>>>0],outputPadding:Y?Array.from((I(),$).subarray(Number(Y)>>>0,Number(de)>>>0)):[],outputShape:xe?Array.from((I(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[],activation:He(Re)})},1093901:(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re,ur)=>{t.bc("ConvTranspose",f,{format:H?"NHWC":"NCHW",autoPad:g,dilations:[v],group:_,kernelShape:[O],pads:[A,z],strides:[B],wIsConst:()=>!!(I(),Z)[Y>>>0],outputPadding:de?Array.from((I(),$).subarray(Number(de)>>>0,Number(xe)>>>0)):[],outputShape:Ce?Array.from((I(),$).subarray(Number(Ce)>>>0,Number(Re)>>>0)):[],activation:He(ur)})},1094334:(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re)=>{t.bc("ConvTranspose",f,{format:B?"NHWC":"NCHW",autoPad:g,dilations:Array.from((I(),$).subarray(Number(v)>>>0,(Number(v)>>>0)+2>>>0)),group:_,kernelShape:Array.from((I(),$).subarray(Number(O)>>>0,(Number(O)>>>0)+2>>>0)),pads:Array.from((I(),$).subarray(Number(A)>>>0,(Number(A)>>>0)+4>>>0)),strides:Array.from((I(),$).subarray(Number(z)>>>0,(Number(z)>>>0)+2>>>0)),wIsConst:()=>!!(I(),Z)[H>>>0],outputPadding:Y?Array.from((I(),$).subarray(Number(Y)>>>0,Number(de)>>>0)):[],outputShape:xe?Array.from((I(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[],activation:He(Re)})},1094995:(f,g)=>{t.bc("GlobalAveragePool",f,{format:g?"NHWC":"NCHW"})},1095086:(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re)=>{t.bc("AveragePool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:v,count_include_pad:_,storage_order:O,dilations:A?Array.from((I(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:B?Array.from((I(),$).subarray(Number(B)>>>0,Number(H)>>>0)):[],pads:Y?Array.from((I(),$).subarray(Number(Y)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((I(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[]})},1095565:(f,g)=>{t.bc("GlobalAveragePool",f,{format:g?"NHWC":"NCHW"})},1095656:(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re)=>{t.bc("AveragePool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:v,count_include_pad:_,storage_order:O,dilations:A?Array.from((I(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:B?Array.from((I(),$).subarray(Number(B)>>>0,Number(H)>>>0)):[],pads:Y?Array.from((I(),$).subarray(Number(Y)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((I(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[]})},1096135:(f,g)=>{t.bc("GlobalMaxPool",f,{format:g?"NHWC":"NCHW"})},1096222:(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re)=>{t.bc("MaxPool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:v,count_include_pad:_,storage_order:O,dilations:A?Array.from((I(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:B?Array.from((I(),$).subarray(Number(B)>>>0,Number(H)>>>0)):[],pads:Y?Array.from((I(),$).subarray(Number(Y)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((I(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[]})},1096697:(f,g)=>{t.bc("GlobalMaxPool",f,{format:g?"NHWC":"NCHW"})},1096784:(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re)=>{t.bc("MaxPool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:v,count_include_pad:_,storage_order:O,dilations:A?Array.from((I(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:B?Array.from((I(),$).subarray(Number(B)>>>0,Number(H)>>>0)):[],pads:Y?Array.from((I(),$).subarray(Number(Y)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((I(),$).subarray(Number(xe)>>>0,Number(Ce)>>>0)):[]})},1097259:(f,g,v,_,O)=>{t.bc("Gemm",f,{alpha:g,beta:v,transA:_,transB:O})},1097363:f=>{t.bc("MatMul",f,void 0)},1097417:(f,g,v,_)=>{t.bc("ArgMax",f,{keepDims:!!g,selectLastIndex:!!v,axis:_})},1097525:(f,g,v,_)=>{t.bc("ArgMin",f,{keepDims:!!g,selectLastIndex:!!v,axis:_})},1097633:(f,g)=>{t.bc("Softmax",f,{axis:g})},1097696:(f,g)=>{t.bc("Concat",f,{axis:g})},1097756:(f,g,v,_,O)=>{t.bc("Split",f,{axis:g,numOutputs:v,splitSizes:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1097912:f=>{t.bc("Expand",f,void 0)},1097966:(f,g)=>{t.bc("Gather",f,{axis:Number(g)})},1098037:(f,g)=>{t.bc("GatherElements",f,{axis:Number(g)})},1098116:(f,g)=>{t.bc("GatherND",f,{batch_dims:Number(g)})},1098195:(f,g,v,_,O,A,z,B,H,Y,de)=>{t.bc("Resize",f,{antialias:g,axes:v?Array.from((I(),$).subarray(Number(v)>>>0,Number(_)>>>0)):[],coordinateTransformMode:He(O),cubicCoeffA:A,excludeOutside:z,extrapolationValue:B,keepAspectRatioPolicy:He(H),mode:He(Y),nearestMode:He(de)})},1098557:(f,g,v,_,O,A,z)=>{t.bc("Slice",f,{starts:g?Array.from((I(),$).subarray(Number(g)>>>0,Number(v)>>>0)):[],ends:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[],axes:A?Array.from((I(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[]})},1098821:f=>{t.bc("Tile",f,void 0)},1098873:(f,g,v)=>{t.bc("InstanceNormalization",f,{epsilon:g,format:v?"NHWC":"NCHW"})},1098987:(f,g,v)=>{t.bc("InstanceNormalization",f,{epsilon:g,format:v?"NHWC":"NCHW"})},1099101:f=>{t.bc("Range",f,void 0)},1099154:(f,g)=>{t.bc("Einsum",f,{equation:He(g)})},1099235:(f,g,v,_,O)=>{t.bc("Pad",f,{mode:g,value:v,pads:_?Array.from((I(),$).subarray(Number(_)>>>0,Number(O)>>>0)):[]})},1099378:(f,g,v,_,O,A)=>{t.bc("BatchNormalization",f,{epsilon:g,momentum:v,spatial:!!O,trainingMode:!!_,format:A?"NHWC":"NCHW"})},1099547:(f,g,v,_,O,A)=>{t.bc("BatchNormalization",f,{epsilon:g,momentum:v,spatial:!!O,trainingMode:!!_,format:A?"NHWC":"NCHW"})},1099716:(f,g,v)=>{t.bc("CumSum",f,{exclusive:Number(g),reverse:Number(v)})},1099813:(f,g,v)=>{t.bc("DequantizeLinear",f,{axis:g,blockSize:v})},1099903:(f,g,v,_,O)=>{t.bc("GridSample",f,{align_corners:g,mode:He(v),padding_mode:He(_),format:O?"NHWC":"NCHW"})},1100073:(f,g,v,_,O)=>{t.bc("GridSample",f,{align_corners:g,mode:He(v),padding_mode:He(_),format:O?"NHWC":"NCHW"})},1100243:(f,g)=>{t.bc("ScatterND",f,{reduction:He(g)})},1100328:(f,g,v,_,O,A,z,B,H)=>{t.bc("Attention",f,{numHeads:g,isUnidirectional:v,maskFilterValue:_,scale:O,doRotary:A,qkvHiddenSizes:z?Array.from((I(),$).subarray(Number(B)>>>0,Number(B)+z>>>0)):[],pastPresentShareBuffer:!!H})},1100600:f=>{t.bc("BiasAdd",f,void 0)},1100655:f=>{t.bc("BiasSplitGelu",f,void 0)},1100716:f=>{t.bc("FastGelu",f,void 0)},1100772:(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re,ur,Ha)=>{t.bc("Conv",f,{format:xe?"NHWC":"NCHW",auto_pad:g,dilations:v?Array.from((I(),$).subarray(Number(v)>>>0,Number(_)>>>0)):[],group:O,kernel_shape:A?Array.from((I(),$).subarray(Number(A)>>>0,Number(z)>>>0)):[],pads:B?Array.from((I(),$).subarray(Number(B)>>>0,Number(H)>>>0)):[],strides:Y?Array.from((I(),$).subarray(Number(Y)>>>0,Number(de)>>>0)):[],w_is_const:()=>!!(I(),Z)[Number(Ce)>>>0],activation:He(Re),activation_params:ur?Array.from((I(),U).subarray(Number(ur)>>>0,Number(Ha)>>>0)):[]})},1101356:f=>{t.bc("Gelu",f,void 0)},1101408:(f,g,v,_,O,A,z,B,H)=>{t.bc("GroupQueryAttention",f,{numHeads:g,kvNumHeads:v,scale:_,softcap:O,doRotary:A,rotaryInterleaved:z,smoothSoftmax:B,localWindowSize:H})},1101625:(f,g,v,_)=>{t.bc("LayerNormalization",f,{axis:g,epsilon:v,simplified:!!_})},1101736:(f,g,v,_)=>{t.bc("LayerNormalization",f,{axis:g,epsilon:v,simplified:!!_})},1101847:(f,g,v,_,O,A)=>{t.bc("MatMulNBits",f,{k:g,n:v,accuracyLevel:_,bits:O,blockSize:A})},1101974:(f,g,v,_,O,A)=>{t.bc("MultiHeadAttention",f,{numHeads:g,isUnidirectional:v,maskFilterValue:_,scale:O,doRotary:A})},1102133:(f,g)=>{t.bc("QuickGelu",f,{alpha:g})},1102197:(f,g,v,_,O)=>{t.bc("RotaryEmbedding",f,{interleaved:!!g,numHeads:v,rotaryEmbeddingDim:_,scale:O})},1102336:(f,g,v)=>{t.bc("SkipLayerNormalization",f,{epsilon:g,simplified:!!v})},1102438:(f,g,v)=>{t.bc("SkipLayerNormalization",f,{epsilon:g,simplified:!!v})},1102540:(f,g,v,_)=>{t.bc("GatherBlockQuantized",f,{gatherAxis:g,quantizeAxis:v,blockSize:_})},1102661:f=>{t.Id(f)},1102695:(f,g)=>t.Kd(Number(f),Number(g),t.$c.Nd,t.$c.errors)};function j3(f,g,v){return Dc(async()=>{await t.Gd(Number(f),Number(g),Number(v))})}function U3(){return typeof wasmOffsetConverter<"u"}function V3(f,g,v,_){var O=fe();try{return mp(f,g,v,_)}catch(A){if(pe(O),A!==A+0)throw A;me(1,0)}}function q3(f,g,v){var _=fe();try{return cp(f,g,v)}catch(O){if(pe(_),O!==O+0)throw O;me(1,0)}}function G3(f){var g=fe();try{up(f)}catch(v){if(pe(g),v!==v+0)throw v;me(1,0)}}function W3(f,g){var v=fe();try{return Ga(f,g)}catch(_){if(pe(v),_!==_+0)throw _;me(1,0)}}function H3(f,g,v){var _=fe();try{sp(f,g,v)}catch(O){if(pe(_),O!==O+0)throw O;me(1,0)}}function K3(f,g){var v=fe();try{gp(f,g)}catch(_){if(pe(v),_!==_+0)throw _;me(1,0)}}function X3(f,g,v,_,O,A,z){var B=fe();try{return hp(f,g,v,_,O,A,z)}catch(H){if(pe(B),H!==H+0)throw H;me(1,0)}}function Z3(f,g,v,_,O,A){var z=fe();try{lp(f,g,v,_,O,A)}catch(B){if(pe(z),B!==B+0)throw B;me(1,0)}}function Y3(f,g,v,_){var O=fe();try{fp(f,g,v,_)}catch(A){if(pe(O),A!==A+0)throw A;me(1,0)}}function J3(f,g,v,_,O){var A=fe();try{dp(f,g,v,_,O)}catch(z){if(pe(A),z!==z+0)throw z;me(1,0)}}function Q3(f,g,v,_,O,A,z){var B=fe();try{yp(f,g,v,_,O,A,z)}catch(H){if(pe(B),H!==H+0)throw H;me(1,0)}}function eS(f,g,v,_,O,A,z){var B=fe();try{_p(f,g,v,_,O,A,z)}catch(H){if(pe(B),H!==H+0)throw H;me(1,0)}}function tS(f,g,v,_,O,A,z,B){var H=fe();try{$p(f,g,v,_,O,A,z,B)}catch(Y){if(pe(H),Y!==Y+0)throw Y;me(1,0)}}function rS(f,g,v,_,O){var A=fe();try{return bp(f,g,v,_,O)}catch(z){if(pe(A),z!==z+0)throw z;me(1,0)}}function nS(f,g,v){var _=fe();try{return Tp(f,g,v)}catch(O){if(pe(_),O!==O+0)throw O;me(1,0)}}function iS(f,g,v,_,O,A,z,B){var H=fe();try{Sp(f,g,v,_,O,A,z,B)}catch(Y){if(pe(H),Y!==Y+0)throw Y;me(1,0)}}function oS(f,g,v,_,O,A,z,B,H,Y,de,xe){var Ce=fe();try{wp(f,g,v,_,O,A,z,B,H,Y,de,xe)}catch(Re){if(pe(Ce),Re!==Re+0)throw Re;me(1,0)}}function aS(f,g,v){var _=fe();try{return Ip(f,g,v)}catch(O){if(pe(_),O!==O+0)throw O;return me(1,0),0n}}function sS(f,g,v,_,O,A,z,B,H){var Y=fe();try{pp(f,g,v,_,O,A,z,B,H)}catch(de){if(pe(Y),de!==de+0)throw de;me(1,0)}}function uS(f){var g=fe();try{return Op(f)}catch(v){if(pe(g),v!==v+0)throw v;me(1,0)}}function lS(f,g){var v=fe();try{return Vp(f,g)}catch(_){if(pe(v),_!==_+0)throw _;return me(1,0),0n}}function dS(f,g,v,_){var O=fe();try{return Ep(f,g,v,_)}catch(A){if(pe(O),A!==A+0)throw A;me(1,0)}}function cS(f){var g=fe();try{return Ap(f)}catch(v){if(pe(g),v!==v+0)throw v;return me(1,0),0n}}function pS(f,g,v,_){var O=fe();try{return zp(f,g,v,_)}catch(A){if(pe(O),A!==A+0)throw A;me(1,0)}}function hS(f,g,v,_,O){var A=fe();try{return Rp(f,g,v,_,O)}catch(z){if(pe(A),z!==z+0)throw z;me(1,0)}}function fS(f,g,v,_,O,A){var z=fe();try{return Mp(f,g,v,_,O,A)}catch(B){if(pe(z),B!==B+0)throw B;me(1,0)}}function mS(f,g,v,_,O,A){var z=fe();try{return vp(f,g,v,_,O,A)}catch(B){if(pe(z),B!==B+0)throw B;me(1,0)}}function gS(f,g,v,_,O,A){var z=fe();try{return Fp(f,g,v,_,O,A)}catch(B){if(pe(z),B!==B+0)throw B;me(1,0)}}function bS(f,g,v,_,O,A,z,B){var H=fe();try{return xp(f,g,v,_,O,A,z,B)}catch(Y){if(pe(H),Y!==Y+0)throw Y;me(1,0)}}function yS(f,g,v,_,O){var A=fe();try{return Bp(f,g,v,_,O)}catch(z){if(pe(A),z!==z+0)throw z;return me(1,0),0n}}function _S(f,g,v,_){var O=fe();try{return Lp(f,g,v,_)}catch(A){if(pe(O),A!==A+0)throw A;me(1,0)}}function wS(f,g,v,_){var O=fe();try{return jp(f,g,v,_)}catch(A){if(pe(O),A!==A+0)throw A;me(1,0)}}function vS(f,g,v,_,O,A,z,B,H,Y,de,xe){var Ce=fe();try{return Up(f,g,v,_,O,A,z,B,H,Y,de,xe)}catch(Re){if(pe(Ce),Re!==Re+0)throw Re;me(1,0)}}function xS(f,g,v,_,O,A,z,B,H,Y,de){var xe=fe();try{Cp(f,g,v,_,O,A,z,B,H,Y,de)}catch(Ce){if(pe(xe),Ce!==Ce+0)throw Ce;me(1,0)}}function $S(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re,ur,Ha){var OS=fe();try{Np(f,g,v,_,O,A,z,B,H,Y,de,xe,Ce,Re,ur,Ha)}catch(Ka){if(pe(OS),Ka!==Ka+0)throw Ka;me(1,0)}}function TS(f,g,v){var _=fe();try{return Pp(f,g,v)}catch(O){if(pe(_),O!==O+0)throw O;me(1,0)}}function SS(f,g,v){var _=fe();try{return kp(f,g,v)}catch(O){if(pe(_),O!==O+0)throw O;me(1,0)}}function IS(f,g,v,_){var O=fe();try{Dp(f,g,v,_)}catch(A){if(pe(O),A!==A+0)throw A;me(1,0)}}function ao(){if(0<ut)Pr=ao;else if(u)b?.(t),G();else{for(var f=Le;0<f.length;)f.shift()(t);0<ut?Pr=ao:(t.calledRun=!0,P||(G(),b?.(t)))}}return u||(Xt=await ye(),ao()),t.PTR_SIZE=4,Q?t:new Promise((f,g)=>{b=f,x=g})}var tv,fm,oA=C(()=>{"use strict";tv=hm,fm=globalThis.self?.name?.startsWith("em-pthread"),fm&&hm()}),Ps,bl,mm,ct,rv,ho,gm,bm,ks,ym,Ds,nv,Cs,iv,ql=C(()=>{"use strict";Vl(),Ps=typeof location>"u"?void 0:location.origin,bl=import.meta.url>"file:"&&import.meta.url<"file;",mm=()=>{if(bl){let e=URL;return new URL(new e("ort.all.bundle.min.mjs",import.meta.url).href,Ps).href}return import.meta.url},ct=mm(),rv=()=>{if(ct&&!ct.startsWith("blob:"))return ct.substring(0,ct.lastIndexOf("/")+1)},ho=(e,t)=>{try{let n=t??ct;return(n?new URL(e,n):new URL(e)).origin===Ps}catch{return!1}},gm=(e,t)=>{let n=t??ct;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},bm=(e,t)=>`${t??"./"}${e}`,ks=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},ym=async e=>(await import(e)).default,Ds=(iA(),Cn(J1)).default,nv=async()=>{if(!ct)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(ho(ct))return[void 0,Ds()];let e=await ks(ct);return[e,Ds(e)]},Cs=(oA(),Cn(ev)).default,iv=async(e,t,n,o)=>{let u=Cs&&!(e||t);if(u)if(ct)u=ho(ct)||o&&!n;else if(o&&!n)u=!0;else throw new Error("cannot determine the script source URL.");if(u)return[void 0,Cs];{let l="ort-wasm-simd-threaded.jsep.mjs",d=e??gm(l,t),c=n&&d&&!ho(d,t),a=c?await ks(d):d??bm(l,t);return[c?a:void 0,await ym(a)]}}}),Ns,fo,ai,zs,_m,wm,vm,Gl,ze,fn=C(()=>{"use strict";ql(),fo=!1,ai=!1,zs=!1,_m=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},wm=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},vm=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Gl=async e=>{if(fo)return Promise.resolve();if(ai)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(zs)throw new Error("previous call to 'initializeWebAssembly()' failed.");ai=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!vm())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!wm())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let o=_m();n>1&&!o&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+n+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=n=1);let u=e.wasmPaths,l=typeof u=="string"?u:void 0,d=u?.mjs,c=d?.href??d,a=u?.wasm,r=a?.href??a,i=e.wasmBinary,[s,p]=await iv(c,l,n>1,!!i||!!r),h=!1,m=[];if(t>0&&m.push(new Promise(b=>{setTimeout(()=>{h=!0,b()},t)})),m.push(new Promise((b,x)=>{let w={numThreads:n};if(i)w.wasmBinary=i,w.locateFile=y=>y;else if(r||l)w.locateFile=y=>r??l+y;else if(c&&c.indexOf("blob:")!==0)w.locateFile=y=>new URL(y,c).href;else if(s){let y=rv();y&&(w.locateFile=T=>y+T)}p(w).then(y=>{ai=!1,fo=!0,Ns=y,b(),s&&URL.revokeObjectURL(s)},y=>{ai=!1,zs=!0,x(y)})})),await Promise.race(m),h)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ze=()=>{if(fo&&Ns)return Ns;throw new Error("WebAssembly is not initialized yet.")}}),Dt,zo,Ae,Wl=C(()=>{"use strict";fn(),Dt=(e,t)=>{let n=ze(),o=n.lengthBytesUTF8(e)+1,u=n._malloc(o);return n.stringToUTF8(e,u,o),t.push(u),u},zo=(e,t,n,o)=>{if(typeof e=="object"&&e!==null){if(n.has(e))throw new Error("Circular reference in options");n.add(e)}Object.entries(e).forEach(([u,l])=>{let d=t?t+u:u;if(typeof l=="object")zo(l,d+".",n,o);else if(typeof l=="string"||typeof l=="number")o(d,l.toString());else if(typeof l=="boolean")o(d,l?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof l}`)})},Ae=e=>{let t=ze(),n=t.stackSave();try{let o=t.PTR_SIZE,u=t.stackAlloc(2*o);t._OrtGetLastError(u,u+o);let l=Number(t.getValue(u,o===4?"i32":"i64")),d=t.getValue(u+o,"*"),c=d?t.UTF8ToString(d):"";throw new Error(`${e} ERROR_CODE: ${l}, ERROR_MESSAGE: ${c}`)}finally{t.stackRestore(n)}}}),ov,aA=C(()=>{"use strict";fn(),Wl(),ov=e=>{let t=ze(),n=0,o=[],u=e||{};try{if(e?.logSeverityLevel===void 0)u.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)u.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(u.terminate=!1);let l=0;return e?.tag!==void 0&&(l=Dt(e.tag,o)),n=t._OrtCreateRunOptions(u.logSeverityLevel,u.logVerbosityLevel,!!u.terminate,l),n===0&&Ae("Can't create run options."),e?.extra!==void 0&&zo(e.extra,"",new WeakSet,(d,c)=>{let a=Dt(d,o),r=Dt(c,o);t._OrtAddRunConfigEntry(n,a,r)!==0&&Ae(`Can't set a run config entry: ${d} - ${c}.`)}),[n,o]}catch(l){throw n!==0&&t._OrtReleaseRunOptions(n),o.forEach(d=>t._free(d)),l}}}),xm,$m,Tm,Mr,Sm,av,sA=C(()=>{"use strict";fn(),Wl(),xm=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},$m=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Tm=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(n=>(typeof n=="string"?n:n.name)==="webgpu")&&(e.enableMemPattern=!1)},Mr=(e,t,n,o)=>{let u=Dt(t,o),l=Dt(n,o);ze()._OrtAddSessionConfigEntry(e,u,l)!==0&&Ae(`Can't set a session config entry: ${t} - ${n}.`)},Sm=async(e,t,n)=>{let o=t.executionProviders;for(let u of o){let l=typeof u=="string"?u:u.name,d=[];switch(l){case"webnn":if(l="WEBNN",Mr(e,"session.disable_quant_qdq","1",n),Mr(e,"session.disable_qdq_constant_folding","1",n),typeof u!="string"){let s=u?.deviceType;s&&Mr(e,"deviceType",s,n)}break;case"webgpu":if(l="JS",typeof u!="string"){let s=u;if(s?.preferredLayout){if(s.preferredLayout!=="NCHW"&&s.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${s.preferredLayout}`);Mr(e,"preferredLayout",s.preferredLayout,n)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${l}`)}let c=Dt(l,n),a=d.length,r=0,i=0;if(a>0){r=ze()._malloc(a*ze().PTR_SIZE),n.push(r),i=ze()._malloc(a*ze().PTR_SIZE),n.push(i);for(let s=0;s<a;s++)ze().setValue(r+s*ze().PTR_SIZE,d[s][0],"*"),ze().setValue(i+s*ze().PTR_SIZE,d[s][1],"*")}await ze()._OrtAppendExecutionProvider(e,c,r,i,a)!==0&&Ae(`Can't append execution provider: ${l}.`)}},av=async e=>{let t=ze(),n=0,o=[],u=e||{};Tm(u);try{let l=xm(u.graphOptimizationLevel??"all"),d=$m(u.executionMode??"sequential"),c=typeof u.logId=="string"?Dt(u.logId,o):0,a=u.logSeverityLevel??2;if(!Number.isInteger(a)||a<0||a>4)throw new Error(`log severity level is not valid: ${a}`);let r=u.logVerbosityLevel??0;if(!Number.isInteger(r)||r<0||r>4)throw new Error(`log verbosity level is not valid: ${r}`);let i=typeof u.optimizedModelFilePath=="string"?Dt(u.optimizedModelFilePath,o):0;if(n=t._OrtCreateSessionOptions(l,!!u.enableCpuMemArena,!!u.enableMemPattern,d,!!u.enableProfiling,0,c,a,r,i),n===0&&Ae("Can't create session options."),u.executionProviders&&await Sm(n,u,o),u.enableGraphCapture!==void 0){if(typeof u.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${u.enableGraphCapture}`);Mr(n,"enableGraphCapture",u.enableGraphCapture.toString(),o)}if(u.freeDimensionOverrides)for(let[s,p]of Object.entries(u.freeDimensionOverrides)){if(typeof s!="string")throw new Error(`free dimension override name must be a string: ${s}`);if(typeof p!="number"||!Number.isInteger(p)||p<0)throw new Error(`free dimension override value must be a non-negative integer: ${p}`);let h=Dt(s,o);t._OrtAddFreeDimensionOverride(n,h,p)!==0&&Ae(`Can't set a free dimension override: ${s} - ${p}.`)}return u.extra!==void 0&&zo(u.extra,"",new WeakSet,(s,p)=>{Mr(n,s,p,o)}),[n,o]}catch(l){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&Ae("Can't release session options."),o.forEach(d=>t._free(d)),l}}}),rn,Qt,nn,Xo,Ro,Hl,Kl,yl,ae=C(()=>{"use strict";rn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Qt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},nn=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],o=typeof t=="number"?t:t.reduce((u,l)=>u*l,1);return n>0?Math.ceil(o*n):void 0},Xo=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Ro=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Hl=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Kl=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",yl=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Xl,sv=C(()=>{"use strict";Vl(),Xl=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let n=t.headers.get("Content-Length"),o=n?parseInt(n,10):0;if(o<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let u=t.body.getReader(),l;try{l=new ArrayBuffer(o)}catch(c){if(c instanceof RangeError){let a=Math.ceil(o/65536);l=new WebAssembly.Memory({initial:a,maximum:a}).buffer}else throw c}let d=0;for(;;){let{done:c,value:a}=await u.read();if(c)break;let r=a.byteLength;new Uint8Array(l,d,r).set(a),d+=r}return new Uint8Array(l,0,o)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Im,Om,Em,Am,Zl,Pm,ve,tr=C(()=>{"use strict";ae(),Im=["V","I","W","E","F"],Om=(e,t)=>{console.log(`[${Im[e]},${new Date().toISOString()}]${t}`)},Zl=(e,t)=>{Em=e,Am=t},Pm=(e,t)=>{let n=Ro(e),o=Ro(Em);n>=o&&Om(n,typeof t=="function"?t():t)},ve=(...e)=>{Am&&Pm(...e)}}),km,zn,R,Mo,uv,lv,dv,se=C(()=>{"use strict";km=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},zn=class{static calcShape(e,t,n=!1){let o=e.length,u=t.length;if(o===0)return t;if(u===0)return e;let l=Math.max(e.length,t.length),d=new Array(l);if(n){if(o<2||u<2)return;let c=km.calcMatMulShape([e[o-2],e[o-1]],[t[u-2],t[u-1]]);if(c===void 0)return;[d[l-2],d[l-1]]=c}for(let c=n?3:1;c<=l;c++){let a=o-c<0?1:e[o-c],r=u-c<0?1:t[u-c];if(a!==r&&a>1&&r>1)return;let i=Math.max(a,r);if(a&&r)d[l-c]=Math.max(a,r);else{if(i>1)return;d[l-c]=0}}return d}static isValidBroadcast(e,t){let n=e.length,o=t.length;if(n>o)return!1;for(let u=1;u<=n;u++)if(e[n-u]!==1&&e[n-u]!==t[o-u])return!1;return!0}},R=class Eo{static size(t){return Eo.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,n=4){let o=t.length;if(o===0)return[];let u=new Array(o),l=o-1;for(;l>=0;){if(t[l]%n===0){u[l]=t[l]/n;break}if(n%t[l]!==0)throw new Error("cannot convert shape");u[l]=1,n/=t[l],l--}for(l--;l>=0;l--)u[l]=t[l];return u}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Eo.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Eo.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,o){let u=1;for(let l=n;l<o;l++){if(t[l]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");u*=Number(t[l])}return u}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let o=new Array(n);o[n-1]=1,o[n-2]=t[n-1];for(let u=n-3;u>=0;--u)o[u]=o[u+1]*t[u+1];return o}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(o=>this.normalizeAxis(o,n??t.length))}static sortBasedOnPerm(t,n){return n?n.map(o=>t[o]):t.slice().reverse()}static padShape(t,n){let o=t.length;return t.map((u,l)=>u+n[l]+n[l+o])}static areEqual(t,n){return t.length!==n.length?!1:t.every((o,u)=>o===n[u])}},Mo=class wr{static adjustPoolAttributes(t,n,o,u,l,d){if(!t&&o.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let c=0;c<n.length-2;c++)c>=o.length?o.push(n[c+2]):o[c]=n[c+2];for(let c=0;c<o.length;c++)if(c<u.length){if(u[c]<0)throw new Error("strides should be greater than or equal to 1")}else u.push(1);for(let c=0;c<o.length;c++)if(c<l.length){if(l[c]<0)throw new Error("dilations should be greater than or equal to 1")}else l.push(1);for(let c=0;c<o.length*2;c++)if(c<d.length){if(d[c]<0)throw new Error("pad should be greater than or equal to 1")}else d.push(0);for(let c=0;c<o.length;c++){if(o[c]<=0)throw new Error("kernel shapes need to be greater than 0");if(d[c]>=o[c]||d[c+o.length]>=o[c])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,o,u,l,d,c){if(c){if(l.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(u.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let a=0;a<t.length-2;a++)wr.adjustPadAndReturnShape(t[a+(d?1:2)],n[a],o[a],u[a],l,a,a+t.length-2,c)}}static computePoolOutputShape(t,n,o,u,l,d,c,a=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let r=[n[0],n[1]];return wr.computeShapeHelper(t,n,r,o,u,l,d,c,a),r}static computeConvOutputShape(t,n,o,u,l,d,c){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let a=[t[0],n[0]];return wr.computeShapeHelper(!1,t,a,o,u,l,d,c),a}static computeShapeHelper(t,n,o,u,l,d,c,a,r=0){if(t)for(let i=0;i<n.length-2;i++)o.push(1);else for(let i=0;i<n.length-2;i++)o.push(wr.adjustPadAndReturnShape(n[i+2],u[i],l[i],d[i],c,i,i+n.length-2,a,r))}static computeOutputSize(t,n,o,u,l){let d=Math.floor(t/n)+1;return l===1&&(d=Math.ceil(t/n)+1,(d-1)*n>=o+u&&(d-=1)),d}static adjustPadAndReturnShape(t,n,o,u,l,d,c,a,r=0){let i=o*(u-1)+1;if(a&&a!=="NOTSET")switch(a){case"VALID":return l[d]=0,l[c]=0,wr.computeOutputSize(t-i,n,t,0,r);case"SAME_LOWER":case"SAME_UPPER":if(o!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let s=(Math.floor((t+n-1)/n)-1)*n+u-t;return l[d]=Math.floor(a==="SAME_LOWER"?(s+1)/2:s/2),l[c]=s-l[d],wr.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}default:throw new Error("Unsupported AutoPad type")}else return wr.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}},uv=class{static getShapeOfGemmResult(e,t,n,o,u){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let l,d,c;t?(l=e[1],d=e[0]):(l=e[0],d=e[1]);let a=-1;if(o?(c=n[0],a=1):(c=n[1],a=0),n[a]!==d)throw new Error("dimension mismatch");if(l<=0||c<=0||d<=0)throw new Error("invalid shape specified");if(u&&!zn.isValidBroadcast(u,[l,c]))throw new Error("gemm: invalid bias shape for broadcast");return[l,c,d]}},lv=-34028234663852886e22,dv=34028234663852886e22}),Yl,cv=C(()=>{"use strict";ae(),Yl=(e,t)=>new(Xo(t))(e)}),Rs,Dm,Ms,Cm,Fs,Nm,Bs,Ls,js,zm,pv,uA=C(()=>{"use strict";ae(),tr(),Rs=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Dm=(e,t)=>{if(t==="int32")return e;let n=Rs.get(t);if(!n)throw new Error(`WebNN backend does not support data type: ${t}`);let o=n/8;if(e.byteLength%o!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${o}.`);let u=e.byteLength/o,l=new(Xo(t))(e.buffer,e.byteOffset,u);switch(t){case"int64":case"uint64":{let d=new Int32Array(u);for(let c=0;c<u;c++){let a=l[c];if(a>2147483647n||a<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");d[c]=Number(a)}return new Uint8Array(d.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&l.some(c=>c>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let d=Int32Array.from(l,Number);return new Uint8Array(d.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Ms=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let n=e.byteLength/4,o=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case"int64":{let u=BigInt64Array.from(o,BigInt);return new Uint8Array(u.buffer)}case"uint64":{if(o.some(l=>l<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let u=BigUint64Array.from(o,BigInt);return new Uint8Array(u.buffer)}case"int8":{if(o.some(l=>l<-128||l>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let u=Int8Array.from(o,Number);return new Uint8Array(u.buffer)}case"uint8":{if(o.some(u=>u<0||u>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(o,Number)}case"uint32":{if(o.some(l=>l<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let u=Uint32Array.from(o,Number);return new Uint8Array(u.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Cm=1,Fs=()=>Cm++,Nm=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Bs=(e,t)=>{let n=Rs.get(e);if(!n)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((o,u)=>o*u)*n/8):0},Ls=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:o,dataType:u,shape:l,fallbackDataType:d}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=o,this.dataType=u,this.tensorShape=l,this.fallbackDataType=d}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Bs(this.dataType,this.tensorShape)}destroy(){ve("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=Ms(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}else return new Uint8Array(n).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((o,u)=>o===n[u])}setIsDataConverted(e){this.isDataConverted=e}},js=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,o){let u=this.tensorManager.getMLContext(e),l=this.tensorManager.getMLOpSupportLimits(e),d;if(!l?.input.dataTypes.includes(t)){if(d=Nm.get(t),!d||!l?.input.dataTypes.includes(d))throw new Error(`WebNN backend does not support data type: ${t}`);ve("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${d}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(u,t,n))return this.wrapper.tensor;if(o){if(this.wrapper.byteLength!==Bs(t,n))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let c=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,c,!0,!0,d),o&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Dm(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ve("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Ms(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},zm=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Fs();return this.tensorTrackersById.set(e,new js(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,o,u){ve("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${o}, copyOld: ${u}}`);let l=this.tensorTrackersById.get(t);if(!l)throw new Error("Tensor not found.");return l.ensureTensor(e,n,o,u)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");n.upload(t)}async download(e,t){ve("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,o){let u=this.getMLContext(e),l=Fs(),d=new Ls({sessionId:e,context:u,tensor:t,dataType:n,shape:o});return this.tensorTrackersById.set(l,new js(this,d)),this.externalTensors.add(d),l}async getCachedTensor(e,t,n,o,u,l,d){let c=this.getMLContext(e);for(let[r,i]of this.freeTensors.entries())if(i.canReuseTensor(c,t,n)){ve("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${d?`fallbackDataType: ${d},`:""} shape: ${n}`);let s=this.freeTensors.splice(r,1)[0];return s.sessionId=e,s}ve("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${d?`fallbackDataType: ${d},`:""} shape: ${n}}`);let a=await c.createTensor({dataType:d??t,shape:n,dimensions:n,usage:o,writable:u,readable:l});return new Ls({sessionId:e,context:c,tensor:a,dataType:t,shape:n,fallbackDataType:d})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},pv=(...e)=>new zm(...e)}),si,Rm,hv,lA=C(()=>{"use strict";ae(),fn(),cv(),uA(),tr(),si=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Rm=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),o=Object.keys(t).sort();return n.length===o.length&&n.every((u,l)=>u===o[l]&&e[u]===t[u])},hv=class{constructor(e){this.tensorManager=pv(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Zl(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ve("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ve("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let n of t)ve("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${n}}`),this.tensorManager.releaseTensorId(n);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let n=this.mlContextCache.findIndex(o=>o.gpuDevice===e);if(n!==-1)return this.mlContextCache[n].mlContext;{let o=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:o}),o}}else if(e===void 0){let n=this.mlContextCache.findIndex(o=>o.options===void 0&&o.gpuDevice===void 0);if(n!==-1)return this.mlContextCache[n].mlContext;{let o=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:o}),o}}let t=this.mlContextCache.findIndex(n=>Rm(n.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:n}),n}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let o=this.mlContextCache.findIndex(u=>u.mlContext===t);o!==-1&&this.mlContextCache.splice(o,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ve("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,o,u){let l=si.get(n);if(!l)throw new Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,l,o,u)}async createTemporaryTensor(e,t,n){ve("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let o=si.get(t);if(!o)throw new Error(`Unsupported ONNX data type: ${t}`);let u=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,u,o,n,!1);let l=this.temporarySessionTensorIds.get(e);return l?l.push(u):this.temporarySessionTensorIds.set(e,[u]),u}uploadTensor(e,t){if(!ze().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ve("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return Yl(n,t)}}registerMLTensor(e,t,n,o){let u=si.get(n);if(!u)throw new Error(`Unsupported ONNX data type: ${n}`);let l=this.tensorManager.registerTensor(e,t,u,o);return ve("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${u}, dimensions: ${o}} -> {tensorId: ${l}}`),l}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let o=si.get(rn(t)),u=this.mlOpSupportLimitsBySessionId.get(e);return typeof o>"u"?!1:n?!!u?.input.dataTypes.includes(o):!!u?.output.dataTypes.includes(o)}flush(){}}}),Jl=C(()=>{"use strict"}),Us,mo,go,Mm,Fm,Vs,_l,Bm,fv,dA=C(()=>{"use strict";tr(),Jl(),Us=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),mo=[],go=e=>Math.ceil(Number(e)/16)*16,Mm=e=>{for(let t=0;t<mo.length;t++){let n=mo[t];if(e<=n)return n}return Math.ceil(e/16)*16},Fm=1,Vs=()=>Fm++,_l=async(e,t,n,o)=>{let u=go(n),l=e.device.createBuffer({size:u,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let d=e.getCommandEncoder();e.endComputePass(),d.copyBufferToBuffer(t,0,l,0,u),e.flush(),await l.mapAsync(GPUMapMode.READ);let c=l.getMappedRange();if(o){let a=o();return a.set(new Uint8Array(c,0,n)),a}else return new Uint8Array(c.slice(0,n))}finally{l.destroy()}},Bm=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Us)mo.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let n=t.buffer,o=t.byteOffset,u=t.byteLength,l=go(u),d=this.storageCache.get(e);if(!d)throw new Error("gpu data for uploading does not exist");if(Number(d.originalSize)!==u)throw new Error(`inconsistent data size. gpu data size=${d.originalSize}, data size=${u}`);if(l===u&&o%4===0)this.backend.device.queue.writeBuffer(d.gpuData.buffer,0,n,o,u);else{let c=new Uint8Array(l);c.set(t),this.backend.device.queue.writeBuffer(d.gpuData.buffer,0,c,0,l)}ve("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let n=this.storageCache.get(e);if(!n)throw new Error("source gpu data for memcpy does not exist");let o=this.storageCache.get(t);if(!o)throw new Error("destination gpu data for memcpy does not exist");if(n.originalSize!==o.originalSize)throw new Error("inconsistent source and destination gpu data size");let u=go(n.originalSize),l=this.backend.getCommandEncoder();this.backend.endComputePass(),l.copyBufferToBuffer(n.gpuData.buffer,0,o.gpuData.buffer,0,u)}registerExternalBuffer(e,t,n){let o;if(n){if(o=n[0],e===n[1])return ve("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${o}, buffer is the same, skip.`),o;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else o=Vs();return this.storageCache.set(o,{gpuData:{id:o,type:0,buffer:e},originalSize:t}),ve("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${o}, registered.`),o}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ve("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=Mm(e),o,u=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,l=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(u||l){let c=(u?this.freeBuffers:this.freeUniformBuffers).get(n);c?c.length>0?o=c.pop():o=this.backend.device.createBuffer({size:n,usage:t}):o=this.backend.device.createBuffer({size:n,usage:t})}else o=this.backend.device.createBuffer({size:n,usage:t});let d={id:Vs(),type:0,buffer:o};return this.storageCache.set(d.id,{gpuData:d,originalSize:Number(e)}),ve("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${d.id}`),d}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,n=this.storageCache.get(t);if(!n){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ve("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${n.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(n.gpuData.buffer),n.originalSize}async download(e,t){let n=this.storageCache.get(Number(e));if(!n)throw new Error("data does not exist");await _l(this.backend,n.gpuData.buffer,n.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Us.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let n=this.freeBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let n=this.freeUniformBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(n=>{n.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ve("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(n=>{n.gpuData.buffer.destroy()}),this.storageCache=new Map)}},fv=(...e)=>new Bm(...e)}),Lm,Se,Ue=C(()=>{"use strict";Lm=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Se=e=>new Lm(e)}),Rn,bo,Ze,Xe,ie,je,wl,Dn,xr,re,ui,F,ee,mv,Ql,jm,gv,ue=C(()=>{"use strict";ae(),se(),Rn=64,bo=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Ze=(e,t=1)=>{let n=bo(e,t);return typeof n=="string"?n:n[0]},Xe=(e,t=1)=>{let n=bo(e,t);return typeof n=="string"?n:n[1]},ie=(...e)=>{let t=[];return e.forEach(n=>{n.length!==0&&t.push({type:12,data:n},{type:12,data:R.computeStrides(n)})}),t},je=e=>e%4===0?4:e%2===0?2:1,wl=(e="f32",t,n="0")=>!t||t===1?`${e}(${n})`:`vec${t}<${e}>(${n})`,Dn=(e,t,n)=>e==="f32"?n:t===1?`f32(${n})`:`vec${t}<f32>(${n})`,xr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,re=(e,t,n,o)=>e.startsWith("uniforms.")&&n>4?typeof t=="string"?o==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:o==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:n>1?`${e}[${t}]`:e,ui=(e,t,n,o,u)=>{let l=typeof n=="number",d=l?n:n.length,c=[...new Array(d).keys()],a=d<2?"u32":d<=4?`vec${d}<u32>`:`array<u32, ${d}>`,r=bo(t,u),i=typeof r=="string"?r:r[1],s=typeof r=="string"?r:r[0],p={indices:a,value:i,storage:s,tensor:t},h=L=>typeof L=="string"?L:`${L}u`,m={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=l?"uniforms.":"",x=`${b}${e}_shape`,w=`${b}${e}_strides`,y="";for(let L=0;L<d-1;L++)y+=`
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
  }`,S=L=>(m.offsetToIndices=!0,d<2?L:`o2i_${e}(${L})`),E=[];if(d>=2)for(let L=d-1;L>=0;L--)E.push(`${re(w,L,d)} * (indices[${L}])`);let P=d<2?"":`
  fn i2o_${e}(indices: ${p.indices}) -> u32 {
    return ${E.join("+")};
  }`,k=L=>(m.indicesToOffset=!0,d<2?L:`i2o_${e}(${L})`),I=(...L)=>d===0?"0u":`${p.indices}(${L.map(h).join(",")})`,M=(L,Q)=>d<2?`${L}`:`${re(L,Q,d)}`,j=(L,Q,K)=>d<2?`${L}=${K};`:`${re(L,Q,d)}=${K};`,Z={},V=(L,Q)=>{m.broadcastedIndicesToOffset=!0;let K=`${Q.name}broadcastedIndicesTo${e}Offset`;if(K in Z)return`${K}(${L})`;let G=[];for(let be=d-1;be>=0;be--){let we=Q.indicesGet("outputIndices",be+Q.rank-d);G.push(`${M(w,be)} * (${we} % ${M(x,be)})`)}return Z[K]=`fn ${K}(outputIndices: ${Q.type.indices}) -> u32 {
             return ${G.length>0?G.join("+"):"0u"};
           }`,`${K}(${L})`},D=(L,Q)=>(()=>{if(p.storage===p.value)return`${e}[${L}]=${Q};`;if(p.storage==="vec2<u32>"&&p.value==="i32")return`${e}[${L}]=vec2<u32>(u32(${Q}), select(0u, 0xFFFFFFFFu, ${Q} < 0));`;if(p.storage==="vec2<u32>"&&p.value==="u32")return`${e}[${L}]=vec2<u32>(u32(${Q}), 0u);`;if(p.storage==="u32"&&p.value==="vec4<bool>")return`${e}[${L}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${Q}));`;throw new Error(`not supported combination of storage type ${p.storage} and value type ${p.value} yet`)})(),oe=L=>(()=>{if(p.storage===p.value)return`${e}[${L}]`;if(p.storage==="vec2<u32>"&&p.value==="i32")return`i32(${e}[${L}].x)`;if(p.storage==="vec2<u32>"&&p.value==="u32")return`u32(${e}[${L}].x)`;if(p.storage==="u32"&&p.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${L}] & 0xFFu), bool(${e}[${L}] & 0xFF00u), bool(${e}[${L}] & 0xFF0000u), bool(${e}[${L}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${p.storage} and value type ${p.value} yet`)})(),$=d<2?"":`
  fn get_${e}ByIndices(indices: ${p.indices}) -> ${i} {
    return ${oe(`i2o_${e}(indices)`)};
  }`,N=d<2?"":(()=>{let L=c.map(K=>`d${K}: u32`).join(", "),Q=c.map(K=>`d${K}`).join(", ");return`
  fn get_${e}(${L}) -> ${i} {
    return get_${e}ByIndices(${I(Q)});
  }`})(),U=(...L)=>{if(L.length!==d)throw new Error(`indices length must be ${d}`);let Q=L.map(h).join(",");return d===0?oe("0u"):d===1?oe(Q[0]):(m.get=!0,m.getByIndices=!0,m.indicesToOffset=!0,`get_${e}(${Q})`)},X=L=>d<2?oe(L):(m.getByIndices=!0,m.indicesToOffset=!0,`get_${e}ByIndices(${L})`),W=d<2?"":`
  fn set_${e}ByIndices(indices: ${p.indices}, value: ${i}) {
    ${D(`i2o_${e}(indices)`,"value")}
  }`,te=d<2?"":(()=>{let L=c.map(K=>`d${K}: u32`).join(", "),Q=c.map(K=>`d${K}`).join(", ");return`
  fn set_${e}(${L}, value: ${i}) {
    set_${e}ByIndices(${I(Q)}, value);
  }`})();return{impl:()=>{let L=[],Q=!1;return m.offsetToIndices&&(L.push(T),Q=!0),m.indicesToOffset&&(L.push(P),Q=!0),m.broadcastedIndicesToOffset&&(Object.values(Z).forEach(K=>L.push(K)),Q=!0),m.set&&(L.push(te),Q=!0),m.setByIndices&&(L.push(W),Q=!0),m.get&&(L.push(N),Q=!0),m.getByIndices&&(L.push($),Q=!0),!l&&Q&&L.unshift(`const ${x} = ${p.indices}(${n.join(",")});`,`const ${w} = ${p.indices}(${R.computeStrides(n).join(",")});`),L.join(`
`)},type:p,offsetToIndices:S,indicesToOffset:k,broadcastedIndicesToOffset:V,indices:I,indicesGet:M,indicesSet:j,set:(...L)=>{if(L.length!==d+1)throw new Error(`indices length must be ${d}`);let Q=L[d];if(typeof Q!="string")throw new Error("value must be string");let K=L.slice(0,d).map(h).join(",");return d===0?D("0u",Q):d===1?D(K[0],Q):(m.set=!0,m.setByIndices=!0,m.indicesToOffset=!0,`set_${e}(${K}, ${Q})`)},setByOffset:D,setByIndices:(L,Q)=>d<2?D(L,Q):(m.setByIndices=!0,m.indicesToOffset=!0,`set_${e}ByIndices(${L}, ${Q});`),get:U,getByOffset:oe,getByIndices:X,usage:o,name:e,strides:w,shape:x,rank:d}},F=(e,t,n,o=1)=>ui(e,t,n,"input",o),ee=(e,t,n,o=1)=>ui(e,t,n,"output",o),mv=(e,t,n)=>ui(e,t,n,"atomicOutput",1),Ql=(e,t,n,o=1)=>ui(e,t,n,"internal",o),jm=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Rn){let t=typeof e=="number"?e:e[0],n=typeof e=="number"?1:e[1],o=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||n>this.limits.maxComputeWorkgroupSizeY||o>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${n}, ${o}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*n*o>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${n}, ${o}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let u=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,l=u?`@builtin(global_invocation_id) global_id : vec3<u32>,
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
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},gv=(e,t)=>new jm(e,t)}),Um,qs,Vm,qm,Gm,Wm,mt,bv,yv,Tr=C(()=>{"use strict";ae(),se(),Ue(),ue(),Um=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},qs=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Vm=(e,t)=>R.sortBasedOnPerm(e,qs(e.length,t)),qm=(e,t,n,o)=>{let u=`fn perm(i: ${o.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`;for(let l=0;l<t;++l)u+=`a[${e[l]}]=i[${l}];`;return u+="return a;}"},Gm=(e,t)=>{let n=[],o=[];for(let u=0;u<e.length;++u)e[u]!==1&&n.push(e[u]),e[t[u]]!==1&&o.push(t[u]);return{newShape:n,newPerm:o}},Wm=(e,t)=>{let n=0;for(let o=0;o<e.length;++o)if(t[e[o]]!==1){if(e[o]<n)return!1;n=e[o]}return!0},mt=(e,t)=>{let n=e.dataType,o=e.dims.length,u=qs(o,t),l=Vm(e.dims,u),d=e.dims,c=l,a=o<2||Wm(u,e.dims),r;if(a)return r=m=>{let b=F("input",n,d,4),x=ee("output",n,c,4);return`
  ${m.registerUniform("output_size","u32").declareVariables(b,x)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let m=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(m/4)}]}},getShaderSource:r};let{newShape:i,newPerm:s}=Gm(e.dims,u),p=R.areEqual(s,[2,3,1]),h=R.areEqual(s,[3,1,2]);if(i.length===2||p||h){d=p?[i[0],i[1]*i[2]]:h?[i[0]*i[1],i[2]]:i,c=[d[1],d[0]];let m=16;return r=b=>{let x=F("a",n,d.length),w=ee("output",n,c.length);return`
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
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(c[1]/m),y:Math.ceil(c[0]/m)},programUniforms:[{type:12,data:b},...ie(d,c)]}},getShaderSource:r}}return r=m=>{let b=F("a",n,d.length),x=ee("output",n,c.length);return`
  ${m.registerUniform("output_size","u32").declareVariables(b,x)}

  ${qm(u,o,b,x)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let m=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...ie(d,c)]}},getShaderSource:r}},bv=(e,t)=>{Um(e.inputs,t.perm),e.compute(mt(e.inputs[0],t.perm))},yv=e=>Se({perm:e.perm})}),Hm,Km,Xm,Zm,Ym,Jm,Qm,eg,tg,rg,It,_v,wv,vv,xv,$v,Tv,Sv,Iv,Ov,Ev,cA=C(()=>{"use strict";ae(),se(),ue(),ed(),Tr(),Hm={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Km={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Xm={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Zm={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Ym=(e,t)=>{let n=[];for(let o=t-e;o<t;++o)n.push(o);return n},Jm=(e,t)=>{let n=[],o=e.length;for(let l=0;l<o;l++)t.indexOf(l)===-1&&n.push(e[l]);let u=t.map(l=>e[l]);return[n,u]},Qm=(e,t)=>{let n=e.length+t.length,o=[],u=0;for(let l=0;l<n;l++)t.indexOf(l)===-1?o.push(e[u++]):o.push(1);return o},eg=(e,t)=>{for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0},tg=(e,t)=>{let n=[];if(!eg(e,t)){for(let o=0;o<t;++o)e.indexOf(o)===-1&&n.push(o);e.forEach(o=>n.push(o))}return n},rg=(e,t,n,o,u,l,d)=>{let c=n[0].dims,a=R.size(l),r=R.size(d),i=F("_A",n[0].dataType,c),s=ee("output",u,l),p=64;a===1&&(p=256);let h=`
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

          var bestValue = f32(${Xm[o]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${p}) {
           let candidate = f32(${i.getByOffset("offset + k")});
           bestValue = ${Hm[o]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${p}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Km[o]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${s.setByOffset("outputIndex",`${o==="mean"?`${s.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${s.type.storage}(${Zm[o]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${p}`,inputDependencies:["type"]},getShaderSource:m,getRunData:()=>({outputs:[{dims:l,dataType:u}],dispatchGroup:{x:a},programUniforms:[{type:12,data:r}]})}},It=(e,t,n,o)=>{let u=e.inputs.length===1?n:vl(e.inputs,n),l=u.axes;l.length===0&&!u.noopWithEmptyAxes&&(l=e.inputs[0].dims.map((h,m)=>m));let d=R.normalizeAxes(l,e.inputs[0].dims.length),c=d,a=e.inputs[0],r=tg(c,e.inputs[0].dims.length);r.length>0&&(a=e.compute(mt(e.inputs[0],r),{inputs:[0],outputs:[-1]})[0],c=Ym(c.length,a.dims.length));let[i,s]=Jm(a.dims,c),p=i;u.keepDims&&(p=Qm(i,d)),e.compute(rg(t,u.cacheKey,[a],o,e.inputs[0].dataType,p,s),{inputs:[a]})},_v=(e,t)=>{It(e,"ReduceMeanShared",t,"mean")},wv=(e,t)=>{It(e,"ReduceL1Shared",t,"l1")},vv=(e,t)=>{It(e,"ReduceL2Shared",t,"l2")},xv=(e,t)=>{It(e,"ReduceLogSumExpShared",t,"logSumExp")},$v=(e,t)=>{It(e,"ReduceMaxShared",t,"max")},Tv=(e,t)=>{It(e,"ReduceMinShared",t,"min")},Sv=(e,t)=>{It(e,"ReduceProdShared",t,"prod")},Iv=(e,t)=>{It(e,"ReduceSumShared",t,"sum")},Ov=(e,t)=>{It(e,"ReduceSumSquareShared",t,"sumSquare")},Ev=(e,t)=>{It(e,"ReduceLogSumShared",t,"logSum")}}),Ot,ng,Fo,vl,Et,ig,og,ag,sg,ug,lg,dg,cg,pg,hg,At,Av,Pv,kv,Dv,Cv,Nv,zv,Rv,Mv,Fv,ed=C(()=>{"use strict";ae(),se(),Ue(),ue(),cA(),Ot=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},ng=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Fo=(e,t,n,o,u,l,d=!1,c=!1)=>{let a=[],r=n[0].dims,i=r.length,s=R.normalizeAxes(u,i),p=!c&&s.length===0;r.forEach((b,x)=>{p||s.indexOf(x)>=0?d&&a.push(1):a.push(b)});let h=a.length,m=R.size(a);return{name:e,shaderCache:t,getShaderSource:b=>{let x=[],w=F("_A",n[0].dataType,i),y=ee("output",l,h),T=o(w,y,s),S=T[2];for(let E=0,P=0;E<i;E++)p||s.indexOf(E)>=0?(d&&P++,S=`for(var j${E}: u32 = 0; j${E} < ${r[E]}; j${E}++) {
                  ${T[2].includes("last_index")?`let last_index = j${E};`:""}
                  ${w.indicesSet("input_indices",E,`j${E}`)}
                  ${S}
                }`):(x.push(`${w.indicesSet("input_indices",E,y.indicesGet("output_indices",P))};`),P++);return`

        ${b.registerUniform("output_size","u32").declareVariables(w,y)}

        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${w.type.indices};
          let output_indices = ${y.offsetToIndices("global_idx")};

          ${x.join(`
`)}
          ${T[0]}       // init ops for reduce max/min
          ${T[1]}
          ${S}
          ${T[3]}
          ${T.length===4?y.setByOffset("global_idx","value"):T.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:a,dataType:l}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...ie(r,a)]})}},vl=(e,t)=>{let n=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(o=>n.push(Number(o))),Se({axes:n,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Et=(e,t,n,o)=>{let u=e.inputs,l=u.length===1?n:vl(u,n);e.compute(Fo(t,{hint:l.cacheKey,inputDependencies:["rank"]},[u[0]],l.noopWithEmptyAxes&&l.axes.length===0?ng:o,l.axes,u[0].dataType,l.keepDims,l.noopWithEmptyAxes),{inputs:[0]})},ig=(e,t)=>{Ot(e.inputs),Et(e,"ReduceLogSum",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,"value = log(value);"])},og=(e,t)=>{Ot(e.inputs),Et(e,"ReduceL1",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += abs(${n.getByIndices("input_indices")});`,""])},ag=(e,t)=>{Ot(e.inputs),Et(e,"ReduceL2",t,(n,o)=>[`var t = ${o.type.value}(0); var value = ${o.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},sg=(e,t)=>{Ot(e.inputs),Et(e,"ReduceLogSumExp",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += exp(${n.getByIndices("input_indices")});`,"value = log(value);"])},ug=(e,t)=>{Ot(e.inputs),Et(e,"ReduceMax",t,(n,o,u)=>{let l=[];for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(n.indicesSet("input_indices",d,0));return[`${l.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = max(value, ${n.getByIndices("input_indices")});`,""]})},lg=(e,t)=>{Ot(e.inputs),Et(e,"ReduceMean",t,(n,o,u)=>{let l=1;for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&(l*=e.inputs[0].dims[d]);return["var sum = f32(0);","",`sum += f32(${n.getByIndices("input_indices")});`,`let value = ${o.type.value}(sum / ${l});`]})},dg=(e,t)=>{Ot(e.inputs),Et(e,"ReduceMin",t,(n,o,u)=>{let l=[];for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`input_indices[${d}] = 0;`);return[`${l.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = min(value, ${n.getByIndices("input_indices")});`,""]})},cg=(e,t)=>{Ot(e.inputs),Et(e,"ReduceProd",t,(n,o)=>[`var value = ${o.type.storage}(1);`,"",`value *= ${n.getByIndices("input_indices")};`,""])},pg=(e,t)=>{Ot(e.inputs),Et(e,"ReduceSum",t,(n,o)=>[`var value = ${o.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,""])},hg=(e,t)=>{Ot(e.inputs),Et(e,"ReduceSumSquare",t,(n,o)=>[`var t = ${o.type.value}(0); var value = ${o.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += t * t;`,""])},At=(e,t,n)=>{if(t.length===0)return n;let o=1,u=1;for(let l=0;l<t.length;l++)t.indexOf(l)===-1?o*=e[l]:u*=e[l];return u<32&&o>1024},Av=(e,t)=>{At(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?lg(e,t):_v(e,t)},Pv=(e,t)=>{At(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?og(e,t):wv(e,t)},kv=(e,t)=>{At(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ag(e,t):vv(e,t)},Dv=(e,t)=>{At(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?sg(e,t):xv(e,t)},Cv=(e,t)=>{At(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ug(e,t):$v(e,t)},Nv=(e,t)=>{At(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?dg(e,t):Tv(e,t)},zv=(e,t)=>{At(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?cg(e,t):Sv(e,t)},Rv=(e,t)=>{At(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?pg(e,t):Iv(e,t)},Mv=(e,t)=>{At(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?hg(e,t):Ov(e,t)},Fv=(e,t)=>{At(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ig(e,t):Ev(e,t)}}),Gs,Bv,Lv,xl,pA=C(()=>{"use strict";ae(),Ue(),ed(),Gs=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Bv=(e,t)=>{Gs(e.inputs);let n=(o,u,l)=>{let d=[];for(let c=0;c<o.rank;c++)(l.indexOf(c)>=0||l.length===0)&&d.push(`input_indices[${c}] = 0;`);return[`${d.join(`
`)}`,`var value = ${o.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${o.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${o.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",u.setByOffset("global_idx","best_index")]};e.compute(Fo("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},Lv=(e,t)=>{Gs(e.inputs);let n=(o,u,l)=>{let d=[];for(let c=0;c<o.rank;c++)(l.indexOf(c)>=0||l.length===0)&&d.push(`input_indices[${c}] = 0;`);return[`${d.join(`
`)}`,`var value = ${o.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${o.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${o.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",u.setByOffset("global_idx","best_index")]};e.compute(Fo("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},xl=e=>Se(e)}),fg,yo,mg,gg,bg,Di,yg,jv,td=C(()=>{"use strict";ae(),se(),Jl(),ue(),fg=(e,t)=>{let n=e[0],o=e[1],u=e[2],l=e[3],d=e[4],c=e[5];if(d&&c)throw new Error("Attention cannot have both past and attention_bias");if(n.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let a=n.dims[0],r=n.dims[1],i=n.dims[2];if(u.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(o.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(o.dims[0]!==i)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(u.dims[0]!==o.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let s=u.dims[0]/3,p=s,h=p;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let T of t.qkvHiddenSizes)if(T%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");s=t.qkvHiddenSizes[0],p=t.qkvHiddenSizes[1],h=t.qkvHiddenSizes[2]}let m=r;if(s!==p)throw new Error("qkv_hidden_sizes first element should be same as the second");if(u.dims[0]!==s+p+h)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(d){if(p!==h)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(d.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(d.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(d.dims[1]!==a)throw new Error('Input "past" second dimension must be batch_size');if(d.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(d.dims[4]!==p/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=d.dims[3])}let x=m+b,w=-1,y=0;if(l)throw new Error("Mask not supported");if(d)throw new Error("past is not supported");if(c){if(c.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(c.dims[0]!==a||c.dims[1]!==t.numHeads||c.dims[2]!==r||c.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:a,sequenceLength:r,pastSequenceLength:b,kvSequenceLength:m,totalSequenceLength:x,maxSequenceLength:w,inputHiddenSize:i,hiddenSize:s,vHiddenSize:h,headSize:Math.floor(s/t.numHeads),vHeadSize:Math.floor(h/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:y,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},yo=(e,t,n)=>t&&e?`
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
    `,mg=(e,t,n,o,u,l,d,c)=>{let a=je(d?1:l),r=64,i=l/a;i<r&&(r=32);let s=Math.ceil(l/a/r),p=[{type:12,data:t},{type:12,data:n},{type:12,data:o},{type:12,data:u},{type:12,data:i},{type:12,data:s}],h=Ze(e.dataType,a),m=Xe(1,a),b=["type"];d&&b.push("type"),c&&b.push("type");let x=w=>{let y=ee("x",e.dataType,e.dims,a),T=[y],S=d?F("seq_lens",d.dataType,d.dims):void 0;S&&T.push(S);let E=c?F("total_sequence_length_input",c.dataType,c.dims):void 0;E&&T.push(E);let P=Xe(e.dataType),k=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${r}>;
  var<workgroup> thread_sum: array<f32, ${r}>;
  ${w.registerUniforms(k).declareVariables(...T)}
  ${w.mainStart([r,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${yo(S,E,!1)}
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
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${r};${h};${a}`,inputDependencies:b},getShaderSource:x,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:u,z:t*n},programUniforms:p})}},gg=(e,t,n,o,u,l,d,c,a)=>{let r=d+l.kvSequenceLength,i=[l.batchSize,l.numHeads,l.sequenceLength,r],s=e>1&&o,p=l.kvNumHeads?l.kvNumHeads:l.numHeads,h=s?[l.batchSize,p,r,l.headSize]:void 0,m=l.nReps?l.nReps:1,b=l.scale===0?1/Math.sqrt(l.headSize):l.scale,x=je(l.headSize),w=l.headSize/x,y=12,T={x:Math.ceil(r/y),y:Math.ceil(l.sequenceLength/y),z:l.batchSize*l.numHeads},S=[{type:12,data:l.sequenceLength},{type:12,data:w},{type:12,data:r},{type:12,data:l.numHeads},{type:12,data:l.headSize},{type:1,data:b},{type:12,data:d},{type:12,data:l.kvSequenceLength},{type:12,data:m}],E=s&&o&&R.size(o.dims)>0,P=["type","type"];E&&P.push("type"),u&&P.push("type"),c&&P.push("type"),a&&P.push("type");let k=[{dims:i,dataType:t.dataType,gpuDataType:0}];s&&k.push({dims:h,dataType:t.dataType,gpuDataType:0});let I=M=>{let j=F("q",t.dataType,t.dims,x),Z=F("key",n.dataType,n.dims,x),V=[j,Z];if(E){let W=F("past_key",o.dataType,o.dims,x);V.push(W)}u&&V.push(F("attention_bias",u.dataType,u.dims));let D=c?F("seq_lens",c.dataType,c.dims):void 0;D&&V.push(D);let oe=a?F("total_sequence_length_input",a.dataType,a.dims):void 0;oe&&V.push(oe);let $=ee("output",t.dataType,i),N=[$];s&&N.push(ee("present_key",t.dataType,h,x));let U=Xe(1,x),X=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${y}u;

  var<workgroup> tileQ: array<${j.type.storage}, ${y*y}>;
  var<workgroup> tileK: array<${j.type.storage}, ${y*y}>;
  ${M.registerUniforms(X).declareVariables(...V,...N)}
  ${M.mainStart([y,y,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${m===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${m===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${yo(D,oe,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${E&&s?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${s?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${U}(0);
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
          value += ${U}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(x){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${x}`)}})()};
        output[outputIdx] = ${$.type.value} (sum * uniforms.alpha) + ${u?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${x};${u!==void 0};${o!==void 0};${e}`,inputDependencies:P},getRunData:()=>({outputs:k,dispatchGroup:T,programUniforms:S}),getShaderSource:I}},bg=(e,t,n,o,u,l,d=void 0,c=void 0)=>{let a=l+u.kvSequenceLength,r=u.nReps?u.nReps:1,i=u.vHiddenSize*r,s=e>1&&o,p=u.kvNumHeads?u.kvNumHeads:u.numHeads,h=s?[u.batchSize,p,a,u.headSize]:void 0,m=[u.batchSize,u.sequenceLength,i],b=12,x={x:Math.ceil(u.vHeadSize/b),y:Math.ceil(u.sequenceLength/b),z:u.batchSize*u.numHeads},w=[{type:12,data:u.sequenceLength},{type:12,data:a},{type:12,data:u.vHeadSize},{type:12,data:u.numHeads},{type:12,data:u.headSize},{type:12,data:i},{type:12,data:l},{type:12,data:u.kvSequenceLength},{type:12,data:r}],y=s&&o&&R.size(o.dims)>0,T=["type","type"];y&&T.push("type"),d&&T.push("type"),c&&T.push("type");let S=[{dims:m,dataType:t.dataType,gpuDataType:0}];s&&S.push({dims:h,dataType:t.dataType,gpuDataType:0});let E=P=>{let k=F("probs",t.dataType,t.dims),I=F("v",n.dataType,n.dims),M=[k,I];y&&M.push(F("past_value",o.dataType,o.dims));let j=d?F("seq_lens",d.dataType,d.dims):void 0;d&&M.push(j);let Z=c?F("total_sequence_length_input",c.dataType,c.dims):void 0;c&&M.push(Z);let V=[ee("output",t.dataType,m)];s&&V.push(ee("present_value",t.dataType,h));let D=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${k.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${k.type.value}, ${b*b}>;
  ${P.registerUniforms(D).declareVariables(...M,...V)}
  ${P.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${r===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${r===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${yo(j,Z,!0)}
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
  }`};return{name:"AttentionScore",shaderCache:{hint:`${o!==void 0};${e}`,inputDependencies:T},getRunData:()=>({outputs:S,dispatchGroup:x,programUniforms:w}),getShaderSource:E}},Di=(e,t,n,o,u,l,d,c,a,r,i=void 0,s=void 0)=>{let p=Math.min(e.outputCount,1+(d?1:0)+(c?1:0)),h=p>1?d:void 0,m=p>1?c:void 0,b=p>1?r.pastSequenceLength:0,x=b+r.kvSequenceLength,w=a&&R.size(a.dims)>0?a:void 0,y=[t,n];h&&R.size(h.dims)>0&&y.push(h),w&&y.push(w),i&&y.push(i),s&&y.push(s);let T=e.compute(gg(p,t,n,h,w,r,b,i,s),{inputs:y,outputs:p>1?[-1,1]:[-1]})[0];e.compute(mg(T,r.batchSize,r.numHeads,b,r.sequenceLength,x,i,s),{inputs:i&&s?[T,i,s]:[T],outputs:[]});let S=[T,o];m&&R.size(m.dims)>0&&S.push(m),i&&S.push(i),s&&S.push(s),e.compute(bg(p,T,o,m,r,b,i,s),{inputs:S,outputs:p>1?[0,2]:[0]})},yg=(e,t)=>{let n=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],o=t.sequenceLength,u=t.inputHiddenSize,l=t.headSize,d=12,c={x:Math.ceil(t.headSize/d),y:Math.ceil(t.sequenceLength/d),z:t.batchSize*t.numHeads},a=[e.inputs[0],e.inputs[1],e.inputs[2]],r=[{type:12,data:o},{type:12,data:u},{type:12,data:l},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],i=s=>{let p=ee("output_q",a[0].dataType,n),h=ee("output_k",a[0].dataType,n),m=ee("output_v",a[0].dataType,n),b=F("input",a[0].dataType,a[0].dims),x=F("weight",a[1].dataType,a[1].dims),w=F("bias",a[2].dataType,a[2].dims),y=b.type.storage,T=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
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
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:c,programUniforms:r}),getShaderSource:i},{inputs:a,outputs:[-1,-1,-1]})},jv=(e,t)=>{let n=fg(e.inputs,t),[o,u,l]=yg(e,n);return Di(e,o,u,l,e.inputs[4],void 0,void 0,void 0,e.inputs[5],n)}}),_g,wg,vg,Uv,hA=C(()=>{"use strict";rt(),ae(),se(),Ue(),ue(),_g=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let n=(o,u,l)=>{let d=u.length;if(d!==o.length)throw new Error(`${l}: num dimensions != ${d}`);u.forEach((c,a)=>{if(c!==o[a])throw new Error(`${l}: dim[${a}] do not match`)})};if(e[0].dims.length>1){let o=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);n(e[1].dims,o,"Invalid input scale"),n(e[2].dims,o,"Invalid input B"),n(e[3].dims,o,"Invalid input mean"),n(e[4].dims,o,"Invalid input var")}else n(e[1].dims,[1],"Invalid input scale"),n(e[2].dims,[1],"Invalid input B"),n(e[3].dims,[1],"Invalid input mean"),n(e[4].dims,[1],"Invalid input var")},wg=(e,t)=>{let{epsilon:n,spatial:o,format:u}=t,l=e[0].dims,d=o?je(l[l.length-1]):1,c=u==="NHWC"&&l.length>1?d:1,a=R.size(l)/d,r=o,i=r?l.length:l,s=F("x",e[0].dataType,e[0].dims,d),p=F("scale",e[1].dataType,e[1].dims,c),h=F("bias",e[2].dataType,e[2].dims,c),m=F("inputMean",e[3].dataType,e[3].dims,c),b=F("inputVar",e[4].dataType,e[4].dims,c),x=ee("y",e[0].dataType,i,d),w=()=>{let T="";if(o)T=`let cOffset = ${l.length===1?"0u":u==="NHWC"?`outputIndices[${l.length-1}] / ${d}`:"outputIndices[1]"};`;else if(u==="NCHW")T=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{T=`var cIndices = ${p.type.indices}(0);
                       cIndices[0] = outputIndices[${l.length-1}];`;for(let S=1;S<p.rank;S++)T+=`cIndices[${S}] = outputIndices[${S}];`;T+=`let cOffset = ${p.indicesToOffset("cIndices")};`}return T},y=T=>`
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
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${o}_${d}`,inputDependencies:r?["rank","type","type","type","type"]:void 0},getShaderSource:y,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:r?[{type:12,data:a},...ie(l)]:[{type:12,data:a}]})}},vg=e=>Se(e),Uv=(e,t)=>{let{inputs:n,outputCount:o}=e,u=vg({...t,outputCount:o});if(le.webgpu.validateInputContent&&_g(n,u),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(wg(n,u))}}),xg,$g,Vv,fA=C(()=>{"use strict";se(),ue(),xg=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},$g=e=>{let t=e[0].dims,n=e[0].dims[2],o=R.size(t)/4,u=e[0].dataType,l=F("input",u,t,4),d=F("bias",u,[n],4),c=F("residual",u,t,4),a=ee("output",u,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)}}),getShaderSource:r=>`
  const channels = ${n}u / 4;
  ${r.declareVariables(l,d,c,a)}

  ${r.mainStart()}
    ${r.guardAgainstOutOfBoundsWorkgroupSizes(o)}
    let value = ${l.getByOffset("global_idx")}
      + ${d.getByOffset("global_idx % channels")} + ${c.getByOffset("global_idx")};
    ${a.setByOffset("global_idx","value")}
  }`}},Vv=e=>{xg(e.inputs),e.compute($g(e.inputs))}}),Tg,$e,qv,Gv,Wv,Hv,Kv,Xv,Zv,Yv,Jv,Sg,Qv,e2,t2,r2,xi,n2,Ao,i2,o2,a2,s2,u2,l2,d2,c2,p2,h2,f2,m2,g2,b2,y2,_2,w2,Ws,v2,$l,Tl,x2,$2,T2,Ig,Og,S2,rd=C(()=>{"use strict";ae(),se(),Ue(),ue(),Tg=(e,t,n,o,u,l,d)=>{let c=Math.ceil(t/4),a="";typeof u=="string"?a=`${u}(a)`:a=u("a");let r=F("inputData",n,[c],4),i=ee("outputData",o,[c],4),s=[{name:"vec_size",type:"u32"}];return d&&s.push(...d),`
      ${e.registerUniforms(s).declareVariables(r,i)}

  ${l??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${r.getByOffset("global_idx")};
    ${i.setByOffset("global_idx",a)}
  }`},$e=(e,t,n,o,u,l=e.dataType,d,c)=>{let a=[{type:12,data:Math.ceil(R.size(e.dims)/4)}];return d&&a.push(...d),{name:t,shaderCache:{hint:u,inputDependencies:["type"]},getShaderSource:r=>Tg(r,R.size(e.dims),e.dataType,l,n,o,c),getRunData:r=>({outputs:[{dims:e.dims,dataType:l}],dispatchGroup:{x:Math.ceil(R.size(r[0].dims)/64/4)},programUniforms:a})}},qv=e=>{e.compute($e(e.inputs[0],"Abs","abs"))},Gv=e=>{e.compute($e(e.inputs[0],"Acos","acos"))},Wv=e=>{e.compute($e(e.inputs[0],"Acosh","acosh"))},Hv=e=>{e.compute($e(e.inputs[0],"Asin","asin"))},Kv=e=>{e.compute($e(e.inputs[0],"Asinh","asinh"))},Xv=e=>{e.compute($e(e.inputs[0],"Atan","atan"))},Zv=e=>{e.compute($e(e.inputs[0],"Atanh","atanh"))},Yv=e=>Se(e),Jv=(e,t)=>{let n;switch(t.to){case 10:n="vec4<f16>";break;case 1:n="vec4<f32>";break;case 12:n="vec4<u32>";break;case 6:n="vec4<i32>";break;case 9:n="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute($e(e.inputs[0],"Cast",n,void 0,t.cacheKey,t.to))},Sg=e=>{let t,n,o=e.length>=2&&e[1].data!==0,u=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=o?e[1].getFloat32Array()[0]:-34028234663852886e22,n=u?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=o?e[1].getUint16Array()[0]:64511,n=u?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Se({min:t,max:n})},Qv=(e,t)=>{let n=t||Sg(e.inputs),o=Xe(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Clip",u=>`clamp(${u}, vec4<${o}>(uniforms.min), vec4<${o}>(uniforms.max))`,void 0,n.cacheKey,void 0,[{type:e.inputs[0].dataType,data:n.min},{type:e.inputs[0].dataType,data:n.max}],[{name:"min",type:o},{name:"max",type:o}]),{inputs:[0]})},e2=e=>{e.compute($e(e.inputs[0],"Ceil","ceil"))},t2=e=>{e.compute($e(e.inputs[0],"Cos","cos"))},r2=e=>{e.compute($e(e.inputs[0],"Cosh","cosh"))},xi=e=>Se(e),n2=(e,t)=>{let n=Xe(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Elu",o=>`elu_vf32(${o})`,`
  const elu_alpha_ = ${n}(${t.alpha});

  fn elu_f32(a: ${n}) -> ${n} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${n}>) -> vec4<${n}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Ao=(e="f32")=>`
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
}`,i2=e=>{let t=Xe(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Erf",n=>`erf_vf32(${n})`,Ao(t)))},o2=e=>{e.compute($e(e.inputs[0],"Exp","exp"))},a2=e=>{e.compute($e(e.inputs[0],"Floor","floor"))},s2=e=>{let t=Xe(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Gelu",n=>`0.5 * ${n} * (1.0 + erf_vf32(${n} * 0.7071067811865475))`,Ao(t)))},u2=(e,t)=>{let n=Xe(e.inputs[0].dataType);e.compute($e(e.inputs[0],"LeakyRelu",o=>`select(leaky_relu_alpha_ * ${o}, ${o}, ${o} >= vec4<${n}>(0.0))`,`const leaky_relu_alpha_ = ${n}(${t.alpha});`,t.cacheKey))},l2=e=>{e.compute($e(e.inputs[0],"Not",t=>`!${t}`))},d2=e=>{e.compute($e(e.inputs[0],"Neg",t=>`-${t}`))},c2=e=>{e.compute($e(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},p2=e=>{let t=Xe(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Relu",n=>`select(vec4<${t}>(0.0), ${n}, ${n} > vec4<${t}>(0.0))`))},h2=e=>{e.compute($e(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},f2=e=>Se(e),m2=(e,t)=>{let n=Xe(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSigmoid",o=>`max(vec4<${n}>(0.0), min(vec4<${n}>(1.0), ${t.alpha} * ${o} + vec4<${n}>(${t.beta})))`,void 0,t.cacheKey))},g2=e=>{let t=Xe(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSwish",n=>`${n} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${n} + vec4<${t}>(0.5)))`))},b2=e=>{e.compute($e(e.inputs[0],"Sin","sin"))},y2=e=>{e.compute($e(e.inputs[0],"Sinh","sinh"))},_2=e=>{e.compute($e(e.inputs[0],"Sqrt","sqrt"))},w2=e=>{e.compute($e(e.inputs[0],"Tan","tan"))},Ws=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,v2=e=>{e.compute($e(e.inputs[0],"Tanh",Ws))},$l=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Ws("v")};
}
`,Tl=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,x2=e=>{let t=Xe(e.inputs[0].dataType);e.compute($e(e.inputs[0],"FastGelu",Tl,$l(t),void 0,e.inputs[0].dataType))},$2=(e,t)=>{let n=Xe(e.inputs[0].dataType);return e.compute($e(e.inputs[0],"ThresholdedRelu",o=>`select(vec4<${n}>(0.0), ${o}, ${o} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${n}>(${t.alpha});`,t.cacheKey)),0},T2=e=>{e.compute($e(e.inputs[0],"Log","log"))},Ig=(e,t)=>`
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
`,Og=e=>`quick_gelu_impl(${e})`,S2=(e,t)=>{let n=Xe(e.inputs[0].dataType);e.compute($e(e.inputs[0],"QuickGelu",Og,Ig(n,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Eg,Ag,I2,mA=C(()=>{"use strict";se(),ue(),rd(),Eg=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Ag=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let n=F("input",e[0].dataType,e[0].dims,4),o=F("bias",e[0].dataType,[e[0].dims[2]],4),u=ee("output",e[0].dataType,t,4),l=R.size(t)/4,d=Ze(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)}}),getShaderSource:c=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${c.declareVariables(n,o,u)}

  ${Ao(d)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes(l)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${u.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},I2=e=>{Eg(e.inputs),e.compute(Ag(e.inputs))}}),Pg,kg,Pt,O2,E2,A2,P2,k2,D2,C2,N2,z2,R2,gA=C(()=>{"use strict";ae(),se(),ue(),Pg=(e,t,n,o,u,l,d,c,a,r,i,s)=>{let p,h;typeof c=="string"?p=h=(y,T)=>`${c}((${y}),(${T}))`:typeof c=="function"?p=h=c:(p=c.scalar,h=c.vector);let m=ee("outputData",i,o.length,4),b=F("aData",a,t.length,4),x=F("bData",r,n.length,4),w;if(u)if(l){let y=R.size(t)===1,T=R.size(n)===1,S=t.length>0&&t[t.length-1]%4===0,E=n.length>0&&n[n.length-1]%4===0;y||T?w=m.setByOffset("global_idx",h(y?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),T?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):w=`
            let outputIndices = ${m.offsetToIndices("global_idx * 4u")};
            let offsetA = ${b.broadcastedIndicesToOffset("outputIndices",m)};
            let offsetB = ${x.broadcastedIndicesToOffset("outputIndices",m)};
            ${m.setByOffset("global_idx",h(d||S?b.getByOffset("offsetA / 4u"):`${b.type.value}(${b.getByOffset("offsetA / 4u")}[offsetA % 4u])`,d||E?x.getByOffset("offsetB / 4u"):`${x.type.value}(${x.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else w=m.setByOffset("global_idx",h(b.getByOffset("global_idx"),x.getByOffset("global_idx")));else{if(!l)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let y=(T,S,E="")=>{let P=`aData[indexA${S}][componentA${S}]`,k=`bData[indexB${S}][componentB${S}]`;return`
            let outputIndices${S} = ${m.offsetToIndices(`global_idx * 4u + ${S}u`)};
            let offsetA${S} = ${b.broadcastedIndicesToOffset(`outputIndices${S}`,m)};
            let offsetB${S} = ${x.broadcastedIndicesToOffset(`outputIndices${S}`,m)};
            let indexA${S} = offsetA${S} / 4u;
            let indexB${S} = offsetB${S} / 4u;
            let componentA${S} = offsetA${S} % 4u;
            let componentB${S} = offsetB${S} % 4u;
            ${T}[${S}] = ${E}(${p(P,k)});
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
      }`},kg=(e,t,n,o,u,l,d=n.dataType)=>{let c=n.dims.map(Number),a=o.dims.map(Number),r=!R.areEqual(c,a),i=c,s=R.size(c),p=!1,h=!1,m=[r];if(r){let b=zn.calcShape(c,a,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");i=b.slice(),s=R.size(i);let x=R.size(c)===1,w=R.size(a)===1,y=c.length>0&&c[c.length-1]%4===0,T=a.length>0&&a[a.length-1]%4===0;m.push(x),m.push(w),m.push(y),m.push(T);let S=1;for(let E=1;E<i.length;E++){let P=c[c.length-E],k=a[a.length-E];if(P===k)S*=P;else break}S%4===0?(h=!0,p=!0):(x||w||y||T)&&(p=!0)}else p=!0;return m.push(p),{name:e,shaderCache:{hint:t+m.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>Pg(b,c,a,i,p,r,h,u,n.dataType,o.dataType,d,l),getRunData:()=>({outputs:[{dims:i,dataType:d}],dispatchGroup:{x:Math.ceil(s/64/4)},programUniforms:[{type:12,data:Math.ceil(R.size(i)/4)},...ie(c,a,i)]})}},Pt=(e,t,n,o,u,l)=>{e.compute(kg(t,u??"",e.inputs[0],e.inputs[1],n,o,l))},O2=e=>{Pt(e,"Add",(t,n)=>`${t}+${n}`)},E2=e=>{Pt(e,"Div",(t,n)=>`${t}/${n}`)},A2=e=>{Pt(e,"Equal",{scalar:(t,n)=>`u32(${t}==${n})`,vector:(t,n)=>`vec4<u32>(${t}==${n})`},void 0,void 0,9)},P2=e=>{Pt(e,"Mul",(t,n)=>`${t}*${n}`)},k2=e=>{let t=F("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Pt(e,"Pow",{scalar:(n,o)=>`pow_custom(${n},${o})`,vector:(n,o)=>`pow_vector_custom(${n},${o})`},`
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
      `)},D2=e=>{Pt(e,"Sub",(t,n)=>`${t}-${n}`)},C2=e=>{Pt(e,"Greater",{scalar:(t,n)=>`u32(${t}>${n})`,vector:(t,n)=>`vec4<u32>(${t}>${n})`},void 0,void 0,9)},N2=e=>{Pt(e,"Less",{scalar:(t,n)=>`u32(${t}<${n})`,vector:(t,n)=>`vec4<u32>(${t}<${n})`},void 0,void 0,9)},z2=e=>{Pt(e,"GreaterOrEqual",{scalar:(t,n)=>`u32(${t}>=${n})`,vector:(t,n)=>`vec4<u32>(${t}>=${n})`},void 0,void 0,9)},R2=e=>{Pt(e,"LessOrEqual",{scalar:(t,n)=>`u32(${t}<=${n})`,vector:(t,n)=>`vec4<u32>(${t}<=${n})`},void 0,void 0,9)}}),Dg,Cg,Ng,zg,M2,F2,bA=C(()=>{"use strict";ae(),se(),Ue(),ue(),Dg=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let n=0,o=e[n],u=o.dataType,l=o.dims.length;e.forEach((d,c)=>{if(c!==n){if(d.dataType!==u)throw new Error("input tensors should be one type");if(d.dims.length!==l)throw new Error("input tensors should have the same shape");d.dims.forEach((a,r)=>{if(r!==t&&a!==o.dims[r])throw new Error("non concat dimensions must match")})}})},Cg=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Ng=(e,t)=>{let n=e.length,o=[];for(let u=0;u<n;++u){let l=t.setByOffset("global_idx",e[u].getByIndices("indices"));n===1?o.push(l):u===0?o.push(`if (inputIndex == ${u}u) { ${l} }`):u===n-1?o.push(`else { ${l} }`):o.push(`else if (inputIndex == ${u}) { ${l} }`)}return o.join(`
`)},zg=(e,t,n,o)=>{let u=R.size(n),l=new Array(e.length),d=new Array(e.length),c=0,a=[],r=[],i=[{type:12,data:u}];for(let b=0;b<e.length;++b)c+=e[b].dims[t],l[b]=c,r.push(e[b].dims.length),d[b]=F(`input${b}`,o,r[b]),a.push("rank"),i.push({type:12,data:l[b]});for(let b=0;b<e.length;++b)i.push(...ie(e[b].dims));i.push(...ie(n));let s=ee("output",o,n.length),p=s.indicesGet("indices",t),h=Array.from(Array(l.length).keys()).map(b=>`uniforms.sizeInConcatAxis${b}`).join(","),m=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)b.registerUniform(`sizeInConcatAxis${x}`,"u32");return b.declareVariables(...d,s)})()}

  ${Cg(l.length,h)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${s.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${p});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${l.length}u>(${h});
      ${p} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Ng(d,s)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:n,dataType:o}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:i}),getShaderSource:m}},M2=(e,t)=>{let n=e.inputs,o=n[0].dims,u=R.normalizeAxis(t.axis,o.length);Dg(n,u);let l=o.slice();l[u]=n.reduce((c,a)=>c+(a.dims.length>u?a.dims[u]:0),0);let d=n.filter(c=>R.size(c.dims)>0);e.compute(zg(d,u,l,n[0].dataType),{inputs:d})},F2=e=>Se({axis:e.axis})}),ln,dn,cn,nd,mn=C(()=>{"use strict";ae(),se(),ln=(e,t,n="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${n}(uniforms.clip_min)), ${t}(${n}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${n}(uniforms.alpha) * value + ${n}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${n}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},dn=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},cn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},nd=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[n,o]=e?.activation_params||[.2,.5];return{activation:t,alpha:n,beta:o}}else if(t==="Clip"){let[n,o]=e?.activation_params||[lv,dv];return{activation:t,clipMax:o,clipMin:n}}else if(t==="LeakyRelu"){let[n]=e?.activation_params||[.01];return{activation:t,alpha:n}}return{activation:t}}}),Qe,B2,id=C(()=>{"use strict";Qe=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},B2=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),L2,yA=C(()=>{"use strict";L2=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Ei,od,ad=C(()=>{"use strict";ae(),se(),ue(),mn(),Ei=(e,t,n,o,u)=>{let l=o-n;return`
      ${Array.from({length:n}).map((d,c)=>`
      if (${re(t.shape,c,t.rank)} != 1) {
        ${t.indicesSet(e,c,re(u,c+l,o))}
      } else {
        ${t.indicesSet(e,c,0)}
      }`).join("")}
`},od=(e,t,n,o,u=!1,l)=>{let d=e[0].dims,c=e[1].dims,a=d[d.length-2],r=c[c.length-1],i=d[d.length-1],s=je(r),p=je(i),h=je(a),m=R.size(n)/s/h,b=e.length>2,x=o?o.slice(0,-2):n.slice(0,-2),w=[R.size(x),a,r],y=[{type:12,data:m},{type:12,data:a},{type:12,data:r},{type:12,data:i}];dn(t,y),y.push(...ie(x,d,c)),b&&y.push(...ie(e[2].dims)),y.push(...ie(w));let T=S=>{let E=Ql("batch_dims",e[0].dataType,x.length),P=F("a",e[0].dataType,d.length,p),k=F("b",e[1].dataType,c.length,s),I=ee("output",e[0].dataType,w.length,s),M=Ze(I.type.tensor),j=ln(t,I.type.value,M),Z=[P,k],V="";if(b){let $=u?s:1;Z.push(F("bias",e[2].dataType,e[2].dims.length,$)),V=`${u?`value += bias[col / ${$}];`:`value += ${I.type.value}(bias[row + i]);`}`}let D=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];cn(t,D);let oe=()=>{let $=`var a_data: ${P.type.value};`;for(let N=0;N<p;N++)$+=`
              let b_data${N} = b[(b_offset + (k + ${N}) * uniforms.N + col) / ${s}];`;for(let N=0;N<h;N++){$+=`a_data = a[(a_offset + (row + ${N}) * uniforms.K + k) / ${p}];`;for(let U=0;U<p;U++)$+=`
            values[${N}] = fma(${k.type.value}(a_data${p===1?"":`[${U}]`}), b_data${U}, values[${N}]);
`}return $};return`
  ${S.registerUniforms(D).registerInternalVariables(E).declareVariables(...Z,I)}
  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${s})) * ${s};
    var index1 = global_idx / (uniforms.N / ${s});
    let stride1 = uniforms.M / ${h};
    let row = (index1 % stride1) * ${h};
    let batch = index1 / stride1;

    ${n.length===2?"":`let batch_indices = ${E.offsetToIndices("batch")};`}

    var a_indices: ${P.type.indices};
    ${Ei("a_indices",P,P.rank-2,E.rank,"batch_indices")}
    ${P.indicesSet("a_indices",P.rank-2,0)}
    ${P.indicesSet("a_indices",P.rank-1,0)}
    let a_offset = ${P.indicesToOffset("a_indices")};

    var b_indices: ${k.type.indices};
    ${Ei("b_indices",k,k.rank-2,E.rank,"batch_indices")}
    ${k.indicesSet("b_indices",k.rank-2,0)}
    ${k.indicesSet("b_indices",k.rank-1,0)}
    let b_offset = ${k.indicesToOffset("b_indices")};
    var values: array<${I.type.value}, ${h}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${p}) {
      ${oe()}
    }
    for (var i = 0u; i < ${h}u; i++) {
      var value = values[i];
      ${V}
      ${j}
      let cur_indices = ${I.type.indices}(batch, row + i, col);
      let offset = ${I.indicesToOffset("cur_indices")};
      ${I.setByOffset(`offset / ${s}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${s};${p};${h};${u}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:l?l(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:y}),getShaderSource:T}}}),Rg,Mg,Sl,Hs,Fg,Il,Bg,Bo,sd=C(()=>{"use strict";ae(),se(),ue(),mn(),ad(),id(),Rg=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Mg=(e,t)=>e?`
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
        }`,Sl=(e,t,n="f32",o,u=!1,l=32,d=!1,c=32)=>{let a=t[1]*e[1],r=t[0]*e[0],i=u?a:l,s=u?l:a,p=i/t[0],h=l/t[1];if(!((u&&p===4&&e[1]===4||!u&&(p===3||p===4))&&i%t[0]===0&&l%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${u} is true, innerElementSize ${p} and workPerThread[1] ${e[1]} must be 4.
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
          ${Rg(u,o)}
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

          ${Mg(u,p)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Hs=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Fg=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Il=(e,t,n="f32",o,u=!1,l=32,d=!1,c=32,a=!1)=>{let r=e[1]*t[1],i=e[0]*t[0],s=u?r:l,p=u?l:r;if(!(p%t[1]===0&&s%t[0]===0&&l%t[1]===0))throw new Error(`tileAHight ${p} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${s} must be divisible by workgroupSize[0]${t[0]}, tileInner ${l} must be divisible by workgroupSize[1]${t[1]}`);let h=p/t[1],m=s/t[0],b=l/t[1],x=a?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${r};
    let globalColStart = i32(workgroupId.x) * ${i};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${p}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${s}; inputCol = inputCol + ${t[0]}) {
          ${Hs(u,o)}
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
      ${Hs(u,o)}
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
      ${Fg(u)}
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
`},Bg=(e,t,n,o,u=!1)=>{let[l,d,c,a]=o,r=Ze(o[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${l.type.indices}) -> ${Qe(e,r)} {
      var value = ${Qe(e,r)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${d.type.indices};
        ${Ei("aIndices",d,d.rank-2,l.rank,"batchIndices")}
        ${d.indicesSet("aIndices",d.rank-2,"u32(row)")}
        ${d.indicesSet("aIndices",d.rank-1,"u32(colIn)")}
        value = ${d.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${l.type.indices}) -> ${Qe(e,r)} {
      var value = ${Qe(e,r)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${c.type.indices};
        ${Ei("bIndices",c,c.rank-2,l.rank,"batchIndices")}
        ${c.indicesSet("bIndices",c.rank-2,"u32(row)")}
        ${c.indicesSet("bIndices",c.rank-1,"u32(colIn)")}
        value = ${c.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Qe(e,r)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${u?"bias[colIn]":`${Qe(e,r)}(bias[row])`};`:""}
        ${n}
        ${a.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Bo=(e,t,n,o,u=!1,l)=>{let d=e[0].dims,c=e[1].dims,a=d.slice(0,-2),r=c.slice(0,-2),i=o?o.slice(0,-2):n.slice(0,-2),s=R.size(i),p=d[d.length-2],h=d[d.length-1],m=c[c.length-1],b=h%4===0&&m%4===0,x=p<=8?[4,1,1]:[4,4,1],w=[8,8,1],y=[Math.ceil(m/w[0]/x[0]),Math.ceil(p/w[1]/x[1]),Math.ceil(s/w[2]/x[2])],T=b?4:1,S=[...a,p,h/T],E=S.length,P=[...r,h,m/T],k=P.length,I=[s,p,m/T],M=[{type:6,data:p},{type:6,data:m},{type:6,data:h}];dn(t,M),M.push(...ie(i,S,P));let j=["rank","rank"],Z=e.length>2;Z&&(M.push(...ie(e[2].dims)),j.push("rank")),M.push(...ie(I));let V=D=>{let oe=i.length,$=Ql("batchDims",e[0].dataType,oe,1),N=Ze(e[0].dataType),U=F("a",e[0].dataType,E,T),X=F("b",e[1].dataType,k,T),W=ee("result",e[0].dataType,I.length,T),te=[U,X];if(Z){let be=u?T:1;te.push(F("bias",e[2].dataType,e[2].dims.length,be))}let L=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];cn(t,L);let Q=Ze(W.type.tensor),K=ln(t,W.type.value,Q),G=Bg(T,Z,K,[$,U,X,W],u);return`
  ${D.registerUniforms(L).registerInternalVariables($).declareVariables(...te,W)}
  ${G}
  ${b?Sl(x,w,N,$):Il(x,w,N,$)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${b};${u}`,inputDependencies:j},getRunData:()=>({outputs:[{dims:l?l(n):n,dataType:e[0].dataType}],dispatchGroup:{x:y[0],y:y[1],z:y[2]},programUniforms:M}),getShaderSource:V}}}),Lg,j2,_A=C(()=>{"use strict";ae(),tr(),ue(),mn(),id(),yA(),sd(),Lg=(e,t,n,o,u=!1,l,d=4,c=4,a=4,r="f32")=>{let i=M=>{switch(M){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${r}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${M} is not supported.`)}},s=M=>{switch(M){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${M} is not supported.`)}},p=e?`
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
    var resData = ${Qe(d,r)}(0.0);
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
    return ${Qe(d,r)}(0.0);`:o&&n?`
    let col = colIn * ${d};
    ${y}`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${y}
    }
    return ${Qe(d,r)}(0.0);`,S=e?o&&n?s(c):`
    let col = colIn * ${c};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${s(c)}
    }
    return ${Qe(c,r)}(0.0);`:`
    let col = colIn * ${c};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${s(c)}
    }
    return ${Qe(c,r)}(0.0);`,E=Qe(a,r),P=Qe(e?d:c,r),k=Qe(e?c:d,r),I=ln(l,E,r);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${P} {
      ${e?T:S}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${k} {
      ${e?S:T}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${E}) {
      let col = colIn * ${a};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${h}
      ${B2(u)}
      ${I}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},j2=(e,t,n,o,u,l,d,c,a)=>{let r=t.format==="NHWC",i=r?e[0].dims[3]:e[0].dims[1],s=n[0],p=r?n[2]:n[3],h=r?n[1]:n[2],m=r?n[3]:n[1],b=r&&(i%4===0||i%3===0)&&m%4===0,x=r?m:p*h,w=r?p*h:m,y=[8,8,1],T=o<=8?[4,1,1]:[4,4,1],S=[Math.ceil(x/y[0]/T[0]),Math.ceil(w/y[1]/T[1]),Math.ceil(s/y[2]/T[2])];ve("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${S}`);let E=b?r&&i%4!==0?3:4:1,P=y[1]*T[1],k=y[0]*T[0],I=Math.max(y[0]*E,y[1]),M=o%P===0,j=u%k===0,Z=l%I===0,V=b?[E,4,4]:[1,1,1],D=[{type:6,data:o},{type:6,data:u},{type:6,data:l},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];dn(t,D),D.push(...ie(e[0].dims,e[1].dims));let oe=["rank","rank"];d&&(D.push(...ie(e[2].dims)),oe.push("rank")),D.push(...ie(n));let $=N=>{let U=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];cn(t,U);let X=b?4:1,W=Ze(e[0].dataType),te=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${W}>`:W}) {
        result[flatIndex] = ${b?`vec4<${W}>`:W}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${W}>`:W}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,L=F("x",e[0].dataType,e[0].dims.length,E===3?1:E),Q=F("w",e[1].dataType,e[1].dims.length,X),K=[L,Q],G=ee("result",e[0].dataType,n.length,X);if(d){let be=F("bias",e[2].dataType,e[2].dims.length,X);K.push(be),te+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${W}>`:W} {
          return bias[coords.${r?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${L2("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${N.registerUniforms(U).declareVariables(...K,G)}
        ${te}
        ${Lg(r,M,j,Z,d,t,V[0],V[1],V[2],W)}
        ${b?Sl(T,y,W,void 0,!r,I):Il(T,y,W,void 0,!r,I,!1,void 0,c)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${E};${b};${M};${j};${Z};${P};${k};${I}`,inputDependencies:oe},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:S[0],y:S[1],z:S[2]},programUniforms:D}),getShaderSource:$}}}),jg,Ks,li,Ug,Xs,Vg,U2,V2,wA=C(()=>{"use strict";ae(),tr(),se(),ue(),mn(),id(),jg=e=>{let t=1;for(let n=0;n<e.length;n++)t*=e[n];return t},Ks=e=>typeof e=="number"?[e,e,e]:e,li=(e,t)=>t<=1?e:e+(e-1)*(t-1),Ug=(e,t,n,o=1)=>{let u=li(t,o);return Math.floor((e[0]*(n-1)-n+u)/2)},Xs=(e,t,n,o,u)=>{u==null&&(u=Ug(e,t[0],o[0]));let l=[0,0,0,n];for(let d=0;d<3;d++)e[d]+2*u>=t[d]&&(l[d]=Math.trunc((e[d]-t[d]+2*u)/o[d]+1));return l},Vg=(e,t,n,o,u,l,d,c,a,r)=>{let i,s,p,h;if(e==="VALID"&&(e=0),typeof e=="number"){i={top:e,bottom:e,left:e,right:e,front:e,back:e};let m=Xs([t,n,o,1],[c,a,r],1,[u,l,d],e);s=m[0],p=m[1],h=m[2]}else if(Array.isArray(e)){if(!e.every((b,x,w)=>b===w[0]))throw Error(`Unsupported padding parameter: ${e}`);i={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let m=Xs([t,n,o,1],[c,a,r],1,[u,l,d],e[0]);s=m[0],p=m[1],h=m[2]}else if(e==="SAME_UPPER"){s=Math.ceil(t/u),p=Math.ceil(n/l),h=Math.ceil(o/d);let m=(s-1)*u+c-t,b=(p-1)*l+a-n,x=(h-1)*d+r-o,w=Math.floor(m/2),y=m-w,T=Math.floor(b/2),S=b-T,E=Math.floor(x/2),P=x-E;i={top:T,bottom:S,left:E,right:P,front:w,back:y}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:i,outDepth:s,outHeight:p,outWidth:h}},U2=(e,t,n,o,u,l=!1,d="channelsLast")=>{let c,a,r,i,s;if(d==="channelsLast")[c,a,r,i,s]=e;else if(d==="channelsFirst")[c,s,a,r,i]=e;else throw new Error(`Unknown dataFormat ${d}`);let[p,,h,m,b]=t,[x,w,y]=Ks(n),[T,S,E]=Ks(o),P=li(h,T),k=li(m,S),I=li(b,E),{padInfo:M,outDepth:j,outHeight:Z,outWidth:V}=Vg(u,a,r,i,x,w,y,P,k,I),D=l?p*s:p,oe=[0,0,0,0,0];return d==="channelsFirst"?oe=[c,D,j,Z,V]:d==="channelsLast"&&(oe=[c,j,Z,V,D]),{batchSize:c,dataFormat:d,inDepth:a,inHeight:r,inWidth:i,inChannels:s,outDepth:j,outHeight:Z,outWidth:V,outChannels:D,padInfo:M,strideDepth:x,strideHeight:w,strideWidth:y,filterDepth:h,filterHeight:m,filterWidth:b,effectiveFilterDepth:P,effectiveFilterHeight:k,effectiveFilterWidth:I,dilationDepth:T,dilationHeight:S,dilationWidth:E,inShape:e,outShape:oe,filterShape:t}},V2=(e,t,n,o,u,l)=>{let d=l==="channelsLast",c=d?e[0].dims[3]:e[0].dims[1],a=!1,r=[64,1,1],i={x:n.map((y,T)=>T)},s=[Math.ceil(jg(i.x.map(y=>n[y]))/r[0]),1,1];ve("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${s}`);let p=a?d&&c%4!==0?3:4:1,h=R.size(n),m=[{type:12,data:h},{type:12,data:o},{type:12,data:u},{type:12,data:t.strides},{type:12,data:t.dilations}];dn(t,m),m.push(...ie(e[0].dims,e[1].dims));let b=["rank","rank"],x=e.length===3;x&&(m.push(...ie(e[2].dims)),b.push("rank")),m.push(...ie(n));let w=y=>{let T=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:o.length},{name:"pads",type:"u32",length:u.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];cn(t,T);let S=a?4:1,E=Ze(e[0].dataType),P=F("x",e[0].dataType,e[0].dims.length,p===3?1:p),k=F("W",e[1].dataType,e[1].dims.length,S),I=[P,k],M=ee("result",e[0].dataType,n.length,S),j="";if(x){let D=F("bias",e[2].dataType,e[2].dims.length,S);I.push(D),j+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${a?`vec4<${E}>`:E} {
          return bias[${d?re("coords",4,5):re("coords",1,5)}${a?"/ 4":""}];
        }`}let Z=Qe(p,E),V=ln(t,Z,E);return`
            ${j}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${E} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${P.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${E} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${k.getByIndices("aIndices")};
            }
          ${y.registerUniforms(T).declareVariables(...I,M)}
          ${y.mainStart()}
          ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${M.offsetToIndices("global_idx")};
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
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${d};${p};${x}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:s[0],y:s[1],z:s[2]},programUniforms:m}),getShaderSource:w}}}),q2,G2,vA=C(()=>{"use strict";ae(),se(),ue(),mn(),q2=(e,t,n,o)=>{let u=e.length>2,l=u?"value += b[output_channel];":"",d=e[0].dims,c=e[1].dims,a=t.format==="NHWC",r=a?n[3]:n[1],i=r/t.group,s=a&&i>=4?je(r):1,p=R.size(n)/s,h=[{type:12,data:p},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:i}];dn(t,h),h.push(...ie(d,[c[0],c[1],c[2],c[3]/s]));let m=u?["rank","rank","rank"]:["rank","rank"];h.push(...ie([n[0],n[1],n[2],n[3]/s]));let b=x=>{let w=ee("output",e[0].dataType,n.length,s),y=Ze(w.type.tensor),T=ln(t,w.type.value,y),S=F("x",e[0].dataType,d.length),E=F("w",e[1].dataType,c.length,s),P=[S,E];u&&P.push(F("b",e[2].dataType,e[2].dims,s));let k=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];cn(t,k);let I=a?`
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
            let xVal = ${S.get("batch","xHeight","xWidth","input_channel")};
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

            let xVal = ${S.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${E.get("output_channel","wInChannel","wHeight","wWidth")};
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
    ${I}
    ${l}
    ${T}
    ${w.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${s}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:o?o(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:h}),getShaderSource:b}},G2=(e,t,n,o)=>{let u=e.length>2,l=je(n[3]),d=je(n[2]),c=R.size(n)/l/d,a=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/l],r=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/l],i=[n[0],n[1],n[2],n[3]/l],s=[{type:12,data:c},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];dn(t,s),s.push(...ie(a,r,i));let p=(d-1)*t.strides[1]+r[1],h=m=>{let b=ee("output",e[0].dataType,i.length,l),x=Ze(b.type.tensor),w=ln(t,b.type.value,x),y=F("x",e[0].dataType,a.length,l),T=F("w",e[1].dataType,r.length,l),S=[y,T];u&&S.push(F("b",e[2].dataType,e[2].dims,l));let E=u?"value += b[output_channel];":"",P=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return cn(t,P),`
  ${m.registerUniforms(P).declareVariables(...S,b)}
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
      ${E}
      ${w}
      ${b.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${l};${d};${p};${r[0]};${r[1]}`,inputDependencies:u?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:o?o(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:s}),getShaderSource:h}}}),qg,_o,Gg,wo,Ol,Zs,Wg,Hg,El,xA=C(()=>{"use strict";se(),_A(),wA(),sd(),vA(),mn(),ad(),Tr(),qg=(e,t,n,o,u,l)=>{let d=e[0],c=e.slice(l?1:2,l?3:4),a=c.length,r=t[0],i=t.slice(2).map((p,h)=>p+(p-1)*(n[h]-1)),s=c.map((p,h)=>p+o[h]+o[h+a]).map((p,h)=>Math.floor((p-i[h]+u[h])/u[h]));return s.splice(0,0,d),s.splice(l?3:1,0,r),s},_o=[2,3,1,0],Gg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],o=e[1].dims[1]*t.group;if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},wo=(e,t)=>{let n=e.kernelShape.slice();n.length<t[1].dims.length-2&&n.push(...Array(t[1].dims.length-2-n.length).fill(0));for(let l=2;l<t[1].dims.length;++l)n[l-2]===0&&(n[l-2]=t[1].dims[l]);let o=e.pads.slice();Mo.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,o,e.format==="NHWC",e.autoPad);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:o}),u},Ol=e=>{let t=nd(e),n=e.format,o=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],u=e.dilations,l=e.group,d=e.kernel_shape,c=e.pads,a=e.strides,r=e.w_is_const();return{autoPad:o,format:n,dilations:u,group:l,kernelShape:d,pads:c,strides:a,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},Zs=(e,t,n,o)=>{let u=n.format==="NHWC",l=qg(t[0].dims,t[1].dims,n.dilations,n.pads,n.strides,u);if(n.group!==1){let P=[t[0]];if(u){let k=e.kernelCustomData.wT??e.compute(mt(t[1],_o),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=k),P.push(k)}else P.push(t[1]);t.length===3&&P.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&u&&t[1].dims[0]===n.group&&t[1].dims[1]===1&&n.dilations[0]===1&&n.dilations[1]===1?e.compute(G2(P,n,l,o),{inputs:P}):e.compute(q2(P,n,l,o),{inputs:P});return}let d=t.length===3,c=t[0].dims[u?1:2],a=t[0].dims[u?2:3],r=t[0].dims[u?3:1],i=t[1].dims[2],s=t[1].dims[3],p=l[u?1:2],h=l[u?2:3],m=l[u?3:1],b=u&&i===c&&s===a&&n.pads[0]===0&&n.pads[1]===0;if(b||i===1&&s===1&&n.dilations[0]===1&&n.dilations[1]===1&&n.strides[0]===1&&n.strides[1]===1&&n.pads[0]===0&&n.pads[1]===0){let P=l[0],k,I,M,j=[];if(u){let D=e.kernelCustomData.wT??e.compute(mt(t[1],_o),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];if(n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=D),b){let oe=c*a*r;k=t[0].reshape([1,P,oe]),I=D.reshape([1,oe,m]),M=[1,P,m]}else k=t[0].reshape([P,c*a,r]),I=D.reshape([1,r,m]),M=[P,p*h,m];j.push(k),j.push(I)}else k=t[0].reshape([P,r,c*a]),I=t[1].reshape([1,m,r]),M=[P,m,p*h],j.push(I),j.push(k);d&&j.push(t[2]);let Z=M[2],V=j[0].dims[j[0].dims.length-1];Z<8&&V<8?e.compute(od(j,n,l,M,u,o),{inputs:j}):e.compute(Bo(j,n,l,M,u,o),{inputs:j});return}let x=!0,w=e.kernelCustomData.wT??e.compute(mt(t[1],_o),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=w);let y=[t[0],w];d&&y.push(t[2]);let T=u?p*h:m,S=u?m:p*h,E=i*s*r;e.compute(j2(y,n,l,T,S,E,d,x,o),{inputs:y})},Wg=(e,t)=>{let n=t.format==="NHWC",o=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&o.push(e.inputs[2]);let u=[0,t.pads[0],0,t.pads[1]],l=[1].concat(t.strides),d=[1].concat(t.dilations),c=[1].concat(t.kernelShape),a=wo({...t,pads:u,strides:l,dilations:d,kernelShape:c},o);Zs(e,o,a,r=>n?[r[0],r[2],r[3]]:[r[0],r[1],r[3]])},Hg=(e,t,n)=>{let o=n.format==="NHWC"?"channelsLast":"channelsFirst",u=wo(n,t),l=n.autoPad==="NOTSET"?n.pads:n.autoPad,d=U2(t[0].dims,t[1].dims,n.strides,n.dilations,l,!1,o);e.compute(V2(t,u,d.outShape,[d.filterDepth,d.filterHeight,d.filterWidth],[d.padInfo.front,d.padInfo.top,d.padInfo.left],o))},El=(e,t)=>{if(Gg(e.inputs,t),e.inputs[0].dims.length===3)Wg(e,t);else if(e.inputs[0].dims.length===5)Hg(e,e.inputs,t);else{let n=wo(t,e.inputs);Zs(e,e.inputs,n)}}}),W2,$A=C(()=>{"use strict";ae(),tr(),se(),ue(),W2=(e,t,n)=>{let o=e.length>2,u=t.outputShape,l=t.format==="NHWC",d=t.group,c=e[1].dims,a=c[2]/d,r=c[3],i=l?je(a):1,s=l&&r===1&&a>=4,p=s?Math.floor(a/4)*4:Math.floor(a/i)*i,h=a-p,m=l?je(r):1,b=l?r===1?i:m:1,x=R.size(u)/m,w=[Math.ceil(x/64),1,1];ve("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${w}`);let y=["rank","rank"],T=[t.strides[0],t.strides[1]],S=[t.kernelShape[l?1:2],t.kernelShape[l?2:3]],E=[t.dilations[0],t.dilations[1]],P=[S[0]+(t.dilations[0]<=1?0:(t.kernelShape[l?1:2]-1)*(t.dilations[0]-1)),S[1]+(t.dilations[1]<=1?0:(t.kernelShape[l?2:3]-1)*(t.dilations[1]-1))],k=[P[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),P[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],I=[{type:12,data:x},{type:12,data:T},{type:12,data:S},{type:12,data:E},{type:12,data:P},{type:6,data:k},{type:12,data:p},{type:12,data:a},{type:12,data:r},...ie(e[0].dims,e[1].dims)];o&&(I.push(...ie(e[2].dims)),y.push("rank")),I.push(...ie(u));let M=j=>{let Z=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:T.length},{name:"filter_dims",type:"u32",length:S.length},{name:"dilations",type:"u32",length:S.length},{name:"effective_filter_dims",type:"u32",length:P.length},{name:"pads",type:"i32",length:k.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],V=Ze(e[0].dataType),D=l?1:2,oe=l?2:3,$=l?3:1,N=F("W",e[1].dataType,e[1].dims.length,b),U=F("Dy",e[0].dataType,e[0].dims.length,i),X=[U,N];o&&X.push(F("bias",e[2].dataType,[u[$]].length,m));let W=ee("result",e[0].dataType,u.length,m),te=()=>{let K="";if(s)i===4?K+=`
        let xValue = ${U.getByOffset("x_offset")};
        let wValue = ${N.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:i===2?K+=`
          dotProd = dotProd + dot(vec4<${V}>(${U.getByOffset("x_offset")}, ${U.getByOffset("x_offset + 1u")}), vec4<${V}>(${N.getByOffset("w_offset")}, ${N.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:i===1&&(K+=`
          dotProd = dotProd + dot(vec4<${V}>(${U.getByOffset("x_offset")}, ${U.getByOffset("x_offset + 1u")}, ${U.getByOffset("x_offset + 2u")}, ${U.getByOffset("x_offset + 3u")}), vec4<${V}>(${N.getByOffset("w_offset")}, ${N.getByOffset("w_offset + 1u")}, ${N.getByOffset("w_offset + 2u")}, ${N.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(K+=`
                  let xValue = ${l?U.getByOffset(`${U.indicesToOffset(`${U.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i}`):U.get("batch","inputChannel","idyR","idyC")};
        `,i===1)K+=`
          let w_offset = ${N.indicesToOffset(`${N.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${N.getByOffset(`w_offset / ${b}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let G=0;G<i;G++)K+=`
            let wValue${G} = ${N.getByOffset(`${N.indicesToOffset(`${N.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${G}, wOutChannel)`)} / ${b}`)};
            dotProd = dotProd + xValue[${G}] * wValue${G};`;return K},L=()=>{if(h===0)return"";if(!s)throw new Error(`packInputAs4 ${s} is not true.`);let K="";if(i===1){K+="dotProd = dotProd";for(let G=0;G<h;G++)K+=`
            + ${U.getByOffset(`x_offset + ${G}`)} * ${N.getByOffset(`w_offset + ${G}`)}`;K+=";"}else if(i===2){if(h!==2)throw new Error(`Invalid inputChannelsRemainder ${h}.`);K+=`
          let xValue = ${U.getByOffset("x_offset")};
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
                if (dyC < 0.0 || dyC >= ${V}(uniforms.Dy_shape[${oe}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${s?`
                var x_offset = ${U.indicesToOffset(`${U.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i};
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
    ${j.registerUniforms(Z).declareVariables(...X,W)}
      ${j.mainStart()}
      ${j.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${Q}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${i}${b}${m}${s}${h}`,inputDependencies:y},getRunData:()=>({dispatchGroup:{x:w[0],y:w[1],z:w[2]},outputs:[{dims:n?n(u):u,dataType:e[0].dataType}],programUniforms:I}),getShaderSource:M}}}),Kg,Xg,Zg,Ys,H2,Yg,Js,Jg,K2,TA=C(()=>{"use strict";$A(),mn(),Tr(),Kg=(e,t,n,o,u,l)=>(e-1)*t+n+(o-1)*u+1-l,Xg=(e,t,n,o,u)=>{let l=Math.floor(e/2);t==="SAME_UPPER"?(n[o]=l,n[u]=e-l):t==="SAME_LOWER"&&(n[o]=e-l,n[u]=l)},Zg=(e,t,n,o,u,l,d,c,a,r)=>{let i=e.length-2,s=r.length===0;a.length<i&&a.push(...Array(i-a.length).fill(0));let p=e[0],h=t[c?3:1]*u;for(let m=0,b=e.length-i-(c?1:0);m<i;++m,++b){let x=e[b],w=s?x*d[m]:r[m],y=Kg(x,d[m],l[m],t[b],n[m],w);Xg(y,o,l,m,m+i),s&&r.push(d[m]*(x-1)+a[m]+(t[b]-1)*n[m]+1-l[m]-l[m+i])}r.splice(0,0,p),r.splice(c?3:1,0,h)},Ys=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((s,p)=>s*p,1)===0){n.length=0;for(let s=2;s<t[1].dims.length;++s)n.push(t[1].dims[s])}let o=e.format==="NHWC";n.splice(0,0,t[1].dims[0]),n.splice(o?3:1,0,t[1].dims[1]);let u=e.pads.slice(),l=e.outputShape.slice(),d=e.outputPadding.slice(),c=t[0].dims,a=e.dilations.slice();if(a.reduce((s,p)=>s+p,0)===0){let s=t[0].dims.length-2;a=new Array(s).fill(1)}let r=e.strides.slice();if(r.reduce((s,p)=>s+p,0)===0){let s=t[0].dims.length-2;r=new Array(s).fill(1)}Zg(c,n,a,e.autoPad,e.group,u,r,o,d,l);let i=Object.assign({},e);return Object.assign(i,{kernelShape:n,pads:u,outputPadding:d,outputShape:l,dilations:a,strides:r}),i},H2=e=>{let t=nd(e),n=e.format,o=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],u=e.dilations,l=e.group??1,d=e.kernelShape,c=e.pads,a=e.strides,r=e.wIsConst(),i=e.outputPadding,s=e.outputShape;return{autoPad:o,format:n,dilations:u,group:l,kernelShape:d,outputPadding:i,outputShape:s,pads:c,strides:a,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},Yg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],o=e[1].dims[0];if(n!==o)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let u=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==u))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.reduce((d,c)=>d+c,0)>0&&t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.reduce((d,c)=>d+c,0)>0&&t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.reduce((d,c)=>d+c,0)>0&&t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.outputPadding.length!==l&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${l}D`);if(t.kernelShape.reduce((d,c)=>d+c,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Js=(e,t,n,o)=>{let u=e.kernelCustomData.wT??e.compute(mt(t[1],[2,3,0,1]),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=u);let l=[t[0],u];t.length===3&&l.push(t[2]),e.compute(W2(l,n,o),{inputs:l})},Jg=(e,t)=>{let n=t.format==="NHWC",o=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&o.push(e.inputs[2]);let u=t.kernelShape;(u.length===0||u[0]===0)&&(u=[e.inputs[1].dims[2]]);let l=t.dilations;(l.length===0||l[0]===0)&&(l=[1]);let d=t.strides;(d.length===0||d[0]===0)&&(d=[1]);let c=t.pads;c.length===0&&(c=[0,0]),c=[0,c[0],0,c[1]],d=[1].concat(d),l=[1].concat(l),u=[1].concat(u);let a=t.outputPadding;a=[0].concat(a);let r=Ys({...t,pads:c,strides:d,dilations:l,kernelShape:u,outputPadding:a},o);Js(e,o,r,i=>n?[i[0],i[2],i[3]]:[i[0],i[1],i[3]])},K2=(e,t)=>{if(Yg(e.inputs,t),e.inputs[0].dims.length===3)Jg(e,t);else{let n=Ys(t,e.inputs);Js(e,e.inputs,n)}}}),Qg,X2,Z2,SA=C(()=>{"use strict";ae(),se(),Ue(),ue(),Qg=(e,t,n,o)=>{let u=R.size(t),l=t.length,d=F("input",e,l),c=ee("output",e,l),a=n.dataType===6?n.getInt32Array()[0]:Number(n.getBigInt64Array()[0]),r=R.normalizeAxis(a,l),i=s=>{let p=` i32(${d.indicesGet("inputIndices","uniforms.axis")}) `,h=re("uniforms.input_shape","uniforms.axis",l),m=o.reverse?p+(o.exclusive?" + 1":""):"0",b=o.reverse?h:p+(o.exclusive?"":" + 1");return`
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
                }`};return{name:"CumSum",shaderCache:{hint:o.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:[{type:12,data:u},{type:12,data:r},...ie(t,t)]}),getShaderSource:i}},X2=(e,t)=>{let n=e.inputs[0].dims,o=e.inputs[0].dataType,u=e.inputs[1];e.compute(Qg(o,n,u,t),{inputs:[0]})},Z2=e=>{let t=e.exclusive===1,n=e.reverse===1;return Se({exclusive:t,reverse:n})}}),eb,tb,rb,Y2,J2,IA=C(()=>{"use strict";ae(),se(),Ue(),ue(),eb=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},tb=(e,t,n,o)=>{let u=[];u.push(`fn perm(i: ${o.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`);for(let l=0;l<t;++l)u.push(n.indicesSet("a",e[l],`i[${l}]`));return u.push("return a;}"),u.join(`
`)},rb=(e,t)=>{let n,o,u,l,d,c,a=t.format==="NHWC",r=t.blocksize,i=t.mode==="DCR";a?([n,o,u,l]=e.dims,d=i?[n,o,u,r,r,l/r**2]:[n,o,u,l/r**2,r,r],c=i?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([n,o,u,l]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],d=i?[n,r,r,l/r**2,o,u]:[n,l/r**2,r,r,o,u],c=i?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let s=e.reshape(d),p=s.dims.length,h=e.dataType,m=F("a",h,p),b=ee("output",h,p),x=w=>`
  ${w.registerUniform("output_size","u32").declareVariables(m,b)}

  ${tb(c,p,m,b)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",m.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:w=>{let y=a?[n,o*r,u*r,l/r**2]:[n,l/r**2,o*r,u*r],T=R.size(y),S=s.dims,E=R.sortBasedOnPerm(S,c);return{outputs:[{dims:y,dataType:w[0].dataType}],dispatchGroup:{x:Math.ceil(T/64)},programUniforms:[{type:12,data:T},...ie(S,E)]}},getShaderSource:x}},Y2=(e,t)=>{eb(e.inputs),e.compute(rb(e.inputs[0],t))},J2=e=>Se({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Yt,di,vo,Qs,cr,nb,ib,ob,eu,tu,ru,ab,sb,nu,ub,Q2,ex,OA=C(()=>{"use strict";ae(),se(),Ue(),ue(),Yt=256,di=512,vo=2*Math.PI,Qs=e=>{let t=[],n=e;for(let o of[4,2,3,5])for(;n%o===0;)t.push(o),n/=o;return n===1?t:void 0},cr=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},nb=(e,t,n,o,u)=>{let l=n/e,d=di-o,c=r=>`smem[${d}u + base + ${r*t}u]`,a=`  for (var t = local_idx; t < ${l}u; t += ${Yt}u) {
`;a+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,a+=`    var leg: array<vec2<f32>, 5>;
`;for(let r=0;r<e;r++){let i=`${o}u + t + ${r*l}u`;if(r===0)a+=`    leg[0] = smem[${i}];
`;else{let s=u*vo*r/(e*t);a+=`    { let a = ${cr(s)} * angleUnit; leg[${r}] = cmul(smem[${i}], vec2<f32>(cos(a), sin(a))); }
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
`}else for(let r=0;r<e;r++){let i=["leg[0]"];for(let s=1;s<e;s++){let p=u*vo*(s*r)/e,h=cr(Math.cos(p)),m=cr(Math.sin(p));i.push(`vec2<f32>(leg[${s}].x*${h} - leg[${s}].y*${m}, leg[${s}].x*${m} + leg[${s}].y*${h})`)}a+=`    ${c(r)} = ${i.join(" + ")};
`}return`${a}  }
  workgroupBarrier();
`},ib=(e,t,n)=>{let o="",u=1,l=0;for(let d of e)o+=nb(d,u,t,l,n),u*=d,l=di-l;return{code:o,resultOffset:l}},ob=(e,t,n,o,u)=>{let l=e.dims,d=l.length,c=l[d-1],a=l[t],r=n&&o?(a-1)*2:a;u!==void 0&&(r=u);let i=n&&o?1:2,s=o&&!n?Math.floor(r/2)+1:r,p=l.slice();p[t]=s,p[d-1]=i;let h=1;for(let b=t+1;b<d-1;b++)h*=l[b];let m=R.size(l)/c/a;return{dataType:e.dataType,outputDims:p,length:r,signalLength:a,inner:h,batch:m,inputComponents:c,outputComponents:i,outputLength:s,inverse:n,onesided:o}},eu=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),tu=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],ru=(e,t,n)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,n),ab=e=>{let{dataType:t,length:n,inputComponents:o,outputComponents:u,inverse:l,onesided:d}=e,c=Xe(t),a=l?1:-1,r=l?1/n:1,i=Qs(n),s=p=>{let h=F("x",t,[1]),m=ee("y",t,[1]),b=E=>{let P=`inBase + (${E}) * uniforms.inner * ${o}u`,k=`f32(${h.getByOffset(P)})`,I=o===2?`f32(${h.getByOffset(`${P} + 1u`)})`:"0.0";return`vec2<f32>(${k}, ${I})`},x;if(l&&d){let E=Math.floor(n/2)+1,P=n%2===0?`select(provided, provided - 1u, provided == ${E}u)`:"provided";x=`
    let provided = min(uniforms.signalLength, ${E}u);
    for (var i = local_idx; i < ${n}u; i += ${Yt}u) {
      if (i < provided) { smem[i] = ${b("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${P}; k += ${Yt}u) {
      let h = smem[k];
      smem[${n}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else x=`
    let loadCount = min(uniforms.signalLength, ${n}u);
    for (var i = local_idx; i < ${n}u; i += ${Yt}u) {
      if (i < loadCount) { smem[i] = ${b("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:w,resultOffset:y}=ib(i,n,a),T=r===1?`smem[${y}u + i]`:`smem[${y}u + i] * ${cr(r)}`,S=u===2?m.setByOffset("off + 1u",`${c}(v.y)`):"";return`
  ${ru(p,h,m)}
  var<workgroup> smem: array<vec2<f32>, ${2*di}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${p.mainStart(Yt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${o}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${u}u;
    ${x}
${w}    for (var i = local_idx; i < uniforms.outputLength; i += ${Yt}u) {
      let v = ${T};
      let off = outBase + i * uniforms.inner * ${u}u;
      ${m.setByOffset("off",`${c}(v.x)`)}
      ${S}
    }
  }`};return{name:"DFT",shaderCache:{hint:eu(e,"fft"),inputDependencies:["type"]},getShaderSource:s,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:tu(e),dispatchGroup:{x:e.batch}})}},sb=e=>{let{dataType:t,length:n,inputComponents:o,outputComponents:u,inverse:l,onesided:d}=e,c=Xe(t),a=l?1:-1,r=l?1/n:1,i=s=>{let p=F("x",t,[1]),h=ee("y",t,[1]),m=T=>{let S=`inBase + (${T}) * uniforms.inner * ${o}u`,E=`f32(${p.getByOffset(S)})`,P=o===2?`f32(${p.getByOffset(`${S} + 1u`)})`:"0.0";return`vec2<f32>(${E}, ${P})`},b=l&&d?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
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
      let angle = ${cr(a*vo)} * f32(knMod) / ${cr(n)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${n}u) { knMod -= ${n}u; }`,w=u===2?h.setByOffset("off + 1u",`${c}(v.y)`):"",y=r===1?"acc":`acc * ${cr(r)}`;return`
  ${ru(s,p,h)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${b}
  ${s.mainStart(Yt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${o}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${u}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${Yt}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${n}u; n++) {${x}
      }
      let v = ${y};
      let off = outBase + k * uniforms.inner * ${u}u;
      ${h.setByOffset("off",`${c}(v.x)`)}
      ${w}
    }
  }`};return{name:"DFT",shaderCache:{hint:eu(e,"direct"),inputDependencies:["type"]},getShaderSource:i,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:tu(e),dispatchGroup:{x:e.batch}})}},nu=e=>{if(!e||e.dataType===0)return;if(R.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},ub=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let n=t[t.length-1];if(n!==1&&n!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},Q2=(e,t)=>{ub(e.inputs);let n=e.inputs[0],o=n.dims.length,u=t.inverse!==0,l=t.onesided!==0,d=nu(e.inputs[1]);if(d!==void 0&&d<=0)throw new Error("dft_length must be greater than zero.");let c=R.normalizeAxis(nu(e.inputs[2])??t.axis,o);if(c===o-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(u&&l&&n.dims[o-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let a=ob(n,c,u,l,d);if(a.length<=0)throw new Error(`Invalid DFT length: ${a.length}`);let r=a.length<=di&&Qs(a.length)!==void 0?ab(a):sb(a);e.compute(r,{inputs:[0]})},ex=e=>Se({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),xo,ci,iu,lb,db,cb,pb,ou,hb,tx,rx,EA=C(()=>{"use strict";ae(),se(),Ue(),ue(),xo="[a-zA-Z]|\\.\\.\\.",ci="("+xo+")+",iu="^"+ci+"$",lb="("+ci+",)*"+ci,db="^"+lb+"$",cb=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let n=this.symbolToIndices.get(e);n===void 0?n=[t]:n.push(t),this.symbolToIndices.set(e,n)}},pb=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[n,o]=t.includes("->")?t.split("->",2):[t,""];if(!n.match(RegExp(db)))throw new Error("Invalid LHS term");if(n.split(",").forEach((u,l)=>{let d=e[l].dims.slice();if(!u.match(RegExp(iu)))throw new Error("Invalid LHS term");let c=this.processTerm(u,!0,d,l);this.lhs.push(c)}),o==="")o+=[...this.symbolToInfo.entries()].filter(([u,l])=>l.count===1||u==="...").map(([u])=>u).join("");else if(!o.match(RegExp(ci)))throw new Error("Invalid RHS");o.match(RegExp(xo,"g"))?.forEach(u=>{if(u==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let l=this.symbolToInfo.get(u);if(l===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(l.dimValue)}}),this.rhs=this.processTerm(o,!1,this.outputDims)}addSymbol(e,t,n){let o=this.symbolToInfo.get(e);if(o!==void 0){if(o.dimValue!==t&&o.count!==1)throw new Error("Dimension mismatch");o.count++,o.inputIndices.push(n)}else o={count:1,dimValue:t,inputIndices:[n]};this.symbolToInfo.set(e,o)}processTerm(e,t,n,o=-1){let u=n.length,l=!1,d=[],c=0;if(!e.match(RegExp(iu))&&!t&&e!=="")throw new Error("Invalid LHS term");let a=e.match(RegExp(xo,"g")),r=new cb(o);return a?.forEach((i,s)=>{if(i==="..."){if(l)throw new Error("Only one ellipsis is allowed per input term");l=!0;let p=u-a.length+1;if(p<0)throw new Error("Ellipsis out of bounds");if(d=n.slice(c,c+p),this.hasEllipsis){if(this.ellipsisDims.length!==d.length||this.ellipsisDims.toString()!==d.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=d;else throw new Error("Ellipsis must be specified in the LHS");for(let h=0;h<d.length;h++){let m=String.fromCharCode(48+h);r.addSymbol(m,s+h),this.addSymbol(m,n[c++],o)}}else r.addSymbol(i,s+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(i,n[c++],o)}),r}},ou=e=>e+"_max",hb=(e,t,n,o)=>{let u=e.map(r=>r.length).map((r,i)=>F(`input${i}`,t,r)),l=R.size(o),d=ee("output",t,o.length),c=[...n.symbolToInfo.keys()].filter(r=>!n.rhs.symbolToIndices.has(r)),a=r=>{let i=[],s="var prod = 1.0;",p="var sum = 0.0;",h="sum += prod;",m=[],b=[],x=[],w=[],y=n.symbolToInfo.size===n.rhs.symbolToIndices.size;n.symbolToInfo.forEach((S,E)=>{if(n.rhs.symbolToIndices.has(E)){let P=n.rhs.symbolToIndices.get(E)?.[0];P!==void 0&&n.lhs.forEach((k,I)=>{if(S.inputIndices.includes(I)){let M=k.symbolToIndices.get(E);if(M===void 0)throw new Error("Invalid symbol error");M.forEach(j=>{i.push(`${u[I].indicesSet(`input${I}Indices`,j,d.indicesGet("outputIndices",P))}`)})}})}else n.lhs.forEach((P,k)=>{if(S.inputIndices.includes(k)){let I=P.symbolToIndices.get(E);if(I===void 0)throw new Error("Invalid symbol error");I.forEach(M=>{m.push(`${u[k].indicesSet(`input${k}Indices`,M,`${E}`)}`)}),w.push(`prod *= ${u[k].getByIndices(`input${k}Indices`)};`)}}),b.push(`for(var ${E}: u32 = 0; ${E} < uniforms.${ou(E)}; ${E}++) {`),x.push("}")});let T=y?[...i,`let sum = ${u.map((S,E)=>S.getByIndices(`input${E}Indices`)).join(" * ")};`]:[...i,p,...b,...m,s,...w,h,...x];return`
            ${r.registerUniforms(c.map(S=>({name:`${ou(S)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...u,d)}

            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${d.offsetToIndices("global_idx")};
            ${u.map((S,E)=>`var input${E}Indices: ${u[E].type.indices};`).join(`
`)}
            ${T.join(`
`)};
            ${d.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:n.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let r=c.filter(s=>n.symbolToInfo.has(s)).map(s=>({type:12,data:n.symbolToInfo.get(s)?.dimValue||0}));r.push({type:12,data:l});let i=e.map((s,p)=>[...ie(s)]).reduce((s,p)=>s.concat(p),r);return i.push(...ie(o)),{outputs:[{dims:o,dataType:t}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:i}},getShaderSource:a}},tx=(e,t)=>{let n=new pb(e.inputs,t.equation),o=n.outputDims,u=e.inputs.map((l,d)=>l.dims);e.compute(hb(u,e.inputs[0].dataType,n,o))},rx=e=>{let t=e.equation.replace(/\s+/g,"");return Se({equation:t})}}),fb,au,mb,gb,nx,AA=C(()=>{"use strict";ae(),se(),ue(),fb=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),o=n.length<t.length?0:n.length-t.length,u=t.length<n.length?0:t.length-n.length;for(;o<n.length&&u<t.length;++o,++u)if(n[o]!==t[u]&&n[o]!==1&&t[u]!==1)throw new Error("Expand requires shape to be broadcastable to input")},au=(e,t)=>{let n=e.length-t.length,o=[];for(let u=0;u<n;++u)o.push(e[u]);for(let u=0;u<t.length;++u)o.push(t[u]===1?e[u+n]:t[u]);return o},mb=(e,t)=>e.length>t.length?au(e,t):au(t,e),gb=e=>{let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),o=mb(t,n),u=e[0].dataType,l=u===9||R.size(t)===1,d=u===9||t.length>0&&t[t.length-1]%4===0?4:1,c=l||o.length>0&&o[o.length-1]%4===0?4:1,a=Math.ceil(R.size(o)/c),r=s=>{let p=F("input",u,t.length,d),h=ee("output",u,o.length,c),m;if(u===9){let b=(x,w,y="")=>`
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
    ${m}`},i=[{type:12,data:a},...ie(t,o)];return{name:"Expand",shaderCache:{hint:`${o.length};${d}${c}`,inputDependencies:["rank"]},getShaderSource:r,getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:i})}},nx=e=>{fb(e.inputs),e.compute(gb(e.inputs),{inputs:[0]})}}),bb,ix,PA=C(()=>{"use strict";ae(),se(),ue(),rd(),bb=e=>{let t=e[0].dataType,n=R.size(e[0].dims),o=R.size(e[1].dims),u=o%4===0,l=d=>{let c=F("x",t,[1],4),a=F("bias",t,[1],4),r=ee("y",t,[1],4),i=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],s=h=>`
      let bias${h}_offset: u32 = (global_idx * 4 + ${h}) % uniforms.bias_size;
      let bias${h} = ${a.getByOffset(`bias${h}_offset / 4`)}[bias${h}_offset % 4];`,p=u?`
      let bias = ${a.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${s(0)}${s(1)}${s(2)}${s(3)}
      let bias = ${c.type.value}(bias0, bias1, bias2, bias3);`;return`${d.registerUniforms(i).declareVariables(c,a,r)}

    ${$l(Xe(t))}

    ${d.mainStart(Rn)}
      ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${c.getByOffset("global_idx")};
      ${p}
      let x_in = x + bias;
      ${r.setByOffset("global_idx",Tl("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${u}`,inputDependencies:["type","type"]},getShaderSource:l,getRunData:d=>({outputs:[{dims:d[0].dims,dataType:d[0].dataType}],programUniforms:[{type:12,data:Math.ceil(n/4)},{type:12,data:o}],dispatchGroup:{x:Math.ceil(n/Rn/4)}})}},ix=e=>{e.inputs.length<2||R.size(e.inputs[1].dims)===0?x2(e):e.compute(bb(e.inputs))}}),yb,_b,ox,ax,kA=C(()=>{"use strict";ae(),se(),Ue(),ue(),yb=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},_b=(e,t)=>{let n=e[0].dims,o=e[1].dims,u=n.length,l=R.normalizeAxis(t.axis,u),d=n.slice(0);d.splice(l,1,...o);let c=n[l],a=e[0].dataType===9?4:1,r=Math.ceil(R.size(d)/a),i=[{type:12,data:r},{type:6,data:c},{type:12,data:l},...ie(e[0].dims,e[1].dims,d)],s=p=>{let h=F("data",e[0].dataType,e[0].dims.length,a),m=F("inputIndices",e[1].dataType,e[1].dims.length),b=ee("output",e[0].dataType,d.length,a),x=y=>{let T=o.length,S=`var indicesIndices${y}  = ${m.type.indices}(0);`;for(let E=0;E<T;E++)S+=`${T>1?`indicesIndices${y}[${E}]`:`indicesIndices${y}`} = ${d.length>1?`outputIndices${y}[uniforms.axis + ${E}]`:`outputIndices${y}`};`;S+=`
          var idx${y} = ${m.getByIndices(`indicesIndices${y}`)};
          if (idx${y} < 0) {
            idx${y} = idx${y} + uniforms.axisDimLimit;
          }
          var dataIndices${y} : ${h.type.indices};
        `;for(let E=0,P=0;E<u;E++)E===l?(S+=`${u>1?`dataIndices${y}[${E}]`:`dataIndices${y}`} = u32(idx${y});`,P+=T):(S+=`${u>1?`dataIndices${y}[${E}]`:`dataIndices${y}`} = ${d.length>1?`outputIndices${y}[${P}]`:`outputIndices${y}`};`,P++);return S},w;if(e[0].dataType===9){let y=(T,S,E="")=>`
          let outputIndices${S} = ${b.offsetToIndices(`outputOffset + ${S}u`)};
          ${x(S)};
          let offset${S} = ${h.indicesToOffset(`dataIndices${S}`)};
          let index${S} = offset${S} / 4u;
          let component${S} = offset${S} % 4u;
          ${T}[${S}] = ${E}(${h.getByOffset(`index${S}`)}[component${S}]);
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
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:i}),getShaderSource:s}},ox=e=>Se({axis:e.axis}),ax=(e,t)=>{let n=e.inputs;yb(n),e.compute(_b(e.inputs,t))}}),wb,sx,ux,DA=C(()=>{"use strict";ae(),se(),ue(),wb=(e,t,n,o,u,l,d,c,a)=>{let r=[{type:12,data:l},{type:12,data:o},{type:12,data:u},{type:12,data:n},{type:12,data:d},{type:12,data:c},{type:12,data:a}],i=[l];r.push(...ie(t.dims,i));let s=p=>{let h=F("indices_data",t.dataType,t.dims.length),m=ee("input_slice_offsets_data",12,1,1),b=[h,m],x=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:u.length},{name:"sizes_from_slice_dims_data",type:"u32",length:n.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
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
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${u.length}_${n.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:r}),getShaderSource:s},{inputs:[t],outputs:[-1]})[0]},sx=(e,t)=>{let n=e.inputs,o=n[0].dims,u=n[0].dataType,l=n[1].dims,d=l[l.length-1],c=R.sizeToDimension(l,l.length-1),a=R.sizeFromDimension(o,t.batchDims+d),r=R.sizeToDimension(o,t.batchDims),i=R.sizeFromDimension(o,t.batchDims),s=c/r,p=new Array(d),h=a;for(let S=0;S<d;++S)p[d-1-S]=h,h*=o[t.batchDims+d-1-S];let m=wb(e,n[1],p,t.batchDims,o,c,s,i,d),b=t.batchDims+d;if(b>o.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let x=l.slice(0,-1).concat(o.slice(b)),w=R.size(x),y=[{type:12,data:w},{type:12,data:a},...ie(n[0].dims,m.dims,x)],T=S=>{let E=F("data",n[0].dataType,n[0].dims.length),P=F("slice_offsets",12,m.dims.length),k=ee("output",n[0].dataType,x.length);return`
          ${S.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(E,P,k)}
            ${S.mainStart()}
            ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:u}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:y}),getShaderSource:T},{inputs:[n[0],m]})},ux=e=>({batchDims:e.batch_dims,cacheKey:""})}),vb,xb,lx,dx,CA=C(()=>{"use strict";ae(),se(),Ue(),ue(),vb=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let n=R.normalizeAxis(t.quantizeAxis,e[0].dims.length),o=t.blockSize,u=e[0],l=e[2],d=e.length===4?e[3]:void 0;if(l.dims.length!==u.dims.length||!u.dims.map((c,a)=>a===n?Math.ceil(c/o)===l.dims[a]:c===l.dims[a]).reduce((c,a)=>c&&a,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(d){if(d.dataType!==u.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(d.dims.length!==l.dims.length||!d.dims.map((c,a)=>c===l.dims[a]).reduce((c,a)=>c&&a,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},xb=(e,t)=>{let n=e[0].dims,o=e[1].dims,u=n.length,l=R.normalizeAxis(t.gatherAxis,u),d=R.normalizeAxis(t.quantizeAxis,u),c=n.slice(0);c.splice(l,1,...o);let a=R.size(c),r=e[2].dataType,i=e[0].dataType===22,s=[{type:12,data:a},{type:12,data:d},{type:12,data:l},{type:12,data:t.blockSize},...ie(...e.map((h,m)=>h.dims),c)],p=h=>{let m=F("data",e[0].dataType,e[0].dims.length),b=F("inputIndices",e[1].dataType,e[1].dims.length),x=F("scales",e[2].dataType,e[2].dims.length),w=e.length>3?F("zeroPoint",e[3].dataType,e[3].dims.length):void 0,y=ee("output",r,c.length),T=[m,b,x];w&&T.push(w);let S=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${h.registerUniforms(S).declareVariables(...T,y)}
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
        let dequantized_data = ${Xe(r)}(quantized_data - zero_point) * scale;
        ${y.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((h,m)=>m!==1).map(h=>h.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(h,m)=>"rank")},getRunData:()=>({outputs:[{dims:c,dataType:r}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:s}),getShaderSource:p}},lx=(e,t)=>{let n=e.inputs;vb(n,t),e.compute(xb(e.inputs,t))},dx=e=>Se({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),$b,Tb,cx,px,NA=C(()=>{"use strict";ae(),se(),Ue(),ue(),$b=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Tb=(e,t)=>{let n=e[0].dims,o=e[0].dataType,u=n.length,l=e[1].dims,d=e[1].dataType,c=R.normalizeAxis(t.axis,u),a=n[c],r=l.slice(0),i=R.size(r),s=F("input",o,u),p=F("indicesInput",d,l.length),h=ee("output",o,r.length),m=[{type:12,data:i},{type:6,data:a},{type:12,data:c}];return m.push(...ie(n,l,r)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:m}),getShaderSource:b=>`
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
  }`}},cx=e=>Se({axis:e.axis}),px=(e,t)=>{let n=e.inputs;$b(n),e.compute(Tb(e.inputs,t))}}),Sb,Ib,hx,fx,zA=C(()=>{"use strict";ae(),se(),ue(),Sb=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Ib=(e,t)=>{let n=e[0].dims.slice(),o=e[1].dims.slice(),[u,l,d]=uv.getShapeOfGemmResult(n,t.transA,o,t.transB,e.length===3?e[2].dims:void 0),c=[u,l];if(!c)throw new Error("Can't use gemm on the given tensors");let a=16,r=Math.ceil(l/a),i=Math.ceil(u/a),s=!0,p=R.size(c),h=[{type:12,data:s?r:p},{type:12,data:u},{type:12,data:l},{type:12,data:d},{type:1,data:t.alpha},{type:1,data:t.beta}],m=["type","type"];e.length===3&&(h.push(...ie(e[2].dims)),m.push("rank")),h.push(...ie(c));let b=w=>{let y="";t.transA&&t.transB?y="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?y="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?y="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(y="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let T=t.alpha===1?"":"value *= uniforms.alpha;",S=F("a",e[0].dataType,e[0].dims),E=F("b",e[1].dataType,e[1].dims),P=S.type.value,k=null,I=[S,E];e.length===3&&(k=F("c",e[2].dataType,e[2].dims.length),I.push(k));let M=ee("output",e[0].dataType,c.length);I.push(M);let j=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${w.registerUniforms(j).declareVariables(...I)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${P}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${y}
    }

    ${T}
    ${k!=null?`let cOffset = ${k.broadcastedIndicesToOffset("vec2(m, n)",M)}; value += ${P}(uniforms.beta) * ${k.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},x=w=>{let y=F("a",e[0].dataType,e[0].dims),T=F("b",e[1].dataType,e[1].dims),S=null,E=[y,T];e.length===3&&(S=F("c",e[2].dataType,e[2].dims.length),E.push(S));let P=ee("output",e[0].dataType,c.length);E.push(P);let k=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],I="",M="";t.transA&&t.transB?(M=`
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
      `,I="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(M=`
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
      `,I="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(M=`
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
      `,I="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(M=`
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
      `,I="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let j=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${w.registerUniforms(k).declareVariables(...E)}
  var<workgroup> tile_a: array<array<${y.type.storage}, ${a}>, ${a}>;
  var<workgroup> tile_b: array<array<${T.type.storage}, ${a}>, ${a}>;
  ${w.mainStart([a,a,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${a};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${a};
    let num_tiles = (uniforms.K - 1) / ${a} + 1;
    var k_start = 0u;
    var value = ${P.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${M}
      k_start = k_start + ${a};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${a}; k++) {
        ${I}
      }
      workgroupBarrier();
    }

    ${j}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${S!=null?`let cOffset = ${S.broadcastedIndicesToOffset("vec2(m, n)",P)}; value += ${P.type.value}(uniforms.beta) * ${S.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return s?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:r*i},programUniforms:h}),getShaderSource:x}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:h}),getShaderSource:b}},hx=e=>{let t=e.transA,n=e.transB,o=e.alpha,u=e.beta;return{transA:t,transB:n,alpha:o,beta:u,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},fx=(e,t)=>{Sb(e.inputs),e.compute(Ib(e.inputs,t))}}),Lt,Jt,Fr,Br,Ob,Eb,Ab,Pb,kb,Db,Cb,Nb,mx,gx,RA=C(()=>{"use strict";ae(),se(),Ue(),ue(),[Lt,Jt,Fr,Br]=[0,1,2,3],Ob=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Eb=`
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
`,Ab=e=>`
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
`,Pb=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,kb=e=>`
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
`,Db=(e,t,n)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Lt}] = batch;
     indices[${Jt}] = channel;`+(()=>{switch(n.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Fr}] = u32(r);
            indices[${Br}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Fr}] = u32(clamp(r, 0, H - 1));
          indices[${Br}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Fr}] = gs_reflect(r, border[1], border[3]);
          indices[${Br}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${n.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Cb=(e,t,n)=>(()=>{switch(n.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Lt}], indices[${Jt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Lt}], indices[${Jt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Lt}], indices[${Jt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Lt}], indices[${Jt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Lt}], indices[${Jt}], border);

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
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Lt}], indices[${Jt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${n.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Nb=(e,t)=>{let n=F("x",e[0].dataType,e[0].dims.length),o=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],u=F("grid",e[1].dataType,o.length,2),l=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(l=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Lt,Jt,Fr,Br]=[0,3,1,2]);let d=ee("output",e[0].dataType,l.length),c=n.type.value,a=R.size(l),r=[{type:12,data:a},...ie(e[0].dims,o,l)],i=s=>`
  ${s.registerUniform("output_size","u32").declareVariables(n,u,d)}
  ${Eb}
  ${Ab(c)}
  ${Pb(t)}
  ${kb(t)}
  ${Db(n,c,t)}

  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Fr}]);
      let W_in = i32(uniforms.x_shape[${Br}]);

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
      var grid_indices = vec3<u32>(indices[${Lt}], indices[${Fr}], indices[${Br}]);
      let nxy = ${u.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Cb(d,c,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:s=>{let p=R.size(l);return{outputs:[{dims:l,dataType:s[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:r}},getShaderSource:i}},mx=(e,t)=>{Ob(e.inputs),e.compute(Nb(e.inputs,t))},gx=e=>Se({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),nt,zb,bx,su,Rb,$i,yx,_x=C(()=>{"use strict";ae(),se(),Ue(),Jl(),td(),ue(),Tr(),nt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,zb=(e,t)=>{let n=e[0],o=nt(e,1),u=nt(e,2),l=nt(e,3),d=nt(e,4),c=nt(e,5),a=nt(e,6),r=nt(e,7);if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let i=n.dims[0],s=n.dims[1],p=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],h=s,m=0,b=0,x=Math.floor(p/t.numHeads);if(a&&r&&R.size(a.dims)&&R.size(r.dims)){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(a.dims[0]!==i||a.dims[1]!==t.numHeads||a.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(r.dims[0]!==i||r.dims[1]!==t.numHeads||r.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(a.dims[2]!==r.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(r.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');m=a.dims[2],b=a.dims[2]}else if(a&&R.size(a.dims)||r&&R.size(r.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let w;if(o&&R.size(o.dims)>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(o.dims.length<3||o.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==o.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(o.dims.length===3){if(o.dims[2]!==n.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');w=2,h=o.dims[1]}else if(o.dims.length===5){if(o.dims[2]!==t.numHeads||o.dims[3]!==2||o.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(u)throw new Error('Expect "value" be none when "key" has packed kv format.');w=5,h=o.dims[1]}else{if(o.dims[1]!==t.numHeads||o.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');w=0,h=o.dims[2]}}else{if(n.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(n.dims[2]!==t.numHeads||n.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');w=3}if(l&&R.size(l.dims)>0){if(l.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(o&&o.dims.length===5&&o.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let y=m+h,T=0;if(d&&R.size(d.dims)>0){T=8;let k=d.dims;throw k.length===1?k[0]===i?T=1:k[0]===3*i+2&&(T=3):k.length===2&&k[0]===i&&k[1]===y&&(T=5),T===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let S=!1,E=p;if(u&&R.size(u.dims)>0){if(u.dims.length!==3&&u.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==u.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(u.dims.length===3){if(h!==u.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');E=u.dims[2]}else{if(h!==u.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');E=u.dims[1]*u.dims[3],S=!0}}let P=!1;if(d&&R.size(d.dims)>0)throw new Error("Key padding mask is not supported");if(c&&R.size(c.dims)>0){if(c.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(c.dims[0]!==i||c.dims[1]!==t.numHeads||c.dims[2]!==s||c.dims[3]!==y)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:i,sequenceLength:s,pastSequenceLength:m,kvSequenceLength:h,totalSequenceLength:y,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:p,vHiddenSize:E,headSize:x,vHeadSize:Math.floor(E/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:T,scale:t.scale,broadcastResPosBias:P,passPastInKv:S,qkvFormat:w}},bx=e=>Se({...e}),su=Se({perm:[0,2,1,3]}),Rb=(e,t,n,o,u,l,d)=>{let c=[o,u,l],a=R.size(c),r=[{type:12,data:a},{type:12,data:d},{type:12,data:l}],i=s=>{let p=ee("qkv_with_bias",t.dataType,c),h=F("qkv",t.dataType,c),m=F("bias",n.dataType,c),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${s.registerUniforms(b).declareVariables(h,m,p)}
  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:c,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:r}),getShaderSource:i},{inputs:[t,n],outputs:[-1]})[0]},$i=(e,t,n,o,u,l,d,c)=>{let a=l;if(d&&R.size(d.dims)>0){if(o===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return a=Rb(e,l,d,t,o,n*u,c),a=a.reshape([t,o,n,u]),n===1||o===1?a:e.compute(mt(a,su.perm),{inputs:[a],outputs:[-1]})[0]}else return l.dims.length===3&&(a=l.reshape([t,o,n,u])),n===1||o===1?a:e.compute(mt(a,su.perm),{inputs:[a],outputs:[-1]})[0]},yx=(e,t)=>{let n=zb(e.inputs,t),o=e.inputs[0],u=nt(e.inputs,1),l=nt(e.inputs,2),d=nt(e.inputs,3),c=nt(e.inputs,4),a=nt(e.inputs,5),r=nt(e.inputs,6),i=nt(e.inputs,7);if(o.dims.length===5)throw new Error("Packed QKV is not implemented");if(u?.dims.length===5)throw new Error("Packed KV is not implemented");let s=u&&l&&u.dims.length===4&&l.dims.length===4,p=$i(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,o,d,0);if(s)return Di(e,p,u,l,c,void 0,r,i,a,n);if(!u||!l)throw new Error("key and value must be provided");let h=$i(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.headSize,u,d,n.hiddenSize),m=$i(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.vHeadSize,l,d,2*n.hiddenSize);Di(e,p,h,m,c,void 0,r,i,a,n)}}),Mb,Fb,Bb,Lb,Al,wx,vx,xx=C(()=>{"use strict";ae(),se(),Ue(),ue(),Mb=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Fb=(e,t)=>{let n=[],o=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(u=>n.push(Number(u))),o=n.length),Se({numOutputs:o,axis:t.axis,splitSizes:n})},Bb=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${re("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Lb=e=>{let t=e.length,n=[];for(let o=0;o<t;++o){let u=e[o].setByIndices("indices","input[global_idx]");t===1?n.push(u):o===0?n.push(`if (output_number == ${o}u) { ${u} }`):o===t-1?n.push(`else { ${u} }`):n.push(`else if (output_number == ${o}) { ${u} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${n.join(`
`)}
      }`},Al=(e,t)=>{let n=e[0].dims,o=R.size(n),u=e[0].dataType,l=R.normalizeAxis(t.axis,n.length),d=new Array(t.numOutputs),c=F("input",u,n.length),a=new Array(t.numOutputs),r=[],i=[],s=0,p=[{type:12,data:o}];for(let m=0;m<t.numOutputs;m++){s+=t.splitSizes[m],a[m]=s;let b=n.slice();b[l]=t.splitSizes[m],i.push(b),d[m]=ee(`output${m}`,u,b.length),r.push({dims:i[m],dataType:e[0].dataType})}p.push({type:12,data:a},...ie(n,...i));let h=m=>`
  ${m.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",a.length).declareVariables(c,...d)}
  ${Bb(a.length)}
  ${Lb(d)}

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
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:h,getRunData:()=>({outputs:r,dispatchGroup:{x:Math.ceil(o/64)},programUniforms:p})}},wx=(e,t)=>{Mb(e.inputs);let n=e.inputs.length===1?t:Fb(e.inputs,t);e.compute(Al(e.inputs,n),{inputs:[0]})},vx=e=>{let t=e.axis,n=e.splitSizes,o=e.numOutputs<0?n.length:e.numOutputs;if(o!==n.length)throw new Error("numOutputs and splitSizes length must be equal");return Se({axis:t,numOutputs:o,splitSizes:n})}}),jb,Lo,$x,Tx=C(()=>{"use strict";ae(),se(),Ue(),ue(),jb=(e,t)=>{let[n,o,u,l]=e,{numHeads:d,rotaryEmbeddingDim:c}=t;if(n.dims.length!==3&&n.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${n.dims.length}`);if(!R.areEqual(o.dims,[])&&!R.areEqual(o.dims,[1])&&o.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${o.dims.length}`);if(u.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${u.dims.length}`);if(l.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${l.dims.length}`);if(!R.areEqual(u.dims,l.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(c>0&&d===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let a=n.dims[0],r=n.dims[n.dims.length-2],i=u.dims[0],s=R.sizeFromDimension(n.dims,1)/r,p=c===0?u.dims[1]*2:s/d;if(c>p)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(o.dims.length===2){if(a!==o.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${o.dims[0]}`);if(r!==o.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${o.dims[1]}`)}if(r>i)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(p/2!==u.dims[1]&&c/2!==u.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${u.dims[1]}`)},Lo=(e,t)=>{let{interleaved:n,numHeads:o,rotaryEmbeddingDim:u,scale:l}=t,d=e[0].dims[0],c=R.sizeFromDimension(e[0].dims,1),a=e[0].dims[e[0].dims.length-2],r=c/a,i=e[2].dims[1],s=u===0?i*2:r/o,p=new Array(d,a,r/s,s-i),h=R.computeStrides(p),m=[{type:1,data:l},{type:12,data:p},{type:12,data:h},...e[0].dims.length===3?new Array({type:12,data:[c,r,s,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[c,s,a*s,1]}):[],...ie(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=x=>{let w=F("input",e[0].dataType,e[0].dims.length),y=F("position_ids",e[1].dataType,e[1].dims.length),T=F("cos_cache",e[2].dataType,e[2].dims.length),S=F("sin_cache",e[3].dataType,e[3].dims.length),E=ee("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:p.length},{name:"global_strides",type:"u32",length:h.length},{name:"input_output_strides",type:"u32",length:h.length}]),`
        ${x.declareVariables(w,y,T,S,E)}

        ${x.mainStart(Rn)}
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
                ${w.getByOffset("j")} * ${S.get("position_id","bsnh[3]")};
            ${E.setByOffset("i","re")}
            let im = ${w.getByOffset("i")} * ${S.get("position_id","bsnh[3]")} +
                ${w.getByOffset("j")} * ${T.get("position_id","bsnh[3]")};
            ${E.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${E.setByOffset("k",w.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Se({interleaved:n}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(R.size(p)/Rn)},programUniforms:m})}},$x=(e,t)=>{jb(e.inputs,t),e.compute(Lo(e.inputs,t))}}),Ub,Vb,uu,qb,Sx,MA=C(()=>{"use strict";Ue(),ae(),td(),_x(),xx(),Tr(),Tx(),ue(),Ub=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let n=e[0],o=e[1],u=e[2],l=e[3],d=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let c=!1,a=n.dims[0],r=n.dims[1],i=n.dims.length===3?c?n.dims[2]/3:n.dims[2]:t.numHeads*n.dims[4],s=r,p=0,h=!o||o.dims.length===0,m=Math.floor(h?i/(t.numHeads+2*t.kvNumHeads):i/t.numHeads);h&&(i=m*t.numHeads);let b=l&&l.dims.length!==0,x=d&&d.dims.length!==0;if(b&&l.dims.length===4&&l.dims[0]===a&&l.dims[1]!==t.kvNumHeads&&l.dims[2]===t.kvNumHeads&&l.dims[3]===m)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&x){if(l.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');p=l.dims[2]}else if(b||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let w=1;if(o&&o.dims.length>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(o.dims.length<3||o.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==o.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(o.dims.length===3){if(n.dims[2]%o.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');s=o.dims[1]}else if(o.dims.length===5){if(o.dims[2]!==t.numHeads||o.dims[3]!==2||o.dims[4]!==m)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(u)throw new Error('Expect "value" be none when "key" has packed kv format.');s=o.dims[1]}else{if(o.dims[1]!==t.numHeads||o.dims[3]!==m)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');s=o.dims[2]}}else{if(n.dims.length!==3&&n.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(n.dims.length===5&&(n.dims[2]!==t.numHeads||n.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');w=3}let y=0,T=!1,S=t.kvNumHeads?m*t.kvNumHeads:i;if(u&&u.dims.length>0){if(u.dims.length!==3&&u.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==u.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(u.dims.length===3){if(s!==u.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');S=u.dims[2]}else{if(s!==u.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');S=u.dims[1]*u.dims[3],T=!0}}let E=e.length>4?e[5]:void 0;if(E){if(E.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let P=E.dims.reduce((k,I)=>k*I,1);if(P!==a)throw new Error(`seqlens_k must have batch_size (${a}) elements, got ${P}.`);for(let k=0;k<E.dims.length;k++)if(E.dims[k]!==1&&E.dims[k]!==a)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${a}), got dims[${k}] = ${E.dims[k]}.`)}return{batchSize:a,sequenceLength:r,pastSequenceLength:p,kvSequenceLength:s,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:i,vHiddenSize:S,headSize:m,vHeadSize:Math.floor(S/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:y,scale:t.scale,broadcastResPosBias:!1,passPastInKv:T,qkvFormat:w}},Vb=Se({perm:[0,2,1,3]}),uu=(e,t,n)=>{let o=t,u=n.kvNumHeads;return t.dims.length===3&&n.kvSequenceLength!==0&&(o=t.reshape([n.batchSize,n.kvSequenceLength,u,n.headSize]),o=e.compute(mt(o,Vb.perm),{inputs:[o],outputs:[-1]})[0]),o},qb=(e,t,n,o)=>{let u=7,l=["type","type"],d=[e*t],c=e*t,a=[{type:12,data:c},{type:12,data:t},{type:12,data:e}],r=i=>{let s=F("seq_lens",n.dataType,n.dims),p=F("total_seq_lens",o.dataType,o.dims),h=ee("pos_ids",u,d),m=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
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
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:d,dataType:u}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:a}),getShaderSource:r}},Sx=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let n=Ub(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let o=e.inputs[0],u=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,l=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,d=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,c=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,a=e.inputs.length>4?e.inputs[5]:void 0,r=e.inputs.length>5?e.inputs[6]:void 0,i=n.kvNumHeads?n.kvNumHeads:n.numHeads,s=Se({axis:2,numOutputs:3,splitSizes:[n.numHeads*n.headSize,i*n.headSize,i*n.headSize]}),[p,h,m]=!u&&!l?e.compute(Al([o],s),{inputs:[o],outputs:[-1,-1,-1]}):[o,u,l],b,x;if(t.doRotary){let S=e.compute(qb(n.batchSize,n.sequenceLength,a,r),{inputs:[a,r],outputs:[-1]})[0],E=e.inputs[7],P=e.inputs[8],k=Se({interleaved:t.rotaryInterleaved!==0,numHeads:n.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),I=[p,S,E,P],M=[-1];b=e.compute(Lo(I,k),{inputs:I,outputs:M})[0],I.splice(0,1,h);let j=Se({interleaved:t.rotaryInterleaved!==0,numHeads:n.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});x=e.compute(Lo(I,j),{inputs:I,outputs:M})[0]}let w=$i(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,t.doRotary?b:p,void 0,0),y=uu(e,t.doRotary?x:h,n),T=uu(e,m,n);Di(e,w,y,T,void 0,void 0,d,c,void 0,n,a,r)}}),lu,Gb,Wb,Ix,FA=C(()=>{"use strict";ae(),se(),Tr(),ue(),lu=(e,t,n,o,u,l,d,c)=>{let a=je(l),r=a===1?"f32":`vec${a}f`,i=a===1?"vec2f":`mat2x${a}f`,s=u*d,p=64;s===1&&(p=256);let h=[u,d,l/a],m=[u,d,2],b=["rank","type","type"],x=[];x.push(...ie(h,m));let w=y=>{let T=F("x",t.dataType,3,a),S=F("scale",n.dataType,n.dims),E=F("bias",o.dataType,o.dims),P=ee("output",1,3,2),k=[T,S,E,P];return`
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
      let sum_final = ${xr("workgroup_shared[0][0]",a)} / f32(hight * ${a});
      let squared_sum_final = ${xr("workgroup_shared[0][1]",a)} / f32(hight * ${a});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${c}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${a};${c};${p}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:m,dataType:1}],dispatchGroup:{x:s},programUniforms:x}),getShaderSource:w},{inputs:[t,n,o],outputs:[-1]})[0]},Gb=(e,t,n)=>{let o=t[0].dims,u=o,l=2,d=o[0],c=o[1],a=R.sizeFromDimension(o,l),r=je(a),i=R.size(u)/r,s=lu(e,t[0],t[1],t[2],d,a,c,n.epsilon),p=[d,c,a/r],h=[d,c],m=["type","none"],b=x=>{let w=F("x",t[0].dataType,p.length,r),y=F("scale_shift",1,h.length,2),T=ee("output",t[0].dataType,p.length,r),S=[w,y,T];return`
  ${x.registerUniform("output_size","u32").declareVariables(...S)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${T.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${y.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${w.getByOffset("global_idx")} * ${T.type.value}(scale_shift.x) + ${T.type.value}(scale_shift.y);
      ${T.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${r}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:u,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},...ie(p,h,p)]}),getShaderSource:b},{inputs:[t[0],s]})},Wb=(e,t,n)=>{let o=t[0].dims,u=o,l=o[0],d=o[o.length-1],c=R.sizeFromDimension(o,1)/d,a=je(d),r=R.size(u)/a,i=[{type:12,data:c},{type:12,data:Math.floor(d/a)}],s=["type","type"],p=!1,h=[0,o.length-1];for(let w=0;w<o.length-2;w++)p=p||o[w+1]!==1,h.push(w+1);p=p&&o[o.length-1]!==1;let m=p?e.compute(mt(e.inputs[0],h),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:o.length},(w,y)=>o[h[y]])),b=lu(e,m,t[1],t[2],l,c,d,n.epsilon),x=w=>{let y=Ze(t[0].dataType),T=a===1?"vec2f":`mat${a}x2f`,S=k=>{let I=k===0?"x":"y",M=a===1?"f32":`vec${a}f`;switch(a){case 1:return`${y}(${M}(scale.${I}))`;case 2:return`vec2<${y}>(${M}(scale[0].${I}, scale[1].${I}))`;case 4:return`vec4<${y}>(${M}(scale[0].${I}, scale[1].${I}, scale[2].${I}, scale[3].${I}))`;default:throw new Error(`Not supported compoents ${a}`)}},E=F("input",t[0].dataType,t[0].dims,a),P=ee("output",t[0].dataType,u,a);return`
  @group(0) @binding(0) var<storage, read> input : array<${E.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${T}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${P.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${w.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${S(0)}, ${S(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${a}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:u,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:i}),getShaderSource:x},{inputs:[t[0],b]})},Ix=(e,t)=>{t.format==="NHWC"?Wb(e,e.inputs,t):Gb(e,e.inputs,t)}}),Hb,Kb,Ox,BA=C(()=>{"use strict";ae(),se(),ue(),Hb=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Kb=(e,t,n)=>{let o=t.simplified,u=e[0].dims,l=e[1],d=!o&&e[2],c=u,a=R.normalizeAxis(t.axis,u.length),r=R.sizeToDimension(u,a),i=R.sizeFromDimension(u,a),s=R.size(l.dims),p=d?R.size(d.dims):0;if(s!==i||d&&p!==i)throw new Error(`Size of X.shape()[axis:] == ${i}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${s} and bias size of ${p}`);let h=[];for(let E=0;E<u.length;++E)E<a?h.push(u[E]):h.push(1);let m=je(i),b=["type","type"],x=[{type:12,data:r},{type:1,data:i},{type:12,data:Math.floor(i/m)},{type:1,data:t.epsilon}];d&&b.push("type");let w=n>1,y=n>2,T=E=>{let P=Ze(e[0].dataType),k=[F("x",e[0].dataType,e[0].dims,m),F("scale",l.dataType,l.dims,m)];d&&k.push(F("bias",d.dataType,d.dims,m)),k.push(ee("output",e[0].dataType,c,m)),w&&k.push(ee("mean_data_output",1,h)),y&&k.push(ee("inv_std_output",1,h));let I=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${E.registerUniforms(I).declareVariables(...k)}
  ${E.mainStart()}
    ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${wl("f32",m)};
    var mean_square_vector = ${wl("f32",m)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Dn(P,m,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${xr("mean_vector",m)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${xr("mean_square_vector",m)} / uniforms.norm_size ${o?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Dn(P,m,"x[j + offset]")};
      let f32scale = ${Dn(P,m,"scale[j]")};
      output[j + offset] = ${k[0].type.value}((f32input ${o?"":"- mean"}) * inv_std_dev * f32scale
        ${d?`+ ${Dn(P,m,"bias[j]")}`:""}
      );
    }

    ${w?"mean_data_output[global_idx] = mean":""};
    ${y?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},S=[{dims:c,dataType:e[0].dataType}];return w&&S.push({dims:h,dataType:1}),y&&S.push({dims:h,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${m};${n};${o}`,inputDependencies:b},getRunData:()=>({outputs:S,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:x}),getShaderSource:T}},Ox=(e,t)=>{Hb(e.inputs),e.compute(Kb(e.inputs,t,e.outputCount))}}),Xb,Ex,LA=C(()=>{"use strict";se(),ad(),sd(),Xb=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Ex=e=>{Xb(e.inputs);let t=zn.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let n=t[t.length-1],o=e.inputs[0].dims[e.inputs[0].dims.length-1];if(n<8&&o<8)e.compute(od(e.inputs,{activation:""},t));else{let u=t[t.length-2],l=R.size(e.inputs[0].dims.slice(0,-2)),d=R.size(e.inputs[1].dims.slice(0,-2));if(l!==1&&u===1&&d===1){let c=e.inputs[0].reshape([1,l,o]),a=e.inputs[1].reshape([1,o,n]),r=[1,l,n],i=[c,a];e.compute(Bo(i,{activation:""},t,r),{inputs:i})}else e.compute(Bo(e.inputs,{activation:""},t))}}}),Zb,Yb,Jb,Ax,Px,jA=C(()=>{"use strict";ae(),se(),Ue(),ue(),Zb=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let n=e[0],o=n.dims.length;if(n.dims[o-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let u=Math.floor((t.k+t.blockSize-1)/t.blockSize),l=t.blockSize/8*t.bits,d=e[1];if(!R.areEqual(d.dims,[t.n,u,l]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let c=e[2].dims;if(R.size(c)!==t.n*u)throw new Error("scales input size error.");if(e.length===4){let a=e[3].dims,r=t.n*(t.bits===8?u:Math.floor((u*t.bits+7)/8));if(R.size(a)!==r)throw new Error("zeroPoints input size error.")}},Yb=(e,t)=>{let n=e[0].dims,o=n.length,u=n[o-2],l=t.k,d=t.n,c=n.slice(0,o-2),a=R.size(c),r=e[1].dims[2]/4,i=e[0].dataType,s=je(t.k),p=je(r),h=je(d),m=c.concat([u,d]),b=u>1&&d/h%2===0?2:1,x=R.size(m)/h/b,w=64,y=[],T=[a,u,l/s],S=R.convertShape(e[1].dims).slice();S.splice(-1,1,r/p),y.push(...ie(T)),y.push(...ie(S)),y.push(...ie(e[2].dims)),e.length===4&&y.push(...ie(R.convertShape(e[3].dims)));let E=[a,u,d/h];y.push(...ie(E));let P=k=>{let I=T.length,M=F("a",e[0].dataType,I,s),j=F("b",12,S.length,p),Z=F("scales",e[2].dataType,e[2].dims.length),V=[M,j,Z],D=e.length===4?F("zero_points",12,e[3].dims.length):void 0;D&&V.push(D);let oe=E.length,$=ee("output",e[0].dataType,oe,h),N=Ze(e[0].dataType),U=(()=>{switch(s){case 1:return`array<${N}, 8>`;case 2:return`mat4x2<${N}>`;case 4:return`mat2x4<${N}>`;default:throw new Error(`${s}-component is not supported.`)}})(),X=Math.floor(32/t.bits),W=Math.floor(X/8),te=()=>{let K="";for(let G=0;G<W;G++){let be=G*t.bits*4,we=be+t.bits;K+=`
          // reuse a data (pass ${G})
            var input_offset${G>0?G:""} = ${G===0?M.indicesToOffset(`${M.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${G>0?G:""}: ${U};
            for (var j${G>0?G:""}: u32 = 0; j${G>0?G:""} < ${8/s}; j${G>0?G:""}++) {
              a_data${G>0?G:""}[j${G>0?G:""}] = ${M.getByOffset(`input_offset${G>0?G:""}`)};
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
            b_quantized_values = ${U}(${Array.from({length:4},(Ve,Pe)=>`${N}(b_value_lower[${Pe}]), ${N}(b_value_upper[${Pe}])`).join(", ")});
            b_dequantized_values = ${s===1?`${U}(${Array.from({length:8},(Ve,Pe)=>`(b_quantized_values[${Pe}] - ${D?`zero_point${ye}`:"zero_point"}) * scale${ye}`).join(", ")});`:`(b_quantized_values - ${U}(${Array(8).fill(`${D?`zero_point${ye}`:"zero_point"}`).join(",")})) * scale${ye};`};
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
            let scale${G} = ${Z.getByOffset("col_index * nBlocksPerCol + block")};
            ${D?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${D.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${G} = ${N}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return K},Q=()=>{let K=`col_index = col * ${h};`;for(let G=0;G<h*b;G++)K+=`
            let b${G}_data = ${j.getByIndices(`${j.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return K+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${U};
            var b_dequantized_values: ${U};`,K};return`
        var<workgroup> workgroup_shared: array<${$.type.value}, ${b*w}>;
        ${k.declareVariables(...V,$)}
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
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${s};${p};${h};${b};${w}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:m,dataType:i}],dispatchGroup:{x},programUniforms:y}),getShaderSource:P}},Jb=(e,t)=>{let n=e[0].dims,o=n.length,u=n[o-2],l=t.k,d=t.n,c=n.slice(0,o-2),a=R.size(c),r=e[1].dims[2]/4,i=e[0].dataType,s=je(t.k),p=je(r),h=c.concat([u,d]),m=128,b=d%8===0?8:d%4===0?4:1,x=m/b,w=Math.floor(32/t.bits),y=x*p*w,T=y/s,S=y/t.blockSize,E=R.size(h)/b,P=[],k=[a,u,l/s],I=R.convertShape(e[1].dims).slice();I.splice(-1,1,r/p),P.push(...ie(k)),P.push(...ie(I)),P.push(...ie(e[2].dims)),e.length===4&&P.push(...ie(R.convertShape(e[3].dims)));let M=[a,u,d];P.push(...ie(M));let j=Z=>{let V=k.length,D=F("a",e[0].dataType,V,s),oe=F("b",12,I.length,p),$=F("scales",e[2].dataType,e[2].dims.length),N=[D,oe,$],U=e.length===4?F("zero_points",12,e[3].dims.length):void 0;U&&N.push(U);let X=M.length,W=ee("output",e[0].dataType,X),te=Ze(e[0].dataType),L=()=>{switch(s){case 1:return`
          let a_data0 = vec4<${te}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${te}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${te}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${te}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${s}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${D.type.value}, ${T}>;
        var<workgroup> inter_results: array<array<${W.type.value}, ${x}>, ${b}>;
        ${Z.declareVariables(...N,W)}
        ${Z.mainStart([x,b,1])}
          let output_indices = ${W.offsetToIndices(`workgroup_index * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${S} + 1;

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
            let block = tile * ${S} + local_id.x;
            ${U?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${U.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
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
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${s};${p};${x};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:h,dataType:i}],dispatchGroup:{x:E},programUniforms:P}),getShaderSource:j}},Ax=(e,t)=>{Zb(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Jb(e.inputs,t)):e.compute(Yb(e.inputs,t))},Px=e=>Se(e)}),Qb,ey,ty,ry,ny,iy,oy,ay,kx,UA=C(()=>{"use strict";ae(),se(),ue(),Qb=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},ey=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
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
      `},ty=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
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
          `},ry=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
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
          `},ny=(e,t,n)=>{let o="";for(let u=t-1;u>=0;--u)o+=`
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
          `},iy=(e,t,n)=>{switch(n.mode){case 0:return ey(e,t,n.pads.length);case 1:return ty(e,t,n.pads.length);case 2:return ry(e,t,n.pads.length);case 3:return ny(e,t,n.pads.length);default:throw new Error("Invalid mode")}},oy=(e,t)=>{let n=R.padShape(e[0].dims.slice(),t.pads),o=e[0].dims,u=R.size(n),l=[{type:12,data:u},{type:6,data:t.pads}],d=e.length>=3&&e[2].data;t.mode===0&&l.push({type:d?e[2].dataType:1,data:t.value}),l.push(...ie(e[0].dims,n));let c=["rank"],a=r=>{let i=ee("output",e[0].dataType,n.length),s=F("x",e[0].dataType,o.length),p=s.type.value,h=iy(i,o.length,t),m=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&m.push({name:"constant_value",type:d?p:"f32"}),`
            ${r.registerUniforms(m).declareVariables(s,i)}
            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${i.offsetToIndices("global_idx")};

            var value = ${p}(0);
            ${h}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${d}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(R.size(n)/64)},programUniforms:l}),getShaderSource:a}},ay=(e,t)=>{if(e.length>1){let n=e[1].getBigInt64Array(),o=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,u=e[0].dims.length,l=new Int32Array(2*u).fill(0);if(e.length>=4){let c=e[3].getBigInt64Array();for(let a=0;a<c.length;a++)l[Number(c[a])]=Number(n[a]),l[Number(c[a])+u]=Number(n[a+c.length])}else n.forEach((c,a)=>l[Number(a)]=Number(c));let d=[];return l.forEach(c=>d.push(c)),{mode:t.mode,value:o,pads:d}}else return t},kx=(e,t)=>{Qb(e.inputs);let n=ay(e.inputs,t);e.compute(oy(e.inputs,n),{inputs:[0]})}}),pi,du,cu,pu,hu,sy,uy,fu,mu,Dx,Cx,gu,Nx,zx,bu,Rx,Mx,Fx,Bx,VA=C(()=>{"use strict";rt(),ae(),se(),ue(),pi=e=>{if(le.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},du=(e,t,n)=>{let o=t.format==="NHWC",u=e.dims.slice();o&&u.splice(1,0,u.pop());let l=Object.hasOwnProperty.call(t,"dilations"),d=t.kernelShape.slice(),c=t.strides.slice(),a=l?t.dilations.slice():[],r=t.pads.slice();Mo.adjustPoolAttributes(n,u,d,c,a,r);let i=Mo.computePoolOutputShape(n,u,c,a,d,r,t.autoPad,t.ceilMode),s=Object.assign({},t);l?Object.assign(s,{kernelShape:d,strides:c,pads:r,dilations:a,cacheKey:t.cacheKey}):Object.assign(s,{kernelShape:d,strides:c,pads:r,cacheKey:t.cacheKey});let p=i.slice();return p.push(p.splice(1,1)[0]),[s,o?p:i]},cu=(e,t)=>{let n=t.format==="NHWC",o=R.size(e),u=R.size(t.kernelShape),l=[{type:12,data:o},{type:12,data:u}],d=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let c=t.kernelShape[t.kernelShape.length-1],a=t.strides[t.strides.length-1],r=t.pads[t.pads.length/2-1],i=t.pads[t.pads.length-1],s=!!(r+i);l.push({type:12,data:c},{type:12,data:a},{type:12,data:r},{type:12,data:i}),d.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let p=!1;if(t.kernelShape.length===2){let h=t.kernelShape[t.kernelShape.length-2],m=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];p=!!(b+x),l.push({type:12,data:h},{type:12,data:m},{type:12,data:b},{type:12,data:x}),d.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[l,d,!0,s,p]}else{if(n)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let c=R.computeStrides(t.kernelShape);l.push({type:12,data:c},{type:12,data:t.pads},{type:12,data:t.strides}),d.push({name:"kernelStrides",type:"u32",length:c.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let a=t.pads.reduce((r,i)=>r+i);return[l,d,!!a,!1,!1]}},pu=(e,t,n,o,u,l,d,c,a,r,i,s)=>{let p=u.format==="NHWC",h=t.type.value,m=ee("output",t.type.tensor,o);if(u.kernelShape.length<=2){let b="",x="",w="",y=n-(p?2:1);if(i?b=`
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
            }`}},hu=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,sy=e=>`${hu(e)};${e.countIncludePad}`,uy=e=>`${hu(e)};${e.storageOrder};${e.dilations}`,fu=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),mu=(e,t,n,o)=>{let[u,l]=du(t,o,n),d=F("x",t.dataType,t.dims.length),c=d.type.value,a="value += x_val;",r="";u.countIncludePad?r+=`value /= ${c}(uniforms.kernelSize);`:r+=`value /= ${c}(i32(uniforms.kernelSize) - pad);`;let[i,s,p,h,m]=cu(l,u);i.push(...ie(t.dims,l));let b=["rank"];return{name:e,shaderCache:{hint:`${o.cacheKey};${p};${h};${m}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(R.size(l)/64)},programUniforms:i}),getShaderSource:x=>pu(x,d,t.dims.length,l.length,u,a,r,0,s,p,h,m)}},Dx=e=>{let t=e.count_include_pad!==0,n=fu(e);if(n.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let o={countIncludePad:t,...n,cacheKey:""};return{...o,cacheKey:sy(o)}},Cx=(e,t)=>{pi(e.inputs),e.compute(mu("AveragePool",e.inputs[0],!1,t))},gu={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Nx=e=>{let t=e.format;return{format:t,...gu,cacheKey:t}},zx=(e,t)=>{pi(e.inputs),e.compute(mu("GlobalAveragePool",e.inputs[0],!0,t))},bu=(e,t,n,o)=>{let[u,l]=du(t,o,n),d=`
      value = max(x_val, value);
    `,c="",a=F("x",t.dataType,t.dims.length),r=["rank"],[i,s,p,h,m]=cu(l,u);return i.push(...ie(t.dims,l)),{name:e,shaderCache:{hint:`${o.cacheKey};${p};${h};${m}`,inputDependencies:r},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(R.size(l)/64)},programUniforms:i}),getShaderSource:b=>pu(b,a,t.dims.length,l.length,u,d,c,t.dataType===10?-65504:-1e5,s,p,h,m)}},Rx=(e,t)=>{pi(e.inputs),e.compute(bu("MaxPool",e.inputs[0],!1,t))},Mx=e=>{let t=e.storage_order,n=e.dilations,o=fu(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(o.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let u={storageOrder:t,dilations:n,...o,cacheKey:""};return{...u,cacheKey:uy(u)}},Fx=e=>{let t=e.format;return{format:t,...gu,cacheKey:t}},Bx=(e,t)=>{pi(e.inputs),e.compute(bu("GlobalMaxPool",e.inputs[0],!0,t))}}),ly,dy,Lx,jx,qA=C(()=>{"use strict";ae(),se(),Ue(),ue(),ly=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((n,o)=>n===e[2].dims[o]).reduce((n,o)=>n&&o,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((u,l)=>l===t.axis||u===e[0].dims[l]).reduce((u,l)=>u&&l,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let n=e[0].dims[t.axis],o=e[1].dims[t.axis];if(t.blockSize<Math.ceil(n/o)||t.blockSize>Math.ceil(n/(o-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},dy=(e,t)=>{let n=R.normalizeAxis(t.axis,e[0].dims.length),o=e[0].dataType,u=o===3,l=e[0].dims,d=e[1].dataType,c=R.size(l),a=o===3||o===2,r=a?[Math.ceil(R.size(e[0].dims)/4)]:e[0].dims,i=e[1].dims,s=e.length>2?e[2]:void 0,p=s?a?[Math.ceil(R.size(s.dims)/4)]:s.dims:void 0,h=i.length===0||i.length===1&&i[0]===1,m=h===!1&&i.length===1,b=je(c),x=h&&(!a||b===4),w=x?b:1,y=x&&!a?b:1,T=F("input",a?12:o,r.length,y),S=F("scale",d,i.length),E=s?F("zero_point",a?12:o,p.length):void 0,P=ee("output",d,l.length,w),k=[T,S];E&&k.push(E);let I=[r,i];s&&I.push(p);let M=[{type:12,data:c/w},{type:12,data:n},{type:12,data:t.blockSize},...ie(...I,l)],j=Z=>{let V=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${Z.registerUniforms(V).declareVariables(...k,P)}
      ${Z.mainStart()}
          ${Z.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${P.offsetToIndices("global_idx")};

          // Set input x
          ${a?`
            let input = ${T.getByOffset("global_idx / 4")};
            let x_vec = ${u?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${w===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${T.getByOffset("global_idx")};`};

          // Set scale input
          ${h?`let scale_value= ${S.getByOffset("0")}`:m?`
            let scale_index = ${P.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${S.getByOffset("scale_index")};`:`
            var scale_indices: ${S.type.indices} = output_indices;
            let index = ${S.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${S.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${S.getByIndices("scale_indices")};`};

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
                let zero_point_offset = ${S.indicesToOffset("scale_indices")};
                let zero_point_input = ${E.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${E.getByIndices("scale_indices")};`:`let zero_point_value = ${a?u?"i32":"u32":T.type.value}(0);`};
      // Compute and write output
      ${P.setByOffset("global_idx",`${P.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:E?["rank","rank","rank"]:["rank","rank"]},getShaderSource:j,getRunData:()=>({outputs:[{dims:l,dataType:d}],dispatchGroup:{x:Math.ceil(c/w/64),y:1,z:1},programUniforms:M})}},Lx=(e,t)=>{ly(e.inputs,t),e.compute(dy(e.inputs,t))},jx=e=>Se({axis:e.axis,blockSize:e.blockSize})}),cy,py,Ux,GA=C(()=>{"use strict";rt(),ae(),ue(),cy=(e,t,n)=>{let o=e===t,u=e<t&&n<0,l=e>t&&n>0;if(o||u||l)throw new Error("Range these inputs' contents are invalid.")},py=(e,t,n,o)=>{let u=Math.abs(Math.ceil((t-e)/n)),l=[u],d=u,c=[{type:12,data:d},{type:o,data:e},{type:o,data:n},...ie(l)],a=r=>{let i=ee("output",o,l.length),s=i.type.value,p=[{name:"outputSize",type:"u32"},{name:"start",type:s},{name:"delta",type:s}];return`
        ${r.registerUniforms(p).declareVariables(i)}
        ${r.mainStart()}
        ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${s}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${o}`},getShaderSource:a,getRunData:()=>({outputs:[{dims:l,dataType:o}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c})}},Ux=e=>{let t=0,n=0,o=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],n=e.inputs[1].getInt32Array()[0],o=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],n=e.inputs[1].getFloat32Array()[0],o=e.inputs[2].getFloat32Array()[0]),le.webgpu.validateInputContent&&cy(t,n,o),e.compute(py(t,n,o,e.inputs[0].dataType),{inputs:[]})}}),hy,fy,Vx,qx,WA=C(()=>{"use strict";ae(),se(),Ue(),ue(),hy=(e,t,n,o)=>{if(e!=="none"&&o!=="i32"&&o!=="u32"&&o!=="f32")throw new Error(`Input ${o} is not supported with reduction ${e}.`);let u=`{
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
                ${u}max(bitcast<f32>(oldValue), (${n}))${l}`;case"min":return o==="i32"||o==="u32"?`atomicMin(&${t}, bitcast<${o}>(${n}));`:`${u}min(bitcast<${o}>(oldValue), (${n}))${l}`;case"mul":return`${u}(bitcast<${o}>(oldValue) * (${n}))${l}`;default:throw new Error(`Reduction ${e} is not supported.`)}},fy=(e,t)=>{let n=e[0].dims,o=e[1].dims,u=n,l=1,d=Math.ceil(R.sizeToDimension(o,o.length-1)/l),c=o[o.length-1],a=R.sizeFromDimension(n,c),r=[{type:12,data:d},{type:12,data:c},{type:12,data:a},...ie(e[1].dims,e[2].dims,u)],i=s=>{let p=F("indices",e[1].dataType,e[1].dims.length),h=F("updates",e[2].dataType,e[2].dims.length,l),m=t.reduction!=="none"&&t.reduction!==""?mv("output",e[0].dataType,u.length):ee("output",e[0].dataType,u.length,l);return`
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
    ${hy(t.reduction,"output[data_offset + i]","value",m.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:r}),getShaderSource:i}},Vx=e=>Se({reduction:e.reduction}),qx=(e,t)=>{e.compute(fy(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),my,gy,by,yu,yy,_y,wy,vy,xy,$y,Ty,Sy,_u,Iy,Oy,Ey,Ay,Py,Gx,Wx,HA=C(()=>{"use strict";ae(),se(),Ue(),ue(),my=(e,t)=>{if(e.every(n=>n>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},gy=(e,t,n)=>{t.every(u=>u>=0&&u<n||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let o=new Array(n).fill(1);return t.forEach((u,l)=>o[u]=e[l]),o},by=(e,t,n,o,u,l)=>{let[d,c,a]=n>10?[1,2,3]:[-1,e.length>1?1:-1,-1],r=e[0].dims.length;if(d>0&&e.length>d&&e[d].dims.length>0)e[d].getFloat32Array().forEach(i=>l.push(i));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(c>0&&e.length>c&&e[c].dims.length===1&&e[c].dims[0]>0){if(e[c].getFloat32Array().forEach(i=>o.push(i)),o.length!==0&&o.length!==r&&n>=18&&o.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");my(o,t),t.axes.length>0&&gy(o,t.axes,r).forEach((i,s)=>o[s]=i)}if(a>0&&e.length>a&&e[a].dims.length===1&&e[a].dims[0]>0&&(e[a].getBigInt64Array().forEach(i=>u.push(Number(i))),u.length!==0&&u.length!==r&&n>=18&&u.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(o.length!==0&&o.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(u.length!==0&&u.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof o<"u"&&typeof u<"u"&&o.length>0&&u.length>r)throw new Error("Resize requires only of scales or sizes to be specified")},yu=(e,t,n,o)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${o}(big / (${n}));
  let fract = ${o}(big % (${n})) / ${o}(${n});
  return whole + fract;
`,yy=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${yu("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${yu("xResized","lengthOriginal - 1","lengthResized - 1",t)}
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
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",_y=(e,t,n)=>`fn getNearestPixelFromOriginal(xOriginal: ${n}, isDownSample: bool) -> ${n} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",wy=(e,t,n)=>{let o=new Array(n).fill(0).concat(new Array(n).fill(1)),u=e.length===0?o:e.slice();return t.length>0?(t.forEach((l,d)=>{o[l]=u[d],o[d+n]=u[t.length+d]}),o):u},vy=(e,t,n,o)=>{let u=[];if(n.length>0)if(o.length>0){if(e.forEach(l=>u.push(l)),Math.max(...o)>e.length)throw new Error("axes is out of bound");o.forEach((l,d)=>u[l]=n[d])}else n.forEach(l=>u.push(l));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");u=e.map((l,d)=>Math.round(l*t[d]))}return u},xy=(e,t,n)=>{let o=(()=>{switch(n.keepAspectRatioPolicy){case"not_larger":return n.axes.length>0?Math.min(...n.axes.map(l=>t[l]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return n.axes.length>0?Math.max(...n.axes.map(l=>t[l]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let u=e.slice();return n.axes.length>0?(n.axes.forEach(l=>t[l]=o),n.axes.forEach(l=>u[l]=Math.round(e[l]*t[l]))):(t.fill(o,0,t.length),u.forEach((l,d)=>u[d]=Math.round(l*t[d]))),u},$y=(e,t,n,o,u)=>`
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
    }`,Ty=(e,t,n,o,u,l,d)=>`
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
    }`,Sy=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${re("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,_u=(e,t,n,o)=>e.rank>o?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",n,"batch")};
`:"",Iy=(e,t,n,o,u)=>{let[l,d,c,a]=n.length===2?[-1,0,1,-1]:[0,2,3,1],r=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${r} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",d,`max(0, min(row, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",c,`max(0, min(col, ${n[c]} - 1))`)};
      ${_u(e,a,l,2)}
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
    }`},Oy=(e,t,n,o,u,l,d,c,a,r)=>{let i=n.length===2,s=!0,[p,h]=i?[0,1]:s?[2,3]:[1,2],m=e.type.value,b=x=>{let w=x===p?"row":"col";return`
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
    `},Ey=(e,t,n,o,u)=>{let[l,d,c,a,r]=n.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],i=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${i} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",d,`max(0, min(depth, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",c,`max(0, min(height, ${n[c]} - 1))`)};
      ${e.indicesSet("input_indices",a,`max(0, min(width, ${n[a]} - 1))`)};
      ${_u(e,r,l,3)}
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
    }`},Ay=(e,t,n,o,u,l)=>{let d=e.dims,c=wy(l,t.axes,d.length),a=vy(d,o,u,t.axes),r=o.slice();o.length===0&&(r=d.map((y,T)=>y===0?1:a[T]/y),t.keepAspectRatioPolicy!=="stretch"&&(a=xy(d,r,t)));let i=ee("output",e.dataType,a.length),s=F("input",e.dataType,d.length),p=R.size(a),h=d.length===a.length&&d.every((y,T)=>y===a[T]),m=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,x=s.type.value,w=y=>`
      ${h?"":`
      ${yy(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Sy(s,d)};
              ${_y(t.nearestMode,n,x)};
              ${Ty(s,i,d,a,r.length,c.length,m)};
              `;case"linear":return`
              ${$y(i,d,a,r.length,c.length)};
              ${(()=>{if(d.length===2||d.length===4)return`${Iy(s,i,d,m,b)}`;if(d.length===3||d.length===5)return`${Ey(s,i,d,m,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(d.length===2||d.length===4)return`${Oy(s,i,d,a,r,c,t.cubicCoeffA,m,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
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
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${n}|${r.length>0?t.mode==="cubic"?r:r.length:""}|${u.length>0?u:""}|${c.length>0?c:""}|${h}|${t.mode==="nearest"?d.length:d}`,inputDependencies:["rank"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:[{type:12,data:p},{type:1,data:r},{type:1,data:c},...ie(d,a)]})}},Py=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},Gx=(e,t)=>{let n=[],o=[],u=[],l=Py(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");by(e.inputs,t,l,n,o,u),e.compute(Ay(e.inputs[0],t,l,n,o,u),{inputs:[0]})},Wx=e=>{let t=e.antialias,n=e.axes,o=e.coordinateTransformMode,u=e.cubicCoeffA,l=e.excludeOutside!==0,d=e.extrapolationValue,c=e.keepAspectRatioPolicy,a=e.mode,r=e.nearestMode===""?"simple":e.nearestMode;return Se({antialias:t,axes:n,coordinateTransformMode:o,cubicCoeffA:u,excludeOutside:l,extrapolationValue:d,keepAspectRatioPolicy:c,mode:a,nearestMode:r})}}),ky,Dy,Hx,KA=C(()=>{"use strict";ae(),se(),ue(),ky=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],n=e[1],o=e[2];if(t.dataType!==n.dataType||t.dataType!==o.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(n.dims.length!==3&&n.dims.length!==2)throw new Error("Skip must be 2D or 3D");let u=t.dims[t.dims.length-1],l=t.dims[t.dims.length-2];if(n.dims[n.dims.length-1]!==u)throw new Error("Skip must have the same hidden size as input");if(n.dims[n.dims.length-2]!==l)throw new Error("Skip must have the same sequence length as input");if(o.dims.length!==1)throw new Error("Gamma must be 1D");if(o.dims[o.dims.length-1]!==u)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let d=e[3];if(d.dims.length!==1)throw new Error("Beta must be 1D");if(d.dims[d.dims.length-1]!==u)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let d=e[4];if(d.dims.length!==1)throw new Error("Bias must be 1D");if(d.dims[d.dims.length-1]!==u)throw new Error("Bias must have the same hidden size as input")}},Dy=(e,t,n,o)=>{let u=t.simplified,l=e[0].dims,d=R.size(l),c=l,a=d,r=l.slice(-1)[0],i=o?l.slice(0,-1).concat(1):[],s=!u&&e.length>3,p=e.length>4,h=o&&n>1,m=o&&n>2,b=n>3,x=64,w=je(r),y=[{type:12,data:a},{type:12,data:w},{type:12,data:r},{type:1,data:t.epsilon}],T=E=>{let P=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],k=[F("x",e[0].dataType,e[0].dims,w),F("skip",e[1].dataType,e[1].dims,w),F("gamma",e[2].dataType,e[2].dims,w)];s&&k.push(F("beta",e[3].dataType,e[3].dims,w)),p&&k.push(F("bias",e[4].dataType,e[4].dims,w)),k.push(ee("output",e[0].dataType,c,w)),h&&k.push(ee("mean_output",1,i)),m&&k.push(ee("inv_std_output",1,i)),b&&k.push(ee("input_skip_bias_sum",e[0].dataType,c,w));let I=Ze(e[0].dataType),M=Ze(1,w);return`

      ${E.registerUniforms(P).declareVariables(...k)}
      var<workgroup> sum_shared : array<${M}, ${x}>;
      var<workgroup> sum_squared_shared : array<${M}, ${x}>;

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
          let bias_value = ${p?"bias[offset1d + i]":I+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${b?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Dn(I,w,"value")};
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
        let mean = ${xr("sum",w)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${xr("square_sum",w)} / f32(uniforms.hidden_size) ${u?"":"- mean * mean"} + uniforms.epsilon);
        ${h?"mean_output[global_idx] = mean;":""}
        ${m?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${u?"":`- ${I}(mean)`}) *
            ${I}(inv_std_dev) * gamma[offset1d + i]
            ${s?"+ beta[offset1d + i]":""};
        }
      }`},S=[{dims:c,dataType:e[0].dataType}];return n>1&&S.push({dims:i,dataType:1}),n>2&&S.push({dims:i,dataType:1}),n>3&&S.push({dims:l,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${w};${h};${m};${b}`,inputDependencies:e.map((E,P)=>"type")},getShaderSource:T,getRunData:()=>({outputs:S,dispatchGroup:{x:Math.ceil(a/r)},programUniforms:y})}},Hx=(e,t)=>{ky(e.inputs);let n=[0];e.outputCount>1&&n.push(-3),e.outputCount>2&&n.push(-3),e.outputCount>3&&n.push(3),e.compute(Dy(e.inputs,t,e.outputCount,!1),{outputs:n})}}),Cy,hi,Ny,wu,zy,Ry,Kx,Xx,XA=C(()=>{"use strict";ae(),se(),Ue(),ue(),Cy=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((n,o)=>{if(e[o+1].dataType!==6&&e[o+1].dataType!==7)throw new Error(`Input ${o} must be an array of int32 or int64`)})},hi=(e,t)=>{let n=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(o=>n.push(Number(o)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(o=>n.push(Number(o)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return n},Ny=(e,t)=>{if(e.length>1){let n=hi(e,1),o=hi(e,2),u=hi(e,3);return u.length===0&&(u=[...Array(e[0].dims.length).keys()]),Se({starts:n,ends:o,axes:u})}else return t},wu=(e,t,n,o,u)=>{let l=e;return e<0&&(l+=n[o[t]]),u[t]<0?Math.max(0,Math.min(l,n[o[t]]-1)):Math.max(0,Math.min(l,n[o[t]]))},zy=(e,t,n)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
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
      }`,Ry=(e,t)=>{let n=e[0].dims,o=R.size(n),u=t.axes.length>0?R.normalizeAxes(t.axes,n.length):[...Array(n.length).keys()],l=hi(e,4);l.forEach(w=>w!==0||(()=>{throw new Error("step cannot be 0")})),l.length===0&&(l=Array(u.length).fill(1));let d=t.starts.map((w,y)=>wu(w,y,n,u,l)),c=t.ends.map((w,y)=>wu(w,y,n,u,l));if(u.length!==d.length||u.length!==c.length)throw new Error("start, ends and axes should have the same number of elements");if(u.length!==n.length)for(let w=0;w<n.length;++w)u.includes(w)||(d.splice(w,0,0),c.splice(w,0,n[w]),l.splice(w,0,1));let a=l.map(w=>Math.sign(w));l.forEach((w,y,T)=>{if(w<0){let S=(c[y]-d[y])/w,E=d[y],P=E+S*l[y];d[y]=P,c[y]=E,T[y]=-w}});let r=n.slice(0);u.forEach((w,y)=>{r[w]=Math.ceil((c[w]-d[w])/l[w])});let i={dims:r,dataType:e[0].dataType},s=ee("output",e[0].dataType,r.length),p=F("input",e[0].dataType,e[0].dims.length),h=R.size(r),m=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:d.length},{name:"signs",type:"i32",length:a.length},{name:"steps",type:"u32",length:l.length}],b=[{type:12,data:h},{type:12,data:d},{type:6,data:a},{type:12,data:l},...ie(e[0].dims,r)],x=w=>`
      ${w.registerUniforms(m).declareVariables(p,s)}
        ${zy(p,s,n)}
        ${w.mainStart()}
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${s.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${s.setByOffset("global_idx",p.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${a.length}_${d.length}_${l.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[i],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:b})}},Kx=(e,t)=>{Cy(e.inputs,t);let n=Ny(e.inputs,t);e.compute(Ry(e.inputs,n),{inputs:[0]})},Xx=e=>{let t=e.starts,n=e.ends,o=e.axes;return Se({starts:t,ends:n,axes:o})}}),My,Fy,Zx,Yx,ZA=C(()=>{"use strict";ae(),se(),Ue(),Tr(),ue(),My=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Fy=(e,t)=>{let n=e.inputs[0],o=n.dims,u=R.size(o),l=o.length,d=R.normalizeAxis(t.axis,l),c=d<o.length-1,a,r=[];c?(r=Array.from({length:l},(k,I)=>I),r[d]=l-1,r[l-1]=d,a=e.compute(mt(n,r),{inputs:[n],outputs:[-1]})[0]):a=n;let i=a.dims,s=i[l-1],p=u/s,h=je(s),m=s/h,b=64;p===1&&(b=256);let x=(k,I)=>I===4?`max(max(${k}.x, ${k}.y), max(${k}.z, ${k}.w))`:I===2?`max(${k}.x, ${k}.y)`:I===3?`max(max(${k}.x, ${k}.y), ${k}.z)`:k,w=F("x",a.dataType,a.dims,h),y=ee("result",a.dataType,a.dims,h),T=w.type.value,S=Ze(a.dataType)==="f32"?`var threadMax = ${T}(-3.4028234663852886e+38f);`:`var threadMax = ${T}(-65504.0h);`,E=k=>`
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
        ${S}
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
          rowSumShared = ${T}(${xr("threadShared[0]",h)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${T}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,P=e.compute({name:"Softmax",shaderCache:{hint:`${h};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:i,dataType:a.dataType}],dispatchGroup:{x:p},programUniforms:[{type:6,data:m}]}),getShaderSource:E},{inputs:[a],outputs:[c?-1:0]})[0];c&&e.compute(mt(P,r),{inputs:[P]})},Zx=(e,t)=>{My(e.inputs),Fy(e,t)},Yx=e=>Se({axis:e.axis})}),vu,By,Ly,jy,Jx,YA=C(()=>{"use strict";ae(),se(),ue(),vu=e=>Array.from(e.getBigInt64Array(),Number),By=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(vu(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Ly=(e,t)=>{let n=[];for(let o=0;o<e.length;++o)n.push(e[o]*t[o]);return n},jy=(e,t)=>{let n=e[0].dims,o=t??vu(e[1]),u=Ly(n,o),l=R.size(u),d=e[0].dataType,c=F("input",d,n.length),a=ee("output",d,u.length),r=i=>`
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
    }`;return{name:"Tile",shaderCache:{hint:`${o}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:[{type:12,data:l},...ie(e[0].dims,u)]}),getShaderSource:r}},Jx=e=>{By(e.inputs),e.compute(jy(e.inputs),{inputs:[0]})}}),Uy,Vy,Qx,JA=C(()=>{"use strict";ae(),se(),ue(),Uy=(e,t,n,o,u)=>{let l=ee("output_data",u,n.length,4),d=F("a_data",t[1].dataType,t[1].dims.length,4),c=F("b_data",t[2].dataType,t[2].dims.length,4),a=F("c_data",t[0].dataType,t[0].dims.length,4),r,i=(s,p,h)=>`select(${p}, ${s}, ${h})`;if(!o)r=l.setByOffset("global_idx",i(d.getByOffset("global_idx"),c.getByOffset("global_idx"),a.getByOffset("global_idx")));else{let s=(p,h,m="")=>{let b=`a_data[index_a${h}][component_a${h}]`,x=`b_data[index_b${h}][component_b${h}]`,w=`bool(c_data[index_c${h}] & (0xffu << (component_c${h} * 8)))`;return`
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
      }`},Vy=e=>{let t=e[1].dims,n=e[2].dims,o=e[0].dims,u=e[1].dataType,l=!(R.areEqual(t,n)&&R.areEqual(n,o)),d=t,c=R.size(t);if(l){let r=zn.calcShape(zn.calcShape(t,n,!1),o,!1);if(!r)throw new Error("Can't perform where op on the given tensors");d=r,c=R.size(d)}let a=Math.ceil(c/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:r=>Uy(r,e,d,l,u),getRunData:()=>({outputs:[{dims:d,dataType:u}],dispatchGroup:{x:Math.ceil(c/64/4)},programUniforms:[{type:12,data:a},...ie(o,t,n,d)]})}},Qx=e=>{e.compute(Vy(e.inputs))}}),e$,QA=C(()=>{"use strict";pA(),td(),hA(),fA(),mA(),gA(),bA(),xA(),TA(),SA(),IA(),OA(),EA(),AA(),PA(),kA(),DA(),CA(),NA(),zA(),RA(),MA(),FA(),BA(),LA(),jA(),_x(),UA(),VA(),qA(),GA(),WA(),ed(),HA(),Tx(),KA(),XA(),ZA(),xx(),YA(),Tr(),rd(),JA(),e$=new Map([["Abs",[qv]],["Acos",[Gv]],["Acosh",[Wv]],["Add",[O2]],["ArgMax",[Lv,xl]],["ArgMin",[Bv,xl]],["Asin",[Hv]],["Asinh",[Kv]],["Atan",[Xv]],["Atanh",[Zv]],["Attention",[jv]],["AveragePool",[Cx,Dx]],["BatchNormalization",[Uv]],["BiasAdd",[Vv]],["BiasSplitGelu",[I2]],["Cast",[Jv,Yv]],["Ceil",[e2]],["Clip",[Qv]],["Concat",[M2,F2]],["Conv",[El,Ol]],["ConvTranspose",[K2,H2]],["Cos",[t2]],["Cosh",[r2]],["CumSum",[X2,Z2]],["DepthToSpace",[Y2,J2]],["DequantizeLinear",[Lx,jx]],["DFT",[Q2,ex]],["Div",[E2]],["Einsum",[tx,rx]],["Elu",[n2,xi]],["Equal",[A2]],["Erf",[i2]],["Exp",[o2]],["Expand",[nx]],["FastGelu",[ix]],["Floor",[a2]],["FusedConv",[El,Ol]],["Gather",[ax,ox]],["GatherElements",[px,cx]],["GatherBlockQuantized",[lx,dx]],["GatherND",[sx,ux]],["Gelu",[s2]],["Gemm",[fx,hx]],["GlobalAveragePool",[zx,Nx]],["GlobalMaxPool",[Bx,Fx]],["Greater",[C2]],["GreaterOrEqual",[z2]],["GridSample",[mx,gx]],["GroupQueryAttention",[Sx]],["HardSigmoid",[m2,f2]],["HardSwish",[g2]],["InstanceNormalization",[Ix]],["LayerNormalization",[Ox]],["LeakyRelu",[u2,xi]],["Less",[N2]],["LessOrEqual",[R2]],["Log",[T2]],["MatMul",[Ex]],["MatMulNBits",[Ax,Px]],["MaxPool",[Rx,Mx]],["Mul",[P2]],["MultiHeadAttention",[yx,bx]],["Neg",[d2]],["Not",[l2]],["Pad",[kx]],["Pow",[k2]],["QuickGelu",[S2,xi]],["Range",[Ux]],["Reciprocal",[c2]],["ReduceMin",[Nv]],["ReduceMean",[Av]],["ReduceMax",[Cv]],["ReduceSum",[Rv]],["ReduceProd",[zv]],["ReduceL1",[Pv]],["ReduceL2",[kv]],["ReduceLogSum",[Fv]],["ReduceLogSumExp",[Dv]],["ReduceSumSquare",[Mv]],["Relu",[p2]],["Resize",[Gx,Wx]],["RotaryEmbedding",[$x]],["ScatterND",[qx,Vx]],["Sigmoid",[h2]],["Sin",[b2]],["Sinh",[y2]],["Slice",[Kx,Xx]],["SkipLayerNormalization",[Hx]],["Split",[wx,vx]],["Sqrt",[_2]],["Softmax",[Zx,Yx]],["Sub",[D2]],["Tan",[w2]],["Tanh",[v2]],["ThresholdedRelu",[$2,xi]],["Tile",[Jx]],["Transpose",[bv,yv]],["Where",[Qx]]])}),t$,eP=C(()=>{"use strict";rt(),tr(),ue(),t$=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n,o,u){Vt(e.programInfo.name);let l=this.backend.device,d=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let c=[];for(let r of t)c.push({binding:c.length,resource:{buffer:r.buffer}});for(let r of n)c.push({binding:c.length,resource:{buffer:r.buffer}});u&&c.push({binding:c.length,resource:u});let a=l.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:c,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let r={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:a,dispatchGroup:o};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(r)}d.setPipeline(e.computePipeline),d.setBindGroup(0,a),d.dispatchWorkgroups(...o),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Ct(e.programInfo.name)}dispose(){}build(e,t){Vt(e.name);let n=this.backend.device,o=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(r=>{n.features.has(r.feature)&&o.push(`enable ${r.extension};`)});let u=gv(t,this.backend.device.limits),l=e.getShaderSource(u),d=`${o.join(`
`)}
${u.additionalImplementations}
${l}`,c=n.createShaderModule({code:d,label:e.name});ve("verbose",()=>`[WebGPU] ${e.name} shader code: ${d}`);let a=n.createComputePipeline({compute:{module:c,entryPoint:"main"},layout:"auto",label:e.name});return Ct(e.name),{programInfo:e,computePipeline:a,uniformVariablesInfo:u.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,n=typeof e=="number"?1:e.y||1,o=typeof e=="number"?1:e.z||1,u=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=u&&n<=u&&o<=u)return[t,n,o];let l=t*n*o,d=Math.ceil(Math.sqrt(l));if(d>u){if(d=Math.ceil(Math.cbrt(l)),d>u)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[d,d,d]}else return[d,d,1]}}}),r$={};pn(r$,{WebGpuBackend:()=>n$});var qy,Gy,Wy,n$,tP=C(()=>{"use strict";rt(),ae(),tr(),cv(),dA(),QA(),eP(),qy=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let n=[];for(let o=0;o<e.length;++o){let u=e[o].dataType;switch(t[o]){case"none":{n.push("");break}case"type":{n.push(`${u}`);break}case"rank":{let l=e[o].dims.length;n.push(`${u};${l}`);break}case"dims":{let l=e[o].dims.join(",");n.push(`${u};${l}`);break}default:throw new Error(`unsupported input dependency: ${t[o]}`)}}return n.join("|")},Gy=(e,t,n)=>{let o=e.name;return e.shaderCache?.hint&&(o+="["+e.shaderCache.hint+"]"),o+=":"+n+`:${qy(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,o},Wy=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},n$=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let n=[],o={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:n},u=c=>t.features.has(c)&&n.push(c)&&!0;u("chromium-experimental-timestamp-query-inside-passes")||u("timestamp-query"),u("shader-f16"),u("subgroups"),this.device=await t.requestDevice(o);let l=t,d=t.info??(typeof l.requestAdapterInfo=="function"?await l.requestAdapterInfo():void 0);this.adapterInfo=new Wy(d),this.gpuDataManager=fv(this),this.programManager=new t$(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Zl(e.logLevel,!!e.debug),this.device.onuncapturederror=c=>{c.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${c.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Vt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),n=this.pendingQueries.get(e);for(let o=0;o<t.length/2;o++){let u=n[o],l=u.kernelId,d=this.kernels.get(l),c=d.kernelType,a=d.kernelName,r=u.programName,i=u.inputTensorViews,s=u.outputTensorViews,p=t[o*2],h=t[o*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=p);let m=Number(p-this.queryTimeBase),b=Number(h-this.queryTimeBase);if(!Number.isSafeInteger(m)||!Number.isSafeInteger(b))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:i.map(x=>({dims:x.dims,dataType:Qt(x.dataType)})),outputsMetadata:s.map(x=>({dims:x.dims,dataType:Qt(x.dataType)})),kernelId:l,kernelType:c,kernelName:a,programName:r,startTime:m,endTime:b});else{let x="";i.forEach((y,T)=>{x+=`input[${T}]: [${y.dims}] | ${Qt(y.dataType)}, `});let w="";s.forEach((y,T)=>{w+=`output[${T}]: [${y.dims}] | ${Qt(y.dataType)}, `}),console.log(`[profiling] kernel "${l}|${c}|${a}|${r}" ${x}${w}start time: ${m} ns, execution time: ${b-m} ns`)}Po("GPU",`${r}::${p}::${h}`)}e.unmap(),this.pendingQueries.delete(e)}),Ct()}run(e,t,n,o,u,l){Vt(e.name);let d=[];for(let y=0;y<t.length;++y){let T=t[y].data;if(T===0)continue;let S=this.gpuDataManager.get(T);if(!S)throw new Error(`no GPU data for input: ${T}`);d.push(S)}let{outputs:c,dispatchGroup:a,programUniforms:r}=e.getRunData(t),i=n.length===0?c.map((y,T)=>T):n;if(i.length!==c.length)throw new Error(`Output size ${i.length} must be equal to ${c.length}.`);let s=[],p=[];for(let y=0;y<c.length;++y){if(!Number.isInteger(i[y])||i[y]<-3||i[y]>=l)throw new Error(`Invalid output index: ${i[y]}`);if(i[y]===-3)continue;let T=i[y]===-1,S=i[y]===-2,E=T||S?u(c[y].dataType,c[y].dims):o(i[y],c[y].dataType,c[y].dims);if(s.push(E),E.data===0)continue;let P=this.gpuDataManager.get(E.data);if(!P)throw new Error(`no GPU data for output: ${E.data}`);if(T&&this.temporaryData.push(P),S){let k=this.kernelPersistentData.get(this.currentKernelId);k||(k=[],this.kernelPersistentData.set(this.currentKernelId,k)),k.push(P)}p.push(P)}if(d.length!==t.length||p.length!==s.length){if(p.length===0)return Ct(e.name),s;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let h;if(r){let y=0,T=[];r.forEach(k=>{let I=typeof k.data=="number"?[k.data]:k.data;if(I.length===0)return;let M=k.type===10?2:4,j,Z;k.type===10?(Z=I.length>4?16:I.length>2?8:I.length*M,j=I.length>4?16:M*I.length):(Z=I.length<=2?I.length*M:16,j=16),y=Math.ceil(y/Z)*Z,T.push(y);let V=k.type===10?8:4;y+=I.length>4?Math.ceil(I.length/V)*j:I.length*M});let S=16;y=Math.ceil(y/S)*S;let E=new ArrayBuffer(y);r.forEach((k,I)=>{let M=T[I],j=typeof k.data=="number"?[k.data]:k.data;if(k.type===6)new Int32Array(E,M,j.length).set(j);else if(k.type===12)new Uint32Array(E,M,j.length).set(j);else if(k.type===10)new Uint16Array(E,M,j.length).set(j);else if(k.type===1)new Float32Array(E,M,j.length).set(j);else throw new Error(`Unsupported uniform type: ${Qt(k.type)}`)});let P=this.gpuDataManager.create(y,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(P.buffer,0,E,0,y),this.gpuDataManager.release(P.id),h={offset:0,size:y,buffer:P.buffer}}let m=this.programManager.normalizeDispatchGroupSize(a),b=m[1]===1&&m[2]===1,x=Gy(e,t,b),w=this.programManager.getArtifact(x);if(w||(w=this.programManager.build(e,m),this.programManager.setArtifact(x,w),ve("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),r&&w.uniformVariablesInfo){if(r.length!==w.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${w.uniformVariablesInfo.length}, got ${r.length} in program "${w.programInfo.name}".`);for(let y=0;y<r.length;y++){let T=r[y],S=T.type,E=typeof T.data=="number"?1:T.data.length,[P,k]=w.uniformVariablesInfo[y];if(S!==P||E!==k)throw new Error(`Uniform variable ${y} mismatch: expect type ${P} with size ${k}, got type ${S} with size ${E} in program "${w.programInfo.name}".`)}}if(ve("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${m[0]}x${m[1]}x${m[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let y={kernelId:this.currentKernelId,programName:w.programInfo.name,inputTensorViews:t,outputTensorViews:s};this.pendingKernels.push(y),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(y)}return this.programManager.run(w,d,p,m,h),Ct(e.name),s}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,n,o){let u=e$.get(e);if(!u)throw new Error(`kernel not implemented: ${e}`);let l={kernelType:e,kernelName:o,kernelEntry:u[0],attributes:[u[1],n]};this.kernels.set(t,l)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let n of t)this.gpuDataManager.release(n.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,n){let o=this.kernels.get(e);if(!o)throw new Error(`kernel not created: ${e}`);let u=o.kernelType,l=o.kernelName,d=o.kernelEntry,c=o.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${u}] ${l}" is not allowed to be called recursively`);this.currentKernelId=e,c[0]&&(c[1]=c[0](c[1]),c[0]=void 0),ve("info",()=>`[WebGPU] Start to run kernel "[${u}] ${l}"...`);let a=this.env.debug;this.temporaryData=[];try{return a&&this.device.pushErrorScope("validation"),d(t,c[1]),0}catch(r){return n.push(Promise.resolve(`[WebGPU] Kernel "[${u}] ${l}" failed. ${r}`)),1}finally{a&&n.push(this.device.popErrorScope().then(r=>r?`GPU validation error for kernel "[${u}] ${l}": ${r.message}`:null));for(let r of this.temporaryData)this.gpuDataManager.release(r.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,n,o){let u=this.sessionExternalDataMapping.get(e);u||(u=new Map,this.sessionExternalDataMapping.set(e,u));let l=u.get(t),d=this.gpuDataManager.registerExternalBuffer(n,o,l);return u.set(t,[d,n]),d}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(n=>this.gpuDataManager.unregisterExternalBuffer(n[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,n){return async()=>{let o=await _l(this,e,t);return Yl(o.buffer,n)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ve("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ve("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ve("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),n=e.length;this.pendingKernels=[];for(let o=0;o<n;o++){let u=this.getComputePassEncoder(),l=e[o];this.writeTimestamp(this.pendingDispatchNumber*2),u.setPipeline(l.computePipeline),u.setBindGroup(0,l.bindGroup),u.dispatchWorkgroups(...l.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[o]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),i$={};pn(i$,{init:()=>o$});var $o,Hy,o$,rP=C(()=>{"use strict";ae(),tr(),se(),lA(),$o=class a${constructor(t,n,o,u){this.module=t,this.dataType=n,this.data=o,this.dims=u}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(R.size(t)!==R.size(this.dims))throw new Error("Invalid new shape");return new a$(this.module,this.dataType,this.data,t)}},Hy=class{constructor(e,t,n){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let o=e.PTR_SIZE,u=n/e.PTR_SIZE,l=o===4?"i32":"i64";this.opKernelContext=Number(e.getValue(o*u++,l));let d=Number(e.getValue(o*u++,l));this.outputCount=Number(e.getValue(o*u++,l)),this.customDataOffset=Number(e.getValue(o*u++,"*")),this.customDataSize=Number(e.getValue(o*u++,l));let c=[];for(let a=0;a<d;a++){let r=Number(e.getValue(o*u++,l)),i=Number(e.getValue(o*u++,"*")),s=Number(e.getValue(o*u++,l)),p=[];for(let h=0;h<s;h++)p.push(Number(e.getValue(o*u++,l)));c.push(new $o(e,r,i,p))}this.inputs=c}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let n=t?.inputs?.map(d=>typeof d=="number"?this.inputs[d]:d)??this.inputs,o=t?.outputs??[],u=(d,c,a)=>new $o(this.module,c,this.output(d,a),a),l=(d,c)=>{let a=nn(d,c);if(!a)throw new Error(`Unsupported data type: ${d}`);let r=a>0?this.backend.gpuDataManager.create(a).id:0;return new $o(this.module,d,r,c)};return this.backend.run(e,n,o,u,l,this.outputCount)}output(e,t){let n=this.module.stackSave();try{let o=this.module.PTR_SIZE,u=o===4?"i32":"i64",l=this.module.stackAlloc((1+t.length)*o);this.module.setValue(l,t.length,u);for(let d=0;d<t.length;d++)this.module.setValue(l+o*(d+1),t[d],u);return this.module._JsepOutput(this.opKernelContext,e,l)}catch(o){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${o}`)}finally{this.module.stackRestore(n)}}},o$=async(e,t,n,o)=>{let u=t.jsepInit;if(!u)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let l=(tP(),Cn(r$)).WebGpuBackend,d=new l;await d.initialize(n,o),u("webgpu",[d,c=>d.alloc(Number(c)),c=>d.free(c),(c,a,r,i=!1)=>{if(i)ve("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(c)}, dst=${Number(a)}, size=${Number(r)}`),d.memcpy(Number(c),Number(a));else{ve("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(c)}, gpuDataId=${Number(a)}, size=${Number(r)}`);let s=t.HEAPU8.subarray(Number(c>>>0),Number(c>>>0)+Number(r));d.upload(Number(a),s)}},async(c,a,r)=>{ve("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${c}, dataOffset=${a}, size=${r}`),await d.download(Number(c),()=>t.HEAPU8.subarray(Number(a)>>>0,Number(a+r)>>>0))},(c,a,r)=>d.createKernel(c,Number(a),r,t.UTF8ToString(t._JsepGetNodeName(Number(a)))),c=>d.releaseKernel(c),(c,a,r,i)=>{ve("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${r}, kernel=${c}, contextDataOffset=${a}`);let s=new Hy(t,d,Number(a));return d.computeKernel(Number(c),s,i)},()=>d.captureBegin(),()=>d.captureEnd(),()=>d.replay()])}else{let l=new hv(n);u("webnn",[l,()=>l.reserveTensorId(),d=>l.releaseTensorId(d),async(d,c,a,r,i)=>l.ensureTensor(d,c,a,r,i),(d,c)=>{l.uploadTensor(d,c)},async(d,c)=>l.downloadTensor(d,c),(d,c)=>l.registerMLContext(d,c),!!n.trace])}}}),Ky,ud,ld,pr,Xy,xu,jo,dd,cd,$u,pd,hd,fd,s$=C(()=>{"use strict";rt(),aA(),sA(),ae(),fn(),Wl(),sv(),Ky=(e,t)=>{ze()._OrtInit(e,t)!==0&&Ae("Can't initialize onnxruntime.")},ud=async e=>{Ky(e.wasm.numThreads,Ro(e.logLevel))},ld=async(e,t)=>{ze().asyncInit?.();let n=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(n){if(typeof n.limits!="object"||typeof n.features!="object"||typeof n.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let o=e.webgpu.powerPreference;if(o!==void 0&&o!=="low-power"&&o!=="high-performance")throw new Error(`Invalid powerPreference setting: "${o}"`);let u=e.webgpu.forceFallbackAdapter;if(u!==void 0&&typeof u!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${u}"`);if(n=await navigator.gpu.requestAdapter({powerPreference:o,forceFallbackAdapter:u}),!n)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let o=(rP(),Cn(i$)).init;t==="webgpu"&&await o("webgpu",ze(),e,n),t==="webnn"&&await o("webnn",ze(),e)}},pr=new Map,Xy=e=>{let t=ze(),n=t.stackSave();try{let o=t.PTR_SIZE,u=t.stackAlloc(2*o);t._OrtGetInputOutputCount(e,u,u+o)!==0&&Ae("Can't get session input/output count.");let l=o===4?"i32":"i64";return[Number(t.getValue(u,l)),Number(t.getValue(u+o,l))]}finally{t.stackRestore(n)}},xu=(e,t)=>{let n=ze(),o=n.stackSave(),u=0;try{let l=n.PTR_SIZE,d=n.stackAlloc(2*l);n._OrtGetInputOutputMetadata(e,t,d,d+l)!==0&&Ae("Can't get session input/output metadata.");let c=Number(n.getValue(d,"*"));u=Number(n.getValue(d+l,"*"));let a=n.HEAP32[u/4];if(a===0)return[c,0];let r=n.HEAPU32[u/4+1],i=[];for(let s=0;s<r;s++){let p=Number(n.getValue(u+8+s*l,"*"));i.push(p!==0?n.UTF8ToString(p):Number(n.getValue(u+8+(s+r)*l,"*")))}return[c,a,i]}finally{n.stackRestore(o),u!==0&&n._OrtFree(u)}},jo=e=>{let t=ze(),n=t._malloc(e.byteLength);if(n===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},dd=async(e,t)=>{let n,o,u=ze();Array.isArray(e)?[n,o]=e:e.buffer===u.HEAPU8.buffer?[n,o]=[e.byteOffset,e.byteLength]:[n,o]=jo(e);let l=0,d=0,c=0,a=[],r=[],i=[];try{if([d,a]=await av(t),t?.externalData&&u.mountExternalData){let S=[];for(let E of t.externalData){let P=typeof E=="string"?E:E.path,k=typeof E=="string"?E:E.data;S.push(Xl(k).then(I=>{u.mountExternalData(P,I)}))}await Promise.all(S)}for(let S of t?.executionProviders??[])if((typeof S=="string"?S:S.name)==="webnn"){if(u.shouldTransferToMLTensor=!1,typeof S!="string"){let E=S,P=E?.context,k=E?.gpuDevice,I=E?.deviceType,M=E?.powerPreference;P?u.currentContext=P:k?u.currentContext=await u.webnnCreateMLContext(k):u.currentContext=await u.webnnCreateMLContext({deviceType:I,powerPreference:M})}else u.currentContext=await u.webnnCreateMLContext();break}l=await u._OrtCreateSession(n,o,d),u.webgpuOnCreateSession?.(l),l===0&&Ae("Can't create a session."),u.jsepOnCreateSession?.(),u.currentContext&&(u.webnnRegisterMLContext(l,u.currentContext),u.currentContext=void 0,u.shouldTransferToMLTensor=!0);let[s,p]=Xy(l),h=!!t?.enableGraphCapture,m=[],b=[],x=[],w=[],y=[];for(let S=0;S<s;S++){let[E,P,k]=xu(l,S);E===0&&Ae("Can't get an input name."),r.push(E);let I=u.UTF8ToString(E);m.push(I),x.push(P===0?{name:I,isTensor:!1}:{name:I,isTensor:!0,type:Qt(P),shape:k})}for(let S=0;S<p;S++){let[E,P,k]=xu(l,S+s);E===0&&Ae("Can't get an output name."),i.push(E);let I=u.UTF8ToString(E);b.push(I),w.push(P===0?{name:I,isTensor:!1}:{name:I,isTensor:!0,type:Qt(P),shape:k});{if(h&&t?.preferredOutputLocation===void 0){y.push("gpu-buffer");continue}let M=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[I]??"cpu",j=u.webnnIsGraphOutput;if(M==="cpu"&&j&&j(l,I)){y.push("ml-tensor-cpu-output");continue}if(M!=="cpu"&&M!=="cpu-pinned"&&M!=="gpu-buffer"&&M!=="ml-tensor")throw new Error(`Not supported preferred output location: ${M}.`);if(h&&M!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${M}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);y.push(M)}}let T=null;return y.some(S=>S==="gpu-buffer"||S==="ml-tensor"||S==="ml-tensor-cpu-output")&&(c=u._OrtCreateBinding(l),c===0&&Ae("Can't create IO binding."),T={handle:c,outputPreferredLocations:y,outputPreferredLocationsEncoded:y.map(S=>S==="ml-tensor-cpu-output"?"ml-tensor":S).map(S=>yl(S))}),pr.set(l,[l,r,i,T,h,!1]),[l,m,b,x,w]}catch(s){throw r.forEach(p=>u._OrtFree(p)),i.forEach(p=>u._OrtFree(p)),c!==0&&u._OrtReleaseBinding(c)!==0&&Ae("Can't release IO binding."),l!==0&&u._OrtReleaseSession(l)!==0&&Ae("Can't release session."),s}finally{u._free(n),d!==0&&u._OrtReleaseSessionOptions(d)!==0&&Ae("Can't release session options."),a.forEach(s=>u._free(s)),u.unmountExternalData?.()}},cd=e=>{let t=ze(),n=pr.get(e);if(!n)throw new Error(`cannot release session. invalid session id: ${e}`);let[o,u,l,d,c]=n;d&&(c&&t._OrtClearBoundOutputs(d.handle)!==0&&Ae("Can't clear bound outputs."),t._OrtReleaseBinding(d.handle)!==0&&Ae("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),u.forEach(a=>t._OrtFree(a)),l.forEach(a=>t._OrtFree(a)),t._OrtReleaseSession(o)!==0&&Ae("Can't release session."),pr.delete(e)},$u=async(e,t,n,o,u,l,d=!1)=>{if(!e){t.push(0);return}let c=ze(),a=c.PTR_SIZE,r=e[0],i=e[1],s=e[3],p=s,h,m;if(r==="string"&&(s==="gpu-buffer"||s==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(d&&s!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${l} when enableGraphCapture is true.`);if(s==="gpu-buffer"){let w=e[2].gpuBuffer;m=nn(rn(r),i);{let y=c.jsepRegisterBuffer;if(!y)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');h=y(o,l,w,m)}}else if(s==="ml-tensor"){let w=e[2].mlTensor;m=nn(rn(r),i);let y=c.webnnRegisterMLTensor;if(!y)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');h=y(o,w,rn(r),i)}else{let w=e[2];if(Array.isArray(w)){m=a*w.length,h=c._malloc(m),n.push(h);for(let y=0;y<w.length;y++){if(typeof w[y]!="string")throw new TypeError(`tensor data at index ${y} is not a string`);c.setValue(h+y*a,Dt(w[y],n),"*")}}else{let y=c.webnnIsGraphInput,T=c.webnnIsGraphOutput;if(r!=="string"&&y&&T){let S=c.UTF8ToString(u);if(y(o,S)||T(o,S)){let E=rn(r);m=nn(E,i),p="ml-tensor";let P=c.webnnCreateTemporaryTensor,k=c.webnnUploadTensor;if(!P||!k)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let I=await P(o,E,i);k(I,new Uint8Array(w.buffer,w.byteOffset,w.byteLength)),h=I}else m=w.byteLength,h=c._malloc(m),n.push(h),c.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,m),h)}else m=w.byteLength,h=c._malloc(m),n.push(h),c.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,m),h)}}let b=c.stackSave(),x=c.stackAlloc(4*i.length);try{i.forEach((y,T)=>c.setValue(x+T*a,y,a===4?"i32":"i64"));let w=c._OrtCreateTensor(rn(r),h,m,x,i.length,yl(p));w===0&&Ae(`Can't create tensor for input/output. session=${o}, index=${l}.`),t.push(w)}finally{c.stackRestore(b)}},pd=async(e,t,n,o,u,l)=>{let d=ze(),c=d.PTR_SIZE,a=pr.get(e);if(!a)throw new Error(`cannot run inference. invalid session id: ${e}`);let r=a[0],i=a[1],s=a[2],p=a[3],h=a[4],m=a[5],b=t.length,x=o.length,w=0,y=[],T=[],S=[],E=[],P=[],k=d.stackSave(),I=d.stackAlloc(b*c),M=d.stackAlloc(b*c),j=d.stackAlloc(x*c),Z=d.stackAlloc(x*c);try{[w,y]=ov(l),an("wasm prepareInputOutputTensor");for(let $=0;$<b;$++)await $u(n[$],T,E,e,i[t[$]],t[$],h);for(let $=0;$<x;$++)await $u(u[$],S,E,e,s[o[$]],b+o[$],h);sn("wasm prepareInputOutputTensor");for(let $=0;$<b;$++)d.setValue(I+$*c,T[$],"*"),d.setValue(M+$*c,i[t[$]],"*");for(let $=0;$<x;$++)d.setValue(j+$*c,S[$],"*"),d.setValue(Z+$*c,s[o[$]],"*");if(p&&!m){let{handle:$,outputPreferredLocations:N,outputPreferredLocationsEncoded:U}=p;if(i.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${i.length}).`);an("wasm bindInputsOutputs");for(let X=0;X<b;X++){let W=t[X];await d._OrtBindInput($,i[W],T[X])!==0&&Ae(`Can't bind input[${X}] for session=${e}.`)}for(let X=0;X<x;X++){let W=o[X];u[X]?.[3]?(P.push(S[X]),d._OrtBindOutput($,s[W],S[X],0)!==0&&Ae(`Can't bind pre-allocated output[${X}] for session=${e}.`)):d._OrtBindOutput($,s[W],0,U[W])!==0&&Ae(`Can't bind output[${X}] to ${N[X]} for session=${e}.`)}sn("wasm bindInputsOutputs"),pr.set(e,[r,i,s,p,h,!0])}d.jsepOnRunStart?.(r),d.webnnOnRunStart?.(r);let V;p?V=await d._OrtRunWithBinding(r,p.handle,x,j,w):V=await d._OrtRun(r,M,I,b,Z,x,j,w),V!==0&&Ae("failed to call OrtRun().");let D=[],oe=[];an("wasm ProcessOutputTensor");for(let $=0;$<x;$++){let N=Number(d.getValue(j+$*c,"*"));if(N===S[$]||P.includes(S[$])){D.push(u[$]),N!==S[$]&&d._OrtReleaseTensor(N)!==0&&Ae("Can't release tensor.");continue}let U=d.stackSave(),X=d.stackAlloc(4*c),W=!1,te,L=0;try{d._OrtGetTensorData(N,X,X+c,X+2*c,X+3*c)!==0&&Ae(`Can't access output tensor data on index ${$}.`);let Q=c===4?"i32":"i64",K=Number(d.getValue(X,Q));L=d.getValue(X+c,"*");let G=d.getValue(X+c*2,"*"),be=Number(d.getValue(X+c*3,Q)),we=[];for(let Pe=0;Pe<be;Pe++)we.push(Number(d.getValue(G+Pe*c,Q)));d._OrtFree(G)!==0&&Ae("Can't free memory for tensor dims.");let ye=we.reduce((Pe,Le)=>Pe*Le,1);te=Qt(K);let Ve=p?.outputPreferredLocations[o[$]];if(te==="string"){if(Ve==="gpu-buffer"||Ve==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Pe=[];for(let Le=0;Le<ye;Le++){let ut=d.getValue(L+Le*c,"*"),Pr=d.getValue(L+(Le+1)*c,"*"),Ki=Le===ye-1?void 0:Pr-ut;Pe.push(d.UTF8ToString(ut,Ki))}D.push([te,we,Pe,"cpu"])}else if(Ve==="gpu-buffer"&&ye>0){let Pe=d.jsepGetBuffer;if(!Pe)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Le=Pe(L),ut=nn(K,ye);if(ut===void 0||!Hl(te))throw new Error(`Unsupported data type: ${te}`);W=!0,D.push([te,we,{gpuBuffer:Le,download:d.jsepCreateDownloader(Le,ut,te),dispose:()=>{d._OrtReleaseTensor(N)!==0&&Ae("Can't release tensor.")}},"gpu-buffer"])}else if(Ve==="ml-tensor"&&ye>0){let Pe=d.webnnEnsureTensor,Le=d.webnnIsGraphInputOutputTypeSupported;if(!Pe||!Le)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(nn(K,ye)===void 0||!Kl(te))throw new Error(`Unsupported data type: ${te}`);if(!Le(e,te,!1))throw new Error(`preferredLocation "ml-tensor" for ${te} output is not supported by current WebNN Context.`);let ut=await Pe(e,L,K,we,!1);W=!0,D.push([te,we,{mlTensor:ut,download:d.webnnCreateMLTensorDownloader(L,te),dispose:()=>{d.webnnReleaseTensorId(L),d._OrtReleaseTensor(N)}},"ml-tensor"])}else if(Ve==="ml-tensor-cpu-output"&&ye>0){let Pe=d.webnnCreateMLTensorDownloader(L,te)(),Le=D.length;W=!0,oe.push((async()=>{let ut=[Le,await Pe];return d.webnnReleaseTensorId(L),d._OrtReleaseTensor(N),ut})()),D.push([te,we,[],"cpu"])}else{let Pe=Xo(te),Le=new Pe(ye);new Uint8Array(Le.buffer,Le.byteOffset,Le.byteLength).set(d.HEAPU8.subarray(L,L+Le.byteLength)),D.push([te,we,Le,"cpu"])}}finally{d.stackRestore(U),te==="string"&&L&&d._free(L),W||d._OrtReleaseTensor(N)}}p&&!h&&(d._OrtClearBoundOutputs(p.handle)!==0&&Ae("Can't clear bound outputs."),pr.set(e,[r,i,s,p,h,!1]));for(let[$,N]of await Promise.all(oe))D[$][2]=N;return sn("wasm ProcessOutputTensor"),D}finally{d.webnnOnRunEnd?.(r),d.stackRestore(k),T.forEach(V=>d._OrtReleaseTensor(V)),S.forEach(V=>d._OrtReleaseTensor(V)),E.forEach(V=>d._free(V)),w!==0&&d._OrtReleaseRunOptions(w),y.forEach(V=>d._free(V))}},hd=e=>{let t=ze(),n=pr.get(e);if(!n)throw new Error("invalid session id");let o=n[0],u=t._OrtEndProfiling(o);u===0&&Ae("Can't get an profile file name."),t._OrtFree(u)},fd=e=>{let t=[];for(let n of e){let o=n[2];!Array.isArray(o)&&"buffer"in o&&t.push(o.buffer)}return t}}),hr,_t,In,fi,mi,To,Tu,So,Lr,jr,Zy,u$,l$,d$,c$,p$,h$,f$,m$=C(()=>{"use strict";rt(),s$(),fn(),ql(),hr=()=>!!le.wasm.proxy&&typeof document<"u",In=!1,fi=!1,mi=!1,So=new Map,Lr=(e,t)=>{let n=So.get(e);n?n.push(t):So.set(e,[t])},jr=()=>{if(In||!fi||mi||!_t)throw new Error("worker not ready")},Zy=e=>{switch(e.data.type){case"init-wasm":In=!1,e.data.err?(mi=!0,Tu[1](e.data.err)):(fi=!0,Tu[0]()),To&&(URL.revokeObjectURL(To),To=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=So.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},u$=async()=>{if(!fi){if(In)throw new Error("multiple calls to 'initWasm()' detected.");if(mi)throw new Error("previous call to 'initWasm()' failed.");if(In=!0,hr())return new Promise((e,t)=>{_t?.terminate(),nv().then(([n,o])=>{try{_t=o,_t.onerror=l=>t(l),_t.onmessage=Zy,Tu=[e,t];let u={type:"init-wasm",in:le};!u.in.wasm.wasmPaths&&(n||bl)&&(u.in.wasm.wasmPaths={wasm:new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href}),_t.postMessage(u),To=n}catch(u){t(u)}},t)});try{await Gl(le.wasm),await ud(le),fi=!0}catch(e){throw mi=!0,e}finally{In=!1}}},l$=async e=>{if(hr())return jr(),new Promise((t,n)=>{Lr("init-ep",[t,n]);let o={type:"init-ep",in:{epName:e,env:le}};_t.postMessage(o)});await ld(le,e)},d$=async e=>hr()?(jr(),new Promise((t,n)=>{Lr("copy-from",[t,n]);let o={type:"copy-from",in:{buffer:e}};_t.postMessage(o,[e.buffer])})):jo(e),c$=async(e,t)=>{if(hr()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return jr(),new Promise((n,o)=>{Lr("create",[n,o]);let u={type:"create",in:{model:e,options:{...t}}},l=[];e instanceof Uint8Array&&l.push(e.buffer),_t.postMessage(u,l)})}else return dd(e,t)},p$=async e=>{if(hr())return jr(),new Promise((t,n)=>{Lr("release",[t,n]);let o={type:"release",in:e};_t.postMessage(o)});cd(e)},h$=async(e,t,n,o,u,l)=>{if(hr()){if(n.some(d=>d[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(u.some(d=>d))throw new Error("pre-allocated output tensor is not supported for proxy.");return jr(),new Promise((d,c)=>{Lr("run",[d,c]);let a=n,r={type:"run",in:{sessionId:e,inputIndices:t,inputs:a,outputIndices:o,options:l}};_t.postMessage(r,fd(a))})}else return pd(e,t,n,o,u,l)},f$=async e=>{if(hr())return jr(),new Promise((t,n)=>{Lr("end-profiling",[t,n]);let o={type:"end-profiling",in:e};_t.postMessage(o)});hd(e)}}),Su,Yy,g$,nP=C(()=>{"use strict";rt(),m$(),ae(),Vl(),sv(),Su=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Yy=e=>{switch(e[3]){case"cpu":return new ot(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Hl(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:o,dispose:u}=e[2];return ot.fromGpuBuffer(n,{dataType:t,dims:e[1],download:o,dispose:u})}case"ml-tensor":{let t=e[0];if(!Kl(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:o,dispose:u}=e[2];return ot.fromMLTensor(n,{dataType:t,dims:e[1],download:o,dispose:u})}default:throw new Error(`invalid data location: ${e[3]}`)}},g$=class{async fetchModelAndCopyToWasmMemory(e){return d$(await Xl(e))}async loadModel(e,t){Vt();let n;typeof e=="string"?n=await this.fetchModelAndCopyToWasmMemory(e):n=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await c$(n,t),Ct()}async dispose(){return p$(this.sessionId)}async run(e,t,n){Vt();let o=[],u=[];Object.entries(e).forEach(s=>{let p=s[0],h=s[1],m=this.inputNames.indexOf(p);if(m===-1)throw new Error(`invalid input '${p}'`);o.push(h),u.push(m)});let l=[],d=[];Object.entries(t).forEach(s=>{let p=s[0],h=s[1],m=this.outputNames.indexOf(p);if(m===-1)throw new Error(`invalid output '${p}'`);l.push(h),d.push(m)});let c=o.map((s,p)=>Su(s,()=>`input "${this.inputNames[u[p]]}"`)),a=l.map((s,p)=>s?Su(s,()=>`output "${this.outputNames[d[p]]}"`):null),r=await h$(this.sessionId,u,c,d,a,n),i={};for(let s=0;s<r.length;s++)i[this.outputNames[d[s]]]=l[s]??Yy(r[s]);return Ct(),i}startProfiling(){}endProfiling(){f$(this.sessionId)}}}),b$={};pn(b$,{OnnxruntimeWebAssemblyBackend:()=>kl,initializeFlags:()=>Pl,wasmBackend:()=>y$});var Pl,kl,y$,iP=C(()=>{"use strict";rt(),m$(),nP(),Pl=()=>{(typeof le.wasm.initTimeout!="number"||le.wasm.initTimeout<0)&&(le.wasm.initTimeout=0);let e=le.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),le.wasm.simd=!1),typeof le.wasm.proxy!="boolean"&&(le.wasm.proxy=!1),typeof le.wasm.trace!="boolean"&&(le.wasm.trace=!1),typeof le.wasm.numThreads!="number"||!Number.isInteger(le.wasm.numThreads)||le.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)le.wasm.numThreads=1;else{let t=typeof navigator>"u"?Iu("node:os").cpus().length:navigator.hardwareConcurrency;le.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},kl=class{async init(e){Pl(),await u$(),await l$(e)}async createInferenceSessionHandler(e,t){let n=new g$;return await n.loadModel(e,t),n}},y$=new kl});rt();rt();rt();var oP="1.30.0";{let e=(nA(),Cn(Z1)).onnxjsBackend;on("webgl",e,-10)}{let e=(iP(),Cn(b$)).wasmBackend;on("webgpu",e,5),on("webnn",e,5),on("cpu",e,10),on("wasm",e,10)}Object.defineProperty(le.versions,"web",{value:oP,enumerable:!0});var v$={landmarker:"64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff",swapperFp16:"c4eccca86ad177586c85c28bf1a64a9d9ed237e283a15818d831f7facfd3f420",swapperFp32:"a290273ed497312095dac48cdef20feec9d5208298223dd01288ab202b54bea7",arcface:"4c06341c33c2ca1f86781dab0e829f88ad5b64be9fba56e56bc9ebdefc619e43",segmenter:"c6748b1253a99067ef71f7e26ca71096cd449baefa8f101900ea23016507e0e0",hyperswap:"c0e98a8a03a238f461ed3d2570e426b49f46745ee400854a60dceeb70c246add"},V4={url:"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",sha256:v$.landmarker,bytes:3758596},q4={url:"https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/1/selfie_multiclass_256x256.tflite",sha256:v$.segmenter,bytes:16371837},sP="heisenbert-faceswap-models-v1";async function x$(e){let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(n=>n.toString(16).padStart(2,"0")).join("")}var md=3,_$=8*1024*1024;function uP(e){try{return new URL(e,typeof location>"u"?void 0:location.href).host}catch{return e.split(/[?#]/)[0]}}var Gt=class extends Error{model;stage;host;status;retryable;attempts=0;constructor(t,n,o,u,l=!1,d,c){let a=uP(o),r={swapper:"\u63DB\u9762\u6A21\u578B",hyperswap:"\u9AD8\u6E05\u63DB\u9762\u6A21\u578B",arcface:"\u8EAB\u4EFD\u6A21\u578B",landmarker:"\u4EBA\u81C9\u8FFD\u8E64\u6A21\u578B",segmenter:"\u906E\u64CB\u6A21\u578B"},i={configuration:"\u6AA2\u67E5\u8A2D\u5B9A",fetch:"\u9023\u63A5\u4E0B\u8F09\u4F86\u6E90",response:"\u6AA2\u67E5\u4F86\u6E90\u56DE\u61C9",read:"\u8B80\u53D6\u6A21\u578B\u5167\u5BB9",verify:"\u6821\u9A57\u6A21\u578B"};super(`${r[t]?`${r[t]}\uFF08${t}\uFF09`:t}\u4E0B\u8F09\u5931\u6557\uFF1A${i[n]} [${n}]\uFF0C\u4F86\u6E90 ${a}${d===void 0?n==="fetch"?"\uFF08\u672A\u6536\u5230 HTTP \u56DE\u61C9\uFF09":"":` (HTTP ${d})`}\u3002${u}`,{cause:c}),this.name="ModelDownloadError",this.model=t,this.stage=n,this.host=a,this.status=d,this.retryable=l}},Zo=(e,t)=>t?.aborted||e instanceof Error&&e.name==="AbortError",w$=e=>e instanceof Error?e.message:String(e);async function lP(e,t,n,o,u){u?.throwIfAborted();let l;try{l=await fetch(n,{signal:u,credentials:"omit"})}catch(i){throw Zo(i,u)?i:new Gt(e,"fetch",n,w$(i),!0,void 0,i)}if(!l.ok)throw await l.body?.cancel().catch(()=>{}),new Gt(e,"response",n,l.statusText||"The host rejected the model request.",l.status===429||l.status>=500,l.status);if(!l.body)throw new Gt(e,"response",n,"The host returned no model body.",!1,l.status);if(l.headers.get("content-type")?.toLowerCase().startsWith("text/html"))throw await l.body.cancel().catch(()=>{}),new Gt(e,"response",n,"The host answers with a web page, not a model.",!1,l.status);let d=Number(l.headers.get("content-length"))||t.bytes||0,c=l.body.getReader(),a=new Uint8Array(d),r=0;try{for(;;){let i;try{i=await c.read()}catch(p){throw Zo(p,u)?p:new Gt(e,"read",n,`Reading stopped after ${r} bytes${d?` of ${d}`:""}. ${w$(p)}${r>_$?" Automatic restart is disabled after a large partial download.":""}`,r<=_$,l.status,p)}if(u?.throwIfAborted(),i.done)break;let s=i.value;if(r+s.byteLength>a.byteLength){let p=new Uint8Array(Math.max(r+s.byteLength,a.byteLength*2));p.set(a.subarray(0,r)),a=p}a.set(s,r),r+=s.byteLength,o?.({model:e,loaded:r,total:Math.max(d,r)})}}finally{c.releaseLock()}if(r<a.byteLength&&(a=a.slice(0,r)),t.sha256&&await x$(a.buffer)!==t.sha256.toLowerCase())throw new Gt(e,"verify",n,"The model didn\u2019t match its fingerprint; not used.",!1,l.status);return u?.throwIfAborted(),a.buffer}async function $$(e,t,n,o){o?.throwIfAborted();let u=[...new Set([t.url,...t.fallbackUrls??[]])];if(u.length>1&&!t.sha256)throw new Gt(e,"configuration",t.url,"Fallback URLs require one shared SHA-256 fingerprint.");let l=t.sha256?.toLowerCase(),d=typeof caches<"u"?await caches.open(sP).catch(()=>null):null,c=t.url,a=await d?.match(c).catch(()=>{}),r=async h=>{await d?.put(c,new Response(h,{headers:{"content-type":"application/octet-stream",...l&&{"x-sha256":l}}})).catch(()=>{})};if(a&&(!l||!a.headers.get("x-sha256")||a.headers.get("x-sha256")?.toLowerCase()===l)){let h;try{h=await a.arrayBuffer()}catch(m){if(Zo(m,o))throw m}if(o?.throwIfAborted(),h&&(!l||a.headers.get("x-sha256")||await x$(h)===l))return l&&!a.headers.get("x-sha256")&&await r(h),o?.throwIfAborted(),n?.({model:e,loaded:h.byteLength,total:h.byteLength}),h}let i=0,s=!1,p;for(let h of u){for(;i<md;){i++;try{let m=await lP(e,t,h,n,o);return await r(m),o?.throwIfAborted(),m}catch(m){if(Zo(m,o)||!(m instanceof Gt)||(m.attempts=i,!m.retryable))throw m;if(p=m,!s&&i<md){s=!0;continue}break}}if(i>=md)break}throw p.message+=`\uFF08\u5DF2\u5617\u8A66 ${i} \u6B21\u8ACB\u6C42\uFF0C\u81EA\u52D5\u5617\u8A66\u5DF2\u505C\u6B62\u3002\uFF09`,p}var T$=`
vec3 lowSample(sampler2D image, vec2 p, vec2 dx, vec2 dy) {
  return (texture(image,p).rgb*4.0+texture(image,p+dx).rgb+texture(image,p-dx).rgb+texture(image,p+dy).rgb+texture(image,p-dy).rgb)/8.0;
}
vec3 matchSeam(vec3 rgb, float blendT) {
  float edge = smoothstep(0.05,0.4,w)*(1.0-smoothstep(0.72,1.0,w));
  float skinOnly = 1.0-smoothstep(0.0,0.15,regionWeights.x+regionWeights.y+eyePreserveWeight);
  vec2 ux=dFdx(uv),uy=dFdy(uv),px=dFdx(previousUv),py=dFdy(previousUv);
  if(seamMatching<=0.0||edge*skinOnly<=0.001)return rgb;
  vec2 cameraUv=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)/size;
  float radius=clamp(size.x*0.008,2.0,6.0);
  vec3 targetLow=lowSample(currentFrame,cameraUv,vec2(radius/size.x,0),vec2(0,radius/size.y));
  vec3 generatedLow=lowSample(face,uv,ux*radius,uy*radius);
  if(hasPrevious)generatedLow=mix(lowSample(previousFace,previousUv,px*radius,py*radius),generatedLow,blendT);
  // Luma/chroma shifts are bounded; no sharpening, extra opacity or original-image crossfade.
  vec3 delta=clamp(targetLow-generatedLow,vec3(-0.06),vec3(0.06));
  return clamp(rgb+delta*edge*skinOnly*seamMatching,0.0,1.0);
}`;function dP(e,t){let n=e.triangles,o=new Float32Array(n.length/3);for(let u=0;u<o.length;u++){let l=n[u*3]*2,d=n[u*3+1]*2,c=n[u*3+2]*2;o[u]=(t[d]-t[l])*(t[c+1]-t[l+1])-(t[d+1]-t[l+1])*(t[c]-t[l])}return o}function Yo(e,t){let n=dP(e,t),o=e.triangles,u=n.length,l=n.reduce((i,s)=>i+s,0)>=0?1:-1,d=n.map(i=>i*l<0?1:0),c=new Uint8Array(e.weights.length),a=!0;for(let i=0;i<u;i++)d[i]&&(e.contour[o[i*3]]||e.contour[o[i*3+1]]||e.contour[o[i*3+2]])&&(c[o[i*3]]=c[o[i*3+1]]=c[o[i*3+2]]=1);for(;a;){a=!1;for(let i=0;i<u;i++){if(!d[i])continue;let[s,p,h]=[o[i*3],o[i*3+1],o[i*3+2]];(c[s]||c[p]||c[h])&&!(c[s]&&c[p]&&c[h])&&(c[s]=c[p]=c[h]=1,a=!0)}}let r=e.weights.slice();for(let i=0;i<u;i++){if(d[i])continue;let s=[o[i*3],o[i*3+1],o[i*3+2]];if(s.some(p=>c[p]))for(let p of s)r[p]=c[p]?0:Math.min(r[p],.5)}return{front:l,away:d,weights:r}}var cP=[[38.2946,51.6963],[73.5318,51.5014],[56.0252,71.7366],[41.5493,92.3655],[70.7299,92.2041]];function gd(e){let t=e%112===0?e/112:e/128,n=e%112===0?0:8*t;return cP.map(([o,u])=>[o*t+n,u*t])}function bd(e,t){let n=e.length,o=0,u=0,l=0,d=0;for(let p=0;p<n;p++)o+=e[p][0],u+=e[p][1],l+=t[p][0],d+=t[p][1];o/=n,u/=n,l/=n,d/=n;let c=0,a=0,r=0;for(let p=0;p<n;p++){let h=e[p][0]-o,m=e[p][1]-u,b=t[p][0]-l,x=t[p][1]-d;c+=h*b+m*x,a+=h*x-m*b,r+=h*h+m*m}let i=r?c/r:1,s=r?a/r:0;return[i,-s,l-(i*o-s*u),s,i,d-(s*o+i*u)]}function O$([e,t,n,o,u,l]){let d=e*u-t*o;return[u/d,-t/d,(t*l-n*u)/d,-o/d,e/d,(n*o-e*l)/d]}var Jo=([e,t,n,o,u,l],[d,c])=>[e*d+t*c+n,o*d+u*c+l],E$=([e,t,n,o,u,l])=>[e,o,t,u,n,l],pP=[468,473],S$=[[33,133],[362,263]],hP=1,I$=[61,291];function yd(e,t,n,o=3){let u=i=>[e[i*o]*t,e[i*o+1]*n],l=(i,s)=>{let p=u(i),h=u(s);return[(p[0]+h[0])/2,(p[1]+h[1])/2]},d=e.length>=478*o,c=i=>{let s=l(S$[i][0],S$[i][1]);if(!d)return s;let p=u(pP[i]);return[p[0]*.6+s[0]*.4,p[1]*.6+s[1]*.4]},a=[c(0),c(1)].sort((i,s)=>i[0]-s[0]),r=[u(I$[0]),u(I$[1])].sort((i,s)=>i[0]-s[0]);return[a[0],a[1],u(hP),r[0],r[1]]}var _d=[{center:468,rim:[33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7]},{center:473,rim:[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249]}],Mi={upper:[78,191,80,81,82,13,312,311,310,415,308],lower:[78,95,88,178,87,14,317,402,318,324,308]},A$=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];var fP=70,mP=Object.freeze({eyes:12,mouth:16,skin:90,contour:120});function wd(e,t,n=1){let o=Number.isFinite(n)?Math.max(0,Math.min(1,n)):1,u=o===0?1/0:Math.max(0,e)/Math.max(o,.001),l=i=>Math.min(1,u/i);if(!t){let i=l(fP);return[i,i,i,i]}let{eyes:d,mouth:c,skin:a,contour:r}=mP;return[l(d),l(c),l(a),l(r)]}function P$(e){let t=Array.from({length:e.weights.length},()=>new Set);for(let n=0;n<e.triangles.length;n+=3){let[o,u,l]=e.triangles.subarray(n,n+3);t[o].add(u).add(l),t[u].add(o).add(l),t[l].add(o).add(u)}return t}function Qo(e,t,n){let o=new Int32Array(e.length).fill(-1),u=[];for(let l of t)l<e.length&&o[l]===-1&&(o[l]=0,u.push(l));for(let l=0;l<u.length;l++){let d=u[l];if(!(o[d]>=n))for(let c of e[d])o[c]===-1&&(o[c]=o[d]+1,u.push(c))}return o}function k$(e){let t=[..._d.flatMap(({center:u,rim:l})=>[u,...l]),70,63,105,66,107,55,65,52,53,46,336,296,334,293,300,276,283,282,295,285,168,6,197],n=Qo(P$(e),t,3),o=Float32Array.from(n,u=>u===0||u===1?1:u===2?.75:u===3?.25:0);for(let u of[1,4,10,152,0,17,61,291,...Mi.upper,...Mi.lower])u<o.length&&(o[u]=0);return o}function D$(e){let t=e.weights.length,n=P$(e),o=Qo(n,_d.flatMap(({center:a,rim:r})=>[a,...r]),2),u=Qo(n,[...Mi.upper,...Mi.lower,61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185],2),l=Qo(n,Array.from(e.contour.keys()).filter(a=>e.contour[a]),2),d=a=>a===0?1:a===1?.75:a===2?.25:0,c=new Float32Array(t*4);for(let a=0;a<t;a++){let r=d(o[a]),i=d(u[a]),s=r+i,p=r/Math.max(1,s),h=i/Math.max(1,s),m=Math.max(0,1-p-h),b=m*d(l[a]);c.set([p,h,m-b,b],a*4)}return c}var Sr=Object.freeze({radiusPixels:1.5,maxShift:.025,edgeLow:.04,edgeHigh:.12,specularLow:.82,specularHigh:.97}),C$=e=>Number.isFinite(e)?Math.max(0,Math.min(1,e)):0;var N$=`
float cameraLuminance(vec2 p) {
  return dot(texture(currentFrame, p).rgb, vec3(0.2126, 0.7152, 0.0722));
}
float cameraSkinDetail(vec2 p) {
  vec2 stepUv = vec2(${Sr.radiusPixels.toFixed(3)}) / size;
  float center = cameraLuminance(p);
  float left = cameraLuminance(p - vec2(stepUv.x, 0.0));
  float right = cameraLuminance(p + vec2(stepUv.x, 0.0));
  float up = cameraLuminance(p - vec2(0.0, stepUv.y));
  float down = cameraLuminance(p + vec2(0.0, stepUv.y));
  float highpass = center - (left + right + up + down) * 0.25;
  float edge = max(max(abs(center - left), abs(center - right)), max(abs(center - up), abs(center - down)));
  float safe = (1.0 - smoothstep(${Sr.edgeLow.toFixed(3)}, ${Sr.edgeHigh.toFixed(3)}, edge)) * (1.0 - smoothstep(${Sr.specularLow.toFixed(3)}, ${Sr.specularHigh.toFixed(3)}, center));
  return highpass * safe;
}`;var gP=`#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,bP=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D frame;
out vec4 color;
void main() { color = texture(frame, uv); }`,yP=`#version 300 es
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
}`,_P=`#version 300 es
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
uniform float seamMatching;
out vec4 color;
float cropWeight(vec2 p) {
  vec2 e = smoothstep(0.0, 0.06, p) * smoothstep(0.0, 0.06, 1.0 - p);
  return e.x * e.y;
}
${N$}
${T$}
void main() {
  // Fade near the crop's border too, where the model has no face to draw.
  vec3 rgb = texture(face, uv).rgb;
  float coverage = cropWeight(uv);
  float t = clamp(dot(regionWeights, fades), 0.0, 1.0);
  if (hasPrevious) {
    float previousCoverage = cropWeight(previousUv) * (1.0 - t);
    float currentCoverage = coverage * t;
    coverage = previousCoverage + currentCoverage;
    // Interpolate premultiplied samples, then apply the shared mask and opacity exactly once.
    // Successive source-over draws could make a 50% mask approach 75%, then pop back to 50%.
    rgb = (texture(previousFace, previousUv).rgb * previousCoverage + rgb * currentCoverage) / max(coverage, 0.00001);
  }
  rgb = matchSeam(rgb,t);
  // Transfer only a small current-camera luminance residual in the interior skin.
  // This preserves some TARGET skin/identity cues; it is not model-generated resolution.
  float detailSkin = smoothstep(0.9, 1.0, regionWeights.z) * (1.0 - smoothstep(0.0, 0.05, regionWeights.x + regionWeights.y + regionWeights.w)) * (1.0 - smoothstep(0.0, 0.05, eyePreserveWeight));
  if (detailTransfer > 0.0 && detailSkin > 0.0) {
    // Same top-left camera orientation as FRAME_VS; gl_FragCoord itself is bottom-left.
    vec2 frameUv = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size;
    float detail = clamp(cameraSkinDetail(frameUv) * detailTransfer * detailSkin, -${Sr.maxShift.toFixed(3)}, ${Sr.maxShift.toFixed(3)});
    rgb = clamp(rgb + vec3(detail), 0.0, 1.0);
  }
  // A hand or mic in front of the face stays in front, its edge given a little extra room (the mask is low resolution).
  float s = smoothstep(0.45, 0.85, texture(skin, (ride * vec3(gl_FragCoord.x, size.y - gl_FragCoord.y, 1.0)).xy / size).r);
  color = vec4(rgb, w * coverage * s * strength * (1.0 - preserveEyes * smoothstep(0.0, 1.0, eyePreserveWeight)));
}`;function z$(e,t,n){let o=e.createProgram();for(let[u,l]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let d=e.createShader(u);if(e.shaderSource(d,l),e.compileShader(d),!e.getShaderParameter(d,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(d)??"shader");e.attachShader(o,d)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(o)??"program");return o}function vd(e){let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}var Fi=class{canvas;gl;frameProg;faceProg;previousTexLocation;frameTex;skinTex;posBuf;weightBuf;mesh;slots;current=-1;hasPrevious=!1;regionalUpdates=!1;preserveEyes=!1;detailTransfer=0;transitionScale=1;seamMatching=!0;recoveryBlend=!1;count;constructor(t){this.canvas=new OffscreenCanvas(2,2);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!n)throw new Error("WebGL2 is needed to draw the swapped face.");this.gl=n,this.frameProg=z$(n,gP,bP),this.faceProg=z$(n,yP,_P),this.previousTexLocation=n.getAttribLocation(this.faceProg,"previousTex"),this.frameTex=vd(n),this.skinTex=vd(n),n.pixelStorei(n.UNPACK_ALIGNMENT,1),this.setSkin(null);let o=t.weights.length,u=(i,s,p)=>{let h=n.createBuffer();return n.bindBuffer(s,h),n.bufferData(s,i,p),h};this.posBuf=u(new Float32Array(o*2),n.ARRAY_BUFFER,n.DYNAMIC_DRAW),this.mesh=t;let l=this.weightBuf=u(t.weights,n.ARRAY_BUFFER,n.DYNAMIC_DRAW),d=u(D$(t),n.ARRAY_BUFFER,n.STATIC_DRAW),c=u(k$(t),n.ARRAY_BUFFER,n.STATIC_DRAW),a=u(t.triangles,n.ELEMENT_ARRAY_BUFFER,n.STATIC_DRAW),r=(i,s,p)=>{let h=n.getAttribLocation(this.faceProg,i);n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(h),n.vertexAttribPointer(h,p,n.FLOAT,!1,0,0)};this.slots=[0,1].map(()=>{let i=u(new Float32Array(o*2),n.ARRAY_BUFFER,n.DYNAMIC_DRAW),s=n.createVertexArray();return n.bindVertexArray(s),r("pos",this.posBuf,2),r("tex",i,2),r("previousTex",i,2),r("weight",l,1),r("region",d,4),r("keepEye",c,1),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,a),n.bindVertexArray(null),{tex:vd(n),texBuf:i,vao:s,since:0}}),this.count=t.triangles.length}setFace(t,n,o=!1){this.recoveryBlend=o;let u=this.gl;this.hasPrevious=this.current>=0,this.current=(this.current+1)%2;let l=this.slots[this.current];u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,l.tex),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,t),u.bindBuffer(u.ARRAY_BUFFER,l.texBuf),u.bufferSubData(u.ARRAY_BUFFER,0,n),l.since=performance.now()}clearFace(){this.current=-1,this.hasPrevious=!1}setSeamMatching(t){this.seamMatching=t}setRegionalUpdates(t){this.regionalUpdates=t}setPreserveEyes(t){this.preserveEyes=t}setDetailTransfer(t){this.detailTransfer=C$(t)}setTransitionScale(t){this.transitionScale=t}setSkin(t){let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.skinTex),t?n.texImage2D(n.TEXTURE_2D,0,n.R8,t.width,t.height,0,n.RED,n.UNSIGNED_BYTE,t.data):n.texImage2D(n.TEXTURE_2D,0,n.R8,1,1,0,n.RED,n.UNSIGNED_BYTE,new Uint8Array([255]))}drawFrame(t,n,o){let u=this.gl;(this.canvas.width!==n||this.canvas.height!==o)&&(this.canvas.width=n,this.canvas.height=o),u.viewport(0,0,n,o),u.disable(u.BLEND),u.disable(u.CULL_FACE),u.useProgram(this.frameProg),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,this.frameTex),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,t),u.drawArrays(u.TRIANGLES,0,3)}place(t){let n=this.gl,{front:o,weights:u}=Yo(this.mesh,t);n.bindBuffer(n.ARRAY_BUFFER,this.posBuf),n.bufferSubData(n.ARRAY_BUFFER,0,t),n.bindBuffer(n.ARRAY_BUFFER,this.weightBuf),n.bufferSubData(n.ARRAY_BUFFER,0,u),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.frontFace(o>0?n.CW:n.CCW)}beginFaces(t,n,o,[u,l,d,c,a,r]=[1,0,0,0,1,0]){let i=this.gl;i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.useProgram(this.faceProg),i.uniform2f(i.getUniformLocation(this.faceProg,"size"),t,n),i.uniform1i(i.getUniformLocation(this.faceProg,"hasPrevious"),0),i.uniform4f(i.getUniformLocation(this.faceProg,"fades"),1,1,1,1),i.uniform1f(i.getUniformLocation(this.faceProg,"preserveEyes"),this.preserveEyes?1:0),i.uniformMatrix3fv(i.getUniformLocation(this.faceProg,"ride"),!1,[u,c,0,l,a,0,d,r,1]),i.activeTexture(i.TEXTURE1),this.setSkin(o),i.uniform1i(i.getUniformLocation(this.faceProg,"skin"),1),i.uniform1i(i.getUniformLocation(this.faceProg,"face"),0),i.uniform1i(i.getUniformLocation(this.faceProg,"previousFace"),2),i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,this.frameTex),i.uniform1i(i.getUniformLocation(this.faceProg,"currentFrame"),3),i.uniform1f(i.getUniformLocation(this.faceProg,"detailTransfer"),this.detailTransfer),i.uniform1f(i.getUniformLocation(this.faceProg,"seamMatching"),this.seamMatching?1:0)}drawFace(t,n=t){let o=this.gl;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,t.tex),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,n.tex),o.bindVertexArray(t.vao),o.bindBuffer(o.ARRAY_BUFFER,n.texBuf),o.vertexAttribPointer(this.previousTexLocation,2,o.FLOAT,!1,0,0),o.drawElements(o.TRIANGLES,this.count,o.UNSIGNED_SHORT,0)}drawStill(t,n,o,u,l){let d=this.gl;if(this.drawFrame(t,n,o),!!u.length){this.beginFaces(n,o,l);for(let c of u)this.current=-1,this.setFace(c.image,c.uv),this.hasPrevious=!1,this.place(c.points),d.uniform1f(d.getUniformLocation(this.faceProg,"strength"),1),this.drawFace(this.slots[this.current]);d.bindVertexArray(null)}}draw(t,n,o,u,l,d=null,c){let a=this.gl;if(this.drawFrame(t,n,o),!u||this.current<0||l<=.001)return!1;this.beginFaces(n,o,d,c),this.place(u);let r=this.slots[this.current],i=performance.now()-r.since,s=this.recoveryBlend?wd(i*.75,!0,1):wd(i,this.regionalUpdates,this.transitionScale),p=this.hasPrevious&&s.some(h=>h<1);return a.uniform1f(a.getUniformLocation(this.faceProg,"strength"),l),a.uniform4f(a.getUniformLocation(this.faceProg,"fades"),...s),a.uniform1i(a.getUniformLocation(this.faceProg,"hasPrevious"),p?1:0),this.drawFace(r,p?this.slots[(this.current+1)%2]:r),a.bindVertexArray(null),!0}};function R$(e){let t=[];return e.webgpu.available&&t.push("webgpu"),e.webnn&&t.push("webnn"),t.push("wasm"),t}function ea(e,t){let n={graphOptimizationLevel:e==="wasm"?"all":"basic",enableCpuMemArena:!1};return e==="webgpu"?{...n,executionProviders:[{name:"webgpu",preferredLayout:"NHWC"}]}:e==="webnn"?{...n,executionProviders:[{name:"webnn",deviceType:"gpu",powerPreference:"high-performance"}]}:{...n,executionProviders:["wasm"],intraOpNumThreads:t.wasmThreads?Math.max(1,Math.min(8,t.cores-1)):1}}var ta=class{y=null;filter(t,n){return this.y=this.y===null?t:n*t+(1-n)*this.y,this.y}last(){return this.y}reset(){this.y=null}},M$=(e,t)=>1/(1+1/(2*Math.PI*e*t)),Bi=class{x=new ta;dx=new ta;t=null;minCutoff;beta;dCutoff;maxCutoff;constructor(t=1.2,n=.02,o=1,u=1/0){this.minCutoff=t,this.beta=n,this.dCutoff=o,this.maxCutoff=Math.max(t,u)}filter(t,n){let o=this.t===null?.03333333333333333:Math.max(.001,(n-this.t)/1e3);this.t=n;let u=this.x.last(),l=u===null?0:(t-u)/o,d=this.dx.filter(l,M$(this.dCutoff,o));return this.x.filter(t,M$(Math.min(this.maxCutoff,this.minCutoff+this.beta*Math.abs(d)),o))}reset(){this.x.reset(),this.dx.reset(),this.t=null}},xd=class{filters=[];minCutoff;beta;tuning;constructor(t=1.2,n=.02,o){this.minCutoff=t,this.beta=n,this.tuning=o}filter(t,n){for(;this.filters.length<t.length;){let o=this.tuning?.(this.filters.length);this.filters.push(o?new Bi(o.minCutoff,o.beta,1,o.maxCutoff):new Bi(this.minCutoff,this.beta))}return t.map((o,u)=>this.filters[u].filter(o,n))}reset(){this.filters=[]}};function wP(e,t){return t===null?e:e+2*Math.PI*Math.round((t-e)/(2*Math.PI))}var vP=[6,10,21,54,67,93,103,109,127,162,168,197,234,251,284,297,323,332,338,356,389,454],xP=new Set([33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7,263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249,468,469,470,471,472,473,474,475,476,477]),$P=new Set([61,146,91,181,84,17,314,405,321,375,291,308,324,318,402,317,14,87,178,88,95,78,191,80,81,82,13,312,311,310,415]),TP=new Set([70,63,105,66,107,55,65,52,53,46,336,296,334,293,300,285,295,282,283,276]),ra=class{pose=[0,1,2,3].map(()=>new Bi(1.5,.2,5));shape;ref=null;radius=1;anchors=[];pointCount=0;lastAngle=null;constructor(t=3,n=.02){this.shape=new xd(t,n,o=>{if(this.pointCount<468)return null;let u=o>>1;return xP.has(u)?{minCutoff:Math.max(t,14),beta:.12,maxCutoff:36}:$P.has(u)?{minCutoff:Math.max(t,12),beta:.1,maxCutoff:30}:TP.has(u)?{minCutoff:Math.max(t,8),beta:.08,maxCutoff:24}:null})}filter(t,n){let o=t.length/2;if(o===0)return[];o!==this.pointCount&&(this.reset(),this.pointCount=o,this.anchors=o>=468?vP:Array.from({length:o},(D,oe)=>oe));let u=0,l=0;for(let D of this.anchors)u+=t[D*2],l+=t[D*2+1];u/=this.anchors.length,l/=this.anchors.length;let d=Array.from(t,(D,oe)=>D-(oe%2?l:u));this.ref||(this.ref=d,this.radius=Math.sqrt(this.anchors.reduce((D,oe)=>D+d[oe*2]**2+d[oe*2+1]**2,0)/this.anchors.length)||1);let c=this.ref,a=0,r=0,i=0;for(let D of this.anchors){let oe=D*2;a+=c[oe]*d[oe]+c[oe+1]*d[oe+1],r+=c[oe]*d[oe+1]-c[oe+1]*d[oe],i+=c[oe]**2+c[oe+1]**2}let s=Math.hypot(a,r)/i||1,p=wP(Math.atan2(r,a),this.lastAngle);this.lastAngle=p;let h=Math.cos(-p)/s,m=Math.sin(-p)/s,b=[];for(let D=0;D<d.length;D+=2)b.push(h*d[D]-m*d[D+1],m*d[D]+h*d[D+1]);let x=this.radius,[w,y,T,S]=this.pose,E=w.filter(u,n),P=y.filter(l,n),k=Math.exp(T.filter(Math.log(s)*x,n)/x),I=S.filter(p*x,n)/x,M=this.shape.filter(b,n),j=Math.cos(I)*k,Z=Math.sin(I)*k,V=[];for(let D=0;D<M.length;D+=2)V.push(E+j*M[D]-Z*M[D+1],P+Z*M[D]+j*M[D+1]);return V}reset(){this.pose.forEach(t=>t.reset()),this.shape.reset(),this.ref=null,this.lastAngle=null,this.anchors=[],this.pointCount=0,this.radius=1}};var $d=1e3;var F$=(e,t)=>Number.isFinite(e)&&Number.isFinite(t)&&t>=e&&t-e<=$d,na=class{values=null;target=null;width=0;height=0;acceptedTs=-1/0;updatedAt=null;staleValue=!0;rejection=null;coverMs;revealMs;hysteresis;maxAgeMs;resetGapMs;maxStepMs;constructor({coverMs:t=0,revealMs:n=150,hysteresis:o=4,maxAgeMs:u=$d,resetGapMs:l=1500,maxStepMs:d=50}={}){this.coverMs=Number.isFinite(t)?Math.max(0,Math.min(20,t)):0,this.revealMs=Number.isFinite(n)?Math.max(1,n):150,this.hysteresis=Number.isFinite(o)?Math.max(0,Math.min(32,o)):4,this.maxAgeMs=Number.isFinite(u)?Math.max(1,u):$d,this.resetGapMs=Number.isFinite(l)?Math.max(this.maxAgeMs,l):Math.max(this.maxAgeMs,1500),this.maxStepMs=Number.isFinite(d)?Math.max(1,Math.min(100,d)):50}get stale(){return this.staleValue}get rejectedReason(){return this.rejection}get lastAcceptedTs(){return Number.isFinite(this.acceptedTs)?this.acceptedTs:null}update(t,n){let o=Number.isInteger(t.width)&&Number.isInteger(t.height)&&t.width>0&&t.height>0&&t.data instanceof Uint8Array&&t.data.length===t.width*t.height,u=Number.isFinite(n)&&(this.updatedAt===null||n>=this.updatedAt),l=()=>Number.isFinite(n)&&n>=this.acceptedTs&&n-this.acceptedTs<=this.maxAgeMs,d=b=>(this.rejection=b,this.staleValue=!l(),u&&(this.updatedAt=n),this.snapshot(o?t.width:1,o?t.height:1,n));if(!u)return d("invalid-clock");if(!o||!Number.isFinite(t.ts))return d("invalid-mask");if(t.ts>n)return d("future-mask");if(t.ts<this.acceptedTs)return d("backdated-mask");if(n-t.ts>this.maxAgeMs)return d("stale-mask");if(t.ts===this.acceptedTs&&(t.width!==this.width||t.height!==this.height))return d("duplicate-resolution");let c=this.values!==null,a=c&&(t.width!==this.width||t.height!==this.height),r=c&&t.ts-this.acceptedTs>this.resetGapMs,i=this.updatedAt===null?0:Math.min(this.maxStepMs,n-this.updatedAt);!c||a||r?(this.width=t.width,this.height=t.height,this.values=c?new Float32Array(t.data.length):Float32Array.from(t.data),this.target=t.data.slice(),i=0):t.ts>this.acceptedTs&&(this.target=t.data.slice()),this.acceptedTs=t.ts,this.updatedAt=n,this.staleValue=!1,this.rejection=null;let s=this.values,p=this.target,h=255*i/this.revealMs,m=this.coverMs===0?1/0:255*i/this.coverMs;for(let b=0;b<s.length;b++){let x=p[b],w=s[b];x===0?s[b]=0:x<w?s[b]=Math.max(x,w-m):(x===255||x-w>this.hysteresis)&&(s[b]=Math.min(x,w+h))}return this.snapshot(this.width,this.height,n)}reset(){this.values=null,this.target=null,this.width=this.height=0,this.acceptedTs=-1/0,this.updatedAt=null,this.staleValue=!0,this.rejection=null}snapshot(t,n,o){let u=this.values?this.width:t,l=this.values?this.height:n,d=new Uint8Array(u*l);if(this.values)for(let c=0;c<d.length;c++)d[c]=Math.round(this.values[c]);return{data:d,width:u,height:l,ts:this.values?this.acceptedTs:Number.isFinite(o)?o:0}}};function ia(e,t){let n=0,o=0,u;do u=e[t++],n+=(u&127)*2**o,o+=7;while(u&128);return[n,t]}function*Td(e,t,n){let o=t;for(;o<n;){let u;[u,o]=ia(e,o);let l=Math.floor(u/8),d=u&7;if(d===0){let[c,a]=ia(e,o);yield{field:l,wire:d,start:o,end:a,value:c},o=a}else if(d===2){let[c,a]=ia(e,o);yield{field:l,wire:d,start:a,end:a+c,value:c},o=a+c}else if(d===5)yield{field:l,wire:d,start:o,end:o+4,value:0},o+=4;else if(d===1)yield{field:l,wire:d,start:o,end:o+8,value:0},o+=8;else throw new Error(`Unsupported protobuf wire type ${d}`)}}function B$(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n;for(let u of Td(t,0,t.length))u.field===7&&u.wire===2&&(n=u);if(!n)throw new Error("Not an ONNX model (no graph).");let o=null;for(let u of Td(t,n.start,n.end)){if(u.field!==5||u.wire!==2)continue;let l=[],d=0,c,a;for(let i of Td(t,u.start,u.end))if(i.field===1&&i.wire===0)l.push(i.value);else if(i.field===1&&i.wire===2)for(let s=i.start;s<i.end;){let[p,h]=ia(t,s);l.push(p),s=h}else i.field===2?d=i.value:i.field===9?c=i:i.field===4&&i.wire===2&&(a=i);if(l.length!==2||l[0]!==512||l[1]!==512)continue;let r=c??a;if(r){if(d===1)o=new Float32Array(new Uint8Array(t.subarray(r.start,r.end)).buffer);else if(d===10){let i=new Uint16Array(new Uint8Array(t.subarray(r.start,r.end)).buffer);o=Float32Array.from(i,SP)}}}if(!o||o.length!==512*512)throw new Error("No 512\xD7512 identity projection found in the swap model.");return o}function SP(e){let t=e&32768?-1:1,n=e>>10&31,o=e&1023;return n===0?t*2**-14*(o/1024):n===31?o?NaN:t*(1/0):t*2**(n-15)*(1+o/1024)}function L$(e,t){let n=Un(e),o=new Float32Array(512);for(let u=0;u<512;u++){let l=0;for(let d=0;d<512;d++)l+=n[d]*t[d*512+u];o[u]=l}return Un(o)}function Un(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return t=Math.sqrt(t)||1,e.map(n=>n/t)}function Sd(e,t,n){let o=new Float32Array(e.length);for(let u=0;u<e.length;u++)o[u]=e[u]*(1-n)+t[u]*n;return Un(o)}function Id(e,t=8){if(e.length<2)return e;let n=e.slice().sort((l,d)=>l.yaw-d.yaw),o=[],u=Number.isFinite(t)?Math.max(0,t):8;for(let l of n){let d=o[o.length-1];d&&l.yaw-d[0].yaw<=u?d.push(l):o.push([l])}return o.map(l=>{if(l.length===1)return l[0];let d=new Float32Array(l[0].latent.length);for(let r of l)for(let i=0;i<d.length;i++)d[i]+=r.latent[i];let a=d.reduce((r,i)=>r+i*i,0)>1e-8?Un(d):l.reduce((r,i)=>Math.abs(i.yaw)<Math.abs(r.yaw)?i:r).latent;return{yaw:l.reduce((r,i)=>r+i.yaw,0)/l.length,latent:a}})}function oa(e,t){if(e=Id(e),e.length===1||t<=e[0].yaw)return e[0].latent;for(let n=1;n<e.length;n++){let o=e[n-1],u=e[n];if(t<=u.yaw)return Sd(o.latent,u.latent,(t-o.yaw)/(u.yaw-o.yaw||1))}return e[e.length-1].latent}var Wt=Object.freeze({meanStrength:.4,directionalStrength:.85,mean:.08,directional:.1,pixelShift:.14,smoothing:.4,coefficientStep:.025});function q$(){return{initialized:!1,coefficients:new Float64Array(9)}}function j$(e){e.initialized=!1,e.coefficients.fill(0)}var Od=(e,t)=>Math.max(-t,Math.min(t,e));function U$(e,t,n){let o=0,u=0,l=0,d=0,c=0,a=0,r=new Float64Array(9);for(let b=0;b<t;b++){let x=b*6,w=e[x],y=e[x+1],T=e[x+2]*(n?.[b]??1);o+=T,u+=T*w,l+=T*y,d+=T*w*w,c+=T*w*y,a+=T*y*y;for(let S=0;S<3;S++){let E=T*e[x+3+S],P=S*3;r[P]+=E,r[P+1]+=w*E,r[P+2]+=y*E}}if(o<1e-6)return null;let i=d-u*u/o,s=c-u*l/o,p=a-l*l/o,h=i*p-s*s,m=new Float64Array(9);for(let b=0;b<3;b++){let x=b*3,w=r[x+1]-u*r[x]/o,y=r[x+2]-l*r[x]/o,T=h>o*o*1e-6?(w*p-y*s)/h:0,S=h>o*o*1e-6?(y*i-w*s)/h:0;m[x]=(r[x]-T*u-S*l)/o,m[x+1]=T,m[x+2]=S}return m.every(Number.isFinite)?m:null}function V$(e){for(let t=0;t<3;t++){let n=t*3;e[n]=Od(e[n],Wt.mean);let o=Math.abs(e[n+1])+Math.abs(e[n+2]);o>Wt.directional&&(e[n+1]*=Wt.directional/o,e[n+2]*=Wt.directional/o)}}function G$(e,t,n,o,u,l){let d=o*u;if(!Number.isInteger(o)||!Number.isInteger(u)||o<=0||u<=0||e.length!==d*3||t.length!==d*4||n.length!==d*4)throw new RangeError("Lighting requires matching NCHW RGB and aligned RGBA crop dimensions.");if(l.coefficients.length!==9)throw new RangeError("Lighting state requires nine coefficients.");l.coefficients.every(Number.isFinite)||j$(l);let c=Math.max(1,Math.ceil(Math.max(o,u)/64)),a=new Float64Array(Math.ceil(o/c)*Math.ceil(u/c)*6),r=0,i=0;for(let h=0;h<u;h+=c)for(let m=0;m<o;m+=c){let b=0,x=0,w=0,y=0,T=0,S=0,E=Math.min(o,m+c),P=Math.min(u,h+c);for(let k=h;k<P;k++)for(let I=m;I<E;I++){let M=k*o+I,j=n[M*4+3]/255;if(j<.5||t[M*4+3]<128)continue;let Z=e[M],V=e[d+M],D=e[2*d+M];!Number.isFinite(Z)||!Number.isFinite(V)||!Number.isFinite(D)||(b+=j,x+=j*(2*(I+.5)/o-1),w+=j*(2*(k+.5)/u-1),y+=j*(t[M*4]/255-Z),T+=j*(t[M*4+1]/255-V),S+=j*(t[M*4+2]/255-D),i++)}b>0&&(a.set([x/b,w/b,b/((E-m)*(P-h)),y/b,T/b,S/b],r*6),r++)}let s=r>=12&&i>=24?U$(a,r):null;if(s){let h=new Float64Array(r);for(let w=0;w<r;w++){let y=w*6,T=0;for(let S=0;S<3;S++){let E=S*3,P=a[y+3+S]-s[E]-s[E+1]*a[y]-s[E+2]*a[y+1];T+=P*P}h[w]=Math.sqrt(T/3)}let m=h.slice().sort()[Math.floor(r/2)],b=Math.max(.025,Math.min(.15,m*4.685)),x=h.map(w=>w>=b?0:(1-(w/b)**2)**2);s=U$(a,r,x)??s;for(let w=0;w<3;w++)s[w*3]*=Wt.meanStrength,s[w*3+1]*=Wt.directionalStrength,s[w*3+2]*=Wt.directionalStrength;V$(s);for(let w=0;w<9;w++)l.coefficients[w]=l.initialized?l.coefficients[w]+Od((s[w]-l.coefficients[w])*Wt.smoothing,Wt.coefficientStep):s[w];V$(l.coefficients),l.initialized=!0}else j$(l);let p=0;for(let h=0;h<u;h++)for(let m=0;m<o;m++){let b=h*o+m,x=2*(m+.5)/o-1,w=2*(h+.5)/u-1;for(let y=0;y<3;y++){let T=y*d+b,S=e[T],E=y*3;if(!Number.isFinite(S)){e[T]=0,p++;continue}let P=l.coefficients[E]+l.coefficients[E+1]*x+l.coefficients[E+2]*w;e[T]=Math.max(0,Math.min(1,S+Od(P,Wt.pixelShift)))}}return{applied:s!==null,samples:r,validPixels:i,invalidGeneratedValues:p,coefficients:Array.from(l.coefficients)}}var aa={yaw:6,pitch:.045,mouthOpen:.045,mouthWidth:.065,leftEye:.04,rightEye:.04},sa=Object.keys(aa),Li=e=>!!e&&sa.every(t=>Number.isFinite(e[t]));function W$(e,t,n,o){if(e.length<468*3||t<=0||n<=0||!Number.isFinite(o))return null;let u=y=>[e[y*3]*t,e[y*3+1]*n],l=(y,T)=>{let S=u(y),E=u(T);return Math.hypot(S[0]-E[0],S[1]-E[1])},d=u(33),c=u(263),a=u(1),r=u(152),i=l(33,263),s=l(10,152),p=l(61,291);if(i<4||s<4||p<2||l(33,133)<1||l(263,362)<1)return null;let h=-(c[1]-d[1])/i,m=(c[0]-d[0])/i,b=(d[0]+c[0])/2,x=(d[1]+c[1])/2;(r[0]-b)*h+(r[1]-x)*m<0&&(h*=-1,m*=-1);let w={yaw:o,pitch:((a[0]-b)*h+(a[1]-x)*m)/s,mouthOpen:l(13,14)/p,mouthWidth:p/i,leftEye:(l(159,145)+l(158,153))/(2*l(33,133)),rightEye:(l(386,374)+l(385,380))/(2*l(263,362))};return Li(w)?w:null}function gn(e,t){return!Li(e)||!Li(t)||e.mouthOpen>=.1!=t.mouthOpen>=.1||e.leftEye<.11!=t.leftEye<.11||e.rightEye<.11!=t.rightEye<.11?!1:sa.every(n=>Math.abs(e[n]-t[n])<=aa[n])}var ua=class{maxEntries;maxBytes;maxAgeMs;refreshAfterMs;entries=[];identityEpoch=0;nextId=0;hits=0;misses=0;evictions=0;generated=0;bytes=0;constructor({maxEntries:t=24,maxBytes:n=8*1024*1024,maxAgeMs:o=800,refreshAfterMs:u=250}={}){this.maxEntries=Math.max(1,t),this.maxBytes=Math.max(1,n),this.maxAgeMs=Math.max(1,o),this.refreshAfterMs=Math.min(this.maxAgeMs,Math.max(0,u))}clear(t=this.identityEpoch){this.entries=[],this.bytes=0,this.identityEpoch=t}put(t,n){if(t.provenance!=="neural")throw new Error("The atlas only accepts generated neural face patches.");let{image:o,uv:u,signature:l,capturedAtMs:d}=t;if(t.identityEpoch!==this.identityEpoch||!Li(l)||!Number.isFinite(n)||!Number.isFinite(d)||n<d||n-d>this.maxAgeMs)return null;if(o.width<1||o.height<1||o.data.length!==o.width*o.height*4)throw new Error("Invalid neural patch dimensions.");if(!u.length||u.length%2||!u.every(Number.isFinite))throw new Error("Invalid neural patch UVs.");let c=o.data.byteLength+u.byteLength;if(c>this.maxBytes)return null;this.prune(n);let a=this.entries.findIndex(i=>gn(i.signature,l)&&sa.every(s=>Math.abs(i.signature[s]-l[s])<=aa[s]*.25));for(a>=0&&this.removeAt(a);this.entries.length>=this.maxEntries||this.bytes+c>this.maxBytes;)this.evictOldest();let r={id:++this.nextId,identityEpoch:t.identityEpoch,signature:{...l},pixels:o.data.slice(),width:o.width,height:o.height,uv:u.slice(),capturedAtMs:d,lastUsedAtMs:n,bytes:c};return this.entries.push(r),this.bytes+=c,this.generated++,r}lookup(t,n,o,u=!0){this.prune(o);let l=null,d=1/0;if(t===this.identityEpoch&&Li(n))for(let c of this.entries){if(!gn(c.signature,n))continue;let a=sa.reduce((r,i)=>r+((c.signature[i]-n[i])/aa[i])**2,0)+(o-c.capturedAtMs)/this.maxAgeMs*.1;a<d&&(d=a,l=c)}return l?(l.lastUsedAtMs=o,u&&this.hits++):u&&this.misses++,l}fresh(t,n){return n-t.capturedAtMs<=this.refreshAfterMs}snapshot(){return{atlasHits:this.hits,atlasMisses:this.misses,atlasEntries:this.entries.length,atlasBytes:this.bytes,atlasEvictions:this.evictions,atlasGenerated:this.generated,atlasMaxAgeMs:this.maxAgeMs,atlasRefreshAfterMs:this.refreshAfterMs}}prune(t){for(let n=this.entries.length-1;n>=0;n--)(t<this.entries[n].capturedAtMs||t-this.entries[n].capturedAtMs>this.maxAgeMs)&&(this.removeAt(n),this.evictions++)}evictOldest(){let t=0;for(let n=1;n<this.entries.length;n++)this.entries[n].lastUsedAtMs<this.entries[t].lastUsedAtMs&&(t=n);this.removeAt(t),this.evictions++}removeAt(t){this.bytes-=this.entries[t].bytes,this.entries.splice(t,1)}};var bn=Object.freeze({maxPatchMs:1500,maxGapMs:650,maxBridgeMs:240,maxTranslation:.65,minScale:.75,maxScale:1.33,maxRoll:15});function H$(e,t,n){if(e.length<468*2||t<=0||n<=0||!e.every(Number.isFinite))return null;let o=e[66],u=e[67],l=e[526],d=e[527],c=Math.hypot(l-o,d-u);if(c<8)return null;let a=Math.hypot(t,n);return{x:(o+l)/2/a,y:(u+d)/2/a,span:c/a,roll:Math.atan2(d-u,l-o)*180/Math.PI}}var la=class{anchor=null;started=null;remember(t){this.anchor={...t,signature:{...t.signature},geometry:{...t.geometry}},this.started=null}reset(){this.anchor=null,this.started=null}allows(t,n,o,u,l=!1){let d=this.anchor;if(!d||!n||!o||!u||!Number.isFinite(t)||t<d.presentedAt||t<d.capturedAt||t-d.capturedAt>bn.maxPatchMs||t-d.presentedAt>bn.maxGapMs)return!1;let c=l?{...n,leftEye:d.signature.leftEye,rightEye:d.signature.rightEye}:n;if(!gn(d.signature,c))return!1;let a=d.geometry,r=o.span/a.span,i=Math.abs((o.roll-a.roll+540)%360-180);return!Object.values(o).every(Number.isFinite)||r<bn.minScale||r>bn.maxScale||i>bn.maxRoll||Math.hypot(o.x-a.x,o.y-a.y)/a.span>bn.maxTranslation?!1:(this.started===null&&(this.started=t),t-this.started<=bn.maxBridgeMs)}};var yn=Object.freeze({holdMs:180,occludedFraction:.12,freshPatchMs:350,staleFadeMs:180,maskFadeMs:100,recoverMs:100}),Ed=e=>Math.max(0,Math.min(1,e)),da=class{phase="lost";opacity=0;lastNow=-1/0;lastTrackedAt=-1/0;commitVersion=0;lastCommitAt=-1/0;requiredCommitVersion=0;needsFresh=!0;recoveryStartedAt=null;recoveryFrom=0;maskLostAt=null;wasCovered=!1;wasStale=!1;resetVersion=-1;commit(t){if(!Number.isFinite(t))throw new RangeError("TemporalFace.commit needs a finite monotonic time.");t<this.lastCommitAt||(this.lastCommitAt=t,this.commitVersion++)}reset(){this.phase="lost",this.opacity=0,this.lastTrackedAt=-1/0,this.requiredCommitVersion=this.commitVersion,this.needsFresh=!0,this.recoveryStartedAt=null,this.recoveryFrom=0,this.maskLostAt=null,this.wasCovered=!1,this.wasStale=!1,this.resetVersion=this.commitVersion}awaitFresh(){this.requiredCommitVersion=this.commitVersion,this.needsFresh=!0,this.recoveryStartedAt=null}lose(t){let n=this.phase!=="lost"||t&&this.resetVersion!==this.commitVersion;return this.reset(),{opacity:0,allowHeldGeometry:!1,reset:n,phase:"lost"}}advanceRecovery(t,n,o,u){if(this.needsFresh&&t.tracked&&t.maskFresh&&!o&&this.commitVersion>this.requiredCommitVersion&&(this.needsFresh=!1,this.recoveryStartedAt=n,this.recoveryFrom=this.opacity),this.needsFresh)return this.opacity=Math.min(this.opacity,u),!1;let l=this.recoveryStartedAt===null?1:Ed((n-this.recoveryStartedAt)/yn.recoverMs);return this.opacity=Math.min(this.recoveryFrom+(1-this.recoveryFrom)*l,u),l===1&&(this.recoveryStartedAt=null),l===1}frame(t){if(!Number.isFinite(t.now))throw new RangeError("TemporalFace.frame needs a finite monotonic time.");let n=Math.max(this.lastNow,t.now);if(this.lastNow=n,!t.compatible||!t.hasPatch||!Number.isFinite(t.patchAge)||t.patchAge<0)return this.lose(t.hasPatch);let o=t.maskFresh&&Number.isFinite(t.occludedFraction)&&t.occludedFraction>=yn.occludedFraction,u=!t.tracked&&this.opacity>0&&o&&t.motionStable&&n-this.lastTrackedAt<=yn.holdMs;if(!t.tracked&&!u)return this.lose(t.hasPatch);t.tracked&&(this.lastTrackedAt=n);let l=t.patchAge>yn.freshPatchMs;l&&!this.wasStale&&this.awaitFresh(),this.wasStale=l;let d=Ed(1-(t.patchAge-yn.freshPatchMs)/yn.staleFadeMs);!t.maskFresh&&this.maskLostAt===null?(this.maskLostAt=n,this.awaitFresh()):t.maskFresh&&this.maskLostAt!==null&&(this.maskLostAt=null,this.awaitFresh());let c=this.maskLostAt===null?1:Ed(1-(n-this.maskLostAt)/yn.maskFadeMs),a=Math.min(d,c);return o||u?(!this.wasCovered&&!(this.needsFresh&&this.opacity===0)&&this.awaitFresh(),this.wasCovered=!0,this.phase="cover-hold",u?(this.awaitFresh(),this.opacity=Math.min(this.opacity,a)):this.advanceRecovery(t,n,l,a),{opacity:this.opacity,allowHeldGeometry:u,reset:!1,phase:this.phase}):(this.wasCovered&&(this.wasCovered=!1,this.awaitFresh()),this.phase=this.advanceRecovery(t,n,l,a)?"live":"recover",{opacity:this.opacity,allowHeldGeometry:!1,reset:!1,phase:this.phase})}};var IP=350;function ji(e,t,n,o,u=!1){return u&&e&&t&&(e={...e,leftEye:t.leftEye,rightEye:t.rightEye}),Number.isFinite(o)&&Number.isFinite(n)&&o>=n&&o-n<=IP&&gn(e,t)}function K$(e,t){if(!e||t.at<=e.at)return 1;let n=Math.max(.001,(t.at-e.at)/1e3),o=Math.max(.001,t.span,e.span),u=Math.hypot(t.x-e.x,t.y-e.y)/o/n,l=Math.abs((t.signature?.yaw||0)-(e.signature?.yaw||0))/n;return u>.35||l>15||!gn(e.signature,t.signature)?0:1}var Ee=128,Rd=0,Md=255,OP=.3,Zd=null,qn=null,vn=null,Gi="wasm",xn,Fd=null,Gn=null,Vi=null,fa=0,Ir=null,nT=0,iT=0,ba=0,ma=0,Bd=0,Ld=0,ya=new ra,ca=!1,_a=new Map,Wi=!0,wa=new Map,st,Ad=null,Or,Er=null,Pd=0,pa=0;var Ta=new OffscreenCanvas(Ee,Ee),oT=Ta.getContext("2d"),ga=new OffscreenCanvas(Ee,Ee),ha=ga.getContext("2d",{willReadFrequently:!0}),_n=384,Yd=()=>{let e=new OffscreenCanvas(_n,_n);return{canvas:e,ctx:e.getContext("2d",{willReadFrequently:!0}),ox:0,oy:0,k:1}},aT=Yd(),X$=Yd(),Z$=Yd(),sT=new OffscreenCanvas(Ee,Ee),zt=sT.getContext("2d",{willReadFrequently:!0}),Wn=[],uT=0,Rt=0,rr=new ua,Hi=!1,jd=!1,Y$=0,va=0,at=null,Hn=null,Kn=new da,xa=new na,Ui=0,Ud=0,Vd={safeToPresent:!1,tracked:!1,opacity:0,phase:"lost",patchAgeMs:null},kd=0,Dd=0,$n=!0,Ar=!1,lT=0,J$=!1,Vn=null,qi=!1,Ke=null,wn=null,Ht=null,qd=new la,Gd=!0,$a=!1,Cd=0,Q$=0,Wd=!1,Hd=-1/0;function Nd(){qd.reset(),Ht=null,wn=null,$a=!1,Wd=!1,Hd=-1/0}function dT(e,t,n,o){oT.putImageData(e,0,0),st.setFace(Ta,t,$a),wn={image:e,uv:t.slice(),signature:n?{...n}:null,at:o}}var eT=Promise.resolve(),Jd=e=>{let t=eT.then(e);return eT=t.catch(()=>{}),t},gt=(e,t=[])=>self.postMessage(e,t),cT=e=>e<=0?0:e>=1?1:e*e*(3-2*e),pT=(e,t)=>t<=0?1:(performance.now()-e)/t;function Kd(e){if(!Vi)return null;let t=oa(Vi,e);if(!Gn)return t;let n=cT(pT(nT,iT));return n>=1?(Gn=null,t):Sd(oa(Gn,e),t,n)}var tT=e=>Id(e.map(t=>({latent:Fd?L$(t.embedding,Fd):Un(t.embedding),yaw:t.yaw}))),EP=.3,Xd=()=>ba+(ma-ba)*cT(pT(Bd,Ld));async function AP(e,t){let n=await Mn.create(new Uint8Array(e),ea(t,xn));return{run:async(o,u)=>(await n.run({target:new ot("float32",o,[1,3,Ee,Ee]),source:new ot("float32",u,[1,512])})).output.data,release:()=>n.release()}}async function zd(e,t){let n=null,o=new Float32Array(3*Ee*Ee).fill(.5),u=new Float32Array(512).fill(.04),l=t.filter(d=>d!=="wasm").length>1;for(let d of t){if(d==="wasm"&&n)break;try{let c=performance.now(),a=await AP(e,d);await a.run(o,u),gt({type:"log",message:`${d}: ready in ${Math.round(performance.now()-c)} ms`});let r=1/0;if(l&&d!=="wasm"){for(let i=0;i<5;i++){let s=performance.now();await a.run(o,u),r=Math.min(r,performance.now()-s)}gt({type:"log",message:`${d}: ${r.toFixed(1)} ms per swap`})}!n||r<n.ms?(await n?.s.release(),n={s:a,b:d,ms:r}):await a.release()}catch(c){gt({type:"log",message:`${d} unavailable: ${c instanceof Error?c.message:c}`})}}if(!n)throw new Error("No way to run the face model on this device.");return n}function hT(e,t,n){return ga.width!==n&&(ga.width=n,ga.height=n),ha.setTransform(...E$(t)),ha.drawImage(e,0,0),ha.setTransform(1,0,0,1,0,0),ha.getImageData(0,0,n,n)}function Qd(e,t,n){let o=1/0,u=1/0,l=-1/0,d=-1/0;for(let p of A$){let h=n[p*2],m=n[p*2+1];o=Math.min(o,h),u=Math.min(u,m),l=Math.max(l,h),d=Math.max(d,m)}let c=1.6*Math.max(l-o,d-u),a=(o+l-c)/2,r=(u+d-c)/2,i=_n/c;e.ctx.clearRect(0,0,_n,_n),e.ctx.drawImage(t,a,r,c,c,0,0,_n,_n),e.ox=a,e.oy=r,e.k=i;let s=new Float32Array(n.length);for(let p=0;p<n.length;p+=2)s[p]=(n[p]-a)*i,s[p+1]=(n[p+1]-r)*i;return s}function PP(e,t,n){return new ot("float32",fT(e,t,n),[1,3,e.height,e.width])}function fT(e,t,n){let o=e.width*e.height,u=e.data,l=new Float32Array(3*o);for(let d=0;d<o;d++)l[d]=(u[d*4]-t)/n,l[o+d]=(u[d*4+1]-t)/n,l[2*o+d]=(u[d*4+2]-t)/n;return l}function kP(e){let t=e.map(u=>u*Ee),{away:n}=Yo(Or,t);zt.clearRect(0,0,Ee,Ee),zt.filter="blur(3px)",zt.fillStyle="#fff",zt.beginPath();let o=Or.triangles;for(let u=0;u<n.length;u++){let[l,d,c]=[o[u*3],o[u*3+1],o[u*3+2]];u>=Or.skin||n[u]||Or.weights[l]<1||Or.weights[d]<1||Or.weights[c]<1||(zt.moveTo(t[l*2],t[l*2+1]),zt.lineTo(t[d*2],t[d*2+1]),zt.lineTo(t[c*2],t[c*2+1]),zt.closePath())}return zt.fill("nonzero"),zt.filter="none",zt.getImageData(0,0,Ee,Ee).data}async function DP(e,t,n,o){let u=performance.now(),l=Rt,d=await Jd(()=>Zd.run(fT(e,Rd,Md),n));if(uT++,l!==Rt)return new ImageData(Ee,Ee);for(let w=0;w<d.length;w++)d[w]=(d[w]*Md+Rd)/255;let c=Ee*Ee,a=e.data,r=[0,0,0],i=[0,0,0],s=0;for(let w=0;w<c;w++)if(!(t[w*4+3]/255<.5)){s++;for(let T=0;T<3;T++)r[T]+=a[w*4+T],i[T]+=d[T*c+w]*255}let p=s?[0,1,2].map(w=>(r[w]-i[w])/s*OP):[0,0,0],h=wa.get(o),m=Wi?[0,0,0]:h?h.map((w,y)=>w+(p[y]-w)*.4):p;if(Wi){let w=_a.get(o);w||(w=q$(),_a.set(o,w)),G$(d,a,t,Ee,Ee,w)}wa.set(o,m);let b=new ImageData(Ee,Ee),x=b.data;for(let w=0;w<c;w++)x[w*4]=d[w]*255+m[0],x[w*4+1]=d[c+w]*255+m[1],x[w*4+2]=d[2*c+w]*255+m[2],x[w*4+3]=255;return Wn.push(performance.now()-u),Wn.length>30&&Wn.shift(),b}async function mT(e,t,n,o,u=null){let l=bd(yd(t,1,1,2),gd(Ee)),d=hT(e.canvas,l,Ee),c=t.length/2,a=new Float32Array(c*2);for(let i=0;i<c;i++){let[s,p]=Jo(l,[t[i*2],t[i*2+1]]);a[i*2]=s/Ee,a[i*2+1]=p/Ee}let r=kP(a);if(u){let{mask:i,w:s,h:p,ride:h=[1,0,0,0,1,0]}=u,m=O$(l),b=i.width/s,x=i.height/p;for(let w=0;w<Ee;w++)for(let y=0;y<Ee;y++){let[T,S]=Jo(m,[y+.5,w+.5]),[E,P]=Jo(h,[T/e.k+e.ox,S/e.k+e.oy]),k=Math.floor(E*b),I=Math.floor(P*x);k>=0&&I>=0&&k<i.width&&I<i.height&&i.data[I*i.width+k]<128&&(r[(w*Ee+y)*4+3]=0)}}return{image:await DP(d,r,n,o),uv:a}}async function rT(e,t){if(!qn){if(!vn)throw new Error("The identity model isn\u2019t loaded.");qn=await Mn.create(new Uint8Array(vn),ea(Gi==="webnn"?"webgpu":Gi,xn)).catch(()=>Mn.create(new Uint8Array(vn),ea("wasm",xn))),vn=null}let n=new Float32Array(t.length/3*2);for(let c=0;c<n.length/2;c++)n[c*2]=t[c*3]*e.width,n[c*2+1]=t[c*3+1]*e.height;let o=Qd(X$,e,n),u=hT(X$.canvas,bd(yd(o,1,1,2),gd(112)),112),l=qn,d=await Jd(()=>l.run({[l.inputNames[0]]:PP(u,127.5,127.5)}));return new Float32Array(d[l.outputNames[0]].data)}function gT(e,t=!1){e.id!==Hn&&($n&&!ji(e.signature,at,e.capturedAtMs,performance.now(),Ar)||(dT(new ImageData(e.pixels.slice(),e.width,e.height),e.uv,e.signature,e.capturedAtMs),Hn=e.id,Ke={signature:e.signature,at:e.capturedAtMs},t&&Kn.commit(performance.now())))}async function CP(e,t,n,o,u,l,d,c){let a=Rt,r=va,{image:i,uv:s}=await mT(aT,e,t,"live",u&&{mask:u,w:n,h:o,ride:l});if(!(a!==Rt||r!==va)){if($n&&!ji(d,at,c,performance.now(),Ar)){lT++;return}if(Hi){rr.put({provenance:"neural",identityEpoch:a,signature:d,image:i,uv:s,capturedAtMs:c},performance.now());let p=rr.lookup(Rt,at,performance.now(),!1);p&&gT(p,!0);return}dT(i,s,d,c),Ke={signature:d,at:c},Kn.commit(performance.now())}}function NP(e,t,n,o){if(!e||!t)return 0;let u=0,l=0;for(let d=0;d<t.length;d+=12){let c=Math.round(t[d]*e.width/n),a=Math.round(t[d+1]*e.height/o);c>=0&&a>=0&&c<e.width&&a<e.height&&(u+=1-e.data[a*e.width+c]/255,l++)}return l?u/l:0}function zP(e,t,n,o){let u="displayWidth"in e?e.displayWidth:e.width,l="displayHeight"in e?e.displayHeight:e.height,d=performance.now(),c=Xd();at=t?W$(t,u,l,n):null;let a=qi;if(t){let M={x:t[3],y:t[4],span:Math.hypot(t[99]-t[789],t[100]-t[790]),at:o,signature:at};a=K$(Vn,M)>0,qi=a,st.setTransitionScale($n&&!a?0:1),Vn=M}let r=Er?xa.update(Er,o):null;t&&!Wd&&Ht&&(Hd=o),Wd=!!t;let i=!!r&&!xa.stale&&F$(r.ts,o)&&r.ts>=Hd,s=t?Array.from({length:t.length/3*2},(M,j)=>t[Math.floor(j/2)*3+j%2]*(j%2?l:u)):null,p=s?Float32Array.from(s):Ir?.points??null,h=NP(r,p,u,l),m=at??Vn?.signature??null,b=!$n||!!(Ke?.signature&&m&&Math.abs(Ke.signature.yaw-m.yaw)<=12&&Math.abs(Ke.signature.pitch-m.pitch)<=.08),x=Kn.frame({now:d,tracked:!!t,compatible:b,hasPatch:!!Ke,patchAge:Ke?d-Ke.at:1/0,maskFresh:!Er||i,occludedFraction:h,motionStable:a});Ui=x.opacity;let w=null;t?(w=Float32Array.from(ya.filter(s,o)),Ir={points:w,ts:o}):x.allowHeldGeometry&&Ir&&o-Ir.ts<=180?w=Ir.points:(ya.reset(),Ir=null,Vn=null,qi=!1);let y=w?H$(w,u,l):null,T=!!(t&&Ke&&ji(Ke.signature,at,Ke.at,d,Ar)&&Ui>=.999&&(!Er||i)&&h<.65),S=!T&&Gd&&!!t&&!!Ht&&qd.allows(d,at,y,(!Er||i)&&h<.45,Ar);x.reset&&Ke&&(st.clearFace(),Ke=null,Hn=null),S&&Ht&&!Ke&&(oT.putImageData(Ht.image,0,0),st.setFace(Ta,Ht.uv),wn=Ht,Ke={signature:Ht.signature,at:Ht.at}),S&&(st.setTransitionScale(1),Cd++),T&&$a&&Q$++,$a=S;let E=[1,0,0,0,1,0];if(t&&w){fa+=(n-fa)*EP;let M=Kd(fa),j=Hi&&c>.001&&M?rr.lookup(Rt,at,d):null;j&&$n&&!ji(j.signature,at,j.capturedAtMs,d,Ar)&&(j=null),j&&gT(j);let Z=!!j&&rr.fresh(j,d);if(Z&&!ca&&Y$++,c>.001&&!ca&&M&&Zd&&!Z){ca=!0;let V=Qd(aT,e,w);CP(V,M,u,l,r,E,at,d).catch(D=>gt({type:"log",message:`swap failed: ${D}`})).finally(()=>{ca=!1})}}J$=x.phase!=="live";let P=st.draw(e,u,l,w,c*(S?1:Ui),r,E),k=Ke?Math.max(0,d-Ke.at):null,I=!!(P&&T);return I&&wn&&at&&y&&(Ht=wn,qd.remember({capturedAt:wn.at,presentedAt:d,signature:wn.signature??at,geometry:y})),Vd={safeToPresent:I||!!(P&&S),tracked:!!t,opacity:S?1:Ui,phase:S?"reproject":x.phase,patchAgeMs:k,bridging:S,reprojectedFrames:Cd},P&&r&&(Pd+=Math.max(0,o-r.ts),pa++),kd++,d-Dd>1e3&&(gt({type:"stats",neuralRuns:uT,fps:kd*1e3/(d-Dd||1),inferMs:Wn.length?Wn.reduce((M,j)=>M+j,0)/Wn.length:0,backend:Gi,maskAgeMs:pa?Math.round(Pd/pa):null,experiments:{atlasEnabled:Hi,regionalUpdates:jd,...rr.snapshot(),atlasRefreshSkips:Y$,motionGuard:$n,preserveEyes:Ar,lightingEnabled:Wi,motionRejected:lT,motionHolding:J$,recoveryOpacity:Ui,detailTransfer:Ud,occludedFraction:h,occlusionMaskStale:!!Er&&!i,reprojectionEnabled:Gd,reprojectedFrames:Cd,bridgeRecoveries:Q$}}),kd=0,Dd=d,Pd=0,pa=0),st.canvas}self.onmessage=async e=>{let t=e.data;try{if(t.type==="init"){if(xn=t.caps,t.runtimeParts?.length){let a=t.runtimeParts.reduce((s,p)=>s+(p.bytes||0),0),r=new Uint8Array(a),i=0;for(let s=0;s<t.runtimeParts.length;s++){let p=await $$(`runtime-part-${s+1}`,t.runtimeParts[s]);if(i+p.byteLength>a)throw new Error("AI runtime parts exceed declared size");r.set(new Uint8Array(p),i),i+=p.byteLength}if(i!==a)throw new Error("AI runtime parts are incomplete");le.wasm.wasmBinary=r}t.wasmPaths&&(le.wasm.wasmPaths=t.wasmPaths),le.wasm.numThreads=xn.wasmThreads?Math.max(1,Math.min(8,xn.cores-1)):1;let n=t.model==="hyperswap";[Ee,Rd,Md]=n?[256,127.5,127.5]:[128,0,255];for(let a of[Ta,sT])a.width=Ee,a.height=Ee;Fd=n?null:B$(t.swapper);let o=R$(xn).filter(a=>!(n&&a==="webnn")),u=t.swapper,{backend:l,fallback:d}=t,c=l==="auto"?await zd(u,o):await zd(u,[l]).catch(a=>{if(!d)throw a;return zd(u,o.filter(r=>r!==l))});Zd=c.s,Gi=c.b,vn=t.arcface??null,Or=t.mesh,st=new Fi(t.mesh),rr.clear(Rt),t.masks&&(t.masks.onmessage=a=>{Er=a.data}),gt({type:"ready",backend:Gi})}else if(t.type==="experiments"){let n=Hi!==t.atlas;Hi=t.atlas,jd=t.regions,st.setRegionalUpdates(jd),Gd=t.reprojection??!0,st.setSeamMatching(t.seamMatching??!0),Ar=t.preserveEyes??!1,$n=t.motionGuard??!0,st.setPreserveEyes(Ar),Ud=Math.max(0,Math.min(1,Number(t.detailTransfer)||0)),st.setDetailTransfer(Ud);let o=t.lighting??!0;o!==Wi&&(Nd(),_a.clear(),wa.clear(),va++,rr.clear(Rt),Ke=null,Hn=null,st.clearFace(),Kn.reset()),Wi=o,(n||t.clearAtlas)&&(Nd(),Ir=null,ya.reset(),xa.reset(),Er=null,va++,rr.clear(Rt),Hn=null,at=null,st.clearFace(),Ke=null,Vn=null,qi=!1,Kn.reset())}else if(t.type==="release-arcface")await Jd(async()=>{qn&&(await qn.release(),qn=null),vn=null}),gt({type:"released",id:t.id});else if(t.type==="arcface")vn=t.bytes;else if(t.type==="identity"){Nd(),Rt++,rr.clear(Rt),Hn=null,at=null,st?.clearFace(),Ir=null,ya.reset(),wa.clear(),_a.clear(),Ke=null,Vn=null,qi=!1,Kn.reset(),xa.reset();let n=t.views?null:t.embedding??(t.image&&t.landmarks?await rT(t.image,t.landmarks):null);t.image?.close();let o=t.views??(n?[{embedding:n,yaw:0}]:null);if(!o?.length)throw new Error("No face found in that picture.");Gn=Vi?Gn?[{latent:Kd(fa),yaw:0}]:Vi:null,Vi=tT(o),nT=performance.now(),iT=Gn?t.morphMs:0,ma===0&&(ba=Xd(),ma=1,Bd=performance.now(),Ld=t.morphMs||300);let u=o.reduce((l,d)=>Math.abs(d.yaw)<Math.abs(l.yaw)?d:l).embedding.slice();gt({type:"identity",id:t.id,embedding:u},[u.buffer])}else if(t.type==="embed"){let n=[];for(let o of t.faces)n.push(await rT(t.image,o));t.image.close(),gt({type:"embeddings",id:t.id,embeddings:n},n.map(o=>o.buffer))}else if(t.type==="still"){let n=t.frame.width,o=t.frame.height,u=[];for(let d of t.faces){let c=d.identity?oa(tT(d.identity),d.yaw):Kd(d.yaw);if(!c)continue;let a=Qd(Z$,t.frame,d.points),{image:r,uv:i}=await mT(Z$,a,c,d.key,t.mask&&{mask:t.mask,w:n,h:o});u.push({image:r,uv:i,points:d.points})}Ad??=new Fi(Or),Ad.drawStill(t.frame,n,o,u,t.mask),t.frame.close();let l=Ad.canvas.transferToImageBitmap();gt({type:"frame",id:t.id,frame:l},[l])}else if(t.type==="strength")ba=Xd(),ma=t.value,Bd=performance.now(),Ld=t.ms;else if(t.type==="frame"){let n=zP(t.frame,t.landmarks,t.yaw,t.ts);if(typeof VideoFrame<"u"&&t.frame instanceof VideoFrame){let u=new VideoFrame(n,{timestamp:t.frame.timestamp});t.frame.close(),gt({type:"frame",id:t.id,frame:u,presentation:Vd},[u])}else{t.frame.close();let u=n.transferToImageBitmap();gt({type:"frame",id:t.id,frame:u,presentation:Vd},[u])}}}catch(n){t.type==="frame"&&t.frame.close?.(),gt({type:"error",id:"id"in t?t.id:void 0,message:n instanceof Error?n.message:String(n)})}};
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
