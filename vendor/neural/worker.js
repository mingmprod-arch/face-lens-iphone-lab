var Sr=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var R3=Object.create,Io=Object.defineProperty,M3=Object.getOwnPropertyDescriptor,B3=Object.getOwnPropertyNames,F3=Object.getPrototypeOf,L3=Object.prototype.hasOwnProperty,ru=(e=>typeof Sr<"u"?Sr:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof Sr<"u"?Sr:t)[n]}):e)(function(e){if(typeof Sr<"u")return Sr.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),C=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(a){throw n=[a],a}},ne=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},nn=(e,t)=>{for(var n in t)Io(e,n,{get:t[n],enumerable:!0})},by=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let u of B3(t))!L3.call(e,u)&&u!==n&&Io(e,u,{get:()=>t[u],enumerable:!(a=M3(t,u))||a.enumerable});return e},ce=(e,t,n)=>(n=e!=null?R3(F3(e)):{},by(t||!e||!e.__esModule?Io(n,"default",{value:e,enumerable:!0}):n,e)),vn=e=>by(Io({},"__esModule",{value:!0}),e),Ln,nr,Zr,hp,yy,_y=C(()=>{"use strict";Ln=new Map,nr=[],Zr=(e,t,n)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let a=Ln.get(e);if(a===void 0)Ln.set(e,{backend:t,priority:n});else{if(a.priority>n)return;if(a.priority===n&&a.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let u=nr.indexOf(e);u!==-1&&nr.splice(u,1);for(let l=0;l<nr.length;l++)if(Ln.get(nr[l]).priority<=n){nr.splice(l,0,e);return}nr.push(e)}return}throw new TypeError("not a valid backend")},hp=async e=>{let t=Ln.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{return n||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(a){return n||(t.error=`${a}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},yy=async e=>{let t=e.executionProviders||[],n=t.map(o=>typeof o=="string"?o:o.name),a=n.length===0?nr:n,u,l=[],d=new Set;for(let o of a){let r=await hp(o);typeof r=="string"?l.push({name:o,err:r}):(u||(u=r),u===r&&d.add(o))}if(!u)throw new Error(`no available backend found. ERR: ${l.map(o=>`[${o.name}] ${o.err}`).join(", ")}`);for(let{name:o,err:r}of l)n.includes(o)&&console.warn(`removing requested execution provider "${o}" from session options because it is not available: ${r}`);let c=t.filter(o=>d.has(typeof o=="string"?o:o.name));return[u,new Proxy(e,{get:(o,r)=>r==="executionProviders"?c:Reflect.get(o,r)})]}}),j3=C(()=>{"use strict";_y()}),wy,U3=C(()=>{"use strict";wy="1.30.0"}),Ia,Ye,vy=C(()=>{"use strict";U3(),Ia="warning",Ye={wasm:{},webgl:{},webgpu:{},versions:{common:wy},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Ia=e}},get logLevel(){return Ia}},Object.defineProperty(Ye,"logLevel",{enumerable:!0})}),le,V3=C(()=>{"use strict";vy(),le=Ye}),xy,$y,q3=C(()=>{"use strict";xy=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let a=n.getContext("2d");if(a!=null){let u,l;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],l=e.dims[3]):(u=e.dims[3],l=e.dims[2]);let d=t?.format!==void 0?t.format:"RGB",c=t?.norm,o,r;c===void 0||c.mean===void 0?o=[255,255,255,255]:typeof c.mean=="number"?o=[c.mean,c.mean,c.mean,c.mean]:(o=[c.mean[0],c.mean[1],c.mean[2],0],c.mean[3]!==void 0&&(o[3]=c.mean[3])),c===void 0||c.bias===void 0?r=[0,0,0,0]:typeof c.bias=="number"?r=[c.bias,c.bias,c.bias,c.bias]:(r=[c.bias[0],c.bias[1],c.bias[2],0],c.bias[3]!==void 0&&(r[3]=c.bias[3]));let i=l*u,s=0,p=i,h=i*2,m=-1;d==="RGBA"?(s=0,p=i,h=i*2,m=i*3):d==="RGB"?(s=0,p=i,h=i*2):d==="RBG"&&(s=0,h=i,p=i*2);for(let b=0;b<l;b++)for(let x=0;x<u;x++){let $=(e.data[s++]-r[0])*o[0],_=(e.data[p++]-r[1])*o[1],S=(e.data[h++]-r[2])*o[2],O=m===-1?255:(e.data[m++]-r[3])*o[3];a.fillStyle="rgba("+$+","+_+","+S+","+O+")",a.fillRect(x,b,1,1)}if("toDataURL"in n)return n.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},$y=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),a;if(n!=null){let u,l,d;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(u=e.dims[2],l=e.dims[1],d=e.dims[3]):(u=e.dims[3],l=e.dims[2],d=e.dims[1]);let c=t!==void 0&&t.format!==void 0?t.format:"RGB",o=t?.norm,r,i;o===void 0||o.mean===void 0?r=[255,255,255,255]:typeof o.mean=="number"?r=[o.mean,o.mean,o.mean,o.mean]:(r=[o.mean[0],o.mean[1],o.mean[2],255],o.mean[3]!==void 0&&(r[3]=o.mean[3])),o===void 0||o.bias===void 0?i=[0,0,0,0]:typeof o.bias=="number"?i=[o.bias,o.bias,o.bias,o.bias]:(i=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(i[3]=o.bias[3]));let s=l*u;if(t!==void 0&&(t.format!==void 0&&d===4&&t.format!=="RGBA"||d===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let p=4,h=0,m=1,b=2,x=3,$=0,_=s,S=s*2,O=-1;c==="RGBA"?($=0,_=s,S=s*2,O=s*3):c==="RGB"?($=0,_=s,S=s*2):c==="RBG"&&($=0,S=s,_=s*2),a=n.createImageData(u,l);for(let E=0;E<l*u;h+=p,m+=p,b+=p,x+=p,E++)a.data[h]=(e.data[$++]-i[0])*r[0],a.data[m]=(e.data[_++]-i[1])*r[1],a.data[b]=(e.data[S++]-i[2])*r[2],a.data[x]=O===-1?255:(e.data[O++]-i[3])*r[3]}else throw new Error("Can not access image data");return a}}),qi,Ty,Iy,Sy,Oy,Ey,G3=C(()=>{"use strict";ul(),qi=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:n,width:a}=t,u=t.norm??{mean:255,bias:0},l,d;typeof u.mean=="number"?l=[u.mean,u.mean,u.mean,u.mean]:l=[u.mean[0],u.mean[1],u.mean[2],u.mean[3]??255],typeof u.bias=="number"?d=[u.bias,u.bias,u.bias,u.bias]:d=[u.bias[0],u.bias[1],u.bias[2],u.bias[3]??0];let c=t.format!==void 0?t.format:"RGBA",o=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",r=n*a,i=o==="RGBA"?new Float32Array(r*4):new Float32Array(r*3),s=4,p=0,h=1,m=2,b=3,x=0,$=r,_=r*2,S=-1;c==="RGB"&&(s=3,p=0,h=1,m=2,b=-1),o==="RGBA"?S=r*3:o==="RBG"?(x=0,_=r,$=r*2):o==="BGR"&&(_=0,$=r,x=r*2);for(let O=0;O<r;O++,p+=s,m+=s,h+=s,b+=s)i[x++]=(e[p]+d[0])/l[0],i[$++]=(e[h]+d[1])/l[1],i[_++]=(e[m]+d[2])/l[2],S!==-1&&b!==-1&&(i[S++]=(e[b]+d[3])/l[3]);return o==="RGBA"?new dt("float32",i,[1,4,n,a]):new dt("float32",i,[1,3,n,a])},Ty=async(e,t)=>{let n=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,a=typeof ImageData<"u"&&e instanceof ImageData,u=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,l=typeof e=="string",d,c=t??{},o=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},r=i=>typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||i instanceof OffscreenCanvas?i.getContext("2d"):null;if(n){let i=o();i.width=e.width,i.height=e.height;let s=r(i);if(s!=null){let p=e.height,h=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(p=t.resizedHeight,h=t.resizedWidth),t!==void 0){if(c=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");c.tensorFormat="RGBA",c.height=p,c.width=h}else c.tensorFormat="RGBA",c.height=p,c.width=h;s.drawImage(e,0,0),d=s.getImageData(0,0,h,p).data}else throw new Error("Can not access image data")}else if(a){let i,s;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(i=t.resizedHeight,s=t.resizedWidth):(i=e.height,s=e.width),t!==void 0&&(c=t),c.format="RGBA",c.height=i,c.width=s,t!==void 0){let p=o();p.width=s,p.height=i;let h=r(p);if(h!=null)h.putImageData(e,0,0),d=h.getImageData(0,0,s,i).data;else throw new Error("Can not access image data")}else d=e.data}else if(u){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let i=o();i.width=e.width,i.height=e.height;let s=r(i);if(s!=null){let p=e.height,h=e.width;return s.drawImage(e,0,0,h,p),d=s.getImageData(0,0,h,p).data,c.height=p,c.width=h,qi(d,c)}else throw new Error("Can not access image data")}else{if(l)return new Promise((i,s)=>{let p=o(),h=r(p);if(!e||!h)return s();let m=new Image;m.crossOrigin="Anonymous",m.src=e,m.onload=()=>{p.width=m.width,p.height=m.height,h.drawImage(m,0,0,p.width,p.height);let b=h.getImageData(0,0,p.width,p.height);c.height=p.height,c.width=p.width,i(qi(b.data,c))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(d!==void 0)return qi(d,c);throw new Error("Input data provided is not supported - aborted tensor creation")},Iy=(e,t)=>{let{width:n,height:a,download:u,dispose:l}=t,d=[1,a,n,4];return new dt({location:"texture",type:"float32",texture:e,dims:d,download:u,dispose:l})},Sy=(e,t)=>{let{dataType:n,dims:a,download:u,dispose:l}=t;return new dt({location:"gpu-buffer",type:n??"float32",gpuBuffer:e,dims:a,download:u,dispose:l})},Oy=(e,t)=>{let{dataType:n,dims:a,download:u,dispose:l}=t;return new dt({location:"ml-tensor",type:n??"float32",mlTensor:e,dims:a,download:u,dispose:l})},Ey=(e,t,n)=>new dt({location:"cpu-pinned",type:e,data:t,dims:n??[t.length]})}),Gr,ni,Sa,Ay,W3=C(()=>{"use strict";Gr=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),ni=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Sa=!1,Ay=()=>{if(!Sa){Sa=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,n=globalThis.Float16Array,a=typeof n<"u"&&n.from;e&&(Gr.set("int64",BigInt64Array),ni.set(BigInt64Array,"int64")),t&&(Gr.set("uint64",BigUint64Array),ni.set(BigUint64Array,"uint64")),a?(Gr.set("float16",n),ni.set(n,"float16")):Gr.set("float16",Uint16Array)}}}),Py,ky,H3=C(()=>{"use strict";ul(),Py=e=>{let t=1;for(let n=0;n<e.length;n++){let a=e[n];if(typeof a!="number"||!Number.isSafeInteger(a))throw new TypeError(`dims[${n}] must be an integer, got: ${a}`);if(a<0)throw new RangeError(`dims[${n}] must be a non-negative integer, got: ${a}`);t*=a}return t},ky=(e,t)=>{switch(e.location){case"cpu":return new dt(e.type,e.data,t);case"cpu-pinned":return new dt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new dt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new dt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new dt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),dt,ul=C(()=>{"use strict";q3(),G3(),W3(),H3(),dt=class{constructor(e,t,n){Ay();let a,u;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,a=e.type,u=e.dims,e.location){case"cpu-pinned":{let d=Gr.get(a);if(!d)throw new TypeError(`unsupported type "${a}" to create tensor from pinned buffer`);if(!(e.data instanceof d))throw new TypeError(`buffer should be of type ${d.name}`);this.cpuData=e.data;break}case"texture":{if(a!=="float32")throw new TypeError(`unsupported type "${a}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint64"&&a!=="int8"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let d,c;if(typeof e=="string")if(a=e,c=n,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");d=t}else{let o=Gr.get(e);if(o===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&o===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${o.name} as data.`);e==="uint64"||e==="int64"?d=o.from(t,BigInt):d=o.from(t)}else if(t instanceof o)d=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")d=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&o!==Uint16Array)d=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${a} tensor's data must be type of ${o}`)}else if(c=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let o=typeof e[0];if(o==="string")a="string",d=e;else if(o==="boolean")a="bool",d=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${o}.`)}else if(e instanceof Uint8ClampedArray)a="uint8",d=Uint8Array.from(e);else{let o=ni.get(e.constructor);if(o===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);a=o,d=e}if(c===void 0)c=[d.length];else if(!Array.isArray(c))throw new TypeError("A tensor's dims must be a number array");u=c,this.cpuData=d,this.dataLocation="cpu"}let l=Py(u);if(this.cpuData&&l!==this.cpuData.length&&!((a==="uint4"||a==="int4")&&Math.ceil(l/2)===this.cpuData.length))throw new Error(`Tensor's size(${l}) does not match data length(${this.cpuData.length}).`);this.type=a,this.dims=u,this.size=l}static async fromImage(e,t){return Ty(e,t)}static fromTexture(e,t){return Iy(e,t)}static fromGpuBuffer(e,t){return Sy(e,t)}static fromMLTensor(e,t){return Oy(e,t)}static fromPinnedBuffer(e,t,n){return Ey(e,t,n)}toDataURL(e){return xy(this,e)}toImageData(e){return $y(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return ky(this,e)}}}),it,Dy=C(()=>{"use strict";ul(),it=dt}),ho,Oa,Ft,Pt,Yr,Jr,Cy=C(()=>{"use strict";vy(),ho=(e,t)=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||console.timeStamp(`${e}::ORT::${t}`)},Oa=(e,t)=>{let n=new Error().stack?.split(/\r\n|\r|\n/g)||[],a=!1;for(let u=0;u<n.length;u++){if(a&&!n[u].includes("TRACE_FUNC")){let l=`FUNC_${e}::${n[u].trim().split(" ")[1]}`;t&&(l+=`::${t}`),ho("CPU",l);return}n[u].includes("TRACE_FUNC")&&(a=!0)}},Ft=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||Oa("BEGIN",e)},Pt=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||Oa("END",e)},Yr=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||console.time(`ORT::${e}`)},Jr=e=>{(typeof Ye.trace>"u"?!Ye.wasm.trace:!Ye.trace)||console.timeEnd(`ORT::${e}`)}}),Ny,K3=C(()=>{"use strict";_y(),Dy(),Cy(),Ny=class zy{constructor(t){this.handler=t}async run(t,n,a){Ft(),Yr("InferenceSession.run");let u={},l={};if(typeof t!="object"||t===null||t instanceof it||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let d=!0;if(typeof n=="object"){if(n===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(n instanceof it)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(n)){if(n.length===0)throw new TypeError("'fetches' cannot be an empty array.");d=!1;for(let r of n){if(typeof r!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(r)===-1)throw new RangeError(`'fetches' contains invalid output name: ${r}.`);u[r]=null}if(typeof a=="object"&&a!==null)l=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else{let r=!1,i=Object.getOwnPropertyNames(n);for(let s of this.outputNames)if(i.indexOf(s)!==-1){let p=n[s];(p===null||p instanceof it)&&(r=!0,d=!1,u[s]=p)}if(r){if(typeof a=="object"&&a!==null)l=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else l=n}}else if(typeof n<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let r of this.inputNames)if(typeof t[r]>"u")throw new Error(`input '${r}' is missing in 'feeds'.`);if(d)for(let r of this.outputNames)u[r]=null;let c=await this.handler.run(t,u,l),o={};for(let r in c)if(Object.hasOwnProperty.call(c,r)){let i=c[r];i instanceof it?o[r]=i:o[r]=new it(i.type,i.data,i.dims)}return Jr("InferenceSession.run"),Pt(),o}async release(){return this.handler.dispose()}static async create(t,n,a,u){Ft(),Yr("InferenceSession.create");let l,d={};if(typeof t=="string"){if(l=t,typeof n=="object"&&n!==null)d=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(l=t,typeof n=="object"&&n!==null)d=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let i=t,s=0,p=t.byteLength;if(typeof n=="object"&&n!==null)d=n;else if(typeof n=="number"){if(s=n,!Number.isSafeInteger(s))throw new RangeError("'byteOffset' must be an integer.");if(s<0||s>=i.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${i.byteLength}).`);if(p=t.byteLength-s,typeof a=="number"){if(p=a,!Number.isSafeInteger(p))throw new RangeError("'byteLength' must be an integer.");if(p<=0||s+p>i.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${i.byteLength-s}].`);if(typeof u=="object"&&u!==null)d=u;else if(typeof u<"u")throw new TypeError("'options' must be an object.")}else if(typeof a<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof n<"u")throw new TypeError("'options' must be an object.");l=new Uint8Array(i,s,p)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[c,o]=await yy(d),r=await c.createInferenceSessionHandler(l,o);return Jr("InferenceSession.create"),Pt(),new zy(r)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),In,X3=C(()=>{"use strict";K3(),In=Ny}),Z3=C(()=>{"use strict"}),Y3=C(()=>{"use strict"}),J3=C(()=>{"use strict"}),Q3=C(()=>{"use strict"}),eI={};nn(eI,{InferenceSession:()=>In,TRACE:()=>ho,TRACE_EVENT_BEGIN:()=>Yr,TRACE_EVENT_END:()=>Jr,TRACE_FUNC_BEGIN:()=>Ft,TRACE_FUNC_END:()=>Pt,Tensor:()=>it,env:()=>le,registerBackend:()=>Zr});var tt=C(()=>{"use strict";j3(),V3(),X3(),Dy(),Z3(),Y3(),Cy(),J3(),Q3()});function Wr(e,t,n,a){if(t===void 0)return tI(e);if(n===void 0)Gi(e,t,1);else if(typeof n=="number"&&a===void 0)Gi(e,t,n);else if(typeof n=="string"&&a===void 0)Gi(e,n,1,t);else if(typeof n=="string"&&typeof a=="number")Gi(e,n,a,t);else throw new TypeError("input is valid")}function tI(e){return{verbose:Wr.verbose.bind(null,e),info:Wr.info.bind(null,e),warning:Wr.warning.bind(null,e),error:Wr.error.bind(null,e),fatal:Wr.fatal.bind(null,e)}}function Gi(e,t,n,a){let u=_n[a||""]||_n[""];nu[e]<nu[u.minimalSeverity]||(u.logDateTime&&(t=`${new Date().toISOString()}|${t}`),u.logSourceLocation,Ry[u.provider].log(e,t,a))}var fp,mp,nu,Ry,Ea,_n,We,Aa,Pa,My,jn,kt=C(()=>{"use strict";fp=class{log(e,t,n){}},mp=class{log(e,t,n){console.log(`${this.color(e)} ${n?"\x1B[35m"+n+"\x1B[0m ":""}${t}`)}color(e){switch(e){case"verbose":return"\x1B[34;40mv\x1B[0m";case"info":return"\x1B[32mi\x1B[0m";case"warning":return"\x1B[30;43mw\x1B[0m";case"error":return"\x1B[31;40me\x1B[0m";case"fatal":return"\x1B[101mf\x1B[0m";default:throw new Error(`unsupported severity: ${e}`)}}},nu={verbose:1e3,info:2e3,warning:4e3,error:5e3,fatal:6e3},Ry={none:new fp,console:new mp},Ea={provider:"console",minimalSeverity:"warning",logDateTime:!0,logSourceLocation:!1},_n={"":Ea},(e=>{function t(r,i){e("verbose",r,i)}e.verbose=t;function n(r,i){e("info",r,i)}e.info=n;function a(r,i){e("warning",r,i)}e.warning=a;function u(r,i){e("error",r,i)}e.error=u;function l(r,i){e("fatal",r,i)}e.fatal=l;function d(r){_n={},c("",r||{})}e.reset=d;function c(r,i){if(r==="*")d(i);else{let s=_n[r]||Ea;_n[r]={provider:i.provider||s.provider,minimalSeverity:i.minimalSeverity||s.minimalSeverity,logDateTime:i.logDateTime===void 0?s.logDateTime:i.logDateTime,logSourceLocation:i.logSourceLocation===void 0?s.logSourceLocation:i.logSourceLocation}}}e.set=c;function o(r){let i={};r.logLevel&&(i.minimalSeverity=r.logLevel),c("",i)}e.setWithEnv=o})(Wr||={}),We=Wr,Aa=class{constructor(e,t,n,a,u,l){this.category=e,this.name=t,this.startTime=n,this.endCallback=a,this.timer=u,this.ctx=l}async end(){return this.endCallback(this)}async checkTimer(){if(this.ctx===void 0||this.timer===void 0)throw new Error("No webgl timer found");return this.ctx.endTimer(),this.ctx.waitForQueryAndGetTime(this.timer)}},Pa=class{constructor(e,t,n,a){this.category=e,this.name=t,this.startTime=n,this.endTime=a}},My=class{constructor(e,t,n){this._started=!1,this._flushPointer=0,this._started=!1,this._maxNumberEvents=e===void 0?1e4:e,this._flushBatchSize=t===void 0?10:t,this._flushIntervalInMilliseconds=n===void 0?5e3:n}static create(e){return e===void 0?new this:new this(e.maxNumberEvents,e.flushBatchSize,e.flushIntervalInMilliseconds)}start(){this._started=!0,this._timingEvents=[],this._flushTime=jn(),this._flushPointer=0}stop(){for(this._started=!1;this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer])}event(e,t,n,a){let u=this._started?this.begin(e,t,a):void 0,l=!1,d=n();if(d&&typeof d.then=="function")return l=!0,new Promise((c,o)=>{d.then(async r=>{u&&await u.end(),c(r)},async r=>{u&&await u.end(),o(r)})});if(!l&&u){let c=u.end();if(c&&typeof c.then=="function")return new Promise((o,r)=>{c.then(()=>{o(d)},i=>{r(i)})})}return d}begin(e,t,n){if(!this._started)throw new Error("profiler is not started yet");if(n===void 0){let a=jn();return this.flush(a),new Aa(e,t,a,u=>this.endSync(u))}else{let a=n.beginTimer();return new Aa(e,t,0,async u=>this.end(u),a,n)}}async end(e){let t=await e.checkTimer();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new Pa(e.category,e.name,e.startTime,t)),this.flush(t))}endSync(e){let t=jn();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new Pa(e.category,e.name,e.startTime,t)),this.flush(t))}logOneEvent(e){We.verbose(`Profiler.${e.category}`,`${(e.endTime-e.startTime).toFixed(2)}ms on event '${e.name}' at ${e.endTime.toFixed(2)}`)}flush(e){if(this._timingEvents.length-this._flushPointer>=this._flushBatchSize||e-this._flushTime>=this._flushIntervalInMilliseconds){for(let t=this._flushPointer;this._flushPointer<t+this._flushBatchSize&&this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer]);this._flushTime=jn()}}get started(){return this._started}},jn=typeof performance<"u"&&performance.now?()=>performance.now():Date.now});function rI(e,t,n){for(let a of n){let u=a[0],l=a[1],d=a[2],c=a[3],o=a[4];if(e.opType===u){for(let r of t)if((r.domain===l||r.domain==="ai.onnx"&&l==="")&&nI(r.version,d))return{opImpl:c,opInit:o}}}throw new TypeError(`cannot resolve operator '${e.opType}' with opsets: ${t.map(a=>`${a.domain||"ai.onnx"} v${a.version}`).join(", ")}`)}function nI(e,t){if(t.endsWith("+")){let n=Number.parseInt(t.substring(0,t.length-1),10);return!isNaN(n)&&n<=e}else if(t.split("-").length===2){let n=t.split("-"),a=Number.parseInt(n[0],10),u=Number.parseInt(n[1],10);return!isNaN(a)&&!isNaN(u)&&a<=e&&e<=u}else return Number.parseInt(t,10)===e}var iI=C(()=>{"use strict"}),oI=ne(e=>{"use strict";e.__esModule=!0;var t=(function(){function n(a){if(!a)throw new TypeError("Invalid argument; `value` has no value.");this.value=n.EMPTY,a&&n.isGuid(a)&&(this.value=a)}return n.isGuid=function(a){var u=a.toString();return a&&(a instanceof n||n.validator.test(u))},n.create=function(){return new n([n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-"))},n.createEmpty=function(){return new n("emptyguid")},n.parse=function(a){return new n(a)},n.raw=function(){return[n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-")},n.gen=function(a){for(var u="",l=0;l<a;l++)u+=((1+Math.random())*65536|0).toString(16).substring(1);return u},n.prototype.equals=function(a){return n.isGuid(a)&&this.value===a.toString()},n.prototype.isEmpty=function(){return this.value===n.EMPTY},n.prototype.toString=function(){return this.value},n.prototype.toJSON=function(){return{value:this.value}},n.validator=new RegExp("^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$","i"),n.EMPTY="00000000-0000-0000-0000-000000000000",n})();e.Guid=t});function Ce(e,t,n){this.low=e|0,this.high=t|0,this.unsigned=!!n}function et(e){return(e&&e.__isLong__)===!0}function gp(e){var t=Math.clz32(e&-e);return e?31-t:t}function Or(e,t){var n,a,u;return t?(e>>>=0,(u=0<=e&&e<256)&&(a=ou[e],a)?a:(n=Oe(e,0,!0),u&&(ou[e]=n),n)):(e|=0,(u=-128<=e&&e<128)&&(a=iu[e],a)?a:(n=Oe(e,e<0?-1:0,!1),u&&(iu[e]=n),n))}function wt(e,t){if(isNaN(e))return t?Mt:_t;if(t){if(e<0)return Mt;if(e>=au)return lu}else{if(e<=-su)return nt;if(e+1>=su)return uu}return e<0?wt(-e,t).neg():Oe(e%Hr|0,e/Hr|0,t)}function Oe(e,t,n){return new Ce(e,t,n)}function ll(e,t,n){if(e.length===0)throw Error("empty string");if(typeof t=="number"?(n=t,t=!1):t=!!t,e==="NaN"||e==="Infinity"||e==="+Infinity"||e==="-Infinity")return t?Mt:_t;if(n=n||10,n<2||36<n)throw RangeError("radix");var a;if((a=e.indexOf("-"))>0)throw Error("interior hyphen");if(a===0)return ll(e.substring(1),t,n).neg();for(var u=wt(ci(n,8)),l=_t,d=0;d<e.length;d+=8){var c=Math.min(8,e.length-d),o=parseInt(e.substring(d,d+c),n);if(c<8){var r=wt(ci(n,c));l=l.mul(r).add(wt(o))}else l=l.mul(u),l=l.add(wt(o))}return l.unsigned=t,l}function mt(e,t){return typeof e=="number"?wt(e,t):typeof e=="string"?ll(e,t):Oe(e.low,e.high,typeof t=="boolean"?t:e.unsigned)}var at,iu,ou,ci,ka,bp,Hr,au,su,Da,_t,Mt,Er,Ca,Wi,uu,lu,nt,U,Qr,By=C(()=>{at=null;try{at=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}Ce.prototype.__isLong__,Object.defineProperty(Ce.prototype,"__isLong__",{value:!0}),Ce.isLong=et,iu={},ou={},Ce.fromInt=Or,Ce.fromNumber=wt,Ce.fromBits=Oe,ci=Math.pow,Ce.fromString=ll,Ce.fromValue=mt,ka=65536,bp=1<<24,Hr=ka*ka,au=Hr*Hr,su=au/2,Da=Or(bp),_t=Or(0),Ce.ZERO=_t,Mt=Or(0,!0),Ce.UZERO=Mt,Er=Or(1),Ce.ONE=Er,Ca=Or(1,!0),Ce.UONE=Ca,Wi=Or(-1),Ce.NEG_ONE=Wi,uu=Oe(-1,2147483647,!1),Ce.MAX_VALUE=uu,lu=Oe(-1,-1,!0),Ce.MAX_UNSIGNED_VALUE=lu,nt=Oe(0,-2147483648,!1),Ce.MIN_VALUE=nt,U=Ce.prototype,U.toInt=function(){return this.unsigned?this.low>>>0:this.low},U.toNumber=function(){return this.unsigned?(this.high>>>0)*Hr+(this.low>>>0):this.high*Hr+(this.low>>>0)},U.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(nt)){var t=wt(e),n=this.div(t),a=n.mul(t).sub(this);return n.toString(e)+a.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var u=wt(ci(e,6),this.unsigned),l=this,d="";;){var c=l.div(u),o=l.sub(c.mul(u)).toInt()>>>0,r=o.toString(e);if(l=c,l.isZero())return r+d;for(;r.length<6;)r="0"+r;d=""+r+d}},U.getHighBits=function(){return this.high},U.getHighBitsUnsigned=function(){return this.high>>>0},U.getLowBits=function(){return this.low},U.getLowBitsUnsigned=function(){return this.low>>>0},U.getNumBitsAbs=function(){if(this.isNegative())return this.eq(nt)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1},U.isSafeInteger=function(){var e=this.high>>21;return e?this.unsigned?!1:e===-1&&!(this.low===0&&this.high===-2097152):!0},U.isZero=function(){return this.high===0&&this.low===0},U.eqz=U.isZero,U.isNegative=function(){return!this.unsigned&&this.high<0},U.isPositive=function(){return this.unsigned||this.high>=0},U.isOdd=function(){return(this.low&1)===1},U.isEven=function(){return(this.low&1)===0},U.equals=function(e){return et(e)||(e=mt(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low},U.eq=U.equals,U.notEquals=function(e){return!this.eq(e)},U.neq=U.notEquals,U.ne=U.notEquals,U.lessThan=function(e){return this.comp(e)<0},U.lt=U.lessThan,U.lessThanOrEqual=function(e){return this.comp(e)<=0},U.lte=U.lessThanOrEqual,U.le=U.lessThanOrEqual,U.greaterThan=function(e){return this.comp(e)>0},U.gt=U.greaterThan,U.greaterThanOrEqual=function(e){return this.comp(e)>=0},U.gte=U.greaterThanOrEqual,U.ge=U.greaterThanOrEqual,U.compare=function(e){if(et(e)||(e=mt(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1},U.comp=U.compare,U.negate=function(){return!this.unsigned&&this.eq(nt)?nt:this.not().add(Er)},U.neg=U.negate,U.add=function(e){et(e)||(e=mt(e));var t=this.high>>>16,n=this.high&65535,a=this.low>>>16,u=this.low&65535,l=e.high>>>16,d=e.high&65535,c=e.low>>>16,o=e.low&65535,r=0,i=0,s=0,p=0;return p+=u+o,s+=p>>>16,p&=65535,s+=a+c,i+=s>>>16,s&=65535,i+=n+d,r+=i>>>16,i&=65535,r+=t+l,r&=65535,Oe(s<<16|p,r<<16|i,this.unsigned)},U.subtract=function(e){return et(e)||(e=mt(e)),this.add(e.neg())},U.sub=U.subtract,U.multiply=function(e){if(this.isZero())return this;if(et(e)||(e=mt(e)),at){var t=at.mul(this.low,this.high,e.low,e.high);return Oe(t,at.get_high(),this.unsigned)}if(e.isZero())return this.unsigned?Mt:_t;if(this.eq(nt))return e.isOdd()?nt:_t;if(e.eq(nt))return this.isOdd()?nt:_t;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(Da)&&e.lt(Da))return wt(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,a=this.high&65535,u=this.low>>>16,l=this.low&65535,d=e.high>>>16,c=e.high&65535,o=e.low>>>16,r=e.low&65535,i=0,s=0,p=0,h=0;return h+=l*r,p+=h>>>16,h&=65535,p+=u*r,s+=p>>>16,p&=65535,p+=l*o,s+=p>>>16,p&=65535,s+=a*r,i+=s>>>16,s&=65535,s+=u*o,i+=s>>>16,s&=65535,s+=l*c,i+=s>>>16,s&=65535,i+=n*r+a*o+u*c+l*d,i&=65535,Oe(p<<16|h,i<<16|s,this.unsigned)},U.mul=U.multiply,U.divide=function(e){if(et(e)||(e=mt(e)),e.isZero())throw Error("division by zero");if(at){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?at.div_u:at.div_s)(this.low,this.high,e.low,e.high);return Oe(t,at.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Mt:_t;var n,a,u;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return Mt;if(e.gt(this.shru(1)))return Ca;u=Mt}else{if(this.eq(nt)){if(e.eq(Er)||e.eq(Wi))return nt;if(e.eq(nt))return Er;var l=this.shr(1);return n=l.div(e).shl(1),n.eq(_t)?e.isNegative()?Er:Wi:(a=this.sub(e.mul(n)),u=n.add(a.div(e)),u)}else if(e.eq(nt))return this.unsigned?Mt:_t;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();u=_t}for(a=this;a.gte(e);){n=Math.max(1,Math.floor(a.toNumber()/e.toNumber()));for(var d=Math.ceil(Math.log(n)/Math.LN2),c=d<=48?1:ci(2,d-48),o=wt(n),r=o.mul(e);r.isNegative()||r.gt(a);)n-=c,o=wt(n,this.unsigned),r=o.mul(e);o.isZero()&&(o=Er),u=u.add(o),a=a.sub(r)}return u},U.div=U.divide,U.modulo=function(e){if(et(e)||(e=mt(e)),at){var t=(this.unsigned?at.rem_u:at.rem_s)(this.low,this.high,e.low,e.high);return Oe(t,at.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))},U.mod=U.modulo,U.rem=U.modulo,U.not=function(){return Oe(~this.low,~this.high,this.unsigned)},U.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},U.clz=U.countLeadingZeros,U.countTrailingZeros=function(){return this.low?gp(this.low):gp(this.high)+32},U.ctz=U.countTrailingZeros,U.and=function(e){return et(e)||(e=mt(e)),Oe(this.low&e.low,this.high&e.high,this.unsigned)},U.or=function(e){return et(e)||(e=mt(e)),Oe(this.low|e.low,this.high|e.high,this.unsigned)},U.xor=function(e){return et(e)||(e=mt(e)),Oe(this.low^e.low,this.high^e.high,this.unsigned)},U.shiftLeft=function(e){return et(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):Oe(0,this.low<<e-32,this.unsigned)},U.shl=U.shiftLeft,U.shiftRight=function(e){return et(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):Oe(this.high>>e-32,this.high>=0?0:-1,this.unsigned)},U.shr=U.shiftRight,U.shiftRightUnsigned=function(e){return et(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Oe(this.low>>>e|this.high<<32-e,this.high>>>e,this.unsigned):e===32?Oe(this.high,0,this.unsigned):Oe(this.high>>>e-32,0,this.unsigned)},U.shru=U.shiftRightUnsigned,U.shr_u=U.shiftRightUnsigned,U.rotateLeft=function(e){var t;return et(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?Oe(this.high,this.low,this.unsigned):e<32?(t=32-e,Oe(this.low<<e|this.high>>>t,this.high<<e|this.low>>>t,this.unsigned)):(e-=32,t=32-e,Oe(this.high<<e|this.low>>>t,this.low<<e|this.high>>>t,this.unsigned))},U.rotl=U.rotateLeft,U.rotateRight=function(e){var t;return et(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?Oe(this.high,this.low,this.unsigned):e<32?(t=32-e,Oe(this.high<<t|this.low>>>e,this.low<<t|this.high>>>e,this.unsigned)):(e-=32,t=32-e,Oe(this.low<<t|this.high>>>e,this.high<<t|this.low>>>e,this.unsigned))},U.rotr=U.rotateRight,U.toSigned=function(){return this.unsigned?Oe(this.low,this.high,!1):this},U.toUnsigned=function(){return this.unsigned?this:Oe(this.low,this.high,!0)},U.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()},U.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]},U.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]},Ce.fromBytes=function(e,t,n){return n?Ce.fromBytesLE(e,t):Ce.fromBytesBE(e,t)},Ce.fromBytesLE=function(e,t){return new Ce(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)},Ce.fromBytesBE=function(e,t){return new Ce(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)},typeof BigInt=="function"&&(Ce.fromBigInt=function(e,t){var n=Number(BigInt.asIntN(32,e)),a=Number(BigInt.asIntN(32,e>>BigInt(32)));return Oe(n,a,t)},Ce.fromValue=function(e,t){return typeof e=="bigint"?Ce.fromBigInt(e,t):mt(e,t)},U.toBigInt=function(){var e=BigInt(this.low>>>0),t=BigInt(this.unsigned?this.high>>>0:this.high);return t<<BigInt(32)|e}),Qr=Ce}),Fy=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ArgType=void 0;var t;(function(n){n[n.INPUT=0]="INPUT",n[n.OUTPUT=1]="OUTPUT"})(t||(e.ArgType=t={}))}),dl=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.SIZE_PREFIX_LENGTH=e.FILE_IDENTIFIER_LENGTH=e.SIZEOF_INT=e.SIZEOF_SHORT=void 0,e.SIZEOF_SHORT=2,e.SIZEOF_INT=4,e.FILE_IDENTIFIER_LENGTH=4,e.SIZE_PREFIX_LENGTH=4}),Ly=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.isLittleEndian=e.float64=e.float32=e.int32=void 0,e.int32=new Int32Array(2),e.float32=new Float32Array(e.int32.buffer),e.float64=new Float64Array(e.int32.buffer),e.isLittleEndian=new Uint16Array(new Uint8Array([1,0]).buffer)[0]===1}),jy=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=void 0;var t;(function(n){n[n.UTF8_BYTES=1]="UTF8_BYTES",n[n.UTF16_STRING=2]="UTF16_STRING"})(t||(e.Encoding=t={}))}),Uy=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ByteBuffer=void 0;var t=dl(),n=jy(),a=Ly(),u=class Vy{constructor(d){this.bytes_=d,this.position_=0,this.text_decoder_=new TextDecoder}static allocate(d){return new Vy(new Uint8Array(d))}clear(){this.position_=0}bytes(){return this.bytes_}position(){return this.position_}setPosition(d){this.position_=d}capacity(){return this.bytes_.length}readInt8(d){return this.readUint8(d)<<24>>24}readUint8(d){return this.bytes_[d]}readInt16(d){return this.readUint16(d)<<16>>16}readUint16(d){return this.bytes_[d]|this.bytes_[d+1]<<8}readInt32(d){return this.bytes_[d]|this.bytes_[d+1]<<8|this.bytes_[d+2]<<16|this.bytes_[d+3]<<24}readUint32(d){return this.readInt32(d)>>>0}readInt64(d){return BigInt.asIntN(64,BigInt(this.readUint32(d))+(BigInt(this.readUint32(d+4))<<BigInt(32)))}readUint64(d){return BigInt.asUintN(64,BigInt(this.readUint32(d))+(BigInt(this.readUint32(d+4))<<BigInt(32)))}readFloat32(d){return a.int32[0]=this.readInt32(d),a.float32[0]}readFloat64(d){return a.int32[a.isLittleEndian?0:1]=this.readInt32(d),a.int32[a.isLittleEndian?1:0]=this.readInt32(d+4),a.float64[0]}writeInt8(d,c){this.bytes_[d]=c}writeUint8(d,c){this.bytes_[d]=c}writeInt16(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8}writeUint16(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8}writeInt32(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8,this.bytes_[d+2]=c>>16,this.bytes_[d+3]=c>>24}writeUint32(d,c){this.bytes_[d]=c,this.bytes_[d+1]=c>>8,this.bytes_[d+2]=c>>16,this.bytes_[d+3]=c>>24}writeInt64(d,c){this.writeInt32(d,Number(BigInt.asIntN(32,c))),this.writeInt32(d+4,Number(BigInt.asIntN(32,c>>BigInt(32))))}writeUint64(d,c){this.writeUint32(d,Number(BigInt.asUintN(32,c))),this.writeUint32(d+4,Number(BigInt.asUintN(32,c>>BigInt(32))))}writeFloat32(d,c){a.float32[0]=c,this.writeInt32(d,a.int32[0])}writeFloat64(d,c){a.float64[0]=c,this.writeInt32(d,a.int32[a.isLittleEndian?0:1]),this.writeInt32(d+4,a.int32[a.isLittleEndian?1:0])}getBufferIdentifier(){if(this.bytes_.length<this.position_+t.SIZEOF_INT+t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: ByteBuffer is too short to contain an identifier.");let d="";for(let c=0;c<t.FILE_IDENTIFIER_LENGTH;c++)d+=String.fromCharCode(this.readInt8(this.position_+t.SIZEOF_INT+c));return d}__offset(d,c){let o=d-this.readInt32(d);return c<this.readInt16(o)?this.readInt16(o+c):0}__union(d,c){return d.bb_pos=c+this.readInt32(c),d.bb=this,d}__string(d,c){d+=this.readInt32(d);let o=this.readInt32(d);d+=t.SIZEOF_INT;let r=this.bytes_.subarray(d,d+o);return c===n.Encoding.UTF8_BYTES?r:this.text_decoder_.decode(r)}__union_with_string(d,c){return typeof d=="string"?this.__string(c):this.__union(d,c)}__indirect(d){return d+this.readInt32(d)}__vector(d){return d+this.readInt32(d)+t.SIZEOF_INT}__vector_len(d){return this.readInt32(d+this.readInt32(d))}__has_identifier(d){if(d.length!=t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: file identifier must be length "+t.FILE_IDENTIFIER_LENGTH);for(let c=0;c<t.FILE_IDENTIFIER_LENGTH;c++)if(d.charCodeAt(c)!=this.readInt8(this.position()+t.SIZEOF_INT+c))return!1;return!0}createScalarList(d,c){let o=[];for(let r=0;r<c;++r){let i=d(r);i!==null&&o.push(i)}return o}createObjList(d,c){let o=[];for(let r=0;r<c;++r){let i=d(r);i!==null&&o.push(i.unpack())}return o}};e.ByteBuffer=u}),aI=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Builder=void 0;var t=Uy(),n=dl(),a=class qy{constructor(l){this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null,this.text_encoder=new TextEncoder;let d;l?d=l:d=1024,this.bb=t.ByteBuffer.allocate(d),this.space=d}clear(){this.bb.clear(),this.space=this.bb.capacity(),this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null}forceDefaults(l){this.force_defaults=l}dataBuffer(){return this.bb}asUint8Array(){return this.bb.bytes().subarray(this.bb.position(),this.bb.position()+this.offset())}prep(l,d){l>this.minalign&&(this.minalign=l);let c=~(this.bb.capacity()-this.space+d)+1&l-1;for(;this.space<c+l+d;){let o=this.bb.capacity();this.bb=qy.growByteBuffer(this.bb),this.space+=this.bb.capacity()-o}this.pad(c)}pad(l){for(let d=0;d<l;d++)this.bb.writeInt8(--this.space,0)}writeInt8(l){this.bb.writeInt8(this.space-=1,l)}writeInt16(l){this.bb.writeInt16(this.space-=2,l)}writeInt32(l){this.bb.writeInt32(this.space-=4,l)}writeInt64(l){this.bb.writeInt64(this.space-=8,l)}writeFloat32(l){this.bb.writeFloat32(this.space-=4,l)}writeFloat64(l){this.bb.writeFloat64(this.space-=8,l)}addInt8(l){this.prep(1,0),this.writeInt8(l)}addInt16(l){this.prep(2,0),this.writeInt16(l)}addInt32(l){this.prep(4,0),this.writeInt32(l)}addInt64(l){this.prep(8,0),this.writeInt64(l)}addFloat32(l){this.prep(4,0),this.writeFloat32(l)}addFloat64(l){this.prep(8,0),this.writeFloat64(l)}addFieldInt8(l,d,c){(this.force_defaults||d!=c)&&(this.addInt8(d),this.slot(l))}addFieldInt16(l,d,c){(this.force_defaults||d!=c)&&(this.addInt16(d),this.slot(l))}addFieldInt32(l,d,c){(this.force_defaults||d!=c)&&(this.addInt32(d),this.slot(l))}addFieldInt64(l,d,c){(this.force_defaults||d!==c)&&(this.addInt64(d),this.slot(l))}addFieldFloat32(l,d,c){(this.force_defaults||d!=c)&&(this.addFloat32(d),this.slot(l))}addFieldFloat64(l,d,c){(this.force_defaults||d!=c)&&(this.addFloat64(d),this.slot(l))}addFieldOffset(l,d,c){(this.force_defaults||d!=c)&&(this.addOffset(d),this.slot(l))}addFieldStruct(l,d,c){d!=c&&(this.nested(d),this.slot(l))}nested(l){if(l!=this.offset())throw new TypeError("FlatBuffers: struct must be serialized inline.")}notNested(){if(this.isNested)throw new TypeError("FlatBuffers: object serialization must not be nested.")}slot(l){this.vtable!==null&&(this.vtable[l]=this.offset())}offset(){return this.bb.capacity()-this.space}static growByteBuffer(l){let d=l.capacity();if(d&3221225472)throw new Error("FlatBuffers: cannot grow buffer beyond 2 gigabytes.");let c=d<<1,o=t.ByteBuffer.allocate(c);return o.setPosition(c-d),o.bytes().set(l.bytes(),c-d),o}addOffset(l){this.prep(n.SIZEOF_INT,0),this.writeInt32(this.offset()-l+n.SIZEOF_INT)}startObject(l){this.notNested(),this.vtable==null&&(this.vtable=[]),this.vtable_in_use=l;for(let d=0;d<l;d++)this.vtable[d]=0;this.isNested=!0,this.object_start=this.offset()}endObject(){if(this.vtable==null||!this.isNested)throw new Error("FlatBuffers: endObject called without startObject");this.addInt32(0);let l=this.offset(),d=this.vtable_in_use-1;for(;d>=0&&this.vtable[d]==0;d--);let c=d+1;for(;d>=0;d--)this.addInt16(this.vtable[d]!=0?l-this.vtable[d]:0);let o=2;this.addInt16(l-this.object_start);let r=(c+o)*n.SIZEOF_SHORT;this.addInt16(r);let i=0,s=this.space;e:for(d=0;d<this.vtables.length;d++){let p=this.bb.capacity()-this.vtables[d];if(r==this.bb.readInt16(p)){for(let h=n.SIZEOF_SHORT;h<r;h+=n.SIZEOF_SHORT)if(this.bb.readInt16(s+h)!=this.bb.readInt16(p+h))continue e;i=this.vtables[d];break}}return i?(this.space=this.bb.capacity()-l,this.bb.writeInt32(this.space,i-l)):(this.vtables.push(this.offset()),this.bb.writeInt32(this.bb.capacity()-l,this.offset()-l)),this.isNested=!1,l}finish(l,d,c){let o=c?n.SIZE_PREFIX_LENGTH:0;if(d){let r=d;if(this.prep(this.minalign,n.SIZEOF_INT+n.FILE_IDENTIFIER_LENGTH+o),r.length!=n.FILE_IDENTIFIER_LENGTH)throw new TypeError("FlatBuffers: file identifier must be length "+n.FILE_IDENTIFIER_LENGTH);for(let i=n.FILE_IDENTIFIER_LENGTH-1;i>=0;i--)this.writeInt8(r.charCodeAt(i))}this.prep(this.minalign,n.SIZEOF_INT+o),this.addOffset(l),o&&this.addInt32(this.bb.capacity()-this.space),this.bb.setPosition(this.space)}finishSizePrefixed(l,d){this.finish(l,d,!0)}requiredField(l,d){let c=this.bb.capacity()-l,o=c-this.bb.readInt32(c);if(!(d<this.bb.readInt16(o)&&this.bb.readInt16(o+d)!=0))throw new TypeError("FlatBuffers: field "+d+" must be set")}startVector(l,d,c){this.notNested(),this.vector_num_elems=d,this.prep(n.SIZEOF_INT,l*d),this.prep(c,l*d)}endVector(){return this.writeInt32(this.vector_num_elems),this.offset()}createSharedString(l){if(!l)return 0;if(this.string_maps||(this.string_maps=new Map),this.string_maps.has(l))return this.string_maps.get(l);let d=this.createString(l);return this.string_maps.set(l,d),d}createString(l){if(l==null)return 0;let d;return l instanceof Uint8Array?d=l:d=this.text_encoder.encode(l),this.addInt8(0),this.startVector(1,d.length,1),this.bb.setPosition(this.space-=d.length),this.bb.bytes().set(d,this.space),this.endVector()}createByteVector(l){return l==null?0:(this.startVector(1,l.length,1),this.bb.setPosition(this.space-=l.length),this.bb.bytes().set(l,this.space),this.endVector())}createObjectOffset(l){return l===null?0:typeof l=="string"?this.createString(l):l.pack(this)}createObjectOffsetList(l){let d=[];for(let c=0;c<l.length;++c){let o=l[c];if(o!==null)d.push(this.createObjectOffset(o));else throw new TypeError("FlatBuffers: Argument for createObjectOffsetList cannot contain null.")}return d}createStructOffsetList(l,d){return d(this,l.length),this.createObjectOffsetList(l.slice().reverse()),this.endVector()}};e.Builder=a}),Pe=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=e.ByteBuffer=e.Builder=e.isLittleEndian=e.int32=e.float64=e.float32=e.SIZE_PREFIX_LENGTH=e.SIZEOF_SHORT=e.SIZEOF_INT=e.FILE_IDENTIFIER_LENGTH=void 0;var t=dl();Object.defineProperty(e,"FILE_IDENTIFIER_LENGTH",{enumerable:!0,get:function(){return t.FILE_IDENTIFIER_LENGTH}}),Object.defineProperty(e,"SIZEOF_INT",{enumerable:!0,get:function(){return t.SIZEOF_INT}}),Object.defineProperty(e,"SIZEOF_SHORT",{enumerable:!0,get:function(){return t.SIZEOF_SHORT}}),Object.defineProperty(e,"SIZE_PREFIX_LENGTH",{enumerable:!0,get:function(){return t.SIZE_PREFIX_LENGTH}});var n=Ly();Object.defineProperty(e,"float32",{enumerable:!0,get:function(){return n.float32}}),Object.defineProperty(e,"float64",{enumerable:!0,get:function(){return n.float64}}),Object.defineProperty(e,"int32",{enumerable:!0,get:function(){return n.int32}}),Object.defineProperty(e,"isLittleEndian",{enumerable:!0,get:function(){return n.isLittleEndian}});var a=aI();Object.defineProperty(e,"Builder",{enumerable:!0,get:function(){return a.Builder}});var u=Uy();Object.defineProperty(e,"ByteBuffer",{enumerable:!0,get:function(){return u.ByteBuffer}});var l=jy();Object.defineProperty(e,"Encoding",{enumerable:!0,get:function(){return l.Encoding}})}),Gy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ArgTypeAndIndex=void 0;var u=a(Pe()),l=Fy(),d=class Nr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsArgTypeAndIndex(o,r){return(r||new Nr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsArgTypeAndIndex(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new Nr).__init(o.readInt32(o.position())+o.position(),o)}argType(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readInt8(this.bb_pos+o):l.ArgType.INPUT}index(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint32(this.bb_pos+o):0}static startArgTypeAndIndex(o){o.startObject(2)}static addArgType(o,r){o.addFieldInt8(0,r,l.ArgType.INPUT)}static addIndex(o,r){o.addFieldInt32(1,r,0)}static endArgTypeAndIndex(o){return o.endObject()}static createArgTypeAndIndex(o,r,i){return Nr.startArgTypeAndIndex(o),Nr.addArgType(o,r),Nr.addIndex(o,i),Nr.endArgTypeAndIndex(o)}};e.ArgTypeAndIndex=d}),Wy=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.AttributeType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.INT=2]="INT",n[n.STRING=3]="STRING",n[n.TENSOR=4]="TENSOR",n[n.GRAPH=5]="GRAPH",n[n.FLOATS=6]="FLOATS",n[n.INTS=7]="INTS",n[n.STRINGS=8]="STRINGS",n[n.TENSORS=9]="TENSORS",n[n.GRAPHS=10]="GRAPHS",n[n.SPARSE_TENSOR=11]="SPARSE_TENSOR",n[n.SPARSE_TENSORS=12]="SPARSE_TENSORS"})(t||(e.AttributeType=t={}))}),Hy=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.NodeType=void 0;var t;(function(n){n[n.Primitive=0]="Primitive",n[n.Fused=1]="Fused"})(t||(e.NodeType=t={}))}),Ky=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(o,s,p)}:function(o,r,i,s){s===void 0&&(s=i),o[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),a=e&&e.__importStar||(function(){var o=function(r){return o=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},o(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=o(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Node=void 0;var u=a(Pe()),l=c0(),d=Hy(),c=class Ze{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsNode(r,i){return(i||new Ze).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsNode(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Ze).__init(r.readInt32(r.position())+r.position(),r)}name(r){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,r):null}docString(r){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__string(this.bb_pos+i,r):null}domain(r){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.__string(this.bb_pos+i,r):null}sinceVersion(){let r=this.bb.__offset(this.bb_pos,10);return r?this.bb.readInt32(this.bb_pos+r):0}index(){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint32(this.bb_pos+r):0}opType(r){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb_pos+i,r):null}type(){let r=this.bb.__offset(this.bb_pos,16);return r?this.bb.readInt32(this.bb_pos+r):d.NodeType.Primitive}executionProviderType(r){let i=this.bb.__offset(this.bb_pos,18);return i?this.bb.__string(this.bb_pos+i,r):null}inputs(r,i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}inputsLength(){let r=this.bb.__offset(this.bb_pos,20);return r?this.bb.__vector_len(this.bb_pos+r):0}outputs(r,i){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}outputsLength(){let r=this.bb.__offset(this.bb_pos,22);return r?this.bb.__vector_len(this.bb_pos+r):0}attributes(r,i){let s=this.bb.__offset(this.bb_pos,24);return s?(i||new l.Attribute).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+r*4),this.bb):null}attributesLength(){let r=this.bb.__offset(this.bb_pos,24);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCounts(r){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.readInt32(this.bb.__vector(this.bb_pos+i)+r*4):0}inputArgCountsLength(){let r=this.bb.__offset(this.bb_pos,26);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCountsArray(){let r=this.bb.__offset(this.bb_pos,26);return r?new Int32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+r),this.bb.__vector_len(this.bb_pos+r)):null}implicitInputs(r,i){let s=this.bb.__offset(this.bb_pos,28);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+r*4,i):null}implicitInputsLength(){let r=this.bb.__offset(this.bb_pos,28);return r?this.bb.__vector_len(this.bb_pos+r):0}static startNode(r){r.startObject(13)}static addName(r,i){r.addFieldOffset(0,i,0)}static addDocString(r,i){r.addFieldOffset(1,i,0)}static addDomain(r,i){r.addFieldOffset(2,i,0)}static addSinceVersion(r,i){r.addFieldInt32(3,i,0)}static addIndex(r,i){r.addFieldInt32(4,i,0)}static addOpType(r,i){r.addFieldOffset(5,i,0)}static addType(r,i){r.addFieldInt32(6,i,d.NodeType.Primitive)}static addExecutionProviderType(r,i){r.addFieldOffset(7,i,0)}static addInputs(r,i){r.addFieldOffset(8,i,0)}static createInputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startInputsVector(r,i){r.startVector(4,i,4)}static addOutputs(r,i){r.addFieldOffset(9,i,0)}static createOutputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startOutputsVector(r,i){r.startVector(4,i,4)}static addAttributes(r,i){r.addFieldOffset(10,i,0)}static createAttributesVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startAttributesVector(r,i){r.startVector(4,i,4)}static addInputArgCounts(r,i){r.addFieldOffset(11,i,0)}static createInputArgCountsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addInt32(i[s]);return r.endVector()}static startInputArgCountsVector(r,i){r.startVector(4,i,4)}static addImplicitInputs(r,i){r.addFieldOffset(12,i,0)}static createImplicitInputsVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startImplicitInputsVector(r,i){r.startVector(4,i,4)}static endNode(r){return r.endObject()}static createNode(r,i,s,p,h,m,b,x,$,_,S,O,E,P){return Ze.startNode(r),Ze.addName(r,i),Ze.addDocString(r,s),Ze.addDomain(r,p),Ze.addSinceVersion(r,h),Ze.addIndex(r,m),Ze.addOpType(r,b),Ze.addType(r,x),Ze.addExecutionProviderType(r,$),Ze.addInputs(r,_),Ze.addOutputs(r,S),Ze.addAttributes(r,O),Ze.addInputArgCounts(r,E),Ze.addImplicitInputs(r,P),Ze.endNode(r)}};e.Node=c}),Xy=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.EdgeEnd=void 0;var t=class{constructor(){this.bb=null,this.bb_pos=0}__init(n,a){return this.bb_pos=n,this.bb=a,this}nodeIndex(){return this.bb.readUint32(this.bb_pos)}srcArgIndex(){return this.bb.readInt32(this.bb_pos+4)}dstArgIndex(){return this.bb.readInt32(this.bb_pos+8)}static sizeOf(){return 12}static createEdgeEnd(n,a,u,l){return n.prep(4,12),n.writeInt32(l),n.writeInt32(u),n.writeInt32(a),n.offset()}};e.EdgeEnd=t}),Zy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodeEdge=void 0;var u=a(Pe()),l=Xy(),d=class ur{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsNodeEdge(o,r){return(r||new ur).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsNodeEdge(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new ur).__init(o.readInt32(o.position())+o.position(),o)}nodeIndex(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb_pos+o):0}inputEdges(o,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+o*12,this.bb):null}inputEdgesLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}outputEdges(o,r){let i=this.bb.__offset(this.bb_pos,8);return i?(r||new l.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+o*12,this.bb):null}outputEdgesLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}static startNodeEdge(o){o.startObject(3)}static addNodeIndex(o,r){o.addFieldInt32(0,r,0)}static addInputEdges(o,r){o.addFieldOffset(1,r,0)}static startInputEdgesVector(o,r){o.startVector(12,r,4)}static addOutputEdges(o,r){o.addFieldOffset(2,r,0)}static startOutputEdgesVector(o,r){o.startVector(12,r,4)}static endNodeEdge(o){return o.endObject()}static createNodeEdge(o,r,i,s){return ur.startNodeEdge(o),ur.addNodeIndex(o,r),ur.addInputEdges(o,i),ur.addOutputEdges(o,s),ur.endNodeEdge(o)}};e.NodeEdge=d}),Yy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,o,r){r===void 0&&(r=o);var i=Object.getOwnPropertyDescriptor(c,o);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[o]}}),Object.defineProperty(d,r,i)}:function(d,c,o,r){r===void 0&&(r=o),d[r]=c[o]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),a=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(o){var r=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var o={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(o,c,r[i]);return n(o,c),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodesToOptimizeIndices=void 0;var u=a(Pe()),l=class bt{constructor(){this.bb=null,this.bb_pos=0}__init(c,o){return this.bb_pos=c,this.bb=o,this}static getRootAsNodesToOptimizeIndices(c,o){return(o||new bt).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsNodesToOptimizeIndices(c,o){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(o||new bt).__init(c.readInt32(c.position())+c.position(),c)}nodeIndices(c){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb.__vector(this.bb_pos+o)+c*4):0}nodeIndicesLength(){let c=this.bb.__offset(this.bb_pos,4);return c?this.bb.__vector_len(this.bb_pos+c):0}nodeIndicesArray(){let c=this.bb.__offset(this.bb_pos,4);return c?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+c),this.bb.__vector_len(this.bb_pos+c)):null}numInputs(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.readUint32(this.bb_pos+c):0}numOutputs(){let c=this.bb.__offset(this.bb_pos,8);return c?this.bb.readUint32(this.bb_pos+c):0}hasVariadicInput(){let c=this.bb.__offset(this.bb_pos,10);return c?!!this.bb.readInt8(this.bb_pos+c):!1}hasVariadicOutput(){let c=this.bb.__offset(this.bb_pos,12);return c?!!this.bb.readInt8(this.bb_pos+c):!1}numVariadicInputs(){let c=this.bb.__offset(this.bb_pos,14);return c?this.bb.readUint32(this.bb_pos+c):0}numVariadicOutputs(){let c=this.bb.__offset(this.bb_pos,16);return c?this.bb.readUint32(this.bb_pos+c):0}static startNodesToOptimizeIndices(c){c.startObject(7)}static addNodeIndices(c,o){c.addFieldOffset(0,o,0)}static createNodeIndicesVector(c,o){c.startVector(4,o.length,4);for(let r=o.length-1;r>=0;r--)c.addInt32(o[r]);return c.endVector()}static startNodeIndicesVector(c,o){c.startVector(4,o,4)}static addNumInputs(c,o){c.addFieldInt32(1,o,0)}static addNumOutputs(c,o){c.addFieldInt32(2,o,0)}static addHasVariadicInput(c,o){c.addFieldInt8(3,+o,0)}static addHasVariadicOutput(c,o){c.addFieldInt8(4,+o,0)}static addNumVariadicInputs(c,o){c.addFieldInt32(5,o,0)}static addNumVariadicOutputs(c,o){c.addFieldInt32(6,o,0)}static endNodesToOptimizeIndices(c){return c.endObject()}static createNodesToOptimizeIndices(c,o,r,i,s,p,h,m){return bt.startNodesToOptimizeIndices(c),bt.addNodeIndices(c,o),bt.addNumInputs(c,r),bt.addNumOutputs(c,i),bt.addHasVariadicInput(c,s),bt.addHasVariadicOutput(c,p),bt.addNumVariadicInputs(c,h),bt.addNumVariadicOutputs(c,m),bt.endNodesToOptimizeIndices(c)}};e.NodesToOptimizeIndices=l}),Jy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecord=void 0;var u=a(Pe()),l=Yy(),d=class du{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsRuntimeOptimizationRecord(o,r){return(r||new du).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizationRecord(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new du).__init(o.readInt32(o.position())+o.position(),o)}actionId(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}nodesToOptimizeIndices(o){let r=this.bb.__offset(this.bb_pos,6);return r?(o||new l.NodesToOptimizeIndices).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}producedOpIds(o,r){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+o*4,r):null}producedOpIdsLength(){let o=this.bb.__offset(this.bb_pos,10);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizationRecord(o){o.startObject(4)}static addActionId(o,r){o.addFieldOffset(0,r,0)}static addNodesToOptimizeIndices(o,r){o.addFieldOffset(1,r,0)}static addProducedOpIds(o,r){o.addFieldOffset(3,r,0)}static createProducedOpIdsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startProducedOpIdsVector(o,r){o.startVector(4,r,4)}static endRuntimeOptimizationRecord(o){return o.endObject()}};e.RuntimeOptimizationRecord=d}),Qy=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecordContainerEntry=void 0;var u=a(Pe()),l=Jy(),d=class zr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsRuntimeOptimizationRecordContainerEntry(o,r){return(r||new zr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizationRecordContainerEntry(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new zr).__init(o.readInt32(o.position())+o.position(),o)}optimizerName(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}runtimeOptimizationRecords(o,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.RuntimeOptimizationRecord).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}runtimeOptimizationRecordsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizationRecordContainerEntry(o){o.startObject(2)}static addOptimizerName(o,r){o.addFieldOffset(0,r,0)}static addRuntimeOptimizationRecords(o,r){o.addFieldOffset(1,r,0)}static createRuntimeOptimizationRecordsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startRuntimeOptimizationRecordsVector(o,r){o.startVector(4,r,4)}static endRuntimeOptimizationRecordContainerEntry(o){let r=o.endObject();return o.requiredField(r,4),r}static createRuntimeOptimizationRecordContainerEntry(o,r,i){return zr.startRuntimeOptimizationRecordContainerEntry(o),zr.addOptimizerName(o,r),zr.addRuntimeOptimizationRecords(o,i),zr.endRuntimeOptimizationRecordContainerEntry(o)}};e.RuntimeOptimizationRecordContainerEntry=d}),e0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizations=void 0;var u=a(Pe()),l=Qy(),d=class mn{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsRuntimeOptimizations(o,r){return(r||new mn).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizations(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new mn).__init(o.readInt32(o.position())+o.position(),o)}records(o,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.RuntimeOptimizationRecordContainerEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}recordsLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizations(o){o.startObject(1)}static addRecords(o,r){o.addFieldOffset(0,r,0)}static createRecordsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startRecordsVector(o,r){o.startVector(4,r,4)}static endRuntimeOptimizations(o){return o.endObject()}static createRuntimeOptimizations(o,r){return mn.startRuntimeOptimizations(o),mn.addRecords(o,r),mn.endRuntimeOptimizations(o)}};e.RuntimeOptimizations=d}),So=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TensorDataType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.UINT8=2]="UINT8",n[n.INT8=3]="INT8",n[n.UINT16=4]="UINT16",n[n.INT16=5]="INT16",n[n.INT32=6]="INT32",n[n.INT64=7]="INT64",n[n.STRING=8]="STRING",n[n.BOOL=9]="BOOL",n[n.FLOAT16=10]="FLOAT16",n[n.DOUBLE=11]="DOUBLE",n[n.UINT32=12]="UINT32",n[n.UINT64=13]="UINT64",n[n.COMPLEX64=14]="COMPLEX64",n[n.COMPLEX128=15]="COMPLEX128",n[n.BFLOAT16=16]="BFLOAT16",n[n.FLOAT8E4M3FN=17]="FLOAT8E4M3FN",n[n.FLOAT8E4M3FNUZ=18]="FLOAT8E4M3FNUZ",n[n.FLOAT8E5M2=19]="FLOAT8E5M2",n[n.FLOAT8E5M2FNUZ=20]="FLOAT8E5M2FNUZ"})(t||(e.TensorDataType=t={}))}),Oo=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Tensor=void 0;var u=a(Pe()),l=So(),d=class yt{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsTensor(o,r){return(r||new yt).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsTensor(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new yt).__init(o.readInt32(o.position())+o.position(),o)}name(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}docString(o){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,o):null}dims(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+o*8):BigInt(0)}dimsLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}dataType(){let o=this.bb.__offset(this.bb_pos,10);return o?this.bb.readInt32(this.bb_pos+o):l.TensorDataType.UNDEFINED}rawData(o){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint8(this.bb.__vector(this.bb_pos+r)+o):0}rawDataLength(){let o=this.bb.__offset(this.bb_pos,12);return o?this.bb.__vector_len(this.bb_pos+o):0}rawDataArray(){let o=this.bb.__offset(this.bb_pos,12);return o?new Uint8Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+o),this.bb.__vector_len(this.bb_pos+o)):null}stringData(o,r){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+o*4,r):null}stringDataLength(){let o=this.bb.__offset(this.bb_pos,14);return o?this.bb.__vector_len(this.bb_pos+o):0}externalDataOffset(){let o=this.bb.__offset(this.bb_pos,16);return o?this.bb.readInt64(this.bb_pos+o):BigInt("-1")}static startTensor(o){o.startObject(7)}static addName(o,r){o.addFieldOffset(0,r,0)}static addDocString(o,r){o.addFieldOffset(1,r,0)}static addDims(o,r){o.addFieldOffset(2,r,0)}static createDimsVector(o,r){o.startVector(8,r.length,8);for(let i=r.length-1;i>=0;i--)o.addInt64(r[i]);return o.endVector()}static startDimsVector(o,r){o.startVector(8,r,8)}static addDataType(o,r){o.addFieldInt32(3,r,l.TensorDataType.UNDEFINED)}static addRawData(o,r){o.addFieldOffset(4,r,0)}static createRawDataVector(o,r){o.startVector(1,r.length,1);for(let i=r.length-1;i>=0;i--)o.addInt8(r[i]);return o.endVector()}static startRawDataVector(o,r){o.startVector(1,r,1)}static addStringData(o,r){o.addFieldOffset(5,r,0)}static createStringDataVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startStringDataVector(o,r){o.startVector(4,r,4)}static addExternalDataOffset(o,r){o.addFieldInt64(6,r,BigInt("-1"))}static endTensor(o){return o.endObject()}static createTensor(o,r,i,s,p,h,m,b){return yt.startTensor(o),yt.addName(o,r),yt.addDocString(o,i),yt.addDims(o,s),yt.addDataType(o,p),yt.addRawData(o,h),yt.addStringData(o,m),yt.addExternalDataOffset(o,b),yt.endTensor(o)}};e.Tensor=d}),t0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SparseTensor=void 0;var u=a(Pe()),l=Oo(),d=class cu{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsSparseTensor(o,r){return(r||new cu).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsSparseTensor(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new cu).__init(o.readInt32(o.position())+o.position(),o)}values(o){let r=this.bb.__offset(this.bb_pos,4);return r?(o||new l.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}indices(o){let r=this.bb.__offset(this.bb_pos,6);return r?(o||new l.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}dims(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+o*8):BigInt(0)}dimsLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}static startSparseTensor(o){o.startObject(3)}static addValues(o,r){o.addFieldOffset(0,r,0)}static addIndices(o,r){o.addFieldOffset(1,r,0)}static addDims(o,r){o.addFieldOffset(2,r,0)}static createDimsVector(o,r){o.startVector(8,r.length,8);for(let i=r.length-1;i>=0;i--)o.addInt64(r[i]);return o.endVector()}static startDimsVector(o,r){o.startVector(8,r,8)}static endSparseTensor(o){return o.endObject()}};e.SparseTensor=d}),r0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(o,s,p)}:function(o,r,i,s){s===void 0&&(s=i),o[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),a=e&&e.__importStar||(function(){var o=function(r){return o=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},o(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=o(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.MapType=void 0;var u=a(Pe()),l=So(),d=Eo(),c=class pu{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsMapType(r,i){return(i||new pu).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsMapType(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new pu).__init(r.readInt32(r.position())+r.position(),r)}keyType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):l.TensorDataType.UNDEFINED}valueType(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new d.TypeInfo).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startMapType(r){r.startObject(2)}static addKeyType(r,i){r.addFieldInt32(0,i,l.TensorDataType.UNDEFINED)}static addValueType(r,i){r.addFieldOffset(1,i,0)}static endMapType(r){return r.endObject()}};e.MapType=c}),n0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SequenceType=void 0;var u=a(Pe()),l=Eo(),d=class gn{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsSequenceType(o,r){return(r||new gn).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsSequenceType(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new gn).__init(o.readInt32(o.position())+o.position(),o)}elemType(o){let r=this.bb.__offset(this.bb_pos,4);return r?(o||new l.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startSequenceType(o){o.startObject(1)}static addElemType(o,r){o.addFieldOffset(0,r,0)}static endSequenceType(o){return o.endObject()}static createSequenceType(o,r){return gn.startSequenceType(o),gn.addElemType(o,r),gn.endSequenceType(o)}};e.SequenceType=d}),i0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValueType=void 0;var t;(function(n){n[n.UNKNOWN=0]="UNKNOWN",n[n.VALUE=1]="VALUE",n[n.PARAM=2]="PARAM"})(t||(e.DimensionValueType=t={}))}),o0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValue=void 0;var u=a(Pe()),l=i0(),d=class lr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsDimensionValue(o,r){return(r||new lr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDimensionValue(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new lr).__init(o.readInt32(o.position())+o.position(),o)}dimType(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readInt8(this.bb_pos+o):l.DimensionValueType.UNKNOWN}dimValue(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readInt64(this.bb_pos+o):BigInt("0")}dimParam(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__string(this.bb_pos+r,o):null}static startDimensionValue(o){o.startObject(3)}static addDimType(o,r){o.addFieldInt8(0,r,l.DimensionValueType.UNKNOWN)}static addDimValue(o,r){o.addFieldInt64(1,r,BigInt("0"))}static addDimParam(o,r){o.addFieldOffset(2,r,0)}static endDimensionValue(o){return o.endObject()}static createDimensionValue(o,r,i,s){return lr.startDimensionValue(o),lr.addDimType(o,r),lr.addDimValue(o,i),lr.addDimParam(o,s),lr.endDimensionValue(o)}};e.DimensionValue=d}),a0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Dimension=void 0;var u=a(Pe()),l=o0(),d=class Rr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsDimension(o,r){return(r||new Rr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDimension(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new Rr).__init(o.readInt32(o.position())+o.position(),o)}value(o){let r=this.bb.__offset(this.bb_pos,4);return r?(o||new l.DimensionValue).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}denotation(o){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,o):null}static startDimension(o){o.startObject(2)}static addValue(o,r){o.addFieldOffset(0,r,0)}static addDenotation(o,r){o.addFieldOffset(1,r,0)}static endDimension(o){return o.endObject()}static createDimension(o,r,i){return Rr.startDimension(o),Rr.addValue(o,r),Rr.addDenotation(o,i),Rr.endDimension(o)}};e.Dimension=d}),s0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Shape=void 0;var u=a(Pe()),l=a0(),d=class bn{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsShape(o,r){return(r||new bn).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsShape(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new bn).__init(o.readInt32(o.position())+o.position(),o)}dim(o,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.Dimension).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}dimLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startShape(o){o.startObject(1)}static addDim(o,r){o.addFieldOffset(0,r,0)}static createDimVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startDimVector(o,r){o.startVector(4,r,4)}static endShape(o){return o.endObject()}static createShape(o,r){return bn.startShape(o),bn.addDim(o,r),bn.endShape(o)}};e.Shape=d}),u0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(o,s,p)}:function(o,r,i,s){s===void 0&&(s=i),o[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),a=e&&e.__importStar||(function(){var o=function(r){return o=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},o(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=o(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TensorTypeAndShape=void 0;var u=a(Pe()),l=s0(),d=So(),c=class hu{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsTensorTypeAndShape(r,i){return(i||new hu).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsTensorTypeAndShape(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new hu).__init(r.readInt32(r.position())+r.position(),r)}elemType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):d.TensorDataType.UNDEFINED}shape(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.Shape).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startTensorTypeAndShape(r){r.startObject(2)}static addElemType(r,i){r.addFieldInt32(0,i,d.TensorDataType.UNDEFINED)}static addShape(r,i){r.addFieldOffset(1,i,0)}static endTensorTypeAndShape(r){return r.endObject()}};e.TensorTypeAndShape=c}),l0=ne(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfoValue=void 0,e.unionToTypeInfoValue=l,e.unionListToTypeInfoValue=d;var t=r0(),n=n0(),a=u0(),u;(function(c){c[c.NONE=0]="NONE",c[c.tensor_type=1]="tensor_type",c[c.sequence_type=2]="sequence_type",c[c.map_type=3]="map_type"})(u||(e.TypeInfoValue=u={}));function l(c,o){switch(u[c]){case"NONE":return null;case"tensor_type":return o(new a.TensorTypeAndShape);case"sequence_type":return o(new n.SequenceType);case"map_type":return o(new t.MapType);default:return null}}function d(c,o,r){switch(u[c]){case"NONE":return null;case"tensor_type":return o(r,new a.TensorTypeAndShape);case"sequence_type":return o(r,new n.SequenceType);case"map_type":return o(r,new t.MapType);default:return null}}}),Eo=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfo=void 0;var u=a(Pe()),l=l0(),d=class dr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsTypeInfo(o,r){return(r||new dr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsTypeInfo(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new dr).__init(o.readInt32(o.position())+o.position(),o)}denotation(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}valueType(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint8(this.bb_pos+o):l.TypeInfoValue.NONE}value(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__union(o,this.bb_pos+r):null}static startTypeInfo(o){o.startObject(3)}static addDenotation(o,r){o.addFieldOffset(0,r,0)}static addValueType(o,r){o.addFieldInt8(1,r,l.TypeInfoValue.NONE)}static addValue(o,r){o.addFieldOffset(2,r,0)}static endTypeInfo(o){return o.endObject()}static createTypeInfo(o,r,i,s){return dr.startTypeInfo(o),dr.addDenotation(o,r),dr.addValueType(o,i),dr.addValue(o,s),dr.endTypeInfo(o)}};e.TypeInfo=d}),d0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ValueInfo=void 0;var u=a(Pe()),l=Eo(),d=class fu{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsValueInfo(o,r){return(r||new fu).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsValueInfo(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new fu).__init(o.readInt32(o.position())+o.position(),o)}name(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}docString(o){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,o):null}type(o){let r=this.bb.__offset(this.bb_pos,8);return r?(o||new l.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startValueInfo(o){o.startObject(3)}static addName(o,r){o.addFieldOffset(0,r,0)}static addDocString(o,r){o.addFieldOffset(1,r,0)}static addType(o,r){o.addFieldOffset(2,r,0)}static endValueInfo(o){return o.endObject()}};e.ValueInfo=d}),cl=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,h,m,b){b===void 0&&(b=m);var x=Object.getOwnPropertyDescriptor(h,m);(!x||("get"in x?!h.__esModule:x.writable||x.configurable))&&(x={enumerable:!0,get:function(){return h[m]}}),Object.defineProperty(p,b,x)}:function(p,h,m,b){b===void 0&&(b=m),p[b]=h[m]}),n=e&&e.__setModuleDefault||(Object.create?function(p,h){Object.defineProperty(p,"default",{enumerable:!0,value:h})}:function(p,h){p.default=h}),a=e&&e.__importStar||(function(){var p=function(h){return p=Object.getOwnPropertyNames||function(m){var b=[];for(var x in m)Object.prototype.hasOwnProperty.call(m,x)&&(b[b.length]=x);return b},p(h)};return function(h){if(h&&h.__esModule)return h;var m={};if(h!=null)for(var b=p(h),x=0;x<b.length;x++)b[x]!=="default"&&t(m,h,b[x]);return n(m,h),m}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Graph=void 0;var u=a(Pe()),l=Ky(),d=Zy(),c=e0(),o=t0(),r=Oo(),i=d0(),s=class mu{constructor(){this.bb=null,this.bb_pos=0}__init(h,m){return this.bb_pos=h,this.bb=m,this}static getRootAsGraph(h,m){return(m||new mu).__init(h.readInt32(h.position())+h.position(),h)}static getSizePrefixedRootAsGraph(h,m){return h.setPosition(h.position()+u.SIZE_PREFIX_LENGTH),(m||new mu).__init(h.readInt32(h.position())+h.position(),h)}initializers(h,m){let b=this.bb.__offset(this.bb_pos,4);return b?(m||new r.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}initializersLength(){let h=this.bb.__offset(this.bb_pos,4);return h?this.bb.__vector_len(this.bb_pos+h):0}nodeArgs(h,m){let b=this.bb.__offset(this.bb_pos,6);return b?(m||new i.ValueInfo).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodeArgsLength(){let h=this.bb.__offset(this.bb_pos,6);return h?this.bb.__vector_len(this.bb_pos+h):0}nodes(h,m){let b=this.bb.__offset(this.bb_pos,8);return b?(m||new l.Node).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodesLength(){let h=this.bb.__offset(this.bb_pos,8);return h?this.bb.__vector_len(this.bb_pos+h):0}maxNodeIndex(){let h=this.bb.__offset(this.bb_pos,10);return h?this.bb.readUint32(this.bb_pos+h):0}nodeEdges(h,m){let b=this.bb.__offset(this.bb_pos,12);return b?(m||new d.NodeEdge).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}nodeEdgesLength(){let h=this.bb.__offset(this.bb_pos,12);return h?this.bb.__vector_len(this.bb_pos+h):0}inputs(h,m){let b=this.bb.__offset(this.bb_pos,14);return b?this.bb.__string(this.bb.__vector(this.bb_pos+b)+h*4,m):null}inputsLength(){let h=this.bb.__offset(this.bb_pos,14);return h?this.bb.__vector_len(this.bb_pos+h):0}outputs(h,m){let b=this.bb.__offset(this.bb_pos,16);return b?this.bb.__string(this.bb.__vector(this.bb_pos+b)+h*4,m):null}outputsLength(){let h=this.bb.__offset(this.bb_pos,16);return h?this.bb.__vector_len(this.bb_pos+h):0}sparseInitializers(h,m){let b=this.bb.__offset(this.bb_pos,18);return b?(m||new o.SparseTensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+b)+h*4),this.bb):null}sparseInitializersLength(){let h=this.bb.__offset(this.bb_pos,18);return h?this.bb.__vector_len(this.bb_pos+h):0}runtimeOptimizations(h){let m=this.bb.__offset(this.bb_pos,20);return m?(h||new c.RuntimeOptimizations).__init(this.bb.__indirect(this.bb_pos+m),this.bb):null}static startGraph(h){h.startObject(9)}static addInitializers(h,m){h.addFieldOffset(0,m,0)}static createInitializersVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startInitializersVector(h,m){h.startVector(4,m,4)}static addNodeArgs(h,m){h.addFieldOffset(1,m,0)}static createNodeArgsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodeArgsVector(h,m){h.startVector(4,m,4)}static addNodes(h,m){h.addFieldOffset(2,m,0)}static createNodesVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodesVector(h,m){h.startVector(4,m,4)}static addMaxNodeIndex(h,m){h.addFieldInt32(3,m,0)}static addNodeEdges(h,m){h.addFieldOffset(4,m,0)}static createNodeEdgesVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startNodeEdgesVector(h,m){h.startVector(4,m,4)}static addInputs(h,m){h.addFieldOffset(5,m,0)}static createInputsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startInputsVector(h,m){h.startVector(4,m,4)}static addOutputs(h,m){h.addFieldOffset(6,m,0)}static createOutputsVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startOutputsVector(h,m){h.startVector(4,m,4)}static addSparseInitializers(h,m){h.addFieldOffset(7,m,0)}static createSparseInitializersVector(h,m){h.startVector(4,m.length,4);for(let b=m.length-1;b>=0;b--)h.addOffset(m[b]);return h.endVector()}static startSparseInitializersVector(h,m){h.startVector(4,m,4)}static addRuntimeOptimizations(h,m){h.addFieldOffset(8,m,0)}static endGraph(h){return h.endObject()}};e.Graph=s}),c0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,i,s,p){p===void 0&&(p=s);var h=Object.getOwnPropertyDescriptor(i,s);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[s]}}),Object.defineProperty(r,p,h)}:function(r,i,s,p){p===void 0&&(p=s),r[p]=i[s]}),n=e&&e.__setModuleDefault||(Object.create?function(r,i){Object.defineProperty(r,"default",{enumerable:!0,value:i})}:function(r,i){r.default=i}),a=e&&e.__importStar||(function(){var r=function(i){return r=Object.getOwnPropertyNames||function(s){var p=[];for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(p[p.length]=h);return p},r(i)};return function(i){if(i&&i.__esModule)return i;var s={};if(i!=null)for(var p=r(i),h=0;h<p.length;h++)p[h]!=="default"&&t(s,i,p[h]);return n(s,i),s}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Attribute=void 0;var u=a(Pe()),l=Wy(),d=cl(),c=Oo(),o=class gu{constructor(){this.bb=null,this.bb_pos=0}__init(i,s){return this.bb_pos=i,this.bb=s,this}static getRootAsAttribute(i,s){return(s||new gu).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsAttribute(i,s){return i.setPosition(i.position()+u.SIZE_PREFIX_LENGTH),(s||new gu).__init(i.readInt32(i.position())+i.position(),i)}name(i){let s=this.bb.__offset(this.bb_pos,4);return s?this.bb.__string(this.bb_pos+s,i):null}docString(i){let s=this.bb.__offset(this.bb_pos,6);return s?this.bb.__string(this.bb_pos+s,i):null}type(){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.readInt32(this.bb_pos+i):l.AttributeType.UNDEFINED}f(){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.readFloat32(this.bb_pos+i):0}i(){let i=this.bb.__offset(this.bb_pos,12);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}s(i){let s=this.bb.__offset(this.bb_pos,14);return s?this.bb.__string(this.bb_pos+s,i):null}t(i){let s=this.bb.__offset(this.bb_pos,16);return s?(i||new c.Tensor).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}g(i){let s=this.bb.__offset(this.bb_pos,18);return s?(i||new d.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}floats(i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.readFloat32(this.bb.__vector(this.bb_pos+s)+i*4):0}floatsLength(){let i=this.bb.__offset(this.bb_pos,20);return i?this.bb.__vector_len(this.bb_pos+i):0}floatsArray(){let i=this.bb.__offset(this.bb_pos,20);return i?new Float32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+i),this.bb.__vector_len(this.bb_pos+i)):null}ints(i){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.readInt64(this.bb.__vector(this.bb_pos+s)+i*8):BigInt(0)}intsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}strings(i,s){let p=this.bb.__offset(this.bb_pos,24);return p?this.bb.__string(this.bb.__vector(this.bb_pos+p)+i*4,s):null}stringsLength(){let i=this.bb.__offset(this.bb_pos,24);return i?this.bb.__vector_len(this.bb_pos+i):0}tensors(i,s){let p=this.bb.__offset(this.bb_pos,26);return p?(s||new c.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}tensorsLength(){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.__vector_len(this.bb_pos+i):0}graphs(i,s){let p=this.bb.__offset(this.bb_pos,28);return p?(s||new d.Graph).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}graphsLength(){let i=this.bb.__offset(this.bb_pos,28);return i?this.bb.__vector_len(this.bb_pos+i):0}static startAttribute(i){i.startObject(13)}static addName(i,s){i.addFieldOffset(0,s,0)}static addDocString(i,s){i.addFieldOffset(1,s,0)}static addType(i,s){i.addFieldInt32(2,s,l.AttributeType.UNDEFINED)}static addF(i,s){i.addFieldFloat32(3,s,0)}static addI(i,s){i.addFieldInt64(4,s,BigInt("0"))}static addS(i,s){i.addFieldOffset(5,s,0)}static addT(i,s){i.addFieldOffset(6,s,0)}static addG(i,s){i.addFieldOffset(7,s,0)}static addFloats(i,s){i.addFieldOffset(8,s,0)}static createFloatsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addFloat32(s[p]);return i.endVector()}static startFloatsVector(i,s){i.startVector(4,s,4)}static addInts(i,s){i.addFieldOffset(9,s,0)}static createIntsVector(i,s){i.startVector(8,s.length,8);for(let p=s.length-1;p>=0;p--)i.addInt64(s[p]);return i.endVector()}static startIntsVector(i,s){i.startVector(8,s,8)}static addStrings(i,s){i.addFieldOffset(10,s,0)}static createStringsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startStringsVector(i,s){i.startVector(4,s,4)}static addTensors(i,s){i.addFieldOffset(11,s,0)}static createTensorsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startTensorsVector(i,s){i.startVector(4,s,4)}static addGraphs(i,s){i.addFieldOffset(12,s,0)}static createGraphsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startGraphsVector(i,s){i.startVector(4,s,4)}static endAttribute(i){return i.endObject()}};e.Attribute=o}),p0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,o,r){r===void 0&&(r=o);var i=Object.getOwnPropertyDescriptor(c,o);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[o]}}),Object.defineProperty(d,r,i)}:function(d,c,o,r){r===void 0&&(r=o),d[r]=c[o]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),a=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(o){var r=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var o={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(o,c,r[i]);return n(o,c),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedKernelCreateInfos=void 0;var u=a(Pe()),l=class Mr{constructor(){this.bb=null,this.bb_pos=0}__init(c,o){return this.bb_pos=c,this.bb=o,this}static getRootAsDeprecatedKernelCreateInfos(c,o){return(o||new Mr).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsDeprecatedKernelCreateInfos(c,o){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(o||new Mr).__init(c.readInt32(c.position())+c.position(),c)}nodeIndices(c){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb.__vector(this.bb_pos+o)+c*4):0}nodeIndicesLength(){let c=this.bb.__offset(this.bb_pos,4);return c?this.bb.__vector_len(this.bb_pos+c):0}nodeIndicesArray(){let c=this.bb.__offset(this.bb_pos,4);return c?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+c),this.bb.__vector_len(this.bb_pos+c)):null}kernelDefHashes(c){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint64(this.bb.__vector(this.bb_pos+o)+c*8):BigInt(0)}kernelDefHashesLength(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.__vector_len(this.bb_pos+c):0}static startDeprecatedKernelCreateInfos(c){c.startObject(2)}static addNodeIndices(c,o){c.addFieldOffset(0,o,0)}static createNodeIndicesVector(c,o){c.startVector(4,o.length,4);for(let r=o.length-1;r>=0;r--)c.addInt32(o[r]);return c.endVector()}static startNodeIndicesVector(c,o){c.startVector(4,o,4)}static addKernelDefHashes(c,o){c.addFieldOffset(1,o,0)}static createKernelDefHashesVector(c,o){c.startVector(8,o.length,8);for(let r=o.length-1;r>=0;r--)c.addInt64(o[r]);return c.endVector()}static startKernelDefHashesVector(c,o){c.startVector(8,o,8)}static endDeprecatedKernelCreateInfos(c){return c.endObject()}static createDeprecatedKernelCreateInfos(c,o,r){return Mr.startDeprecatedKernelCreateInfos(c),Mr.addNodeIndices(c,o),Mr.addKernelDefHashes(c,r),Mr.endDeprecatedKernelCreateInfos(c)}};e.DeprecatedKernelCreateInfos=l}),sI=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,o,r){r===void 0&&(r=o);var i=Object.getOwnPropertyDescriptor(c,o);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[o]}}),Object.defineProperty(d,r,i)}:function(d,c,o,r){r===void 0&&(r=o),d[r]=c[o]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),a=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(o){var r=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var o={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(o,c,r[i]);return n(o,c),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedNodeIndexAndKernelDefHash=void 0;var u=a(Pe()),l=class Br{constructor(){this.bb=null,this.bb_pos=0}__init(c,o){return this.bb_pos=c,this.bb=o,this}static getRootAsDeprecatedNodeIndexAndKernelDefHash(c,o){return(o||new Br).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsDeprecatedNodeIndexAndKernelDefHash(c,o){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(o||new Br).__init(c.readInt32(c.position())+c.position(),c)}nodeIndex(){let c=this.bb.__offset(this.bb_pos,4);return c?this.bb.readUint32(this.bb_pos+c):0}kernelDefHash(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.readUint64(this.bb_pos+c):BigInt("0")}static startDeprecatedNodeIndexAndKernelDefHash(c){c.startObject(2)}static addNodeIndex(c,o){c.addFieldInt32(0,o,0)}static addKernelDefHash(c,o){c.addFieldInt64(1,o,BigInt("0"))}static endDeprecatedNodeIndexAndKernelDefHash(c){return c.endObject()}static createDeprecatedNodeIndexAndKernelDefHash(c,o,r){return Br.startDeprecatedNodeIndexAndKernelDefHash(c),Br.addNodeIndex(c,o),Br.addKernelDefHash(c,r),Br.endDeprecatedNodeIndexAndKernelDefHash(c)}};e.DeprecatedNodeIndexAndKernelDefHash=l}),h0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSubGraphSessionState=void 0;var u=a(Pe()),l=f0(),d=class bu{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsDeprecatedSubGraphSessionState(o,r){return(r||new bu).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDeprecatedSubGraphSessionState(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new bu).__init(o.readInt32(o.position())+o.position(),o)}graphId(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}sessionState(o){let r=this.bb.__offset(this.bb_pos,6);return r?(o||new l.DeprecatedSessionState).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startDeprecatedSubGraphSessionState(o){o.startObject(2)}static addGraphId(o,r){o.addFieldOffset(0,r,0)}static addSessionState(o,r){o.addFieldOffset(1,r,0)}static endDeprecatedSubGraphSessionState(o){let r=o.endObject();return o.requiredField(r,4),r}};e.DeprecatedSubGraphSessionState=d}),f0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(o,s,p)}:function(o,r,i,s){s===void 0&&(s=i),o[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),a=e&&e.__importStar||(function(){var o=function(r){return o=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},o(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=o(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSessionState=void 0;var u=a(Pe()),l=p0(),d=h0(),c=class Fr{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsDeprecatedSessionState(r,i){return(i||new Fr).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsDeprecatedSessionState(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new Fr).__init(r.readInt32(r.position())+r.position(),r)}kernels(r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.DeprecatedKernelCreateInfos).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}subGraphSessionStates(r,i){let s=this.bb.__offset(this.bb_pos,6);return s?(i||new d.DeprecatedSubGraphSessionState).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+r*4),this.bb):null}subGraphSessionStatesLength(){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__vector_len(this.bb_pos+r):0}static startDeprecatedSessionState(r){r.startObject(2)}static addKernels(r,i){r.addFieldOffset(0,i,0)}static addSubGraphSessionStates(r,i){r.addFieldOffset(1,i,0)}static createSubGraphSessionStatesVector(r,i){r.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)r.addOffset(i[s]);return r.endVector()}static startSubGraphSessionStatesVector(r,i){r.startVector(4,i,4)}static endDeprecatedSessionState(r){return r.endObject()}static createDeprecatedSessionState(r,i,s){return Fr.startDeprecatedSessionState(r),Fr.addKernels(r,i),Fr.addSubGraphSessionStates(r,s),Fr.endDeprecatedSessionState(r)}};e.DeprecatedSessionState=c}),m0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrArgsEntry=void 0;var u=a(Pe()),l=Gy(),d=class Lr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsKernelTypeStrArgsEntry(o,r){return(r||new Lr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsKernelTypeStrArgsEntry(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new Lr).__init(o.readInt32(o.position())+o.position(),o)}kernelTypeStr(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}args(o,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.ArgTypeAndIndex).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}argsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startKernelTypeStrArgsEntry(o){o.startObject(2)}static addKernelTypeStr(o,r){o.addFieldOffset(0,r,0)}static addArgs(o,r){o.addFieldOffset(1,r,0)}static createArgsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startArgsVector(o,r){o.startVector(4,r,4)}static endKernelTypeStrArgsEntry(o){let r=o.endObject();return o.requiredField(r,4),r}static createKernelTypeStrArgsEntry(o,r,i){return Lr.startKernelTypeStrArgsEntry(o),Lr.addKernelTypeStr(o,r),Lr.addArgs(o,i),Lr.endKernelTypeStrArgsEntry(o)}};e.KernelTypeStrArgsEntry=d}),g0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OpIdKernelTypeStrArgsEntry=void 0;var u=a(Pe()),l=m0(),d=class jr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsOpIdKernelTypeStrArgsEntry(o,r){return(r||new jr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsOpIdKernelTypeStrArgsEntry(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new jr).__init(o.readInt32(o.position())+o.position(),o)}opId(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}kernelTypeStrArgs(o,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new l.KernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}kernelTypeStrArgsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startOpIdKernelTypeStrArgsEntry(o){o.startObject(2)}static addOpId(o,r){o.addFieldOffset(0,r,0)}static addKernelTypeStrArgs(o,r){o.addFieldOffset(1,r,0)}static createKernelTypeStrArgsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startKernelTypeStrArgsVector(o,r){o.startVector(4,r,4)}static endOpIdKernelTypeStrArgsEntry(o){let r=o.endObject();return o.requiredField(r,4),r}static createOpIdKernelTypeStrArgsEntry(o,r,i){return jr.startOpIdKernelTypeStrArgsEntry(o),jr.addOpId(o,r),jr.addKernelTypeStrArgs(o,i),jr.endOpIdKernelTypeStrArgsEntry(o)}};e.OpIdKernelTypeStrArgsEntry=d}),b0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,o,r,i){i===void 0&&(i=r);var s=Object.getOwnPropertyDescriptor(o,r);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(c,i,s)}:function(c,o,r,i){i===void 0&&(i=r),c[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(c,o){Object.defineProperty(c,"default",{enumerable:!0,value:o})}:function(c,o){c.default=o}),a=e&&e.__importStar||(function(){var c=function(o){return c=Object.getOwnPropertyNames||function(r){var i=[];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(i[i.length]=s);return i},c(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=c(o),s=0;s<i.length;s++)i[s]!=="default"&&t(r,o,i[s]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrResolver=void 0;var u=a(Pe()),l=g0(),d=class yn{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsKernelTypeStrResolver(o,r){return(r||new yn).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsKernelTypeStrResolver(o,r){return o.setPosition(o.position()+u.SIZE_PREFIX_LENGTH),(r||new yn).__init(o.readInt32(o.position())+o.position(),o)}opKernelTypeStrArgs(o,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new l.OpIdKernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}opKernelTypeStrArgsLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startKernelTypeStrResolver(o){o.startObject(1)}static addOpKernelTypeStrArgs(o,r){o.addFieldOffset(0,r,0)}static createOpKernelTypeStrArgsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startOpKernelTypeStrArgsVector(o,r){o.startVector(4,r,4)}static endKernelTypeStrResolver(o){return o.endObject()}static createKernelTypeStrResolver(o,r){return yn.startKernelTypeStrResolver(o),yn.addOpKernelTypeStrArgs(o,r),yn.endKernelTypeStrResolver(o)}};e.KernelTypeStrResolver=d}),y0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,o,r){r===void 0&&(r=o);var i=Object.getOwnPropertyDescriptor(c,o);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[o]}}),Object.defineProperty(d,r,i)}:function(d,c,o,r){r===void 0&&(r=o),d[r]=c[o]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),a=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(o){var r=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var o={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(o,c,r[i]);return n(o,c),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OperatorSetId=void 0;var u=a(Pe()),l=class Ur{constructor(){this.bb=null,this.bb_pos=0}__init(c,o){return this.bb_pos=c,this.bb=o,this}static getRootAsOperatorSetId(c,o){return(o||new Ur).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsOperatorSetId(c,o){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(o||new Ur).__init(c.readInt32(c.position())+c.position(),c)}domain(c){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__string(this.bb_pos+o,c):null}version(){let c=this.bb.__offset(this.bb_pos,6);return c?this.bb.readInt64(this.bb_pos+c):BigInt("0")}static startOperatorSetId(c){c.startObject(2)}static addDomain(c,o){c.addFieldOffset(0,o,0)}static addVersion(c,o){c.addFieldInt64(1,o,BigInt("0"))}static endOperatorSetId(c){return c.endObject()}static createOperatorSetId(c,o,r){return Ur.startOperatorSetId(c),Ur.addDomain(c,o),Ur.addVersion(c,r),Ur.endOperatorSetId(c)}};e.OperatorSetId=l}),_0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,c,o,r){r===void 0&&(r=o);var i=Object.getOwnPropertyDescriptor(c,o);(!i||("get"in i?!c.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return c[o]}}),Object.defineProperty(d,r,i)}:function(d,c,o,r){r===void 0&&(r=o),d[r]=c[o]}),n=e&&e.__setModuleDefault||(Object.create?function(d,c){Object.defineProperty(d,"default",{enumerable:!0,value:c})}:function(d,c){d.default=c}),a=e&&e.__importStar||(function(){var d=function(c){return d=Object.getOwnPropertyNames||function(o){var r=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(r[r.length]=i);return r},d(c)};return function(c){if(c&&c.__esModule)return c;var o={};if(c!=null)for(var r=d(c),i=0;i<r.length;i++)r[i]!=="default"&&t(o,c,r[i]);return n(o,c),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.StringStringEntry=void 0;var u=a(Pe()),l=class Vr{constructor(){this.bb=null,this.bb_pos=0}__init(c,o){return this.bb_pos=c,this.bb=o,this}static getRootAsStringStringEntry(c,o){return(o||new Vr).__init(c.readInt32(c.position())+c.position(),c)}static getSizePrefixedRootAsStringStringEntry(c,o){return c.setPosition(c.position()+u.SIZE_PREFIX_LENGTH),(o||new Vr).__init(c.readInt32(c.position())+c.position(),c)}key(c){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__string(this.bb_pos+o,c):null}value(c){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__string(this.bb_pos+o,c):null}static startStringStringEntry(c){c.startObject(2)}static addKey(c,o){c.addFieldOffset(0,o,0)}static addValue(c,o){c.addFieldOffset(1,o,0)}static endStringStringEntry(c){return c.endObject()}static createStringStringEntry(c,o,r){return Vr.startStringStringEntry(c),Vr.addKey(c,o),Vr.addValue(c,r),Vr.endStringStringEntry(c)}};e.StringStringEntry=l}),w0=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,i,s,p){p===void 0&&(p=s);var h=Object.getOwnPropertyDescriptor(i,s);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[s]}}),Object.defineProperty(r,p,h)}:function(r,i,s,p){p===void 0&&(p=s),r[p]=i[s]}),n=e&&e.__setModuleDefault||(Object.create?function(r,i){Object.defineProperty(r,"default",{enumerable:!0,value:i})}:function(r,i){r.default=i}),a=e&&e.__importStar||(function(){var r=function(i){return r=Object.getOwnPropertyNames||function(s){var p=[];for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(p[p.length]=h);return p},r(i)};return function(i){if(i&&i.__esModule)return i;var s={};if(i!=null)for(var p=r(i),h=0;h<p.length;h++)p[h]!=="default"&&t(s,i,p[h]);return n(s,i),s}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Model=void 0;var u=a(Pe()),l=cl(),d=y0(),c=_0(),o=class yu{constructor(){this.bb=null,this.bb_pos=0}__init(i,s){return this.bb_pos=i,this.bb=s,this}static getRootAsModel(i,s){return(s||new yu).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsModel(i,s){return i.setPosition(i.position()+u.SIZE_PREFIX_LENGTH),(s||new yu).__init(i.readInt32(i.position())+i.position(),i)}irVersion(){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}opsetImport(i,s){let p=this.bb.__offset(this.bb_pos,6);return p?(s||new d.OperatorSetId).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}opsetImportLength(){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__vector_len(this.bb_pos+i):0}producerName(i){let s=this.bb.__offset(this.bb_pos,8);return s?this.bb.__string(this.bb_pos+s,i):null}producerVersion(i){let s=this.bb.__offset(this.bb_pos,10);return s?this.bb.__string(this.bb_pos+s,i):null}domain(i){let s=this.bb.__offset(this.bb_pos,12);return s?this.bb.__string(this.bb_pos+s,i):null}modelVersion(){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}docString(i){let s=this.bb.__offset(this.bb_pos,16);return s?this.bb.__string(this.bb_pos+s,i):null}graph(i){let s=this.bb.__offset(this.bb_pos,18);return s?(i||new l.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}graphDocString(i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb_pos+s,i):null}metadataProps(i,s){let p=this.bb.__offset(this.bb_pos,22);return p?(s||new c.StringStringEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+p)+i*4),this.bb):null}metadataPropsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}static startModel(i){i.startObject(10)}static addIrVersion(i,s){i.addFieldInt64(0,s,BigInt("0"))}static addOpsetImport(i,s){i.addFieldOffset(1,s,0)}static createOpsetImportVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startOpsetImportVector(i,s){i.startVector(4,s,4)}static addProducerName(i,s){i.addFieldOffset(2,s,0)}static addProducerVersion(i,s){i.addFieldOffset(3,s,0)}static addDomain(i,s){i.addFieldOffset(4,s,0)}static addModelVersion(i,s){i.addFieldInt64(5,s,BigInt("0"))}static addDocString(i,s){i.addFieldOffset(6,s,0)}static addGraph(i,s){i.addFieldOffset(7,s,0)}static addGraphDocString(i,s){i.addFieldOffset(8,s,0)}static addMetadataProps(i,s){i.addFieldOffset(9,s,0)}static createMetadataPropsVector(i,s){i.startVector(4,s.length,4);for(let p=s.length-1;p>=0;p--)i.addOffset(s[p]);return i.endVector()}static startMetadataPropsVector(i,s){i.startVector(4,s,4)}static endModel(i){return i.endObject()}};e.Model=o}),uI=ne(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,i,s){s===void 0&&(s=i);var p=Object.getOwnPropertyDescriptor(r,i);(!p||("get"in p?!r.__esModule:p.writable||p.configurable))&&(p={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(o,s,p)}:function(o,r,i,s){s===void 0&&(s=i),o[s]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),a=e&&e.__importStar||(function(){var o=function(r){return o=Object.getOwnPropertyNames||function(i){var s=[];for(var p in i)Object.prototype.hasOwnProperty.call(i,p)&&(s[s.length]=p);return s},o(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var s=o(r),p=0;p<s.length;p++)s[p]!=="default"&&t(i,r,s[p]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.InferenceSession=void 0;var u=a(Pe()),l=b0(),d=w0(),c=class _u{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsInferenceSession(r,i){return(i||new _u).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsInferenceSession(r,i){return r.setPosition(r.position()+u.SIZE_PREFIX_LENGTH),(i||new _u).__init(r.readInt32(r.position())+r.position(),r)}static bufferHasIdentifier(r){return r.__has_identifier("ORTM")}ortVersion(r){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,r):null}model(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new d.Model).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}kernelTypeStrResolver(r){let i=this.bb.__offset(this.bb_pos,10);return i?(r||new l.KernelTypeStrResolver).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startInferenceSession(r){r.startObject(4)}static addOrtVersion(r,i){r.addFieldOffset(0,i,0)}static addModel(r,i){r.addFieldOffset(1,i,0)}static addKernelTypeStrResolver(r,i){r.addFieldOffset(3,i,0)}static endInferenceSession(r){return r.endObject()}static finishInferenceSessionBuffer(r,i){r.finish(i,"ORTM")}static finishSizePrefixedInferenceSessionBuffer(r,i){r.finish(i,"ORTM",!0)}};e.InferenceSession=c}),lI,dI,wu,Et,cI,pI,hI,fI,mI,gI,bI,yI,v0,x0,_I,wI,vI,xI,$0,$I,TI,II,SI,OI,EI,AI,PI,kI,DI,CI,NI,zI,uo,T0,RI,I0,MI,BI=C(()=>{"use strict";lI=ce(Fy()),dI=ce(Gy()),wu=ce(c0()),Et=ce(Wy()),cI=ce(p0()),pI=ce(sI()),hI=ce(f0()),fI=ce(h0()),mI=ce(a0()),gI=ce(o0()),bI=ce(i0()),yI=ce(Xy()),v0=ce(cl()),x0=ce(uI()),_I=ce(m0()),wI=ce(b0()),vI=ce(r0()),xI=ce(w0()),$0=ce(Ky()),$I=ce(Zy()),TI=ce(Hy()),II=ce(Yy()),SI=ce(g0()),OI=ce(y0()),EI=ce(Jy()),AI=ce(Qy()),PI=ce(e0()),kI=ce(n0()),DI=ce(s0()),CI=ce(t0()),NI=ce(_0()),zI=ce(Oo()),uo=ce(So()),T0=ce(u0()),RI=ce(Eo()),I0=ce(l0()),MI=ce(d0())}),Ao=C(()=>{"use strict";BI()}),FI=ne((e,t)=>{"use strict";t.exports=n;function n(a,u){for(var l=new Array(arguments.length-1),d=0,c=2,o=!0;c<arguments.length;)l[d++]=arguments[c++];return new Promise(function(r,i){l[d]=function(s){if(o)if(o=!1,s)i(s);else{for(var p=new Array(arguments.length-1),h=0;h<p.length;)p[h++]=arguments[h];r.apply(null,p)}};try{a.apply(u||null,l)}catch(s){o&&(o=!1,i(s))}})}}),LI=ne(e=>{"use strict";var t=e;t.length=function(d){var c=d.length;if(!c)return 0;for(var o=0;--c%4>1&&d.charAt(c)==="=";)++o;return Math.ceil(d.length*3)/4-o};var n=new Array(64),a=new Array(123);for(u=0;u<64;)a[n[u]=u<26?u+65:u<52?u+71:u<62?u-4:u-59|43]=u++;var u;t.encode=function(d,c,o){for(var r=null,i=[],s=0,p=0,h;c<o;){var m=d[c++];switch(p){case 0:i[s++]=n[m>>2],h=(m&3)<<4,p=1;break;case 1:i[s++]=n[h|m>>4],h=(m&15)<<2,p=2;break;case 2:i[s++]=n[h|m>>6],i[s++]=n[m&63],p=0;break}s>8191&&((r||(r=[])).push(String.fromCharCode.apply(String,i)),s=0)}return p&&(i[s++]=n[h],i[s++]=61,p===1&&(i[s++]=61)),r?(s&&r.push(String.fromCharCode.apply(String,i.slice(0,s))),r.join("")):String.fromCharCode.apply(String,i.slice(0,s))};var l="invalid encoding";t.decode=function(d,c,o){for(var r=o,i=0,s,p=0;p<d.length;){var h=d.charCodeAt(p++);if(h===61&&i>1)break;if((h=a[h])===void 0)throw Error(l);switch(i){case 0:s=h,i=1;break;case 1:c[o++]=s<<2|(h&48)>>4,s=h,i=2;break;case 2:c[o++]=(s&15)<<4|(h&60)>>2,s=h,i=3;break;case 3:c[o++]=(s&3)<<6|h,i=0;break}}if(i===1)throw Error(l);return o-r},t.test=function(d){return/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(d)}}),jI=ne((e,t)=>{"use strict";t.exports=n;function n(){this._listeners=Object.create(null)}n.prototype.on=function(a,u,l){return(this._listeners[a]||(this._listeners[a]=[])).push({fn:u,ctx:l||this}),this},n.prototype.off=function(a,u){if(a===void 0)this._listeners=Object.create(null);else if(u===void 0)this._listeners[a]=[];else{var l=this._listeners[a];if(!l)return this;for(var d=0;d<l.length;)l[d].fn===u?l.splice(d,1):++d}return this},n.prototype.emit=function(a){var u=this._listeners[a];if(u){for(var l=[],d=1;d<arguments.length;)l.push(arguments[d++]);for(d=0;d<u.length;)u[d].fn.apply(u[d++].ctx,l)}return this}}),UI=ne((e,t)=>{"use strict";t.exports=n(n);function n(c){return typeof Float32Array<"u"?(function(){var o=new Float32Array([-0]),r=new Uint8Array(o.buffer),i=r[3]===128;function s(b,x,$){o[0]=b,x[$]=r[0],x[$+1]=r[1],x[$+2]=r[2],x[$+3]=r[3]}function p(b,x,$){o[0]=b,x[$]=r[3],x[$+1]=r[2],x[$+2]=r[1],x[$+3]=r[0]}c.writeFloatLE=i?s:p,c.writeFloatBE=i?p:s;function h(b,x){return r[0]=b[x],r[1]=b[x+1],r[2]=b[x+2],r[3]=b[x+3],o[0]}function m(b,x){return r[3]=b[x],r[2]=b[x+1],r[1]=b[x+2],r[0]=b[x+3],o[0]}c.readFloatLE=i?h:m,c.readFloatBE=i?m:h})():(function(){function o(i,s,p,h){var m=s<0?1:0;if(m&&(s=-s),s===0)i(1/s>0?0:2147483648,p,h);else if(isNaN(s))i(2143289344,p,h);else if(s>34028234663852886e22)i((m<<31|2139095040)>>>0,p,h);else if(s<11754943508222875e-54)i((m<<31|Math.round(s/1401298464324817e-60))>>>0,p,h);else{var b=Math.floor(Math.log(s)/Math.LN2),x=Math.round(s*Math.pow(2,-b)*8388608)&8388607;i((m<<31|b+127<<23|x)>>>0,p,h)}}c.writeFloatLE=o.bind(null,a),c.writeFloatBE=o.bind(null,u);function r(i,s,p){var h=i(s,p),m=(h>>31)*2+1,b=h>>>23&255,x=h&8388607;return b===255?x?NaN:m*(1/0):b===0?m*1401298464324817e-60*x:m*Math.pow(2,b-150)*(x+8388608)}c.readFloatLE=r.bind(null,l),c.readFloatBE=r.bind(null,d)})(),typeof Float64Array<"u"?(function(){var o=new Float64Array([-0]),r=new Uint8Array(o.buffer),i=r[7]===128;function s(b,x,$){o[0]=b,x[$]=r[0],x[$+1]=r[1],x[$+2]=r[2],x[$+3]=r[3],x[$+4]=r[4],x[$+5]=r[5],x[$+6]=r[6],x[$+7]=r[7]}function p(b,x,$){o[0]=b,x[$]=r[7],x[$+1]=r[6],x[$+2]=r[5],x[$+3]=r[4],x[$+4]=r[3],x[$+5]=r[2],x[$+6]=r[1],x[$+7]=r[0]}c.writeDoubleLE=i?s:p,c.writeDoubleBE=i?p:s;function h(b,x){return r[0]=b[x],r[1]=b[x+1],r[2]=b[x+2],r[3]=b[x+3],r[4]=b[x+4],r[5]=b[x+5],r[6]=b[x+6],r[7]=b[x+7],o[0]}function m(b,x){return r[7]=b[x],r[6]=b[x+1],r[5]=b[x+2],r[4]=b[x+3],r[3]=b[x+4],r[2]=b[x+5],r[1]=b[x+6],r[0]=b[x+7],o[0]}c.readDoubleLE=i?h:m,c.readDoubleBE=i?m:h})():(function(){function o(i,s,p,h,m,b){var x=h<0?1:0;if(x&&(h=-h),h===0)i(0,m,b+s),i(1/h>0?0:2147483648,m,b+p);else if(isNaN(h))i(0,m,b+s),i(2146959360,m,b+p);else if(h>17976931348623157e292)i(0,m,b+s),i((x<<31|2146435072)>>>0,m,b+p);else{var $;if(h<22250738585072014e-324)$=h/5e-324,i($>>>0,m,b+s),i((x<<31|$/4294967296)>>>0,m,b+p);else{var _=Math.floor(Math.log(h)/Math.LN2);_===1024&&(_=1023),$=h*Math.pow(2,-_),i($*4503599627370496>>>0,m,b+s),i((x<<31|_+1023<<20|$*1048576&1048575)>>>0,m,b+p)}}}c.writeDoubleLE=o.bind(null,a,0,4),c.writeDoubleBE=o.bind(null,u,4,0);function r(i,s,p,h,m){var b=i(h,m+s),x=i(h,m+p),$=(x>>31)*2+1,_=x>>>20&2047,S=4294967296*(x&1048575)+b;return _===2047?S?NaN:$*(1/0):_===0?$*5e-324*S:$*Math.pow(2,_-1075)*(S+4503599627370496)}c.readDoubleLE=r.bind(null,l,0,4),c.readDoubleBE=r.bind(null,d,4,0)})(),c}function a(c,o,r){o[r]=c&255,o[r+1]=c>>>8&255,o[r+2]=c>>>16&255,o[r+3]=c>>>24}function u(c,o,r){o[r]=c>>>24,o[r+1]=c>>>16&255,o[r+2]=c>>>8&255,o[r+3]=c&255}function l(c,o){return(c[o]|c[o+1]<<8|c[o+2]<<16|c[o+3]<<24)>>>0}function d(c,o){return(c[o]<<24|c[o+1]<<16|c[o+2]<<8|c[o+3])>>>0}}),VI=ne((e,t)=>{"use strict";t.exports=n;function n(a){try{if(typeof ru!="function")return null;var u=ru(a);return u&&(u.length||Object.keys(u).length)?u:null}catch{return null}}}),qI=ne(e=>{"use strict";var t=e,n="\uFFFD";t.length=function(a){for(var u=0,l=0,d=0;d<a.length;++d)l=a.charCodeAt(d),l<128?u+=1:l<2048?u+=2:(l&64512)===55296&&(a.charCodeAt(d+1)&64512)===56320?(++d,u+=4):u+=3;return u},t.read=function(a,u,l){if(l-u<1)return"";for(var d="",c=u;c<l;){var o=a[c++];if(o<=127)d+=String.fromCharCode(o);else if(o>=192&&o<224){var r=(o&31)<<6|a[c++]&63;d+=r>=128?String.fromCharCode(r):n}else if(o>=224&&o<240){var i=(o&15)<<12|(a[c++]&63)<<6|a[c++]&63;d+=i>=2048?String.fromCharCode(i):n}else if(o>=240){var s=(o&7)<<18|(a[c++]&63)<<12|(a[c++]&63)<<6|a[c++]&63;s<65536||s>1114111?d+=n:(s-=65536,d+=String.fromCharCode(55296+(s>>10)),d+=String.fromCharCode(56320+(s&1023)))}}return d},t.write=function(a,u,l){for(var d=l,c,o,r=0;r<a.length;++r)c=a.charCodeAt(r),c<128?u[l++]=c:c<2048?(u[l++]=c>>6|192,u[l++]=c&63|128):(c&64512)===55296&&((o=a.charCodeAt(r+1))&64512)===56320?(c=65536+((c&1023)<<10)+(o&1023),++r,u[l++]=c>>18|240,u[l++]=c>>12&63|128,u[l++]=c>>6&63|128,u[l++]=c&63|128):(u[l++]=c>>12|224,u[l++]=c>>6&63|128,u[l++]=c&63|128);return l-d}}),GI=ne((e,t)=>{"use strict";t.exports=n;function n(a,u,l){var d=l||8192,c=d>>>1,o=null,r=d;return function(i){if(i<1||i>c)return a(i);r+i>d&&(o=a(d),r=0);var s=u.call(o,r,r+=i);return r&7&&(r=(r|7)+1),s}}}),WI=ne((e,t)=>{"use strict";t.exports=a;var n=on();function a(c,o){this.lo=c>>>0,this.hi=o>>>0}var u=a.zero=new a(0,0);u.toNumber=function(){return 0},u.zzEncode=u.zzDecode=function(){return this},u.length=function(){return 1};var l=a.zeroHash="\0\0\0\0\0\0\0\0";a.fromNumber=function(c){if(c===0)return u;var o=c<0;o&&(c=-c);var r=c>>>0,i=(c-r)/4294967296>>>0;return o&&(i=~i>>>0,r=~r>>>0,++r>4294967295&&(r=0,++i>4294967295&&(i=0))),new a(r,i)},a.from=function(c){if(typeof c=="number")return a.fromNumber(c);if(n.isString(c))if(n.Long)c=n.Long.fromString(c);else return a.fromNumber(parseInt(c,10));return c.low||c.high?new a(c.low>>>0,c.high>>>0):u},a.prototype.toNumber=function(c){if(!c&&this.hi>>>31){var o=~this.lo+1>>>0,r=~this.hi>>>0;return o||(r=r+1>>>0),-(o+r*4294967296)}return this.lo+this.hi*4294967296},a.prototype.toLong=function(c){return n.Long?new n.Long(this.lo|0,this.hi|0,!!c):{low:this.lo|0,high:this.hi|0,unsigned:!!c}};var d=String.prototype.charCodeAt;a.fromHash=function(c){return c===l?u:new a((d.call(c,0)|d.call(c,1)<<8|d.call(c,2)<<16|d.call(c,3)<<24)>>>0,(d.call(c,4)|d.call(c,5)<<8|d.call(c,6)<<16|d.call(c,7)<<24)>>>0)},a.prototype.toHash=function(){return String.fromCharCode(this.lo&255,this.lo>>>8&255,this.lo>>>16&255,this.lo>>>24,this.hi&255,this.hi>>>8&255,this.hi>>>16&255,this.hi>>>24)},a.prototype.zzEncode=function(){var c=this.hi>>31;return this.hi=((this.hi<<1|this.lo>>>31)^c)>>>0,this.lo=(this.lo<<1^c)>>>0,this},a.prototype.zzDecode=function(){var c=-(this.lo&1);return this.lo=((this.lo>>>1|this.hi<<31)^c)>>>0,this.hi=(this.hi>>>1^c)>>>0,this},a.prototype.length=function(){var c=this.lo,o=(this.lo>>>28|this.hi<<4)>>>0,r=this.hi>>>24;return r===0?o===0?c<16384?c<128?1:2:c<2097152?3:4:o<16384?o<128?5:6:o<2097152?7:8:r<128?9:10}}),HI=ne((e,t)=>{(function(n,a){function u(l){return l.default||l}typeof define=="function"&&define.amd?define([],function(){var l={};return a(l),u(l)}):typeof e=="object"?(a(e),typeof t=="object"&&(t.exports=u(e))):(function(){var l={};a(l),n.Long=u(l)})()})(typeof globalThis<"u"?globalThis:typeof self<"u"?self:e,function(n){"use strict";Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var a=null;try{a=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function u(v,N,j){this.low=v|0,this.high=N|0,this.unsigned=!!j}u.prototype.__isLong__,Object.defineProperty(u.prototype,"__isLong__",{value:!0});function l(v){return(v&&v.__isLong__)===!0}function d(v){var N=Math.clz32(v&-v);return v?31-N:N}u.isLong=l;var c={},o={};function r(v,N){var j,X,W;return N?(v>>>=0,(W=0<=v&&v<256)&&(X=o[v],X)?X:(j=s(v,0,!0),W&&(o[v]=j),j)):(v|=0,(W=-128<=v&&v<128)&&(X=c[v],X)?X:(j=s(v,v<0?-1:0,!1),W&&(c[v]=j),j))}u.fromInt=r;function i(v,N){if(isNaN(v))return N?P:E;if(N){if(v<0)return P;if(v>=_)return ee}else{if(v<=-S)return V;if(v+1>=S)return G}return v<0?i(-v,N).neg():s(v%$|0,v/$|0,N)}u.fromNumber=i;function s(v,N,j){return new u(v,N,j)}u.fromBits=s;var p=Math.pow;function h(v,N,j){if(v.length===0)throw Error("empty string");if(typeof N=="number"?(j=N,N=!1):N=!!N,v==="NaN"||v==="Infinity"||v==="+Infinity"||v==="-Infinity")return N?P:E;if(j=j||10,j<2||36<j)throw RangeError("radix");var X;if((X=v.indexOf("-"))>0)throw Error("interior hyphen");if(X===0)return h(v.substring(1),N,j).neg();for(var W=i(p(j,8)),te=E,F=0;F<v.length;F+=8){var J=Math.min(8,v.length-F),K=parseInt(v.substring(F,F+J),j);if(J<8){var q=i(p(j,J));te=te.mul(q).add(i(K))}else te=te.mul(W),te=te.add(i(K))}return te.unsigned=N,te}u.fromString=h;function m(v,N){return typeof v=="number"?i(v,N):typeof v=="string"?h(v,N):s(v.low,v.high,typeof N=="boolean"?N:v.unsigned)}u.fromValue=m;var b=65536,x=1<<24,$=b*b,_=$*$,S=_/2,O=r(x),E=r(0);u.ZERO=E;var P=r(0,!0);u.UZERO=P;var k=r(1);u.ONE=k;var I=r(1,!0);u.UONE=I;var L=r(-1);u.NEG_ONE=L;var G=s(-1,2147483647,!1);u.MAX_VALUE=G;var ee=s(-1,-1,!0);u.MAX_UNSIGNED_VALUE=ee;var V=s(0,-2147483648,!1);u.MIN_VALUE=V;var D=u.prototype;D.toInt=function(){return this.unsigned?this.low>>>0:this.low},D.toNumber=function(){return this.unsigned?(this.high>>>0)*$+(this.low>>>0):this.high*$+(this.low>>>0)},D.toString=function(v){if(v=v||10,v<2||36<v)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(V)){var N=i(v),j=this.div(N),X=j.mul(N).sub(this);return j.toString(v)+X.toInt().toString(v)}else return"-"+this.neg().toString(v);for(var W=i(p(v,6),this.unsigned),te=this,F="";;){var J=te.div(W),K=te.sub(J.mul(W)).toInt()>>>0,q=K.toString(v);if(te=J,te.isZero())return q+F;for(;q.length<6;)q="0"+q;F=""+q+F}},D.getHighBits=function(){return this.high},D.getHighBitsUnsigned=function(){return this.high>>>0},D.getLowBits=function(){return this.low},D.getLowBitsUnsigned=function(){return this.low>>>0},D.getNumBitsAbs=function(){if(this.isNegative())return this.eq(V)?64:this.neg().getNumBitsAbs();for(var v=this.high!=0?this.high:this.low,N=31;N>0&&(v&1<<N)==0;N--);return this.high!=0?N+33:N+1},D.isSafeInteger=function(){var v=this.high>>21;return v?this.unsigned?!1:v===-1&&!(this.low===0&&this.high===-2097152):!0},D.isZero=function(){return this.high===0&&this.low===0},D.eqz=D.isZero,D.isNegative=function(){return!this.unsigned&&this.high<0},D.isPositive=function(){return this.unsigned||this.high>=0},D.isOdd=function(){return(this.low&1)===1},D.isEven=function(){return(this.low&1)===0},D.equals=function(v){return l(v)||(v=m(v)),this.unsigned!==v.unsigned&&this.high>>>31===1&&v.high>>>31===1?!1:this.high===v.high&&this.low===v.low},D.eq=D.equals,D.notEquals=function(v){return!this.eq(v)},D.neq=D.notEquals,D.ne=D.notEquals,D.lessThan=function(v){return this.comp(v)<0},D.lt=D.lessThan,D.lessThanOrEqual=function(v){return this.comp(v)<=0},D.lte=D.lessThanOrEqual,D.le=D.lessThanOrEqual,D.greaterThan=function(v){return this.comp(v)>0},D.gt=D.greaterThan,D.greaterThanOrEqual=function(v){return this.comp(v)>=0},D.gte=D.greaterThanOrEqual,D.ge=D.greaterThanOrEqual,D.compare=function(v){if(l(v)||(v=m(v)),this.eq(v))return 0;var N=this.isNegative(),j=v.isNegative();return N&&!j?-1:!N&&j?1:this.unsigned?v.high>>>0>this.high>>>0||v.high===this.high&&v.low>>>0>this.low>>>0?-1:1:this.sub(v).isNegative()?-1:1},D.comp=D.compare,D.negate=function(){return!this.unsigned&&this.eq(V)?V:this.not().add(k)},D.neg=D.negate,D.add=function(v){l(v)||(v=m(v));var N=this.high>>>16,j=this.high&65535,X=this.low>>>16,W=this.low&65535,te=v.high>>>16,F=v.high&65535,J=v.low>>>16,K=v.low&65535,q=0,be=0,we=0,ye=0;return ye+=W+K,we+=ye>>>16,ye&=65535,we+=X+J,be+=we>>>16,we&=65535,be+=j+F,q+=be>>>16,be&=65535,q+=N+te,q&=65535,s(we<<16|ye,q<<16|be,this.unsigned)},D.subtract=function(v){return l(v)||(v=m(v)),this.add(v.neg())},D.sub=D.subtract,D.multiply=function(v){if(this.isZero())return this;if(l(v)||(v=m(v)),a){var N=a.mul(this.low,this.high,v.low,v.high);return s(N,a.get_high(),this.unsigned)}if(v.isZero())return this.unsigned?P:E;if(this.eq(V))return v.isOdd()?V:E;if(v.eq(V))return this.isOdd()?V:E;if(this.isNegative())return v.isNegative()?this.neg().mul(v.neg()):this.neg().mul(v).neg();if(v.isNegative())return this.mul(v.neg()).neg();if(this.lt(O)&&v.lt(O))return i(this.toNumber()*v.toNumber(),this.unsigned);var j=this.high>>>16,X=this.high&65535,W=this.low>>>16,te=this.low&65535,F=v.high>>>16,J=v.high&65535,K=v.low>>>16,q=v.low&65535,be=0,we=0,ye=0,Ve=0;return Ve+=te*q,ye+=Ve>>>16,Ve&=65535,ye+=W*q,we+=ye>>>16,ye&=65535,ye+=te*K,we+=ye>>>16,ye&=65535,we+=X*q,be+=we>>>16,we&=65535,we+=W*K,be+=we>>>16,we&=65535,we+=te*J,be+=we>>>16,we&=65535,be+=j*q+X*K+W*J+te*F,be&=65535,s(ye<<16|Ve,be<<16|we,this.unsigned)},D.mul=D.multiply,D.divide=function(v){if(l(v)||(v=m(v)),v.isZero())throw Error("division by zero");if(a){if(!this.unsigned&&this.high===-2147483648&&v.low===-1&&v.high===-1)return this;var N=(this.unsigned?a.div_u:a.div_s)(this.low,this.high,v.low,v.high);return s(N,a.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?P:E;var j,X,W;if(this.unsigned){if(v.unsigned||(v=v.toUnsigned()),v.gt(this))return P;if(v.gt(this.shru(1)))return I;W=P}else{if(this.eq(V)){if(v.eq(k)||v.eq(L))return V;if(v.eq(V))return k;var te=this.shr(1);return j=te.div(v).shl(1),j.eq(E)?v.isNegative()?k:L:(X=this.sub(v.mul(j)),W=j.add(X.div(v)),W)}else if(v.eq(V))return this.unsigned?P:E;if(this.isNegative())return v.isNegative()?this.neg().div(v.neg()):this.neg().div(v).neg();if(v.isNegative())return this.div(v.neg()).neg();W=E}for(X=this;X.gte(v);){j=Math.max(1,Math.floor(X.toNumber()/v.toNumber()));for(var F=Math.ceil(Math.log(j)/Math.LN2),J=F<=48?1:p(2,F-48),K=i(j),q=K.mul(v);q.isNegative()||q.gt(X);)j-=J,K=i(j,this.unsigned),q=K.mul(v);K.isZero()&&(K=k),W=W.add(K),X=X.sub(q)}return W},D.div=D.divide,D.modulo=function(v){if(l(v)||(v=m(v)),a){var N=(this.unsigned?a.rem_u:a.rem_s)(this.low,this.high,v.low,v.high);return s(N,a.get_high(),this.unsigned)}return this.sub(this.div(v).mul(v))},D.mod=D.modulo,D.rem=D.modulo,D.not=function(){return s(~this.low,~this.high,this.unsigned)},D.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},D.clz=D.countLeadingZeros,D.countTrailingZeros=function(){return this.low?d(this.low):d(this.high)+32},D.ctz=D.countTrailingZeros,D.and=function(v){return l(v)||(v=m(v)),s(this.low&v.low,this.high&v.high,this.unsigned)},D.or=function(v){return l(v)||(v=m(v)),s(this.low|v.low,this.high|v.high,this.unsigned)},D.xor=function(v){return l(v)||(v=m(v)),s(this.low^v.low,this.high^v.high,this.unsigned)},D.shiftLeft=function(v){return l(v)&&(v=v.toInt()),(v&=63)===0?this:v<32?s(this.low<<v,this.high<<v|this.low>>>32-v,this.unsigned):s(0,this.low<<v-32,this.unsigned)},D.shl=D.shiftLeft,D.shiftRight=function(v){return l(v)&&(v=v.toInt()),(v&=63)===0?this:v<32?s(this.low>>>v|this.high<<32-v,this.high>>v,this.unsigned):s(this.high>>v-32,this.high>=0?0:-1,this.unsigned)},D.shr=D.shiftRight,D.shiftRightUnsigned=function(v){return l(v)&&(v=v.toInt()),(v&=63)===0?this:v<32?s(this.low>>>v|this.high<<32-v,this.high>>>v,this.unsigned):v===32?s(this.high,0,this.unsigned):s(this.high>>>v-32,0,this.unsigned)},D.shru=D.shiftRightUnsigned,D.shr_u=D.shiftRightUnsigned,D.rotateLeft=function(v){var N;return l(v)&&(v=v.toInt()),(v&=63)===0?this:v===32?s(this.high,this.low,this.unsigned):v<32?(N=32-v,s(this.low<<v|this.high>>>N,this.high<<v|this.low>>>N,this.unsigned)):(v-=32,N=32-v,s(this.high<<v|this.low>>>N,this.low<<v|this.high>>>N,this.unsigned))},D.rotl=D.rotateLeft,D.rotateRight=function(v){var N;return l(v)&&(v=v.toInt()),(v&=63)===0?this:v===32?s(this.high,this.low,this.unsigned):v<32?(N=32-v,s(this.high<<N|this.low>>>v,this.low<<N|this.high>>>v,this.unsigned)):(v-=32,N=32-v,s(this.low<<N|this.high>>>v,this.high<<N|this.low>>>v,this.unsigned))},D.rotr=D.rotateRight,D.toSigned=function(){return this.unsigned?s(this.low,this.high,!1):this},D.toUnsigned=function(){return this.unsigned?this:s(this.low,this.high,!0)},D.toBytes=function(v){return v?this.toBytesLE():this.toBytesBE()},D.toBytesLE=function(){var v=this.high,N=this.low;return[N&255,N>>>8&255,N>>>16&255,N>>>24,v&255,v>>>8&255,v>>>16&255,v>>>24]},D.toBytesBE=function(){var v=this.high,N=this.low;return[v>>>24,v>>>16&255,v>>>8&255,v&255,N>>>24,N>>>16&255,N>>>8&255,N&255]},u.fromBytes=function(v,N,j){return j?u.fromBytesLE(v,N):u.fromBytesBE(v,N)},u.fromBytesLE=function(v,N){return new u(v[0]|v[1]<<8|v[2]<<16|v[3]<<24,v[4]|v[5]<<8|v[6]<<16|v[7]<<24,N)},u.fromBytesBE=function(v,N){return new u(v[4]<<24|v[5]<<16|v[6]<<8|v[7],v[0]<<24|v[1]<<16|v[2]<<8|v[3],N)},typeof BigInt=="function"&&(u.fromBigInt=function(v,N){var j=Number(BigInt.asIntN(32,v)),X=Number(BigInt.asIntN(32,v>>BigInt(32)));return s(j,X,N)},u.fromValue=function(v,N){return typeof v=="bigint"?u.fromBigInt(v,N):m(v,N)},D.toBigInt=function(){var v=BigInt(this.low>>>0),N=BigInt(this.unsigned?this.high>>>0:this.high);return N<<BigInt(32)|v});var se=n.default=u})}),on=ne(e=>{"use strict";var t=e;t.asPromise=FI(),t.base64=LI(),t.EventEmitter=jI(),t.float=UI(),t.inquire=VI(),t.utf8=qI(),t.pool=GI(),t.LongBits=WI();function n(l){return l==="__proto__"||l==="prototype"||l==="constructor"}t.isUnsafeProperty=n,t.isNode=!!(typeof global<"u"&&global&&global.process&&global.process.versions&&global.process.versions.node),t.global=t.isNode&&global||typeof window<"u"&&window||typeof self<"u"&&self||e,t.emptyArray=Object.freeze?Object.freeze([]):[],t.emptyObject=Object.freeze?Object.freeze({}):{},t.isInteger=Number.isInteger||function(l){return typeof l=="number"&&isFinite(l)&&Math.floor(l)===l},t.isString=function(l){return typeof l=="string"||l instanceof String},t.isObject=function(l){return l&&typeof l=="object"},t.isset=t.isSet=function(l,d){var c=l[d];return c!=null&&Object.hasOwnProperty.call(l,d)?typeof c!="object"||(Array.isArray(c)?c.length:Object.keys(c).length)>0:!1},t.Buffer=(function(){try{var l=t.global.Buffer;return l.prototype.utf8Write?l:null}catch{return null}})(),t._Buffer_from=null,t._Buffer_allocUnsafe=null,t.newBuffer=function(l){return typeof l=="number"?t.Buffer?t._Buffer_allocUnsafe(l):new t.Array(l):t.Buffer?t._Buffer_from(l):typeof Uint8Array>"u"?l:new Uint8Array(l)},t.Array=typeof Uint8Array<"u"?Uint8Array:Array,t.Long=t.global.dcodeIO&&t.global.dcodeIO.Long||t.global.Long||(function(){try{var l=HI();return l&&l.isLong?l:null}catch{return null}})(),t.key2Re=/^true|false|0|1$/,t.key32Re=/^-?(?:0|[1-9][0-9]*)$/,t.key64Re=/^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/,t.longToHash=function(l){return l?t.LongBits.from(l).toHash():t.LongBits.zeroHash},t.longFromHash=function(l,d){var c=t.LongBits.fromHash(l);return t.Long?t.Long.fromBits(c.lo,c.hi,d):c.toNumber(!!d)};function a(l){var d=typeof arguments[arguments.length-1]=="boolean",c=d?arguments.length-1:arguments.length;d=d&&arguments[arguments.length-1];for(var o=1;o<c;++o){var r=arguments[o];if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)!n(i[s])&&(l[i[s]]===void 0||!d)&&(l[i[s]]=r[i[s]])}return l}t.merge=a,t.nestingLimit=32,t.recursionLimit=100,t.makeProp=function(l,d){Object.defineProperty(l,d,{enumerable:!0,configurable:!0,writable:!0})},t.lcFirst=function(l){return l.charAt(0).toLowerCase()+l.substring(1)};function u(l){function d(c,o){if(!(this instanceof d))return new d(c,o);Object.defineProperty(this,"message",{get:function(){return c}}),Error.captureStackTrace?Error.captureStackTrace(this,d):Object.defineProperty(this,"stack",{value:new Error().stack||""}),o&&a(this,o)}return d.prototype=Object.create(Error.prototype,{constructor:{value:d,writable:!0,enumerable:!1,configurable:!0},name:{get:function(){return l},set:void 0,enumerable:!1,configurable:!0},toString:{value:function(){return this.name+": "+this.message},writable:!0,enumerable:!1,configurable:!0}}),d}t.newError=u,t.ProtocolError=u("ProtocolError"),t.oneOfGetter=function(l){for(var d={},c=0;c<l.length;++c)d[l[c]]=1;return function(){for(var o=Object.keys(this),r=o.length-1;r>-1;--r)if(d[o[r]]===1&&this[o[r]]!==void 0&&this[o[r]]!==null)return o[r]}},t.oneOfSetter=function(l){return function(d){for(var c=0;c<l.length;++c)l[c]!==d&&delete this[l[c]]}},t.toJSONOptions={longs:String,enums:String,bytes:String,json:!0},t._configure=function(){var l=t.Buffer;if(!l){t._Buffer_from=t._Buffer_allocUnsafe=null;return}t._Buffer_from=l.from!==Uint8Array.from&&l.from||function(d,c){return new l(d,c)},t._Buffer_allocUnsafe=l.allocUnsafe||function(d){return new l(d)}}}),S0=ne((e,t)=>{"use strict";t.exports=i;var n=on(),a,u=n.LongBits,l=n.base64,d=n.utf8;function c(_,S,O){this.fn=_,this.len=S,this.next=void 0,this.val=O}function o(){}function r(_){this.head=_.head,this.tail=_.tail,this.len=_.len,this.next=_.states}function i(){this.len=0,this.head=new c(o,0,0),this.tail=this.head,this.states=null}var s=function(){return n.Buffer?function(){return(i.create=function(){return new a})()}:function(){return new i}};i.create=s(),i.alloc=function(_){return new n.Array(_)},n.Array!==Array&&(i.alloc=n.pool(i.alloc,n.Array.prototype.subarray)),i.prototype._push=function(_,S,O){return this.tail=this.tail.next=new c(_,S,O),this.len+=S,this};function p(_,S,O){S[O]=_&255}function h(_,S,O){for(;_>127;)S[O++]=_&127|128,_>>>=7;S[O]=_}function m(_,S){this.len=_,this.next=void 0,this.val=S}m.prototype=Object.create(c.prototype),m.prototype.fn=h,i.prototype.uint32=function(_){return this.len+=(this.tail=this.tail.next=new m((_=_>>>0)<128?1:_<16384?2:_<2097152?3:_<268435456?4:5,_)).len,this},i.prototype.int32=function(_){return(_|=0)<0?this._push(b,10,u.fromNumber(_)):this.uint32(_)},i.prototype.sint32=function(_){return this.uint32((_<<1^_>>31)>>>0)};function b(_,S,O){for(var E=_.lo,P=_.hi;P;)S[O++]=E&127|128,E=(E>>>7|P<<25)>>>0,P>>>=7;for(;E>127;)S[O++]=E&127|128,E=E>>>7;S[O++]=E}i.prototype.uint64=function(_){var S=u.from(_);return this._push(b,S.length(),S)},i.prototype.int64=i.prototype.uint64,i.prototype.sint64=function(_){var S=u.from(_).zzEncode();return this._push(b,S.length(),S)},i.prototype.bool=function(_){return this._push(p,1,_?1:0)};function x(_,S,O){S[O]=_&255,S[O+1]=_>>>8&255,S[O+2]=_>>>16&255,S[O+3]=_>>>24}i.prototype.fixed32=function(_){return this._push(x,4,_>>>0)},i.prototype.sfixed32=i.prototype.fixed32,i.prototype.fixed64=function(_){var S=u.from(_);return this._push(x,4,S.lo)._push(x,4,S.hi)},i.prototype.sfixed64=i.prototype.fixed64,i.prototype.float=function(_){return this._push(n.float.writeFloatLE,4,_)},i.prototype.double=function(_){return this._push(n.float.writeDoubleLE,8,_)};var $=n.Array.prototype.set?function(_,S,O){S.set(_,O)}:function(_,S,O){for(var E=0;E<_.length;++E)S[O+E]=_[E]};i.prototype.bytes=function(_){var S=_.length>>>0;if(!S)return this._push(p,1,0);if(n.isString(_)){var O=i.alloc(S=l.length(_));l.decode(_,O,0),_=O}return this.uint32(S)._push($,S,_)},i.prototype.string=function(_){var S=d.length(_);return S?this.uint32(S)._push(d.write,S,_):this._push(p,1,0)},i.prototype.fork=function(){return this.states=new r(this),this.head=this.tail=new c(o,0,0),this.len=0,this},i.prototype.reset=function(){return this.states?(this.head=this.states.head,this.tail=this.states.tail,this.len=this.states.len,this.states=this.states.next):(this.head=this.tail=new c(o,0,0),this.len=0),this},i.prototype.ldelim=function(){var _=this.head,S=this.tail,O=this.len;return this.reset().uint32(O),O&&(this.tail.next=_.next,this.tail=S,this.len+=O),this},i.prototype.finish=function(){for(var _=this.head.next,S=this.constructor.alloc(this.len),O=0;_;)_.fn(_.val,S,O),O+=_.len,_=_.next;return S},i._configure=function(_){a=_,i.create=s(),a._configure()}}),KI=ne((e,t)=>{"use strict";t.exports=u;var n=S0();(u.prototype=Object.create(n.prototype)).constructor=u;var a=on();function u(){n.call(this)}u._configure=function(){u.alloc=a._Buffer_allocUnsafe,u.writeBytesBuffer=a.Buffer&&a.Buffer.prototype instanceof Uint8Array&&a.Buffer.prototype.set.name==="set"?function(d,c,o){c.set(d,o)}:function(d,c,o){if(d.copy)d.copy(c,o,0,d.length);else for(var r=0;r<d.length;)c[o++]=d[r++]}},u.prototype.bytes=function(d){a.isString(d)&&(d=a._Buffer_from(d,"base64"));var c=d.length>>>0;return this.uint32(c),c&&this._push(u.writeBytesBuffer,c,d),this};function l(d,c,o){d.length<40?a.utf8.write(d,c,o):c.utf8Write?c.utf8Write(d,o):c.write(d,o)}u.prototype.string=function(d){var c=a.Buffer.byteLength(d);return this.uint32(c),c&&this._push(l,c,d),this},u._configure()}),O0=ne((e,t)=>{"use strict";t.exports=c;var n=on(),a,u=n.LongBits,l=n.utf8;function d(h,m){return RangeError("index out of range: "+h.pos+" + "+(m||1)+" > "+h.len)}function c(h){this.buf=h,this.pos=0,this.len=h.length}var o=typeof Uint8Array<"u"?function(h){if(h instanceof Uint8Array||Array.isArray(h))return new c(h);throw Error("illegal buffer")}:function(h){if(Array.isArray(h))return new c(h);throw Error("illegal buffer")},r=function(){return n.Buffer?function(h){return(c.create=function(m){return n.Buffer.isBuffer(m)?new a(m):o(m)})(h)}:o};c.create=r(),c.prototype._slice=n.Array.prototype.subarray||n.Array.prototype.slice,c.prototype.uint32=(function(){var h=4294967295;return function(){if(h=(this.buf[this.pos]&127)>>>0,this.buf[this.pos++]<128||(h=(h|(this.buf[this.pos]&127)<<7)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<14)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<21)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&15)<<28)>>>0,this.buf[this.pos++]<128))return h;if((this.pos+=5)>this.len)throw this.pos=this.len,d(this,10);return h}})(),c.prototype.int32=function(){return this.uint32()|0},c.prototype.sint32=function(){var h=this.uint32();return h>>>1^-(h&1)|0};function i(){var h=new u(0,0),m=0;if(this.len-this.pos>4){for(;m<4;++m)if(h.lo=(h.lo|(this.buf[this.pos]&127)<<m*7)>>>0,this.buf[this.pos++]<128)return h;if(h.lo=(h.lo|(this.buf[this.pos]&127)<<28)>>>0,h.hi=(h.hi|(this.buf[this.pos]&127)>>4)>>>0,this.buf[this.pos++]<128)return h;m=0}else{for(;m<3;++m){if(this.pos>=this.len)throw d(this);if(h.lo=(h.lo|(this.buf[this.pos]&127)<<m*7)>>>0,this.buf[this.pos++]<128)return h}return h.lo=(h.lo|(this.buf[this.pos++]&127)<<m*7)>>>0,h}if(this.len-this.pos>4){for(;m<5;++m)if(h.hi=(h.hi|(this.buf[this.pos]&127)<<m*7+3)>>>0,this.buf[this.pos++]<128)return h}else for(;m<5;++m){if(this.pos>=this.len)throw d(this);if(h.hi=(h.hi|(this.buf[this.pos]&127)<<m*7+3)>>>0,this.buf[this.pos++]<128)return h}throw Error("invalid varint encoding")}c.prototype.bool=function(){return this.uint32()!==0};function s(h,m){return(h[m-4]|h[m-3]<<8|h[m-2]<<16|h[m-1]<<24)>>>0}c.prototype.fixed32=function(){if(this.pos+4>this.len)throw d(this,4);return s(this.buf,this.pos+=4)},c.prototype.sfixed32=function(){if(this.pos+4>this.len)throw d(this,4);return s(this.buf,this.pos+=4)|0};function p(){if(this.pos+8>this.len)throw d(this,8);return new u(s(this.buf,this.pos+=4),s(this.buf,this.pos+=4))}c.prototype.float=function(){if(this.pos+4>this.len)throw d(this,4);var h=n.float.readFloatLE(this.buf,this.pos);return this.pos+=4,h},c.prototype.double=function(){if(this.pos+8>this.len)throw d(this,4);var h=n.float.readDoubleLE(this.buf,this.pos);return this.pos+=8,h},c.prototype.bytes=function(){var h=this.uint32(),m=this.pos,b=this.pos+h;if(b>this.len)throw d(this,h);if(this.pos+=h,Array.isArray(this.buf))return this.buf.slice(m,b);if(m===b){var x=n.Buffer;return x?x.alloc(0):new this.buf.constructor(0)}return this._slice.call(this.buf,m,b)},c.prototype.string=function(){var h=this.bytes();return l.read(h,0,h.length)},c.prototype.skip=function(h){if(typeof h=="number"){if(this.pos+h>this.len)throw d(this,h);this.pos+=h}else do if(this.pos>=this.len)throw d(this);while(this.buf[this.pos++]&128);return this},c.recursionLimit=n.recursionLimit,c.prototype.skipType=function(h,m){if(m===void 0&&(m=0),m>c.recursionLimit)throw Error("maximum nesting depth exceeded");switch(h){case 0:this.skip();break;case 1:this.skip(8);break;case 2:this.skip(this.uint32());break;case 3:for(;(h=this.uint32()&7)!==4;)this.skipType(h,m+1);break;case 5:this.skip(4);break;default:throw Error("invalid wire type "+h+" at offset "+this.pos)}return this},c._configure=function(h){a=h,c.create=r(),a._configure();var m=n.Long?"toLong":"toNumber";n.merge(c.prototype,{int64:function(){return i.call(this)[m](!1)},uint64:function(){return i.call(this)[m](!0)},sint64:function(){return i.call(this).zzDecode()[m](!1)},fixed64:function(){return p.call(this)[m](!0)},sfixed64:function(){return p.call(this)[m](!1)}})}}),XI=ne((e,t)=>{"use strict";t.exports=u;var n=O0();(u.prototype=Object.create(n.prototype)).constructor=u;var a=on();function u(l){n.call(this,l)}u._configure=function(){a.Buffer&&(u.prototype._slice=a.Buffer.prototype.slice)},u.prototype.string=function(){var l=this.uint32();return this.buf.utf8Slice?this.buf.utf8Slice(this.pos,this.pos=Math.min(this.pos+l,this.len)):this.buf.toString("utf-8",this.pos,this.pos=Math.min(this.pos+l,this.len))},u._configure()}),ZI=ne((e,t)=>{"use strict";t.exports=a;var n=on();(a.prototype=Object.create(n.EventEmitter.prototype)).constructor=a;function a(u,l,d){if(typeof u!="function")throw TypeError("rpcImpl must be a function");n.EventEmitter.call(this),this.rpcImpl=u,this.requestDelimited=!!l,this.responseDelimited=!!d}a.prototype.rpcCall=function u(l,d,c,o,r){if(!o)throw TypeError("request must be specified");var i=this;if(!r)return n.asPromise(u,i,l,d,c,o);if(!i.rpcImpl){setTimeout(function(){r(Error("already ended"))},0);return}try{return i.rpcImpl(l,d[i.requestDelimited?"encodeDelimited":"encode"](o).finish(),function(s,p){if(s)return i.emit("error",s,l),r(s);if(p===null){i.end(!0);return}if(!(p instanceof c))try{p=c[i.responseDelimited?"decodeDelimited":"decode"](p)}catch(h){return i.emit("error",h,l),r(h)}return i.emit("data",p,l),r(null,p)})}catch(s){i.emit("error",s,l),setTimeout(function(){r(s)},0);return}},a.prototype.end=function(u){return this.rpcImpl&&(u||this.rpcImpl(null,null,null),this.rpcImpl=null,this.emit("end").off()),this}}),YI=ne(e=>{"use strict";var t=e;t.Service=ZI()}),JI=ne((e,t)=>{"use strict";t.exports=Object.create(null)}),QI=ne(e=>{"use strict";var t=e;t.build="minimal",t.Writer=S0(),t.BufferWriter=KI(),t.Reader=O0(),t.BufferReader=XI(),t.util=on(),t.rpc=YI(),t.roots=JI(),t.configure=n;function n(){t.util._configure(),t.Writer._configure(t.BufferWriter),t.Reader._configure(t.BufferReader)}n()}),eS=ne((e,t)=>{"use strict";t.exports=QI()}),wi=ne((e,t)=>{"use strict";var n=eS(),a=n.Reader,u=n.Writer,l=n.util,d=n.roots.default||(n.roots.default={});d.onnx=(function(){var c={};return c.Version=(function(){var o={},r=Object.create(o);return r[o[0]="_START_VERSION"]=0,r[o[1]="IR_VERSION_2017_10_10"]=1,r[o[2]="IR_VERSION_2017_10_30"]=2,r[o[3]="IR_VERSION_2017_11_3"]=3,r[o[4]="IR_VERSION_2019_1_22"]=4,r[o[5]="IR_VERSION_2019_3_18"]=5,r[o[6]="IR_VERSION_2019_9_19"]=6,r[o[7]="IR_VERSION_2020_5_8"]=7,r[o[8]="IR_VERSION_2021_7_30"]=8,r[o[9]="IR_VERSION"]=9,r})(),c.AttributeProto=(function(){function o(r){if(this.floats=[],this.ints=[],this.strings=[],this.tensors=[],this.graphs=[],this.sparseTensors=[],this.typeProtos=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.name="",o.prototype.refAttrName="",o.prototype.docString="",o.prototype.type=0,o.prototype.f=0,o.prototype.i=l.Long?l.Long.fromBits(0,0,!1):0,o.prototype.s=l.newBuffer([]),o.prototype.t=null,o.prototype.g=null,o.prototype.sparseTensor=null,o.prototype.tp=null,o.prototype.floats=l.emptyArray,o.prototype.ints=l.emptyArray,o.prototype.strings=l.emptyArray,o.prototype.tensors=l.emptyArray,o.prototype.graphs=l.emptyArray,o.prototype.sparseTensors=l.emptyArray,o.prototype.typeProtos=l.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.f!=null&&Object.hasOwnProperty.call(r,"f")&&i.uint32(21).float(r.f),r.i!=null&&Object.hasOwnProperty.call(r,"i")&&i.uint32(24).int64(r.i),r.s!=null&&Object.hasOwnProperty.call(r,"s")&&i.uint32(34).bytes(r.s),r.t!=null&&Object.hasOwnProperty.call(r,"t")&&d.onnx.TensorProto.encode(r.t,i.uint32(42).fork()).ldelim(),r.g!=null&&Object.hasOwnProperty.call(r,"g")&&d.onnx.GraphProto.encode(r.g,i.uint32(50).fork()).ldelim(),r.floats!=null&&r.floats.length){i.uint32(58).fork();for(var s=0;s<r.floats.length;++s)i.float(r.floats[s]);i.ldelim()}if(r.ints!=null&&r.ints.length){i.uint32(66).fork();for(var s=0;s<r.ints.length;++s)i.int64(r.ints[s]);i.ldelim()}if(r.strings!=null&&r.strings.length)for(var s=0;s<r.strings.length;++s)i.uint32(74).bytes(r.strings[s]);if(r.tensors!=null&&r.tensors.length)for(var s=0;s<r.tensors.length;++s)d.onnx.TensorProto.encode(r.tensors[s],i.uint32(82).fork()).ldelim();if(r.graphs!=null&&r.graphs.length)for(var s=0;s<r.graphs.length;++s)d.onnx.GraphProto.encode(r.graphs[s],i.uint32(90).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(106).string(r.docString),r.tp!=null&&Object.hasOwnProperty.call(r,"tp")&&d.onnx.TypeProto.encode(r.tp,i.uint32(114).fork()).ldelim(),r.typeProtos!=null&&r.typeProtos.length)for(var s=0;s<r.typeProtos.length;++s)d.onnx.TypeProto.encode(r.typeProtos[s],i.uint32(122).fork()).ldelim();if(r.type!=null&&Object.hasOwnProperty.call(r,"type")&&i.uint32(160).int32(r.type),r.refAttrName!=null&&Object.hasOwnProperty.call(r,"refAttrName")&&i.uint32(170).string(r.refAttrName),r.sparseTensor!=null&&Object.hasOwnProperty.call(r,"sparseTensor")&&d.onnx.SparseTensorProto.encode(r.sparseTensor,i.uint32(178).fork()).ldelim(),r.sparseTensors!=null&&r.sparseTensors.length)for(var s=0;s<r.sparseTensors.length;++s)d.onnx.SparseTensorProto.encode(r.sparseTensors[s],i.uint32(186).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.AttributeProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.name=r.string();break}case 21:{p.refAttrName=r.string();break}case 13:{p.docString=r.string();break}case 20:{p.type=r.int32();break}case 2:{p.f=r.float();break}case 3:{p.i=r.int64();break}case 4:{p.s=r.bytes();break}case 5:{p.t=d.onnx.TensorProto.decode(r,r.uint32());break}case 6:{p.g=d.onnx.GraphProto.decode(r,r.uint32());break}case 22:{p.sparseTensor=d.onnx.SparseTensorProto.decode(r,r.uint32());break}case 14:{p.tp=d.onnx.TypeProto.decode(r,r.uint32());break}case 7:{if(p.floats&&p.floats.length||(p.floats=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.floats.push(r.float());else p.floats.push(r.float());break}case 8:{if(p.ints&&p.ints.length||(p.ints=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.ints.push(r.int64());else p.ints.push(r.int64());break}case 9:{p.strings&&p.strings.length||(p.strings=[]),p.strings.push(r.bytes());break}case 10:{p.tensors&&p.tensors.length||(p.tensors=[]),p.tensors.push(d.onnx.TensorProto.decode(r,r.uint32()));break}case 11:{p.graphs&&p.graphs.length||(p.graphs=[]),p.graphs.push(d.onnx.GraphProto.decode(r,r.uint32()));break}case 23:{p.sparseTensors&&p.sparseTensors.length||(p.sparseTensors=[]),p.sparseTensors.push(d.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 15:{p.typeProtos&&p.typeProtos.length||(p.typeProtos=[]),p.typeProtos.push(d.onnx.TypeProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&!l.isString(r.refAttrName))return"refAttrName: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.type!=null&&r.hasOwnProperty("type"))switch(r.type){default:return"type: enum value expected";case 0:case 1:case 2:case 3:case 4:case 5:case 11:case 13:case 6:case 7:case 8:case 9:case 10:case 12:case 14:break}if(r.f!=null&&r.hasOwnProperty("f")&&typeof r.f!="number")return"f: number expected";if(r.i!=null&&r.hasOwnProperty("i")&&!l.isInteger(r.i)&&!(r.i&&l.isInteger(r.i.low)&&l.isInteger(r.i.high)))return"i: integer|Long expected";if(r.s!=null&&r.hasOwnProperty("s")&&!(r.s&&typeof r.s.length=="number"||l.isString(r.s)))return"s: buffer expected";if(r.t!=null&&r.hasOwnProperty("t")){var i=d.onnx.TensorProto.verify(r.t);if(i)return"t."+i}if(r.g!=null&&r.hasOwnProperty("g")){var i=d.onnx.GraphProto.verify(r.g);if(i)return"g."+i}if(r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")){var i=d.onnx.SparseTensorProto.verify(r.sparseTensor);if(i)return"sparseTensor."+i}if(r.tp!=null&&r.hasOwnProperty("tp")){var i=d.onnx.TypeProto.verify(r.tp);if(i)return"tp."+i}if(r.floats!=null&&r.hasOwnProperty("floats")){if(!Array.isArray(r.floats))return"floats: array expected";for(var s=0;s<r.floats.length;++s)if(typeof r.floats[s]!="number")return"floats: number[] expected"}if(r.ints!=null&&r.hasOwnProperty("ints")){if(!Array.isArray(r.ints))return"ints: array expected";for(var s=0;s<r.ints.length;++s)if(!l.isInteger(r.ints[s])&&!(r.ints[s]&&l.isInteger(r.ints[s].low)&&l.isInteger(r.ints[s].high)))return"ints: integer|Long[] expected"}if(r.strings!=null&&r.hasOwnProperty("strings")){if(!Array.isArray(r.strings))return"strings: array expected";for(var s=0;s<r.strings.length;++s)if(!(r.strings[s]&&typeof r.strings[s].length=="number"||l.isString(r.strings[s])))return"strings: buffer[] expected"}if(r.tensors!=null&&r.hasOwnProperty("tensors")){if(!Array.isArray(r.tensors))return"tensors: array expected";for(var s=0;s<r.tensors.length;++s){var i=d.onnx.TensorProto.verify(r.tensors[s]);if(i)return"tensors."+i}}if(r.graphs!=null&&r.hasOwnProperty("graphs")){if(!Array.isArray(r.graphs))return"graphs: array expected";for(var s=0;s<r.graphs.length;++s){var i=d.onnx.GraphProto.verify(r.graphs[s]);if(i)return"graphs."+i}}if(r.sparseTensors!=null&&r.hasOwnProperty("sparseTensors")){if(!Array.isArray(r.sparseTensors))return"sparseTensors: array expected";for(var s=0;s<r.sparseTensors.length;++s){var i=d.onnx.SparseTensorProto.verify(r.sparseTensors[s]);if(i)return"sparseTensors."+i}}if(r.typeProtos!=null&&r.hasOwnProperty("typeProtos")){if(!Array.isArray(r.typeProtos))return"typeProtos: array expected";for(var s=0;s<r.typeProtos.length;++s){var i=d.onnx.TypeProto.verify(r.typeProtos[s]);if(i)return"typeProtos."+i}}return null},o.fromObject=function(r){if(r instanceof d.onnx.AttributeProto)return r;var i=new d.onnx.AttributeProto;switch(r.name!=null&&(i.name=String(r.name)),r.refAttrName!=null&&(i.refAttrName=String(r.refAttrName)),r.docString!=null&&(i.docString=String(r.docString)),r.type){default:if(typeof r.type=="number"){i.type=r.type;break}break;case"UNDEFINED":case 0:i.type=0;break;case"FLOAT":case 1:i.type=1;break;case"INT":case 2:i.type=2;break;case"STRING":case 3:i.type=3;break;case"TENSOR":case 4:i.type=4;break;case"GRAPH":case 5:i.type=5;break;case"SPARSE_TENSOR":case 11:i.type=11;break;case"TYPE_PROTO":case 13:i.type=13;break;case"FLOATS":case 6:i.type=6;break;case"INTS":case 7:i.type=7;break;case"STRINGS":case 8:i.type=8;break;case"TENSORS":case 9:i.type=9;break;case"GRAPHS":case 10:i.type=10;break;case"SPARSE_TENSORS":case 12:i.type=12;break;case"TYPE_PROTOS":case 14:i.type=14;break}if(r.f!=null&&(i.f=Number(r.f)),r.i!=null&&(l.Long?(i.i=l.Long.fromValue(r.i)).unsigned=!1:typeof r.i=="string"?i.i=parseInt(r.i,10):typeof r.i=="number"?i.i=r.i:typeof r.i=="object"&&(i.i=new l.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber())),r.s!=null&&(typeof r.s=="string"?l.base64.decode(r.s,i.s=l.newBuffer(l.base64.length(r.s)),0):r.s.length>=0&&(i.s=r.s)),r.t!=null){if(typeof r.t!="object")throw TypeError(".onnx.AttributeProto.t: object expected");i.t=d.onnx.TensorProto.fromObject(r.t)}if(r.g!=null){if(typeof r.g!="object")throw TypeError(".onnx.AttributeProto.g: object expected");i.g=d.onnx.GraphProto.fromObject(r.g)}if(r.sparseTensor!=null){if(typeof r.sparseTensor!="object")throw TypeError(".onnx.AttributeProto.sparseTensor: object expected");i.sparseTensor=d.onnx.SparseTensorProto.fromObject(r.sparseTensor)}if(r.tp!=null){if(typeof r.tp!="object")throw TypeError(".onnx.AttributeProto.tp: object expected");i.tp=d.onnx.TypeProto.fromObject(r.tp)}if(r.floats){if(!Array.isArray(r.floats))throw TypeError(".onnx.AttributeProto.floats: array expected");i.floats=[];for(var s=0;s<r.floats.length;++s)i.floats[s]=Number(r.floats[s])}if(r.ints){if(!Array.isArray(r.ints))throw TypeError(".onnx.AttributeProto.ints: array expected");i.ints=[];for(var s=0;s<r.ints.length;++s)l.Long?(i.ints[s]=l.Long.fromValue(r.ints[s])).unsigned=!1:typeof r.ints[s]=="string"?i.ints[s]=parseInt(r.ints[s],10):typeof r.ints[s]=="number"?i.ints[s]=r.ints[s]:typeof r.ints[s]=="object"&&(i.ints[s]=new l.LongBits(r.ints[s].low>>>0,r.ints[s].high>>>0).toNumber())}if(r.strings){if(!Array.isArray(r.strings))throw TypeError(".onnx.AttributeProto.strings: array expected");i.strings=[];for(var s=0;s<r.strings.length;++s)typeof r.strings[s]=="string"?l.base64.decode(r.strings[s],i.strings[s]=l.newBuffer(l.base64.length(r.strings[s])),0):r.strings[s].length>=0&&(i.strings[s]=r.strings[s])}if(r.tensors){if(!Array.isArray(r.tensors))throw TypeError(".onnx.AttributeProto.tensors: array expected");i.tensors=[];for(var s=0;s<r.tensors.length;++s){if(typeof r.tensors[s]!="object")throw TypeError(".onnx.AttributeProto.tensors: object expected");i.tensors[s]=d.onnx.TensorProto.fromObject(r.tensors[s])}}if(r.graphs){if(!Array.isArray(r.graphs))throw TypeError(".onnx.AttributeProto.graphs: array expected");i.graphs=[];for(var s=0;s<r.graphs.length;++s){if(typeof r.graphs[s]!="object")throw TypeError(".onnx.AttributeProto.graphs: object expected");i.graphs[s]=d.onnx.GraphProto.fromObject(r.graphs[s])}}if(r.sparseTensors){if(!Array.isArray(r.sparseTensors))throw TypeError(".onnx.AttributeProto.sparseTensors: array expected");i.sparseTensors=[];for(var s=0;s<r.sparseTensors.length;++s){if(typeof r.sparseTensors[s]!="object")throw TypeError(".onnx.AttributeProto.sparseTensors: object expected");i.sparseTensors[s]=d.onnx.SparseTensorProto.fromObject(r.sparseTensors[s])}}if(r.typeProtos){if(!Array.isArray(r.typeProtos))throw TypeError(".onnx.AttributeProto.typeProtos: array expected");i.typeProtos=[];for(var s=0;s<r.typeProtos.length;++s){if(typeof r.typeProtos[s]!="object")throw TypeError(".onnx.AttributeProto.typeProtos: object expected");i.typeProtos[s]=d.onnx.TypeProto.fromObject(r.typeProtos[s])}}return i},o.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.floats=[],s.ints=[],s.strings=[],s.tensors=[],s.graphs=[],s.typeProtos=[],s.sparseTensors=[]),i.defaults){if(s.name="",s.f=0,l.Long){var p=new l.Long(0,0,!1);s.i=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.i=i.longs===String?"0":0;i.bytes===String?s.s="":(s.s=[],i.bytes!==Array&&(s.s=l.newBuffer(s.s))),s.t=null,s.g=null,s.docString="",s.tp=null,s.type=i.enums===String?"UNDEFINED":0,s.refAttrName="",s.sparseTensor=null}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.f!=null&&r.hasOwnProperty("f")&&(s.f=i.json&&!isFinite(r.f)?String(r.f):r.f),r.i!=null&&r.hasOwnProperty("i")&&(typeof r.i=="number"?s.i=i.longs===String?String(r.i):r.i:s.i=i.longs===String?l.Long.prototype.toString.call(r.i):i.longs===Number?new l.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber():r.i),r.s!=null&&r.hasOwnProperty("s")&&(s.s=i.bytes===String?l.base64.encode(r.s,0,r.s.length):i.bytes===Array?Array.prototype.slice.call(r.s):r.s),r.t!=null&&r.hasOwnProperty("t")&&(s.t=d.onnx.TensorProto.toObject(r.t,i)),r.g!=null&&r.hasOwnProperty("g")&&(s.g=d.onnx.GraphProto.toObject(r.g,i)),r.floats&&r.floats.length){s.floats=[];for(var h=0;h<r.floats.length;++h)s.floats[h]=i.json&&!isFinite(r.floats[h])?String(r.floats[h]):r.floats[h]}if(r.ints&&r.ints.length){s.ints=[];for(var h=0;h<r.ints.length;++h)typeof r.ints[h]=="number"?s.ints[h]=i.longs===String?String(r.ints[h]):r.ints[h]:s.ints[h]=i.longs===String?l.Long.prototype.toString.call(r.ints[h]):i.longs===Number?new l.LongBits(r.ints[h].low>>>0,r.ints[h].high>>>0).toNumber():r.ints[h]}if(r.strings&&r.strings.length){s.strings=[];for(var h=0;h<r.strings.length;++h)s.strings[h]=i.bytes===String?l.base64.encode(r.strings[h],0,r.strings[h].length):i.bytes===Array?Array.prototype.slice.call(r.strings[h]):r.strings[h]}if(r.tensors&&r.tensors.length){s.tensors=[];for(var h=0;h<r.tensors.length;++h)s.tensors[h]=d.onnx.TensorProto.toObject(r.tensors[h],i)}if(r.graphs&&r.graphs.length){s.graphs=[];for(var h=0;h<r.graphs.length;++h)s.graphs[h]=d.onnx.GraphProto.toObject(r.graphs[h],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.tp!=null&&r.hasOwnProperty("tp")&&(s.tp=d.onnx.TypeProto.toObject(r.tp,i)),r.typeProtos&&r.typeProtos.length){s.typeProtos=[];for(var h=0;h<r.typeProtos.length;++h)s.typeProtos[h]=d.onnx.TypeProto.toObject(r.typeProtos[h],i)}if(r.type!=null&&r.hasOwnProperty("type")&&(s.type=i.enums===String?d.onnx.AttributeProto.AttributeType[r.type]===void 0?r.type:d.onnx.AttributeProto.AttributeType[r.type]:r.type),r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&(s.refAttrName=r.refAttrName),r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")&&(s.sparseTensor=d.onnx.SparseTensorProto.toObject(r.sparseTensor,i)),r.sparseTensors&&r.sparseTensors.length){s.sparseTensors=[];for(var h=0;h<r.sparseTensors.length;++h)s.sparseTensors[h]=d.onnx.SparseTensorProto.toObject(r.sparseTensors[h],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.AttributeProto"},o.AttributeType=(function(){var r={},i=Object.create(r);return i[r[0]="UNDEFINED"]=0,i[r[1]="FLOAT"]=1,i[r[2]="INT"]=2,i[r[3]="STRING"]=3,i[r[4]="TENSOR"]=4,i[r[5]="GRAPH"]=5,i[r[11]="SPARSE_TENSOR"]=11,i[r[13]="TYPE_PROTO"]=13,i[r[6]="FLOATS"]=6,i[r[7]="INTS"]=7,i[r[8]="STRINGS"]=8,i[r[9]="TENSORS"]=9,i[r[10]="GRAPHS"]=10,i[r[12]="SPARSE_TENSORS"]=12,i[r[14]="TYPE_PROTOS"]=14,i})(),o})(),c.ValueInfoProto=(function(){function o(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.name="",o.prototype.type=null,o.prototype.docString="",o.create=function(r){return new o(r)},o.encode=function(r,i){return i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.type!=null&&Object.hasOwnProperty.call(r,"type")&&d.onnx.TypeProto.encode(r.type,i.uint32(18).fork()).ldelim(),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(26).string(r.docString),i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.ValueInfoProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.name=r.string();break}case 2:{p.type=d.onnx.TypeProto.decode(r,r.uint32());break}case 3:{p.docString=r.string();break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.type!=null&&r.hasOwnProperty("type")){var i=d.onnx.TypeProto.verify(r.type);if(i)return"type."+i}return r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString)?"docString: string expected":null},o.fromObject=function(r){if(r instanceof d.onnx.ValueInfoProto)return r;var i=new d.onnx.ValueInfoProto;if(r.name!=null&&(i.name=String(r.name)),r.type!=null){if(typeof r.type!="object")throw TypeError(".onnx.ValueInfoProto.type: object expected");i.type=d.onnx.TypeProto.fromObject(r.type)}return r.docString!=null&&(i.docString=String(r.docString)),i},o.toObject=function(r,i){i||(i={});var s={};return i.defaults&&(s.name="",s.type=null,s.docString=""),r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.type!=null&&r.hasOwnProperty("type")&&(s.type=d.onnx.TypeProto.toObject(r.type,i)),r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ValueInfoProto"},o})(),c.NodeProto=(function(){function o(r){if(this.input=[],this.output=[],this.attribute=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.input=l.emptyArray,o.prototype.output=l.emptyArray,o.prototype.name="",o.prototype.opType="",o.prototype.domain="",o.prototype.attribute=l.emptyArray,o.prototype.docString="",o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=u.create()),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)i.uint32(10).string(r.input[s]);if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)i.uint32(18).string(r.output[s]);if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(26).string(r.name),r.opType!=null&&Object.hasOwnProperty.call(r,"opType")&&i.uint32(34).string(r.opType),r.attribute!=null&&r.attribute.length)for(var s=0;s<r.attribute.length;++s)d.onnx.AttributeProto.encode(r.attribute[s],i.uint32(42).fork()).ldelim();return r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(50).string(r.docString),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(58).string(r.domain),i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.NodeProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.input&&p.input.length||(p.input=[]),p.input.push(r.string());break}case 2:{p.output&&p.output.length||(p.output=[]),p.output.push(r.string());break}case 3:{p.name=r.string();break}case 4:{p.opType=r.string();break}case 7:{p.domain=r.string();break}case 5:{p.attribute&&p.attribute.length||(p.attribute=[]),p.attribute.push(d.onnx.AttributeProto.decode(r,r.uint32()));break}case 6:{p.docString=r.string();break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i)if(!l.isString(r.input[i]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i)if(!l.isString(r.output[i]))return"output: string[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.opType!=null&&r.hasOwnProperty("opType")&&!l.isString(r.opType))return"opType: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain))return"domain: string expected";if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var i=0;i<r.attribute.length;++i){var s=d.onnx.AttributeProto.verify(r.attribute[i]);if(s)return"attribute."+s}}return r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString)?"docString: string expected":null},o.fromObject=function(r){if(r instanceof d.onnx.NodeProto)return r;var i=new d.onnx.NodeProto;if(r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.NodeProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s)i.input[s]=String(r.input[s])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.NodeProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s)i.output[s]=String(r.output[s])}if(r.name!=null&&(i.name=String(r.name)),r.opType!=null&&(i.opType=String(r.opType)),r.domain!=null&&(i.domain=String(r.domain)),r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.NodeProto.attribute: array expected");i.attribute=[];for(var s=0;s<r.attribute.length;++s){if(typeof r.attribute[s]!="object")throw TypeError(".onnx.NodeProto.attribute: object expected");i.attribute[s]=d.onnx.AttributeProto.fromObject(r.attribute[s])}}return r.docString!=null&&(i.docString=String(r.docString)),i},o.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.input=[],s.output=[],s.attribute=[]),i.defaults&&(s.name="",s.opType="",s.docString="",s.domain=""),r.input&&r.input.length){s.input=[];for(var p=0;p<r.input.length;++p)s.input[p]=r.input[p]}if(r.output&&r.output.length){s.output=[];for(var p=0;p<r.output.length;++p)s.output[p]=r.output[p]}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.opType!=null&&r.hasOwnProperty("opType")&&(s.opType=r.opType),r.attribute&&r.attribute.length){s.attribute=[];for(var p=0;p<r.attribute.length;++p)s.attribute[p]=d.onnx.AttributeProto.toObject(r.attribute[p],i)}return r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.NodeProto"},o})(),c.TrainingInfoProto=(function(){function o(r){if(this.initializationBinding=[],this.updateBinding=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.initialization=null,o.prototype.algorithm=null,o.prototype.initializationBinding=l.emptyArray,o.prototype.updateBinding=l.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=u.create()),r.initialization!=null&&Object.hasOwnProperty.call(r,"initialization")&&d.onnx.GraphProto.encode(r.initialization,i.uint32(10).fork()).ldelim(),r.algorithm!=null&&Object.hasOwnProperty.call(r,"algorithm")&&d.onnx.GraphProto.encode(r.algorithm,i.uint32(18).fork()).ldelim(),r.initializationBinding!=null&&r.initializationBinding.length)for(var s=0;s<r.initializationBinding.length;++s)d.onnx.StringStringEntryProto.encode(r.initializationBinding[s],i.uint32(26).fork()).ldelim();if(r.updateBinding!=null&&r.updateBinding.length)for(var s=0;s<r.updateBinding.length;++s)d.onnx.StringStringEntryProto.encode(r.updateBinding[s],i.uint32(34).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TrainingInfoProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.initialization=d.onnx.GraphProto.decode(r,r.uint32());break}case 2:{p.algorithm=d.onnx.GraphProto.decode(r,r.uint32());break}case 3:{p.initializationBinding&&p.initializationBinding.length||(p.initializationBinding=[]),p.initializationBinding.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 4:{p.updateBinding&&p.updateBinding.length||(p.updateBinding=[]),p.updateBinding.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.initialization!=null&&r.hasOwnProperty("initialization")){var i=d.onnx.GraphProto.verify(r.initialization);if(i)return"initialization."+i}if(r.algorithm!=null&&r.hasOwnProperty("algorithm")){var i=d.onnx.GraphProto.verify(r.algorithm);if(i)return"algorithm."+i}if(r.initializationBinding!=null&&r.hasOwnProperty("initializationBinding")){if(!Array.isArray(r.initializationBinding))return"initializationBinding: array expected";for(var s=0;s<r.initializationBinding.length;++s){var i=d.onnx.StringStringEntryProto.verify(r.initializationBinding[s]);if(i)return"initializationBinding."+i}}if(r.updateBinding!=null&&r.hasOwnProperty("updateBinding")){if(!Array.isArray(r.updateBinding))return"updateBinding: array expected";for(var s=0;s<r.updateBinding.length;++s){var i=d.onnx.StringStringEntryProto.verify(r.updateBinding[s]);if(i)return"updateBinding."+i}}return null},o.fromObject=function(r){if(r instanceof d.onnx.TrainingInfoProto)return r;var i=new d.onnx.TrainingInfoProto;if(r.initialization!=null){if(typeof r.initialization!="object")throw TypeError(".onnx.TrainingInfoProto.initialization: object expected");i.initialization=d.onnx.GraphProto.fromObject(r.initialization)}if(r.algorithm!=null){if(typeof r.algorithm!="object")throw TypeError(".onnx.TrainingInfoProto.algorithm: object expected");i.algorithm=d.onnx.GraphProto.fromObject(r.algorithm)}if(r.initializationBinding){if(!Array.isArray(r.initializationBinding))throw TypeError(".onnx.TrainingInfoProto.initializationBinding: array expected");i.initializationBinding=[];for(var s=0;s<r.initializationBinding.length;++s){if(typeof r.initializationBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.initializationBinding: object expected");i.initializationBinding[s]=d.onnx.StringStringEntryProto.fromObject(r.initializationBinding[s])}}if(r.updateBinding){if(!Array.isArray(r.updateBinding))throw TypeError(".onnx.TrainingInfoProto.updateBinding: array expected");i.updateBinding=[];for(var s=0;s<r.updateBinding.length;++s){if(typeof r.updateBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.updateBinding: object expected");i.updateBinding[s]=d.onnx.StringStringEntryProto.fromObject(r.updateBinding[s])}}return i},o.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.initializationBinding=[],s.updateBinding=[]),i.defaults&&(s.initialization=null,s.algorithm=null),r.initialization!=null&&r.hasOwnProperty("initialization")&&(s.initialization=d.onnx.GraphProto.toObject(r.initialization,i)),r.algorithm!=null&&r.hasOwnProperty("algorithm")&&(s.algorithm=d.onnx.GraphProto.toObject(r.algorithm,i)),r.initializationBinding&&r.initializationBinding.length){s.initializationBinding=[];for(var p=0;p<r.initializationBinding.length;++p)s.initializationBinding[p]=d.onnx.StringStringEntryProto.toObject(r.initializationBinding[p],i)}if(r.updateBinding&&r.updateBinding.length){s.updateBinding=[];for(var p=0;p<r.updateBinding.length;++p)s.updateBinding[p]=d.onnx.StringStringEntryProto.toObject(r.updateBinding[p],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TrainingInfoProto"},o})(),c.ModelProto=(function(){function o(r){if(this.opsetImport=[],this.metadataProps=[],this.trainingInfo=[],this.functions=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.irVersion=l.Long?l.Long.fromBits(0,0,!1):0,o.prototype.opsetImport=l.emptyArray,o.prototype.producerName="",o.prototype.producerVersion="",o.prototype.domain="",o.prototype.modelVersion=l.Long?l.Long.fromBits(0,0,!1):0,o.prototype.docString="",o.prototype.graph=null,o.prototype.metadataProps=l.emptyArray,o.prototype.trainingInfo=l.emptyArray,o.prototype.functions=l.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=u.create()),r.irVersion!=null&&Object.hasOwnProperty.call(r,"irVersion")&&i.uint32(8).int64(r.irVersion),r.producerName!=null&&Object.hasOwnProperty.call(r,"producerName")&&i.uint32(18).string(r.producerName),r.producerVersion!=null&&Object.hasOwnProperty.call(r,"producerVersion")&&i.uint32(26).string(r.producerVersion),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(34).string(r.domain),r.modelVersion!=null&&Object.hasOwnProperty.call(r,"modelVersion")&&i.uint32(40).int64(r.modelVersion),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(50).string(r.docString),r.graph!=null&&Object.hasOwnProperty.call(r,"graph")&&d.onnx.GraphProto.encode(r.graph,i.uint32(58).fork()).ldelim(),r.opsetImport!=null&&r.opsetImport.length)for(var s=0;s<r.opsetImport.length;++s)d.onnx.OperatorSetIdProto.encode(r.opsetImport[s],i.uint32(66).fork()).ldelim();if(r.metadataProps!=null&&r.metadataProps.length)for(var s=0;s<r.metadataProps.length;++s)d.onnx.StringStringEntryProto.encode(r.metadataProps[s],i.uint32(114).fork()).ldelim();if(r.trainingInfo!=null&&r.trainingInfo.length)for(var s=0;s<r.trainingInfo.length;++s)d.onnx.TrainingInfoProto.encode(r.trainingInfo[s],i.uint32(162).fork()).ldelim();if(r.functions!=null&&r.functions.length)for(var s=0;s<r.functions.length;++s)d.onnx.FunctionProto.encode(r.functions[s],i.uint32(202).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.ModelProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.irVersion=r.int64();break}case 8:{p.opsetImport&&p.opsetImport.length||(p.opsetImport=[]),p.opsetImport.push(d.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 2:{p.producerName=r.string();break}case 3:{p.producerVersion=r.string();break}case 4:{p.domain=r.string();break}case 5:{p.modelVersion=r.int64();break}case 6:{p.docString=r.string();break}case 7:{p.graph=d.onnx.GraphProto.decode(r,r.uint32());break}case 14:{p.metadataProps&&p.metadataProps.length||(p.metadataProps=[]),p.metadataProps.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 20:{p.trainingInfo&&p.trainingInfo.length||(p.trainingInfo=[]),p.trainingInfo.push(d.onnx.TrainingInfoProto.decode(r,r.uint32()));break}case 25:{p.functions&&p.functions.length||(p.functions=[]),p.functions.push(d.onnx.FunctionProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&!l.isInteger(r.irVersion)&&!(r.irVersion&&l.isInteger(r.irVersion.low)&&l.isInteger(r.irVersion.high)))return"irVersion: integer|Long expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var i=0;i<r.opsetImport.length;++i){var s=d.onnx.OperatorSetIdProto.verify(r.opsetImport[i]);if(s)return"opsetImport."+s}}if(r.producerName!=null&&r.hasOwnProperty("producerName")&&!l.isString(r.producerName))return"producerName: string expected";if(r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&!l.isString(r.producerVersion))return"producerVersion: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain))return"domain: string expected";if(r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&!l.isInteger(r.modelVersion)&&!(r.modelVersion&&l.isInteger(r.modelVersion.low)&&l.isInteger(r.modelVersion.high)))return"modelVersion: integer|Long expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.graph!=null&&r.hasOwnProperty("graph")){var s=d.onnx.GraphProto.verify(r.graph);if(s)return"graph."+s}if(r.metadataProps!=null&&r.hasOwnProperty("metadataProps")){if(!Array.isArray(r.metadataProps))return"metadataProps: array expected";for(var i=0;i<r.metadataProps.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.metadataProps[i]);if(s)return"metadataProps."+s}}if(r.trainingInfo!=null&&r.hasOwnProperty("trainingInfo")){if(!Array.isArray(r.trainingInfo))return"trainingInfo: array expected";for(var i=0;i<r.trainingInfo.length;++i){var s=d.onnx.TrainingInfoProto.verify(r.trainingInfo[i]);if(s)return"trainingInfo."+s}}if(r.functions!=null&&r.hasOwnProperty("functions")){if(!Array.isArray(r.functions))return"functions: array expected";for(var i=0;i<r.functions.length;++i){var s=d.onnx.FunctionProto.verify(r.functions[i]);if(s)return"functions."+s}}return null},o.fromObject=function(r){if(r instanceof d.onnx.ModelProto)return r;var i=new d.onnx.ModelProto;if(r.irVersion!=null&&(l.Long?(i.irVersion=l.Long.fromValue(r.irVersion)).unsigned=!1:typeof r.irVersion=="string"?i.irVersion=parseInt(r.irVersion,10):typeof r.irVersion=="number"?i.irVersion=r.irVersion:typeof r.irVersion=="object"&&(i.irVersion=new l.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber())),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.ModelProto.opsetImport: array expected");i.opsetImport=[];for(var s=0;s<r.opsetImport.length;++s){if(typeof r.opsetImport[s]!="object")throw TypeError(".onnx.ModelProto.opsetImport: object expected");i.opsetImport[s]=d.onnx.OperatorSetIdProto.fromObject(r.opsetImport[s])}}if(r.producerName!=null&&(i.producerName=String(r.producerName)),r.producerVersion!=null&&(i.producerVersion=String(r.producerVersion)),r.domain!=null&&(i.domain=String(r.domain)),r.modelVersion!=null&&(l.Long?(i.modelVersion=l.Long.fromValue(r.modelVersion)).unsigned=!1:typeof r.modelVersion=="string"?i.modelVersion=parseInt(r.modelVersion,10):typeof r.modelVersion=="number"?i.modelVersion=r.modelVersion:typeof r.modelVersion=="object"&&(i.modelVersion=new l.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber())),r.docString!=null&&(i.docString=String(r.docString)),r.graph!=null){if(typeof r.graph!="object")throw TypeError(".onnx.ModelProto.graph: object expected");i.graph=d.onnx.GraphProto.fromObject(r.graph)}if(r.metadataProps){if(!Array.isArray(r.metadataProps))throw TypeError(".onnx.ModelProto.metadataProps: array expected");i.metadataProps=[];for(var s=0;s<r.metadataProps.length;++s){if(typeof r.metadataProps[s]!="object")throw TypeError(".onnx.ModelProto.metadataProps: object expected");i.metadataProps[s]=d.onnx.StringStringEntryProto.fromObject(r.metadataProps[s])}}if(r.trainingInfo){if(!Array.isArray(r.trainingInfo))throw TypeError(".onnx.ModelProto.trainingInfo: array expected");i.trainingInfo=[];for(var s=0;s<r.trainingInfo.length;++s){if(typeof r.trainingInfo[s]!="object")throw TypeError(".onnx.ModelProto.trainingInfo: object expected");i.trainingInfo[s]=d.onnx.TrainingInfoProto.fromObject(r.trainingInfo[s])}}if(r.functions){if(!Array.isArray(r.functions))throw TypeError(".onnx.ModelProto.functions: array expected");i.functions=[];for(var s=0;s<r.functions.length;++s){if(typeof r.functions[s]!="object")throw TypeError(".onnx.ModelProto.functions: object expected");i.functions[s]=d.onnx.FunctionProto.fromObject(r.functions[s])}}return i},o.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.opsetImport=[],s.metadataProps=[],s.trainingInfo=[],s.functions=[]),i.defaults){if(l.Long){var p=new l.Long(0,0,!1);s.irVersion=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.irVersion=i.longs===String?"0":0;if(s.producerName="",s.producerVersion="",s.domain="",l.Long){var p=new l.Long(0,0,!1);s.modelVersion=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.modelVersion=i.longs===String?"0":0;s.docString="",s.graph=null}if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&(typeof r.irVersion=="number"?s.irVersion=i.longs===String?String(r.irVersion):r.irVersion:s.irVersion=i.longs===String?l.Long.prototype.toString.call(r.irVersion):i.longs===Number?new l.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber():r.irVersion),r.producerName!=null&&r.hasOwnProperty("producerName")&&(s.producerName=r.producerName),r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&(s.producerVersion=r.producerVersion),r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&(typeof r.modelVersion=="number"?s.modelVersion=i.longs===String?String(r.modelVersion):r.modelVersion:s.modelVersion=i.longs===String?l.Long.prototype.toString.call(r.modelVersion):i.longs===Number?new l.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber():r.modelVersion),r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.graph!=null&&r.hasOwnProperty("graph")&&(s.graph=d.onnx.GraphProto.toObject(r.graph,i)),r.opsetImport&&r.opsetImport.length){s.opsetImport=[];for(var h=0;h<r.opsetImport.length;++h)s.opsetImport[h]=d.onnx.OperatorSetIdProto.toObject(r.opsetImport[h],i)}if(r.metadataProps&&r.metadataProps.length){s.metadataProps=[];for(var h=0;h<r.metadataProps.length;++h)s.metadataProps[h]=d.onnx.StringStringEntryProto.toObject(r.metadataProps[h],i)}if(r.trainingInfo&&r.trainingInfo.length){s.trainingInfo=[];for(var h=0;h<r.trainingInfo.length;++h)s.trainingInfo[h]=d.onnx.TrainingInfoProto.toObject(r.trainingInfo[h],i)}if(r.functions&&r.functions.length){s.functions=[];for(var h=0;h<r.functions.length;++h)s.functions[h]=d.onnx.FunctionProto.toObject(r.functions[h],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ModelProto"},o})(),c.StringStringEntryProto=(function(){function o(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.key="",o.prototype.value="",o.create=function(r){return new o(r)},o.encode=function(r,i){return i||(i=u.create()),r.key!=null&&Object.hasOwnProperty.call(r,"key")&&i.uint32(10).string(r.key),r.value!=null&&Object.hasOwnProperty.call(r,"value")&&i.uint32(18).string(r.value),i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.StringStringEntryProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.key=r.string();break}case 2:{p.value=r.string();break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){return typeof r!="object"||r===null?"object expected":r.key!=null&&r.hasOwnProperty("key")&&!l.isString(r.key)?"key: string expected":r.value!=null&&r.hasOwnProperty("value")&&!l.isString(r.value)?"value: string expected":null},o.fromObject=function(r){if(r instanceof d.onnx.StringStringEntryProto)return r;var i=new d.onnx.StringStringEntryProto;return r.key!=null&&(i.key=String(r.key)),r.value!=null&&(i.value=String(r.value)),i},o.toObject=function(r,i){i||(i={});var s={};return i.defaults&&(s.key="",s.value=""),r.key!=null&&r.hasOwnProperty("key")&&(s.key=r.key),r.value!=null&&r.hasOwnProperty("value")&&(s.value=r.value),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.StringStringEntryProto"},o})(),c.TensorAnnotation=(function(){function o(r){if(this.quantParameterTensorNames=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.tensorName="",o.prototype.quantParameterTensorNames=l.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=u.create()),r.tensorName!=null&&Object.hasOwnProperty.call(r,"tensorName")&&i.uint32(10).string(r.tensorName),r.quantParameterTensorNames!=null&&r.quantParameterTensorNames.length)for(var s=0;s<r.quantParameterTensorNames.length;++s)d.onnx.StringStringEntryProto.encode(r.quantParameterTensorNames[s],i.uint32(18).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TensorAnnotation;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.tensorName=r.string();break}case 2:{p.quantParameterTensorNames&&p.quantParameterTensorNames.length||(p.quantParameterTensorNames=[]),p.quantParameterTensorNames.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.tensorName!=null&&r.hasOwnProperty("tensorName")&&!l.isString(r.tensorName))return"tensorName: string expected";if(r.quantParameterTensorNames!=null&&r.hasOwnProperty("quantParameterTensorNames")){if(!Array.isArray(r.quantParameterTensorNames))return"quantParameterTensorNames: array expected";for(var i=0;i<r.quantParameterTensorNames.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.quantParameterTensorNames[i]);if(s)return"quantParameterTensorNames."+s}}return null},o.fromObject=function(r){if(r instanceof d.onnx.TensorAnnotation)return r;var i=new d.onnx.TensorAnnotation;if(r.tensorName!=null&&(i.tensorName=String(r.tensorName)),r.quantParameterTensorNames){if(!Array.isArray(r.quantParameterTensorNames))throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: array expected");i.quantParameterTensorNames=[];for(var s=0;s<r.quantParameterTensorNames.length;++s){if(typeof r.quantParameterTensorNames[s]!="object")throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: object expected");i.quantParameterTensorNames[s]=d.onnx.StringStringEntryProto.fromObject(r.quantParameterTensorNames[s])}}return i},o.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.quantParameterTensorNames=[]),i.defaults&&(s.tensorName=""),r.tensorName!=null&&r.hasOwnProperty("tensorName")&&(s.tensorName=r.tensorName),r.quantParameterTensorNames&&r.quantParameterTensorNames.length){s.quantParameterTensorNames=[];for(var p=0;p<r.quantParameterTensorNames.length;++p)s.quantParameterTensorNames[p]=d.onnx.StringStringEntryProto.toObject(r.quantParameterTensorNames[p],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorAnnotation"},o})(),c.GraphProto=(function(){function o(r){if(this.node=[],this.initializer=[],this.sparseInitializer=[],this.input=[],this.output=[],this.valueInfo=[],this.quantizationAnnotation=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.node=l.emptyArray,o.prototype.name="",o.prototype.initializer=l.emptyArray,o.prototype.sparseInitializer=l.emptyArray,o.prototype.docString="",o.prototype.input=l.emptyArray,o.prototype.output=l.emptyArray,o.prototype.valueInfo=l.emptyArray,o.prototype.quantizationAnnotation=l.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=u.create()),r.node!=null&&r.node.length)for(var s=0;s<r.node.length;++s)d.onnx.NodeProto.encode(r.node[s],i.uint32(10).fork()).ldelim();if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(18).string(r.name),r.initializer!=null&&r.initializer.length)for(var s=0;s<r.initializer.length;++s)d.onnx.TensorProto.encode(r.initializer[s],i.uint32(42).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(82).string(r.docString),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)d.onnx.ValueInfoProto.encode(r.input[s],i.uint32(90).fork()).ldelim();if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)d.onnx.ValueInfoProto.encode(r.output[s],i.uint32(98).fork()).ldelim();if(r.valueInfo!=null&&r.valueInfo.length)for(var s=0;s<r.valueInfo.length;++s)d.onnx.ValueInfoProto.encode(r.valueInfo[s],i.uint32(106).fork()).ldelim();if(r.quantizationAnnotation!=null&&r.quantizationAnnotation.length)for(var s=0;s<r.quantizationAnnotation.length;++s)d.onnx.TensorAnnotation.encode(r.quantizationAnnotation[s],i.uint32(114).fork()).ldelim();if(r.sparseInitializer!=null&&r.sparseInitializer.length)for(var s=0;s<r.sparseInitializer.length;++s)d.onnx.SparseTensorProto.encode(r.sparseInitializer[s],i.uint32(122).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.GraphProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.node&&p.node.length||(p.node=[]),p.node.push(d.onnx.NodeProto.decode(r,r.uint32()));break}case 2:{p.name=r.string();break}case 5:{p.initializer&&p.initializer.length||(p.initializer=[]),p.initializer.push(d.onnx.TensorProto.decode(r,r.uint32()));break}case 15:{p.sparseInitializer&&p.sparseInitializer.length||(p.sparseInitializer=[]),p.sparseInitializer.push(d.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 10:{p.docString=r.string();break}case 11:{p.input&&p.input.length||(p.input=[]),p.input.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 12:{p.output&&p.output.length||(p.output=[]),p.output.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 13:{p.valueInfo&&p.valueInfo.length||(p.valueInfo=[]),p.valueInfo.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 14:{p.quantizationAnnotation&&p.quantizationAnnotation.length||(p.quantizationAnnotation=[]),p.quantizationAnnotation.push(d.onnx.TensorAnnotation.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var i=0;i<r.node.length;++i){var s=d.onnx.NodeProto.verify(r.node[i]);if(s)return"node."+s}}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.initializer!=null&&r.hasOwnProperty("initializer")){if(!Array.isArray(r.initializer))return"initializer: array expected";for(var i=0;i<r.initializer.length;++i){var s=d.onnx.TensorProto.verify(r.initializer[i]);if(s)return"initializer."+s}}if(r.sparseInitializer!=null&&r.hasOwnProperty("sparseInitializer")){if(!Array.isArray(r.sparseInitializer))return"sparseInitializer: array expected";for(var i=0;i<r.sparseInitializer.length;++i){var s=d.onnx.SparseTensorProto.verify(r.sparseInitializer[i]);if(s)return"sparseInitializer."+s}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i){var s=d.onnx.ValueInfoProto.verify(r.input[i]);if(s)return"input."+s}}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i){var s=d.onnx.ValueInfoProto.verify(r.output[i]);if(s)return"output."+s}}if(r.valueInfo!=null&&r.hasOwnProperty("valueInfo")){if(!Array.isArray(r.valueInfo))return"valueInfo: array expected";for(var i=0;i<r.valueInfo.length;++i){var s=d.onnx.ValueInfoProto.verify(r.valueInfo[i]);if(s)return"valueInfo."+s}}if(r.quantizationAnnotation!=null&&r.hasOwnProperty("quantizationAnnotation")){if(!Array.isArray(r.quantizationAnnotation))return"quantizationAnnotation: array expected";for(var i=0;i<r.quantizationAnnotation.length;++i){var s=d.onnx.TensorAnnotation.verify(r.quantizationAnnotation[i]);if(s)return"quantizationAnnotation."+s}}return null},o.fromObject=function(r){if(r instanceof d.onnx.GraphProto)return r;var i=new d.onnx.GraphProto;if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.GraphProto.node: array expected");i.node=[];for(var s=0;s<r.node.length;++s){if(typeof r.node[s]!="object")throw TypeError(".onnx.GraphProto.node: object expected");i.node[s]=d.onnx.NodeProto.fromObject(r.node[s])}}if(r.name!=null&&(i.name=String(r.name)),r.initializer){if(!Array.isArray(r.initializer))throw TypeError(".onnx.GraphProto.initializer: array expected");i.initializer=[];for(var s=0;s<r.initializer.length;++s){if(typeof r.initializer[s]!="object")throw TypeError(".onnx.GraphProto.initializer: object expected");i.initializer[s]=d.onnx.TensorProto.fromObject(r.initializer[s])}}if(r.sparseInitializer){if(!Array.isArray(r.sparseInitializer))throw TypeError(".onnx.GraphProto.sparseInitializer: array expected");i.sparseInitializer=[];for(var s=0;s<r.sparseInitializer.length;++s){if(typeof r.sparseInitializer[s]!="object")throw TypeError(".onnx.GraphProto.sparseInitializer: object expected");i.sparseInitializer[s]=d.onnx.SparseTensorProto.fromObject(r.sparseInitializer[s])}}if(r.docString!=null&&(i.docString=String(r.docString)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.GraphProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s){if(typeof r.input[s]!="object")throw TypeError(".onnx.GraphProto.input: object expected");i.input[s]=d.onnx.ValueInfoProto.fromObject(r.input[s])}}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.GraphProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s){if(typeof r.output[s]!="object")throw TypeError(".onnx.GraphProto.output: object expected");i.output[s]=d.onnx.ValueInfoProto.fromObject(r.output[s])}}if(r.valueInfo){if(!Array.isArray(r.valueInfo))throw TypeError(".onnx.GraphProto.valueInfo: array expected");i.valueInfo=[];for(var s=0;s<r.valueInfo.length;++s){if(typeof r.valueInfo[s]!="object")throw TypeError(".onnx.GraphProto.valueInfo: object expected");i.valueInfo[s]=d.onnx.ValueInfoProto.fromObject(r.valueInfo[s])}}if(r.quantizationAnnotation){if(!Array.isArray(r.quantizationAnnotation))throw TypeError(".onnx.GraphProto.quantizationAnnotation: array expected");i.quantizationAnnotation=[];for(var s=0;s<r.quantizationAnnotation.length;++s){if(typeof r.quantizationAnnotation[s]!="object")throw TypeError(".onnx.GraphProto.quantizationAnnotation: object expected");i.quantizationAnnotation[s]=d.onnx.TensorAnnotation.fromObject(r.quantizationAnnotation[s])}}return i},o.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.node=[],s.initializer=[],s.input=[],s.output=[],s.valueInfo=[],s.quantizationAnnotation=[],s.sparseInitializer=[]),i.defaults&&(s.name="",s.docString=""),r.node&&r.node.length){s.node=[];for(var p=0;p<r.node.length;++p)s.node[p]=d.onnx.NodeProto.toObject(r.node[p],i)}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.initializer&&r.initializer.length){s.initializer=[];for(var p=0;p<r.initializer.length;++p)s.initializer[p]=d.onnx.TensorProto.toObject(r.initializer[p],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.input&&r.input.length){s.input=[];for(var p=0;p<r.input.length;++p)s.input[p]=d.onnx.ValueInfoProto.toObject(r.input[p],i)}if(r.output&&r.output.length){s.output=[];for(var p=0;p<r.output.length;++p)s.output[p]=d.onnx.ValueInfoProto.toObject(r.output[p],i)}if(r.valueInfo&&r.valueInfo.length){s.valueInfo=[];for(var p=0;p<r.valueInfo.length;++p)s.valueInfo[p]=d.onnx.ValueInfoProto.toObject(r.valueInfo[p],i)}if(r.quantizationAnnotation&&r.quantizationAnnotation.length){s.quantizationAnnotation=[];for(var p=0;p<r.quantizationAnnotation.length;++p)s.quantizationAnnotation[p]=d.onnx.TensorAnnotation.toObject(r.quantizationAnnotation[p],i)}if(r.sparseInitializer&&r.sparseInitializer.length){s.sparseInitializer=[];for(var p=0;p<r.sparseInitializer.length;++p)s.sparseInitializer[p]=d.onnx.SparseTensorProto.toObject(r.sparseInitializer[p],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.GraphProto"},o})(),c.TensorProto=(function(){function o(r){if(this.dims=[],this.floatData=[],this.int32Data=[],this.stringData=[],this.int64Data=[],this.externalData=[],this.doubleData=[],this.uint64Data=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.dims=l.emptyArray,o.prototype.dataType=0,o.prototype.segment=null,o.prototype.floatData=l.emptyArray,o.prototype.int32Data=l.emptyArray,o.prototype.stringData=l.emptyArray,o.prototype.int64Data=l.emptyArray,o.prototype.name="",o.prototype.docString="",o.prototype.rawData=l.newBuffer([]),o.prototype.externalData=l.emptyArray,o.prototype.dataLocation=0,o.prototype.doubleData=l.emptyArray,o.prototype.uint64Data=l.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=u.create()),r.dims!=null&&r.dims.length){i.uint32(10).fork();for(var s=0;s<r.dims.length;++s)i.int64(r.dims[s]);i.ldelim()}if(r.dataType!=null&&Object.hasOwnProperty.call(r,"dataType")&&i.uint32(16).int32(r.dataType),r.segment!=null&&Object.hasOwnProperty.call(r,"segment")&&d.onnx.TensorProto.Segment.encode(r.segment,i.uint32(26).fork()).ldelim(),r.floatData!=null&&r.floatData.length){i.uint32(34).fork();for(var s=0;s<r.floatData.length;++s)i.float(r.floatData[s]);i.ldelim()}if(r.int32Data!=null&&r.int32Data.length){i.uint32(42).fork();for(var s=0;s<r.int32Data.length;++s)i.int32(r.int32Data[s]);i.ldelim()}if(r.stringData!=null&&r.stringData.length)for(var s=0;s<r.stringData.length;++s)i.uint32(50).bytes(r.stringData[s]);if(r.int64Data!=null&&r.int64Data.length){i.uint32(58).fork();for(var s=0;s<r.int64Data.length;++s)i.int64(r.int64Data[s]);i.ldelim()}if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(66).string(r.name),r.rawData!=null&&Object.hasOwnProperty.call(r,"rawData")&&i.uint32(74).bytes(r.rawData),r.doubleData!=null&&r.doubleData.length){i.uint32(82).fork();for(var s=0;s<r.doubleData.length;++s)i.double(r.doubleData[s]);i.ldelim()}if(r.uint64Data!=null&&r.uint64Data.length){i.uint32(90).fork();for(var s=0;s<r.uint64Data.length;++s)i.uint64(r.uint64Data[s]);i.ldelim()}if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(98).string(r.docString),r.externalData!=null&&r.externalData.length)for(var s=0;s<r.externalData.length;++s)d.onnx.StringStringEntryProto.encode(r.externalData[s],i.uint32(106).fork()).ldelim();return r.dataLocation!=null&&Object.hasOwnProperty.call(r,"dataLocation")&&i.uint32(112).int32(r.dataLocation),i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TensorProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{if(p.dims&&p.dims.length||(p.dims=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.dims.push(r.int64());else p.dims.push(r.int64());break}case 2:{p.dataType=r.int32();break}case 3:{p.segment=d.onnx.TensorProto.Segment.decode(r,r.uint32());break}case 4:{if(p.floatData&&p.floatData.length||(p.floatData=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.floatData.push(r.float());else p.floatData.push(r.float());break}case 5:{if(p.int32Data&&p.int32Data.length||(p.int32Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.int32Data.push(r.int32());else p.int32Data.push(r.int32());break}case 6:{p.stringData&&p.stringData.length||(p.stringData=[]),p.stringData.push(r.bytes());break}case 7:{if(p.int64Data&&p.int64Data.length||(p.int64Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.int64Data.push(r.int64());else p.int64Data.push(r.int64());break}case 8:{p.name=r.string();break}case 12:{p.docString=r.string();break}case 9:{p.rawData=r.bytes();break}case 13:{p.externalData&&p.externalData.length||(p.externalData=[]),p.externalData.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 14:{p.dataLocation=r.int32();break}case 10:{if(p.doubleData&&p.doubleData.length||(p.doubleData=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.doubleData.push(r.double());else p.doubleData.push(r.double());break}case 11:{if(p.uint64Data&&p.uint64Data.length||(p.uint64Data=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.uint64Data.push(r.uint64());else p.uint64Data.push(r.uint64());break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var i=0;i<r.dims.length;++i)if(!l.isInteger(r.dims[i])&&!(r.dims[i]&&l.isInteger(r.dims[i].low)&&l.isInteger(r.dims[i].high)))return"dims: integer|Long[] expected"}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&!l.isInteger(r.dataType))return"dataType: integer expected";if(r.segment!=null&&r.hasOwnProperty("segment")){var s=d.onnx.TensorProto.Segment.verify(r.segment);if(s)return"segment."+s}if(r.floatData!=null&&r.hasOwnProperty("floatData")){if(!Array.isArray(r.floatData))return"floatData: array expected";for(var i=0;i<r.floatData.length;++i)if(typeof r.floatData[i]!="number")return"floatData: number[] expected"}if(r.int32Data!=null&&r.hasOwnProperty("int32Data")){if(!Array.isArray(r.int32Data))return"int32Data: array expected";for(var i=0;i<r.int32Data.length;++i)if(!l.isInteger(r.int32Data[i]))return"int32Data: integer[] expected"}if(r.stringData!=null&&r.hasOwnProperty("stringData")){if(!Array.isArray(r.stringData))return"stringData: array expected";for(var i=0;i<r.stringData.length;++i)if(!(r.stringData[i]&&typeof r.stringData[i].length=="number"||l.isString(r.stringData[i])))return"stringData: buffer[] expected"}if(r.int64Data!=null&&r.hasOwnProperty("int64Data")){if(!Array.isArray(r.int64Data))return"int64Data: array expected";for(var i=0;i<r.int64Data.length;++i)if(!l.isInteger(r.int64Data[i])&&!(r.int64Data[i]&&l.isInteger(r.int64Data[i].low)&&l.isInteger(r.int64Data[i].high)))return"int64Data: integer|Long[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.rawData!=null&&r.hasOwnProperty("rawData")&&!(r.rawData&&typeof r.rawData.length=="number"||l.isString(r.rawData)))return"rawData: buffer expected";if(r.externalData!=null&&r.hasOwnProperty("externalData")){if(!Array.isArray(r.externalData))return"externalData: array expected";for(var i=0;i<r.externalData.length;++i){var s=d.onnx.StringStringEntryProto.verify(r.externalData[i]);if(s)return"externalData."+s}}if(r.dataLocation!=null&&r.hasOwnProperty("dataLocation"))switch(r.dataLocation){default:return"dataLocation: enum value expected";case 0:case 1:break}if(r.doubleData!=null&&r.hasOwnProperty("doubleData")){if(!Array.isArray(r.doubleData))return"doubleData: array expected";for(var i=0;i<r.doubleData.length;++i)if(typeof r.doubleData[i]!="number")return"doubleData: number[] expected"}if(r.uint64Data!=null&&r.hasOwnProperty("uint64Data")){if(!Array.isArray(r.uint64Data))return"uint64Data: array expected";for(var i=0;i<r.uint64Data.length;++i)if(!l.isInteger(r.uint64Data[i])&&!(r.uint64Data[i]&&l.isInteger(r.uint64Data[i].low)&&l.isInteger(r.uint64Data[i].high)))return"uint64Data: integer|Long[] expected"}return null},o.fromObject=function(r){if(r instanceof d.onnx.TensorProto)return r;var i=new d.onnx.TensorProto;if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.TensorProto.dims: array expected");i.dims=[];for(var s=0;s<r.dims.length;++s)l.Long?(i.dims[s]=l.Long.fromValue(r.dims[s])).unsigned=!1:typeof r.dims[s]=="string"?i.dims[s]=parseInt(r.dims[s],10):typeof r.dims[s]=="number"?i.dims[s]=r.dims[s]:typeof r.dims[s]=="object"&&(i.dims[s]=new l.LongBits(r.dims[s].low>>>0,r.dims[s].high>>>0).toNumber())}if(r.dataType!=null&&(i.dataType=r.dataType|0),r.segment!=null){if(typeof r.segment!="object")throw TypeError(".onnx.TensorProto.segment: object expected");i.segment=d.onnx.TensorProto.Segment.fromObject(r.segment)}if(r.floatData){if(!Array.isArray(r.floatData))throw TypeError(".onnx.TensorProto.floatData: array expected");i.floatData=[];for(var s=0;s<r.floatData.length;++s)i.floatData[s]=Number(r.floatData[s])}if(r.int32Data){if(!Array.isArray(r.int32Data))throw TypeError(".onnx.TensorProto.int32Data: array expected");i.int32Data=[];for(var s=0;s<r.int32Data.length;++s)i.int32Data[s]=r.int32Data[s]|0}if(r.stringData){if(!Array.isArray(r.stringData))throw TypeError(".onnx.TensorProto.stringData: array expected");i.stringData=[];for(var s=0;s<r.stringData.length;++s)typeof r.stringData[s]=="string"?l.base64.decode(r.stringData[s],i.stringData[s]=l.newBuffer(l.base64.length(r.stringData[s])),0):r.stringData[s].length>=0&&(i.stringData[s]=r.stringData[s])}if(r.int64Data){if(!Array.isArray(r.int64Data))throw TypeError(".onnx.TensorProto.int64Data: array expected");i.int64Data=[];for(var s=0;s<r.int64Data.length;++s)l.Long?(i.int64Data[s]=l.Long.fromValue(r.int64Data[s])).unsigned=!1:typeof r.int64Data[s]=="string"?i.int64Data[s]=parseInt(r.int64Data[s],10):typeof r.int64Data[s]=="number"?i.int64Data[s]=r.int64Data[s]:typeof r.int64Data[s]=="object"&&(i.int64Data[s]=new l.LongBits(r.int64Data[s].low>>>0,r.int64Data[s].high>>>0).toNumber())}if(r.name!=null&&(i.name=String(r.name)),r.docString!=null&&(i.docString=String(r.docString)),r.rawData!=null&&(typeof r.rawData=="string"?l.base64.decode(r.rawData,i.rawData=l.newBuffer(l.base64.length(r.rawData)),0):r.rawData.length>=0&&(i.rawData=r.rawData)),r.externalData){if(!Array.isArray(r.externalData))throw TypeError(".onnx.TensorProto.externalData: array expected");i.externalData=[];for(var s=0;s<r.externalData.length;++s){if(typeof r.externalData[s]!="object")throw TypeError(".onnx.TensorProto.externalData: object expected");i.externalData[s]=d.onnx.StringStringEntryProto.fromObject(r.externalData[s])}}switch(r.dataLocation){default:if(typeof r.dataLocation=="number"){i.dataLocation=r.dataLocation;break}break;case"DEFAULT":case 0:i.dataLocation=0;break;case"EXTERNAL":case 1:i.dataLocation=1;break}if(r.doubleData){if(!Array.isArray(r.doubleData))throw TypeError(".onnx.TensorProto.doubleData: array expected");i.doubleData=[];for(var s=0;s<r.doubleData.length;++s)i.doubleData[s]=Number(r.doubleData[s])}if(r.uint64Data){if(!Array.isArray(r.uint64Data))throw TypeError(".onnx.TensorProto.uint64Data: array expected");i.uint64Data=[];for(var s=0;s<r.uint64Data.length;++s)l.Long?(i.uint64Data[s]=l.Long.fromValue(r.uint64Data[s])).unsigned=!0:typeof r.uint64Data[s]=="string"?i.uint64Data[s]=parseInt(r.uint64Data[s],10):typeof r.uint64Data[s]=="number"?i.uint64Data[s]=r.uint64Data[s]:typeof r.uint64Data[s]=="object"&&(i.uint64Data[s]=new l.LongBits(r.uint64Data[s].low>>>0,r.uint64Data[s].high>>>0).toNumber(!0))}return i},o.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dims=[],s.floatData=[],s.int32Data=[],s.stringData=[],s.int64Data=[],s.doubleData=[],s.uint64Data=[],s.externalData=[]),i.defaults&&(s.dataType=0,s.segment=null,s.name="",i.bytes===String?s.rawData="":(s.rawData=[],i.bytes!==Array&&(s.rawData=l.newBuffer(s.rawData))),s.docString="",s.dataLocation=i.enums===String?"DEFAULT":0),r.dims&&r.dims.length){s.dims=[];for(var p=0;p<r.dims.length;++p)typeof r.dims[p]=="number"?s.dims[p]=i.longs===String?String(r.dims[p]):r.dims[p]:s.dims[p]=i.longs===String?l.Long.prototype.toString.call(r.dims[p]):i.longs===Number?new l.LongBits(r.dims[p].low>>>0,r.dims[p].high>>>0).toNumber():r.dims[p]}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&(s.dataType=r.dataType),r.segment!=null&&r.hasOwnProperty("segment")&&(s.segment=d.onnx.TensorProto.Segment.toObject(r.segment,i)),r.floatData&&r.floatData.length){s.floatData=[];for(var p=0;p<r.floatData.length;++p)s.floatData[p]=i.json&&!isFinite(r.floatData[p])?String(r.floatData[p]):r.floatData[p]}if(r.int32Data&&r.int32Data.length){s.int32Data=[];for(var p=0;p<r.int32Data.length;++p)s.int32Data[p]=r.int32Data[p]}if(r.stringData&&r.stringData.length){s.stringData=[];for(var p=0;p<r.stringData.length;++p)s.stringData[p]=i.bytes===String?l.base64.encode(r.stringData[p],0,r.stringData[p].length):i.bytes===Array?Array.prototype.slice.call(r.stringData[p]):r.stringData[p]}if(r.int64Data&&r.int64Data.length){s.int64Data=[];for(var p=0;p<r.int64Data.length;++p)typeof r.int64Data[p]=="number"?s.int64Data[p]=i.longs===String?String(r.int64Data[p]):r.int64Data[p]:s.int64Data[p]=i.longs===String?l.Long.prototype.toString.call(r.int64Data[p]):i.longs===Number?new l.LongBits(r.int64Data[p].low>>>0,r.int64Data[p].high>>>0).toNumber():r.int64Data[p]}if(r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.rawData!=null&&r.hasOwnProperty("rawData")&&(s.rawData=i.bytes===String?l.base64.encode(r.rawData,0,r.rawData.length):i.bytes===Array?Array.prototype.slice.call(r.rawData):r.rawData),r.doubleData&&r.doubleData.length){s.doubleData=[];for(var p=0;p<r.doubleData.length;++p)s.doubleData[p]=i.json&&!isFinite(r.doubleData[p])?String(r.doubleData[p]):r.doubleData[p]}if(r.uint64Data&&r.uint64Data.length){s.uint64Data=[];for(var p=0;p<r.uint64Data.length;++p)typeof r.uint64Data[p]=="number"?s.uint64Data[p]=i.longs===String?String(r.uint64Data[p]):r.uint64Data[p]:s.uint64Data[p]=i.longs===String?l.Long.prototype.toString.call(r.uint64Data[p]):i.longs===Number?new l.LongBits(r.uint64Data[p].low>>>0,r.uint64Data[p].high>>>0).toNumber(!0):r.uint64Data[p]}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.externalData&&r.externalData.length){s.externalData=[];for(var p=0;p<r.externalData.length;++p)s.externalData[p]=d.onnx.StringStringEntryProto.toObject(r.externalData[p],i)}return r.dataLocation!=null&&r.hasOwnProperty("dataLocation")&&(s.dataLocation=i.enums===String?d.onnx.TensorProto.DataLocation[r.dataLocation]===void 0?r.dataLocation:d.onnx.TensorProto.DataLocation[r.dataLocation]:r.dataLocation),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorProto"},o.DataType=(function(){var r={},i=Object.create(r);return i[r[0]="UNDEFINED"]=0,i[r[1]="FLOAT"]=1,i[r[2]="UINT8"]=2,i[r[3]="INT8"]=3,i[r[4]="UINT16"]=4,i[r[5]="INT16"]=5,i[r[6]="INT32"]=6,i[r[7]="INT64"]=7,i[r[8]="STRING"]=8,i[r[9]="BOOL"]=9,i[r[10]="FLOAT16"]=10,i[r[11]="DOUBLE"]=11,i[r[12]="UINT32"]=12,i[r[13]="UINT64"]=13,i[r[14]="COMPLEX64"]=14,i[r[15]="COMPLEX128"]=15,i[r[16]="BFLOAT16"]=16,i[r[17]="FLOAT8E4M3FN"]=17,i[r[18]="FLOAT8E4M3FNUZ"]=18,i[r[19]="FLOAT8E5M2"]=19,i[r[20]="FLOAT8E5M2FNUZ"]=20,i})(),o.Segment=(function(){function r(i){if(i)for(var s=Object.keys(i),p=0;p<s.length;++p)i[s[p]]!=null&&(this[s[p]]=i[s[p]])}return r.prototype.begin=l.Long?l.Long.fromBits(0,0,!1):0,r.prototype.end=l.Long?l.Long.fromBits(0,0,!1):0,r.create=function(i){return new r(i)},r.encode=function(i,s){return s||(s=u.create()),i.begin!=null&&Object.hasOwnProperty.call(i,"begin")&&s.uint32(8).int64(i.begin),i.end!=null&&Object.hasOwnProperty.call(i,"end")&&s.uint32(16).int64(i.end),s},r.encodeDelimited=function(i,s){return this.encode(i,s).ldelim()},r.decode=function(i,s){i instanceof a||(i=a.create(i));for(var p=s===void 0?i.len:i.pos+s,h=new d.onnx.TensorProto.Segment;i.pos<p;){var m=i.uint32();switch(m>>>3){case 1:{h.begin=i.int64();break}case 2:{h.end=i.int64();break}default:i.skipType(m&7);break}}return h},r.decodeDelimited=function(i){return i instanceof a||(i=new a(i)),this.decode(i,i.uint32())},r.verify=function(i){return typeof i!="object"||i===null?"object expected":i.begin!=null&&i.hasOwnProperty("begin")&&!l.isInteger(i.begin)&&!(i.begin&&l.isInteger(i.begin.low)&&l.isInteger(i.begin.high))?"begin: integer|Long expected":i.end!=null&&i.hasOwnProperty("end")&&!l.isInteger(i.end)&&!(i.end&&l.isInteger(i.end.low)&&l.isInteger(i.end.high))?"end: integer|Long expected":null},r.fromObject=function(i){if(i instanceof d.onnx.TensorProto.Segment)return i;var s=new d.onnx.TensorProto.Segment;return i.begin!=null&&(l.Long?(s.begin=l.Long.fromValue(i.begin)).unsigned=!1:typeof i.begin=="string"?s.begin=parseInt(i.begin,10):typeof i.begin=="number"?s.begin=i.begin:typeof i.begin=="object"&&(s.begin=new l.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber())),i.end!=null&&(l.Long?(s.end=l.Long.fromValue(i.end)).unsigned=!1:typeof i.end=="string"?s.end=parseInt(i.end,10):typeof i.end=="number"?s.end=i.end:typeof i.end=="object"&&(s.end=new l.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber())),s},r.toObject=function(i,s){s||(s={});var p={};if(s.defaults){if(l.Long){var h=new l.Long(0,0,!1);p.begin=s.longs===String?h.toString():s.longs===Number?h.toNumber():h}else p.begin=s.longs===String?"0":0;if(l.Long){var h=new l.Long(0,0,!1);p.end=s.longs===String?h.toString():s.longs===Number?h.toNumber():h}else p.end=s.longs===String?"0":0}return i.begin!=null&&i.hasOwnProperty("begin")&&(typeof i.begin=="number"?p.begin=s.longs===String?String(i.begin):i.begin:p.begin=s.longs===String?l.Long.prototype.toString.call(i.begin):s.longs===Number?new l.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber():i.begin),i.end!=null&&i.hasOwnProperty("end")&&(typeof i.end=="number"?p.end=s.longs===String?String(i.end):i.end:p.end=s.longs===String?l.Long.prototype.toString.call(i.end):s.longs===Number?new l.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber():i.end),p},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TensorProto.Segment"},r})(),o.DataLocation=(function(){var r={},i=Object.create(r);return i[r[0]="DEFAULT"]=0,i[r[1]="EXTERNAL"]=1,i})(),o})(),c.SparseTensorProto=(function(){function o(r){if(this.dims=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.values=null,o.prototype.indices=null,o.prototype.dims=l.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=u.create()),r.values!=null&&Object.hasOwnProperty.call(r,"values")&&d.onnx.TensorProto.encode(r.values,i.uint32(10).fork()).ldelim(),r.indices!=null&&Object.hasOwnProperty.call(r,"indices")&&d.onnx.TensorProto.encode(r.indices,i.uint32(18).fork()).ldelim(),r.dims!=null&&r.dims.length){i.uint32(26).fork();for(var s=0;s<r.dims.length;++s)i.int64(r.dims[s]);i.ldelim()}return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.SparseTensorProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.values=d.onnx.TensorProto.decode(r,r.uint32());break}case 2:{p.indices=d.onnx.TensorProto.decode(r,r.uint32());break}case 3:{if(p.dims&&p.dims.length||(p.dims=[]),(h&7)===2)for(var m=r.uint32()+r.pos;r.pos<m;)p.dims.push(r.int64());else p.dims.push(r.int64());break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.values!=null&&r.hasOwnProperty("values")){var i=d.onnx.TensorProto.verify(r.values);if(i)return"values."+i}if(r.indices!=null&&r.hasOwnProperty("indices")){var i=d.onnx.TensorProto.verify(r.indices);if(i)return"indices."+i}if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var s=0;s<r.dims.length;++s)if(!l.isInteger(r.dims[s])&&!(r.dims[s]&&l.isInteger(r.dims[s].low)&&l.isInteger(r.dims[s].high)))return"dims: integer|Long[] expected"}return null},o.fromObject=function(r){if(r instanceof d.onnx.SparseTensorProto)return r;var i=new d.onnx.SparseTensorProto;if(r.values!=null){if(typeof r.values!="object")throw TypeError(".onnx.SparseTensorProto.values: object expected");i.values=d.onnx.TensorProto.fromObject(r.values)}if(r.indices!=null){if(typeof r.indices!="object")throw TypeError(".onnx.SparseTensorProto.indices: object expected");i.indices=d.onnx.TensorProto.fromObject(r.indices)}if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.SparseTensorProto.dims: array expected");i.dims=[];for(var s=0;s<r.dims.length;++s)l.Long?(i.dims[s]=l.Long.fromValue(r.dims[s])).unsigned=!1:typeof r.dims[s]=="string"?i.dims[s]=parseInt(r.dims[s],10):typeof r.dims[s]=="number"?i.dims[s]=r.dims[s]:typeof r.dims[s]=="object"&&(i.dims[s]=new l.LongBits(r.dims[s].low>>>0,r.dims[s].high>>>0).toNumber())}return i},o.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dims=[]),i.defaults&&(s.values=null,s.indices=null),r.values!=null&&r.hasOwnProperty("values")&&(s.values=d.onnx.TensorProto.toObject(r.values,i)),r.indices!=null&&r.hasOwnProperty("indices")&&(s.indices=d.onnx.TensorProto.toObject(r.indices,i)),r.dims&&r.dims.length){s.dims=[];for(var p=0;p<r.dims.length;++p)typeof r.dims[p]=="number"?s.dims[p]=i.longs===String?String(r.dims[p]):r.dims[p]:s.dims[p]=i.longs===String?l.Long.prototype.toString.call(r.dims[p]):i.longs===Number?new l.LongBits(r.dims[p].low>>>0,r.dims[p].high>>>0).toNumber():r.dims[p]}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.SparseTensorProto"},o})(),c.TensorShapeProto=(function(){function o(r){if(this.dim=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.dim=l.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=u.create()),r.dim!=null&&r.dim.length)for(var s=0;s<r.dim.length;++s)d.onnx.TensorShapeProto.Dimension.encode(r.dim[s],i.uint32(10).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.TensorShapeProto;r.pos<s;){var h=r.uint32();h>>>3===1?(p.dim&&p.dim.length||(p.dim=[]),p.dim.push(d.onnx.TensorShapeProto.Dimension.decode(r,r.uint32()))):r.skipType(h&7)}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dim!=null&&r.hasOwnProperty("dim")){if(!Array.isArray(r.dim))return"dim: array expected";for(var i=0;i<r.dim.length;++i){var s=d.onnx.TensorShapeProto.Dimension.verify(r.dim[i]);if(s)return"dim."+s}}return null},o.fromObject=function(r){if(r instanceof d.onnx.TensorShapeProto)return r;var i=new d.onnx.TensorShapeProto;if(r.dim){if(!Array.isArray(r.dim))throw TypeError(".onnx.TensorShapeProto.dim: array expected");i.dim=[];for(var s=0;s<r.dim.length;++s){if(typeof r.dim[s]!="object")throw TypeError(".onnx.TensorShapeProto.dim: object expected");i.dim[s]=d.onnx.TensorShapeProto.Dimension.fromObject(r.dim[s])}}return i},o.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dim=[]),r.dim&&r.dim.length){s.dim=[];for(var p=0;p<r.dim.length;++p)s.dim[p]=d.onnx.TensorShapeProto.Dimension.toObject(r.dim[p],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorShapeProto"},o.Dimension=(function(){function r(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}r.prototype.dimValue=null,r.prototype.dimParam=null,r.prototype.denotation="";var i;return Object.defineProperty(r.prototype,"value",{get:l.oneOfGetter(i=["dimValue","dimParam"]),set:l.oneOfSetter(i)}),r.create=function(s){return new r(s)},r.encode=function(s,p){return p||(p=u.create()),s.dimValue!=null&&Object.hasOwnProperty.call(s,"dimValue")&&p.uint32(8).int64(s.dimValue),s.dimParam!=null&&Object.hasOwnProperty.call(s,"dimParam")&&p.uint32(18).string(s.dimParam),s.denotation!=null&&Object.hasOwnProperty.call(s,"denotation")&&p.uint32(26).string(s.denotation),p},r.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},r.decode=function(s,p){s instanceof a||(s=a.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TensorShapeProto.Dimension;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.dimValue=s.int64();break}case 2:{m.dimParam=s.string();break}case 3:{m.denotation=s.string();break}default:s.skipType(b&7);break}}return m},r.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},r.verify=function(s){if(typeof s!="object"||s===null)return"object expected";var p={};if(s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(p.value=1,!l.isInteger(s.dimValue)&&!(s.dimValue&&l.isInteger(s.dimValue.low)&&l.isInteger(s.dimValue.high))))return"dimValue: integer|Long expected";if(s.dimParam!=null&&s.hasOwnProperty("dimParam")){if(p.value===1)return"value: multiple values";if(p.value=1,!l.isString(s.dimParam))return"dimParam: string expected"}return s.denotation!=null&&s.hasOwnProperty("denotation")&&!l.isString(s.denotation)?"denotation: string expected":null},r.fromObject=function(s){if(s instanceof d.onnx.TensorShapeProto.Dimension)return s;var p=new d.onnx.TensorShapeProto.Dimension;return s.dimValue!=null&&(l.Long?(p.dimValue=l.Long.fromValue(s.dimValue)).unsigned=!1:typeof s.dimValue=="string"?p.dimValue=parseInt(s.dimValue,10):typeof s.dimValue=="number"?p.dimValue=s.dimValue:typeof s.dimValue=="object"&&(p.dimValue=new l.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber())),s.dimParam!=null&&(p.dimParam=String(s.dimParam)),s.denotation!=null&&(p.denotation=String(s.denotation)),p},r.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.denotation=""),s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(typeof s.dimValue=="number"?h.dimValue=p.longs===String?String(s.dimValue):s.dimValue:h.dimValue=p.longs===String?l.Long.prototype.toString.call(s.dimValue):p.longs===Number?new l.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber():s.dimValue,p.oneofs&&(h.value="dimValue")),s.dimParam!=null&&s.hasOwnProperty("dimParam")&&(h.dimParam=s.dimParam,p.oneofs&&(h.value="dimParam")),s.denotation!=null&&s.hasOwnProperty("denotation")&&(h.denotation=s.denotation),h},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TensorShapeProto.Dimension"},r})(),o})(),c.TypeProto=(function(){function o(i){if(i)for(var s=Object.keys(i),p=0;p<s.length;++p)i[s[p]]!=null&&(this[s[p]]=i[s[p]])}o.prototype.tensorType=null,o.prototype.sequenceType=null,o.prototype.mapType=null,o.prototype.optionalType=null,o.prototype.sparseTensorType=null,o.prototype.denotation="";var r;return Object.defineProperty(o.prototype,"value",{get:l.oneOfGetter(r=["tensorType","sequenceType","mapType","optionalType","sparseTensorType"]),set:l.oneOfSetter(r)}),o.create=function(i){return new o(i)},o.encode=function(i,s){return s||(s=u.create()),i.tensorType!=null&&Object.hasOwnProperty.call(i,"tensorType")&&d.onnx.TypeProto.Tensor.encode(i.tensorType,s.uint32(10).fork()).ldelim(),i.sequenceType!=null&&Object.hasOwnProperty.call(i,"sequenceType")&&d.onnx.TypeProto.Sequence.encode(i.sequenceType,s.uint32(34).fork()).ldelim(),i.mapType!=null&&Object.hasOwnProperty.call(i,"mapType")&&d.onnx.TypeProto.Map.encode(i.mapType,s.uint32(42).fork()).ldelim(),i.denotation!=null&&Object.hasOwnProperty.call(i,"denotation")&&s.uint32(50).string(i.denotation),i.sparseTensorType!=null&&Object.hasOwnProperty.call(i,"sparseTensorType")&&d.onnx.TypeProto.SparseTensor.encode(i.sparseTensorType,s.uint32(66).fork()).ldelim(),i.optionalType!=null&&Object.hasOwnProperty.call(i,"optionalType")&&d.onnx.TypeProto.Optional.encode(i.optionalType,s.uint32(74).fork()).ldelim(),s},o.encodeDelimited=function(i,s){return this.encode(i,s).ldelim()},o.decode=function(i,s){i instanceof a||(i=a.create(i));for(var p=s===void 0?i.len:i.pos+s,h=new d.onnx.TypeProto;i.pos<p;){var m=i.uint32();switch(m>>>3){case 1:{h.tensorType=d.onnx.TypeProto.Tensor.decode(i,i.uint32());break}case 4:{h.sequenceType=d.onnx.TypeProto.Sequence.decode(i,i.uint32());break}case 5:{h.mapType=d.onnx.TypeProto.Map.decode(i,i.uint32());break}case 9:{h.optionalType=d.onnx.TypeProto.Optional.decode(i,i.uint32());break}case 8:{h.sparseTensorType=d.onnx.TypeProto.SparseTensor.decode(i,i.uint32());break}case 6:{h.denotation=i.string();break}default:i.skipType(m&7);break}}return h},o.decodeDelimited=function(i){return i instanceof a||(i=new a(i)),this.decode(i,i.uint32())},o.verify=function(i){if(typeof i!="object"||i===null)return"object expected";var s={};if(i.tensorType!=null&&i.hasOwnProperty("tensorType")){s.value=1;{var p=d.onnx.TypeProto.Tensor.verify(i.tensorType);if(p)return"tensorType."+p}}if(i.sequenceType!=null&&i.hasOwnProperty("sequenceType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.Sequence.verify(i.sequenceType);if(p)return"sequenceType."+p}}if(i.mapType!=null&&i.hasOwnProperty("mapType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.Map.verify(i.mapType);if(p)return"mapType."+p}}if(i.optionalType!=null&&i.hasOwnProperty("optionalType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.Optional.verify(i.optionalType);if(p)return"optionalType."+p}}if(i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")){if(s.value===1)return"value: multiple values";s.value=1;{var p=d.onnx.TypeProto.SparseTensor.verify(i.sparseTensorType);if(p)return"sparseTensorType."+p}}return i.denotation!=null&&i.hasOwnProperty("denotation")&&!l.isString(i.denotation)?"denotation: string expected":null},o.fromObject=function(i){if(i instanceof d.onnx.TypeProto)return i;var s=new d.onnx.TypeProto;if(i.tensorType!=null){if(typeof i.tensorType!="object")throw TypeError(".onnx.TypeProto.tensorType: object expected");s.tensorType=d.onnx.TypeProto.Tensor.fromObject(i.tensorType)}if(i.sequenceType!=null){if(typeof i.sequenceType!="object")throw TypeError(".onnx.TypeProto.sequenceType: object expected");s.sequenceType=d.onnx.TypeProto.Sequence.fromObject(i.sequenceType)}if(i.mapType!=null){if(typeof i.mapType!="object")throw TypeError(".onnx.TypeProto.mapType: object expected");s.mapType=d.onnx.TypeProto.Map.fromObject(i.mapType)}if(i.optionalType!=null){if(typeof i.optionalType!="object")throw TypeError(".onnx.TypeProto.optionalType: object expected");s.optionalType=d.onnx.TypeProto.Optional.fromObject(i.optionalType)}if(i.sparseTensorType!=null){if(typeof i.sparseTensorType!="object")throw TypeError(".onnx.TypeProto.sparseTensorType: object expected");s.sparseTensorType=d.onnx.TypeProto.SparseTensor.fromObject(i.sparseTensorType)}return i.denotation!=null&&(s.denotation=String(i.denotation)),s},o.toObject=function(i,s){s||(s={});var p={};return s.defaults&&(p.denotation=""),i.tensorType!=null&&i.hasOwnProperty("tensorType")&&(p.tensorType=d.onnx.TypeProto.Tensor.toObject(i.tensorType,s),s.oneofs&&(p.value="tensorType")),i.sequenceType!=null&&i.hasOwnProperty("sequenceType")&&(p.sequenceType=d.onnx.TypeProto.Sequence.toObject(i.sequenceType,s),s.oneofs&&(p.value="sequenceType")),i.mapType!=null&&i.hasOwnProperty("mapType")&&(p.mapType=d.onnx.TypeProto.Map.toObject(i.mapType,s),s.oneofs&&(p.value="mapType")),i.denotation!=null&&i.hasOwnProperty("denotation")&&(p.denotation=i.denotation),i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")&&(p.sparseTensorType=d.onnx.TypeProto.SparseTensor.toObject(i.sparseTensorType,s),s.oneofs&&(p.value="sparseTensorType")),i.optionalType!=null&&i.hasOwnProperty("optionalType")&&(p.optionalType=d.onnx.TypeProto.Optional.toObject(i.optionalType,s),s.oneofs&&(p.value="optionalType")),p},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TypeProto"},o.Tensor=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&p.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&d.onnx.TensorShapeProto.encode(s.shape,p.uint32(18).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof a||(s=a.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Tensor;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.elemType=s.int32();break}case 2:{m.shape=d.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!l.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var p=d.onnx.TensorShapeProto.verify(s.shape);if(p)return"shape."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Tensor)return s;var p=new d.onnx.TypeProto.Tensor;if(s.elemType!=null&&(p.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.Tensor.shape: object expected");p.shape=d.onnx.TensorShapeProto.fromObject(s.shape)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=0,h.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(h.shape=d.onnx.TensorShapeProto.toObject(s.shape,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Tensor"},i})(),o.Sequence=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&d.onnx.TypeProto.encode(s.elemType,p.uint32(10).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof a||(s=a.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Sequence;s.pos<h;){var b=s.uint32();b>>>3===1?m.elemType=d.onnx.TypeProto.decode(s,s.uint32()):s.skipType(b&7)}return m},i.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var p=d.onnx.TypeProto.verify(s.elemType);if(p)return"elemType."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Sequence)return s;var p=new d.onnx.TypeProto.Sequence;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Sequence.elemType: object expected");p.elemType=d.onnx.TypeProto.fromObject(s.elemType)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=d.onnx.TypeProto.toObject(s.elemType,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Sequence"},i})(),o.Map=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.keyType=0,i.prototype.valueType=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.keyType!=null&&Object.hasOwnProperty.call(s,"keyType")&&p.uint32(8).int32(s.keyType),s.valueType!=null&&Object.hasOwnProperty.call(s,"valueType")&&d.onnx.TypeProto.encode(s.valueType,p.uint32(18).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof a||(s=a.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Map;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.keyType=s.int32();break}case 2:{m.valueType=d.onnx.TypeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.keyType!=null&&s.hasOwnProperty("keyType")&&!l.isInteger(s.keyType))return"keyType: integer expected";if(s.valueType!=null&&s.hasOwnProperty("valueType")){var p=d.onnx.TypeProto.verify(s.valueType);if(p)return"valueType."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Map)return s;var p=new d.onnx.TypeProto.Map;if(s.keyType!=null&&(p.keyType=s.keyType|0),s.valueType!=null){if(typeof s.valueType!="object")throw TypeError(".onnx.TypeProto.Map.valueType: object expected");p.valueType=d.onnx.TypeProto.fromObject(s.valueType)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.keyType=0,h.valueType=null),s.keyType!=null&&s.hasOwnProperty("keyType")&&(h.keyType=s.keyType),s.valueType!=null&&s.hasOwnProperty("valueType")&&(h.valueType=d.onnx.TypeProto.toObject(s.valueType,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Map"},i})(),o.Optional=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&d.onnx.TypeProto.encode(s.elemType,p.uint32(10).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof a||(s=a.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.Optional;s.pos<h;){var b=s.uint32();b>>>3===1?m.elemType=d.onnx.TypeProto.decode(s,s.uint32()):s.skipType(b&7)}return m},i.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var p=d.onnx.TypeProto.verify(s.elemType);if(p)return"elemType."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.Optional)return s;var p=new d.onnx.TypeProto.Optional;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Optional.elemType: object expected");p.elemType=d.onnx.TypeProto.fromObject(s.elemType)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=d.onnx.TypeProto.toObject(s.elemType,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Optional"},i})(),o.SparseTensor=(function(){function i(s){if(s)for(var p=Object.keys(s),h=0;h<p.length;++h)s[p[h]]!=null&&(this[p[h]]=s[p[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(s){return new i(s)},i.encode=function(s,p){return p||(p=u.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&p.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&d.onnx.TensorShapeProto.encode(s.shape,p.uint32(18).fork()).ldelim(),p},i.encodeDelimited=function(s,p){return this.encode(s,p).ldelim()},i.decode=function(s,p){s instanceof a||(s=a.create(s));for(var h=p===void 0?s.len:s.pos+p,m=new d.onnx.TypeProto.SparseTensor;s.pos<h;){var b=s.uint32();switch(b>>>3){case 1:{m.elemType=s.int32();break}case 2:{m.shape=d.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(b&7);break}}return m},i.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!l.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var p=d.onnx.TensorShapeProto.verify(s.shape);if(p)return"shape."+p}return null},i.fromObject=function(s){if(s instanceof d.onnx.TypeProto.SparseTensor)return s;var p=new d.onnx.TypeProto.SparseTensor;if(s.elemType!=null&&(p.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.SparseTensor.shape: object expected");p.shape=d.onnx.TensorShapeProto.fromObject(s.shape)}return p},i.toObject=function(s,p){p||(p={});var h={};return p.defaults&&(h.elemType=0,h.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(h.shape=d.onnx.TensorShapeProto.toObject(s.shape,p)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.SparseTensor"},i})(),o})(),c.OperatorSetIdProto=(function(){function o(r){if(r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.domain="",o.prototype.version=l.Long?l.Long.fromBits(0,0,!1):0,o.create=function(r){return new o(r)},o.encode=function(r,i){return i||(i=u.create()),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(10).string(r.domain),r.version!=null&&Object.hasOwnProperty.call(r,"version")&&i.uint32(16).int64(r.version),i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.OperatorSetIdProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.domain=r.string();break}case 2:{p.version=r.int64();break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){return typeof r!="object"||r===null?"object expected":r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain)?"domain: string expected":r.version!=null&&r.hasOwnProperty("version")&&!l.isInteger(r.version)&&!(r.version&&l.isInteger(r.version.low)&&l.isInteger(r.version.high))?"version: integer|Long expected":null},o.fromObject=function(r){if(r instanceof d.onnx.OperatorSetIdProto)return r;var i=new d.onnx.OperatorSetIdProto;return r.domain!=null&&(i.domain=String(r.domain)),r.version!=null&&(l.Long?(i.version=l.Long.fromValue(r.version)).unsigned=!1:typeof r.version=="string"?i.version=parseInt(r.version,10):typeof r.version=="number"?i.version=r.version:typeof r.version=="object"&&(i.version=new l.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber())),i},o.toObject=function(r,i){i||(i={});var s={};if(i.defaults)if(s.domain="",l.Long){var p=new l.Long(0,0,!1);s.version=i.longs===String?p.toString():i.longs===Number?p.toNumber():p}else s.version=i.longs===String?"0":0;return r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.version!=null&&r.hasOwnProperty("version")&&(typeof r.version=="number"?s.version=i.longs===String?String(r.version):r.version:s.version=i.longs===String?l.Long.prototype.toString.call(r.version):i.longs===Number?new l.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber():r.version),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.OperatorSetIdProto"},o})(),c.OperatorStatus=(function(){var o={},r=Object.create(o);return r[o[0]="EXPERIMENTAL"]=0,r[o[1]="STABLE"]=1,r})(),c.FunctionProto=(function(){function o(r){if(this.input=[],this.output=[],this.attribute=[],this.attributeProto=[],this.node=[],this.opsetImport=[],r)for(var i=Object.keys(r),s=0;s<i.length;++s)r[i[s]]!=null&&(this[i[s]]=r[i[s]])}return o.prototype.name="",o.prototype.input=l.emptyArray,o.prototype.output=l.emptyArray,o.prototype.attribute=l.emptyArray,o.prototype.attributeProto=l.emptyArray,o.prototype.node=l.emptyArray,o.prototype.docString="",o.prototype.opsetImport=l.emptyArray,o.prototype.domain="",o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=u.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.input!=null&&r.input.length)for(var s=0;s<r.input.length;++s)i.uint32(34).string(r.input[s]);if(r.output!=null&&r.output.length)for(var s=0;s<r.output.length;++s)i.uint32(42).string(r.output[s]);if(r.attribute!=null&&r.attribute.length)for(var s=0;s<r.attribute.length;++s)i.uint32(50).string(r.attribute[s]);if(r.node!=null&&r.node.length)for(var s=0;s<r.node.length;++s)d.onnx.NodeProto.encode(r.node[s],i.uint32(58).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(66).string(r.docString),r.opsetImport!=null&&r.opsetImport.length)for(var s=0;s<r.opsetImport.length;++s)d.onnx.OperatorSetIdProto.encode(r.opsetImport[s],i.uint32(74).fork()).ldelim();if(r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(82).string(r.domain),r.attributeProto!=null&&r.attributeProto.length)for(var s=0;s<r.attributeProto.length;++s)d.onnx.AttributeProto.encode(r.attributeProto[s],i.uint32(90).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof a||(r=a.create(r));for(var s=i===void 0?r.len:r.pos+i,p=new d.onnx.FunctionProto;r.pos<s;){var h=r.uint32();switch(h>>>3){case 1:{p.name=r.string();break}case 4:{p.input&&p.input.length||(p.input=[]),p.input.push(r.string());break}case 5:{p.output&&p.output.length||(p.output=[]),p.output.push(r.string());break}case 6:{p.attribute&&p.attribute.length||(p.attribute=[]),p.attribute.push(r.string());break}case 11:{p.attributeProto&&p.attributeProto.length||(p.attributeProto=[]),p.attributeProto.push(d.onnx.AttributeProto.decode(r,r.uint32()));break}case 7:{p.node&&p.node.length||(p.node=[]),p.node.push(d.onnx.NodeProto.decode(r,r.uint32()));break}case 8:{p.docString=r.string();break}case 9:{p.opsetImport&&p.opsetImport.length||(p.opsetImport=[]),p.opsetImport.push(d.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 10:{p.domain=r.string();break}default:r.skipType(h&7);break}}return p},o.decodeDelimited=function(r){return r instanceof a||(r=new a(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!l.isString(r.name))return"name: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i)if(!l.isString(r.input[i]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i)if(!l.isString(r.output[i]))return"output: string[] expected"}if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var i=0;i<r.attribute.length;++i)if(!l.isString(r.attribute[i]))return"attribute: string[] expected"}if(r.attributeProto!=null&&r.hasOwnProperty("attributeProto")){if(!Array.isArray(r.attributeProto))return"attributeProto: array expected";for(var i=0;i<r.attributeProto.length;++i){var s=d.onnx.AttributeProto.verify(r.attributeProto[i]);if(s)return"attributeProto."+s}}if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var i=0;i<r.node.length;++i){var s=d.onnx.NodeProto.verify(r.node[i]);if(s)return"node."+s}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!l.isString(r.docString))return"docString: string expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var i=0;i<r.opsetImport.length;++i){var s=d.onnx.OperatorSetIdProto.verify(r.opsetImport[i]);if(s)return"opsetImport."+s}}return r.domain!=null&&r.hasOwnProperty("domain")&&!l.isString(r.domain)?"domain: string expected":null},o.fromObject=function(r){if(r instanceof d.onnx.FunctionProto)return r;var i=new d.onnx.FunctionProto;if(r.name!=null&&(i.name=String(r.name)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.FunctionProto.input: array expected");i.input=[];for(var s=0;s<r.input.length;++s)i.input[s]=String(r.input[s])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.FunctionProto.output: array expected");i.output=[];for(var s=0;s<r.output.length;++s)i.output[s]=String(r.output[s])}if(r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.FunctionProto.attribute: array expected");i.attribute=[];for(var s=0;s<r.attribute.length;++s)i.attribute[s]=String(r.attribute[s])}if(r.attributeProto){if(!Array.isArray(r.attributeProto))throw TypeError(".onnx.FunctionProto.attributeProto: array expected");i.attributeProto=[];for(var s=0;s<r.attributeProto.length;++s){if(typeof r.attributeProto[s]!="object")throw TypeError(".onnx.FunctionProto.attributeProto: object expected");i.attributeProto[s]=d.onnx.AttributeProto.fromObject(r.attributeProto[s])}}if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.FunctionProto.node: array expected");i.node=[];for(var s=0;s<r.node.length;++s){if(typeof r.node[s]!="object")throw TypeError(".onnx.FunctionProto.node: object expected");i.node[s]=d.onnx.NodeProto.fromObject(r.node[s])}}if(r.docString!=null&&(i.docString=String(r.docString)),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.FunctionProto.opsetImport: array expected");i.opsetImport=[];for(var s=0;s<r.opsetImport.length;++s){if(typeof r.opsetImport[s]!="object")throw TypeError(".onnx.FunctionProto.opsetImport: object expected");i.opsetImport[s]=d.onnx.OperatorSetIdProto.fromObject(r.opsetImport[s])}}return r.domain!=null&&(i.domain=String(r.domain)),i},o.toObject=function(r,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.input=[],s.output=[],s.attribute=[],s.node=[],s.opsetImport=[],s.attributeProto=[]),i.defaults&&(s.name="",s.docString="",s.domain=""),r.name!=null&&r.hasOwnProperty("name")&&(s.name=r.name),r.input&&r.input.length){s.input=[];for(var p=0;p<r.input.length;++p)s.input[p]=r.input[p]}if(r.output&&r.output.length){s.output=[];for(var p=0;p<r.output.length;++p)s.output[p]=r.output[p]}if(r.attribute&&r.attribute.length){s.attribute=[];for(var p=0;p<r.attribute.length;++p)s.attribute[p]=r.attribute[p]}if(r.node&&r.node.length){s.node=[];for(var p=0;p<r.node.length;++p)s.node[p]=d.onnx.NodeProto.toObject(r.node[p],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(s.docString=r.docString),r.opsetImport&&r.opsetImport.length){s.opsetImport=[];for(var p=0;p<r.opsetImport.length;++p)s.opsetImport[p]=d.onnx.OperatorSetIdProto.toObject(r.opsetImport[p],i)}if(r.domain!=null&&r.hasOwnProperty("domain")&&(s.domain=r.domain),r.attributeProto&&r.attributeProto.length){s.attributeProto=[];for(var p=0;p<r.attributeProto.length;++p)s.attributeProto[p]=d.onnx.AttributeProto.toObject(r.attributeProto[p],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.FunctionProto"},o})(),c})(),t.exports=d});function fo(e,t){if(!e)throw new Error(typeof t=="string"?t:t())}function vu(e){return new TextDecoder().decode(e)}var Be,ii,yp,Lt,E0,lt,Bt,he,xu,mo,gi,bi,ke=C(()=>{"use strict";By(),Be=ce(wi()),Sn(),ii=class{static arraysEqual(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}},yp=class{static preprocessInputShapes(e,t){let n=e.length===1?[1,e[0]]:e,a=t.length===1?[t[0],1]:t;return[n,a]}static postprocessOutputShape(e,t,n){t===1&&e.splice(e.length-2,1),n===1&&e.pop()}static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Lt=class oi{static calcShape(t,n,a=!1){let u=t.length,l=n.length;if(u===0)return n;if(l===0)return t;let d=Math.max(t.length,n.length),c=new Array(d);if(a){if(u<2||l<2)return;let o=yp.calcMatMulShape([t[u-2],t[u-1]],[n[l-2],n[l-1]]);if(o===void 0)return;[c[d-2],c[d-1]]=o}for(let o=a?3:1;o<=d;o++){let r=u-o<0?1:t[u-o],i=l-o<0?1:n[l-o];if(r!==i&&r>1&&i>1)return;c[d-o]=Math.max(r,i)}return c}static index(t,n){let a=new Array(n.length);return oi.fillIndex(t,n,a),a}static fillIndex(t,n,a){let u=t.length-n.length;for(let l=0;l<n.length;l++)a[l]=t[u+l]%n[l]}static calc(t,n,a,u,l){let d=oi.calcShape(t.dims,n.dims);if(d){if(u&&!he.areEqual(d,t.dims))return;let c=he.size(d),o=u?t:new ct(d,l||t.type);if(d.length===0)o.set([],a(t.get([]),n.get([])));else{let r=new Array(d.length),i=new Array(t.dims.length),s=new Array(n.dims.length),p=0,h=0,m=!1,b=!1;t.dims.length===0&&(p=t.get([]),m=!0),n.dims.length===0&&(h=n.get([]),b=!0);let x;for(let $=0;$<c;$++){x=$;for(let _=d.length-1;_>=0;_--)r[_]=x%d[_],x=Math.floor(x/d[_]);m||(oi.fillIndex(r,t.dims,i),p=t.get(i)),b||(oi.fillIndex(r,n.dims,s),h=n.get(s)),o.set(r,a(p,h))}}return o}}static isValidBroadcast(t,n){let a=t.length,u=n.length;if(a>u)return!1;for(let l=1;l<=a;l++)if(t[a-l]!==1&&t[a-l]!==n[u-l])return!1;return!0}static getBroadcastDims(t,n){let a=t.length,u=[];for(let l=0;l<a;l++){let d=a-1-l,c=t[d]||1;(n[n.length-1-l]||1)>1&&c===1&&u.unshift(d)}return u}},E0=class{static getShapeOfGemmResult(e,t,n,a,u){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let l,d,c;t?(l=e[1],d=e[0]):(l=e[0],d=e[1]);let o=-1;if(a?(c=n[0],o=1):(c=n[1],o=0),n[o]!==d)throw new Error("dimension mismatch");if(l<=0||c<=0||d<=0)throw new Error("invalid shape specified");if(u&&!Lt.isValidBroadcast(u,[l,c]))throw new Error("gemm: invalid bias shape for broadcast");return[l,c,d]}},lt=class $u{static tensorDataTypeFromProto(t){switch(t){case Be.onnx.TensorProto.DataType.INT8:return"int8";case Be.onnx.TensorProto.DataType.UINT8:return"uint8";case Be.onnx.TensorProto.DataType.BOOL:return"bool";case Be.onnx.TensorProto.DataType.INT16:return"int16";case Be.onnx.TensorProto.DataType.UINT16:return"uint16";case Be.onnx.TensorProto.DataType.INT32:return"int32";case Be.onnx.TensorProto.DataType.UINT32:return"uint32";case Be.onnx.TensorProto.DataType.FLOAT:return"float32";case Be.onnx.TensorProto.DataType.DOUBLE:return"float64";case Be.onnx.TensorProto.DataType.STRING:return"string";case Be.onnx.TensorProto.DataType.INT64:return"int32";case Be.onnx.TensorProto.DataType.UINT64:return"uint32";default:throw new Error(`unsupported data type: ${Be.onnx.TensorProto.DataType[t]}`)}}static tensorDataTypeStringToEnum(t){switch(t){case"int8":return Be.onnx.TensorProto.DataType.INT8;case"uint8":return Be.onnx.TensorProto.DataType.UINT8;case"bool":return Be.onnx.TensorProto.DataType.BOOL;case"int16":return Be.onnx.TensorProto.DataType.INT16;case"uint16":return Be.onnx.TensorProto.DataType.UINT16;case"int32":return Be.onnx.TensorProto.DataType.INT32;case"uint32":return Be.onnx.TensorProto.DataType.UINT32;case"float32":return Be.onnx.TensorProto.DataType.FLOAT;case"float64":return Be.onnx.TensorProto.DataType.DOUBLE;case"string":return Be.onnx.TensorProto.DataType.STRING;case"int64":return Be.onnx.TensorProto.DataType.INT64;case"uint64":return Be.onnx.TensorProto.DataType.UINT64;default:throw new Error(`unsupported data type: ${t}`)}}static tensorDimsFromProto(t){return t.map(n=>Qr.isLong(n)?n.toNumber():n)}static tensorValueTypeFromProto(t){return{tensorType:$u.tensorDataTypeFromProto(t.elemType),shape:{dims:$u.tensorDimsFromProto(t.shape.dim.map(n=>n.dimValue))}}}static tensorDimsFromORTFormat(t){let n=[];for(let a=0;a<t.dimsLength();a++)n.push(Bt.longToNumber(t.dims(a)));return n}static tensorAttributesFromORTFormat(t){let n=[];for(let a=0;a<t.attributesLength();a++)n.push(t.attributes(a));return n}},Bt=class{static longToNumber(e){return Qr.isLong(e)?e.toNumber():typeof e=="bigint"?Number(e):e}static isLong(e){return Qr.isLong(e)||typeof e=="bigint"}},he=class cr{static size(t){return cr.getSizeFromDimensionRange(t,0,t.length)}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return cr.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return cr.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,a){let u=1;for(let l=n;l<a;l++){if(t[l]<=0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains 0 or negative values in them.");u*=t[l]}return u}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let a=new Array(n);a[n-1]=1,a[n-2]=t[n-1];for(let u=n-3;u>=0;--u)a[u]=a[u+1]*t[u+1];return a}static transpose(t){return t.slice().reverse()}static indicesToOffset(t,n,a){a===void 0&&(a=t.length);let u=0;for(let l=0;l<a;++l)u+=n[l]*t[l];return u}static offsetToIndices(t,n){let a=n.length;if(a===0)return[];if(a===1)return[t*n[0]];let u=new Array(n.length);for(let l=0;l<u.length-1;++l)u[l]=Math.floor(t/n[l]),t-=u[l]*n[l];return u[u.length-1]=t,u}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(a=>this.normalizeAxis(a,n))}static incrementIndex(t,n,a){if(n.length===0||t.length===0)throw new Error("Index incrementing unsupported for scalar Tensor");if(a===void 0)a=n.length;else if(a<=0||a>n.length)throw new Error("Incorrect axis to increment on");for(let u=a-1;u>=0&&(t[u]++,!(t[u]<n[u]));--u)t[u]=0}static calculateReshapedDims(t,n){if(n.length===0){if(t.length===0||cr.size(t)===1)return[];throw new Error("cannot reshape to a scalar Tensor")}let a=n.length,u=new Array(a),l=-1,d=1;for(let o=0;o<a;o++){if(n[o]<-1)throw new Error("a dimension in shape hints cannot be less than -1");if(n[o]===-1){if(l!==-1)throw new Error("at most one dimension in shape hints can be -1");l=o}else{if(n[o]===0){if(o>=t.length)throw new Error("the dimension with value zero exceeds the dimension size of the input tensor");u[o]=t[o]}else u[o]=n[o];d*=u[o]}}let c=cr.size(t);if(l!==-1){if(c%d!==0)throw new Error(`the input tensor cannot be reshaped to the requested shape. Input shape: [${t}] Output shape: [${n}]`);u[l]=c/d}else if(d!==c)throw new Error("reshapedDims and originalDims don't have matching sizes");return u}static sortBasedOnPerm(t,n){return n?n.map(a=>t[a]):t.slice().reverse()}static padShape(t,n){let a=t.length;return t.map((u,l)=>u+n[l]+n[l+a])}static areEqual(t,n){return t.length!==n.length?!1:t.every((a,u)=>a===n[u])}static validateDimsAndCalcSize(t){if(t.length>6)throw new TypeError("Only rank 0 to 6 is supported for tensor shape.");let n=1;for(let a of t){if(!Number.isInteger(a))throw new TypeError(`Invalid shape: ${a} is not an integer`);if(a<0||a>2147483647)throw new TypeError(`Invalid shape: length ${a} is not allowed`);n*=a}return n}static flattenShape(t,n){n<0&&(n+=t.length);let a=t.reduce((l,d)=>l*d,1),u=t.slice(n).reduce((l,d)=>l*d,1);return[a/u,u]}static squeezeShape(t,n){let a=new Array;n=cr.normalizeAxes(n,t.length);for(let u=0;u<t.length;u++){let l=n.indexOf(u)>=0;if(l&&t[u]!==1)throw new Error("squeeze an axis of size different than 1");(n.length===0&&t[u]>1||n.length>0&&!l)&&a.push(t[u])}return a}static unsqueezeShape(t,n){let a=new Array(t.length+n.length);a.fill(0);for(let l=0;l<n.length;l++){let d=cr.normalizeAxis(n[l],a.length);if(d>=a.length)throw new Error("'axes' has an out of range axis");if(a[d]!==0)throw new Error("'axes' has a duplicate axis");a[d]=1}let u=0;for(let l=0;l<a.length;l++)a[l]===0&&(a[l]=t[u++]);if(u!==t.length)throw new Error("the unsqueezed dimension could not be established");return a}},xu=class A0{static splitShape(t,n,a,u){if(a.length===0){if(!u)throw new Error("need to know number of outputs when the 'split' attribute is not specified");A0.determineSplit(t[n],u,a)}let l=[],d=[0];for(let c=0;c<a.length;++c){c!==0&&d.push(d[c-1]+a[c-1]);let o=t.slice();o[n]=a[c],l.push(o)}return[l,d]}static determineSplit(t,n,a){if(t%n!==0)throw new Error("cannot split tensor to equal sized parts");for(let u=0;u<n;++u)a.push(t/n)}},mo=class pr{static adjustPoolAttributes(t,n,a,u,l,d){if(!t&&a.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let c=0;c<n.length-2;c++)c>=a.length?a.push(n[c+2]):a[c]=n[c+2];for(let c=0;c<a.length;c++)if(c<u.length){if(u[c]<0)throw new Error("strides should be greater than or equal to 1")}else u.push(1);for(let c=0;c<a.length;c++)if(c<l.length){if(l[c]<0)throw new Error("dilations should be greater than or equal to 1")}else l.push(1);for(let c=0;c<a.length*2;c++)if(c<d.length){if(d[c]<0)throw new Error("pad should be greater than or equal to 1")}else d.push(0);for(let c=0;c<a.length;c++){if(a[c]<=0)throw new Error("kernel shapes need to be greater than 0");if(d[c]>=a[c]||d[c+a.length]>=a[c])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,a,u,l,d){if(d){if(l.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(u.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let c=0;c<t.length-2;c++)pr.adjustPadAndReturnShape(t[c+2],n[c],a[c],u[c],l,c,c+t.length-2,d)}}static computePoolOutputShape(t,n,a,u,l,d,c,o=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let r=[n[0],n[1]];return pr.computeShapeHelper(t,n,r,a,u,l,d,c,o),r}static computeConvOutputShape(t,n,a,u,l,d,c){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let o=[t[0],n[0]];return pr.computeShapeHelper(!1,t,o,a,u,l,d,c),o}static computeShapeHelper(t,n,a,u,l,d,c,o,r=0){if(t)for(let i=0;i<n.length-2;i++)a.push(1);else for(let i=0;i<n.length-2;i++)a.push(pr.adjustPadAndReturnShape(n[i+2],u[i],l[i],d[i],c,i,i+n.length-2,o,r))}static computeOutputSize(t,n,a,u,l){let d=Math.floor(t/n)+1;return l===1&&(d=Math.ceil(t/n)+1,(d-1)*n>=a+u&&(d-=1)),d}static adjustPadAndReturnShape(t,n,a,u,l,d,c,o,r=0){let i=a*(u-1)+1;if(o&&o!=="NOTSET")switch(o){case"VALID":return l[d]=0,l[c]=0,pr.computeOutputSize(t-i,n,t,0,r);case"SAME_LOWER":case"SAME_UPPER":if(a!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let s=(Math.floor((t+n-1)/n)-1)*n+u-t;return l[d]=Math.floor(o==="SAME_LOWER"?(s+1)/2:s/2),l[c]=s-l[d],pr.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}default:throw new Error("Unsupported AutoPad type")}else return pr.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}},gi=-34028234663852886e22,bi=34028234663852886e22});function tS(e){switch(e){case"bool":case"int8":case"uint8":return 1;case"int16":case"uint16":return 2;case"int32":case"uint32":case"float32":return 4;case"float64":return 8;default:throw new Error(`cannot calculate sizeof() on type ${e}`)}}function _p(e){switch(e){case ge.onnx.TensorProto.DataType.UINT8:case ge.onnx.TensorProto.DataType.INT8:case ge.onnx.TensorProto.DataType.BOOL:return 1;case ge.onnx.TensorProto.DataType.UINT16:case ge.onnx.TensorProto.DataType.INT16:return 2;case ge.onnx.TensorProto.DataType.FLOAT:case ge.onnx.TensorProto.DataType.INT32:case ge.onnx.TensorProto.DataType.UINT32:return 4;case ge.onnx.TensorProto.DataType.INT64:case ge.onnx.TensorProto.DataType.DOUBLE:case ge.onnx.TensorProto.DataType.UINT64:return 8;default:throw new Error(`cannot calculate sizeof() on type ${ge.onnx.TensorProto.DataType[e]}`)}}function rS(e,t){return new(P0(t))(e)}function P0(e){switch(e){case"bool":case"uint8":return Uint8Array;case"int8":return Int8Array;case"int16":return Int16Array;case"uint16":return Uint16Array;case"int32":return Int32Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"float32":return Float32Array;case"float64":return Float64Array;default:throw new Error("unspecified error")}}function Tu(e,t){if(t===ge.onnx.TensorProto.DataType.INT64||t===uo.TensorDataType.INT64){if(e.greaterThanOrEqual(2147483648)||e.lessThan(-2147483648))throw new TypeError("int64 is not supported")}else if(t===ge.onnx.TensorProto.DataType.UINT32||t===uo.TensorDataType.UINT32||t===ge.onnx.TensorProto.DataType.UINT64||t===uo.TensorDataType.UINT64){if(e.greaterThanOrEqual(4294967296)||e.lessThan(0))throw new TypeError("uint64 is not supported")}else throw new TypeError(`not a LONG type: ${ge.onnx.TensorProto.DataType[t]}`);return e.toNumber()}function wp(e,t,n){switch(t){case ge.onnx.TensorProto.DataType.BOOL:case ge.onnx.TensorProto.DataType.UINT8:return e.getUint8(n);case ge.onnx.TensorProto.DataType.INT8:return e.getInt8(n);case ge.onnx.TensorProto.DataType.UINT16:return e.getUint16(n,!0);case ge.onnx.TensorProto.DataType.INT16:return e.getInt16(n,!0);case ge.onnx.TensorProto.DataType.FLOAT:return e.getFloat32(n,!0);case ge.onnx.TensorProto.DataType.INT32:return e.getInt32(n,!0);case ge.onnx.TensorProto.DataType.UINT32:return e.getUint32(n,!0);case ge.onnx.TensorProto.DataType.INT64:return Tu(Qr.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!1),t);case ge.onnx.TensorProto.DataType.DOUBLE:return e.getFloat64(n,!0);case ge.onnx.TensorProto.DataType.UINT64:return Tu(Qr.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!0),t);default:throw new Error(`cannot read from DataView for type ${ge.onnx.TensorProto.DataType[t]}`)}}var vp,ge,ct,Sn=C(()=>{"use strict";vp=ce(oI()),By(),Ao(),ge=ce(wi()),ke(),ct=class lo{constructor(t,n,a,u,l,d=vp.Guid.create()){this.dims=t,this.type=n,this.dataProvider=a,this.asyncDataProvider=u,this.cache=l,this.dataId=d,this.size=he.validateDimsAndCalcSize(t);let c=this.size,o=a===void 0&&u===void 0&&l===void 0;if(l!==void 0&&l.length!==c)throw new RangeError("Input dims doesn't match data length.");if(n==="string"){if(l!==void 0&&(!Array.isArray(l)||!l.every(r=>typeof r=="string")))throw new TypeError("cache should be a string array");o&&(this.cache=new Array(c))}else{if(l!==void 0){let r=P0(n);if(!(l instanceof r))throw new TypeError(`cache should be type ${r.name}`)}if(o){let r=new ArrayBuffer(c*tS(n));this.cache=rS(r,n)}}}get data(){if(this.cache===void 0){let t=this.dataProvider(this.dataId);if(t.length!==this.size)throw new Error("Length of data provided by the Data Provider is inconsistent with the dims of this Tensor.");this.cache=t}return this.cache}get stringData(){if(this.type!=="string")throw new TypeError("data type is not string");return this.data}get integerData(){switch(this.type){case"uint8":case"int8":case"uint16":case"int16":case"int32":case"uint32":case"bool":return this.data;default:throw new TypeError("data type is not integer (uint8, int8, uint16, int16, int32, uint32, bool)")}}get floatData(){switch(this.type){case"float32":case"float64":return this.data;default:throw new TypeError("data type is not float (float32, float64)")}}get numberData(){if(this.type!=="string")return this.data;throw new TypeError("type cannot be non-number (string)")}get(t){return this.data[he.indicesToOffset(t,this.strides)]}set(t,n){this.data[he.indicesToOffset(t,this.strides)]=n}async getData(){return this.cache===void 0&&(this.cache=await this.asyncDataProvider(this.dataId)),this.cache}get strides(){return this._strides||(this._strides=he.computeStrides(this.dims)),this._strides}static fromProto(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=lt.tensorDataTypeFromProto(t.dataType),a=lt.tensorDimsFromProto(t.dims),u=new lo(a,n);if(n==="string")t.stringData.forEach((l,d)=>{u.data[d]=vu(l)});else if(t.rawData&&typeof t.rawData.byteLength=="number"&&t.rawData.byteLength>0){let l=u.data,d=new DataView(t.rawData.buffer,t.rawData.byteOffset,t.rawData.byteLength),c=_p(t.dataType),o=t.rawData.byteLength/c;if(t.rawData.byteLength%c!==0)throw new Error("invalid buffer length");if(l.length!==o)throw new Error("buffer length mismatch");for(let r=0;r<o;r++){let i=wp(d,t.dataType,r*c);l[r]=i}}else{let l;switch(t.dataType){case ge.onnx.TensorProto.DataType.FLOAT:l=t.floatData;break;case ge.onnx.TensorProto.DataType.INT32:case ge.onnx.TensorProto.DataType.INT16:case ge.onnx.TensorProto.DataType.UINT16:case ge.onnx.TensorProto.DataType.INT8:case ge.onnx.TensorProto.DataType.UINT8:case ge.onnx.TensorProto.DataType.BOOL:l=t.int32Data;break;case ge.onnx.TensorProto.DataType.INT64:l=t.int64Data;break;case ge.onnx.TensorProto.DataType.DOUBLE:l=t.doubleData;break;case ge.onnx.TensorProto.DataType.UINT32:case ge.onnx.TensorProto.DataType.UINT64:l=t.uint64Data;break;default:throw new Error("unspecific error")}if(l==null)throw new Error("failed to populate data from a tensorproto value");let d=u.data;if(d.length!==l.length)throw new Error("array length mismatch");for(let c=0;c<l.length;c++){let o=l[c];Qr.isLong(o)?d[c]=Tu(o,t.dataType):d[c]=o}}return u}static fromData(t,n,a){return new lo(n,a,void 0,void 0,t)}static fromOrtTensor(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=lt.tensorDimsFromORTFormat(t),a=lt.tensorDataTypeFromProto(t.dataType()),u=new lo(n,a);if(a==="string")for(let l=0;l<t.stringDataLength();l++)u.data[l]=t.stringData(l);else if(t.rawDataArray()&&typeof t.rawDataLength()=="number"&&t.rawDataLength()>0){let l=u.data,d=new DataView(t.rawDataArray().buffer,t.rawDataArray().byteOffset,t.rawDataLength()),c=_p(t.dataType()),o=t.rawDataLength()/c;if(t.rawDataLength()%c!==0)throw new Error("invalid buffer length");if(l.length!==o)throw new Error("buffer length mismatch");for(let r=0;r<o;r++){let i=wp(d,t.dataType(),r*c);l[r]=i}}return u}}});function Te(e){return e===1?k0:D0}function nS(e){let t=Te(e);return`${t.version}
      precision highp float;
      ${t.attribute} vec3 position;
      ${t.attribute} vec2 textureCoord;

      ${t.varyingVertex} vec2 TexCoords;

      void main()
      {
          gl_Position = vec4(position, 1.0);
          TexCoords = textureCoord;
      }`}function iS(e){let t=Te(e);return`${t.version}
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

    `}function oS(e,t){let n=Te(e);return`
  void main() {
    int indices[${t}];
    toVec(TexCoords, indices);
    vec4 result = vec4(process(indices));
    ${n.output} = result;
  }
  `}var k0,D0,qe=C(()=>{"use strict";k0={version:"",attribute:"attribute",varyingVertex:"varying",varyingFrag:"varying",texture2D:"texture2D",output:"gl_FragColor",outputDeclaration:""},D0={version:"#version 300 es",attribute:"in",varyingVertex:"out",varyingFrag:"in",texture2D:"texture",output:"outputColor",outputDeclaration:"out vec4 outputColor;"}}),Se=C(()=>{"use strict"});async function xp(e,t=a=>0,n){return new Promise((a,u)=>{let l=0,d=()=>{if(e()){a();return}l++;let c=t(l);if(n!=null&&l>=n){u();return}setTimeout(d,c)};d()})}function Na(e){return fo(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)}function aS(e){return fo(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)+"AtOutCoords"}function Un(e,t){let n=JSON.parse(JSON.stringify(e));return n=t,n}function Vn(e,t){return t.map(n=>e[n]).join(", ")}function mr(e){if(e<=1)return"int";if(e===2)return"ivec2";if(e===3)return"ivec3";if(e===4)return"ivec4";if(e===5)return"ivec5";if(e===6)return"ivec6";throw Error(`GPU for rank ${e} is not yet supported`)}function xn(e=6){return["x","y","z","w","u","v"].slice(0,e)}var Xt=C(()=>{"use strict";ke()});function sS(e,t){return xn(t).map(n=>`${e}.${n}`)}function pl(e,t){return t===1?[e]:sS(e,t)}function vi(){return`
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
  `}var On=C(()=>{"use strict";Xt()});function uS(e,t,n){if(e===0)return"false";if(e===1)return`rc > ${t[0]}`;let a="";for(let u=e-2;u<e;u++)a+=`${n[u]} >= ${t[u-e+2]}`,u<e-1&&(a+="||");return a}function lS(e,t){let n=e.length;if(n===0)return"getA(), 0, 0, 0";if(n===1)return`getA(rc),
            rc + 1 >= ${e[0]} ? 0. : getA(rc + 1),
            0, 0`;let a="r, c",u="r, cp1",l="rp1, c",d="rp1, cp1",c="";if(n>2)for(let o=0;o<n-2;++o)c=c+`${t[o]},`;return`getA(${c}${a}),
          rEdge ? 0. : getA(${c}${l}),
          cEdge ? 0. : getA(${c}${u}),
          rEdge || cEdge ? 0. : getA(${c}${d})`}function dS(e,t,n,a){return e===0||e===1?"":`
    int r = ${t[e-2]};
    int c = ${t[e-1]};
    int rp1 = ${t[e-2]} + 1;
    int cp1 = ${t[e-1]} + 1;
    bool rEdge = rp1 >= ${a};
    bool cEdge = cp1 >= ${n};
    `}var za,$p,C0,cS=C(()=>{"use strict";qe(),Se(),Xt(),On(),za={name:"pack",inputNames:["A"],inputTypes:[1]},$p=(e,t)=>{let n=Te(e.session.backend.glContext.version),a=t.dims,u=a.length,l=t.dims.length,d=mr(l),c=pl("rc",l),o=dS(l,c,a[a.length-2],a[a.length-1]),r;u===0?r=[1,1]:u===1?r=[a[0],1]:r=[a[l-1],a[l-2]];let i=uS(l,r,c),s=lS(a,c),p=`
        void main() {
          ${d} rc = getOutputCoords();

          if(${i}) {
            ${n.output} = vec4(0);
          } else {
            ${o}

            ${n.output} = vec4(${s});
          }
        }
      `;return{...za,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:2},shaderSource:p}},C0=(e,t)=>({...za,get:()=>$p(e,t)})});function Tp(e){if(e.length===0)return[1,1,1];let t=1;for(let n=0;n<e.length-2;++n)t*=e[n];return[t,e.length>1?e[e.length-2]:1,e[e.length-1]]}function pS(e,t){let n=!1;return e.length===0||t.length===0?n=!0:e.length<2||t.length<2?n=e[e.length-1]===t[t.length-1]:n=e[e.length-1]===t[t.length-1]&&e[e.length-2]===t[t.length-2],n}function hS(e){let t=he.computeStrides(e),n=["b","r","c"],a="index";return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t.map((u,l)=>{let d=`int ${n[l]} = ${a} / ${u}`,c=l===t.length-1?`int ${n[l+1]} = ${a} - ${n[l]} * ${u}`:`index -= ${n[l]} * ${u}`;return`${d}; ${c};`}).join("")}
      return ivec3(b, r, c);
    }
  `}function fS(e){let t=he.computeStrides(e);return`
  int getFlattenedIndex(ivec3 coords) {
    // reverse y, z order
    return coords.x * ${t[0]} + coords.z * ${t[1]} + coords.y;
  }
`}var Ip,Sp,N0,mS=C(()=>{"use strict";ke(),qe(),Se(),On(),Ip=e=>({name:"Reshape (packed)",inputTypes:[2],inputNames:["A"],cacheHint:`${e}`}),Sp=(e,t,n,a)=>{let u=t.dims,l=a,d="";for(let r=0;r<4;r++){let i="";switch(r){case 0:i="outputCoords = rc;";break;case 1:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z);";break;case 2:i="outputCoords = ivec3(rc.x, rc.y, rc.z+1);";break;case 3:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z+1);";break;default:throw new Error}d+=`
        ${i}
        ${r>0?"if(outputCoords.y < rows && outputCoords.z < cols){":""}
          int flattenedIndex = getFlattenedIndex(outputCoords);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flattenedIndex);
          vec2 innerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${r}] = getChannel(getA(inputRC.x, inputRC.y, inputRC.z), innerDims);

        ${r>0?"}":""}
      `}let c=Te(e.session.backend.glContext.version),o=`
      ${hS(u)}
      ${fS(l)}
      ${vi()}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.0);

        ivec3 outputCoords;
        int rows = ${l[2]};
        int cols = ${l[1]};

        ${d}
        ${c.output} = result;
      }
    `;return{...n,output:{dims:l,type:t.type,textureType:2},shaderSource:o,hasMain:!0}},N0=(e,t,n)=>{let a=Ip(n);return{...a,get:()=>Sp(e,t,a,n)}}}),Iu,gS=C(()=>{"use strict";qe(),Se(),Iu=(e,t)=>{let n=t.shape,a=Te(e.session.backend.glContext.version),u=`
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
      float value = ${a.texture2D}(X,TexCoords).r;
      ${a.output} = encodeAsUint8(value);
    }`,l={name:"Uint8Encode",inputTypes:[0],inputNames:["X"],output:{dims:n,type:t.tensor.type,textureType:3},shaderSource:u,hasMain:!0};return e.executeProgram(l,[t.tensor])}});function bS(e,t){if(e===1)return"rc";let n="";for(let a=0;a<e;a++)n+=t[a],a<e-1&&(n+=",");return n}var Ra,Op,z0,yS=C(()=>{"use strict";qe(),Se(),Xt(),On(),Ra={name:"unpack",inputNames:["A"],inputTypes:[2]},Op=(e,t)=>{let n=t.dims.length,a=pl("rc",n),u=a.slice(-2),l=mr(n),d=vi(),c=t.dims.length===0?"":bS(n,a),o=n<=1?"rc":`vec2(${u.join(",")})`,r=Te(e.session.backend.glContext.version),i=`
    ${d}
    void main() {
      ${l} rc = getOutputCoords();

       // Sample the texture with the coords to get the rgba channel value.
       vec4 packedInput = getA(${c});

       ${r.output} = vec4(getChannel(packedInput, ${o}), 0, 0, 0);
     }
   `;return{...Ra,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:i}},z0=(e,t)=>({...Ra,get:()=>Op(e,t)})}),R0,Su,M0,go=C(()=>{"use strict";kt(),R0=class{constructor(e,t=1){if(t===1)this.internalFormat=e.R32F,this.format=e.RED,this.textureType=e.FLOAT,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA32F,this.format=e.RGBA,this.textureType=e.FLOAT,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){let n,a;return e.constructor!==Float32Array&&(We.warning("Encoder","data was not of type Float32; creating new Float32Array"),a=new Float32Array(e)),t*this.channelSize>e.length?(We.warning("Encoder","Source data too small. Allocating larger array"),a=e,n=this.allocate(t*this.channelSize),a.forEach((u,l)=>n[l]=u)):(a=e,n=a),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,a)=>a%4===0).subarray(0,t):e.subarray(0,t)}},Su=class{constructor(e,t=1,n){if(t!==1&&t!==4)throw new Error(`Invalid number of channels: ${t}`);this.internalFormat=e.RGBA,this.format=e.RGBA,this.channelSize=t,this.textureType=n||e.FLOAT}encode(e,t){let n=e;return this.channelSize===1&&(We.verbose("Encoder","Exploding into a larger array"),n=this.allocate(t),e.forEach((a,u)=>n[u*4]=a)),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,a)=>a%4===0).subarray(0,t):e.subarray(0,t)}},M0=class{constructor(e,t=1){if(this.channelSize=4,t===1)this.internalFormat=e.ALPHA,this.format=e.ALPHA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA,this.format=e.RGBA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}allocate(e){return new Uint8Array(e*this.channelSize)}decode(e,t){if(e instanceof Uint8Array)return e.subarray(0,t);throw new Error(`Invalid array type: ${e.constructor}`)}}}),pi,B0,Ou,_S=C(()=>{"use strict";ke(),Se(),pi=(e,t,n)=>{let a=n===0||n===1?1:4,u=n===2,l=n===1||n===2,d=n===4?t.length-1:void 0,c=n===4?t.map((o,r)=>r===t.length-1?o*4:o):void 0;return Ou(e,t,a,c,{isPacked:u,reverseWH:l,breakAxis:d})},B0=(e,t,n)=>{let a=pi(e,t,n);return[a.width,a.height]},Ou=(e,t,n=1,a,u)=>{let l=!!(u&&u.isPacked),[d,c]=e.computeTextureWH(l&&a||t,u),o=t.length,r=t.slice(0);if(o===0&&(r=[1]),n===1)a=t;else if(l){if(n!==4)throw new Error("a packed texture must be 4-channel");a=t,o>0&&(r[o-1]=Math.ceil(r[o-1]/2)),o>1&&(r[o-2]=Math.ceil(r[o-2]/2))}else if(!a)throw new Error("Unpacked shape is needed when using channels > 1");return{width:d,height:c,channels:n,isPacked:l,shape:r,strides:he.computeStrides(r),unpackedShape:a,reversedWH:u&&u.reverseWH}}}),Ep,F0,wS=C(()=>{"use strict";kt(),Sn(),ke(),cS(),mS(),gS(),yS(),go(),_S(),Se(),Ep=(e,t)=>{let n=t.map(u=>`${u.unpackedShape.join(",")};${u.width}x${u.height}`).join("_"),a=e.name;return e.cacheHint&&(a+="["+e.cacheHint+"]"),a+=":"+n,a},F0=class{constructor(e){this.session=e,this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map}calculateTextureWidthAndHeight(e,t){return B0(this.session.layoutStrategy,e,t)}executeProgram(e,t){if(t.length<e.inputNames.length)throw new Error(`Input size mustn't be less than ${e.inputNames.length}.`);if(e.inputNames.length!==e.inputTypes.length)throw new Error("input names size does not match input types");let n=[];for(let o=0;o<e.inputNames.length;++o)n[o]=this.getOrCreateTextureData(t[o],e.inputTypes[o]);let a=Ep(e,n),u=this.session.programManager.getArtifact(a),l=u?u.programInfo:typeof e.get=="function"?e.get():e,d=pi(this.session.layoutStrategy,l.output.dims,l.output.textureType),c=this.createTextureData(d,l.output.type);return u||(u=this.session.programManager.build(l,n,c),this.session.programManager.setArtifact(a,u)),this.runProgram(u,n,c),c}run(e,t){return this.executeProgram(e,t).tensor}runProgram(e,t,n){for(let a=0;a<t.length;++a)if(!!t[a].isPacked!=(e.programInfo.inputTypes[a]===2))throw new Error(`input[${a}] property packed inconsistent`);if(!!n.isPacked!=(e.programInfo.output.textureType===2))throw new Error("output property packed inconsistent");this.session.programManager.run(e,t,n)}getOrCreateTextureData(e,t){let n=this.getTextureData(e.dataId,t===2);if(!n&&(n=this.getTextureData(e.dataId,t!==2),n))return t===2?this.pack(n):this.unpack(n);if(!n){let a=pi(this.session.layoutStrategy,e.dims,t);if(t===4){let u=e.dims;if(u.length===4){let l=[u[0],Math.ceil(u[1]*u[2]*u[3]/4)],d=pi(this.session.layoutStrategy,l,t),c=e.numberData;if(u[1]*u[2]*u[3]%4!==0){let o=u[0],r=u[1]*u[2]*u[3],i=Math.ceil(r*1/4)*4,s=o*i;c=new Float32Array(s);for(let p=0;p<o;++p){let h=p*r,m=p*i+p%1*r;c.set(e.numberData.subarray(h,h+r),m)}}return this.createTextureData(d,e.type,c,e,1)}}if(t===2){let u=Ou(this.session.layoutStrategy,e.dims,1,[],{reverseWH:!0}),l=this.createTextureData(u,e.type,e.numberData,e,1);n=this.pack(l)}else n=this.createTextureData(a,e.type,e.numberData,e,1)}return n}createTextureDataFromLayoutBindTensor(e,t,n,a){return this.createTextureData(e,t,n,a,1)}createTextureData(e,t,n,a,u){We.verbose("InferenceHandler",`Creating TextureData: layout:[${JSON.stringify(e)}]`);let l=this.session.textureManager.createTextureFromLayout(t,e,n,u);return this.createTextureDataFromTexture(e,t,l,a)}reshapeUnpacked(e,t){let n=this.getOrCreateTextureData(e,0),a={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:he.computeStrides(t),unpackedShape:t};return this.createTextureDataFromTexture(a,e.type,n.texture).tensor}reshapePacked(e,t){let n=this.getOrCreateTextureData(e,2);if(pS(e.dims,t)){let c={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:he.computeStrides(t),unpackedShape:t,isPacked:!0};return this.createTextureDataFromTexture(c,e.type,n.texture).tensor}let a=Tp(e.dims),u=Tp(t),l=this.reshapePacked(e,a),d=this.run(N0(this,l,u),[l]);return this.reshapePacked(d,t)}cast(e,t){let n=this.getOrCreateTextureData(e,0);return this.createTextureDataFromTexture(n,t,n.texture).tensor}createTextureDataFromTexture(e,t,n,a,u){let l={...e,tensor:a||new ct(e.unpackedShape,t,d=>this.readTexture(l),async d=>this.readTextureAsync(l),void 0,u),texture:n};return this.setTextureData(l.tensor.dataId,l,e.isPacked),l}getTextureData(e,t=!1){return this.session.isInitializer(e)?this.session.getTextureData(e,t):t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){this.session.isInitializer(e)?this.session.setTextureData(e,t,n):(n?this.packedTextureDataCache:this.unpackedTextureDataCache).set(e,t)}isTextureLayoutCached(e,t=!1){return!!this.getTextureData(e.dataId,t)}dispose(){this.session.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.unpackedTextureDataCache=new Map}readTexture(e){return e.isPacked?this.readTexture(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTexture(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(Iu(this,e))}async readTextureAsync(e){return e.isPacked?this.readTextureAsync(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTextureAsync(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(Iu(this,e))}pack(e){return this.executeProgram(C0(this,e.tensor),[e.tensor])}unpack(e){return this.executeProgram(z0(this,e.tensor),[e.tensor])}}}),Ap,Fe,Qe=C(()=>{"use strict";Ap=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Fe=e=>new Ap(e)}),Ma,L0,j0,Pp,kp,vS=C(()=>{"use strict";Qe(),qe(),Se(),Ma={name:"BatchNormalization",inputNames:["A","Scale","B","Mean","Variance"],inputTypes:[0,0,0,0,0]},L0=(e,t,n)=>(kp(t),[e.run({...Ma,cacheHint:n.cacheKey,get:()=>Pp(e,t,n)},t)]),j0=e=>{let t=e.attributes.getFloat("epsilon",1e-5),n=e.attributes.getFloat("momentum",.9),a=e.attributes.getInt("spatial",1);return Fe({epsilon:t,momentum:n,spatial:a})},Pp=(e,t,n)=>{let a=Te(e.session.backend.glContext.version),u=t[0].dims.length,[l,d]=e.calculateTextureWidthAndHeight(t[1].dims,0),c=`
  float process(int[${u}] indices) {
    vec2 position = offsetToCoords(indices[1], ${l}, ${d});
    float scale = getColorAsFloat(${a.texture2D}(Scale, position));
    float mean = getColorAsFloat(${a.texture2D}(Mean, position));
    float variance = getColorAsFloat(${a.texture2D}(Variance, position));
    float b = getColorAsFloat(${a.texture2D}(B, position));

    return scale * ( (_A(indices) - mean) / sqrt(variance + float(${n.epsilon})) ) + b;
  }`;return{...Ma,output:{dims:t[0].dims,type:t[0].type,textureType:0},shaderSource:c}},kp=e=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs.");let t=e[0],n=e[1],a=e[2],u=e[3],l=e[4];if(t.dims.length<3||n.dims.length!==1||a.dims.length!==1||u.dims.length!==1||l.dims.length!==1)throw new Error("invalid input shape.");if(n.dims[0]!==t.dims[1]||a.dims[0]!==t.dims[1]||u.dims[0]!==t.dims[1]||l.dims[0]!==t.dims[1])throw new Error("invalid input shape.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||a.type!=="float32"&&a.type!=="float64"||u.type!=="float32"&&u.type!=="float64"||l.type!=="float32"&&l.type!=="float64")throw new Error("invalid input tensor types.")}}),U0,En,Y,Eu,V0,br=C(()=>{"use strict";U0=class{constructor(e,t,n,a){this.glContext=e,this.programInfo=t,this.inputTextureLayouts=n,this.outputTextureLayout=a}},En=class{constructor(e){this.context=e}},Y=class{constructor(e,t){this.routineBody=e,this.dependencies=t}},Eu=class{constructor(e,t,n){this.name=e,n?this.dependencies=n:this.dependencies=[],t&&(this.routineBody=t)}addDependency(e){e&&this.dependencies.push(e)}},V0=class{static returnOrderedNodes(e){if(!e||e.length===0)return[];if(e.length===1)return e;let t=new Set,n=new Set,a=new Array;return this.createOrderedNodes(e,t,n,a),a}static createOrderedNodes(e,t,n,a){for(let u=0;u<e.length;++u)this.dfsTraverse(e[u],t,n,a)}static dfsTraverse(e,t,n,a){if(!e||n.has(e.name))return;if(t.has(e.name))throw new Error("Cyclic dependency detected. Can't topologically sort routines needed for shader.");t.add(e.name);let u=e.dependencies;if(u&&u.length>0)for(let l=0;l<u.length;++l)this.dfsTraverse(u[l],t,n,a);a.push(e),n.add(e.name),t.delete(e.name)}}});function xS(){let e="add_";return{body:`
  float ${e}(float a, float b) {
    return a + b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 + v2;
  }
  `,name:e,type:0}}function $S(){let e="div_";return{body:`
  float ${e}(float a, float b) {
    return a / b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 / v2;
  }
  `,name:e,type:0}}function TS(){let e="mul_";return{body:`
  float ${e}(float a, float b) {
    return a * b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 * v2;
  }
  `,name:e,type:0}}function IS(){let e="sub_";return{body:`
  float ${e}(float a, float b) {
    return a - b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 - v2;
  }
  `,name:e,type:0}}function SS(){let e="equal_";return{body:`
  float ${e}(float a, float b) {
    return float(a == b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(equal(v1, v2));
  }
  `,name:e,type:0}}function OS(){let e="greater_";return{body:`
  float ${e}(float a, float b) {
    return float(a > b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r > v2.r ,
      v1.g > v2.g,
      v1.b > v2.b,
      v1.a > v2.a );
  }
  `,name:e,type:0}}function ES(){let e="less_";return{body:`
  float ${e}(float a, float b) {
    return float(a < b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r < v2.r ,
                v1.g < v2.g,
                v1.b < v2.b,
                v1.a < v2.a );
  }
  `,name:e,type:0}}function AS(){let e="and_";return{body:`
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
  `,name:e,type:0}}function PS(){return{body:`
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
  `,name:"or_",type:0}}function kS(){let e="xor_";return{body:`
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
  `,name:e,type:0}}function DS(){return NS("pow")}function CS(){let e="prelu_";return{body:`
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
  `,name:e,type:0}}function NS(e){let t=`${e}_`;return{body:`
  float ${t}(float a, float b) {
    return ${e}(a, b);
  }
  vec4 ${t}(vec4 v1, vec4 v2) {
    return ${e}(v1, v2);
  }
  `,name:t,type:0}}var st,Dp,q0,G0,W0,H0,K0,X0,Z0,Y0,J0,Q0,e_,t_,zS=C(()=>{"use strict";ke(),br(),qe(),Se(),st=(e,t,n,a=t[0].type,u)=>{let l=e.session.pack?2:0;return{name:n.name,inputNames:["A","B"],inputTypes:[l,l],cacheHint:u,get:()=>Dp(e,t,n,a)}},Dp=(e,t,n,a=t[0].type)=>{let u=e.session.pack?2:0,l=!he.areEqual(t[0].dims,t[1].dims),d=t[0].dims,c=e.session.pack;if(l){let i=Lt.calcShape(t[0].dims,t[1].dims,!1);if(!i)throw new Error("Can't perform binary op on the given tensors");d=i;let s=d.length,p=t[0].dims.length!==0?t[0].dims.length:1,h=t[1].dims.length!==0?t[1].dims.length:1,m=t[0].dims.length!==0?"bcastIndices_A(indices, aindices);":"aindices[0] = 0;",b=t[1].dims.length!==0?"bcastIndices_B(indices, bindices);":"bindices[0] = 0;",x=Te(e.session.backend.glContext.version),$=c?`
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
      }`;return{name:n.name,inputNames:["A","B"],inputTypes:[u,u],output:{dims:d,type:a,textureType:u},shaderSource:$,hasMain:c}}let o=Te(e.session.backend.glContext.version),r=`
    ${n.body}
    void main() {
      vec4 v1 = ${o.texture2D}(A, TexCoords);
      vec4 v2 = ${o.texture2D}(B, TexCoords);
      vec4 result = ${n.name}(v1, v2);
      ${o.output} = result;
    }
    `;return{name:n.name,inputNames:["A","B"],inputTypes:[u,u],output:{dims:t[0].dims,type:a,textureType:u},shaderSource:r,hasMain:!0}},q0=(e,t)=>[e.run(st(e,t,xS()),t)],G0=(e,t)=>[e.run(st(e,t,AS(),"bool"),t)],W0=(e,t)=>[e.run(st(e,t,$S()),t)],H0=(e,t)=>[e.run(st(e,t,SS(),"bool"),t)],K0=(e,t)=>[e.run(st(e,t,OS(),"bool"),t)],X0=(e,t)=>[e.run(st(e,t,ES(),"bool"),t)],Z0=(e,t)=>[e.run(st(e,t,TS()),t)],Y0=(e,t)=>[e.run(st(e,t,PS(),"bool"),t)],J0=(e,t)=>[e.run(st(e,t,DS()),t)],Q0=(e,t)=>[e.run(st(e,t,CS()),t)],e_=(e,t)=>[e.run(st(e,t,IS()),t)],t_=(e,t)=>[e.run(st(e,t,kS(),"bool"),t)]}),r_,n_,Cp,RS=C(()=>{"use strict";ke(),r_=(e,t,n)=>(Cp(t),[e.cast(t[0],n)]),n_=e=>lt.tensorDataTypeFromProto(e.attributes.getInt("to")),Cp=e=>{if(!e||e.length!==1)throw new Error("Cast requires 1 input.");if(e[0].type==="string")throw new Error("Invalid input type.")}}),Np,zp,i_,qn,MS=C(()=>{"use strict";qe(),Se(),Xt(),On(),Np=(e,t)=>({name:"Concat (packed)",inputNames:Array.from({length:e},(n,a)=>`X${a}`),inputTypes:Array(e).fill(2),cacheHint:t}),zp=(e,t,n,a)=>{let u=n[0].dims.slice();if(a>=u.length||a<-1*u.length)throw new Error("axis specified for concat doesn't match input dimensionality");a<0&&(a=u.length+a);let l=u.slice(0);for(let E=1;E<n.length;E++){let P=n[E].dims.slice();for(let k=0;k<u.length;k++)if(k===a)l[a]+=P[k];else if(u[k]!==P[k])throw new Error("non concat dimensions must match")}let d=l.length,c=pl("coords",d),o=mr(d),r=vi(),i=n.map(E=>E.dims),s=xn(d),p=new Array(i.length-1);p[0]=i[0][a];for(let E=1;E<p.length;E++)p[E]=p[E-1]+i[E][a];let h=s[a],m=s.slice(-2),b=s.join(),x=`if (${h} < ${p[0]}) {
        return getChannel(
            getX0(${b}), vec2(${m.join()}));
        }`;for(let E=1;E<p.length;E++){let P=p[E-1];x+=`
            if (${h} < ${p[E]}  && ${h} >= ${p[E-1]}) {
              return getChannel(
                getX${E}(${qn(s,h,P)}),
                vec2(${qn(m,h,P)}));
            }`}let $=p.length,_=p[p.length-1];x+=`
            return getChannel(
              getX${$}(${qn(s,h,_)}),
              vec2(${qn(m,h,_)}));`;let S=Te(e.session.backend.glContext.version),O=`
          ${r}
          float getValue(${s.map(E=>"int "+E)}) {
            ${x}
          }

          void main() {
            ${o} coords = getOutputCoords();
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
            ${S.output} = result;
          }
        `;return{...t,output:{dims:l,type:n[0].type,textureType:2},shaderSource:O,hasMain:!0}},i_=(e,t,n)=>{let a=Np(t.length,n.cacheKey);return{...a,get:()=>zp(e,a,t,n.axis)}},qn=(e,t,n)=>{let a=e.indexOf(t);return e.map((u,l)=>l===a?`${u} - ${n}`:u).join()}}),o_,Rp,Mp,Bp,Ba,Fp,Lp,jp,a_,Up,BS=C(()=>{"use strict";Qe(),Se(),MS(),o_=(e,t,n)=>(Up(t),e.session.pack&&t[0].dims.length>1?[e.run(i_(e,t,n),t)]:[e.run(Bp(e,t,n),t)]),Rp=(e,t)=>({name:"Concat",inputNames:Array.from({length:e},(n,a)=>`X${a}`),inputTypes:Array(e).fill(0),cacheHint:t}),Mp=(e,t,n,a)=>{let u=n[0].dims.slice();if(a>=u.length||a<-1*u.length)throw new Error("axis specified for concat doesn't match input dimensionality");a<0&&(a=u.length+a);let l=u.slice(0);for(let h=1;h<n.length;h++){let m=n[h].dims.slice();for(let b=0;b<u.length;b++)if(b===a)l[a]+=m[b];else if(u[b]!==m[b])throw new Error("non concat dimensions must match")}let d=l.length,c=new Array(n.length),o=0;for(let h=0;h<c.length;++h)o+=n[h].dims[a],c[h]=o;let r="";n.length<5?r=Ba(c):r=Fp(c);let i=Lp(n.length,d),s=jp(c),p=`
        ${i}
        ${s}
        ${r}
        float process(int indices[${d}]) {
          int textureIndex = getTextureWhereDataResides (indices[${a}]);

          if(textureIndex != 0) {
            indices[${a}] = indices[${a}] - int(getSizeInConcatAxisValueFromIndex(textureIndex-int(1)));
          }

          return fetchDataFromCorrectTexture(textureIndex, indices);
        }`;return{...t,output:{dims:l,type:n[0].type,textureType:0},shaderSource:p}},Bp=(e,t,n)=>{let a=Rp(t.length,n.cacheKey);return{...a,get:()=>Mp(e,a,t,n.axis)}},Ba=e=>`int getTextureWhereDataResides(int index) {
      ${e.map((t,n)=>`if(index<${t}) {return ${n};}
`).join("")}
    }`,Fp=e=>Ba(e),Lp=(e,t)=>{let n=[`float fetchDataFromCorrectTexture(int textureIndex, int indices[${t}]) {`];for(let a=0;a<e;++a)a===0?n.push(`	if (textureIndex == ${a}) { return _X${a}(indices); }`):a===e-1?n.push(`	else { return _X${a}(indices); }`):n.push(`	else if (textureIndex == ${a}) { return _X${a}(indices); }`);return n.push("	}"),n.join(`
`)},jp=e=>{let t=["int getSizeInConcatAxisValueFromIndex(int index) {"];for(let n=0;n<e.length;++n)n===0?t.push(`	if (index == ${n}) { return ${e[n]}; }`):n===e.length-1?t.push(`	else { return ${e[n]}; }`):t.push(`	else if (index == ${n}) { return ${e[n]}; }`);return t.push("	}"),t.join(`
`)},a_=e=>Fe({axis:e.attributes.getInt("axis")}),Up=e=>{if(!e||e.length<1)throw new Error("too few inputs");let t=e[0].type,n=e[0].dims.length;if(t==="string")throw new Error("string tensor is not supported yet");for(let a of e){if(a.type!==t)throw new Error("input tensors should be one type");if(a.dims.length!==n)throw new Error("input tensors should have the same shape")}}});function FS(){return vt("abs")}function LS(){return vt("acos")}function jS(){return vt("asin")}function US(){return vt("atan")}function VS(){return vt("ceil")}function qS(){return vt("cos")}function GS(e){return{body:`
  const float alpha = float(${e});

  float elu_(float a) {
    return a >= 0.0 ? a: (exp(a) - 1.0) * alpha;
  }
  vec4 elu_(vec4 v) {
    return vec4(elu_(v.x), elu_(v.y), elu_(v.z), elu_(v.w));
  }
  `,name:"elu",type:0}}function WS(){return vt("exp")}function HS(){return vt("floor")}function s_(e,t){let n="clip";return{body:`
  const float min = float(${e});
  const float max = float(${t});

  float ${n}_(float a) {
    return clamp(a, min, max);
  }
  vec4 ${n}_(vec4 v) {
    return clamp(v, min, max);
  }
  `,name:n,type:0}}function KS(){let e="indentity";return{body:`
  float ${e}_(float a) {
    return a;
  }
  vec4 ${e}_(vec4 v) {
    return v;
  }
  `,name:e,type:0}}function XS(e){let t="leakyRelu";return{body:`
  const float alpha = float(${e});

  float ${t}_(float a) {
    return a < 0.0 ? a * alpha : a;
  }
  vec4 ${t}_(vec4 v) {
    return vec4(${t}_(v.x), ${t}_(v.y), ${t}_(v.z), ${t}_(v.w));
  }
  `,name:t,type:0}}function ZS(){return vt("log")}function YS(){return{body:`
  float neg_(float a) {
    return -a;
  }
  vec4 neg_(vec4 v) {
    return -v;
  }
  `,name:"neg",type:0}}function JS(){return{body:`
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
  `,name:"not",type:0}}function QS(){return vt("sin")}function u_(){let e="relu";return{body:`
  float ${e}_(float a) {
    return max( a, 0.0 );
  }
  vec4 ${e}_(vec4 v) {
    return max( v, 0.0 );
  }
  `,name:e,type:0}}function l_(){let e="sigmoid";return{body:`
  float ${e}_(float a) {
    return 1.0 / (1.0 + exp(-a));
  }
  vec4 ${e}_(vec4 v) {
    return 1.0 / (1.0 + exp(-v));
  }
  `,name:e,type:0}}function eO(){return vt("sqrt")}function tO(){return vt("tan")}function rO(){let e="tanh";return{body:`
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
  `,name:e,type:0}}var Vp,Ge,d_,c_,p_,h_,Au,f_,m_,qp,g_,b_,y_,__,w_,v_,Pu,x_,$_,T_,I_,S_,O_,E_,A_,P_,k_,D_,C_=C(()=>{"use strict";Qe(),ke(),br(),qe(),Se(),Vp=(e,t,n,a)=>{let u=e.session.pack?2:0,l=Te(e.session.backend.glContext.version);return{...t,output:{dims:n.dims,type:n.type,textureType:u},shaderSource:`
     ${a.body}
     void main() {
       vec4 v = ${l.texture2D}(A, TexCoords);
       v = ${a.name}_(v);
       ${l.output} = v;
     }
     `,hasMain:!0}},Ge=(e,t,n,a)=>{let u=e.session.pack?2:0,l={name:n.name,inputTypes:[u],inputNames:["A"],cacheHint:a};return{...l,get:()=>Vp(e,l,t,n)}},d_=(e,t)=>[e.run(Ge(e,t[0],FS()),t)],c_=(e,t)=>[e.run(Ge(e,t[0],LS()),t)],p_=(e,t)=>[e.run(Ge(e,t[0],jS()),t)],h_=(e,t)=>[e.run(Ge(e,t[0],US()),t)],Au=(e,t,n)=>[e.run(Ge(e,t[0],s_(n.min,n.max),n.cacheKey),t)],f_=e=>Fe({min:e.attributes.getFloat("min",gi),max:e.attributes.getFloat("max",bi)}),m_=(e,t)=>{let n=qp(e,t);return Au(e,[t[0]],n)},qp=(e,t)=>{if(t.length>=3&&(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)))throw new Error("dynamic clip attributes are not allowed");let n=t.length>=3?t[1].numberData[0]:gi,a=t.length>=3?t[2].numberData[0]:bi;return Fe({min:n,max:a})},g_=(e,t)=>[e.run(Ge(e,t[0],VS()),t)],b_=(e,t)=>[e.run(Ge(e,t[0],qS()),t)],y_=(e,t,n)=>[e.run(Ge(e,t[0],GS(n.alpha),n.cacheKey),t)],__=e=>Fe({alpha:e.attributes.getFloat("alpha",1)}),w_=(e,t)=>[e.run(Ge(e,t[0],WS()),t)],v_=(e,t)=>[e.run(Ge(e,t[0],HS()),t)],Pu=(e,t)=>[e.run(Ge(e,t[0],KS()),t)],x_=(e,t,n)=>[e.run(Ge(e,t[0],XS(n.alpha),n.cacheKey),t)],$_=e=>Fe({alpha:e.attributes.getFloat("alpha",.01)}),T_=(e,t)=>[e.run(Ge(e,t[0],ZS()),t)],I_=(e,t)=>[e.run(Ge(e,t[0],YS()),t)],S_=(e,t)=>[e.run(Ge(e,t[0],JS()),t)],O_=(e,t)=>[e.run(Ge(e,t[0],u_()),t)],E_=(e,t)=>[e.run(Ge(e,t[0],l_()),t)],A_=(e,t)=>[e.run(Ge(e,t[0],QS()),t)],P_=(e,t)=>[e.run(Ge(e,t[0],eO()),t)],k_=(e,t)=>[e.run(Ge(e,t[0],tO()),t)],D_=(e,t)=>[e.run(Ge(e,t[0],rO()),t)]});function xi(e){let t;switch(e.activation){case"Relu":t=u_();break;case"Sigmoid":t=l_();break;case"Clip":t=s_(e.clipMin,e.clipMax);break;default:return{activationFunction:"",applyActivation:""}}let n=t.name,a=t.body,u=`value = ${n}_(value);`;return{activationFunction:a,applyActivation:u}}var Po,An=C(()=>{"use strict";ke(),C_(),Po=e=>{let t=e.getString("activation","");if(t==="Clip"){let[n,a]=e.getFloats("activation_params",[gi,bi]);return{activation:t,clipMax:a,clipMin:n,activationCacheKey:`${t}:${n},${a}`}}return{activation:t,activationCacheKey:t}}}),Gp,Wp,N_,nO=C(()=>{"use strict";kt(),qe(),Se(),ml(),An(),Gp=(e,t)=>({name:"GroupedConv",inputNames:e?["X","W","Bias"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),Wp=(e,t,n,a)=>{let u=t.length>2?"value += getBias(output_channel);":"",l=t[0].dims.slice(),d=t[1].dims.slice(),c=d[0]/a.group;We.verbose("GroupedConv",`autpPad:${a.autoPad}, dilations:${a.dilations}, group:${a.group}, kernelShape:${a.kernelShape}, pads:${a.pads}, strides:${a.strides}`);let o=hi(l,d,a.dilations,a.pads,a.strides),r=Te(e.session.backend.glContext.version),{activationFunction:i,applyActivation:s}=xi(a),p=`
  const ivec2 strides = ivec2(${a.strides[0]}, ${a.strides[1]});
  const ivec2 pads = ivec2(${a.pads[0]}, ${a.pads[1]});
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
        int xHeight = xRCCorner.x + wHeight * ${a.dilations[0]};

        if (xHeight < 0 || xHeight >= ${l[2]}) {
          continue;
        }

        for (int wWidth = 0; wWidth < ${d[3]}; wWidth++) {
          int xWidth = xRCCorner.y + wWidth * ${a.dilations[1]};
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
`;return{...n,output:{dims:o,type:t[0].type,textureType:0},shaderSource:p,hasMain:!0}},N_=(e,t,n)=>{let a=Gp(t.length>2,n.cacheKey);return{...a,get:()=>Wp(e,t,a,n)}}}),Hp,Kp,z_,iO=C(()=>{"use strict";qe(),Se(),On(),Hp=e=>({name:"Im2Col (packed)",inputNames:["A"],inputTypes:[2],cacheHint:e}),Kp=(e,t,n,a,u,l)=>{let d=n.dims,c=a.dims,o=2,r=3,i=u.length,s=[c[1]*c[2]*c[3],u[2]*u[3]],p=c[2]*c[3],h=vi(),m=Te(e.session.backend.glContext.version),b="";for(let $=0;$<=1;$++)for(let _=0;_<=1;_++)b+=`
            blockIndex = rc.x + ${_};
            pos = rc.y + ${$};

            if(blockIndex < ${s[1]} && pos < ${s[0]}) {
              offsetY = int(blockIndex / (${u[i-1]})) * ${l.strides[0]} -
                ${l.pads[0]};
              d0 = offsetY + ${l.dilations[0]} * (imod(pos, ${p}) / ${c[2]});

              if(d0 < ${d[o]} && d0 >= 0) {
                offsetX = imod(blockIndex, ${u[i-1]}) * ${l.strides[1]} -
                  ${l.pads[1]};
                d1 = offsetX + ${l.dilations[1]} * imod(imod(pos, ${p}), ${c[2]});

                if(d1 < ${d[r]} && d1 >= 0) {

                  ch = int(float(pos)/ ${p}.);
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
            `;return{...t,output:{dims:s,type:n.type,textureType:2},shaderSource:x,hasMain:!0}},z_=(e,t,n,a,u)=>{let l=Hp(u.cacheKey);return{...l,get:()=>Kp(e,l,t,n,a,u)}}});function oO(e,t,n){let a=t[0].dims,u=t[1].dims,l=Lt.calcShape(a,u,!0);if(!l)throw new Error("Can't use matmul on the given tensors");let d=mr(l.length),c=xn(),{activationFunction:o,applyActivation:r}=xi(n),i=t.length>2,s=i?"value += getBiasForMatmul();":"",p=i?`${M_(d,c,t[2].dims,l,!1)}`:"",h=l.length,m=a.length,b=u.length,x=a[a.length-1],$=`
    ${o}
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
    }`;return{...e,output:{dims:l,type:t[0].type,textureType:0},shaderSource:$}}function R_(e,t){let n=L_(e.length>2,t.activationCacheKey);return{...n,get:()=>oO(n,e,t)}}function M_(e,t,n,a,u){let l="",d=n.length,c=a.length,o=c-d;c<2&&d>0?l="coords":l=n.map((p,h)=>`coords.${t[h+o]}`).join(", ");let r=Lt.getBroadcastDims(n,a).map(p=>`coords.${t[p+o]} = 0;`).join(`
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
}`}var B_,F_,L_,Xp,hl=C(()=>{"use strict";ke(),Se(),Xt(),An(),j_(),B_=(e,t,n)=>(Xp(t),e.session.pack?[e.run(fl(e,t,n),t)]:[e.run(R_(t,n),t)]),F_=e=>Po(e.attributes),L_=(e,t)=>({name:"MatMul",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),Xp=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64")throw new Error("inputs should be float type");if(e[0].type!==e[1].type)throw new Error("inputs types should match")}});function aO(e,t,n,a){let u=[],l=[],d=n[0].dims,c=n[1].dims,o=d.length,r=c.length,i=a.length,s=i-o,p=i-r;u=d.map((_,S)=>`coords.${t[S+s]}`),u[o-1]="i*2",u.join(", "),l=c.map((_,S)=>`coords.${t[S+p]}`),l[r-2]="i*2",l.join(", ");let h=Lt.getBroadcastDims(d,a),m=Lt.getBroadcastDims(c,a),b=h.map(_=>`coords.${t[_+s]} = 0;`).join(`
`),x=m.map(_=>`coords.${t[_+p]} = 0;`).join(`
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
}`}function sO(e,t){let n="";for(let a=0;a<t-2;a++)n+=`rc.${e[a]}, `;return n+=`rc.${e[t-2]}, i*2`,n}function uO(e,t){let n="";for(let a=0;a<t-2;a++)n+=`rc.${e[a]}, `;return n+=`i*2, rc.${e[t-1]}`,n}var Zp,Yp,fl,j_=C(()=>{"use strict";ke(),qe(),Se(),Xt(),An(),hl(),Zp=(e,t)=>({name:"MatMul (packed)",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[2,2,2]:[2,2],cacheHint:t}),Yp=(e,t,n,a)=>{let u=n.length>2,l=u?"value += getBiasForMatmul();":"",d=n[0].dims,c=n[1].dims,o=Lt.calcShape(d,c,!0),r=!he.areEqual(n[0].dims,n[1].dims);if(!o)throw new Error("Can't use matmul on the given tensors");let i=d[d.length-1],s=Math.ceil(i/2),p=d.length,h=c.length,m=Te(e.session.backend.glContext.version),b=mr(o.length),x=o.length,$=xn(),{activationFunction:_,applyActivation:S}=xi(a),O=u?`${M_(b,$,n[2].dims,o,!0)}`:"",E=r?`${aO(b,$,n,o)}`:"",P=r?"getAAtOutCoordsMatmul(i)":`getA(${sO($,p)})`,k=r?"getBAtOutCoordsMatmul(i)":`getB(${uO($,h)})`,I=r?"":`${b} rc =
          getOutputCoords(); int lastDim = rc.${$[x-1]}; rc.${$[x-1]} =
          rc.${$[x-2]}; rc.${$[x-2]} = lastDim;
      `,L=`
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
            }`;return{...t,output:{dims:o,type:n[0].type,textureType:2},shaderSource:L,hasMain:!0}},fl=(e,t,n)=>{let a=Zp(t.length>2,n.activationCacheKey);return{...a,get:()=>Yp(e,a,t,n)}}}),U_,lO=C(()=>{"use strict";ml(),iO(),j_(),U_=(e,t,n)=>{let a=t[0].dims,u=t[1].dims,l=hi(a,u,n.dilations,n.pads,n.strides),d=e.run(z_(e,t[0],t[1],l,n),[t[0]]),c=e.reshapePacked(t[1],[u[0],u[1]*u[2]*u[3]]),o=t.length===3?[c,d,t[2]]:[c,d],r=e.run(fl(e,o,n),o);return e.reshapePacked(r,l)}}),Jp,Qp,V_,ku,q_=C(()=>{"use strict";Se(),Jp=e=>({name:"Im2Col",inputNames:["X"],inputTypes:[0],cacheHint:e}),Qp=(e,t,n,a,u,l)=>{let d=n.dims,c=a.dims,o=u.length,r=ku(d,c,u,4),i=`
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
        vec4 process(int indices[${o}]) {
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
        `;return{...t,output:{dims:r,type:n.type,textureType:4},shaderSource:i}},V_=(e,t,n,a,u)=>{let l=Jp(u.cacheKey);return{...l,get:()=>Qp(e,l,t,n,a,u)}},ku=(e,t,n,a=4)=>[n[0],n[2],n[3],Math.ceil(e[1]*t[2]*t[3]/a)]}),eh,th,G_,dO=C(()=>{"use strict";ke(),qe(),Se(),An(),q_(),eh=(e,t)=>({name:"ConvDotProduct",inputNames:e?["Im2Col","K","B"]:["Im2Col","K"],inputTypes:e?[0,4,0]:[0,4],cacheKey:t.activationCacheKey}),th=(e,t,n,a,u)=>{let l=n[0].dims,d=n[1].dims,c=[d[0],Math.ceil(l[1]*d[2]*d[3]/4)],o=ku(l,d,a),[r,i]=e.calculateTextureWidthAndHeight(c,4),s=he.computeStrides(o),[p,h]=e.calculateTextureWidthAndHeight(o,4),m=a.length,b=n.length<3?"0.0":"_B(b)",x=Math.ceil(l[1]*d[2]*d[3]/4),{activationFunction:$,applyActivation:_}=xi(u),S=Te(e.session.backend.glContext.version),O=`
${$}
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
    value += dot(${S.texture2D}(Im2Col, im2colCoords), ${S.texture2D}(K, kernelCoords));
    ++im2colOffset;
    ++kernelOffset;
  }
  ${_}
  return value;
}`;return{...t,output:{dims:a,type:n[0].type,textureType:0},shaderSource:O}},G_=(e,t,n,a)=>{let u=eh(t.length>2,a);return{...u,get:()=>th(e,u,t,n,a)}}}),hi,Du,rh,nh,ih,oh,Cu,ah,ml=C(()=>{"use strict";Qe(),ke(),nO(),lO(),dO(),An(),q_(),hl(),hi=(e,t,n,a,u)=>{let l=e[0],d=e.slice(2),c=d.length,o=t[0],r=t.slice(2).map((s,p)=>s+(s-1)*(n[p]-1)),i=d.map((s,p)=>s+a[p]+a[p+c]).map((s,p)=>Math.floor((s-r[p]+u[p])/u[p]));return[l,o].concat(...i)},Du=(e,t,n)=>(ah(t,n),rh(e,t,n)),rh=(e,t,n)=>{let a=oh(n,t),u=e.session.pack,l=a.kernelShape[0]===1&&a.kernelShape[1]===1;return a.group>1?[e.run(N_(e,t,a),t)]:l&&u?[nh(e,t,a)]:u&&t[0].dims.length===4&&t[0].dims[0]===1&&!l?[U_(e,t,a)]:[ih(e,t,a)]},nh=(e,t,n)=>{let a=t[0].dims,u=t[1].dims,l=hi(a,u,n.dilations,n.pads,n.strides),d=e.reshapeUnpacked(t[0],[a[1],a[2]*a[3]]),c=e.reshapeUnpacked(t[1],[u[0],u[1]]),o=t.length>2?[c,d,t[2]]:[c,d],r=e.run(R_(o,n),o);return e.reshapeUnpacked(r,l)},ih=(e,t,n)=>{let a=t[0].dims,u=t[1].dims,l=hi(a,u,n.dilations,n.pads,n.strides),d=e.run(V_(e,t[0],t[1],l,n),[t[0]]),c=t.length===3?[d,t[1],t[2]]:[d,t[1]];return e.run(G_(e,t,l,n),c)},oh=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let l=2;l<t[1].dims.length;++l)n.push(t[1].dims[l]);let a=e.pads.slice();mo.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,a,e.autoPad);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:a,cacheKey:e.cacheKey}),u},Cu=e=>{let t=e.attributes,n=Po(t),a=t.getString("auto_pad","NOTSET"),u=t.getInts("dilations",[1,1]),l=t.getInt("group",1),d=t.getInts("kernel_shape",[]),c=t.getInts("pads",[0,0,0,0]),o=t.getInts("strides",[1,1]);return Fe({autoPad:a,dilations:u,group:l,kernelShape:d,pads:c,strides:o,...n})},ah=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],a=e[1].dims[1]*t.group;if(n!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("Conv input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("Conv input(bias) should be float tensor")}}),sh,uh,lh,W_,dh,ch,ph,hh,fh,mh,H_,gh,cO=C(()=>{"use strict";Qe(),qe(),Se(),An(),sh=(e,t,n,a,u,l)=>(e-1)*t+n+(a-1)*u+1-l,uh=(e,t,n,a,u)=>{let l=Math.floor(e/2);t==="SAME_UPPER"?(n[a]=l,n[u]=e-l):t==="SAME_LOWER"&&(n[a]=e-l,n[u]=l)},lh=(e,t,n,a,u,l,d,c)=>{let o=e.length-2,r=c.length===0;for(let i=0;i<o;++i){let s=r?e[i+2]*l[i]:c[i],p=sh(e[i+2],l[i],u[i],t[i],n[i],s);uh(p,a,u,i,i+o),r&&c.push(l[i]*(e[i+2]-1)+d[i]+(t[i]-1)*n[i]+1-u[i]-u[i+o])}},W_=(e,t,n)=>(gh(t,n),dh(e,t,n)),dh=(e,t,n)=>{let a=mh(n,t);return[fh(e,t,a)]},ch=(e,t)=>({name:"ConvTranspose",inputNames:e?["X","W","B"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),ph=(e,t,n,a)=>{let u=t.length>2?"getB(output_channel)":"0.0",l=t[0].dims,d=t[1].dims,c=d[1],o=d[0]/a.group,r=[t[0].dims[0],t[1].dims[1]*a.group,...a.outputShape],i=Te(e.session.backend.glContext.version),{activationFunction:s,applyActivation:p}=xi(a),h=`
  const ivec2 strides = ivec2(${a.strides[0]}, ${a.strides[1]});
  const ivec2 pads = ivec2(${a.pads[0]}, ${a.pads[1]});
  ${s}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;

    ivec2 loc = coords.zw + pads;

    int group_id = output_channel / ${c};
    int wOutChannel = output_channel - group_id * ${c};

    float value = ${u};
    for (int inChannelOffset = 0; inChannelOffset < ${o}; inChannelOffset++) {
      int input_channel = group_id * ${o} + inChannelOffset;
      for (int wWOff = 0; wWOff < ${d[2]}; wWOff++) {
        for (int wHOff = 0; wHOff < ${d[3]}; wHOff++) {
          ivec2 wOff = ivec2(wWOff * ${a.dilations[0]}, wHOff * ${a.dilations[1]});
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
`;return{...n,output:{dims:r,type:t[0].type,textureType:0},shaderSource:h,hasMain:!0}},hh=(e,t,n)=>{let a=ch(t.length>2,n.cacheKey);return{...a,get:()=>ph(e,t,a,n)}},fh=(e,t,n)=>e.run(hh(e,t,n),t),mh=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let c=2;c<t[1].dims.length;++c)n.push(t[1].dims[c]);let a=e.pads.slice(),u=e.outputShape.slice(),l=t[0].dims;lh(l,n,e.dilations,e.autoPad,a,e.strides,e.outputPadding,u);let d=Object.assign({},e);return Object.assign(d,{kernelShape:n,pads:a,outputShape:u,cacheKey:e.cacheKey}),d},H_=e=>{let t=e.attributes,n=Po(t),a=t.getString("auto_pad","NOTSET"),u=t.getInts("dilations",[1,1]),l=t.getInt("group",1),d=t.getInts("kernel_shape",[]),c=t.getInts("output_padding",[0,0]),o=t.getInts("output_shape",[]),r=t.getInts("pads",[0,0,0,0]),i=t.getInts("strides",[1,1]);return Fe({autoPad:a,dilations:u,group:l,kernelShape:d,outputPadding:c,outputShape:o,pads:r,strides:i,...n})},gh=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],a=e[1].dims[0];if(n!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let u=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==u))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.outputPadding.length!==l)throw new Error(`output_padding should be ${l}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("ConvTranspose input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("ConvTranspose input(bias) should be float tensor")}}),Fa,yi,K_,bh,La,yh,_h,wh,gl=C(()=>{"use strict";Qe(),ke(),Se(),Fa={name:"Transpose",inputNames:["A"],inputTypes:[0]},yi=(e,t,n)=>(wh(t),[e.run({...Fa,cacheHint:n.cacheKey,get:()=>bh(e,t[0],n.perm)},t)]),K_=e=>Fe({perm:e.attributes.getInts("perm",[])}),bh=(e,t,n)=>{let a=t.dims;n=La(a,n);let u=yh(a,n),l=a.length,d=`
      ${_h("perm",n,l)}
      float process(int indices[${l}]) {
        int a[${l}];
        perm(a, indices);
        return _A(a);
      }`;return{...Fa,output:{dims:u,type:t.type,textureType:0},shaderSource:d}},La=(e,t)=>(t&&t.length!==e.length&&(t=[...e.keys()].reverse()),t),yh=(e,t)=>(t=La(e,t),he.sortBasedOnPerm(e,t)),_h=(e,t,n)=>{let a=[];a.push(`void ${e}(out int a[${n}], int src[${n}]) {`);for(let u=0;u<n;++u)a.push(`	a[${t[u]}]=src[${u}];`);return a.push("	}"),a.join(`
`)},wh=e=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("input should be float tensor")}}),X_,Z_,vh,pO=C(()=>{"use strict";gl(),X_=(e,t,n)=>{vh(t);let a=n.blocksize,u=a*a,l=n.mode==="DCR"?[0,3,4,1,5,2]:[0,1,4,2,5,3],d=n.mode==="DCR"?[t[0].dims[0],a,a,t[0].dims[1]/u,t[0].dims[2],t[0].dims[3]]:[t[0].dims[0],t[0].dims[1]/u,a,a,t[0].dims[2],t[0].dims[3]],c=e.reshapeUnpacked(t[0],d),o={perm:l,cacheKey:`${l}`},[r]=yi(e,[c],o),i=[t[0].dims[0],t[0].dims[1]/u,t[0].dims[2]*a,t[0].dims[3]*a];return[e.reshapeUnpacked(r,i)]},Z_=e=>{let t=e.attributes.getInt("blocksize");if(t<1)throw new Error(`blocksize must be >= 1, but got : ${t} for DepthToSpace`);let n=e.attributes.getString("mode","DCR");if(n!=="DCR"&&n!=="CRD")throw new Error(`unrecognized mode: ${n} for DepthToSpace`);return{mode:n,blocksize:t}},vh=e=>{if(e.length!==1)throw new Error(`DepthToSpace expect 1 inputs, but got ${e.length}`);if(e[0].type==="string"||e[0].dims.length!==4)throw new TypeError("DepthToSpace input should be a 4-D numeric tensor")}}),Y_,J_,xh,hO=C(()=>{"use strict";ke(),Y_=(e,t,n)=>{xh(t,n);let a=he.flattenShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],a)]},J_=e=>e.attributes.getInt("axis",1),xh=(e,t)=>{if(!e||e.length!==1)throw new Error("Flatten requires 1 input.");let n=e[0].dims.length;if(n===0)throw new Error("scalar tensor is not supported.");if(t<-n||t>n)throw new Error("Invalid axis");if(e[0].type==="string")throw new Error("string tensor is not supported.")}}),$i,ko=C(()=>{"use strict";$i=["float32","float64","int32","int16","int8","uint16","uint32","uint8"]}),Q_,ew,$h,Th,Ih,Sh,fO=C(()=>{"use strict";Qe(),ko(),ke(),Se(),Q_=(e,t,n)=>(Sh(t,n.axis),[e.run(Ih(e,t,n),t)]),ew=e=>Fe({axis:e.attributes.getInt("axis",0)}),$h={name:"Gather",inputNames:["A","B"],inputTypes:[0,0]},Th=(e,t,n,a)=>{let u=n[0].dims.slice(),l=n[1].dims.slice(),d=new Array(u.length+l.length-1);a=he.normalizeAxis(a,u.length);let c=[];for(let p=0;p<d.length;p++)p<a?(d[p]=u[p],c.push(`inputIdx[${p}] = outputIdx[${p}];`)):p<a+l.length?(d[p]=l[p-a],c.push(`indexDataIdx[${p-a}] = outputIdx[${p}];`)):(d[p]=u[p-l.length+1],c.push(`inputIdx[${p-l.length+1}] = outputIdx[${p}];`));let o=d.length||1,r=u.length,i=l.length||1,s=`
      float process(int outputIdx[${o}]) {
        int inputIdx[${r}];
        int indexDataIdx[${i}];
        indexDataIdx[0] = 0;
        ${c.join(`
        `)}
        int idx = int(_B(indexDataIdx));
        inputIdx[${a}] = idx < 0 ? idx + ${u[a]} : idx;
        return _A(inputIdx);
      }`;return{...t,output:{dims:d,type:n[0].type,textureType:0},shaderSource:s}},Ih=(e,t,n)=>{let a={...$h,cacheHint:n.cacheKey};return{...a,get:()=>Th(e,a,t,n.axis)}},Sh=(e,t)=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.");let n=e[0].dims.length;if(n<1)throw new Error("Invalid input shape.");if(t<-n||t>n-1)throw new Error("Invalid axis.");if($i.indexOf(e[0].type)===-1)throw new Error("Invaid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invaid input type.")}}),Nu,ja,tw,rw,Oh,Eh,Ah,mO=C(()=>{"use strict";Qe(),ke(),Se(),Nu=(e,t,n)=>(Ah(t,n),[e.run(Oh(t,n),t)]),ja=(e,t)=>{let n=e.attributes.getInt("transA",0)!==0,a=e.attributes.getInt("transB",0)!==0,u=e.attributes.getFloat("alpha",1),l=e.attributes.getFloat("beta",1);return Fe({transA:n,transB:a,alpha:u,beta:l,isOptionalC:t})},tw=e=>ja(e,!1),rw=e=>ja(e,!0),Oh=(e,t)=>{let n={name:"Gemm",inputNames:e.length===3?["A","B","C"]:["A","B"],inputTypes:e.length===3?[0,0,0]:[0,0],key:t.cacheKey};return{...n,get:()=>Eh(n,e,t)}},Eh=(e,t,n)=>{let a=t[0].dims.slice(),u=t[1].dims.slice(),[l,d]=E0.getShapeOfGemmResult(a,n.transA,u,n.transB,t.length===3?t[2].dims:void 0),c=[l,d];if(!c)throw new Error("Can't use gemm on the given tensors");let o=a[a.length-1],r="";n.transA&&(o=a[0]),n.transA&&n.transB?r="value += _A_T(a) * _B_T(b);":n.transA&&!n.transB?r="value += _A_T(a) * _B(b);":!n.transA&&n.transB?r="value += _A(a) * _B_T(b);":!n.transA&&!n.transB&&(r="value += _A(a) * _B(b);");let i=c.length,s=t.length===3?`int c[${t[2].dims.length}];`:"",p=t.length===3?"bcastIndices_C(indices, c);":"",h=t.length===3?"value += beta * _C(c);":"",m=`
      float process(int indices[${i}]) {
          int a[${i}];
          int b[${i}];
          ${s}

          copyVec(indices, a);
          copyVec(indices, b);
          ${p}

          float value = 0.0;
          for (int k=0; k<${o}; ++k) {
              a[${i-1}] = k;
              b[${i-2}] = k;
              ${r}
          }

          value = value * alpha;
          ${h}
          return value;
      }`;return{...e,output:{dims:c,type:t[0].type,textureType:0},variables:[{name:"alpha",type:"float",data:n.alpha},{name:"beta",type:"float",data:n.beta}],shaderSource:m}},Ah=(e,t)=>{if(!e)throw new Error("Input is missing");if(t.isOptionalC&&(e.length<2||e.length>3))throw new Error("Invaid input shape.");if(!t.isOptionalC&&e.length!==3)throw new Error("Gemm requires 3 inputs");if(e.length===3&&e[2].dims.length!==1&&e[2].dims.length!==2)throw new Error("Invalid input shape of C");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64"||e.length===3&&e[2].type!=="float32"&&e[2].type!=="float64")throw new Error("Invalid input type.");if(e[0].type!==e[1].type||e.length===3&&e[0].type!==e[2].type)throw new Error("Input types are mismatched")}}),nw,iw,Ph,kh,Dh,Ch,Nh,gO=C(()=>{"use strict";Qe(),Se(),nw=(e,t,n)=>(Nh(t),[e.run(Dh(e,t,n),t)]),iw=e=>{let t=e.attributes.getFloat("scale"),n=e.attributes.getFloats("bias");return Fe({scale:t,bias:n})},Ph={name:"ImageScaler",inputNames:["X"],inputTypes:[0]},kh=(e,t,n,a)=>{let u=n[0].dims.slice(),l=u.length,d=`
      ${Ch(a.bias.length)}
      float process(int indices[${l}]) {
        return _X(indices) * scale + getBias(bias, indices[1]);
      }`;return{...t,output:{dims:u,type:n[0].type,textureType:0},variables:[{name:"bias",type:"float",arrayLength:a.bias.length,data:a.bias},{name:"scale",type:"float",data:a.scale}],shaderSource:d}},Dh=(e,t,n)=>{let a={...Ph,cacheHint:n.cacheKey};return{...a,get:()=>kh(e,a,t,n)}},Ch=e=>{let t=[`float getBias(float bias[${e}], int channel) {`];for(let n=0;n<e;++n)n===0?t.push(`	if (channel == ${n}) { return bias[${n}]; }`):n===e-1?t.push(`	else { return bias[${n}]; }`):t.push(`	else if (channel == ${n}) { return bias[${n}]; }`);return t.push("	}"),t.join(`
`)},Nh=e=>{if(!e||e.length!==1)throw new Error("ImageScaler requires 1 input.");if(e[0].dims.length!==4)throw new Error("Invalid input shape.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")}}),ow,aw,Ua,zh,Rh,Mh,Bh,Fh,Lh,bO=C(()=>{"use strict";qe(),Se(),ow=(e,t,n)=>{Lh(t);let a=e.run(Rh(t[0]),t);return[e.run(Fh(e,t[0],n,a.dims),[t[0],a,t[1],t[2]])]},aw=e=>e.attributes.getFloat("epsilon",1e-5),Ua={name:"InstanceNormalization_MeanAndVariance",inputNames:["X"],inputTypes:[0]},zh=(e,t)=>{let n=t.dims.slice(),a=n[1],u=n[2]*n[3],l=[n[0],a],d=`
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
      }`;return{...e,output:{dims:l,type:t.type,textureType:4},shaderSource:d}},Rh=e=>({...Ua,get:()=>zh(Ua,e)}),Mh={name:"InstanceNormalization_ComputeOutput",inputNames:["X","MeanAndVariance","Scale","B"],inputTypes:[0,4,0,0]},Bh=(e,t,n,a,u)=>{let l=Te(e.session.backend.glContext.version),[d,c]=e.calculateTextureWidthAndHeight(u,4),[o,r]=[d/4,c],i=`
      vec4 get_MeanAndVariance(int[2] mv) {
        int offset = indicesToOffset_MeanAndVariance(mv);
        vec2 coords = offsetToCoords(offset, ${o}, ${r});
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
      }`;return{...t,output:{dims:n.dims,type:n.type,textureType:0},variables:[{name:"epsilon",type:"float",data:a}],shaderSource:i}},Fh=(e,t,n,a)=>{let u={...Mh,cacheHint:`${n}`};return{...u,get:()=>Bh(e,u,t,n,a)}},Lh=e=>{if(!e||e.length!==3)throw new Error("InstanceNormalization requires 3 inputs.");let t=e[0],n=e[1],a=e[2];if(t.dims.length<3||n.dims.length!==1||a.dims.length!==1)throw new Error("Invalid input shape.");if(n.dims[0]!==t.dims[1]||a.dims[0]!==t.dims[1])throw new Error("Input shapes are mismatched.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||a.type!=="float32"&&a.type!=="float64")throw new Error("Invalid input type.");if(e[0].dims.length!==4)throw new Error("Only support 4-D input shape.")}});function yO(e,t){let n=e[0].dims[1],a=e[0].dims.length,u=-Math.floor((t.size-1)/2),l=Math.ceil((t.size-1)/2),d=`float(${t.alpha}) / float(${t.size})`,c=`float(${t.bias})`,o=`float(${t.beta})`,r=`
    float process(int indices[${a}]) {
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
        return x / pow(${c} + ${d} * square_sum, ${o});
    }`;return{...bl,cacheHint:t.cacheKey,output:{dims:e[0].dims,type:e[0].type,textureType:0},shaderSource:r}}function _O(e,t){return{...bl,cacheHint:t.cacheKey,get:()=>yO(e,t)}}var sw,uw,bl,jh,wO=C(()=>{"use strict";Qe(),Se(),sw=(e,t,n)=>(jh(t),[e.run(_O(t,n),t)]),uw=e=>{let t=e.attributes.getFloat("alpha",1e-4),n=e.attributes.getFloat("beta",.75),a=e.attributes.getFloat("bias",1),u=e.attributes.getInt("size");return Fe({alpha:t,beta:n,bias:a,size:u})},bl={name:"LRN",inputNames:["X"],inputTypes:[0]},jh=e=>{if(!e||e.length!==1)throw new Error("LRN requires 1 input.");if(e[0].dims.length!==4)throw new Error('currently only support LRN for input with "NCHW" format');if(e[0].type!=="float32")throw new Error("input should be float type")}}),Uh,zu,lw,dw,cw,Vh,qh,Gh,Wh,Hh,Kh,Xh,Zh,vO=C(()=>{"use strict";Qe(),ke(),qe(),Se(),Uh={name:"Pad",inputNames:["A"],inputTypes:[0]},zu=(e,t,n)=>(Gh(t),[e.run({...Uh,cacheHint:n.cacheKey,get:()=>qh(e,t[0],n)},t)]),lw=e=>{let t=e.attributes.getString("mode","constant"),n=e.attributes.getFloat("value",0),a=e.attributes.getInts("pads");return Fe({mode:t,value:n,pads:a})},dw=(e,t,n)=>{Wh(t);let a=Vh(e,t,n);return zu(e,[t[0]],a)},cw=e=>e.attributes.getString("mode","constant"),Vh=(e,t,n)=>{if(!e.session.isInitializer(t[1].dataId)||t.length>=3&&!e.session.isInitializer(t[2].dataId))throw new Error("dynamic pad attributes are not allowed");let a=Array.from(t[1].integerData),u=t.length>=3?t[2].floatData[0]:0;return Fe({mode:n,pads:a,value:u})},qh=(e,t,n)=>{let a=he.padShape(t.dims.slice(),n.pads),u=a.length,l=`
      ${Hh(e,t,n)}
      float process(int[${u}] indices) {
          return padA(indices);
      }`;return{name:"Pad",inputNames:["A"],inputTypes:[0],output:{dims:a,type:t.type,textureType:0},shaderSource:l}},Gh=e=>{if(!e||e.length!==1)throw new Error("Pad requires 1 input");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},Wh=e=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Pad requires 2 or 3 inputs");if(e[1].type!=="int32")throw new Error("Invalid input type.");if(e.length>=3&&e[2].type==="string")throw new Error("Invalid input type.")},Hh=(e,t,n)=>{let a=Te(e.session.backend.glContext.version),[u,l]=e.calculateTextureWidthAndHeight(t.dims,0),d=he.computeStrides(t.dims);switch(n.mode){case"constant":return Kh(a,t.dims,d,u,l,n.pads,n.value);case"reflect":return Xh(a,t.dims,d,u,l,n.pads);case"edge":return Zh(a,t.dims,d,u,l,n.pads);default:throw new Error("Invalid mode")}},Kh=(e,t,n,a,u,l,d)=>{let c=t.length,o="";for(let r=c-1;r>=0;--r)o+=`
        k = m[${r}] - ${l[r]};
        if (k < 0)  return constant;
        if (k >= ${t[r]}) return constant;
        offset += k * ${n[r]};
        `;return`
      float padA(int m[${c}]) {
        const float constant = float(${d});
        int offset = 0;
        int k = 0;
        ${o}
        vec2 coords = offsetToCoords(offset, ${a}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},Xh=(e,t,n,a,u,l)=>{let d=t.length,c="";for(let o=d-1;o>=0;--o)c+=`
        k = m[${o}] - ${l[o]};
        if (k < 0) { k = -k; }
        {
          const int _2n_1 = ${2*(t[o]-1)};
          k = int( mod( float(k), float(_2n_1) ) ) ;
          if(k >= ${t[o]}) { k = _2n_1 - k; }
        }
        offset += k * ${n[o]};
        `;return`
      float padA(int m[${d}]) {
        int offset = 0;
        int k = 0;
        ${c}
        vec2 coords = offsetToCoords(offset, ${a}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},Zh=(e,t,n,a,u,l)=>{let d=t.length,c="";for(let o=d-1;o>=0;--o)c+=`
        k = m[${o}] - ${l[o]};
        if (k < 0)  k = 0;
        if (k >= ${t[o]}) k = ${t[o]-1};
        offset += k * ${n[o]};
      `;return`
      float padA(int m[${d}]) {
        int offset = 0;
        int k = 0;
        ${c}
        vec2 coords = offsetToCoords(offset, ${a}, ${u});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `}}),pw,hw,Va,fw,mw,gw,bw,qa,Ga,Yh,Wa,yw,Gn,Ha,Wn,Jh,xO=C(()=>{"use strict";Qe(),ke(),Se(),pw=(e,t,n)=>{Gn(t);let a={name:"AveragePool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...a,get:()=>Va(t,a,!1,n)},t)]},hw=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),a=e.attributes.getInt("count_include_pad",0)!==0,u=e.attributes.getInts("kernel_shape"),l=e.attributes.getInts("strides",[]),d=e.attributes.getInts("pads",[]);if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");return Fe({autoPad:t,ceilMode:n,countIncludePad:a,kernelShape:u,strides:l,pads:d})},Va=(e,t,n,a)=>{let[u,l]=Ga(e,a,n),d=he.size(u.kernelShape),c="value += _X(x);",o="";u.countIncludePad?o+=`value /= float(${d});`:o+=`value /= float(${d} - pad);`;let r=`
        ${Ha(e[0].dims,u,c,o,"0.0")}
      `;return{...t,output:{dims:l,type:e[0].type,textureType:0},shaderSource:r}},fw=(e,t,n)=>{Gn(t);let a={name:"GlobalAveragePool",inputNames:["X"],inputTypes:[0],cacheHint:`${n.countIncludePad}`};return[e.run({...a,get:()=>Va(t,a,!0,n)},t)]},mw=e=>{let t=e.attributes.getInt("count_include_pad",0)!==0;return Fe({autoPad:"",ceilMode:0,countIncludePad:t,kernelShape:[],strides:[],pads:[]})},gw=(e,t,n)=>{Gn(t);let a={name:"MaxPool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...a,get:()=>qa(t,a,!1,n)},t)]},bw=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),a=e.attributes.getInts("kernel_shape"),u=e.attributes.getInts("strides",[]),l=e.attributes.getInts("pads",[]),d=e.attributes.getInt("storage_order",0),c=e.attributes.getInts("dilations",[]);if(d!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");return Fe({autoPad:t,ceilMode:n,countIncludePad:!1,kernelShape:a,strides:u,pads:l,storageOrder:d,dilations:c})},qa=(e,t,n,a)=>{let[u,l]=Ga(e,a,n),d=`
      ${Ha(e[0].dims,u,`
      value = max(_X(x), value);
    `,"","-1e5")}
    `;return{...t,output:{dims:l,type:e[0].type,textureType:0},shaderSource:d}},Ga=(e,t,n)=>{let a=e[0].dims.slice(),u=Object.hasOwnProperty.call(t,"dilations"),l=t.kernelShape.slice(),d=t.strides.slice(),c=u?t.dilations.slice():[],o=t.pads.slice();mo.adjustPoolAttributes(n,a,l,d,c,o);let r=mo.computePoolOutputShape(n,a,d,c,l,o,t.autoPad),i=Object.assign({},t);return u?Object.assign(i,{kernelShape:l,strides:d,pads:o,dilations:c,cacheKey:t.cacheKey}):Object.assign(i,{kernelShape:l,strides:d,pads:o,cacheKey:t.cacheKey}),[i,r]},Yh={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[],cacheKey:""},Wa={name:"GlobalMaxPool",inputNames:["X"],inputTypes:[0]},yw=(e,t)=>(Gn(t),[e.run({...Wa,get:()=>qa(t,Wa,!0,Yh)},t)]),Gn=e=>{if(!e||e.length!==1)throw new Error("Pool ops requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},Ha=(e,t,n,a,u)=>{let l=e.length;if(t.kernelShape.length<=2){let d=t.kernelShape[t.kernelShape.length-1],c=t.strides[t.strides.length-1],o=t.pads[t.pads.length/2-1],r=t.pads[t.pads.length-1],i=e[l-1],s="",p="",h="";if(o+r!==0?s=`
          for (int i = 0; i < ${d}; i++) {
            x[${l} - 1] = indices[${l} - 1] * ${c} - ${o} + i;
            if (x[${l} - 1] < 0 || x[${l} - 1] >= ${i}) {
              pad++;
              continue;
            }
            ${n}
          }`:s=`
          for (int i = 0; i < ${d}; i++) {
            x[${l} - 1] = indices[${l} - 1] * ${c} - ${o} + i;
            ${n}
          }`,t.kernelShape.length===2){let m=t.kernelShape[t.kernelShape.length-2],b=t.strides[t.strides.length-2],x=t.pads[t.pads.length/2-2],$=t.pads[t.pads.length-2],_=e[l-2];x+$!==0?p=`
            for (int j = 0; j < ${m}; j++) {
              x[${l} - 2] = indices[${l} - 2] * ${b} - ${x} + j;
              if (x[${l} - 2] < 0 || x[${l} - 2] >= ${_}) {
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
          ${a}
          return value;
        }
      `}else{let d=he.size(t.kernelShape),c=he.computeStrides(t.kernelShape),o=c.length,r=t.pads.length,i=Jh(o),s=Wn(e,"inputDims"),p=Wn(t.pads,"pads"),h=Wn(c,"kernelStrides"),m=Wn(t.strides,"strides"),b=t.pads.reduce(($,_)=>$+_),x="";return b?x=`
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
          int offset[${o}];
          int pads[${r}];
          int inputDims[${l}];
          int kernelStrides[${o}];
          int strides[${o}];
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
            for (int j = ${l} - ${o}; j < ${l}; j++) {
              x[j] = indices[j] * strides[j - ${l} + ${o}]
                + offset[j - ${l} + ${o}] - pads[j - 2];
              ${x}
          }
          ${a}

          return value;
        }
      `}},Wn=(e,t)=>{let n="";for(let a=0;a<e.length;a++)n+=`
      ${t}[${a}] = ${e[a]};
    `;return n},Jh=e=>`
  void offsetToIndices(int offset, int[${e}] strides, out int[${e}] indices) {
    if (${e} == 0) {
      return;
    }
    for (int i = 0; i < ${e} - 1; ++i) {
      indices[i] = offset / strides[i];
      offset -= indices[i] * strides[i];
    }
    indices[${e} - 1] = offset;
  }`}),ir,hr,Qh,ef,_w,ww,vw,xw,$w,Tw,Iw,$O=C(()=>{"use strict";Qe(),ko(),ke(),Se(),ir=(e,t,n,a,u)=>{ef(t);let l={name:a,inputNames:["A"],inputTypes:[0]};return[e.run({...l,cacheHint:n.cacheKey,get:()=>Qh(e,t,n,a,u,l)},t)]},hr=e=>{let t=e.attributes.getInts("axes",[]),n=e.attributes.getInt("keepdims",1)===1;return Fe({axes:t,keepDims:n})},Qh=(e,t,n,a,u,l)=>{let d=[],c=t[0].dims.length||1,o=[],r=he.normalizeAxes(n.axes,t[0].dims.length),i=u(t,r),s=i[1];for(let h=0;h<t[0].dims.length;h++)r.indexOf(h)>=0||r.length===0?(n.keepDims&&d.push(1),s=`
          for(int j${h} = 0; j${h} < ${t[0].dims[h]}; j${h}++) {
            inputIdx[${h}] = j${h};
            ${s}
          }`):(o.push(`inputIdx[${h}] = outputIdx[${d.length}];`),d.push(t[0].dims[h]));let p=`
      float process(int outputIdx[${d.length||1}]) {
        float value;                 // final result
        int inputIdx[${c}];      // addressing input data
        ${o.join(`
`)}
        ${i[0]}       // init ops for reduce max/min
        ${s}
        ${i[2]}       // final computation for reduce mean
        return value;
      }`;return{...l,output:{dims:d,type:t[0].type,textureType:0},shaderSource:p}},ef=e=>{if(!e||e.length!==1)throw new Error("Reduce op requires 1 input.");if($i.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},_w=(e,t,n)=>ir(e,t,n,"ReduceSum",()=>["value = 0.0;","value += _A(inputIdx);",""]),ww=(e,t,n)=>ir(e,t,n,"ReduceMean",(a,u)=>{let l=1;for(let d=0;d<a[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&(l*=a[0].dims[d]);return["value = 0.0;","value += _A(inputIdx);",`value /= ${l}.;`]}),vw=(e,t,n)=>ir(e,t,n,"ReduceMax",(a,u)=>{let l=[];for(let d=0;d<a[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`inputIdx[${d}] = 0;`);return[`${l.join(`
`)}
value = _A(inputIdx);`,"value = max(value, _A(inputIdx));",""]}),xw=(e,t,n)=>ir(e,t,n,"ReduceMin",(a,u)=>{let l=[];for(let d=0;d<a[0].dims.length;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`inputIdx[${d}] = 0;`);return[`${l.join(`
`)}
value = _A(inputIdx);`,"value = min(value, _A(inputIdx));",""]}),$w=(e,t,n)=>ir(e,t,n,"ReduceProd",()=>["value = 1.0;","value *= _A(inputIdx);",""]),Tw=(e,t,n)=>ir(e,t,n,"ReduceLogSum",()=>["value = 0.0;","value += _A(inputIdx);","value = log(value);"]),Iw=(e,t,n)=>ir(e,t,n,"ReduceLogSumSquare",()=>["float t; value = 0.0;","t = _A(inputIdx); value += t * t;",""])}),Sw,TO=C(()=>{"use strict";ke(),Sw=(e,t)=>{let n=he.calculateReshapedDims(t[0].dims,t[1].integerData);return e.session.pack?[e.reshapePacked(t[0],n)]:[e.reshapeUnpacked(t[0],n)]}}),Ka,Ru,Ow,Ew,fi,tf,Mu,bo,Aw=C(()=>{"use strict";Qe(),qe(),Se(),Ka={name:"Upsample",inputNames:["X"],inputTypes:[0]},Ru=(e,t,n)=>(Mu(t,n),[e.run({...Ka,cacheHint:n.cacheKey,get:()=>tf(e,t,n)},t)]),Ow=e=>fi(e,7),Ew=e=>fi(e,9),fi=(e,t)=>{let n=t>=10,a=e.attributes.getString("mode","nearest");if(a!=="nearest"&&a!=="linear"&&(t<11||a!=="cubic"))throw new Error(`unrecognized mode: ${a}`);let u=[];t<9&&(u=e.attributes.getFloats("scales"),bo(u,a,n));let l=e.attributes.getFloat("extrapolation_value",0),d=t>10?e.attributes.getString("coordinate_transformation_mode","half_pixel"):"asymmetric";if(["asymmetric","pytorch_half_pixel","tf_half_pixel_for_nn","align_corners","tf_crop_and_resize","half_pixel"].indexOf(d)===-1)throw new Error(`coordinate_transform_mode '${d}' is not supported`);let c=d==="tf_crop_and_resize",o=c,r=a==="nearest"&&t>=11?e.attributes.getString("nearest_mode","round_prefer_floor"):"";if(["round_prefer_floor","round_prefer_ceil","floor","ceil",""].indexOf(r)===-1)throw new Error(`nearest_mode '${r}' is not supported`);let i=e.attributes.getFloat("cubic_coeff_a",-.75),s=e.attributes.getInt("exclude_outside",0)!==0;if(s&&a!=="cubic")throw new Error("exclude_outside can be set to 1 only when mode is CUBIC.");let p=t<11?!0:a==="nearest"&&d==="asymmetric"&&r==="floor",h=0,m=0,b=0;return t>10?e.inputs.length>2?(h=1,m=2,b=3):(m=1,b=2):t===9&&(m=1),Fe({opset:t,isResize:n,mode:a,scales:u,extrapolationValue:l,coordinateTransformMode:d,useExtrapolation:o,needRoiInput:c,nearestMode:r,cubicCoefficientA:i,excludeOutside:s,useNearest2xOptimization:p,roiInputIdx:h,scalesInputIdx:m,sizesInputIdx:b})},tf=(e,t,n)=>{let a=Te(e.session.backend.glContext.version),[u,l]=e.calculateTextureWidthAndHeight(t[0].dims,0),d=t[0].dims.map((b,x)=>Math.floor(b*n.scales[x])),[c,o]=e.calculateTextureWidthAndHeight(d,0),r=d.length,i=new Array(r),s=new Array(r),p=`
      int output_pitches[${r}];
      int input_pitches[${r}];
      `;for(let b=r-1;b>=0;b--)i[b]=b===r-1?1:i[b+1]*d[b+1],s[b]=b===r-1?1:s[b+1]*t[0].dims[b+1],p+=`
        output_pitches[${b}] = ${i[b]};
        input_pitches[${b}] = ${s[b]};
        `;let h=`
      float getInputFloat(int index) {
        vec2 coords = offsetToCoords(index, ${u}, ${l});
        float value = getColorAsFloat(${a.texture2D}(X, coords));
        return value;
      }
      `,m=n.mode==="nearest"?`
    ${h}
    float process(int indices[${r}]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${c}, ${o});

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
      int output_index = coordsToOffset(TexCoords, ${c}, ${o});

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
      int output_index = coordsToOffset(TexCoords, ${c}, ${o});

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
    }`;return{...Ka,output:{dims:d,type:t[0].type,textureType:0},shaderSource:m,variables:[{name:"scales",type:"int",arrayLength:n.scales.length,data:n.scales.map(b=>Math.ceil(b))}]}},Mu=(e,t)=>{if(!e||t.opset<9&&e.length!==1||t.opset>=9&&t.opset<11&&e.length!==2||t.opset>=11&&e.length<2)throw new Error("invalid inputs.");if(t.scales.length>0&&e[0].dims.length!==t.scales.length)throw new Error("Invalid input shape.");if(e[0].type==="string")throw new Error("Invalid input tensor types.")},bo=(e,t,n)=>{if(n){for(let a of e)if(a<=0)throw new Error("Scale value should be greater than 0.")}else for(let a of e)if(a<1)throw new Error("Scale value should be greater than or equal to 1.");if((t==="linear"||t==="cubic")&&e.length!==2&&(e.length!==4||e[0]!==1||e[1]!==1))throw new Error(`'Linear' mode and 'Cubic' mode only support 2-D inputs ('Bilinear', 'Bicubic')         or 4-D inputs with the corresponding outermost 2 scale values being 1         in the ${n?"Resize":"Upsample"} opeartor.`)}}),Hi,Bu,Pw,kw,rf,nf,of,af,IO=C(()=>{"use strict";qe(),Se(),Xt(),On(),Aw(),Hi={name:"Resize",inputNames:["A"],inputTypes:[2]},Bu=(e,t,n)=>(Mu(t,n),[e.run({...Hi,cacheHint:n.cacheKey,get:()=>rf(e,t,n)},t)]),Pw=e=>fi(e,10),kw=e=>fi(e,11),rf=(e,t,n)=>{let a=Te(e.session.backend.glContext.version),[u,l]=nf(t,n);if(u.every(_=>_===1)&&n.coordinateTransformMode!=="tf_crop_and_resize")return{...Hi,output:{dims:l,type:t[0].type,textureType:2},hasMain:!0,shaderSource:`void main() {
                    vec4 v = ${a.texture2D}(X, TexCoords);
                    ${a.output} = v;
                }`};let d=l.length;if(d<2)throw new Error(`output dimension should be at least 2, but got ${d}`);let c=l[d-2],o=l[d-1],r=t[0].dims;if(d!==r.length)throw new Error(`output dimension should match input ${r.length}, but got ${d}`);let i=r[d-2],s=r[d-1],p=u[d-2],h=u[d-1],m="";if(n.mode!=="linear")throw new Error(`resize (packed) does not support mode: '${n.mode}'`);switch(n.coordinateTransformMode){case"asymmetric":m=`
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
                            ${o}.0 > 1.0 ? (fcoords.x + 0.5) / scaleWHWH.x - 0.5 : 0.0,
                            ${c}.0 > 1.0 ? (fcoords.y + 0.5) / scaleWHWH.y - 0.5 : 0.0,
                            ${o}.0 > 1.0 ? (fcoords.z + 0.5) / scaleWHWH.z - 0.5 : 0.0,
                            ${c}.0 > 1.0 ? (fcoords.w + 0.5) / scaleWHWH.w - 0.5 : 0.0
                          );
                    }
                `;break;case"align_corners":m=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 resized = vec4(${o}.0 - 1.0, ${c}.0 - 1.0, ${o}.0 - 1.0,
                            ${c}.0 - 1.0);
                        vec4 original = vec4(${s}.0 - 1.0, ${i}.0 - 1.0, ${s}.0 - 1.0,
                            ${i}.0 - 1.0);
                        vec4 new_scale = original / resized;
                        return vec4(coords) * new_scale;
                    }
                `;break;default:throw new Error(`resize (packed) does not support coordinateTransformMode:                                 '${n.coordinateTransformMode}'`)}let b=mr(d),x=vi(),$=`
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
                bool hasNextCol = rc.z < ${o-1};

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

                ${a.output} = vec4(newValue);
            }
        `;return{...Hi,output:{dims:l,type:t[0].type,textureType:2},hasMain:!0,shaderSource:$}},nf=(e,t)=>{let n=e[0].dims,a=t.scales,u;if(a.length===0){let d=e[t.scalesInputIdx];if(d&&d.size!==0){if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");a=of(d,t.mode,t.isResize)}else{let c=e[t.sizesInputIdx];if(!c||c.size===0)throw new Error("Either scales or sizes MUST be provided as input.");u=Array.from(c.integerData),a=af(u,n,t.mode,t.isResize)}}else if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");let l=u||n.map((d,c)=>Math.floor(d*a[c]));return[a,l]},of=(e,t,n)=>{let a=Array.from(e.floatData);return bo(a,t,n),a},af=(e,t,n,a)=>{let u=t.length,l=new Array(u);for(let d=0,c=u;d<c;d++)if(t[d]===0){if(e[d]!==0)throw new Error("Input dim is zero but required output dim is non-zero.");l[d]=1}else l[d]=e[d]/t[d];return bo(l,n,a),l}}),Dw,sf,SO=C(()=>{"use strict";Sn(),Dw=(e,t)=>(sf(t),[new ct([t[0].dims.length],"int32",void 0,void 0,new Int32Array(t[0].dims))]),sf=e=>{if(!e||e.length!==1)throw new Error("Shape requires 1 input.")}}),Ki,Cw,Nw,Xa,uf,zw,lf,df,OO=C(()=>{"use strict";Qe(),ko(),ke(),Se(),Ki={name:"Slice",inputNames:["A"],inputTypes:[0]},Cw=(e,t,n)=>(uf(t),[e.run({...Ki,cacheHint:n.cacheKey,get:()=>Xa(e,t[0],n)},t)]),Nw=e=>{let t=e.attributes.getInts("starts"),n=e.attributes.getInts("ends"),a=e.attributes.getInts("axes",[]);return Fe({starts:t,ends:n,axes:a})},Xa=(e,t,n)=>{let a=n.axes.length===0?t.dims.slice(0).map((i,s)=>s):n.axes,u=he.normalizeAxes(a,t.dims.length),l=n.starts.map((i,s)=>i>t.dims[u[s]]-1?t.dims[u[s]]:he.normalizeAxis(i,t.dims[u[s]])),d=n.ends.map((i,s)=>i>t.dims[u[s]]-1?t.dims[u[s]]:he.normalizeAxis(i,t.dims[u[s]])),c=t.dims.slice(),o=[];for(let i=0;i<u.length;i++)c[u[i]]=d[i]-l[i],l[i]>0&&o.push(`outputIdx[${u[i]}] += ${l[i]};`);let r=`
      float process(int outputIdx[${c.length}]) {
        ${o.join(`
      `)}
        return _A(outputIdx);
      }`;return{...Ki,output:{dims:c,type:t.type,textureType:0},shaderSource:r}},uf=e=>{if(!e||e.length!==1)throw new Error("Slice requires 1 input.");if($i.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},zw=(e,t)=>{df(t);let n=lf(e,t);return[e.run({...Ki,cacheHint:n.cacheKey,get:()=>Xa(e,t[0],n)},[t[0]])]},lf=(e,t)=>{if(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)||t.length>=4&&!e.session.isInitializer(t[3].dataId)||t.length>=5&&!e.session.isInitializer(t[4].dataId))throw new Error("dynamic slice attributes are not allowed");if(t.length>=5&&t[4].integerData.some(d=>d!==1))throw new Error("currently non-1 steps is not supported for Slice");let n=Array.from(t[1].integerData),a=Array.from(t[2].integerData),u=t.length>=4?Array.from(t[3].integerData):[],l=`${u};${n};${a}`;return{starts:n,ends:a,axes:u,cacheKey:l}},df=e=>{if(!e||e.length<3||e.length>5)throw new Error("Invalid input number.");if(e[1].type!=="int32"||e[1].dims.length!==1)throw new Error("Invalid input type.");if(e[2].type!=="int32"||e[2].dims.length!==1)throw new Error("Invalid input type.");if(e.length>=4&&(e[3].type!=="int32"||e[3].dims.length!==1))throw new Error("Invalid input type.");if(e.length>=5&&(e[4].type!=="int32"||e[4].dims.length!==1))throw new Error("Invalid input type.")}}),Za,Ya,Ja,Rw,Mw,Bw,Fw,Qa,cf,pf,hf,es,EO=C(()=>{"use strict";Qe(),ke(),qe(),Se(),gl(),Za={name:"SoftmaxComputeMax",inputNames:["A"],inputTypes:[0]},Ya={name:"SoftmaxComputeScale",inputNames:["A","Max"],inputTypes:[0,0]},Ja={name:"SoftMax",inputNames:["A","Max","Norm"],inputTypes:[0,0,0]},Rw=(e,t,n)=>{es(t);let a=t[0].dims.slice(),u=he.normalizeAxis(n.axis,a.length),l=he.sizeToDimension(a,u),d=he.sizeFromDimension(a,u);return Qa(e,t,n,l,d)},Mw=e=>Fe({axis:e.attributes.getInt("axis",1)}),Bw=e=>Fe({axis:e.attributes.getInt("axis",-1)}),Fw=(e,t,n)=>{es(t);let a=t[0].dims.slice(),u=he.normalizeAxis(n.axis,a.length),l=a.length,d=u!==l-1,c=[],o=[],r=[],i;d&&(o=Array.from({length:l}).map((m,b)=>b),o[u]=l-1,o[l-1]=u,o.map(m=>c.push(a[m])),i=Fe({perm:o}),r=yi(e,t,i));let s=d?he.sizeToDimension(c,l-1):he.sizeToDimension(a,l-1),p=d?he.sizeFromDimension(c,l-1):he.sizeFromDimension(a,l-1),h=Qa(e,d?r:t,n,s,p);return d?yi(e,h,i):h},Qa=(e,t,n,a,u)=>{let l=cf(e,t[0],a,u,[a]),d=e.run({...Za,cacheHint:n.cacheKey,get:()=>l},t),c=pf(e,t[0],a,u,l.output.dims,[a]),o=e.run({...Ya,cacheHint:n.cacheKey,get:()=>c},[t[0],d]),r=hf(e,t[0],a,u,l.output.dims,c.output.dims);return[e.run({...Ja,cacheHint:n.cacheKey,get:()=>r},[t[0],d,o])]},cf=(e,t,n,a,u)=>{let[l,d]=e.calculateTextureWidthAndHeight(t.dims,0),c=u.length;if(n<1||a<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1)throw new Error("Dimensionality of the output should be 1");if(u[0]!==n)throw new Error("Shape of the output should be equal to logical row count");let o=Te(e.session.backend.glContext.version),r=`
      float process(int[${c}] indices) {
        int logical_row_start_offset = indices[0] * ${a};

        float max = getColorAsFloat(${o.texture2D}(A, offsetToCoords(logical_row_start_offset, ${l},
        ${d} )));
        for(int i=1; i<${a}; ++i)
        {
          float current = getColorAsFloat(${o.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${l}, ${d})));
          if(current > max)
          max = current;
        }

        return max;
      }`;return{...Za,output:{dims:u,type:t.type,textureType:0},shaderSource:r}},pf=(e,t,n,a,u,l)=>{let[d,c]=e.calculateTextureWidthAndHeight(t.dims,0),o=l.length;if(n<1||a<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(l.length!==1)throw new Error("Dimensionality of the output should be 1");if(l[0]!==n)throw new Error("Shape of the output should be equal to logical row count");if(u.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(u[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=Te(e.session.backend.glContext.version),i=`
      float process(int[${o}] indices) {
        int logical_row_start_offset = indices[0] * ${a};

        float norm_factor = 0.0;
        float max = _Max(indices);
        for(int i=0; i<${a}; ++i)
        {
          norm_factor += exp(getColorAsFloat(${r.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${d}, ${c}))) - max);
        }

        return norm_factor;
      }`;return{...Ya,output:{dims:l,type:t.type,textureType:0},shaderSource:i}},hf=(e,t,n,a,u,l)=>{let[d,c]=e.calculateTextureWidthAndHeight(t.dims,0),o=t.dims.length;if(n<1||a<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1||l.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(u[0]!==n||l[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=`
      float process(int[${o}] indices) {

      // get offset of current logical tensor index from the 2-D texture coordinates (TexCoords)
      int offset = coordsToOffset(TexCoords, ${d}, ${c});

      //determine the logical row for this index
      int logical_row_index[1];
      logical_row_index[0] = offset / ${a};

      float norm_factor = _Norm(logical_row_index);

      // avoid possible division by 0
      // if norm_facor is 0, all elements are zero
      // if so, return 0
      if(norm_factor == 0.0)
        return 0.0;

      return exp(_A(indices) - _Max(logical_row_index)) / norm_factor;
    }`;return{...Ja,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:r}},es=e=>{if(!e||e.length!==1)throw new Error("Softmax requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type")}}),ts,Lw,jw,ff,mf,gf,AO=C(()=>{"use strict";Qe(),ke(),Se(),ts={name:"Split",inputNames:["A"],inputTypes:[0]},Lw=(e,t,n)=>{gf(t);let a=he.normalizeAxis(n.axis,t[0].dims.length),u=ff(e,t,a,n),l=[];for(let d=0;d<u;++d)l.push(e.run({...ts,cacheHint:`${n.cacheKey};${d}`,get:()=>mf(e,t[0],n,a,d)},t));return l},jw=e=>{let t=e.attributes.getInt("axis",0),n=e.attributes.getInts("split",[]),a=e.outputs.length;return Fe({axis:t,split:n,numOutputs:a})},ff=(e,t,n,a)=>{let[,u]=xu.splitShape(t[0].dims,n,a.split,a.numOutputs);return u.length},mf=(e,t,n,a,u)=>{let[l,d]=xu.splitShape(t.dims,a,n.split,n.numOutputs),c=d[u],o=l[u],r=`
      float process(int indices[${o.length}]) {
        indices[${a}] += ${c};
        return _A(indices);
      }
    `;return{...ts,cacheHint:`${n.cacheKey}:${u}`,output:{dims:o,type:t.type,textureType:0},shaderSource:r}},gf=e=>{if(!e||e.length!==1)throw new Error("Split requires one input.");if(e[0].type!=="int8"&&e[0].type!=="uint8"&&e[0].type!=="int16"&&e[0].type!=="uint16"&&e[0].type!=="int32"&&e[0].type!=="uint32"&&e[0].type!=="float32"&&e[0].type!=="float64"&&e[0].type!=="bool")throw new Error("Invalid input type.")}}),Fu,Uw,Vw,bf,yf,PO=C(()=>{"use strict";ke(),Fu=(e,t,n)=>{bf(t);let a=he.squeezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],a)]},Uw=(e,t)=>(yf(t),Fu(e,[t[0]],Array.from(t[1].integerData))),Vw=e=>e.attributes.getInts("axes"),bf=e=>{if(!e||e.length!==1)throw new Error("Squeeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},yf=e=>{if(!e||e.length!==2)throw new Error("Squeeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),qw,_f,wf,kO=C(()=>{"use strict";qe(),Se(),qw=(e,t)=>{wf(t);let n={name:"Sum",inputNames:t.map((a,u)=>`X${u}`),inputTypes:new Array(t.length).fill(0)};return[e.run({...n,get:()=>_f(e,t,n)},t)]},_f=(e,t,n)=>{let a=Te(e.session.backend.glContext.version),u=t[0].dims.slice(),l=`
      void main() {
        vec4 result = ${t.map((d,c)=>`${a.texture2D}(X${c},TexCoords)`).join(" + ")};
        ${a.output} = result;
      }
    `;return{...n,output:{dims:u,type:t[0].type,textureType:0},hasMain:!0,shaderSource:l}},wf=e=>{if(!e||e.length===0)throw new Error("Sum requires inputs.");let t=e[0].dims.length;for(let n=1;n<e.length;n++){if(t!==e[n].dims.length)throw new Error("Input shapes are mismatched.");for(let a=0;a<t;a++)if(e[0].dims[a]!==e[n].dims[a])throw new Error("Input shapes are not matched.")}if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.");for(let n=1;n<e.length;n++)if(e[0].type!==e[n].type)throw new Error("Input types are not matched.")}}),Gw,vf,xf,DO=C(()=>{"use strict";ko(),Se(),Gw=(e,t)=>{xf(t);let n={name:"Tile",inputNames:["A"],inputTypes:[0]};return[e.run({...n,get:()=>vf(e,t,n)},t)]},vf=(e,t,n)=>{let a=t[0].dims.slice(),u=new Array(a.length),l=[];for(let o=0;o<a.length;o++)u[o]=a[o]*t[1].numberData[o],l.push(`inputIdx[${o}] = int(mod(float(outputIdx[${o}]), ${a[o]}.));`);let d=u.length,c=`
      float process(int outputIdx[${d}]) {
        int inputIdx[${d}];
        ${l.join(`
`)}
        return _A(inputIdx);
      }
    `;return{...n,output:{dims:u,type:t[0].type,textureType:0},shaderSource:c}},xf=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 input.");if(e[1].dims.length!==1)throw new Error("The second input shape must 1 dimension.");if(e[1].dims[0]!==e[0].dims.length)throw new Error("Invalid input shape.");if($i.indexOf(e[0].type)===-1)throw new Error("Invalid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invalid repeat type.")}}),Lu,Ww,Hw,$f,Tf,CO=C(()=>{"use strict";ke(),Lu=(e,t,n)=>{$f(t);let a=he.unsqueezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],a)]},Ww=(e,t)=>(Tf(t),Lu(e,[t[0]],Array.from(t[1].integerData))),Hw=e=>e.attributes.getInts("axes"),$f=e=>{if(!e||e.length!==1)throw new Error("Unsqueeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},Tf=e=>{if(!e||e.length!==2)throw new Error("Unsqueeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),Kw,NO=C(()=>{"use strict";vS(),zS(),RS(),BS(),ml(),cO(),pO(),hO(),fO(),mO(),gO(),bO(),wO(),hl(),vO(),xO(),$O(),TO(),IO(),SO(),OO(),EO(),AO(),PO(),kO(),DO(),gl(),C_(),CO(),Aw(),Kw=[["Abs","","6+",d_],["Acos","","7+",c_],["Add","","7+",q0],["And","","7+",G0],["Asin","","7+",p_],["Atan","","7+",h_],["AveragePool","","7+",pw,hw],["BatchNormalization","","7+",L0,j0],["Cast","","6+",r_,n_],["Ceil","","6+",g_],["Clip","","6-10",Au,f_],["Clip","","11+",m_],["Concat","","4+",o_,a_],["Conv","","1+",Du,Cu],["ConvTranspose","","1+",W_,H_],["Cos","","7+",b_],["Div","","7+",W0],["Dropout","","7+",Pu],["DepthToSpace","","1+",X_,Z_],["Equal","","7+",H0],["Elu","","6+",y_,__],["Exp","","6+",w_],["Flatten","","1+",Y_,J_],["Floor","","6+",v_],["FusedConv","com.microsoft","1+",Du,Cu],["Gather","","1+",Q_,ew],["Gemm","","7-10",Nu,tw],["Gemm","","11+",Nu,rw],["GlobalAveragePool","","1+",fw,mw],["GlobalMaxPool","","1+",yw],["Greater","","7+",K0],["Identity","","1+",Pu],["ImageScaler","","1+",nw,iw],["InstanceNormalization","","6+",ow,aw],["LeakyRelu","","6+",x_,$_],["Less","","7+",X0],["LRN","","1+",sw,uw],["Log","","6+",T_],["MatMul","","1+",B_,F_],["MaxPool","","1+",gw,bw],["Mul","","7+",Z0],["Neg","","6+",I_],["Not","","1+",S_],["Or","","7+",Y0],["Pad","","2-10",zu,lw],["Pad","","11+",dw,cw],["Pow","","7+",J0],["PRelu","","7+",Q0],["ReduceLogSum","","1+",Tw,hr],["ReduceMax","","1+",vw,hr],["ReduceMean","","1+",ww,hr],["ReduceMin","","1+",xw,hr],["ReduceProd","","1+",$w,hr],["ReduceSum","","1-12",_w,hr],["ReduceSumSquare","","1+",Iw,hr],["Relu","","6+",O_],["Reshape","","5+",Sw],["Resize","","10",Bu,Pw],["Resize","","11+",Bu,kw],["Shape","","1+",Dw],["Sigmoid","","6+",E_],["Sin","","7+",A_],["Slice","","10+",zw],["Slice","","1-9",Cw,Nw],["Softmax","","1-12",Rw,Mw],["Softmax","","13+",Fw,Bw],["Split","","2-12",Lw,jw],["Sqrt","","6+",P_],["Squeeze","","1-12",Fu,Vw],["Squeeze","","13+",Uw],["Sub","","7+",e_],["Sum","","6+",qw],["Tan","","7+",k_],["Tanh","","6+",D_],["Tile","","6+",Gw],["Transpose","","1+",yi,K_],["Upsample","","7-8",Ru,Ow],["Upsample","","9",Ru,Ew],["Unsqueeze","","1-12",Lu,Hw],["Unsqueeze","","13+",Ww],["Xor","","7+",t_]]});function zO(e){let t={},n;for(;(n=ju.exec(e))!==null;){let a=n[3].split(",").map(u=>{let l=u.trim().split(" ");return l&&l.length===2?{type:l[0],name:l[1]}:null}).filter(u=>u!==null);t[n[2]]={params:a,body:n[4]}}for(let a in t){let u=Xw.replace("__FUNC__",a),l=new RegExp(u,"gm");for(;(n=l.exec(e))!==null;){let d=n[1],c=n[2],o=n[3].split(","),r=d?`${d} ${c};`:"",i=t[a].body,s="";t[a].params.forEach((h,m)=>{h&&(s+=`${h.type} ${h.name} = ${o[m]};
`)}),i=`${s}
 ${i}`,i=i.replace("return",`${c} = `);let p=`
      ${r}
      {
        ${i}
      }
      `;e=e.replace(n[0],p)}}return e=e.replace(ju,""),e}var ju,Xw,RO=C(()=>{"use strict";ju=/@inline[\s\n\r]+(\w+)[\s\n\r]+([0-9a-zA-Z_]+)\s*\(([^)]*)\)\s*{(([^}]|[\n\r])*)}/gm,Xw="(\\w+)?\\s+([_0-9a-zA-Z]+)\\s+=\\s+__FUNC__\\((.*)\\)\\s*;"});function ai(e,t){let n=[],a=[],u=t!=null&&Array.isArray(t)&&t.length===0,l=t==null||u?null:MO(t,e).sort(),d=0;for(let c=0;c<e.length;++c){if(l!=null){if(l[d]===c&&e[c]!==1)throw new Error(`Can't squeeze axis ${c} since its dim '${e[c]}' is not 1`);(l[d]==null||l[d]>c)&&e[c]===1&&(n.push(e[c]),a.push(c)),l[d]<=c&&d++}e[c]!==1&&(n.push(e[c]),a.push(c))}return{newShape:n,keptDims:a}}function MO(e,t){let n=t.length;return e=e==null?t.map((a,u)=>u):[].concat(e),fo(e.every(a=>a>=-n&&a<n),()=>`All values in axis param must be in range [-${n}, ${n}) but got axis ${e}`),fo(e.every(BO),()=>`All values in axis param must be integers but got axis ${e}`),e.map(a=>a<0?n+a:a)}function BO(e){return e%1===0}function FO(e){if(e.length===0)return 1;let t=e[0];for(let n=1;n<e.length;n++)t*=e[n];return t}function If(e){let t=Math.ceil(Math.sqrt(e));return[t,Math.ceil(e/t)]}var Zw,Yw=C(()=>{"use strict";kt(),ke(),Zw=class{constructor(e){this.maxTextureSize=e}computeTextureWH(e,t){let n=this.computeTexture(e,t);return t&&t.isPacked&&(n[0]/=2,n[1]/=2),t&&t.reverseWH?[n[1],n[0]]:n}computeTexture(e,t){let n=t&&t.isPacked;if(e.length===0)return n?[2,2]:[1,1];let a=this.maxTextureSize;if(t&&t.breakAxis!==void 0){let d=t.breakAxis>=e.length?1:e.slice(t.breakAxis).reduce((o,r)=>o*r),c=t.breakAxis<=0?1:e.slice(0,t.breakAxis).reduce((o,r)=>o*r);if(d>a||c>a)We.verbose("TextureLayout",`Given width/height preferences were unattainable: shape:${e}, breakAxis:${t.breakAxis}`);else return[d,c]}let u=e.slice(0);n&&(a=a*2,u=u.map((d,c)=>c>=u.length-2?u[c]%2===0?u[c]:u[c]+1:u[c]),u.length===1&&(u=[2,u[0]])),u.length!==2&&(u=ai(u).newShape);let l=FO(u);return u.length<=1&&l<=a?[1,l]:u.length===2&&u[0]<=a&&u[1]<=a?u:u.length===3&&u[0]*u[1]<=a&&u[2]<=a?[u[0]*u[1],u[2]]:u.length===3&&u[0]<=a&&u[1]*u[2]<=a?[u[0],u[1]*u[2]]:u.length===4&&u[0]*u[1]*u[2]<=a&&u[3]<=a?[u[0]*u[1]*u[2],u[3]]:u.length===4&&u[0]<=a&&u[1]*u[2]*u[3]<=a?[u[0],u[1]*u[2]*u[3]]:n?If(l/4).map(d=>d*2):If(l)}}}),Jw,LO=C(()=>{"use strict";ke(),br(),qe(),Yw(),Xt(),Jw=class extends En{constructor(e){super(e)}getFunctions(){return{...this.offsetToCoords(),...this.coordsToOffset(),...this.toVec(),...this.valueFrom(),...this.getCommonUtilFuncs(),...this.getInputsSamplingSnippets(),...this.getOutputSamplingSnippet()}}getCustomTypes(){return{}}offsetToCoords(){let e="offsetToCoords";return{offsetToCoords:new Y(`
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
      `)}}getOutputSamplingSnippet(){let e=this.context.outputTextureLayout;return e.isPacked?this.getPackedOutputSamplingSnippet(e):this.getUnpackedOutputSamplingSnippet(e)}getPackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],a={},u="getOutputCoords";switch(t.length){case 0:a[u]=this.getOutputScalarCoords();break;case 1:a[u]=this.getOutputPacked1DCoords(t,n);break;case 2:a[u]=this.getOutputPacked2DCoords(t,n);break;case 3:a[u]=this.getOutputPacked3DCoords(t,n);break;default:a[u]=this.getOutputPackedNDCoords(t,n)}let l=`
      void setOutput(vec4 val) {
        ${Te(this.context.glContext.version).output} = val;
      }
    `,d="floatTextureSetRGBA";return a[d]=new Y(l),a}getUnpackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],a={},u="getOutputCoords";switch(t.length){case 0:a[u]=this.getOutputScalarCoords();break;case 1:a[u]=this.getOutputUnpacked1DCoords(t,n);break;case 2:a[u]=this.getOutputUnpacked2DCoords(t,n);break;case 3:a[u]=this.getOutputUnpacked3DCoords(t,n);break;case 4:a[u]=this.getOutputUnpacked4DCoords(t,n);break;case 5:a[u]=this.getOutputUnpacked5DCoords(t,n);break;case 6:a[u]=this.getOutputUnpacked6DCoords(t,n);break;default:throw new Error(`Unsupported output dimensionality: ${t.length}`)}let l=`
        void setOutput(float val) {
          ${Te(this.context.glContext.version).output} = vec4(val, 0, 0, 0);
        }
    `,d="floatTextureSetR";return a[d]=new Y(l),a}getOutputScalarCoords(){return new Y(`
      int getOutputCoords() {
        return 0;
      }
    `)}getOutputPacked1DCoords(e,t){let n=t,a="";return n[0]===1?(a=`
          int getOutputCoords() {
            return 2 * int(TexCoords.y * ${n[1]}.0);
          }
        `,new Y(a)):n[1]===1?(a=`
          int getOutputCoords() {
            return 2 * int(TexCoords.x * ${n[0]}.0);
          }
        `,new Y(a)):(a=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                 vec2(${n[0]}, ${n[1]}));
          return 2 * (resTexRC.y * ${n[0]} + resTexRC.x);
        }
      `,new Y(a))}getOutputPacked2DCoords(e,t){let n="";if(ii.arraysEqual(e,t))return n=`
        ivec2 getOutputCoords() {
          return 2 * ivec2(TexCoords.xy * vec2(${t[0]}, ${t[1]}));
        }
      `,new Y(n);let a=t,u=Math.ceil(e[1]/2);return n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${a[0]}, ${a[1]}));

          int index = resTexRC.y * ${a[0]} + resTexRC.x;

          // reverse r and c order for packed texture
          int r = imod(index, ${u}) * 2;
          int c = 2 * (index / ${u});

          return ivec2(r, c);
        }
      `,new Y(n)}getOutputPacked3DCoords(e,t){let n=[t[0],t[1]],a=Math.ceil(e[2]/2),u=a*Math.ceil(e[1]/2),l=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${n[0]}, ${n[1]}));
          int index = resTexRC.y * ${n[0]} + resTexRC.x;

          int b = index / ${u};
          index -= b * ${u};

          // reverse r and c order for packed texture
          int r = imod(index, ${a}) * 2;
          int c = 2 * (index / ${a});

          return ivec3(b, r, c);
        }
      `;return new Y(l)}getOutputPackedNDCoords(e,t){let n=[t[0],t[1]],a=Math.ceil(e[e.length-1]/2),u=a*Math.ceil(e[e.length-2]/2),l=u,d="",c="b, r, c";for(let r=2;r<e.length-1;r++)l*=e[e.length-r-1],d=`
      int b${r} = index / ${l};
      index -= b${r} * ${l};
    `+d,c=`b${r}, `+c;let o=`
      ivec${e.length} getOutputCoords() {
        ivec2 resTexRC = ivec2(TexCoords.xy *
                              vec2(${n[0]}, ${n[1]}));
        int index = resTexRC.y * ${n[0]} + resTexRC.x;

        ${d}

        int b = index / ${u};
        index -= b * ${u};

        // reverse r and c order for packed texture
        int r = imod(index, ${a}) * 2;
        int c = 2 * (index / ${a});

        return ivec${e.length}(${c});
      }
    `;return new Y(o)}getOutputUnpacked1DCoords(e,t){let n=`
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
      `;return new Y(n)}getOutputUnpacked3DCoords(e,t){let n="",a=e.length,u=null;a<2&&(u=[]),u=new Array(a-1),u[a-2]=e[a-1];for(let c=a-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d"],d=u.map((c,o)=>{let r=`int ${l[o]} = index / ${c}`,i=o===u.length-1?`int ${l[o+1]} = index - ${l[o]} * ${c}`:`index -= ${l[o]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec3(r, c, d);
        }
      `,new Y(n)}getOutputUnpacked4DCoords(e,t){let n="",a=e.length,u=null;a<2&&(u=[]),u=new Array(a-1),u[a-2]=e[a-1];for(let c=a-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d","d2"],d=u.map((c,o)=>{let r=`int ${l[o]} = index / ${c}`,i=o===u.length-1?`int ${l[o+1]} = index - ${l[o]} * ${c}`:`index -= ${l[o]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
      ivec4 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec4(r, c, d, d2);
        }
      `,new Y(n)}getOutputUnpacked5DCoords(e,t){let n="",a=e.length,u=null;a<2&&(u=[]),u=new Array(a-1),u[a-2]=e[a-1];for(let c=a-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d","d2","d3"],d=u.map((c,o)=>{let r=`int ${l[o]} = index / ${c}`,i=o===u.length-1?`int ${l[o+1]} = index - ${l[o]} * ${c}`:`index -= ${l[o]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
      ivec5 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec5(r, c, d, d2, d3);
        }
      `,new Y(n)}getOutputUnpacked6DCoords(e,t){let n="",a=e.length,u=null;a<2&&(u=[]),u=new Array(a-1),u[a-2]=e[a-1];for(let c=a-3;c>=0;--c)u[c]=u[c+1]*e[c+1];let l=["r","c","d","d2","d3","d4"],d=u.map((c,o)=>{let r=`int ${l[o]} = index / ${c}`,i=o===u.length-1?`int ${l[o+1]} = index - ${l[o]} * ${c}`:`index -= ${l[o]} * ${c}`;return`${r}; ${i};`}).join("");return n=`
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
        }`),e}getInputsSamplingSnippets(){let e={},t=this.context.outputTextureLayout;return this.context.programInfo.inputNames.forEach((n,a)=>{let u=this.context.inputTextureLayouts[a],l=Na(n);u.isPacked?e[l]=this.getPackedSamplerFromInput(l,n,u):e[l]=this.getUnpackedSamplerFromInput(l,n,u);let d=aS(n);u.unpackedShape.length<=t.unpackedShape.length&&(u.isPacked?e[d]=this.getPackedSamplerAtOutputCoords(d,u,t,n):e[d]=this.getUnpackedSamplerAtOutputCoords(d,u,t,n))}),e}getPackedSamplerAtOutputCoords(e,t,n,a){let u=t.unpackedShape,l=n.unpackedShape,d=Na(a),c=u.length,o=l.length,r=Lt.getBroadcastDims(u,l),i=mr(o),s=o-c,p,h=xn();c===0?p="":o<2&&r.length>=1?p="coords = 0;":p=r.map(O=>`coords.${h[O+s]} = 0;`).join(`
`);let m="";o<2&&c>0?m="coords":m=u.map((O,E)=>`coords.${h[E+s]}`).join(", ");let b="return outputValue;",x=he.size(u)===1,$=he.size(l)===1;if(c===1&&!x&&!$)b=`
        return vec4(outputValue.xy, outputValue.xy);
      `;else if(x&&!$)o===1?b=`
          return vec4(outputValue.x, outputValue.x, 0., 0.);
        `:b=`
          return vec4(outputValue.x);
        `;else if(r.length){let O=c-2,E=c-1;r.indexOf(O)>-1&&r.indexOf(E)>-1?b="return vec4(outputValue.x);":r.indexOf(O)>-1?b="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":r.indexOf(E)>-1&&(b="return vec4(outputValue.xx, outputValue.zz);")}let _=`
        int lastDim = coords.${h[o-1]};
        coords.${h[o-1]} = coords.${h[o-2]};
        coords.${h[o-2]} = lastDim;
      `,S=`
      vec4 ${e}() {
        ${i} coords = getOutputCoords();
        ${_}
        ${p}
        vec4 outputValue = ${d}(${m});
        ${b}
      }
    `;return new Y(S,["coordinates.getOutputCoords"])}getUnpackedSamplerAtOutputCoords(e,t,n,a){let u=[n.width,n.height],l=[t.width,t.height],d=t.unpackedShape.length,c=n.unpackedShape.length,o=t.unpackedShape,r=n.unpackedShape,i=Na(a);if(d===c&&ii.arraysEqual(l,u)){let _=`
          float ${e}() {
            return sampleTexture(${a}, TexCoords);
          }
        `;return new Y(_,["coordinates.sampleTexture"])}let s=mr(c),p=Lt.getBroadcastDims(o,r),h=c-d,m,b=xn();d===0?m="":c<2&&p.length>=1?m="coords = 0;":m=p.map(_=>`coords.${b[_+h]} = 0;`).join(`
`);let x="";c<2&&d>0?x="coords":x=t.unpackedShape.map((_,S)=>`coords.${b[S+h]}`).join(", ");let $=`
        float ${e}() {
          ${s} coords = getOutputCoords();
          ${m}
          return ${i}(${x});
        }
      `;return new Y($,["coordinates.getOutputCoords"])}getPackedSamplerFromInput(e,t,n){switch(n.unpackedShape.length){case 0:return this.getPackedSamplerScalar(e,t);case 1:return this.getPackedSampler1D(e,t,n);case 2:return this.getPackedSampler2D(e,t,n);case 3:return this.getPackedSampler3D(e,t,n);default:return this.getPackedSamplerND(e,t,n)}}getUnpackedSamplerFromInput(e,t,n){let a=n.unpackedShape;switch(a.length){case 0:return this.getUnpackedSamplerScalar(e,t,n);case 1:return this.getUnpackedSampler1D(e,t,n);case 2:return this.getUnpackedSampler2D(e,t,n);case 3:return this.getUnpackedSampler3D(e,t,n);case 4:return this.getUnpackedSampler4D(e,t,n);case 5:return this.getUnpackedSampler5D(e,t,n);case 6:return this.getUnpackedSampler6D(e,t,n);default:throw new Error(`Unsupported dimension ${a.length}-D`)}}getPackedSamplerScalar(e,t){let n=Te(this.context.glContext.version),a=`
          vec4 ${e}() {
            return ${n.texture2D}(${t}, halfCR);
          }
        `;return new Y(a)}getPackedSampler1D(e,t,n){let a=[n.width,n.height],u=[a[1],a[0]],l=Te(this.context.glContext.version),d=`vec4 ${e}(int index) {
      vec2 uv = packedUVfrom1D(
      ${u[0]}, ${u[1]}, index);
      return ${l.texture2D}(${t}, uv);
    }`;return new Y(d,["coordinates.packedUVfrom1D"])}getPackedSampler2D(e,t,n){let a=n.unpackedShape,u=[n.width,n.height],l=Te(this.context.glContext.version),d=u[0],c=u[1];if(u!=null&&ii.arraysEqual(a,u)){let s=`vec4 ${e}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${c}.0, ${d}.0);
        return ${l.texture2D}(${t}, uv);
      }`;return new Y(s)}let o=u,r=Math.ceil(a[1]/2),i=`vec4 ${e}(int row, int col) {
      vec2 uv = packedUVfrom2D(${o[1]}, ${o[0]}, ${r}, row, col);
      return ${l.texture2D}(${t}, uv);
    }`;return new Y(i,["coordinates.packedUVfrom2D"])}getPackedSampler3D(e,t,n){let a=n.unpackedShape,u=[n.width,n.height],l=[u[0],u[1]],d=Te(this.context.glContext.version);if(a[0]===1){let p=a.slice(1),h=[1,2],m=Un(a,p),b=["b","row","col"],x=JSON.parse(JSON.stringify(n));x.unpackedShape=m;let $=this.getPackedSamplerFromInput(e,t,x),_=`${$.routineBody}
      vec4 ${e}(int b, int row, int col) {
        return ${e}(${Vn(b,h)});
      } `;return new Y(_,$.dependencies)}let c=l[0],o=l[1],r=Math.ceil(a[2]/2),i=r*Math.ceil(a[1]/2),s=`vec4 ${e}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${o}, ${c}, ${i}, ${r}, b, row, col);
      return ${d.texture2D}(${t}, uv);}`;return new Y(s,["coordinates.packedUVfrom3D"])}getPackedSamplerND(e,t,n){let a=n.unpackedShape,u=a.length,l=[n.width,n.height],d=Te(this.context.glContext.version),c=[l[0],l[1]],o=c[1],r=c[0],i=Math.ceil(a[u-1]/2),s=i*Math.ceil(a[u-2]/2),p="int b, int row, int col",h=`b * ${s} + (row / 2) * ${i} + (col / 2)`;for(let b=2;b<u-1;b++)p=`int b${b}, `+p,s*=a[u-b-1],h=`b${b} * ${s} + `+h;let m=`vec4 ${e}(${p}) {
      int index = ${h};
      int texR = index / ${r};
      int texC = index - texR * ${r};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}, ${o});
      return ${d.texture2D}(${t}, uv);
    }`;return new Y(m)}getUnpackedSamplerScalar(e,t,n){let[a,u]=[n.width,n.height];if(a===1&&u===1){let d=`
          float ${e}() {
            return sampleTexture(${t}, halfCR);
          }
        `;return new Y(d,["coordinates.sampleTexture"])}let l=`
        float ${e}() {
          int offset_${t} = coordsToOffset(TexCoords, ${a}, ${u});
          vec2 uv = uvFromFlat(${a}, ${u}, offset_${t});
          return sampleTexture(${t}, uv);
        }
      `;return new Y(l,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler1D(e,t,n){let a=n.width,u=n.height;if(u===1&&a===1){let d=`
        float ${e}(int index) {
          return sampleTexture(${t}, halfCR);
        }
      `;return new Y(d,["coordinates.sampleTexture"])}if(u===1){let d=`
          float ${e}(int index) {
            vec2 uv = vec2((float(index) + 0.5) / ${a}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(d,["coordinates.sampleTexture"])}if(a===1){let d=`
          float ${e}(int index) {
            vec2 uv = vec2(0.5, (float(index) + 0.5) / ${u}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(d,["coordinates.sampleTexture"])}let l=`
        float ${e}(int index) {
          vec2 uv = uvFromFlat(${a}, ${u}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new Y(l,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler2D(e,t,n){let a=n.unpackedShape,u=[n.height,n.width];if(u!=null&&ii.arraysEqual(a,u)){let s=u[1],p=u[0],h=`
          float ${e}(int row, int col) {
            vec2 uv = (vec2(row, col) + halfCR) / vec2(${s}.0, ${p}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(h,["coordinates.sampleTexture"])}let{newShape:l,keptDims:d}=ai(a),c=l;if(c.length<a.length){let s=Un(a,c),p=JSON.parse(JSON.stringify(n));p.unpackedShape=s;let h=["col","row"],m=`
          ${this.getUnpackedSamplerFromInput(e,t,p).routineBody}
          float ${e}(int row, int col) {
            return ${e}(${Vn(h,d)});
          }
        `;return new Y(m,["coordinates.sampleTexture"])}let o=u[1],r=u[0];if(r===1){let s=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${o}, ${r});
            float index = dot(vec3(row, col, offset_${t}), vec3(${a[1]}, 1, 1));
            vec2 uv = vec2(0.5, (index + 0.5) / ${o}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(s,["coordinates.sampleTexture","coordinates.coordsToOffset"])}if(o===1){let s=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${o}, ${r});
            float index = dot(vec3(row, col, offset_${t}), vec3(${a[1]}, 1, 1));
            vec2 uv = vec2((index + 0.5) / ${r}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(s,["coordinates.sampleTexture","coordinates.coordsToOffset"])}let i=`
        float ${e}(int row, int col) {
          int index = col * ${a[1]} + row;
          vec2 uv = uvFromFlat(${o}, ${r}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new Y(i,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler3D(e,t,n){let a=n.unpackedShape,u=a[1]*a[2],l=a[2],{newShape:d,keptDims:c}=ai(a),o=d;if(o.length<a.length){let p=Un(a,o),h=["batch","col","row"],m=JSON.parse(JSON.stringify(n));m.unpackedShape=p;let b=this.getUnpackedSamplerFromInput(e,t,m),x=c.reverse(),$=`
          ${b.routineBody}
          float ${e}(int batch, int row, int col) {
            return ${e}(${Vn(h,x)});
          }
        `;return new Y($,b.dependencies)}let r=n.width,i=n.height,s=`
          float ${e}(int depth, int row, int col) {
            // Explicitly use integer operations as dot() only works on floats.
            int index = depth * ${u} + col * ${l} + row;
            vec2 uv = uvFromFlat(${r}, ${i}, index);
            return sampleTexture(${t}, uv);
          }
      `;return new Y(s,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler4D(e,t,n){let a=n.unpackedShape,u=a[3],l=a[2]*u,d=a[1]*l,c=n.width,o=n.height,r=`
        float ${e}(int row, int col, int depth, int depth2) {
          int index = row * ${d} + col * ${l} +
              depth2 * ${u} + depth;
          vec2 uv = uvFromFlat(${c}, ${o}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new Y(r,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler5D(e,t,n){let a=n.unpackedShape,u=a[4],l=a[3]*u,d=a[2]*l,c=a[1]*d,{newShape:o,keptDims:r}=ai(a);if(o.length<a.length){let h=Un(a,o),m=["row","col","depth","depth2","depth3"],b=JSON.parse(JSON.stringify(n));b.unpackedShape=h;let x=`
          ${this.getUnpackedSamplerFromInput(e,t,b).routineBody}
          float ${e}(int row, int col, int depth, int depth2, int depth3) {
            return ${e}(${Vn(m,r)});
          }
        `;return new Y(x,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let i=n.width,s=n.height,p=`
        float ${e}(int row, int col, int depth, int depth2, int depth3) {
          int index = row * ${c} + col * ${d} + depth * ${l} +
          depth3 * ${u} + depth2;
          vec2 uv = uvFromFlat(${i}, ${s}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new Y(p,["coordinates.sampleTexture","coordinates.uvFromFlat"])}getUnpackedSampler6D(e,t,n){let a=n.unpackedShape,u=a[5],l=a[4]*u,d=a[3]*l,c=a[2]*d,o=a[1]*c,{newShape:r,keptDims:i}=ai(a);if(r.length<a.length){let m=Un(a,r),b=["row","col","depth","depth2","depth3","depth4"],x=JSON.parse(JSON.stringify(n));x.unpackedShape=m;let $=`
            ${this.getUnpackedSamplerFromInput(e,t,x).routineBody}
            float ${e}(int row, int col, int depth,
              int depth2, int depth3, int depth4) {
              return ${e}(${Vn(b,i)});
            }
          `;return new Y($,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let s=n.width,p=n.height,h=`
          float ${e}(int row, int col, int depth,
            int depth2, int depth3, int depth4) {
            int index = row * ${o} + col * ${c} + depth * ${d} +
            depth2 * ${l} + depth3 * ${u} + depth4;
            vec2 uv = uvFromFlat(${s}, ${p}, index);
            return sampleTexture(${t}, uv);
          }
        `;return new Y(h,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}toVec(){let e=this.context.outputTextureLayout,t=e.shape.length,n=e.strides,a=e.width,u=e.height,l=[];for(let c=0;c<t-1;++c)l.push(`
        c[${c}] = offset / ${n[c]};`),l.push(`
        offset -= c[${c}] * ${n[c]};`);l.push(`
        c[${t-1}] = offset;`);let d=`
      void toVec(vec2 texCoords, out int c[${t}]) {
        int offset = coordsToOffset(texCoords, ${a}, ${u});
        ${l.join("")}
      }
      void toVec(int offset, out int c[${t}]) {
        ${l.join("")}
      }
    `;return{toVec:new Y(d,["coordinates.coordsToOffset"])}}valueFrom(){let e={};return this.context.programInfo.inputNames.forEach((t,n)=>{let a=this.context.inputTextureLayouts[n],u=(a.unpackedShape.length>0?a.unpackedShape:a.shape).length,l=`_${t}`;e[l]=new Y(this.getValueFromSingle(t,u,a.width,a.height,!1),[`shapeUtils.indicesToOffset${l}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"]),l=l+"_T",e[l]=new Y(this.getValueFromSingle(t,u,a.width,a.height,!0),[`shapeUtils.indicesToOffset${l}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"])}),e}getValueFromSingle(e,t,n,a,u){let l=`_${e}`;u&&(l=l+"_T");let d=Te(this.context.glContext.version);return`
        float ${l}(int m[${t}]) {
          int offset = indicesToOffset${l}(m);
          vec2 coords = offsetToCoords(offset, ${n}, ${a});
          float value = getColorAsFloat(${d.texture2D}(${e}, coords));
          return value;
        }
        `}getPackedValueFrom(e,t,n,a,u){let l=`_${e}_Pack`;u&&(l=l+"_T");let d=Te(this.context.glContext.version);return`
        vec4 ${l}(int m[${t}]) {
          int offset = indicesToOffset_${e}(m);
          vec2 coords = offsetToCoords(offset, ${n}, ${a});
          return ${d.texture2D}(${e}, coords);
        }
        `}}}),Qw,jO=C(()=>{"use strict";br(),Qw=class Uu extends En{constructor(t){super(t)}getFunctions(){return{...this.encodeFloat32(),...this.decodeFloat32()}}getCustomTypes(){return{}}encodeFloat32(){return{encode:new Y(`highp vec4 encode(highp float f) {
        return vec4(f, 0.0, 0.0, 0.0);
      }
        `)}}decodeFloat32(){return{decode:new Y(`highp float decode(highp vec4 rgba) {
        return rgba.r;
      }
        `)}}encodeUint8(){let t=Uu.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{encode:new Y(`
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
        `)}}decodeUint8(){let t=Uu.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{decode:new Y(`
        highp float decode(highp vec4 rgba) {
          rgba = rgba * 255.0; // values need to be de-normalized from [0,1] to [0,255]
          ${t}
          highp float Sign = 1.0 - step(128.0,rgba[0])*2.0;
          highp float Exponent = 2.0 * mod(rgba[0],128.0) + step(128.0,rgba[1]) - 127.0;
          highp float Mantissa = mod(rgba[1],128.0)*65536.0 + rgba[2]*256.0 +rgba[3] + float(0x800000);
          highp float Result =  Sign * exp2(Exponent) * (Mantissa * exp2(-23.0 ));
          return Result;
      }
        `)}}static isLittleEndian(){let t=new ArrayBuffer(4),n=new Uint32Array(t),a=new Uint8Array(t);if(n[0]=3735928559,a[0]===239)return!0;if(a[0]===222)return!1;throw new Error("unknown endianness")}}}),e1,UO=C(()=>{"use strict";br(),qe(),e1=class extends En{constructor(e){super(e)}getFunctions(){return{...this.setFragColor(),...this.getColorAsFloat()}}getCustomTypes(){return{}}setFragColor(){let e=Te(this.context.glContext.version);return{setFragColor:new Y(`
        void setFragColor(float value) {
            ${e.output} = encode(value);
        }
        `,["encoding.encode"])}}getColorAsFloat(){return{getColorAsFloat:new Y(`
        float getColorAsFloat(vec4 color) {
            return decode(color);
        }
        `,["encoding.decode"])}}}}),t1,VO=C(()=>{"use strict";br(),t1=class si extends En{constructor(t){super(t)}getFunctions(){return{...this.bcastIndex(),...this.bcastMatmulIndex(),...this.offsetToIndices(),...this.indicesToOffset(),...this.incrementIndices()}}getCustomTypes(){return{}}bcastIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((a,u)=>{let l=this.context.inputTextureLayouts[u].unpackedShape;if(l.length<=t){let d=l.length,c=t-d,o=`bcastIndices_${a}`,r="";for(let s=0;s<d;++s)r+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${c+s}]), ${l[s]}.0) );
          `;let i=`
        void ${o} (int bcastedIndices[${t}], out int realIndices[${d}]) {
          ${r}
        }
        `;n[o]=new Y(i)}}),n}bcastMatmulIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((a,u)=>{let l=this.context.inputTextureLayouts[u].shape;if(!(l.length<2||l.length>t)){let d=l.length,c=t-d,o=`bcastMatmulIndices_${a}`,r="";for(let s=0;s<d-2;++s)r+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${c+s}]), ${l[s]}.0) );
          `;let i=`
        void ${o}(int bcastedIndices[${t}], out int realIndices[${d}]) {
          ${r}
          realIndices[${d-1}] = bcastedIndices[${t-1}];
          realIndices[${d-2}] = bcastedIndices[${t-2}];
        }
        `;n[o]=new Y(i)}}),n}indicesToOffset(){let t={};return this.context.programInfo.inputNames.forEach((n,a)=>{let u=this.context.inputTextureLayouts[a].shape,l=this.context.inputTextureLayouts[a].strides,d=u.length,c=`indicesToOffset_${n}`;t[c]=new Y(si.indexToOffsetSingle(c,d,l)),c=`indicesToOffset_${n}_T`,t[c]=new Y(si.indexToOffsetSingle(c,d,l.slice().reverse()))}),t}static indexToOffsetSingle(t,n,a){let u="";for(let l=n-1;l>=0;--l)u+=`
        offset += indices[${l}] * ${a[l]};
        `;return`
      int ${t}(int indices[${n}]) {
        int offset = 0;
        ${u}
        return offset;
      }
      `}offsetToIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,a)=>{let u=this.context.inputTextureLayouts[a].shape,l=this.context.inputTextureLayouts[a].strides,d=u.length,c=`offsetToIndices_${n}`;t[c]=new Y(si.offsetToIndicesSingle(c,d,l)),c=`offsetToIndices_${n}_T`,t[c]=new Y(si.offsetToIndicesSingle(c,d,l.slice().reverse()))}),t}static offsetToIndicesSingle(t,n,a){let u=[];for(let l=0;l<n-1;++l)u.push(`
      indices[${l}] = offset / ${a[l]};`),u.push(`
        offset -= indices[${l}] * ${a[l]};`);return u.push(`
      indices[${n-1}] = offset;`),`
      void ${t}(int offset, out int indices[${n}]) {
        ${u.join("")}
      }
      `}incrementIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,a)=>{let u=this.context.inputTextureLayouts[a].shape,l=u.length,d=`incrementIndices_${n}`,c="";for(let r=0;r<l;++r)c+=`
        shape[${r}] = ${u[r]};`;let o=`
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
        `;t[d]=new Y(o)}),t}}}),r1,qO=C(()=>{"use strict";br(),r1=class extends En{constructor(e){super(e)}getCustomTypes(){return{}}getFunctions(){return{...this.binaryVecFunctions(),...this.copyVec(),...this.setVecItem(),...this.getVecItem()}}binaryVecFunctions(){let e=this.context.outputTextureLayout.shape.length,t={add:"+=",sub:"-=",mul:"*=",div:"/="},n={};for(let a in t){let u=`${a}Vec`,l="";for(let c=0;c<e;++c)l+=`
          dest[${c}] ${t[a]} src[${c}];
          `;let d=`
        void ${u}(int src[${e}], out int dest[${e}]) {
          ${l}
        }
        `;n[u]=new Y(d)}return n}copyVec(){let e=this.context.outputTextureLayout.shape.length,t="";for(let a=0;a<e;++a)t+=`
        dest[${a}] = src[${a}];
        `;let n=`
      void copyVec(int src[${e}], out int dest[${e}]) {
        ${t}
      }
      `;return{copyVec:new Y(n)}}setVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index =${e} + index;
        if (index == 0)
            m[0] = value;
        `;for(let a=1;a<e-1;++a)t+=`
        else if (index == ${a})
            m[${a}] = value;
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
      `;for(let a=1;a<e-1;++a)t+=`
        else if (index == ${a})
            return m[${a}];
      `;t+=`
        else
            return m[${e-1}];
        `;let n=`
      int getVecItem(int m[${e}], int index) {
        ${t}
      }
    `;return{getVecItem:new Y(n)}}}}),Vu,GO=C(()=>{"use strict";LO(),jO(),UO(),VO(),qO(),Vu={encoding:Qw,fragcolor:e1,vec:r1,shapeUtils:t1,coordinates:Jw}}),n1,WO=C(()=>{"use strict";br(),RO(),GO(),qe(),n1=class{constructor(e,t,n,a){this.libs={},this.glslLibRoutineDependencyGraph={},this.context=new U0(e,t,n,a),Object.keys(Vu).forEach(l=>{let d=new Vu[l](this.context);this.libs[l]=d});let u=this.glslLibRoutineDependencyGraph;for(let l in this.libs){let d=this.libs[l].getFunctions();for(let c in d){let o=l+"."+c,r;u[o]?(r=u[o],r.routineBody=d[c].routineBody):(r=new Eu(o,d[c].routineBody),u[o]=r);let i=d[c].dependencies;if(i)for(let s=0;s<i.length;++s)if(u[i[s]])r.addDependency(u[i[s]]);else{let p=new Eu(i[s]);u[i[s]]=p,r.addDependency(p)}}}}preprocess(){let e=this.context.programInfo,t=e.shaderSource;return this.context.programInfo.hasMain||(t=`${t}
      ${oS(this.context.glContext.version,this.context.outputTextureLayout.shape.length)}`),t=zO(t),`${iS(this.context.glContext.version)}
    ${this.getUniforms(e.inputNames,e.variables)}
    ${this.getImports(t)}
    ${t}`}getImports(e){let t=this.selectGlslLibRoutinesToBeIncluded(e);if(t.length===0)return"";let n="";for(let a=0;a<t.length;++a)if(t[a].routineBody)n+=t[a].routineBody+`
`;else throw new Error(`Missing body for the Glsl Library routine: ${t[a].name}`);return n}selectGlslLibRoutinesToBeIncluded(e){let t=[];return Object.keys(this.glslLibRoutineDependencyGraph).forEach(n=>{let a=n.split(".")[1];e.indexOf(a)!==-1&&t.push(this.glslLibRoutineDependencyGraph[n])}),V0.returnOrderedNodes(t)}getUniforms(e,t){let n=[];if(e)for(let a of e)n.push(`uniform sampler2D ${a};`);if(t)for(let a of t)n.push(`uniform ${a.type} ${a.name}${a.arrayLength?`[${a.arrayLength}]`:""};`);return n.join(`
`)}}}),i1,HO=C(()=>{"use strict";tt(),kt(),WO(),qe(),i1=class{constructor(e,t,n){this.profiler=e,this.glContext=t,this.textureLayoutStrategy=n,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n){this.profiler.event("op",`ProgramManager.run ${e.programInfo.name??"unknown kernel"}`,()=>{let a=this.glContext.gl,u=e.program;a.useProgram(u);try{this.bindOutput(n),this.attributesBound||this.bindAttributes(e.attribLocations),this.bindUniforms(e.uniformLocations,e.programInfo.variables??[],t)}catch(l){throw We.error("ProgramManager",e.programInfo.shaderSource),l}this.profiler.event("backend","GlContext.draw()",()=>{this.glContext.draw()})},this.glContext)}dispose(){this.vertexShader&&this.glContext.deleteShader(this.vertexShader),this.repo.forEach(e=>this.glContext.deleteProgram(e.program))}build(e,t,n){return this.profiler.event("backend","ProgramManager.build",()=>{let a=new n1(this.glContext,e,t,n),u=a.preprocess(),l=this.compile(u);return{programInfo:e,program:l,uniformLocations:this.getUniformLocations(l,a.context.programInfo.inputNames,a.context.programInfo.variables),attribLocations:this.getAttribLocations(l)}})}compile(e){if(!this.vertexShader){We.verbose("ProrgramManager","Compiling and caching Vertex shader for the first time");let a=nS(this.glContext.version);this.vertexShader=this.glContext.compileShader(a,this.glContext.gl.VERTEX_SHADER)}le.debug&&We.verbose("ProrgramManager",`FragShader:
${e}
`);let t=this.glContext.compileShader(e,this.glContext.gl.FRAGMENT_SHADER),n=this.glContext.createProgram(this.vertexShader,t);return this.glContext.deleteShader(t),n}bindOutput(e){let t=e.width,n=e.height;We.verbose("ProrgramManager",`Binding output texture to Framebuffer: w/h=${t}/${n}, shape=${e.shape}, type=${e.tensor.type}`),this.glContext.attachFramebuffer(e.texture,t,n)}bindAttributes(e){let t=e.position,n=e.textureCoord;this.glContext.setVertexAttributes(t,n),this.attributesBound=!0}bindUniforms(e,t,n){let a=this.glContext.gl,u=0;for(let{name:l,type:d,location:c,arrayLength:o}of e){let r=t.find(i=>i.name===l)?.data;if(d!=="sampler2D"&&!r)throw new Error(`variable '${l}' does not have data defined in program info`);switch(d){case"sampler2D":this.bindTexture(n[u],c,u),u++;break;case"float":o?a.uniform1fv(c,r):a.uniform1f(c,r);break;case"int":o?a.uniform1iv(c,r):a.uniform1i(c,r);break;default:throw new Error(`Uniform not implemented: ${d}`)}}}bindTexture(e,t,n){this.glContext.bindTextureToUniform(e.texture,n,t)}getAttribLocations(e){return{position:this.getAttribLocation(e,"position"),textureCoord:this.getAttribLocation(e,"textureCoord")}}getUniformLocations(e,t,n){let a=[];if(t)for(let u of t)a.push({name:u,type:"sampler2D",location:this.getUniformLocation(e,u)});if(n)for(let u of n)a.push({...u,location:this.getUniformLocation(e,u.name)});return a}getUniformLocation(e,t){let n=this.glContext.gl.getUniformLocation(e,t);if(n===null)throw new Error(`Uniform ${t} not found.`);return n}getAttribLocation(e,t){return this.glContext.gl.getAttribLocation(e,t)}}}),o1,KO=C(()=>{"use strict";kt(),go(),o1=class{constructor(e,t,n,a){this.glContext=e,this.layoutStrategy=t,this.profiler=n,this.config=a,this.pendingRead=new Map,a.reuseTextures&&(this.inUseTextures=new Map,this.idleTextures=new Map,this.textureLookup=new Map)}createTextureFromLayout(e,t,n,a){let u=this.toEncoderType(e),l=this.glContext.getEncoder(u,t.channels||1,a);if(t.isPacked&&a===1)throw new Error("not implemented");let d=t.width,c=t.height,o,r;if(this.config.reuseTextures){o=`${d}x${c}_${l.format}_${l.internalFormat}_${l.textureType}`,r=this.inUseTextures.get(o),r||(r=[],this.inUseTextures.set(o,r));let s=this.idleTextures.get(o);if(s&&s.length>0){let p=s.pop();return r.push(p),a===1&&this.glContext.updateTexture(p,d,c,l,this.toTextureData(e,n)),p}}We.verbose("TextureManager",`Creating new texture of size ${t.width}x${t.height}`);let i=this.glContext.allocateTexture(d,c,l,this.toTextureData(e,n));return this.config.reuseTextures&&(r.push(i),this.textureLookup.set(i,o)),i}readTexture(e,t,n){return n||(n=1),this.profiler.event("backend","TextureManager.readTexture",()=>{let a=e.shape.reduce((l,d)=>l*d)*n,u=this.glContext.readTexture(e.texture,e.width,e.height,a,this.toEncoderType(t),n);return this.toTensorData(t,u)})}async readTextureAsync(e,t,n){let a=e.tensor.dataId;if(n||(n=1),this.pendingRead.has(a)){let u=this.pendingRead.get(a);return new Promise(l=>u?.push(l))}return this.profiler.event("backend","TextureManager.readTextureAsync",async()=>{this.pendingRead.set(a,[]);let u=e.shape.reduce((o,r)=>o*r)*n;await this.glContext.createAndWaitForFence();let l=this.glContext.readTexture(e.texture,e.width,e.height,u,this.toEncoderType(t),n),d=this.toTensorData(t,l),c=this.pendingRead.get(a);return this.pendingRead.delete(a),c?.forEach(o=>o(d)),d})}readUint8TextureAsFloat(e){return this.profiler.event("backend","TextureManager.readUint8TextureAsFloat",()=>{let t=e.shape.reduce((a,u)=>a*u),n=this.glContext.readTexture(e.texture,e.width,e.height,t*4,"byte",4);return new Float32Array(n.buffer,n.byteOffset,t)})}releaseTexture(e,t){let n;if(this.config.reuseTextures&&(n=this.textureLookup.get(e.texture),n)){t&&this.textureLookup.delete(n);let a=this.inUseTextures.get(n);if(a){let u=a.indexOf(e.texture);if(u!==-1){a.splice(u,1);let l=this.idleTextures.get(n);l||(l=[],this.idleTextures.set(n,l)),l.push(e.texture)}}}(!n||t)&&(We.verbose("TextureManager",`Deleting texture of size ${e.width}x${e.height}`),this.glContext.deleteTexture(e.texture))}toTensorData(e,t){switch(e){case"int16":return t instanceof Int16Array?t:Int16Array.from(t);case"int32":return t instanceof Int32Array?t:Int32Array.from(t);case"int8":return t instanceof Int8Array?t:Int8Array.from(t);case"uint16":return t instanceof Uint16Array?t:Uint16Array.from(t);case"uint32":return t instanceof Uint32Array?t:Uint32Array.from(t);case"uint8":case"bool":return t instanceof Uint8Array?t:Uint8Array.from(t);case"float32":return t instanceof Float32Array?t:Float32Array.from(t);case"float64":return t instanceof Float64Array?t:Float64Array.from(t);default:throw new Error(`TensorData type ${e} is not supported`)}}toTextureData(e,t){if(t)return t instanceof Float32Array?t:new Float32Array(t)}toEncoderType(e){return"float"}clearActiveTextures(){this.glContext.clearActiveTextures()}}}),a1,XO=C(()=>{"use strict";kt(),iI(),wS(),NO(),HO(),Yw(),KO(),a1=class{constructor(e,t){this.backend=e,this.context=t,this.layoutStrategy=new Zw(e.glContext.maxTextureSize),this.programManager=new i1(this.context.profiler,e.glContext,this.layoutStrategy),this.textureManager=new o1(e.glContext,this.layoutStrategy,this.context.profiler,{reuseTextures:e.textureCacheMode==="full"}),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map,this.pack=e.pack,this.pack2unpackMap=new Map,this.unpack2packMap=new Map}createInferenceHandler(){return new F0(this)}onGraphInitialized(e){let t=e.getValues().filter(n=>n.from===-1&&n.tensor).map(n=>n.tensor.dataId);this.initializers=new Set(t)}isInitializer(e){return this.initializers?this.initializers.has(e):!1}addInitializer(e){this.initializers.add(e)}getTextureData(e,t){return t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){We.verbose("WebGLSessionHandler","Storing Texture data in cache"),n?this.packedTextureDataCache.set(e,t):this.unpackedTextureDataCache.set(e,t)}dispose(){this.programManager.dispose(),this.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.unpackedTextureDataCache=new Map}resolve(e,t,n){let a=rI(e,t,Kw);return{impl:a.opImpl,context:a.opInit?a.opInit(e,n):e}}}});function ZO(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}var qu,YO=C(()=>{"use strict";tt(),go(),go(),Xt(),qu=class{constructor(e,t){this.frameBufferBound=!1,this.itemsToPoll=[],this.gl=e,this.version=t,this.getExtensions(),this.vertexbuffer=this.createVertexbuffer(),this.framebuffer=this.createFramebuffer(),this.queryVitalParameters()}allocateTexture(e,t,n,a){let u=this.gl,l=u.createTexture();u.bindTexture(u.TEXTURE_2D,l),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE);let d=a?n.encode(a,e*t):null;return u.texImage2D(u.TEXTURE_2D,0,n.internalFormat,e,t,0,n.format,n.textureType,d),this.checkError(),l}updateTexture(e,t,n,a,u){let l=this.gl;l.bindTexture(l.TEXTURE_2D,e);let d=a.encode(u,t*n);l.texSubImage2D(l.TEXTURE_2D,0,0,0,t,n,a.format,a.textureType,d),this.checkError()}attachFramebuffer(e,t,n){let a=this.gl;a.bindTexture(a.TEXTURE_2D,e),a.bindFramebuffer(a.FRAMEBUFFER,this.framebuffer),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e,0),this.checkError(),a.viewport(0,0,t,n),a.scissor(0,0,t,n)}readTexture(e,t,n,a,u,l){let d=this.gl;l||(l=1),this.frameBufferBound||this.attachFramebuffer(e,t,n);let c=this.getEncoder(u,l),o=c.allocate(t*n);return d.bindTexture(d.TEXTURE_2D,e),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,e,0),d.readPixels(0,0,t,n,d.RGBA,c.textureType,o),this.checkError(),c.decode(o,a)}isFramebufferReady(){return!0}getActiveTexture(){let e=this.gl;return`TEXTURE${e.getParameter(this.gl.ACTIVE_TEXTURE)-e.TEXTURE0}`}getTextureBinding(){return this.gl.getParameter(this.gl.TEXTURE_BINDING_2D)}getFramebufferBinding(){return this.gl.getParameter(this.gl.FRAMEBUFFER_BINDING)}setVertexAttributes(e,t){let n=this.gl;n.vertexAttribPointer(e,3,n.FLOAT,!1,20,0),n.enableVertexAttribArray(e),t!==-1&&(n.vertexAttribPointer(t,2,n.FLOAT,!1,20,12),n.enableVertexAttribArray(t)),this.checkError()}createProgram(e,t){let n=this.gl,a=n.createProgram();return n.attachShader(a,e),n.attachShader(a,t),n.linkProgram(a),a}compileShader(e,t){let n=this.gl,a=n.createShader(t);if(!a)throw new Error(`createShader() returned null with type ${t}`);if(n.shaderSource(a,e),n.compileShader(a),n.getShaderParameter(a,n.COMPILE_STATUS)===!1)throw new Error(`Failed to compile shader: ${n.getShaderInfoLog(a)}
Shader source:
${e}`);return a}deleteShader(e){this.gl.deleteShader(e)}bindTextureToUniform(e,t,n){let a=this.gl;a.activeTexture(a.TEXTURE0+t),this.checkError(),a.bindTexture(a.TEXTURE_2D,e),this.checkError(),a.uniform1i(n,t),this.checkError()}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4),this.checkError()}checkError(){if(le.debug){let e=this.gl,t=e.getError(),n="";switch(t){case e.NO_ERROR:return;case e.INVALID_ENUM:n="INVALID_ENUM";break;case e.INVALID_VALUE:n="INVALID_VALUE";break;case e.INVALID_OPERATION:n="INVALID_OPERATION";break;case e.INVALID_FRAMEBUFFER_OPERATION:n="INVALID_FRAMEBUFFER_OPERATION";break;case e.OUT_OF_MEMORY:n="OUT_OF_MEMORY";break;case e.CONTEXT_LOST_WEBGL:n="CONTEXT_LOST_WEBGL";break;default:n=`Unknown WebGL Error: ${t.toString(16)}`}throw new Error(n)}}deleteTexture(e){this.gl.deleteTexture(e)}deleteProgram(e){this.gl.deleteProgram(e)}getEncoder(e,t,n=0){if(this.version===2)return new R0(this.gl,t);switch(e){case"float":return n===1||this.isRenderFloat32Supported?new Su(this.gl,t):new Su(this.gl,t,this.textureHalfFloatExtension.HALF_FLOAT_OES);case"int":throw new Error("not implemented");case"byte":return new M0(this.gl,t);default:throw new Error(`Invalid dataType: ${e}`)}}clearActiveTextures(){let e=this.gl;for(let t=0;t<this.maxTextureImageUnits;++t)e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,null)}dispose(){if(this.disposed)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(this.framebuffer),e.bindBuffer(e.ARRAY_BUFFER,null),e.deleteBuffer(this.vertexbuffer),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null),e.finish(),this.disposed=!0}createDefaultGeometry(){return new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0])}createVertexbuffer(){let e=this.gl,t=e.createBuffer();if(!t)throw new Error("createBuffer() returned null");let n=this.createDefaultGeometry();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),this.checkError(),t}createFramebuffer(){let e=this.gl.createFramebuffer();if(!e)throw new Error("createFramebuffer returned null");return e}queryVitalParameters(){let e=this.gl;if(this.isFloatTextureAttachableToFrameBuffer=this.checkFloatTextureAttachableToFrameBuffer(),this.isRenderFloat32Supported=this.checkRenderFloat32(),this.isFloat32DownloadSupported=this.checkFloat32Download(),this.version===1&&!this.textureHalfFloatExtension&&!this.isRenderFloat32Supported)throw new Error("both float32 and float16 TextureType are not supported");this.isBlendSupported=!this.isRenderFloat32Supported||this.checkFloat32Blend(),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.maxTextureImageUnits=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),this.version}getExtensions(){this.version===2?(this.colorBufferFloatExtension=this.gl.getExtension("EXT_color_buffer_float"),this.disjointTimerQueryWebgl2Extension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")):(this.textureFloatExtension=this.gl.getExtension("OES_texture_float"),this.textureHalfFloatExtension=this.gl.getExtension("OES_texture_half_float"))}checkFloatTextureAttachableToFrameBuffer(){let e=this.gl,t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t);let n=this.version===2?e.RGBA32F:e.RGBA;e.texImage2D(e.TEXTURE_2D,0,n,1,1,0,e.RGBA,e.FLOAT,null);let a=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let u=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(t),e.deleteFramebuffer(a),u}checkRenderFloat32(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension)return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Download(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension||!this.gl.getExtension("WEBGL_color_buffer_float"))return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Blend(){let e=this.gl,t,n,a,u,l;try{t=e.createTexture(),n=e.createFramebuffer(),e.bindTexture(e.TEXTURE_2D,t);let d=this.version===2?e.RGBA32F:e.RGBA;return e.texImage2D(e.TEXTURE_2D,0,d,1,1,0,e.RGBA,e.FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.enable(e.BLEND),a=e.createShader(e.VERTEX_SHADER),!a||(e.shaderSource(a,"void main(){}"),e.compileShader(a),u=e.createShader(e.FRAGMENT_SHADER),!u)||(e.shaderSource(u,"precision highp float;void main(){gl_FragColor=vec4(0.5);}"),e.compileShader(u),l=e.createProgram(),!l)?!1:(e.attachShader(l,a),e.attachShader(l,u),e.linkProgram(l),e.useProgram(l),e.drawArrays(e.POINTS,0,1),e.getError()===e.NO_ERROR)}finally{e.disable(e.BLEND),l&&e.deleteProgram(l),a&&e.deleteShader(a),u&&e.deleteShader(u),n&&(e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(n)),t&&(e.bindTexture(e.TEXTURE_2D,null),e.deleteTexture(t))}}beginTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension,n=e.createQuery();return e.beginQuery(t.TIME_ELAPSED_EXT,n),n}else throw new Error("WebGL1 profiling currently not supported.")}endTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension;e.endQuery(t.TIME_ELAPSED_EXT);return}else throw new Error("WebGL1 profiling currently not supported")}isTimerResultAvailable(e){let t=!1,n=!1;if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let a=this.gl,u=this.disjointTimerQueryWebgl2Extension;t=a.getQueryParameter(e,a.QUERY_RESULT_AVAILABLE),n=a.getParameter(u.GPU_DISJOINT_EXT)}else throw new Error("WebGL1 profiling currently not supported");return t&&!n}getTimerResult(e){let t=0;if(this.version===2){let n=this.gl;t=n.getQueryParameter(e,n.QUERY_RESULT),n.deleteQuery(e)}else throw new Error("WebGL1 profiling currently not supported");return t/1e6}async waitForQueryAndGetTime(e){return await xp(()=>this.isTimerResultAvailable(e)),this.getTimerResult(e)}async createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n=e,a=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),a===null?t=()=>!0:t=()=>{let u=n.clientWaitSync(a,0,0);return u===n.ALREADY_SIGNALED||u===n.CONDITION_SATISFIED},{query:a,isFencePassed:t}}async pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=ZO(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}async addItemToPoll(e,t){this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),!(this.itemsToPoll.length>1)&&await xp(()=>(this.pollItems(),this.itemsToPoll.length===0))}}});function s1(e){let t;if((!e||e==="webgl2")&&"webgl2"in qr?t=qr.webgl2:(!e||e==="webgl")&&"webgl"in qr&&(t=qr.webgl),!t)try{let a=QO();t=Sf(a,e)}catch{let a=JO();t=Sf(a,e)}e=e||t.version===1?"webgl":"webgl2";let n=t.gl;return qr[e]=t,n.isContextLost()?(delete qr[e],s1(e)):(n.disable(n.DEPTH_TEST),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.disable(n.DITHER),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SAMPLE_COVERAGE),n.enable(n.SCISSOR_TEST),n.enable(n.CULL_FACE),n.cullFace(n.BACK),t)}function Sf(e,t){let n={alpha:!1,depth:!1,antialias:!1,stencil:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!1,failIfMajorPerformanceCaveat:!1},a,u=n;if((!t||t==="webgl2")&&(a=e.getContext("webgl2",u),a))try{return new qu(a,2)}catch(l){We.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl2'. Error: ${l}`)}if((!t||t==="webgl")&&(a=e.getContext("webgl",u)||e.getContext("experimental-webgl",u),a))try{return new qu(a,1)}catch(l){We.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl' or 'experimental-webgl'. Error: ${l}`)}throw new Error("WebGL is not supported")}function JO(){if(typeof document>"u")throw new TypeError("failed to create canvas: document is not supported");let e=document.createElement("canvas");return e.width=1,e.height=1,e}function QO(){if(typeof OffscreenCanvas>"u")throw new TypeError("failed to create offscreen canvas: OffscreenCanvas is not supported");return new OffscreenCanvas(1,1)}var qr,eE=C(()=>{"use strict";kt(),YO(),qr={}}),u1,tE=C(()=>{"use strict";tt(),kt(),XO(),eE(),u1=class{get contextId(){return le.webgl.contextId}set contextId(e){le.webgl.contextId=e}get matmulMaxBatchSize(){return le.webgl.matmulMaxBatchSize}set matmulMaxBatchSize(e){le.webgl.matmulMaxBatchSize=e}get textureCacheMode(){return le.webgl.textureCacheMode}set textureCacheMode(e){le.webgl.textureCacheMode=e}get pack(){return le.webgl.pack}set pack(e){le.webgl.pack=e}get async(){return le.webgl.async}set async(e){le.webgl.async=e}initialize(){try{return this.glContext=s1(this.contextId),typeof this.matmulMaxBatchSize!="number"&&(this.matmulMaxBatchSize=16),typeof this.textureCacheMode!="string"&&(this.textureCacheMode="full"),typeof this.pack!="boolean"&&(this.pack=!1),typeof this.async!="boolean"&&(this.async=!1),We.setWithEnv(le),le.webgl.context||Object.defineProperty(le.webgl,"context",{value:this.glContext.gl}),We.verbose("WebGLBackend",`Created WebGLContext: ${typeof this.glContext} with matmulMaxBatchSize: ${this.matmulMaxBatchSize}; textureCacheMode: ${this.textureCacheMode}; pack: ${this.pack}; async: ${this.async}.`),!0}catch(e){return We.warning("WebGLBackend",`Unable to initialize WebGLBackend. ${e}`),!1}}createSessionHandler(e){return new a1(this,e)}dispose(){this.glContext.dispose()}}});async function l1(e){if(e){let t=typeof e=="string"?[e]:e;for(let n of t){let a=yl.get(n);if(a)return a;let u=await rE(n);if(u)return u}}else return l1(["webgl"]);throw new Error("no available backend to use")}async function rE(e){let t=d1;if(typeof t[e]<"u"&&nE(t[e])){let n=t[e],a=n.initialize();if(typeof a=="object"&&"then"in a&&(a=await a),a)return yl.set(e,n),n}}function nE(e){let t=e;return"initialize"in t&&typeof t.initialize=="function"&&"createSessionHandler"in t&&typeof t.createSessionHandler=="function"&&"dispose"in t&&typeof t.dispose=="function"}var yl,d1,iE=C(()=>{"use strict";tE(),yl=new Map,d1={webgl:new u1}}),Of,c1,oE=C(()=>{"use strict";kt(),Of=class{constructor(e,t){this.op=e,this.node=t}},c1=class{constructor(e,t,n){this.graph=e,this.profiler=n,this.initialize(t)}initialize(e){this.profiler.event("session","ExecutionPlan.initialize",()=>{let t=this.graph.getNodes();if(t.length!==e.length)throw new Error("The size of nodes and OPs do not match.");this._ops=e.map((n,a)=>new Of(n,t[a])),this.reset(),this._starter=[],this._ops.forEach((n,a)=>{let u=!0;for(let l of n.node.inputs)if(!this._values[l]&&this.graph.getInputIndices().indexOf(l)===-1){u=!1;break}u&&this._starter.push(a)})})}reset(){this._values=this.graph.getValues().map(e=>e.tensor)}async execute(e,t){return this.profiler.event("session","ExecutionPlan.execute",async()=>{this.reset();let n=e.createInferenceHandler(),a=this.graph.getInputIndices();if(t.length!==a.length)throw new Error(`number of input tensors don't match the number of inputs to the model: actual: ${t.length} expected: ${a.length}`);t.forEach((r,i)=>{let s=a[i];this._values[s]=r});let u=this._starter.slice(0),l=this.graph.getValues(),d=this.graph.getNodes(),c=0;for(;c<u.length;){let r=u[c++],i=this._ops[r],s=i.node.inputs.map(b=>this._values[b]);if(s.indexOf(void 0)!==-1)throw new Error(`unresolved input detected: op: ${i.node}`);let p=s;We.verbose("ExecPlan",`Running op:${i.node.name} (${p.map((b,x)=>`'${i.node.inputs[x]}': ${b.type}[${b.dims.join(",")}]`).join(", ")})`);let h=await this.profiler.event("node",i.node.name,async()=>i.op.impl(n,p,i.op.context));if(h.length!==i.node.outputs.length)throw new Error("the size of output does not match model definition.");h.forEach((b,x)=>{let $=i.node.outputs[x];if(this._values[$])throw new Error(`output [${$}] already has value: op:${i.node.name}`);this._values[$]=b});let m=new Set;h.forEach((b,x)=>{let $=i.node.outputs[x];for(let _ of l[$].to){let S=d[_],O=!0;for(let E of S.inputs)if(!this._values[E]){O=!1;break}O&&m.add(_)}}),u.push(...m)}let o=[];for(let r=0;r<this.graph.getOutputIndices().length;r++){let i=this.graph.getOutputIndices()[r],s=this._values[i];if(s===void 0)throw new Error(`required output [${i}] does not have value`);i===0?await s.getData():s.data,o.push(s)}return We.verbose("ExecPlan","disposing of inferenceHandler"),n.dispose(),o})}}}),_e,Gu,aE=C(()=>{"use strict";Ao(),_e=ce(wi()),Sn(),ke(),Gu=class ui{constructor(t){if(this._attributes=new Map,t!=null){for(let n of t)n instanceof _e.onnx.AttributeProto?this._attributes.set(n.name,[ui.getValue(n),ui.getType(n)]):n instanceof wu.Attribute&&this._attributes.set(n.name(),[ui.getValue(n),ui.getType(n)]);if(this._attributes.size<t.length)throw new Error("duplicated attribute names")}}set(t,n,a){this._attributes.set(t,[a,n])}delete(t){this._attributes.delete(t)}getFloat(t,n){return this.get(t,"float",n)}getInt(t,n){return this.get(t,"int",n)}getString(t,n){return this.get(t,"string",n)}getTensor(t,n){return this.get(t,"tensor",n)}getFloats(t,n){return this.get(t,"floats",n)}getInts(t,n){return this.get(t,"ints",n)}getStrings(t,n){return this.get(t,"strings",n)}getTensors(t,n){return this.get(t,"tensors",n)}get(t,n,a){let u=this._attributes.get(t);if(u===void 0){if(a!==void 0)return a;throw new Error(`required attribute not found: ${t}`)}if(u[1]!==n)throw new Error(`type mismatch: expected ${n} but got ${u[1]}`);return u[0]}static getType(t){let n=t instanceof _e.onnx.AttributeProto?t.type:t.type();switch(n){case _e.onnx.AttributeProto.AttributeType.FLOAT:return"float";case _e.onnx.AttributeProto.AttributeType.INT:return"int";case _e.onnx.AttributeProto.AttributeType.STRING:return"string";case _e.onnx.AttributeProto.AttributeType.TENSOR:return"tensor";case _e.onnx.AttributeProto.AttributeType.FLOATS:return"floats";case _e.onnx.AttributeProto.AttributeType.INTS:return"ints";case _e.onnx.AttributeProto.AttributeType.STRINGS:return"strings";case _e.onnx.AttributeProto.AttributeType.TENSORS:return"tensors";default:throw new Error(`attribute type is not supported yet: ${_e.onnx.AttributeProto.AttributeType[n]}`)}}static getValue(t){let n=t instanceof _e.onnx.AttributeProto?t.type:t.type();if(n===_e.onnx.AttributeProto.AttributeType.GRAPH||n===_e.onnx.AttributeProto.AttributeType.GRAPHS)throw new Error("graph attribute is not supported yet");let a=this.getValueNoCheck(t);if(n===_e.onnx.AttributeProto.AttributeType.INT&&Bt.isLong(a))return Bt.longToNumber(a);if(n===_e.onnx.AttributeProto.AttributeType.INTS){let u=a,l=new Array(u.length);for(let d=0;d<u.length;d++){let c=u[d];l[d]=Bt.longToNumber(c)}return l}if(n===_e.onnx.AttributeProto.AttributeType.TENSOR)return t instanceof _e.onnx.AttributeProto?ct.fromProto(a):ct.fromOrtTensor(a);if(n===_e.onnx.AttributeProto.AttributeType.TENSORS){if(t instanceof _e.onnx.AttributeProto)return a.map(u=>ct.fromProto(u));if(t instanceof wu.Attribute)return a.map(u=>ct.fromOrtTensor(u))}return n===_e.onnx.AttributeProto.AttributeType.STRING&&t instanceof _e.onnx.AttributeProto?vu(a):n===_e.onnx.AttributeProto.AttributeType.STRINGS&&t instanceof _e.onnx.AttributeProto?a.map(vu):a}static getValueNoCheck(t){return t instanceof _e.onnx.AttributeProto?this.getValueNoCheckFromOnnxFormat(t):this.getValueNoCheckFromOrtFormat(t)}static getValueNoCheckFromOnnxFormat(t){switch(t.type){case _e.onnx.AttributeProto.AttributeType.FLOAT:return t.f;case _e.onnx.AttributeProto.AttributeType.INT:return t.i;case _e.onnx.AttributeProto.AttributeType.STRING:return t.s;case _e.onnx.AttributeProto.AttributeType.TENSOR:return t.t;case _e.onnx.AttributeProto.AttributeType.GRAPH:return t.g;case _e.onnx.AttributeProto.AttributeType.FLOATS:return t.floats;case _e.onnx.AttributeProto.AttributeType.INTS:return t.ints;case _e.onnx.AttributeProto.AttributeType.STRINGS:return t.strings;case _e.onnx.AttributeProto.AttributeType.TENSORS:return t.tensors;case _e.onnx.AttributeProto.AttributeType.GRAPHS:return t.graphs;default:throw new Error(`unsupported attribute type: ${_e.onnx.AttributeProto.AttributeType[t.type]}`)}}static getValueNoCheckFromOrtFormat(t){switch(t.type()){case Et.AttributeType.FLOAT:return t.f();case Et.AttributeType.INT:return t.i();case Et.AttributeType.STRING:return t.s();case Et.AttributeType.TENSOR:return t.t();case Et.AttributeType.GRAPH:return t.g();case Et.AttributeType.FLOATS:return t.floatsArray();case Et.AttributeType.INTS:{let n=[];for(let a=0;a<t.intsLength();a++)n.push(t.ints(a));return n}case Et.AttributeType.STRINGS:{let n=[];for(let a=0;a<t.stringsLength();a++)n.push(t.strings(a));return n}case Et.AttributeType.TENSORS:{let n=[];for(let a=0;a<t.tensorsLength();a++)n.push(t.tensors(a));return n}default:throw new Error(`unsupported attribute type: ${Et.AttributeType[t.type()]}`)}}}}),rs,Wu,Gt,ns,Ef,sE=C(()=>{"use strict";aE(),Ao(),rs=ce(wi()),Sn(),ke(),Wu={from:(e,t)=>new Ef(e,t)},Gt=class{constructor(e){this._from=void 0,this._to=[],this.tensor=void 0,this.type=void 0,e&&(this.type=lt.tensorValueTypeFromProto(e.type.tensorType))}get from(){return this._from}get to(){return this._to}},ns=class{constructor(e,t){e instanceof rs.onnx.NodeProto?(this.name=e.name,this.opType=e.opType,this.attributes=new Gu(e.attribute)):e instanceof $0.Node&&(this.name=t??e.name(),this.opType=e.opType(),this.attributes=new Gu(lt.tensorAttributesFromORTFormat(e))),this.inputs=[],this.outputs=[],this.executeNode=!0}},Ef=class{constructor(e,t){if(!e)throw new TypeError("graph is empty");this.buildGraph(e),this.transformGraph(t),this.checkIsAcyclic()}getInputIndices(){return this._allInputIndices}getInputNames(){return this._allInputNames}getOutputIndices(){return this._allOutputIndices}getOutputNames(){return this._allOutputNames}getValues(){return this._allData}getNodes(){return this._nodes}buildGraph(e){if(e instanceof rs.onnx.GraphProto)this.buildGraphFromOnnxFormat(e);else if(e instanceof v0.Graph)this.buildGraphFromOrtFormat(e);else throw new TypeError("Graph type is not supported.")}buildGraphFromOnnxFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map;if(!e.input)throw new Error("missing information in graph: input");let a=[];for(let u of e.input){if(t.has(u.name))throw new Error(`duplicated input name: ${u.name}`);let l=this._allData.push(new Gt(u))-1;t.set(u.name,l),a.push(u.name)}if(!e.initializer)throw new Error("missing information in graph: initializer");for(let u of e.initializer){let l=t.get(u.name);if(l===void 0){let d=new Gt;d.type={shape:{dims:lt.tensorDimsFromProto(u.dims)},tensorType:lt.tensorDataTypeFromProto(u.dataType)},l=this._allData.push(d)-1,t.set(u.name,l)}this._allData[l]._from=-1,this._allData[l].tensor=ct.fromProto(u)}for(let u=0;u<this._allData.length;u++)this._allData[u].tensor||(this._allInputIndices.push(u),this._allInputNames.push(a[u]));if(!e.output)throw new Error("missing information in graph: output");for(let u of e.output){if(t.has(u.name))throw new Error(`duplicated output name: ${u.name}`);let l=this._allData.push(new Gt(u))-1;t.set(u.name,l),this._allOutputIndices.push(l),this._allOutputNames.push(u.name)}if(!e.node)throw new Error("missing information in graph: node");for(let u of e.node){if(!u.name)for(let d=0;;d++){let c=`unnamed_${u.opType}_${d}`;if(!n.has(c)){u.name=c;break}}if(n.has(u.name))throw new Error(`duplicated node name: ${u.name}`);let l=this._nodes.push(new ns(u))-1;n.set(u.name,l)}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.node[u];if(!d.output)throw new Error(`missing output for node: ${d.name}`);for(let c of d.output){let o=t.get(c);if(typeof o>"u"&&(o=this._allData.push(new Gt)-1,t.set(c,o)),l.outputs.push(o),this._allData[o]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${o}`);if(this._allData[o]._from=u,d.opType==="Constant"){if(!d.attribute||d.attribute.length!==1||!d.attribute[0].t)throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(!d.output||d.output.length!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");l.outputs.pop(),l.executeNode=!1,this._allData[o]._from=-1,this._allData[o].tensor=ct.fromProto(d.attribute[0].t)}}}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.node[u];if(!d.input)throw new Error(`missing input for node: ${d.name}`);for(let c of d.input){let o=t.get(c);if(typeof o>"u"){if(c===""&&(d.input.length===3||d.input.length===4)&&d.opType==="Resize")continue;throw new Error(`unrecognized input '${c}' for node: ${d.name}`)}l.inputs.push(o),this._allData[o]._to.push(u)}}return!0}buildGraphFromOrtFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map,a=[];for(let u=0;u<e.inputsLength();u++){let l=e.inputs(u);if(t.has(l))throw new Error(`duplicated input name: ${l}`);for(let d=0;d<e.nodeArgsLength();d++)if(e.nodeArgs(d)?.name()===l){let c=new Gt;if(e.nodeArgs(d)?.type()?.valueType()!==I0.TypeInfoValue.tensor_type)throw new Error("Unexpected value type for the nodeArg.");let o=e.nodeArgs(d).type().value(new T0.TensorTypeAndShape),r=lt.tensorDataTypeFromProto(o.elemType()),i=o.shape(),s=[];for(let h=0;h<i.dimLength();h++)s.push(Bt.longToNumber(i.dim(h).value().dimValue()));c.type={shape:{dims:s},tensorType:r};let p=this._allData.push(c)-1;t.set(l,p),a.push(l)}}for(let u=0;u<e.initializersLength();u++){let l=e.initializers(u),d=t.get(l.name());if(d===void 0){let c=new Gt,o=lt.tensorDimsFromORTFormat(l),r=lt.tensorDataTypeFromProto(l.dataType());c.type={shape:{dims:o},tensorType:r},d=this._allData.push(c)-1,t.set(l.name(),d)}this._allData[d]._from=-1,this._allData[d].tensor=ct.fromOrtTensor(l)}for(let u=0;u<this._allData.length;u++)this._allData[u].tensor||(this._allInputIndices.push(u),this._allInputNames.push(a[u]));for(let u=0;u<e.outputsLength();u++){let l=e.outputs(u);if(t.has(l))throw new Error(`duplicated output name: ${l}`);let d=this._allData.push(new Gt)-1;t.set(l,d),this._allOutputIndices.push(d),this._allOutputNames.push(l)}if(!e.nodes)throw new Error("missing information in graph: node");for(let u=0;u<e.nodesLength();u++){let l=e.nodes(u),d=l.name();if(!d)for(let o=0;d=`unnamed_${l.opType()}_${o}`,!!n.has(d);o++);if(n.has(d))throw new Error(`duplicated node name: ${d}`);let c=this._nodes.push(new ns(l,d))-1;n.set(d,c)}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.nodes(u);if(d==null)throw new Error(`No node exists at index ${u}`);if(d?.outputsLength()===0)throw new Error(`missing output for node: ${d.name}`);for(let c=0;c<d?.outputsLength();c++){let o=d?.outputs(c),r=t.get(o);if(typeof r>"u"&&(r=this._allData.push(new Gt)-1,t.set(o,r)),l.outputs.push(r),this._allData[r]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${r}`);if(this._allData[r]._from=u,d.opType()==="Constant"){if(d.attributesLength()!==1||!d.attributes(0).t())throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(d.outputsLength()!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");l.outputs.pop(),l.executeNode=!1,this._allData[r]._from=-1,this._allData[r].tensor=ct.fromOrtTensor(d.attributes(0).t())}}}for(let u=0;u<this._nodes.length;u++){let l=this._nodes[u],d=e.nodes(u);if(d.inputsLength()===0)throw new Error(`missing input for node: ${d.name}`);for(let c=0;c<d.inputsLength();c++){let o=d.inputs(c),r=t.get(o);if(typeof r>"u")throw new Error(`unrecognized input '${o}' for node: ${d.name()}`);l.inputs.push(r),this._allData[r]._to.push(u)}}}checkIsAcyclic(){let e=new Set;this._allInputIndices.forEach(a=>{this._allData[a]._to.forEach(u=>{e.add(u)})});let t=Array.from(e),n=new Array(this._nodes.length).fill("white");for(;t.length>0;){let a=t.pop();n[a]==="gray"?n[a]="black":(t.push(a),n[a]="gray",this._nodes[a].outputs.forEach(u=>{let l=this._allData[u];if(typeof l.tensor<"u")throw new Error("node outputs should not be initialized");if(l._from!==a)throw new Error("from property of the Value object doesn't match index of Node being processed");l._to.forEach(d=>{if(n[d]==="gray")throw new Error("model graph is cyclic");n[d]==="white"&&t.push(d)})}))}}transformGraph(e){this.removeAllIdentityNodes(),this.removeAllDropoutNodes(),this.fuseConvActivationNodes(),e&&e.transformGraph(this),this.finalizeGraph()}finalizeGraph(){let e=0,t=new Array(this._nodes.length,0),n=0;for(let a=0;a<this._nodes.length;a++)t[a]=n,this._nodes[a].executeNode?(n!==a&&(this._nodes[n]=this._nodes[a]),n++):this._nodes[a].outputs.forEach(u=>{this._allData[u]._from=-2});this._nodes.splice(n,this._nodes.length-n);for(let a=0;a<this._allData.length;a++){let u=this._allData[a];u._from!==void 0&&u._from!==-1&&u._from!==-2&&(u._from=t[u._from]);for(let l=0;l<u._to.length;l++)if(u._to[l]>=0)u._to[l]=t[u._to[l]];else throw new Error("Trying to update a removed node")}e=0;for(let a=0;a<this._allData.length;a++){if(this._allData[a].from===-2&&this._allOutputIndices.indexOf(a+e)===-1){e++,this._allData.splice(a,1),a--;continue}if(e>0){let u=-1;this._allData[a].from!==void 0&&this._allData[a].from!==-1?(u=this._nodes[this._allData[a].from].outputs.indexOf(a+e),u!==-1&&(this._nodes[this._allData[a].from].outputs[u]=a)):(u=this._allInputIndices.indexOf(a+e),u!==-1&&(this._allInputIndices[u]=a)),this._allData[a].to.forEach(l=>{u=this._nodes[l].inputs.indexOf(a+e),u!==-1&&(this._nodes[l].inputs[u]=a)}),this._allData[a].to.length===0&&(u=this._allOutputIndices.indexOf(a+e),u!==-1&&(this._allOutputIndices[u]=a))}}}deleteNode(e){let t=this._nodes[e];if(t.outputs.length>1){for(let d=1;d<t.outputs.length;d++)if(this._allData[t.outputs[d]].to.length>0)throw new Error("Node deletion with more than one output connected to other nodes is not supported. ")}t.executeNode=!1;let n=t.inputs[0],a=t.outputs[0],u=this._allData[a].to;for(let d=0;d<t.inputs.length;d++){let c=this._allData[t.inputs[d]].to.indexOf(e);if(c===-1)throw new Error("The Value object doesn't have the current Node in it's 'to' property ");this._allData[t.inputs[d]].to.splice(c,1)}this._allData[a]._to=[];let l=this._allOutputIndices.indexOf(a);if(l!==-1&&(this._allOutputIndices[l]=n),u&&u.length>0)for(let d of u){let c=this._nodes[d].inputs.indexOf(a);if(c===-1)throw new Error("The Node object doesn't have the output Value in it's 'inputs' property ");this._nodes[d].inputs[c]=n,this._allData[n].to.push(d)}}removeAllDropoutNodes(){let e=0;for(let t of this._nodes){if(t.opType==="Dropout"){if(t.inputs.length!==1)throw new Error("Dropout nodes should only contain one input. ");if(t.outputs.length!==1&&t.outputs.length!==2)throw new Error("Dropout nodes should contain either 1 or 2 output(s)");if(t.outputs.length===2&&this._allData[t.outputs[1]]._to.length!==0)throw new Error("Dropout nodes's second output should not be referenced by other nodes");this.deleteNode(e)}e++}}removeAllIdentityNodes(){let e=0;for(let t of this._nodes)t.opType==="Identity"&&this.deleteNode(e),e++}isActivation(e){switch(e.opType){case"Relu":case"Sigmoid":case"Clip":return!0;default:return!1}}fuseConvActivationNodes(){for(let e of this._nodes)if(e.opType==="Conv"){let t=this._allData[e.outputs[0]]._to;if(t.length===1&&this.isActivation(this._nodes[t[0]])){let n=this._nodes[t[0]];if(n.opType==="Clip")if(n.inputs.length===1)try{e.attributes.set("activation_params","floats",[n.attributes.getFloat("min"),n.attributes.getFloat("max")])}catch{e.attributes.set("activation_params","floats",[gi,bi])}else if(n.inputs.length>=3&&this._allData[n.inputs[1]].tensor!==void 0&&this._allData[n.inputs[2]].tensor!==void 0)e.attributes.set("activation_params","floats",[this._allData[n.inputs[1]].tensor.floatData[0],this._allData[n.inputs[2]].tensor.floatData[0]]);else continue;e.attributes.set("activation","string",n.opType),this.deleteNode(t[0])}}}}}),Af,Pf,p1,uE=C(()=>{"use strict";Af=ce(Pe()),sE(),Ao(),Pf=ce(wi()),ke(),p1=class{constructor(){}load(e,t,n){let a;if(!n)try{this.loadFromOnnxFormat(e,t);return}catch(u){if(n!==void 0)throw u;a=u}try{this.loadFromOrtFormat(e,t)}catch(u){throw n!==void 0?u:new Error(`Failed to load model as ONNX format: ${a}
as ORT format: ${u}`)}}loadFromOnnxFormat(e,t){let n=Pf.onnx.ModelProto.decode(e);if(Bt.longToNumber(n.irVersion)<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=n.opsetImport.map(a=>({domain:a.domain,version:Bt.longToNumber(a.version)})),this._graph=Wu.from(n.graph,t)}loadFromOrtFormat(e,t){let n=new Af.ByteBuffer(e),a=x0.InferenceSession.getRootAsInferenceSession(n).model();if(Bt.longToNumber(a.irVersion())<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=[];for(let u=0;u<a.opsetImportLength();u++){let l=a.opsetImport(u);this._opsets.push({domain:l?.domain(),version:Bt.longToNumber(l.version())})}this._graph=Wu.from(a.graph(),t)}get graph(){return this._graph}get opsets(){return this._opsets}}}),h1,lE=C(()=>{"use strict";iE(),oE(),kt(),uE(),h1=class{constructor(e={}){this._initialized=!1,this.backendHint=e.backendHint,this.profiler=My.create(e.profiler),this.context={profiler:this.profiler,graphInputTypes:[],graphInputDims:[]}}get inputNames(){return this._model.graph.getInputNames()}get outputNames(){return this._model.graph.getOutputNames()}startProfiling(){this.profiler.start()}endProfiling(){this.profiler.stop()}async loadModel(e,t,n){await this.profiler.event("session","Session.loadModel",async()=>{let a=await l1(this.backendHint);if(this.sessionHandler=a.createSessionHandler(this.context),this._model=new p1,typeof e=="string"){let u=e.endsWith(".ort");{let l=await(await fetch(e)).arrayBuffer();this.initialize(new Uint8Array(l),u)}}else if(ArrayBuffer.isView(e))this.initialize(e);else{let u=new Uint8Array(e,t||0,n||e.byteLength);this.initialize(u)}})}initialize(e,t){if(this._initialized)throw new Error("already initialized");this.profiler.event("session","Session.initialize",()=>{let n=this.sessionHandler.transformGraph?this.sessionHandler:void 0;this._model.load(e,n,t),this.sessionHandler.onGraphInitialized&&this.sessionHandler.onGraphInitialized(this._model.graph),this.initializeOps(this._model.graph),this._executionPlan=new c1(this._model.graph,this._ops,this.profiler)}),this._initialized=!0}async run(e){if(!this._initialized)throw new Error("session not initialized yet");return this.profiler.event("session","Session.run",async()=>{let t=this.normalizeAndValidateInputs(e),n=await this._executionPlan.execute(this.sessionHandler,t);return this.createOutput(n)})}normalizeAndValidateInputs(e){let t=this._model.graph.getInputNames();if(Array.isArray(e)){if(e.length!==t.length)throw new Error(`incorrect input array length: expected ${t.length} but got ${e.length}`)}else{if(e.size!==t.length)throw new Error(`incorrect input map size: expected ${t.length} but got ${e.size}`);let n=new Array(e.size),a=0;for(let u=0;u<t.length;++u){let l=e.get(t[u]);if(!l)throw new Error(`missing input tensor for: '${name}'`);n[a++]=l}e=n}if(!this.context.graphInputTypes||this.context.graphInputTypes.length===0||!this.context.graphInputDims||this.context.graphInputDims.length===0){let n=this._model.graph.getInputIndices(),a=this._model.graph.getValues(),u=new Array(n.length);for(let l=0;l<n.length;++l){let d=a[n[l]];u[l]=d.type.shape.dims,this.context.graphInputTypes.push(d.type.tensorType),this.context.graphInputDims.push(e[l].dims)}this.validateInputTensorDims(u,e,!0)}else this.validateInputTensorDims(this.context.graphInputDims,e,!1);return this.validateInputTensorTypes(this.context.graphInputTypes,e),e}validateInputTensorTypes(e,t){for(let n=0;n<t.length;n++){let a=e[n],u=t[n].type;if(a!==u)throw new Error(`input tensor[${n}] check failed: expected type '${a}' but got ${u}`)}}validateInputTensorDims(e,t,n){for(let a=0;a<t.length;a++){let u=e[a],l=t[a].dims;if(!this.compareTensorDims(u,l,n))throw new Error(`input tensor[${a}] check failed: expected shape '[${u.join(",")}]' but got [${l.join(",")}]`)}}compareTensorDims(e,t,n){if(e.length!==t.length)return!1;for(let a=0;a<e.length;++a)if(e[a]!==t[a]&&(!n||e[a]!==0))return!1;return!0}createOutput(e){let t=this._model.graph.getOutputNames();if(e.length!==t.length)throw new Error("expected number of outputs do not match number of generated outputs");let n=new Map;for(let a=0;a<t.length;++a)n.set(t[a],e[a]);return n}initializeOps(e){let t=e.getNodes();this._ops=new Array(t.length);for(let n=0;n<t.length;n++)this._ops[n]=this.sessionHandler.resolve(t[n],this._model.opsets,e)}}}),f1,dE=C(()=>{"use strict";tt(),Sn(),f1=class{constructor(e){this.session=e,this.inputNames=this.session.inputNames,this.outputNames=this.session.outputNames}get inputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}get outputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}async dispose(){}async run(e,t,n){let a=new Map;for(let d in e)if(Object.hasOwnProperty.call(e,d)){let c=e[d];a.set(d,new ct(c.dims,c.type,void 0,void 0,c.data))}let u=await this.session.run(a),l={};return u.forEach((d,c)=>{l[c]=new it(d.type,d.data,d.dims)}),l}startProfiling(){this.session.startProfiling()}endProfiling(){this.session.endProfiling()}}}),m1={};nn(m1,{onnxjsBackend:()=>g1});var kf,g1,cE=C(()=>{"use strict";lE(),dE(),kf=class{async init(){}async createInferenceSessionHandler(e,t){let n=new h1(t);return typeof e=="string"?await n.loadModel(e):await n.loadModel(e),new f1(n)}},g1=new kf}),_l=C(()=>{"use strict"}),b1={};nn(b1,{default:()=>y1});var is,os,y1,pE=C(()=>{"use strict";Sx(),an(),wl(),is="ort-wasm-proxy-worker",os=globalThis.self?.name===is,os&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case"init-wasm":vl(n.wasm).then(()=>{Bl(n).then(()=>{postMessage({type:t})},a=>{postMessage({type:t,err:a})})},a=>{postMessage({type:t,err:a})});break;case"init-ep":{let{epName:a,env:u}=n;Fl(u,a).then(()=>{postMessage({type:t})},l=>{postMessage({type:t,err:l})});break}case"copy-from":{let{buffer:a}=n,u=To(a);postMessage({type:t,out:u});break}case"create":{let{model:a,options:u}=n;Ll(a,u).then(l=>{postMessage({type:t,out:l})},l=>{postMessage({type:t,err:l})});break}case"release":jl(n),postMessage({type:t});break;case"run":{let{sessionId:a,inputIndices:u,inputs:l,outputIndices:d,options:c}=n;Ul(a,u,l,d,new Array(d.length).fill(null),c).then(o=>{o.some(r=>r[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:o},ql([...l,...o]))},o=>{postMessage({type:t,err:o})});break}case"end-profiling":Vl(n),postMessage({type:t});break;default:}}catch(a){postMessage({type:t,err:a})}}),y1=os?null:e=>new Worker(e??ut,{type:"module",name:is})}),_1={};nn(_1,{default:()=>w1});async function Df(e={}){var t=e,n=!!globalThis.window,a=!!globalThis.WorkerGlobalScope,u=a&&self.name?.startsWith("em-pthread");t.mountExternalData=(f,g)=>{f.startsWith("./")&&(f=f.substring(2)),(t.ad||(t.ad=new Map)).set(f,g)},t.unmountExternalData=()=>{delete t.ad,delete t.Yd,delete t.Xd,delete t.be},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let l=f=>async(...g)=>{try{if(t.$c)throw Error("Session already started");let w=t.$c={Nd:g[0],errors:[]},y=await f(...g);if(t.$c!==w)throw Error("Session mismatch");t.hd?.flush();let T=w.errors;if(0<T.length){let A=await Promise.all(T);if(A=A.filter(z=>z),0<A.length)throw Error(A.join(`
`))}return y}finally{t.$c=null}};t.jsepInit=(f,g)=>{if(f==="webgpu"){[t.hd,t.Dd,t.Hd,t.jd,t.Gd,t.bc,t.Id,t.Kd,t.Ed,t.Fd,t.Jd]=g;let w=t.hd;t.jsepRegisterBuffer=(y,T,A,z)=>w.registerBuffer(y,T,A,z),t.jsepGetBuffer=y=>w.getBuffer(y),t.jsepCreateDownloader=(y,T,A)=>w.createDownloader(y,T,A),t.jsepOnCreateSession=y=>{w.onCreateSession(y)},t.jsepOnReleaseSession=y=>{w.onReleaseSession(y)},t.jsepOnRunStart=y=>w.onRunStart(y),t.Ld=(y,T)=>{w.upload(y,T)}}else if(f==="webnn"){let w=g[0];[t.Vd,t.vd,t.webnnEnsureTensor,t.wd,t.webnnDownloadTensor,t.Ud,t.webnnEnableTraceEvent]=g.slice(1),t.webnnReleaseTensorId=t.vd,t.webnnUploadTensor=t.wd,t.webnnRegisterMLContext=t.Ud,t.webnnOnRunStart=y=>w.onRunStart(y),t.webnnOnRunEnd=w.onRunEnd.bind(w),t.webnnOnReleaseSession=y=>{w.onReleaseSession(y)},t.webnnCreateMLTensorDownloader=(y,T)=>w.createMLTensorDownloader(y,T),t.webnnRegisterMLTensor=(y,T,A,z)=>w.registerMLTensor(y,T,A,z),t.webnnCreateMLContext=y=>w.createMLContext(y),t.webnnRegisterGraphInput=w.registerGraphInput.bind(w),t.webnnIsGraphInput=w.isGraphInput.bind(w),t.webnnRegisterGraphOutput=w.registerGraphOutput.bind(w),t.webnnIsGraphOutput=w.isGraphOutput.bind(w),t.webnnCreateTemporaryTensor=w.createTemporaryTensor.bind(w),t.webnnIsGraphInputOutputTypeSupported=w.isGraphInputOutputTypeSupported.bind(w)}};let d=()=>{let f=g=>(...w)=>{let y=Nt;return w=g(...w),Nt!=y?new Promise((T,A)=>{pa={resolve:T,reject:A}}):w};(()=>{for(let g of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])t[g]=f(t[g])})(),l!==void 0&&(t._OrtRun=l(t._OrtRun),t._OrtRunWithBinding=l(t._OrtRunWithBinding)),d=void 0};t.asyncInit=()=>{d?.()};var c,o,r=(f,g)=>{throw g},i=import.meta.url,s="";if(n||a){try{s=new URL(".",i).href}catch{}a&&(o=f=>{var g=new XMLHttpRequest;return g.open("GET",f,!1),g.responseType="arraybuffer",g.send(null),new Uint8Array(g.response)}),c=async f=>{if(k(f))return new Promise((w,y)=>{var T=new XMLHttpRequest;T.open("GET",f,!0),T.responseType="arraybuffer",T.onload=()=>{T.status==200||T.status==0&&T.response?w(T.response):y(T.status)},T.onerror=y,T.send(null)});var g=await fetch(f,{credentials:"same-origin"});if(g.ok)return g.arrayBuffer();throw Error(g.status+" : "+g.url)}}var p,h,m,b,x,$,_=console.log.bind(console),S=console.error.bind(console),O=_,E=S,P=!1,k=f=>f.startsWith("file://");function I(){Qt.buffer!=ee.buffer&&K()}if(u){let f=function(g){try{var w=g.data,y=w.Vc;if(y==="load"){let T=[];self.onmessage=A=>T.push(A),$=()=>{postMessage({Vc:"loaded"});for(let A of T)f(A);self.onmessage=f};for(let A of w.Ad)t[A]&&!t[A].proxy||(t[A]=(...z)=>{postMessage({Vc:"callHandler",yd:A,args:z})},A=="print"&&(O=t[A]),A=="printErr"&&(E=t[A]));Qt=w.Rd,K(),h=w.Sd,ye(),Vi()}else if(y==="run"){(function(T){var A=(I(),N)[T+52>>>2>>>0];T=(I(),N)[T+56>>>2>>>0],xc(A,A-T),pe(A)})(w.Uc),ba(w.Uc,0,0,1,0,0),xd(),la(w.Uc),G||(gc(),G=!0);try{I$(w.Pd,w.ed)}catch(T){if(T!="unwind")throw T}}else w.target!=="setimmediate"&&(y==="checkMailbox"?G&&Ri():y&&(E(`worker: received unknown command ${y}`),E(w)))}catch(T){throw bc(),T}};var L=f,G=!1;self.onunhandledrejection=g=>{throw g.reason||g},self.onmessage=f}var ee,V,D,se,v,N,j,X,W,te,F,J=!1;function K(){var f=Qt.buffer;t.HEAP8=ee=new Int8Array(f),D=new Int16Array(f),t.HEAPU8=V=new Uint8Array(f),se=new Uint16Array(f),t.HEAP32=v=new Int32Array(f),t.HEAPU32=N=new Uint32Array(f),j=new Float32Array(f),X=new Float64Array(f),W=new BigInt64Array(f),te=new BigUint64Array(f)}function q(){J=!0,u?$():qt.ub()}function be(f){throw E(f="Aborted("+f+")"),P=!0,f=new WebAssembly.RuntimeError(f+". Build with -sASSERTIONS for more info."),x?.(f),f}function we(){return{a:{ma:ZT,hb:XT,g:S$,J:O$,f:E$,o:A$,i:P$,$:k$,b:D$,S:C$,Ha:Ed,n:N$,aa:Dd,Ya:Cd,Da:Nd,Fa:zd,Za:Rd,Wa:Md,Pa:Bd,Va:Fd,ka:Ld,Ea:jd,Ba:Ud,Xa:Vd,Ca:qd,cb:z$,fa:M$,wa:B$,ua:L$,ea:U$,N:V$,H:q$,va:G$,_:J$,xa:Q$,Sa:eT,za:rT,Ia:nT,sa:iT,ga:oT,Ra:la,$a:aT,Q:dT,r:mT,c:sa,ib:gT,y:bT,M:yT,D:_T,l:wT,s:Jd,jb:vT,I:xT,R:$T,j:TT,u:IT,q:ST,k:OT,Ma:ET,Na:AT,Oa:PT,Ka:rc,La:nc,ta:ic,eb:DT,bb:zT,v:RT,ba:MT,ha:BT,ab:CT,V:FT,_a:LT,Aa:jT,F:kT,U:UT,la:ji,ya:qT,gb:VT,fb:GT,Ta:uc,Ua:lc,Ga:ra,T:dc,Ja:cc,ja:pc,Qa:hc,ia:fc,lb:C3,na:E3,mb:D3,oa:O3,G:g3,e:e3,t:JT,w:YT,B:d3,nb:T3,Z:$3,x:n3,pa:I3,X:A3,ca:x3,ob:v3,pb:w3,O:c3,qb:y3,qa:_3,rb:b3,L:f3,Y:S3,d:QT,A:r3,m:t3,kb:N3,p:o3,z:a3,C:i3,E:s3,K:p3,ra:m3,P:P3,da:h3,W:k3,sb:l3,tb:u3,h:HT,a:Qt,db:ta}}}async function ye(){function f(y,T){var A=qt=y.exports;y={};for(let[z,B]of Object.entries(A))typeof B=="function"?(A=sT(B),y[z]=A):y[z]=B;return qt=y,qt=(function(){var z=qt,B=Z=>de=>Z(de)>>>0,H=Z=>()=>Z()>>>0;return(z=Object.assign({},z)).vb=B(z.vb),z.Zb=H(z.Zb),z.$b=B(z.$b),z.nc=B(z.nc),z.oc=H(z.oc),z.sc=B(z.sc),z})(),wd.push(qt.ac),mc=(y=qt).vb,gc=y.wb,t._OrtInit=y.xb,t._OrtGetLastError=y.yb,t._OrtCreateSessionOptions=y.zb,t._OrtAppendExecutionProvider=y.Ab,t._OrtAddFreeDimensionOverride=y.Bb,t._OrtAddSessionConfigEntry=y.Cb,t._OrtReleaseSessionOptions=y.Db,t._OrtCreateSession=y.Eb,t._OrtReleaseSession=y.Fb,t._OrtGetInputOutputCount=y.Gb,t._OrtGetInputOutputMetadata=y.Hb,t._OrtFree=y.Ib,t._OrtCreateTensor=y.Jb,t._OrtGetTensorData=y.Kb,t._OrtReleaseTensor=y.Lb,t._OrtCreateRunOptions=y.Mb,t._OrtAddRunConfigEntry=y.Nb,t._OrtReleaseRunOptions=y.Ob,t._OrtCreateBinding=y.Pb,t._OrtBindInput=y.Qb,t._OrtBindOutput=y.Rb,t._OrtClearBoundOutputs=y.Sb,t._OrtReleaseBinding=y.Tb,t._OrtRunWithBinding=y.Ub,t._OrtRun=y.Vb,t._OrtEndProfiling=y.Wb,t._JsepOutput=y.Xb,t._JsepGetNodeName=y.Yb,Ui=y.Zb,zt=t._free=y._b,Bn=t._malloc=y.$b,ba=y.cc,bc=y.dc,yc=y.ec,_c=y.fc,ya=y.gc,wc=y.hc,vc=y.ic,me=y.jc,Fn=y.kc,xc=y.lc,pe=y.mc,_a=y.nc,fe=y.oc,$c=y.pc,wa=y.qc,Tc=y.rc,Ic=y.sc,Sc=y.tc,va=y.uc,Oc=y.vc,Ec=y.wc,Ac=y.xc,Pc=y.yc,kc=y.zc,Dc=y.Ac,Cc=y.Bc,Nc=y.Cc,zc=y.Dc,Rc=y.Ec,Mc=y.Fc,Bc=y.Gc,Fc=y.Hc,Lc=y.Ic,jc=y.Jc,Uc=y.Kc,Vc=y.Lc,qc=y.Mc,Gc=y.Nc,Wc=y.Oc,Hc=y.Pc,Kc=y.Qc,Xc=y.Sc,Zc=y.Tc,Yc=y.cd,Jc=y.dd,Qc=y.id,ep=y.nd,tp=y.od,rp=y.pd,np=y.qd,ip=y.rd,op=y.sd,ap=y.td,sp=y.ud,up=y.zd,lp=y.Zd,dp=y._d,cp=y.$d,pp=y.ae,h=T,qt}var g,w=we();return t.instantiateWasm?new Promise(y=>{t.instantiateWasm(w,(T,A)=>{y(f(T,A))})}):u?f(new WebAssembly.Instance(h,we()),h):(F??=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",s):s+"ort-wasm-simd-threaded.jsep.wasm":new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href,g=await(async function(y){var T=F;if(!p&&!k(T))try{var A=fetch(T,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(A,y)}catch(z){E(`wasm streaming compile failed: ${z}`),E("falling back to ArrayBuffer instantiation")}return(async function(z,B){try{var H=await(async function(Z){if(!p)try{var de=await c(Z);return new Uint8Array(de)}catch{}if(Z==F&&p)Z=new Uint8Array(p);else{if(!o)throw"both async and sync fetching of the wasm failed";Z=o(Z)}return Z})(z);return await WebAssembly.instantiate(H,B)}catch(Z){E(`failed to asynchronously prepare wasm: ${Z}`),be(Z)}})(T,y)})(w),f(g.instance,g.module))}class Ve{name="ExitStatus";constructor(g){this.message=`Program terminated with exit(${g})`,this.status=g}}var Ae=f=>{f.terminate(),f.onmessage=()=>{}},Le=[],ot=0,xr=null,ki=f=>{Jt.length==0&&(Td(),$d(Jt[0]));var g=Jt.pop();if(!g)return 6;Rn.push(g),$r[f.Uc]=g,g.Uc=f.Uc;var w={Vc:"run",Pd:f.Od,ed:f.ed,Uc:f.Uc};return g.postMessage(w,f.md),0},Yt=0,Me=(f,g,...w)=>{var y,T=16*w.length,A=fe(),z=_a(T),B=z>>>3;for(y of w)typeof y=="bigint"?((I(),W)[B++>>>0]=1n,(I(),W)[B++>>>0]=y):((I(),W)[B++>>>0]=0n,(I(),X)[B++>>>0]=y);return f=yc(f,0,T,z,g),pe(A),f};function ta(f){if(u)return Me(0,1,f);if(m=f,!(0<Yt)){for(var g of Rn)Ae(g);for(g of Jt)Ae(g);Jt=[],Rn=[],$r={},P=!0}r(0,new Ve(f))}function _d(f){if(u)return Me(1,0,f);ra(f)}var ra=f=>{if(m=f,u)throw _d(f),"unwind";ta(f)},Jt=[],Rn=[],wd=[],$r={},vd=f=>{var g=f.Uc;delete $r[g],Jt.push(f),Rn.splice(Rn.indexOf(f),1),f.Uc=0,_c(g)};function xd(){wd.forEach(f=>f())}var $d=f=>new Promise(g=>{f.onmessage=T=>{var A=T.data;if(T=A.Vc,A.bd&&A.bd!=Ui()){var z=$r[A.bd];z?z.postMessage(A,A.md):E(`Internal error! Worker sent a message "${T}" to target pthread ${A.bd}, but that thread no longer exists!`)}else T==="checkMailbox"?Ri():T==="spawnThread"?ki(A):T==="cleanupThread"?zi(()=>{vd($r[A.Qd])}):T==="loaded"?(f.loaded=!0,g(f)):A.target==="setimmediate"?f.postMessage(A):T==="uncaughtException"?f.onerror(A.error):T==="callHandler"?t[A.yd](...A.args):T&&E(`worker sent an unknown command ${T}`)},f.onerror=T=>{throw E(`worker sent an error! ${T.filename}:${T.lineno}: ${T.message}`),T};var w,y=[];for(w of[])t.propertyIsEnumerable(w)&&y.push(w);f.postMessage({Vc:"load",Ad:y,Rd:Qt,Sd:h})});function Td(){var f=new Worker((()=>{let g=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new g("ort.all.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});Jt.push(f)}var Qt,I$=(f,g)=>{Yt=0,f=va(f,g),0<Yt?m=f:ya(f)},Di=[],Ci=0;function S$(f){var g=new na(f>>>=0);return(I(),ee)[g.Wc+12>>>0]==0&&(Id(g,!0),Ci--),Sd(g,!1),Di.push(g),Ic(f)}var pn=0,O$=()=>{me(0,0);var f=Di.pop();$c(f.gd),pn=0};function Id(f,g){g=g?1:0,(I(),ee)[f.Wc+12>>>0]=g}function Sd(f,g){g=g?1:0,(I(),ee)[f.Wc+13>>>0]=g}class na{constructor(g){this.gd=g,this.Wc=g-24}}var ia=f=>{var g=pn;if(!g)return Fn(0),0;var w=new na(g);(I(),N)[w.Wc+16>>>2>>>0]=g;var y=(I(),N)[w.Wc+4>>>2>>>0];if(!y)return Fn(0),g;for(var T of f){if(T===0||T===y)break;if(Tc(T,y,w.Wc+16))return Fn(T),g}return Fn(y),g};function E$(){return ia([])}function A$(f){return ia([f>>>0])}function P$(f,g,w,y){return ia([f>>>0,g>>>0,w>>>0,y>>>0])}var k$=()=>{var f=Di.pop();f||be("no exception to throw");var g=f.gd;throw(I(),ee)[f.Wc+13>>>0]==0&&(Di.push(f),Sd(f,!0),Id(f,!1),Ci++),wa(g),pn=g};function D$(f,g,w){var y=new na(f>>>=0);throw g>>>=0,w>>>=0,(I(),N)[y.Wc+16>>>2>>>0]=0,(I(),N)[y.Wc+4>>>2>>>0]=g,(I(),N)[y.Wc+8>>>2>>>0]=w,wa(f),Ci++,pn=f}var C$=()=>Ci;function Od(f,g,w,y){return u?Me(2,1,f,g,w,y):Ed(f,g,w,y)}function Ed(f,g,w,y){if(f>>>=0,g>>>=0,w>>>=0,y>>>=0,!globalThis.SharedArrayBuffer)return 6;var T=[];return u&&T.length===0?Od(f,g,w,y):(f={Od:w,Uc:f,ed:y,md:T},u?(f.Vc="spawnThread",postMessage(f,T),0):ki(f))}function N$(f){throw pn||=f>>>0,pn}var Ad=globalThis.TextDecoder&&new TextDecoder,Pd=(f,g,w,y)=>{if(w=g+w,y)return w;for(;f[g]&&!(g>=w);)++g;return g},kd=(f,g=0,w,y)=>{if(16<(w=Pd(f,g>>>=0,w,y))-g&&f.buffer&&Ad)return Ad.decode(f.buffer instanceof ArrayBuffer?f.subarray(g,w):f.slice(g,w));for(y="";g<w;){var T=f[g++];if(128&T){var A=63&f[g++];if((224&T)==192)y+=String.fromCharCode((31&T)<<6|A);else{var z=63&f[g++];65536>(T=(240&T)==224?(15&T)<<12|A<<6|z:(7&T)<<18|A<<12|z<<6|63&f[g++])?y+=String.fromCharCode(T):(T-=65536,y+=String.fromCharCode(55296|T>>10,56320|1023&T))}}else y+=String.fromCharCode(T)}return y},He=(f,g,w)=>(f>>>=0)?kd((I(),V),f,g,w):"";function Dd(f,g,w){return u?Me(3,1,f,g,w):0}function Cd(f,g){if(u)return Me(4,1,f,g)}function Nd(f,g){if(u)return Me(5,1,f,g)}function zd(f,g,w){if(u)return Me(6,1,f,g,w)}function Rd(f,g,w){return u?Me(7,1,f,g,w):0}function Md(f,g){if(u)return Me(8,1,f,g)}function Bd(f,g,w){if(u)return Me(9,1,f,g,w)}function Fd(f,g,w,y){if(u)return Me(10,1,f,g,w,y)}function Ld(f,g,w,y){if(u)return Me(11,1,f,g,w,y)}function jd(f,g,w,y){if(u)return Me(12,1,f,g,w,y)}function Ud(f){if(u)return Me(13,1,f)}function Vd(f,g){if(u)return Me(14,1,f,g)}function qd(f,g,w){if(u)return Me(15,1,f,g,w)}var z$=()=>be(""),Ct=f=>{f>>>=0;for(var g="";;){var w=(I(),V)[f++>>>0];if(!w)return g;g+=String.fromCharCode(w)}},oa={},aa={},R$={},hn=class extends Error{constructor(f){super(f),this.name="BindingError"}};function Vt(f,g,w={}){return(function(y,T,A={}){var z=T.name;if(!y)throw new hn(`type "${z}" must have a positive integer typeid pointer`);if(aa.hasOwnProperty(y)){if(A.Bd)return;throw new hn(`Cannot register type '${z}' twice`)}aa[y]=T,delete R$[y],oa.hasOwnProperty(y)&&(T=oa[y],delete oa[y],T.forEach(B=>B()))})(f,g,w)}var Gd=(f,g,w)=>{switch(g){case 1:return w?y=>(I(),ee)[y>>>0]:y=>(I(),V)[y>>>0];case 2:return w?y=>(I(),D)[y>>>1>>>0]:y=>(I(),se)[y>>>1>>>0];case 4:return w?y=>(I(),v)[y>>>2>>>0]:y=>(I(),N)[y>>>2>>>0];case 8:return w?y=>(I(),W)[y>>>3>>>0]:y=>(I(),te)[y>>>3>>>0];default:throw new TypeError(`invalid integer width (${g}): ${f}`)}};function M$(f,g,w,y,T){f>>>=0,w>>>=0,g=Ct(g>>>0);let A=z=>z;if(y=y===0n){let z=8*w;A=B=>BigInt.asUintN(z,B),T=A(T)}Vt(f,{name:g,Rc:A,Yc:(z,B)=>(typeof B=="number"&&(B=BigInt(B)),B),Xc:Gd(g,w,!y),Zc:null})}function B$(f,g,w,y){Vt(f>>>=0,{name:g=Ct(g>>>0),Rc:function(T){return!!T},Yc:function(T,A){return A?w:y},Xc:function(T){return this.Rc((I(),V)[T>>>0])},Zc:null})}var Wd=[],Tr=[0,1,,1,null,1,!0,1,!1,1];function sa(f){9<(f>>>=0)&&--Tr[f+1]===0&&(Tr[f]=void 0,Wd.push(f))}var ft=f=>{if(!f)throw new hn(`Cannot use deleted val. handle = ${f}`);return Tr[f]},xt=f=>{switch(f){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let g=Wd.pop()||Tr.length;return Tr[g]=f,Tr[g+1]=1,g}};function ua(f){return this.Rc((I(),N)[f>>>2>>>0])}var F$={name:"emscripten::val",Rc:f=>{var g=ft(f);return sa(f),g},Yc:(f,g)=>xt(g),Xc:ua,Zc:null};function L$(f){return Vt(f>>>0,F$)}var j$=(f,g)=>{switch(g){case 4:return function(w){return this.Rc((I(),j)[w>>>2>>>0])};case 8:return function(w){return this.Rc((I(),X)[w>>>3>>>0])};default:throw new TypeError(`invalid float width (${g}): ${f}`)}};function U$(f,g,w){w>>>=0,Vt(f>>>=0,{name:g=Ct(g>>>0),Rc:y=>y,Yc:(y,T)=>T,Xc:j$(g,w),Zc:null})}function V$(f,g,w,y,T){f>>>=0,w>>>=0,g=Ct(g>>>0);let A=B=>B;if(y===0){var z=32-8*w;A=B=>B<<z>>>z,T=A(T)}Vt(f,{name:g,Rc:A,Yc:(B,H)=>H,Xc:Gd(g,w,y!==0),Zc:null})}function q$(f,g,w){function y(A){var z=(I(),N)[A>>>2>>>0];return A=(I(),N)[A+4>>>2>>>0],new T((I(),ee).buffer,A,z)}var T=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][g];Vt(f>>>=0,{name:w=Ct(w>>>0),Rc:y,Xc:y},{Bd:!0})}var er=(f,g,w)=>{var y=(I(),V);if(g>>>=0,0<w){var T=g;w=g+w-1;for(var A=0;A<f.length;++A){var z=f.codePointAt(A);if(127>=z){if(g>=w)break;y[g++>>>0]=z}else if(2047>=z){if(g+1>=w)break;y[g++>>>0]=192|z>>6,y[g++>>>0]=128|63&z}else if(65535>=z){if(g+2>=w)break;y[g++>>>0]=224|z>>12,y[g++>>>0]=128|z>>6&63,y[g++>>>0]=128|63&z}else{if(g+3>=w)break;y[g++>>>0]=240|z>>18,y[g++>>>0]=128|z>>12&63,y[g++>>>0]=128|z>>6&63,y[g++>>>0]=128|63&z,A++}}y[g>>>0]=0,f=g-T}else f=0;return f},Ni=f=>{for(var g=0,w=0;w<f.length;++w){var y=f.charCodeAt(w);127>=y?g++:2047>=y?g+=2:55296<=y&&57343>=y?(g+=4,++w):g+=3}return g};function G$(f,g){Vt(f>>>=0,{name:g=Ct(g>>>0),Rc(w){var y=(I(),N)[w>>>2>>>0];return y=He(w+4,y,!0),zt(w),y},Yc(w,y){y instanceof ArrayBuffer&&(y=new Uint8Array(y));var T=typeof y=="string";if(!(T||ArrayBuffer.isView(y)&&y.BYTES_PER_ELEMENT==1))throw new hn("Cannot pass non-string to std::string");var A=T?Ni(y):y.length,z=Bn(4+A+1),B=z+4;return(I(),N)[z>>>2>>>0]=A,T?er(y,B,A+1):(I(),V).set(y,B>>>0),w!==null&&w.push(zt,z),z},Xc:ua,Zc(w){zt(w)}})}var Hd=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,W$=(f,g,w)=>{if(f>>>=1,16<(g=Pd((I(),se),f,g/2,w))-f&&Hd)return Hd.decode((I(),se).slice(f,g));for(w="";f<g;++f){var y=(I(),se)[f>>>0];w+=String.fromCharCode(y)}return w},H$=(f,g,w)=>{if(w??=2147483647,2>w)return 0;var y=g;w=(w-=2)<2*f.length?w/2:f.length;for(var T=0;T<w;++T){var A=f.charCodeAt(T);(I(),D)[g>>>1>>>0]=A,g+=2}return(I(),D)[g>>>1>>>0]=0,g-y},K$=f=>2*f.length,X$=(f,g,w)=>{var y="";f>>>=2;for(var T=0;!(T>=g/4);T++){var A=(I(),N)[f+T>>>0];if(!A&&!w)break;y+=String.fromCodePoint(A)}return y},Z$=(f,g,w)=>{if(g>>>=0,w??=2147483647,4>w)return 0;var y=g;w=y+w-4;for(var T=0;T<f.length;++T){var A=f.codePointAt(T);if(65535<A&&T++,(I(),v)[g>>>2>>>0]=A,(g+=4)+4>w)break}return(I(),v)[g>>>2>>>0]=0,g-y},Y$=f=>{for(var g=0,w=0;w<f.length;++w)65535<f.codePointAt(w)&&w++,g+=4;return g};function J$(f,g,w){if(f>>>=0,g>>>=0,w=Ct(w>>>=0),g===2)var y=W$,T=H$,A=K$;else y=X$,T=Z$,A=Y$;Vt(f,{name:w,Rc:z=>{var B=(I(),N)[z>>>2>>>0];return B=y(z+4,B*g,!0),zt(z),B},Yc:(z,B)=>{if(typeof B!="string")throw new hn(`Cannot pass non-string to C++ string type ${w}`);var H=A(B),Z=Bn(4+H+g);return(I(),N)[Z>>>2>>>0]=H/g,T(B,Z+4,H+g),z!==null&&z.push(zt,Z),Z},Xc:ua,Zc(z){zt(z)}})}function Q$(f,g){Vt(f>>>=0,{Cd:!0,name:g=Ct(g>>>0),Rc:()=>{},Yc:()=>{}})}function eT(f){ba(f>>>0,!a,1,!n,131072,!1),xd()}var zi=f=>{if(!P)try{if(f(),!(0<Yt))try{u?Ui()&&ya(m):ra(m)}catch(g){g instanceof Ve||g=="unwind"||r(0,g)}}catch(g){g instanceof Ve||g=="unwind"||r(0,g)}},tT=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function la(f){f>>>=0,tT||(Atomics.waitAsync((I(),v),f>>>2,f).value.then(Ri),f+=128,Atomics.store((I(),v),f>>>2,1))}var Ri=()=>zi(()=>{var f=Ui();f&&(la(f),vc())});function rT(f,g){(f>>>=0)==g>>>0?setTimeout(Ri):u?postMessage({bd:f,Vc:"checkMailbox"}):(f=$r[f])&&f.postMessage({Vc:"checkMailbox"})}var da=[];function nT(f,g,w,y,T){for(g>>>=0,T>>>=0,da.length=0,w=T>>>3,y=T+y>>>3;w<y;){var A;A=(I(),W)[w++>>>0]?(I(),W)[w++>>>0]:(I(),X)[w++>>>0],da.push(A)}return(g?xa[g]:KT[f])(...da)}var iT=()=>{Yt=0};function oT(f){f>>>=0,u?postMessage({Vc:"cleanupThread",Qd:f}):vd($r[f])}function aT(f){}var Mi=f=>{try{f()}catch(g){be(g)}};function sT(f){var g=(...w)=>{Bi.push(f);try{return f(...w)}finally{P||(Bi.pop(),Nt&&tr===1&&Bi.length===0&&(tr=0,Yt+=1,Mi(dp),typeof Fibers<"u"&&Fibers.de()))}};return Zd.set(f,g),g}var tr=0,Nt=null,Kd=0,Bi=[],ca=new Map,Xd=new Map,Zd=new Map,uT=0,pa=null,lT=[],Yd=f=>(function(g){if(!P){if(tr===0){var w=!1,y=!1;g((T=0)=>{if(!P&&(Kd=T,w=!0,y)){tr=2,Mi(()=>cp(Nt)),typeof MainLoop<"u"&&MainLoop.xd&&MainLoop.resume(),T=!1;try{var A=(function(){var H=(I(),v)[Nt+8>>>2>>>0];return H=Xd.get(H),H=Zd.get(H),--Yt,H()})()}catch(H){A=H,T=!0}var z=!1;if(!Nt){var B=pa;B&&(pa=null,(T?B.reject:B.resolve)(A),z=!0)}if(T&&!z)throw A}}),y=!0,w||(tr=1,Nt=(function(){var T=Bn(65548),A=T+12;if((I(),N)[T>>>2>>>0]=A,(I(),N)[T+4>>>2>>>0]=A+65536,A=Bi[0],!ca.has(A)){var z=uT++;ca.set(A,z),Xd.set(z,A)}return A=ca.get(A),(I(),v)[T+8>>>2>>>0]=A,T})(),typeof MainLoop<"u"&&MainLoop.xd&&MainLoop.pause(),Mi(()=>lp(Nt)))}else tr===2?(tr=0,Mi(pp),zt(Nt),Nt=null,lT.forEach(zi)):be(`invalid state: ${tr}`);return Kd}})(g=>{f().then(g)});function dT(f){return f>>>=0,Yd(async()=>{var g=await ft(f);return xt(g)})}var ha=[],cT=f=>{var g=ha.length;return ha.push(f),g},pT=(f,g)=>{for(var w=Array(f),y=0;y<f;++y){var T=y,A=(I(),N)[g+4*y>>>2>>>0],z=aa[A];if(z===void 0)throw f=`parameter ${y}`,A=mc(A),g=Ct(A),zt(A),new hn(`${f} has unknown type ${g}`);w[T]=z}return w},hT=(f,g,w)=>{var y=[];return f=f(y,w),y.length&&((I(),N)[g>>>2>>>0]=xt(y)),f},fT={},Fi=f=>{var g=fT[f];return g===void 0?Ct(f):g};function mT(f,g,w){var[y,...T]=pT(f,g>>>0);g=y.Yc.bind(y);var A=T.map(H=>H.Xc.bind(H));f--;var z={toValue:ft};switch(f=A.map((H,Z)=>{var de=`argFromPtr${Z}`;return z[de]=H,`${de}(args${Z?"+"+8*Z:""})`}),w){case 0:var B="toValue(handle)";break;case 2:B="new (toValue(handle))";break;case 3:B="";break;case 1:z.getStringOrSymbol=Fi,B="toValue(handle)[getStringOrSymbol(methodName)]"}return B+=`(${f})`,y.Cd||(z.toReturnWire=g,z.emval_returnValue=hT,B=`return emval_returnValue(toReturnWire, destructorsRef, ${B})`),B=`return function (handle, methodName, destructorsRef, args) {
  ${B}
  }`,w=new Function(Object.keys(z),B)(...Object.values(z)),B=`methodCaller<(${T.map(H=>H.name)}) => ${y.name}>`,cT(Object.defineProperty(w,"name",{value:B}))}function gT(f,g){return g>>>=0,(f=ft(f>>>0))==ft(g)}function bT(f){return(f>>>=0)?(f=Fi(f),xt(globalThis[f])):xt(globalThis)}function yT(f){return f=Fi(f>>>0),xt(t[f])}function _T(f,g){return g>>>=0,f=ft(f>>>0),g=ft(g),xt(f[g])}function wT(f){9<(f>>>=0)&&(Tr[f+1]+=1)}function Jd(f,g,w,y,T){return ha[f>>>0](g>>>0,w>>>0,y>>>0,T>>>0)}function vT(f,g,w,y,T){return Jd(f>>>0,g>>>0,w>>>0,y>>>0,T>>>0)}function xT(){return xt([])}function $T(f){f=ft(f>>>0);for(var g=Array(f.length),w=0;w<f.length;w++)g[w]=f[w];return xt(g)}function TT(f){return xt(Fi(f>>>0))}function IT(){return xt({})}function ST(f){for(var g=ft(f>>>=0);g.length;){var w=g.pop();g.pop()(w)}sa(f)}function OT(f,g,w){g>>>=0,w>>>=0,f=ft(f>>>0),g=ft(g),w=ft(w),f[g]=w}function ET(f,g){f=-9007199254740992>f||9007199254740992<f?NaN:Number(f),g>>>=0,f=new Date(1e3*f),(I(),v)[g>>>2>>>0]=f.getUTCSeconds(),(I(),v)[g+4>>>2>>>0]=f.getUTCMinutes(),(I(),v)[g+8>>>2>>>0]=f.getUTCHours(),(I(),v)[g+12>>>2>>>0]=f.getUTCDate(),(I(),v)[g+16>>>2>>>0]=f.getUTCMonth(),(I(),v)[g+20>>>2>>>0]=f.getUTCFullYear()-1900,(I(),v)[g+24>>>2>>>0]=f.getUTCDay(),f=(f.getTime()-Date.UTC(f.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(I(),v)[g+28>>>2>>>0]=f}var Qd=f=>f%4==0&&(f%100!=0||f%400==0),ec=[0,31,60,91,121,152,182,213,244,274,305,335],tc=[0,31,59,90,120,151,181,212,243,273,304,334];function AT(f,g){f=-9007199254740992>f||9007199254740992<f?NaN:Number(f),g>>>=0,f=new Date(1e3*f),(I(),v)[g>>>2>>>0]=f.getSeconds(),(I(),v)[g+4>>>2>>>0]=f.getMinutes(),(I(),v)[g+8>>>2>>>0]=f.getHours(),(I(),v)[g+12>>>2>>>0]=f.getDate(),(I(),v)[g+16>>>2>>>0]=f.getMonth(),(I(),v)[g+20>>>2>>>0]=f.getFullYear()-1900,(I(),v)[g+24>>>2>>>0]=f.getDay();var w=(Qd(f.getFullYear())?ec:tc)[f.getMonth()]+f.getDate()-1|0;(I(),v)[g+28>>>2>>>0]=w,(I(),v)[g+36>>>2>>>0]=-60*f.getTimezoneOffset(),w=new Date(f.getFullYear(),6,1).getTimezoneOffset();var y=new Date(f.getFullYear(),0,1).getTimezoneOffset();f=0|(w!=y&&f.getTimezoneOffset()==Math.min(y,w)),(I(),v)[g+32>>>2>>>0]=f}function PT(f){f>>>=0;var g=new Date((I(),v)[f+20>>>2>>>0]+1900,(I(),v)[f+16>>>2>>>0],(I(),v)[f+12>>>2>>>0],(I(),v)[f+8>>>2>>>0],(I(),v)[f+4>>>2>>>0],(I(),v)[f>>>2>>>0],0),w=(I(),v)[f+32>>>2>>>0],y=g.getTimezoneOffset(),T=new Date(g.getFullYear(),6,1).getTimezoneOffset(),A=new Date(g.getFullYear(),0,1).getTimezoneOffset(),z=Math.min(A,T);return 0>w?(I(),v)[f+32>>>2>>>0]=+(T!=A&&z==y):0<w!=(z==y)&&(T=Math.max(A,T),g.setTime(g.getTime()+6e4*((0<w?z:T)-y))),(I(),v)[f+24>>>2>>>0]=g.getDay(),w=(Qd(g.getFullYear())?ec:tc)[g.getMonth()]+g.getDate()-1|0,(I(),v)[f+28>>>2>>>0]=w,(I(),v)[f>>>2>>>0]=g.getSeconds(),(I(),v)[f+4>>>2>>>0]=g.getMinutes(),(I(),v)[f+8>>>2>>>0]=g.getHours(),(I(),v)[f+12>>>2>>>0]=g.getDate(),(I(),v)[f+16>>>2>>>0]=g.getMonth(),(I(),v)[f+20>>>2>>>0]=g.getYear(),f=g.getTime(),BigInt(isNaN(f)?-1:f/1e3)}function rc(f,g,w,y,T,A,z){return u?Me(16,1,f,g,w,y,T,A,z):-52}function nc(f,g,w,y,T,A){if(u)return Me(17,1,f,g,w,y,T,A)}var Mn={},kT=()=>performance.timeOrigin+performance.now();function ic(f,g){if(u)return Me(18,1,f,g);if(Mn[f]&&(clearTimeout(Mn[f].id),delete Mn[f]),!g)return 0;var w=setTimeout(()=>{delete Mn[f],zi(()=>wc(f,performance.timeOrigin+performance.now()))},g);return Mn[f]={id:w,ce:g},0}function DT(f,g,w,y){f>>>=0,g>>>=0,w>>>=0,y>>>=0;var T=new Date().getFullYear(),A=new Date(T,0,1).getTimezoneOffset();T=new Date(T,6,1).getTimezoneOffset();var z=Math.max(A,T);(I(),N)[f>>>2>>>0]=60*z,(I(),v)[g>>>2>>>0]=+(A!=T),f=(g=B=>{var H=Math.abs(B);return`UTC${0<=B?"-":"+"}${String(Math.floor(H/60)).padStart(2,"0")}${String(H%60).padStart(2,"0")}`})(A),g=g(T),T<A?(er(f,w,17),er(g,y,17)):(er(f,y,17),er(g,w,17))}var CT=()=>Date.now(),NT=1;function zT(f,g,w){if(w>>>=0,!(0<=f&&3>=f))return 28;if(f===0)f=Date.now();else{if(!NT)return 52;f=performance.timeOrigin+performance.now()}return f=Math.round(1e6*f),(I(),W)[w>>>3>>>0]=BigInt(f),0}var fa=[],oc=(f,g)=>{fa.length=0;for(var w;w=(I(),V)[f++>>>0];){var y=w!=105;g+=(y&=w!=112)&&g%8?4:0,fa.push(w==112?(I(),N)[g>>>2>>>0]:w==106?(I(),W)[g>>>3>>>0]:w==105?(I(),v)[g>>>2>>>0]:(I(),X)[g>>>3>>>0]),g+=y?8:4}return fa};function RT(f,g,w){return f>>>=0,g=oc(g>>>0,w>>>0),xa[f](...g)}function MT(f,g,w){return f>>>=0,g=oc(g>>>0,w>>>0),xa[f](...g)}var BT=()=>{};function FT(f,g){return E(He(f>>>0,g>>>0))}var LT=()=>{throw Yt+=1,"unwind"};function jT(){return 4294901760}var UT=()=>navigator.hardwareConcurrency,Ir={},Li=f=>{var g;return(g=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(f))?+g[1]:(g=/:(\d+):\d+(?:\)|$)/.exec(f))?2147483648|+g[1]:0},ac=f=>{for(var g of f)(f=Li(g))&&(Ir[f]=g)};function VT(){var f=Error().stack.toString().split(`
`);return f[0]=="Error"&&f.shift(),ac(f),Ir.kd=Li(f[3]),Ir.Md=f,Ir.kd}function ji(f){if(!(f=Ir[f>>>0]))return 0;var g;if(g=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(f))f=g[1];else if(g=/^\s+at (.*) \(.*\)$/.exec(f))f=g[1];else{if(!(g=/^(.+?)@/.exec(f)))return 0;f=g[1]}zt(ji.ld??0),g=Ni(f)+1;var w=Bn(g);return w&&er(f,w,g),ji.ld=w,ji.ld}function qT(f){f>>>=0;var g=(I(),V).length;if(f<=g||4294901760<f)return!1;for(var w=1;4>=w;w*=2){var y=g*(1+.2/w);y=Math.min(y,f+100663296);e:{y=(Math.min(4294901760,65536*Math.ceil(Math.max(f,y)/65536))-Qt.buffer.byteLength+65535)/65536|0;try{Qt.grow(y),K();var T=1;break e}catch{}T=void 0}if(T)return!0}return!1}function GT(f,g,w){if(f>>>=0,g>>>=0,Ir.kd==f)var y=Ir.Md;else(y=Error().stack.toString().split(`
`))[0]=="Error"&&y.shift(),ac(y);for(var T=3;y[T]&&Li(y[T])!=f;)++T;for(f=0;f<w&&y[f+T];++f)(I(),v)[g+4*f>>>2>>>0]=Li(y[f+T]);return f}var ma,ga={},sc=()=>{if(!ma){var f,g={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(f in ga)ga[f]===void 0?delete g[f]:g[f]=ga[f];var w=[];for(f in g)w.push(`${f}=${g[f]}`);ma=w}return ma};function uc(f,g){if(u)return Me(19,1,f,g);f>>>=0,g>>>=0;var w,y=0,T=0;for(w of sc()){var A=g+y;(I(),N)[f+T>>>2>>>0]=A,y+=er(w,A,1/0)+1,T+=4}return 0}function lc(f,g){if(u)return Me(20,1,f,g);f>>>=0,g>>>=0;var w=sc();for(var y of((I(),N)[f>>>2>>>0]=w.length,f=0,w))f+=Ni(y)+1;return(I(),N)[g>>>2>>>0]=f,0}function dc(f){return u?Me(21,1,f):52}function cc(f,g,w,y,T){return u?Me(22,1,f,g,w,y,T):52}function pc(f,g,w,y){return u?Me(23,1,f,g,w,y):52}function hc(f,g,w,y){return u?Me(24,1,f,g,w,y):70}var WT=[null,[],[]];function fc(f,g,w,y){if(u)return Me(25,1,f,g,w,y);g>>>=0,w>>>=0,y>>>=0;for(var T=0,A=0;A<w;A++){var z=(I(),N)[g>>>2>>>0],B=(I(),N)[g+4>>>2>>>0];g+=8;for(var H=0;H<B;H++){var Z=f,de=(I(),V)[z+H>>>0],xe=WT[Z];de===0||de===10?((Z===1?O:E)(kd(xe)),xe.length=0):xe.push(de)}T+=B}return(I(),N)[y>>>2>>>0]=T,0}function HT(f){return f>>>0}u||(function(){for(var f=t.numThreads-1;f--;)Td();Le.push(async()=>{var g=(async function(){if(!u)return Promise.all(Jt.map($d))})();ot++,await g,--ot==0&&xr&&(g=xr,xr=null,g())})})(),u||(Qt=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),K()),t.wasmBinary&&(p=t.wasmBinary),t.stackSave=()=>fe(),t.stackRestore=f=>pe(f),t.stackAlloc=f=>_a(f),t.setValue=function(f,g,w="i8"){switch(w.endsWith("*")&&(w="*"),w){case"i1":case"i8":(I(),ee)[f>>>0]=g;break;case"i16":(I(),D)[f>>>1>>>0]=g;break;case"i32":(I(),v)[f>>>2>>>0]=g;break;case"i64":(I(),W)[f>>>3>>>0]=BigInt(g);break;case"float":(I(),j)[f>>>2>>>0]=g;break;case"double":(I(),X)[f>>>3>>>0]=g;break;case"*":(I(),N)[f>>>2>>>0]=g;break;default:be(`invalid type for setValue: ${w}`)}},t.getValue=function(f,g="i8"){switch(g.endsWith("*")&&(g="*"),g){case"i1":case"i8":return(I(),ee)[f>>>0];case"i16":return(I(),D)[f>>>1>>>0];case"i32":return(I(),v)[f>>>2>>>0];case"i64":return(I(),W)[f>>>3>>>0];case"float":return(I(),j)[f>>>2>>>0];case"double":return(I(),X)[f>>>3>>>0];case"*":return(I(),N)[f>>>2>>>0];default:be(`invalid type for getValue: ${g}`)}},t.UTF8ToString=He,t.stringToUTF8=er,t.lengthBytesUTF8=Ni;var mc,gc,Ui,zt,Bn,ba,bc,yc,_c,ya,wc,vc,me,Fn,xc,pe,_a,fe,$c,wa,Tc,Ic,Sc,va,Oc,Ec,Ac,Pc,kc,Dc,Cc,Nc,zc,Rc,Mc,Bc,Fc,Lc,jc,Uc,Vc,qc,Gc,Wc,Hc,Kc,Xc,Zc,Yc,Jc,Qc,ep,tp,rp,np,ip,op,ap,sp,up,lp,dp,cp,pp,qt,KT=[ta,_d,Od,Dd,Cd,Nd,zd,Rd,Md,Bd,Fd,Ld,jd,Ud,Vd,qd,rc,nc,ic,uc,lc,dc,cc,pc,hc,fc],xa={1086876:(f,g,w,y,T)=>{if(t===void 0||!t.ad)return 1;if((f=He(Number(f>>>0))).startsWith("./")&&(f=f.substring(2)),!(f=t.ad.get(f)))return 2;if(g=Number(g>>>0),w=Number(w>>>0),y=Number(y>>>0),g+w>f.byteLength)return 3;try{let A=f.subarray(g,g+w);switch(T){case 0:(I(),V).set(A,y>>>0);break;case 1:t.Td?t.Td(y,A):t.Ld(y,A);break;default:return 4}return 0}catch{return 4}},1087700:(f,g,w)=>{t.wd(f,(I(),V).subarray(g>>>0,g+w>>>0))},1087764:()=>t.Vd(),1087806:f=>{t.vd(f)},1087843:()=>{t.Ed()},1087874:()=>{t.Fd()},1087903:()=>{t.Jd()},1087928:f=>t.Dd(f),1087961:f=>t.Hd(f),1087993:(f,g,w)=>{t.jd(Number(f),Number(g),Number(w),!0)},1088056:(f,g,w)=>{t.jd(Number(f),Number(g),Number(w))},1088113:()=>typeof wasmOffsetConverter<"u",1088170:f=>{t.bc("Abs",f,void 0)},1088221:f=>{t.bc("Neg",f,void 0)},1088272:f=>{t.bc("Floor",f,void 0)},1088325:f=>{t.bc("Ceil",f,void 0)},1088377:f=>{t.bc("Reciprocal",f,void 0)},1088435:f=>{t.bc("Sqrt",f,void 0)},1088487:f=>{t.bc("Exp",f,void 0)},1088538:f=>{t.bc("Erf",f,void 0)},1088589:f=>{t.bc("Sigmoid",f,void 0)},1088644:(f,g,w)=>{t.bc("HardSigmoid",f,{alpha:g,beta:w})},1088723:f=>{t.bc("HardSwish",f,void 0)},1088780:f=>{t.bc("Log",f,void 0)},1088831:f=>{t.bc("Sin",f,void 0)},1088882:f=>{t.bc("Cos",f,void 0)},1088933:f=>{t.bc("Tan",f,void 0)},1088984:f=>{t.bc("Asin",f,void 0)},1089036:f=>{t.bc("Acos",f,void 0)},1089088:f=>{t.bc("Atan",f,void 0)},1089140:f=>{t.bc("Sinh",f,void 0)},1089192:f=>{t.bc("Cosh",f,void 0)},1089244:f=>{t.bc("Asinh",f,void 0)},1089297:f=>{t.bc("Acosh",f,void 0)},1089350:f=>{t.bc("Atanh",f,void 0)},1089403:f=>{t.bc("Tanh",f,void 0)},1089455:f=>{t.bc("Not",f,void 0)},1089506:(f,g,w)=>{t.bc("Clip",f,{min:g,max:w})},1089575:f=>{t.bc("Clip",f,void 0)},1089627:(f,g)=>{t.bc("Elu",f,{alpha:g})},1089685:f=>{t.bc("Gelu",f,void 0)},1089737:f=>{t.bc("Relu",f,void 0)},1089789:(f,g)=>{t.bc("LeakyRelu",f,{alpha:g})},1089853:(f,g)=>{t.bc("ThresholdedRelu",f,{alpha:g})},1089923:(f,g)=>{t.bc("Cast",f,{to:g})},1089981:f=>{t.bc("Add",f,void 0)},1090032:f=>{t.bc("Sub",f,void 0)},1090083:f=>{t.bc("Mul",f,void 0)},1090134:f=>{t.bc("Div",f,void 0)},1090185:f=>{t.bc("Pow",f,void 0)},1090236:f=>{t.bc("Equal",f,void 0)},1090289:f=>{t.bc("Greater",f,void 0)},1090344:f=>{t.bc("GreaterOrEqual",f,void 0)},1090406:f=>{t.bc("Less",f,void 0)},1090458:f=>{t.bc("LessOrEqual",f,void 0)},1090517:(f,g,w,y,T)=>{t.bc("ReduceMean",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1090692:(f,g,w,y,T)=>{t.bc("ReduceMax",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1090866:(f,g,w,y,T)=>{t.bc("ReduceMin",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091040:(f,g,w,y,T)=>{t.bc("ReduceProd",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091215:(f,g,w,y,T)=>{t.bc("ReduceSum",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091389:(f,g,w,y,T)=>{t.bc("ReduceL1",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091562:(f,g,w,y,T)=>{t.bc("ReduceL2",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091735:(f,g,w,y,T)=>{t.bc("ReduceLogSum",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1091912:(f,g,w,y,T)=>{t.bc("ReduceSumSquare",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1092092:(f,g,w,y,T)=>{t.bc("ReduceLogSumExp",f,{keepDims:!!g,noopWithEmptyAxes:!!w,axes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1092272:f=>{t.bc("Where",f,void 0)},1092325:(f,g,w)=>{t.bc("Transpose",f,{perm:g?Array.from((I(),v).subarray(Number(g)>>>0,Number(w)>>>0)):[]})},1092449:(f,g,w,y)=>{t.bc("DepthToSpace",f,{blocksize:g,mode:He(w),format:y?"NHWC":"NCHW"})},1092582:(f,g,w,y)=>{t.bc("DepthToSpace",f,{blocksize:g,mode:He(w),format:y?"NHWC":"NCHW"})},1092715:(f,g,w,y)=>{t.bc("DFT",f,{axis:g,inverse:w,onesided:y})},1092807:(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re,rr)=>{t.bc("ConvTranspose",f,{format:H?"NHWC":"NCHW",autoPad:g,dilations:[w],group:y,kernelShape:[T],pads:[A,z],strides:[B],wIsConst:()=>!!(I(),ee)[Z>>>0],outputPadding:de?Array.from((I(),v).subarray(Number(de)>>>0,Number(xe)>>>0)):[],outputShape:De?Array.from((I(),v).subarray(Number(De)>>>0,Number(Re)>>>0)):[],activation:He(rr)})},1093240:(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re)=>{t.bc("ConvTranspose",f,{format:B?"NHWC":"NCHW",autoPad:g,dilations:Array.from((I(),v).subarray(Number(w)>>>0,(Number(w)>>>0)+2>>>0)),group:y,kernelShape:Array.from((I(),v).subarray(Number(T)>>>0,(Number(T)>>>0)+2>>>0)),pads:Array.from((I(),v).subarray(Number(A)>>>0,(Number(A)>>>0)+4>>>0)),strides:Array.from((I(),v).subarray(Number(z)>>>0,(Number(z)>>>0)+2>>>0)),wIsConst:()=>!!(I(),ee)[H>>>0],outputPadding:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(de)>>>0)):[],outputShape:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[],activation:He(Re)})},1093901:(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re,rr)=>{t.bc("ConvTranspose",f,{format:H?"NHWC":"NCHW",autoPad:g,dilations:[w],group:y,kernelShape:[T],pads:[A,z],strides:[B],wIsConst:()=>!!(I(),ee)[Z>>>0],outputPadding:de?Array.from((I(),v).subarray(Number(de)>>>0,Number(xe)>>>0)):[],outputShape:De?Array.from((I(),v).subarray(Number(De)>>>0,Number(Re)>>>0)):[],activation:He(rr)})},1094334:(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re)=>{t.bc("ConvTranspose",f,{format:B?"NHWC":"NCHW",autoPad:g,dilations:Array.from((I(),v).subarray(Number(w)>>>0,(Number(w)>>>0)+2>>>0)),group:y,kernelShape:Array.from((I(),v).subarray(Number(T)>>>0,(Number(T)>>>0)+2>>>0)),pads:Array.from((I(),v).subarray(Number(A)>>>0,(Number(A)>>>0)+4>>>0)),strides:Array.from((I(),v).subarray(Number(z)>>>0,(Number(z)>>>0)+2>>>0)),wIsConst:()=>!!(I(),ee)[H>>>0],outputPadding:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(de)>>>0)):[],outputShape:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[],activation:He(Re)})},1094995:(f,g)=>{t.bc("GlobalAveragePool",f,{format:g?"NHWC":"NCHW"})},1095086:(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re)=>{t.bc("AveragePool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:w,count_include_pad:y,storage_order:T,dilations:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:B?Array.from((I(),v).subarray(Number(B)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[]})},1095565:(f,g)=>{t.bc("GlobalAveragePool",f,{format:g?"NHWC":"NCHW"})},1095656:(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re)=>{t.bc("AveragePool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:w,count_include_pad:y,storage_order:T,dilations:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:B?Array.from((I(),v).subarray(Number(B)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[]})},1096135:(f,g)=>{t.bc("GlobalMaxPool",f,{format:g?"NHWC":"NCHW"})},1096222:(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re)=>{t.bc("MaxPool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:w,count_include_pad:y,storage_order:T,dilations:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:B?Array.from((I(),v).subarray(Number(B)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[]})},1096697:(f,g)=>{t.bc("GlobalMaxPool",f,{format:g?"NHWC":"NCHW"})},1096784:(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re)=>{t.bc("MaxPool",f,{format:Re?"NHWC":"NCHW",auto_pad:g,ceil_mode:w,count_include_pad:y,storage_order:T,dilations:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[],kernel_shape:B?Array.from((I(),v).subarray(Number(B)>>>0,Number(H)>>>0)):[],pads:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(de)>>>0)):[],strides:xe?Array.from((I(),v).subarray(Number(xe)>>>0,Number(De)>>>0)):[]})},1097259:(f,g,w,y,T)=>{t.bc("Gemm",f,{alpha:g,beta:w,transA:y,transB:T})},1097363:f=>{t.bc("MatMul",f,void 0)},1097417:(f,g,w,y)=>{t.bc("ArgMax",f,{keepDims:!!g,selectLastIndex:!!w,axis:y})},1097525:(f,g,w,y)=>{t.bc("ArgMin",f,{keepDims:!!g,selectLastIndex:!!w,axis:y})},1097633:(f,g)=>{t.bc("Softmax",f,{axis:g})},1097696:(f,g)=>{t.bc("Concat",f,{axis:g})},1097756:(f,g,w,y,T)=>{t.bc("Split",f,{axis:g,numOutputs:w,splitSizes:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1097912:f=>{t.bc("Expand",f,void 0)},1097966:(f,g)=>{t.bc("Gather",f,{axis:Number(g)})},1098037:(f,g)=>{t.bc("GatherElements",f,{axis:Number(g)})},1098116:(f,g)=>{t.bc("GatherND",f,{batch_dims:Number(g)})},1098195:(f,g,w,y,T,A,z,B,H,Z,de)=>{t.bc("Resize",f,{antialias:g,axes:w?Array.from((I(),v).subarray(Number(w)>>>0,Number(y)>>>0)):[],coordinateTransformMode:He(T),cubicCoeffA:A,excludeOutside:z,extrapolationValue:B,keepAspectRatioPolicy:He(H),mode:He(Z),nearestMode:He(de)})},1098557:(f,g,w,y,T,A,z)=>{t.bc("Slice",f,{starts:g?Array.from((I(),v).subarray(Number(g)>>>0,Number(w)>>>0)):[],ends:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[],axes:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[]})},1098821:f=>{t.bc("Tile",f,void 0)},1098873:(f,g,w)=>{t.bc("InstanceNormalization",f,{epsilon:g,format:w?"NHWC":"NCHW"})},1098987:(f,g,w)=>{t.bc("InstanceNormalization",f,{epsilon:g,format:w?"NHWC":"NCHW"})},1099101:f=>{t.bc("Range",f,void 0)},1099154:(f,g)=>{t.bc("Einsum",f,{equation:He(g)})},1099235:(f,g,w,y,T)=>{t.bc("Pad",f,{mode:g,value:w,pads:y?Array.from((I(),v).subarray(Number(y)>>>0,Number(T)>>>0)):[]})},1099378:(f,g,w,y,T,A)=>{t.bc("BatchNormalization",f,{epsilon:g,momentum:w,spatial:!!T,trainingMode:!!y,format:A?"NHWC":"NCHW"})},1099547:(f,g,w,y,T,A)=>{t.bc("BatchNormalization",f,{epsilon:g,momentum:w,spatial:!!T,trainingMode:!!y,format:A?"NHWC":"NCHW"})},1099716:(f,g,w)=>{t.bc("CumSum",f,{exclusive:Number(g),reverse:Number(w)})},1099813:(f,g,w)=>{t.bc("DequantizeLinear",f,{axis:g,blockSize:w})},1099903:(f,g,w,y,T)=>{t.bc("GridSample",f,{align_corners:g,mode:He(w),padding_mode:He(y),format:T?"NHWC":"NCHW"})},1100073:(f,g,w,y,T)=>{t.bc("GridSample",f,{align_corners:g,mode:He(w),padding_mode:He(y),format:T?"NHWC":"NCHW"})},1100243:(f,g)=>{t.bc("ScatterND",f,{reduction:He(g)})},1100328:(f,g,w,y,T,A,z,B,H)=>{t.bc("Attention",f,{numHeads:g,isUnidirectional:w,maskFilterValue:y,scale:T,doRotary:A,qkvHiddenSizes:z?Array.from((I(),v).subarray(Number(B)>>>0,Number(B)+z>>>0)):[],pastPresentShareBuffer:!!H})},1100600:f=>{t.bc("BiasAdd",f,void 0)},1100655:f=>{t.bc("BiasSplitGelu",f,void 0)},1100716:f=>{t.bc("FastGelu",f,void 0)},1100772:(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re,rr,$a)=>{t.bc("Conv",f,{format:xe?"NHWC":"NCHW",auto_pad:g,dilations:w?Array.from((I(),v).subarray(Number(w)>>>0,Number(y)>>>0)):[],group:T,kernel_shape:A?Array.from((I(),v).subarray(Number(A)>>>0,Number(z)>>>0)):[],pads:B?Array.from((I(),v).subarray(Number(B)>>>0,Number(H)>>>0)):[],strides:Z?Array.from((I(),v).subarray(Number(Z)>>>0,Number(de)>>>0)):[],w_is_const:()=>!!(I(),ee)[Number(De)>>>0],activation:He(Re),activation_params:rr?Array.from((I(),j).subarray(Number(rr)>>>0,Number($a)>>>0)):[]})},1101356:f=>{t.bc("Gelu",f,void 0)},1101408:(f,g,w,y,T,A,z,B,H)=>{t.bc("GroupQueryAttention",f,{numHeads:g,kvNumHeads:w,scale:y,softcap:T,doRotary:A,rotaryInterleaved:z,smoothSoftmax:B,localWindowSize:H})},1101625:(f,g,w,y)=>{t.bc("LayerNormalization",f,{axis:g,epsilon:w,simplified:!!y})},1101736:(f,g,w,y)=>{t.bc("LayerNormalization",f,{axis:g,epsilon:w,simplified:!!y})},1101847:(f,g,w,y,T,A)=>{t.bc("MatMulNBits",f,{k:g,n:w,accuracyLevel:y,bits:T,blockSize:A})},1101974:(f,g,w,y,T,A)=>{t.bc("MultiHeadAttention",f,{numHeads:g,isUnidirectional:w,maskFilterValue:y,scale:T,doRotary:A})},1102133:(f,g)=>{t.bc("QuickGelu",f,{alpha:g})},1102197:(f,g,w,y,T)=>{t.bc("RotaryEmbedding",f,{interleaved:!!g,numHeads:w,rotaryEmbeddingDim:y,scale:T})},1102336:(f,g,w)=>{t.bc("SkipLayerNormalization",f,{epsilon:g,simplified:!!w})},1102438:(f,g,w)=>{t.bc("SkipLayerNormalization",f,{epsilon:g,simplified:!!w})},1102540:(f,g,w,y)=>{t.bc("GatherBlockQuantized",f,{gatherAxis:g,quantizeAxis:w,blockSize:y})},1102661:f=>{t.Id(f)},1102695:(f,g)=>t.Kd(Number(f),Number(g),t.$c.Nd,t.$c.errors)};function XT(f,g,w){return Yd(async()=>{await t.Gd(Number(f),Number(g),Number(w))})}function ZT(){return typeof wasmOffsetConverter<"u"}function YT(f,g,w,y){var T=fe();try{return Nc(f,g,w,y)}catch(A){if(pe(T),A!==A+0)throw A;me(1,0)}}function JT(f,g,w){var y=fe();try{return Pc(f,g,w)}catch(T){if(pe(y),T!==T+0)throw T;me(1,0)}}function QT(f){var g=fe();try{Oc(f)}catch(w){if(pe(g),w!==w+0)throw w;me(1,0)}}function e3(f,g){var w=fe();try{return va(f,g)}catch(y){if(pe(w),y!==y+0)throw y;me(1,0)}}function t3(f,g,w){var y=fe();try{Sc(f,g,w)}catch(T){if(pe(y),T!==T+0)throw T;me(1,0)}}function r3(f,g){var w=fe();try{zc(f,g)}catch(y){if(pe(w),y!==y+0)throw y;me(1,0)}}function n3(f,g,w,y,T,A,z){var B=fe();try{return Dc(f,g,w,y,T,A,z)}catch(H){if(pe(B),H!==H+0)throw H;me(1,0)}}function i3(f,g,w,y,T,A){var z=fe();try{Ec(f,g,w,y,T,A)}catch(B){if(pe(z),B!==B+0)throw B;me(1,0)}}function o3(f,g,w,y){var T=fe();try{Cc(f,g,w,y)}catch(A){if(pe(T),A!==A+0)throw A;me(1,0)}}function a3(f,g,w,y,T){var A=fe();try{Ac(f,g,w,y,T)}catch(z){if(pe(A),z!==z+0)throw z;me(1,0)}}function s3(f,g,w,y,T,A,z){var B=fe();try{Mc(f,g,w,y,T,A,z)}catch(H){if(pe(B),H!==H+0)throw H;me(1,0)}}function u3(f,g,w,y,T,A,z){var B=fe();try{Bc(f,g,w,y,T,A,z)}catch(H){if(pe(B),H!==H+0)throw H;me(1,0)}}function l3(f,g,w,y,T,A,z,B){var H=fe();try{Uc(f,g,w,y,T,A,z,B)}catch(Z){if(pe(H),Z!==Z+0)throw Z;me(1,0)}}function d3(f,g,w,y,T){var A=fe();try{return Rc(f,g,w,y,T)}catch(z){if(pe(A),z!==z+0)throw z;me(1,0)}}function c3(f,g,w){var y=fe();try{return Vc(f,g,w)}catch(T){if(pe(y),T!==T+0)throw T;me(1,0)}}function p3(f,g,w,y,T,A,z,B){var H=fe();try{qc(f,g,w,y,T,A,z,B)}catch(Z){if(pe(H),Z!==Z+0)throw Z;me(1,0)}}function h3(f,g,w,y,T,A,z,B,H,Z,de,xe){var De=fe();try{Fc(f,g,w,y,T,A,z,B,H,Z,de,xe)}catch(Re){if(pe(De),Re!==Re+0)throw Re;me(1,0)}}function f3(f,g,w){var y=fe();try{return Gc(f,g,w)}catch(T){if(pe(y),T!==T+0)throw T;return me(1,0),0n}}function m3(f,g,w,y,T,A,z,B,H){var Z=fe();try{kc(f,g,w,y,T,A,z,B,H)}catch(de){if(pe(Z),de!==de+0)throw de;me(1,0)}}function g3(f){var g=fe();try{return Wc(f)}catch(w){if(pe(g),w!==w+0)throw w;me(1,0)}}function b3(f,g){var w=fe();try{return up(f,g)}catch(y){if(pe(w),y!==y+0)throw y;return me(1,0),0n}}function y3(f,g,w,y){var T=fe();try{return Hc(f,g,w,y)}catch(A){if(pe(T),A!==A+0)throw A;me(1,0)}}function _3(f){var g=fe();try{return Kc(f)}catch(w){if(pe(g),w!==w+0)throw w;return me(1,0),0n}}function w3(f,g,w,y){var T=fe();try{return ep(f,g,w,y)}catch(A){if(pe(T),A!==A+0)throw A;me(1,0)}}function v3(f,g,w,y,T){var A=fe();try{return tp(f,g,w,y,T)}catch(z){if(pe(A),z!==z+0)throw z;me(1,0)}}function x3(f,g,w,y,T,A){var z=fe();try{return rp(f,g,w,y,T,A)}catch(B){if(pe(z),B!==B+0)throw B;me(1,0)}}function $3(f,g,w,y,T,A){var z=fe();try{return Lc(f,g,w,y,T,A)}catch(B){if(pe(z),B!==B+0)throw B;me(1,0)}}function T3(f,g,w,y,T,A){var z=fe();try{return np(f,g,w,y,T,A)}catch(B){if(pe(z),B!==B+0)throw B;me(1,0)}}function I3(f,g,w,y,T,A,z,B){var H=fe();try{return jc(f,g,w,y,T,A,z,B)}catch(Z){if(pe(H),Z!==Z+0)throw Z;me(1,0)}}function S3(f,g,w,y,T){var A=fe();try{return ip(f,g,w,y,T)}catch(z){if(pe(A),z!==z+0)throw z;return me(1,0),0n}}function O3(f,g,w,y){var T=fe();try{return op(f,g,w,y)}catch(A){if(pe(T),A!==A+0)throw A;me(1,0)}}function E3(f,g,w,y){var T=fe();try{return ap(f,g,w,y)}catch(A){if(pe(T),A!==A+0)throw A;me(1,0)}}function A3(f,g,w,y,T,A,z,B,H,Z,de,xe){var De=fe();try{return sp(f,g,w,y,T,A,z,B,H,Z,de,xe)}catch(Re){if(pe(De),Re!==Re+0)throw Re;me(1,0)}}function P3(f,g,w,y,T,A,z,B,H,Z,de){var xe=fe();try{Jc(f,g,w,y,T,A,z,B,H,Z,de)}catch(De){if(pe(xe),De!==De+0)throw De;me(1,0)}}function k3(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re,rr,$a){var z3=fe();try{Qc(f,g,w,y,T,A,z,B,H,Z,de,xe,De,Re,rr,$a)}catch(Ta){if(pe(z3),Ta!==Ta+0)throw Ta;me(1,0)}}function D3(f,g,w){var y=fe();try{return Xc(f,g,w)}catch(T){if(pe(y),T!==T+0)throw T;me(1,0)}}function C3(f,g,w){var y=fe();try{return Zc(f,g,w)}catch(T){if(pe(y),T!==T+0)throw T;me(1,0)}}function N3(f,g,w,y){var T=fe();try{Yc(f,g,w,y)}catch(A){if(pe(T),A!==A+0)throw A;me(1,0)}}function Vi(){if(0<ot)xr=Vi;else if(u)b?.(t),q();else{for(var f=Le;0<f.length;)f.shift()(t);0<ot?xr=Vi:(t.calledRun=!0,P||(q(),b?.(t)))}}return u||(qt=await ye(),Vi()),t.PTR_SIZE=4,J?t:new Promise((f,g)=>{b=f,x=g})}var w1,Cf,hE=C(()=>{"use strict";w1=Df,Cf=globalThis.self?.name?.startsWith("em-pthread"),Cf&&Df()}),as,Hu,Nf,ut,v1,Xi,zf,Rf,ss,Mf,us,x1,ls,$1,wl=C(()=>{"use strict";_l(),as=typeof location>"u"?void 0:location.origin,Hu=import.meta.url>"file:"&&import.meta.url<"file;",Nf=()=>{if(Hu){let e=URL;return new URL(new e("ort.all.bundle.min.mjs",import.meta.url).href,as).href}return import.meta.url},ut=Nf(),v1=()=>{if(ut&&!ut.startsWith("blob:"))return ut.substring(0,ut.lastIndexOf("/")+1)},Xi=(e,t)=>{try{let n=t??ut;return(n?new URL(e,n):new URL(e)).origin===as}catch{return!1}},zf=(e,t)=>{let n=t??ut;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},Rf=(e,t)=>`${t??"./"}${e}`,ss=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Mf=async e=>(await import(e)).default,us=(pE(),vn(b1)).default,x1=async()=>{if(!ut)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Xi(ut))return[void 0,us()];let e=await ss(ut);return[e,us(e)]},ls=(hE(),vn(_1)).default,$1=async(e,t,n,a)=>{let u=ls&&!(e||t);if(u)if(ut)u=Xi(ut)||a&&!n;else if(a&&!n)u=!0;else throw new Error("cannot determine the script source URL.");if(u)return[void 0,ls];{let l="ort-wasm-simd-threaded.jsep.mjs",d=e??zf(l,t),c=n&&d&&!Xi(d,t),o=c?await ss(d):d??Rf(l,t);return[c?o:void 0,await Mf(o)]}}}),ds,Zi,Hn,cs,Bf,Ff,Lf,vl,ze,an=C(()=>{"use strict";wl(),Zi=!1,Hn=!1,cs=!1,Bf=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Ff=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Lf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},vl=async e=>{if(Zi)return Promise.resolve();if(Hn)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(cs)throw new Error("previous call to 'initializeWebAssembly()' failed.");Hn=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Lf())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Ff())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let a=Bf();n>1&&!a&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+n+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=n=1);let u=e.wasmPaths,l=typeof u=="string"?u:void 0,d=u?.mjs,c=d?.href??d,o=u?.wasm,r=o?.href??o,i=e.wasmBinary,[s,p]=await $1(c,l,n>1,!!i||!!r),h=!1,m=[];if(t>0&&m.push(new Promise(b=>{setTimeout(()=>{h=!0,b()},t)})),m.push(new Promise((b,x)=>{let $={numThreads:n};if(i)$.wasmBinary=i,$.locateFile=_=>_;else if(r||l)$.locateFile=_=>r??l+_;else if(c&&c.indexOf("blob:")!==0)$.locateFile=_=>new URL(_,c).href;else if(s){let _=v1();_&&($.locateFile=S=>_+S)}p($).then(_=>{Hn=!1,Zi=!0,ds=_,b(),s&&URL.revokeObjectURL(s)},_=>{Hn=!1,cs=!0,x(_)})})),await Promise.race(m),h)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ze=()=>{if(Zi&&ds)return ds;throw new Error("WebAssembly is not initialized yet.")}}),At,yo,Ee,xl=C(()=>{"use strict";an(),At=(e,t)=>{let n=ze(),a=n.lengthBytesUTF8(e)+1,u=n._malloc(a);return n.stringToUTF8(e,u,a),t.push(u),u},yo=(e,t,n,a)=>{if(typeof e=="object"&&e!==null){if(n.has(e))throw new Error("Circular reference in options");n.add(e)}Object.entries(e).forEach(([u,l])=>{let d=t?t+u:u;if(typeof l=="object")yo(l,d+".",n,a);else if(typeof l=="string"||typeof l=="number")a(d,l.toString());else if(typeof l=="boolean")a(d,l?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof l}`)})},Ee=e=>{let t=ze(),n=t.stackSave();try{let a=t.PTR_SIZE,u=t.stackAlloc(2*a);t._OrtGetLastError(u,u+a);let l=Number(t.getValue(u,a===4?"i32":"i64")),d=t.getValue(u+a,"*"),c=d?t.UTF8ToString(d):"";throw new Error(`${e} ERROR_CODE: ${l}, ERROR_MESSAGE: ${c}`)}finally{t.stackRestore(n)}}}),T1,fE=C(()=>{"use strict";an(),xl(),T1=e=>{let t=ze(),n=0,a=[],u=e||{};try{if(e?.logSeverityLevel===void 0)u.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)u.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(u.terminate=!1);let l=0;return e?.tag!==void 0&&(l=At(e.tag,a)),n=t._OrtCreateRunOptions(u.logSeverityLevel,u.logVerbosityLevel,!!u.terminate,l),n===0&&Ee("Can't create run options."),e?.extra!==void 0&&yo(e.extra,"",new WeakSet,(d,c)=>{let o=At(d,a),r=At(c,a);t._OrtAddRunConfigEntry(n,o,r)!==0&&Ee(`Can't set a run config entry: ${d} - ${c}.`)}),[n,a]}catch(l){throw n!==0&&t._OrtReleaseRunOptions(n),a.forEach(d=>t._free(d)),l}}}),jf,Uf,Vf,Ar,qf,I1,mE=C(()=>{"use strict";an(),xl(),jf=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Uf=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Vf=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(n=>(typeof n=="string"?n:n.name)==="webgpu")&&(e.enableMemPattern=!1)},Ar=(e,t,n,a)=>{let u=At(t,a),l=At(n,a);ze()._OrtAddSessionConfigEntry(e,u,l)!==0&&Ee(`Can't set a session config entry: ${t} - ${n}.`)},qf=async(e,t,n)=>{let a=t.executionProviders;for(let u of a){let l=typeof u=="string"?u:u.name,d=[];switch(l){case"webnn":if(l="WEBNN",Ar(e,"session.disable_quant_qdq","1",n),Ar(e,"session.disable_qdq_constant_folding","1",n),typeof u!="string"){let s=u?.deviceType;s&&Ar(e,"deviceType",s,n)}break;case"webgpu":if(l="JS",typeof u!="string"){let s=u;if(s?.preferredLayout){if(s.preferredLayout!=="NCHW"&&s.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${s.preferredLayout}`);Ar(e,"preferredLayout",s.preferredLayout,n)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${l}`)}let c=At(l,n),o=d.length,r=0,i=0;if(o>0){r=ze()._malloc(o*ze().PTR_SIZE),n.push(r),i=ze()._malloc(o*ze().PTR_SIZE),n.push(i);for(let s=0;s<o;s++)ze().setValue(r+s*ze().PTR_SIZE,d[s][0],"*"),ze().setValue(i+s*ze().PTR_SIZE,d[s][1],"*")}await ze()._OrtAppendExecutionProvider(e,c,r,i,o)!==0&&Ee(`Can't append execution provider: ${l}.`)}},I1=async e=>{let t=ze(),n=0,a=[],u=e||{};Vf(u);try{let l=jf(u.graphOptimizationLevel??"all"),d=Uf(u.executionMode??"sequential"),c=typeof u.logId=="string"?At(u.logId,a):0,o=u.logSeverityLevel??2;if(!Number.isInteger(o)||o<0||o>4)throw new Error(`log severity level is not valid: ${o}`);let r=u.logVerbosityLevel??0;if(!Number.isInteger(r)||r<0||r>4)throw new Error(`log verbosity level is not valid: ${r}`);let i=typeof u.optimizedModelFilePath=="string"?At(u.optimizedModelFilePath,a):0;if(n=t._OrtCreateSessionOptions(l,!!u.enableCpuMemArena,!!u.enableMemPattern,d,!!u.enableProfiling,0,c,o,r,i),n===0&&Ee("Can't create session options."),u.executionProviders&&await qf(n,u,a),u.enableGraphCapture!==void 0){if(typeof u.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${u.enableGraphCapture}`);Ar(n,"enableGraphCapture",u.enableGraphCapture.toString(),a)}if(u.freeDimensionOverrides)for(let[s,p]of Object.entries(u.freeDimensionOverrides)){if(typeof s!="string")throw new Error(`free dimension override name must be a string: ${s}`);if(typeof p!="number"||!Number.isInteger(p)||p<0)throw new Error(`free dimension override value must be a non-negative integer: ${p}`);let h=At(s,a);t._OrtAddFreeDimensionOverride(n,h,p)!==0&&Ee(`Can't set a free dimension override: ${s} - ${p}.`)}return u.extra!==void 0&&yo(u.extra,"",new WeakSet,(s,p)=>{Ar(n,s,p,a)}),[n,a]}catch(l){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&Ee("Can't release session options."),a.forEach(d=>t._free(d)),l}}}),Kr,Kt,Xr,Do,_o,$l,Tl,Ku,oe=C(()=>{"use strict";Kr=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Kt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Xr=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],a=typeof t=="number"?t:t.reduce((u,l)=>u*l,1);return n>0?Math.ceil(a*n):void 0},Do=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},_o=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},$l=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Tl=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Ku=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Il,S1=C(()=>{"use strict";_l(),Il=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let n=t.headers.get("Content-Length"),a=n?parseInt(n,10):0;if(a<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let u=t.body.getReader(),l;try{l=new ArrayBuffer(a)}catch(c){if(c instanceof RangeError){let o=Math.ceil(a/65536);l=new WebAssembly.Memory({initial:o,maximum:o}).buffer}else throw c}let d=0;for(;;){let{done:c,value:o}=await u.read();if(c)break;let r=o.byteLength;new Uint8Array(l,d,r).set(o),d+=r}return new Uint8Array(l,0,a)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Gf,Wf,Hf,Kf,Sl,Xf,ve,Zt=C(()=>{"use strict";oe(),Gf=["V","I","W","E","F"],Wf=(e,t)=>{console.log(`[${Gf[e]},${new Date().toISOString()}]${t}`)},Sl=(e,t)=>{Hf=e,Kf=t},Xf=(e,t)=>{let n=_o(e),a=_o(Hf);n>=a&&Wf(n,typeof t=="function"?t():t)},ve=(...e)=>{Kf&&Xf(...e)}}),Zf,$n,R,wo,O1,E1,A1,ae=C(()=>{"use strict";Zf=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},$n=class{static calcShape(e,t,n=!1){let a=e.length,u=t.length;if(a===0)return t;if(u===0)return e;let l=Math.max(e.length,t.length),d=new Array(l);if(n){if(a<2||u<2)return;let c=Zf.calcMatMulShape([e[a-2],e[a-1]],[t[u-2],t[u-1]]);if(c===void 0)return;[d[l-2],d[l-1]]=c}for(let c=n?3:1;c<=l;c++){let o=a-c<0?1:e[a-c],r=u-c<0?1:t[u-c];if(o!==r&&o>1&&r>1)return;let i=Math.max(o,r);if(o&&r)d[l-c]=Math.max(o,r);else{if(i>1)return;d[l-c]=0}}return d}static isValidBroadcast(e,t){let n=e.length,a=t.length;if(n>a)return!1;for(let u=1;u<=n;u++)if(e[n-u]!==1&&e[n-u]!==t[a-u])return!1;return!0}},R=class co{static size(t){return co.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,n=4){let a=t.length;if(a===0)return[];let u=new Array(a),l=a-1;for(;l>=0;){if(t[l]%n===0){u[l]=t[l]/n;break}if(n%t[l]!==0)throw new Error("cannot convert shape");u[l]=1,n/=t[l],l--}for(l--;l>=0;l--)u[l]=t[l];return u}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return co.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return co.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,a){let u=1;for(let l=n;l<a;l++){if(t[l]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");u*=Number(t[l])}return u}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let a=new Array(n);a[n-1]=1,a[n-2]=t[n-1];for(let u=n-3;u>=0;--u)a[u]=a[u+1]*t[u+1];return a}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(a=>this.normalizeAxis(a,n??t.length))}static sortBasedOnPerm(t,n){return n?n.map(a=>t[a]):t.slice().reverse()}static padShape(t,n){let a=t.length;return t.map((u,l)=>u+n[l]+n[l+a])}static areEqual(t,n){return t.length!==n.length?!1:t.every((a,u)=>a===n[u])}},wo=class fr{static adjustPoolAttributes(t,n,a,u,l,d){if(!t&&a.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let c=0;c<n.length-2;c++)c>=a.length?a.push(n[c+2]):a[c]=n[c+2];for(let c=0;c<a.length;c++)if(c<u.length){if(u[c]<0)throw new Error("strides should be greater than or equal to 1")}else u.push(1);for(let c=0;c<a.length;c++)if(c<l.length){if(l[c]<0)throw new Error("dilations should be greater than or equal to 1")}else l.push(1);for(let c=0;c<a.length*2;c++)if(c<d.length){if(d[c]<0)throw new Error("pad should be greater than or equal to 1")}else d.push(0);for(let c=0;c<a.length;c++){if(a[c]<=0)throw new Error("kernel shapes need to be greater than 0");if(d[c]>=a[c]||d[c+a.length]>=a[c])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,a,u,l,d,c){if(c){if(l.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(u.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let o=0;o<t.length-2;o++)fr.adjustPadAndReturnShape(t[o+(d?1:2)],n[o],a[o],u[o],l,o,o+t.length-2,c)}}static computePoolOutputShape(t,n,a,u,l,d,c,o=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let r=[n[0],n[1]];return fr.computeShapeHelper(t,n,r,a,u,l,d,c,o),r}static computeConvOutputShape(t,n,a,u,l,d,c){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let o=[t[0],n[0]];return fr.computeShapeHelper(!1,t,o,a,u,l,d,c),o}static computeShapeHelper(t,n,a,u,l,d,c,o,r=0){if(t)for(let i=0;i<n.length-2;i++)a.push(1);else for(let i=0;i<n.length-2;i++)a.push(fr.adjustPadAndReturnShape(n[i+2],u[i],l[i],d[i],c,i,i+n.length-2,o,r))}static computeOutputSize(t,n,a,u,l){let d=Math.floor(t/n)+1;return l===1&&(d=Math.ceil(t/n)+1,(d-1)*n>=a+u&&(d-=1)),d}static adjustPadAndReturnShape(t,n,a,u,l,d,c,o,r=0){let i=a*(u-1)+1;if(o&&o!=="NOTSET")switch(o){case"VALID":return l[d]=0,l[c]=0,fr.computeOutputSize(t-i,n,t,0,r);case"SAME_LOWER":case"SAME_UPPER":if(a!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let s=(Math.floor((t+n-1)/n)-1)*n+u-t;return l[d]=Math.floor(o==="SAME_LOWER"?(s+1)/2:s/2),l[c]=s-l[d],fr.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}default:throw new Error("Unsupported AutoPad type")}else return fr.computeOutputSize(t+l[d]+l[c]-i,n,t,l[d],r)}},O1=class{static getShapeOfGemmResult(e,t,n,a,u){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let l,d,c;t?(l=e[1],d=e[0]):(l=e[0],d=e[1]);let o=-1;if(a?(c=n[0],o=1):(c=n[1],o=0),n[o]!==d)throw new Error("dimension mismatch");if(l<=0||c<=0||d<=0)throw new Error("invalid shape specified");if(u&&!$n.isValidBroadcast(u,[l,c]))throw new Error("gemm: invalid bias shape for broadcast");return[l,c,d]}},E1=-34028234663852886e22,A1=34028234663852886e22}),Ol,P1=C(()=>{"use strict";oe(),Ol=(e,t)=>new(Do(t))(e)}),ps,Yf,hs,Jf,fs,Qf,ms,gs,bs,em,k1,gE=C(()=>{"use strict";oe(),Zt(),ps=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Yf=(e,t)=>{if(t==="int32")return e;let n=ps.get(t);if(!n)throw new Error(`WebNN backend does not support data type: ${t}`);let a=n/8;if(e.byteLength%a!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${a}.`);let u=e.byteLength/a,l=new(Do(t))(e.buffer,e.byteOffset,u);switch(t){case"int64":case"uint64":{let d=new Int32Array(u);for(let c=0;c<u;c++){let o=l[c];if(o>2147483647n||o<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");d[c]=Number(o)}return new Uint8Array(d.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&l.some(c=>c>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let d=Int32Array.from(l,Number);return new Uint8Array(d.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},hs=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let n=e.byteLength/4,a=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case"int64":{let u=BigInt64Array.from(a,BigInt);return new Uint8Array(u.buffer)}case"uint64":{if(a.some(l=>l<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let u=BigUint64Array.from(a,BigInt);return new Uint8Array(u.buffer)}case"int8":{if(a.some(l=>l<-128||l>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let u=Int8Array.from(a,Number);return new Uint8Array(u.buffer)}case"uint8":{if(a.some(u=>u<0||u>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(a,Number)}case"uint32":{if(a.some(l=>l<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let u=Uint32Array.from(a,Number);return new Uint8Array(u.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Jf=1,fs=()=>Jf++,Qf=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),ms=(e,t)=>{let n=ps.get(e);if(!n)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((a,u)=>a*u)*n/8):0},gs=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:a,dataType:u,shape:l,fallbackDataType:d}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=a,this.dataType=u,this.tensorShape=l,this.fallbackDataType=d}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return ms(this.dataType,this.tensorShape)}destroy(){ve("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=hs(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}else return new Uint8Array(n).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((a,u)=>a===n[u])}setIsDataConverted(e){this.isDataConverted=e}},bs=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,a){let u=this.tensorManager.getMLContext(e),l=this.tensorManager.getMLOpSupportLimits(e),d;if(!l?.input.dataTypes.includes(t)){if(d=Qf.get(t),!d||!l?.input.dataTypes.includes(d))throw new Error(`WebNN backend does not support data type: ${t}`);ve("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${d}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(u,t,n))return this.wrapper.tensor;if(a){if(this.wrapper.byteLength!==ms(t,n))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let c=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,c,!0,!0,d),a&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Yf(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ve("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?hs(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},em=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=fs();return this.tensorTrackersById.set(e,new bs(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,a,u){ve("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${a}, copyOld: ${u}}`);let l=this.tensorTrackersById.get(t);if(!l)throw new Error("Tensor not found.");return l.ensureTensor(e,n,a,u)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");n.upload(t)}async download(e,t){ve("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,a){let u=this.getMLContext(e),l=fs(),d=new gs({sessionId:e,context:u,tensor:t,dataType:n,shape:a});return this.tensorTrackersById.set(l,new bs(this,d)),this.externalTensors.add(d),l}async getCachedTensor(e,t,n,a,u,l,d){let c=this.getMLContext(e);for(let[r,i]of this.freeTensors.entries())if(i.canReuseTensor(c,t,n)){ve("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${d?`fallbackDataType: ${d},`:""} shape: ${n}`);let s=this.freeTensors.splice(r,1)[0];return s.sessionId=e,s}ve("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${d?`fallbackDataType: ${d},`:""} shape: ${n}}`);let o=await c.createTensor({dataType:d??t,shape:n,dimensions:n,usage:a,writable:u,readable:l});return new gs({sessionId:e,context:c,tensor:o,dataType:t,shape:n,fallbackDataType:d})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},k1=(...e)=>new em(...e)}),Kn,tm,D1,bE=C(()=>{"use strict";oe(),an(),P1(),gE(),Zt(),Kn=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),tm=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),a=Object.keys(t).sort();return n.length===a.length&&n.every((u,l)=>u===a[l]&&e[u]===t[u])},D1=class{constructor(e){this.tensorManager=k1(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Sl(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ve("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ve("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let n of t)ve("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${n}}`),this.tensorManager.releaseTensorId(n);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let n=this.mlContextCache.findIndex(a=>a.gpuDevice===e);if(n!==-1)return this.mlContextCache[n].mlContext;{let a=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:a}),a}}else if(e===void 0){let n=this.mlContextCache.findIndex(a=>a.options===void 0&&a.gpuDevice===void 0);if(n!==-1)return this.mlContextCache[n].mlContext;{let a=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:a}),a}}let t=this.mlContextCache.findIndex(n=>tm(n.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:n}),n}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let a=this.mlContextCache.findIndex(u=>u.mlContext===t);a!==-1&&this.mlContextCache.splice(a,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ve("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,a,u){let l=Kn.get(n);if(!l)throw new Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,l,a,u)}async createTemporaryTensor(e,t,n){ve("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let a=Kn.get(t);if(!a)throw new Error(`Unsupported ONNX data type: ${t}`);let u=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,u,a,n,!1);let l=this.temporarySessionTensorIds.get(e);return l?l.push(u):this.temporarySessionTensorIds.set(e,[u]),u}uploadTensor(e,t){if(!ze().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ve("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return Ol(n,t)}}registerMLTensor(e,t,n,a){let u=Kn.get(n);if(!u)throw new Error(`Unsupported ONNX data type: ${n}`);let l=this.tensorManager.registerTensor(e,t,u,a);return ve("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${u}, dimensions: ${a}} -> {tensorId: ${l}}`),l}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let a=Kn.get(Kr(t)),u=this.mlOpSupportLimitsBySessionId.get(e);return typeof a>"u"?!1:n?!!u?.input.dataTypes.includes(a):!!u?.output.dataTypes.includes(a)}flush(){}}}),El=C(()=>{"use strict"}),ys,Yi,Ji,rm,nm,_s,Xu,im,C1,yE=C(()=>{"use strict";Zt(),El(),ys=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Yi=[],Ji=e=>Math.ceil(Number(e)/16)*16,rm=e=>{for(let t=0;t<Yi.length;t++){let n=Yi[t];if(e<=n)return n}return Math.ceil(e/16)*16},nm=1,_s=()=>nm++,Xu=async(e,t,n,a)=>{let u=Ji(n),l=e.device.createBuffer({size:u,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let d=e.getCommandEncoder();e.endComputePass(),d.copyBufferToBuffer(t,0,l,0,u),e.flush(),await l.mapAsync(GPUMapMode.READ);let c=l.getMappedRange();if(a){let o=a();return o.set(new Uint8Array(c,0,n)),o}else return new Uint8Array(c.slice(0,n))}finally{l.destroy()}},im=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of ys)Yi.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let n=t.buffer,a=t.byteOffset,u=t.byteLength,l=Ji(u),d=this.storageCache.get(e);if(!d)throw new Error("gpu data for uploading does not exist");if(Number(d.originalSize)!==u)throw new Error(`inconsistent data size. gpu data size=${d.originalSize}, data size=${u}`);if(l===u&&a%4===0)this.backend.device.queue.writeBuffer(d.gpuData.buffer,0,n,a,u);else{let c=new Uint8Array(l);c.set(t),this.backend.device.queue.writeBuffer(d.gpuData.buffer,0,c,0,l)}ve("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let n=this.storageCache.get(e);if(!n)throw new Error("source gpu data for memcpy does not exist");let a=this.storageCache.get(t);if(!a)throw new Error("destination gpu data for memcpy does not exist");if(n.originalSize!==a.originalSize)throw new Error("inconsistent source and destination gpu data size");let u=Ji(n.originalSize),l=this.backend.getCommandEncoder();this.backend.endComputePass(),l.copyBufferToBuffer(n.gpuData.buffer,0,a.gpuData.buffer,0,u)}registerExternalBuffer(e,t,n){let a;if(n){if(a=n[0],e===n[1])return ve("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, buffer is the same, skip.`),a;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else a=_s();return this.storageCache.set(a,{gpuData:{id:a,type:0,buffer:e},originalSize:t}),ve("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, registered.`),a}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ve("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=rm(e),a,u=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,l=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(u||l){let c=(u?this.freeBuffers:this.freeUniformBuffers).get(n);c?c.length>0?a=c.pop():a=this.backend.device.createBuffer({size:n,usage:t}):a=this.backend.device.createBuffer({size:n,usage:t})}else a=this.backend.device.createBuffer({size:n,usage:t});let d={id:_s(),type:0,buffer:a};return this.storageCache.set(d.id,{gpuData:d,originalSize:Number(e)}),ve("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${d.id}`),d}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,n=this.storageCache.get(t);if(!n){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ve("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${n.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(n.gpuData.buffer),n.originalSize}async download(e,t){let n=this.storageCache.get(Number(e));if(!n)throw new Error("data does not exist");await Xu(this.backend,n.gpuData.buffer,n.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=ys.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let n=this.freeBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let n=this.freeUniformBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(n=>{n.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ve("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(n=>{n.gpuData.buffer.destroy()}),this.storageCache=new Map)}},C1=(...e)=>new im(...e)}),om,Ie,Ue=C(()=>{"use strict";om=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Ie=e=>new om(e)}),Tn,Qi,Xe,Ke,ie,je,Zu,wn,gr,re,Xn,M,Q,N1,Al,am,z1,ue=C(()=>{"use strict";oe(),ae(),Tn=64,Qi=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Xe=(e,t=1)=>{let n=Qi(e,t);return typeof n=="string"?n:n[0]},Ke=(e,t=1)=>{let n=Qi(e,t);return typeof n=="string"?n:n[1]},ie=(...e)=>{let t=[];return e.forEach(n=>{n.length!==0&&t.push({type:12,data:n},{type:12,data:R.computeStrides(n)})}),t},je=e=>e%4===0?4:e%2===0?2:1,Zu=(e="f32",t,n="0")=>!t||t===1?`${e}(${n})`:`vec${t}<${e}>(${n})`,wn=(e,t,n)=>e==="f32"?n:t===1?`f32(${n})`:`vec${t}<f32>(${n})`,gr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,re=(e,t,n,a)=>e.startsWith("uniforms.")&&n>4?typeof t=="string"?a==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:a==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:n>1?`${e}[${t}]`:e,Xn=(e,t,n,a,u)=>{let l=typeof n=="number",d=l?n:n.length,c=[...new Array(d).keys()],o=d<2?"u32":d<=4?`vec${d}<u32>`:`array<u32, ${d}>`,r=Qi(t,u),i=typeof r=="string"?r:r[1],s=typeof r=="string"?r:r[0],p={indices:o,value:i,storage:s,tensor:t},h=F=>typeof F=="string"?F:`${F}u`,m={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=l?"uniforms.":"",x=`${b}${e}_shape`,$=`${b}${e}_strides`,_="";for(let F=0;F<d-1;F++)_+=`
    let dim${F} = current / ${re($,F,d)};
    let rest${F} = current % ${re($,F,d)};
    indices[${F}] = dim${F};
    current = rest${F};
    `;_+=`indices[${d-1}] = current;`;let S=d<2?"":`
  fn o2i_${e}(offset: u32) -> ${p.indices} {
    var indices: ${p.indices};
    var current = offset;
    ${_}
    return indices;
  }`,O=F=>(m.offsetToIndices=!0,d<2?F:`o2i_${e}(${F})`),E=[];if(d>=2)for(let F=d-1;F>=0;F--)E.push(`${re($,F,d)} * (indices[${F}])`);let P=d<2?"":`
  fn i2o_${e}(indices: ${p.indices}) -> u32 {
    return ${E.join("+")};
  }`,k=F=>(m.indicesToOffset=!0,d<2?F:`i2o_${e}(${F})`),I=(...F)=>d===0?"0u":`${p.indices}(${F.map(h).join(",")})`,L=(F,J)=>d<2?`${F}`:`${re(F,J,d)}`,G=(F,J,K)=>d<2?`${F}=${K};`:`${re(F,J,d)}=${K};`,ee={},V=(F,J)=>{m.broadcastedIndicesToOffset=!0;let K=`${J.name}broadcastedIndicesTo${e}Offset`;if(K in ee)return`${K}(${F})`;let q=[];for(let be=d-1;be>=0;be--){let we=J.indicesGet("outputIndices",be+J.rank-d);q.push(`${L($,be)} * (${we} % ${L(x,be)})`)}return ee[K]=`fn ${K}(outputIndices: ${J.type.indices}) -> u32 {
             return ${q.length>0?q.join("+"):"0u"};
           }`,`${K}(${F})`},D=(F,J)=>(()=>{if(p.storage===p.value)return`${e}[${F}]=${J};`;if(p.storage==="vec2<u32>"&&p.value==="i32")return`${e}[${F}]=vec2<u32>(u32(${J}), select(0u, 0xFFFFFFFFu, ${J} < 0));`;if(p.storage==="vec2<u32>"&&p.value==="u32")return`${e}[${F}]=vec2<u32>(u32(${J}), 0u);`;if(p.storage==="u32"&&p.value==="vec4<bool>")return`${e}[${F}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${J}));`;throw new Error(`not supported combination of storage type ${p.storage} and value type ${p.value} yet`)})(),se=F=>(()=>{if(p.storage===p.value)return`${e}[${F}]`;if(p.storage==="vec2<u32>"&&p.value==="i32")return`i32(${e}[${F}].x)`;if(p.storage==="vec2<u32>"&&p.value==="u32")return`u32(${e}[${F}].x)`;if(p.storage==="u32"&&p.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${F}] & 0xFFu), bool(${e}[${F}] & 0xFF00u), bool(${e}[${F}] & 0xFF0000u), bool(${e}[${F}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${p.storage} and value type ${p.value} yet`)})(),v=d<2?"":`
  fn get_${e}ByIndices(indices: ${p.indices}) -> ${i} {
    return ${se(`i2o_${e}(indices)`)};
  }`,N=d<2?"":(()=>{let F=c.map(K=>`d${K}: u32`).join(", "),J=c.map(K=>`d${K}`).join(", ");return`
  fn get_${e}(${F}) -> ${i} {
    return get_${e}ByIndices(${I(J)});
  }`})(),j=(...F)=>{if(F.length!==d)throw new Error(`indices length must be ${d}`);let J=F.map(h).join(",");return d===0?se("0u"):d===1?se(J[0]):(m.get=!0,m.getByIndices=!0,m.indicesToOffset=!0,`get_${e}(${J})`)},X=F=>d<2?se(F):(m.getByIndices=!0,m.indicesToOffset=!0,`get_${e}ByIndices(${F})`),W=d<2?"":`
  fn set_${e}ByIndices(indices: ${p.indices}, value: ${i}) {
    ${D(`i2o_${e}(indices)`,"value")}
  }`,te=d<2?"":(()=>{let F=c.map(K=>`d${K}: u32`).join(", "),J=c.map(K=>`d${K}`).join(", ");return`
  fn set_${e}(${F}, value: ${i}) {
    set_${e}ByIndices(${I(J)}, value);
  }`})();return{impl:()=>{let F=[],J=!1;return m.offsetToIndices&&(F.push(S),J=!0),m.indicesToOffset&&(F.push(P),J=!0),m.broadcastedIndicesToOffset&&(Object.values(ee).forEach(K=>F.push(K)),J=!0),m.set&&(F.push(te),J=!0),m.setByIndices&&(F.push(W),J=!0),m.get&&(F.push(N),J=!0),m.getByIndices&&(F.push(v),J=!0),!l&&J&&F.unshift(`const ${x} = ${p.indices}(${n.join(",")});`,`const ${$} = ${p.indices}(${R.computeStrides(n).join(",")});`),F.join(`
`)},type:p,offsetToIndices:O,indicesToOffset:k,broadcastedIndicesToOffset:V,indices:I,indicesGet:L,indicesSet:G,set:(...F)=>{if(F.length!==d+1)throw new Error(`indices length must be ${d}`);let J=F[d];if(typeof J!="string")throw new Error("value must be string");let K=F.slice(0,d).map(h).join(",");return d===0?D("0u",J):d===1?D(K[0],J):(m.set=!0,m.setByIndices=!0,m.indicesToOffset=!0,`set_${e}(${K}, ${J})`)},setByOffset:D,setByIndices:(F,J)=>d<2?D(F,J):(m.setByIndices=!0,m.indicesToOffset=!0,`set_${e}ByIndices(${F}, ${J});`),get:j,getByOffset:se,getByIndices:X,usage:a,name:e,strides:$,shape:x,rank:d}},M=(e,t,n,a=1)=>Xn(e,t,n,"input",a),Q=(e,t,n,a=1)=>Xn(e,t,n,"output",a),N1=(e,t,n)=>Xn(e,t,n,"atomicOutput",1),Al=(e,t,n,a=1)=>Xn(e,t,n,"internal",a),am=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Tn){let t=typeof e=="number"?e:e[0],n=typeof e=="number"?1:e[1],a=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||n>this.limits.maxComputeWorkgroupSizeY||a>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${n}, ${a}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*n*a>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${n}, ${a}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let u=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,l=u?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,d=u?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*n*a}u + local_idx;`;return`@compute @workgroup_size(${t}, ${n}, ${a})
  fn main(${l}) {
    ${d}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let n=e.usage==="input"?"read":"read_write",a=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${n}> ${e.name}: array<${a}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,n=1){return this.uniforms.push({name:e,type:t,length:n}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:n,length:a}of this.uniforms)if(a&&a>4)n==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${n}>, ${Math.ceil(a/8)}>`):e.push(`${t}:array<vec4<${n}>, ${Math.ceil(a/4)}>`);else{let u=a==null||a===1?n:`vec${a}<${n}>`;e.push(`${t}:${u}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},z1=(e,t)=>new am(e,t)}),sm,ws,um,lm,dm,cm,pt,R1,M1,yr=C(()=>{"use strict";oe(),ae(),Ue(),ue(),sm=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},ws=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),um=(e,t)=>R.sortBasedOnPerm(e,ws(e.length,t)),lm=(e,t,n,a)=>{let u=`fn perm(i: ${a.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`;for(let l=0;l<t;++l)u+=`a[${e[l]}]=i[${l}];`;return u+="return a;}"},dm=(e,t)=>{let n=[],a=[];for(let u=0;u<e.length;++u)e[u]!==1&&n.push(e[u]),e[t[u]]!==1&&a.push(t[u]);return{newShape:n,newPerm:a}},cm=(e,t)=>{let n=0;for(let a=0;a<e.length;++a)if(t[e[a]]!==1){if(e[a]<n)return!1;n=e[a]}return!0},pt=(e,t)=>{let n=e.dataType,a=e.dims.length,u=ws(a,t),l=um(e.dims,u),d=e.dims,c=l,o=a<2||cm(u,e.dims),r;if(o)return r=m=>{let b=M("input",n,d,4),x=Q("output",n,c,4);return`
  ${m.registerUniform("output_size","u32").declareVariables(b,x)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let m=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(m/4)}]}},getShaderSource:r};let{newShape:i,newPerm:s}=dm(e.dims,u),p=R.areEqual(s,[2,3,1]),h=R.areEqual(s,[3,1,2]);if(i.length===2||p||h){d=p?[i[0],i[1]*i[2]]:h?[i[0]*i[1],i[2]]:i,c=[d[1],d[0]];let m=16;return r=b=>{let x=M("a",n,d.length),$=Q("output",n,c.length);return`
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
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(c[1]/m),y:Math.ceil(c[0]/m)},programUniforms:[{type:12,data:b},...ie(d,c)]}},getShaderSource:r}}return r=m=>{let b=M("a",n,d.length),x=Q("output",n,c.length);return`
  ${m.registerUniform("output_size","u32").declareVariables(b,x)}

  ${lm(u,a,b,x)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let m=R.size(l);return{outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...ie(d,c)]}},getShaderSource:r}},R1=(e,t)=>{sm(e.inputs,t.perm),e.compute(pt(e.inputs[0],t.perm))},M1=e=>Ie({perm:e.perm})}),pm,hm,fm,mm,gm,bm,ym,_m,wm,vm,$t,B1,F1,L1,j1,U1,V1,q1,G1,W1,H1,_E=C(()=>{"use strict";oe(),ae(),ue(),Pl(),yr(),pm={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},hm={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},fm={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},mm={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},gm=(e,t)=>{let n=[];for(let a=t-e;a<t;++a)n.push(a);return n},bm=(e,t)=>{let n=[],a=e.length;for(let l=0;l<a;l++)t.indexOf(l)===-1&&n.push(e[l]);let u=t.map(l=>e[l]);return[n,u]},ym=(e,t)=>{let n=e.length+t.length,a=[],u=0;for(let l=0;l<n;l++)t.indexOf(l)===-1?a.push(e[u++]):a.push(1);return a},_m=(e,t)=>{for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0},wm=(e,t)=>{let n=[];if(!_m(e,t)){for(let a=0;a<t;++a)e.indexOf(a)===-1&&n.push(a);e.forEach(a=>n.push(a))}return n},vm=(e,t,n,a,u,l,d)=>{let c=n[0].dims,o=R.size(l),r=R.size(d),i=M("_A",n[0].dataType,c),s=Q("output",u,l),p=64;o===1&&(p=256);let h=`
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

          var bestValue = f32(${fm[a]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${p}) {
           let candidate = f32(${i.getByOffset("offset + k")});
           bestValue = ${pm[a]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${p}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${hm[a]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${s.setByOffset("outputIndex",`${a==="mean"?`${s.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${s.type.storage}(${mm[a]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${p}`,inputDependencies:["type"]},getShaderSource:m,getRunData:()=>({outputs:[{dims:l,dataType:u}],dispatchGroup:{x:o},programUniforms:[{type:12,data:r}]})}},$t=(e,t,n,a)=>{let u=e.inputs.length===1?n:Yu(e.inputs,n),l=u.axes;l.length===0&&!u.noopWithEmptyAxes&&(l=e.inputs[0].dims.map((h,m)=>m));let d=R.normalizeAxes(l,e.inputs[0].dims.length),c=d,o=e.inputs[0],r=wm(c,e.inputs[0].dims.length);r.length>0&&(o=e.compute(pt(e.inputs[0],r),{inputs:[0],outputs:[-1]})[0],c=gm(c.length,o.dims.length));let[i,s]=bm(o.dims,c),p=i;u.keepDims&&(p=ym(i,d)),e.compute(vm(t,u.cacheKey,[o],a,e.inputs[0].dataType,p,s),{inputs:[o]})},B1=(e,t)=>{$t(e,"ReduceMeanShared",t,"mean")},F1=(e,t)=>{$t(e,"ReduceL1Shared",t,"l1")},L1=(e,t)=>{$t(e,"ReduceL2Shared",t,"l2")},j1=(e,t)=>{$t(e,"ReduceLogSumExpShared",t,"logSumExp")},U1=(e,t)=>{$t(e,"ReduceMaxShared",t,"max")},V1=(e,t)=>{$t(e,"ReduceMinShared",t,"min")},q1=(e,t)=>{$t(e,"ReduceProdShared",t,"prod")},G1=(e,t)=>{$t(e,"ReduceSumShared",t,"sum")},W1=(e,t)=>{$t(e,"ReduceSumSquareShared",t,"sumSquare")},H1=(e,t)=>{$t(e,"ReduceLogSumShared",t,"logSum")}}),Tt,xm,vo,Yu,It,$m,Tm,Im,Sm,Om,Em,Am,Pm,km,Dm,St,K1,X1,Z1,Y1,J1,Q1,ev,tv,rv,nv,Pl=C(()=>{"use strict";oe(),ae(),Ue(),ue(),_E(),Tt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},xm=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],vo=(e,t,n,a,u,l,d=!1,c=!1)=>{let o=[],r=n[0].dims,i=r.length,s=R.normalizeAxes(u,i),p=!c&&s.length===0;r.forEach((b,x)=>{p||s.indexOf(x)>=0?d&&o.push(1):o.push(b)});let h=o.length,m=R.size(o);return{name:e,shaderCache:t,getShaderSource:b=>{let x=[],$=M("_A",n[0].dataType,i),_=Q("output",l,h),S=a($,_,s),O=S[2];for(let E=0,P=0;E<i;E++)p||s.indexOf(E)>=0?(d&&P++,O=`for(var j${E}: u32 = 0; j${E} < ${r[E]}; j${E}++) {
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
        }`},getRunData:()=>({outputs:[{dims:o,dataType:l}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...ie(r,o)]})}},Yu=(e,t)=>{let n=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(a=>n.push(Number(a))),Ie({axes:n,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},It=(e,t,n,a)=>{let u=e.inputs,l=u.length===1?n:Yu(u,n);e.compute(vo(t,{hint:l.cacheKey,inputDependencies:["rank"]},[u[0]],l.noopWithEmptyAxes&&l.axes.length===0?xm:a,l.axes,u[0].dataType,l.keepDims,l.noopWithEmptyAxes),{inputs:[0]})},$m=(e,t)=>{Tt(e.inputs),It(e,"ReduceLogSum",t,(n,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,"value = log(value);"])},Tm=(e,t)=>{Tt(e.inputs),It(e,"ReduceL1",t,(n,a)=>[`var value = ${a.type.storage}(0);`,"",`value += abs(${n.getByIndices("input_indices")});`,""])},Im=(e,t)=>{Tt(e.inputs),It(e,"ReduceL2",t,(n,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Sm=(e,t)=>{Tt(e.inputs),It(e,"ReduceLogSumExp",t,(n,a)=>[`var value = ${a.type.storage}(0);`,"",`value += exp(${n.getByIndices("input_indices")});`,"value = log(value);"])},Om=(e,t)=>{Tt(e.inputs),It(e,"ReduceMax",t,(n,a,u)=>{let l=[];for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(n.indicesSet("input_indices",d,0));return[`${l.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = max(value, ${n.getByIndices("input_indices")});`,""]})},Em=(e,t)=>{Tt(e.inputs),It(e,"ReduceMean",t,(n,a,u)=>{let l=1;for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&(l*=e.inputs[0].dims[d]);return["var sum = f32(0);","",`sum += f32(${n.getByIndices("input_indices")});`,`let value = ${a.type.value}(sum / ${l});`]})},Am=(e,t)=>{Tt(e.inputs),It(e,"ReduceMin",t,(n,a,u)=>{let l=[];for(let d=0;d<n.rank;d++)(u.indexOf(d)>=0||u.length===0)&&l.push(`input_indices[${d}] = 0;`);return[`${l.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = min(value, ${n.getByIndices("input_indices")});`,""]})},Pm=(e,t)=>{Tt(e.inputs),It(e,"ReduceProd",t,(n,a)=>[`var value = ${a.type.storage}(1);`,"",`value *= ${n.getByIndices("input_indices")};`,""])},km=(e,t)=>{Tt(e.inputs),It(e,"ReduceSum",t,(n,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,""])},Dm=(e,t)=>{Tt(e.inputs),It(e,"ReduceSumSquare",t,(n,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += t * t;`,""])},St=(e,t,n)=>{if(t.length===0)return n;let a=1,u=1;for(let l=0;l<t.length;l++)t.indexOf(l)===-1?a*=e[l]:u*=e[l];return u<32&&a>1024},K1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Em(e,t):B1(e,t)},X1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Tm(e,t):F1(e,t)},Z1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Im(e,t):L1(e,t)},Y1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Sm(e,t):j1(e,t)},J1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Om(e,t):U1(e,t)},Q1=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Am(e,t):V1(e,t)},ev=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Pm(e,t):q1(e,t)},tv=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?km(e,t):G1(e,t)},rv=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Dm(e,t):W1(e,t)},nv=(e,t)=>{St(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?$m(e,t):H1(e,t)}}),vs,iv,ov,Ju,wE=C(()=>{"use strict";oe(),Ue(),Pl(),vs=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},iv=(e,t)=>{vs(e.inputs);let n=(a,u,l)=>{let d=[];for(let c=0;c<a.rank;c++)(l.indexOf(c)>=0||l.length===0)&&d.push(`input_indices[${c}] = 0;`);return[`${d.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",u.setByOffset("global_idx","best_index")]};e.compute(vo("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},ov=(e,t)=>{vs(e.inputs);let n=(a,u,l)=>{let d=[];for(let c=0;c<a.rank;c++)(l.indexOf(c)>=0||l.length===0)&&d.push(`input_indices[${c}] = 0;`);return[`${d.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",u.setByOffset("global_idx","best_index")]};e.compute(vo("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},Ju=e=>Ie(e)}),Cm,eo,Nm,zm,Rm,_i,Mm,av,kl=C(()=>{"use strict";oe(),ae(),El(),ue(),Cm=(e,t)=>{let n=e[0],a=e[1],u=e[2],l=e[3],d=e[4],c=e[5];if(d&&c)throw new Error("Attention cannot have both past and attention_bias");if(n.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let o=n.dims[0],r=n.dims[1],i=n.dims[2];if(u.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(a.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(a.dims[0]!==i)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(u.dims[0]!==a.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let s=u.dims[0]/3,p=s,h=p;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let S of t.qkvHiddenSizes)if(S%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");s=t.qkvHiddenSizes[0],p=t.qkvHiddenSizes[1],h=t.qkvHiddenSizes[2]}let m=r;if(s!==p)throw new Error("qkv_hidden_sizes first element should be same as the second");if(u.dims[0]!==s+p+h)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(d){if(p!==h)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(d.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(d.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(d.dims[1]!==o)throw new Error('Input "past" second dimension must be batch_size');if(d.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(d.dims[4]!==p/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=d.dims[3])}let x=m+b,$=-1,_=0;if(l)throw new Error("Mask not supported");if(d)throw new Error("past is not supported");if(c){if(c.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(c.dims[0]!==o||c.dims[1]!==t.numHeads||c.dims[2]!==r||c.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:o,sequenceLength:r,pastSequenceLength:b,kvSequenceLength:m,totalSequenceLength:x,maxSequenceLength:$,inputHiddenSize:i,hiddenSize:s,vHiddenSize:h,headSize:Math.floor(s/t.numHeads),vHeadSize:Math.floor(h/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},eo=(e,t,n)=>t&&e?`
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
    `,Nm=(e,t,n,a,u,l,d,c)=>{let o=je(d?1:l),r=64,i=l/o;i<r&&(r=32);let s=Math.ceil(l/o/r),p=[{type:12,data:t},{type:12,data:n},{type:12,data:a},{type:12,data:u},{type:12,data:i},{type:12,data:s}],h=Xe(e.dataType,o),m=Ke(1,o),b=["type"];d&&b.push("type"),c&&b.push("type");let x=$=>{let _=Q("x",e.dataType,e.dims,o),S=[_],O=d?M("seq_lens",d.dataType,d.dims):void 0;O&&S.push(O);let E=c?M("total_sequence_length_input",c.dataType,c.dims):void 0;E&&S.push(E);let P=Ke(e.dataType),k=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${r}>;
  var<workgroup> thread_sum: array<f32, ${r}>;
  ${$.registerUniforms(k).declareVariables(...S)}
  ${$.mainStart([r,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${eo(O,E,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${r}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${d?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${m}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${m}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(o){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${o}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${r}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${m}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${m}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(o){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${o}`)}})()};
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
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${r};${h};${o}`,inputDependencies:b},getShaderSource:x,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:u,z:t*n},programUniforms:p})}},zm=(e,t,n,a,u,l,d,c,o)=>{let r=d+l.kvSequenceLength,i=[l.batchSize,l.numHeads,l.sequenceLength,r],s=e>1&&a,p=l.kvNumHeads?l.kvNumHeads:l.numHeads,h=s?[l.batchSize,p,r,l.headSize]:void 0,m=l.nReps?l.nReps:1,b=l.scale===0?1/Math.sqrt(l.headSize):l.scale,x=je(l.headSize),$=l.headSize/x,_=12,S={x:Math.ceil(r/_),y:Math.ceil(l.sequenceLength/_),z:l.batchSize*l.numHeads},O=[{type:12,data:l.sequenceLength},{type:12,data:$},{type:12,data:r},{type:12,data:l.numHeads},{type:12,data:l.headSize},{type:1,data:b},{type:12,data:d},{type:12,data:l.kvSequenceLength},{type:12,data:m}],E=s&&a&&R.size(a.dims)>0,P=["type","type"];E&&P.push("type"),u&&P.push("type"),c&&P.push("type"),o&&P.push("type");let k=[{dims:i,dataType:t.dataType,gpuDataType:0}];s&&k.push({dims:h,dataType:t.dataType,gpuDataType:0});let I=L=>{let G=M("q",t.dataType,t.dims,x),ee=M("key",n.dataType,n.dims,x),V=[G,ee];if(E){let W=M("past_key",a.dataType,a.dims,x);V.push(W)}u&&V.push(M("attention_bias",u.dataType,u.dims));let D=c?M("seq_lens",c.dataType,c.dims):void 0;D&&V.push(D);let se=o?M("total_sequence_length_input",o.dataType,o.dims):void 0;se&&V.push(se);let v=Q("output",t.dataType,i),N=[v];s&&N.push(Q("present_key",t.dataType,h,x));let j=Ke(1,x),X=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${_}u;

  var<workgroup> tileQ: array<${G.type.storage}, ${_*_}>;
  var<workgroup> tileK: array<${G.type.storage}, ${_*_}>;
  ${L.registerUniforms(X).declareVariables(...V,...N)}
  ${L.mainStart([_,_,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${m===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${m===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${eo(D,se,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${E&&s?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${s?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${j}(0);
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
          value += ${j}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(x){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${x}`)}})()};
        output[outputIdx] = ${v.type.value} (sum * uniforms.alpha) + ${u?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${x};${u!==void 0};${a!==void 0};${e}`,inputDependencies:P},getRunData:()=>({outputs:k,dispatchGroup:S,programUniforms:O}),getShaderSource:I}},Rm=(e,t,n,a,u,l,d=void 0,c=void 0)=>{let o=l+u.kvSequenceLength,r=u.nReps?u.nReps:1,i=u.vHiddenSize*r,s=e>1&&a,p=u.kvNumHeads?u.kvNumHeads:u.numHeads,h=s?[u.batchSize,p,o,u.headSize]:void 0,m=[u.batchSize,u.sequenceLength,i],b=12,x={x:Math.ceil(u.vHeadSize/b),y:Math.ceil(u.sequenceLength/b),z:u.batchSize*u.numHeads},$=[{type:12,data:u.sequenceLength},{type:12,data:o},{type:12,data:u.vHeadSize},{type:12,data:u.numHeads},{type:12,data:u.headSize},{type:12,data:i},{type:12,data:l},{type:12,data:u.kvSequenceLength},{type:12,data:r}],_=s&&a&&R.size(a.dims)>0,S=["type","type"];_&&S.push("type"),d&&S.push("type"),c&&S.push("type");let O=[{dims:m,dataType:t.dataType,gpuDataType:0}];s&&O.push({dims:h,dataType:t.dataType,gpuDataType:0});let E=P=>{let k=M("probs",t.dataType,t.dims),I=M("v",n.dataType,n.dims),L=[k,I];_&&L.push(M("past_value",a.dataType,a.dims));let G=d?M("seq_lens",d.dataType,d.dims):void 0;d&&L.push(G);let ee=c?M("total_sequence_length_input",c.dataType,c.dims):void 0;c&&L.push(ee);let V=[Q("output",t.dataType,m)];s&&V.push(Q("present_value",t.dataType,h));let D=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${k.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${k.type.value}, ${b*b}>;
  ${P.registerUniforms(D).declareVariables(...L,...V)}
  ${P.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${r===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${r===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${eo(G,ee,!0)}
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
  }`};return{name:"AttentionScore",shaderCache:{hint:`${a!==void 0};${e}`,inputDependencies:S},getRunData:()=>({outputs:O,dispatchGroup:x,programUniforms:$}),getShaderSource:E}},_i=(e,t,n,a,u,l,d,c,o,r,i=void 0,s=void 0)=>{let p=Math.min(e.outputCount,1+(d?1:0)+(c?1:0)),h=p>1?d:void 0,m=p>1?c:void 0,b=p>1?r.pastSequenceLength:0,x=b+r.kvSequenceLength,$=o&&R.size(o.dims)>0?o:void 0,_=[t,n];h&&R.size(h.dims)>0&&_.push(h),$&&_.push($),i&&_.push(i),s&&_.push(s);let S=e.compute(zm(p,t,n,h,$,r,b,i,s),{inputs:_,outputs:p>1?[-1,1]:[-1]})[0];e.compute(Nm(S,r.batchSize,r.numHeads,b,r.sequenceLength,x,i,s),{inputs:i&&s?[S,i,s]:[S],outputs:[]});let O=[S,a];m&&R.size(m.dims)>0&&O.push(m),i&&O.push(i),s&&O.push(s),e.compute(Rm(p,S,a,m,r,b,i,s),{inputs:O,outputs:p>1?[0,2]:[0]})},Mm=(e,t)=>{let n=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],a=t.sequenceLength,u=t.inputHiddenSize,l=t.headSize,d=12,c={x:Math.ceil(t.headSize/d),y:Math.ceil(t.sequenceLength/d),z:t.batchSize*t.numHeads},o=[e.inputs[0],e.inputs[1],e.inputs[2]],r=[{type:12,data:a},{type:12,data:u},{type:12,data:l},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],i=s=>{let p=Q("output_q",o[0].dataType,n),h=Q("output_k",o[0].dataType,n),m=Q("output_v",o[0].dataType,n),b=M("input",o[0].dataType,o[0].dims),x=M("weight",o[1].dataType,o[1].dims),$=M("bias",o[2].dataType,o[2].dims),_=b.type.storage,S=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${d}u;
  var<workgroup> tileInput: array<${_}, ${d*d}>;
  var<workgroup> tileWeightQ: array<${_}, ${d*d}>;
  var<workgroup> tileWeightK: array<${_}, ${d*d}>;
  var<workgroup> tileWeightV: array<${_}, ${d*d}>;
  ${s.registerUniforms(S).declareVariables(b,x,$,p,h,m)}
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
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:c,programUniforms:r}),getShaderSource:i},{inputs:o,outputs:[-1,-1,-1]})},av=(e,t)=>{let n=Cm(e.inputs,t),[a,u,l]=Mm(e,n);return _i(e,a,u,l,e.inputs[4],void 0,void 0,void 0,e.inputs[5],n)}}),Bm,Fm,Lm,sv,vE=C(()=>{"use strict";tt(),oe(),ae(),Ue(),ue(),Bm=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let n=(a,u,l)=>{let d=u.length;if(d!==a.length)throw new Error(`${l}: num dimensions != ${d}`);u.forEach((c,o)=>{if(c!==a[o])throw new Error(`${l}: dim[${o}] do not match`)})};if(e[0].dims.length>1){let a=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);n(e[1].dims,a,"Invalid input scale"),n(e[2].dims,a,"Invalid input B"),n(e[3].dims,a,"Invalid input mean"),n(e[4].dims,a,"Invalid input var")}else n(e[1].dims,[1],"Invalid input scale"),n(e[2].dims,[1],"Invalid input B"),n(e[3].dims,[1],"Invalid input mean"),n(e[4].dims,[1],"Invalid input var")},Fm=(e,t)=>{let{epsilon:n,spatial:a,format:u}=t,l=e[0].dims,d=a?je(l[l.length-1]):1,c=u==="NHWC"&&l.length>1?d:1,o=R.size(l)/d,r=a,i=r?l.length:l,s=M("x",e[0].dataType,e[0].dims,d),p=M("scale",e[1].dataType,e[1].dims,c),h=M("bias",e[2].dataType,e[2].dims,c),m=M("inputMean",e[3].dataType,e[3].dims,c),b=M("inputVar",e[4].dataType,e[4].dims,c),x=Q("y",e[0].dataType,i,d),$=()=>{let S="";if(a)S=`let cOffset = ${l.length===1?"0u":u==="NHWC"?`outputIndices[${l.length-1}] / ${d}`:"outputIndices[1]"};`;else if(u==="NCHW")S=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{S=`var cIndices = ${p.type.indices}(0);
                       cIndices[0] = outputIndices[${l.length-1}];`;for(let O=1;O<p.rank;O++)S+=`cIndices[${O}] = outputIndices[${O}];`;S+=`let cOffset = ${p.indicesToOffset("cIndices")};`}return S},_=S=>`
  const epsilon = ${n};
  ${S.registerUniform("outputSize","u32").declareVariables(s,p,h,m,b,x)}
  ${S.mainStart()}
  ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${x.offsetToIndices(`global_idx * ${d}`)};
    ${$()}
    let scale = ${p.getByOffset("cOffset")};
    let bias = ${h.getByOffset("cOffset")};
    let inputMean = ${m.getByOffset("cOffset")};
    let inputVar = ${b.getByOffset("cOffset")};
    let x = ${s.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${x.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${a}_${d}`,inputDependencies:r?["rank","type","type","type","type"]:void 0},getShaderSource:_,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:r?[{type:12,data:o},...ie(l)]:[{type:12,data:o}]})}},Lm=e=>Ie(e),sv=(e,t)=>{let{inputs:n,outputCount:a}=e,u=Lm({...t,outputCount:a});if(le.webgpu.validateInputContent&&Bm(n,u),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Fm(n,u))}}),jm,Um,uv,xE=C(()=>{"use strict";ae(),ue(),jm=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Um=e=>{let t=e[0].dims,n=e[0].dims[2],a=R.size(t)/4,u=e[0].dataType,l=M("input",u,t,4),d=M("bias",u,[n],4),c=M("residual",u,t,4),o=Q("output",u,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:r=>`
  const channels = ${n}u / 4;
  ${r.declareVariables(l,d,c,o)}

  ${r.mainStart()}
    ${r.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let value = ${l.getByOffset("global_idx")}
      + ${d.getByOffset("global_idx % channels")} + ${c.getByOffset("global_idx")};
    ${o.setByOffset("global_idx","value")}
  }`}},uv=e=>{jm(e.inputs),e.compute(Um(e.inputs))}}),Vm,$e,lv,dv,cv,pv,hv,fv,mv,gv,bv,qm,yv,_v,wv,vv,li,xv,po,$v,Tv,Iv,Sv,Ov,Ev,Av,Pv,kv,Dv,Cv,Nv,zv,Rv,Mv,Bv,Fv,xs,Lv,Qu,el,jv,Uv,Vv,Gm,Wm,qv,Dl=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Vm=(e,t,n,a,u,l,d)=>{let c=Math.ceil(t/4),o="";typeof u=="string"?o=`${u}(a)`:o=u("a");let r=M("inputData",n,[c],4),i=Q("outputData",a,[c],4),s=[{name:"vec_size",type:"u32"}];return d&&s.push(...d),`
      ${e.registerUniforms(s).declareVariables(r,i)}

  ${l??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${r.getByOffset("global_idx")};
    ${i.setByOffset("global_idx",o)}
  }`},$e=(e,t,n,a,u,l=e.dataType,d,c)=>{let o=[{type:12,data:Math.ceil(R.size(e.dims)/4)}];return d&&o.push(...d),{name:t,shaderCache:{hint:u,inputDependencies:["type"]},getShaderSource:r=>Vm(r,R.size(e.dims),e.dataType,l,n,a,c),getRunData:r=>({outputs:[{dims:e.dims,dataType:l}],dispatchGroup:{x:Math.ceil(R.size(r[0].dims)/64/4)},programUniforms:o})}},lv=e=>{e.compute($e(e.inputs[0],"Abs","abs"))},dv=e=>{e.compute($e(e.inputs[0],"Acos","acos"))},cv=e=>{e.compute($e(e.inputs[0],"Acosh","acosh"))},pv=e=>{e.compute($e(e.inputs[0],"Asin","asin"))},hv=e=>{e.compute($e(e.inputs[0],"Asinh","asinh"))},fv=e=>{e.compute($e(e.inputs[0],"Atan","atan"))},mv=e=>{e.compute($e(e.inputs[0],"Atanh","atanh"))},gv=e=>Ie(e),bv=(e,t)=>{let n;switch(t.to){case 10:n="vec4<f16>";break;case 1:n="vec4<f32>";break;case 12:n="vec4<u32>";break;case 6:n="vec4<i32>";break;case 9:n="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute($e(e.inputs[0],"Cast",n,void 0,t.cacheKey,t.to))},qm=e=>{let t,n,a=e.length>=2&&e[1].data!==0,u=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=a?e[1].getFloat32Array()[0]:-34028234663852886e22,n=u?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=a?e[1].getUint16Array()[0]:64511,n=u?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Ie({min:t,max:n})},yv=(e,t)=>{let n=t||qm(e.inputs),a=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Clip",u=>`clamp(${u}, vec4<${a}>(uniforms.min), vec4<${a}>(uniforms.max))`,void 0,n.cacheKey,void 0,[{type:e.inputs[0].dataType,data:n.min},{type:e.inputs[0].dataType,data:n.max}],[{name:"min",type:a},{name:"max",type:a}]),{inputs:[0]})},_v=e=>{e.compute($e(e.inputs[0],"Ceil","ceil"))},wv=e=>{e.compute($e(e.inputs[0],"Cos","cos"))},vv=e=>{e.compute($e(e.inputs[0],"Cosh","cosh"))},li=e=>Ie(e),xv=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Elu",a=>`elu_vf32(${a})`,`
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
}`,$v=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Erf",n=>`erf_vf32(${n})`,po(t)))},Tv=e=>{e.compute($e(e.inputs[0],"Exp","exp"))},Iv=e=>{e.compute($e(e.inputs[0],"Floor","floor"))},Sv=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Gelu",n=>`0.5 * ${n} * (1.0 + erf_vf32(${n} * 0.7071067811865475))`,po(t)))},Ov=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"LeakyRelu",a=>`select(leaky_relu_alpha_ * ${a}, ${a}, ${a} >= vec4<${n}>(0.0))`,`const leaky_relu_alpha_ = ${n}(${t.alpha});`,t.cacheKey))},Ev=e=>{e.compute($e(e.inputs[0],"Not",t=>`!${t}`))},Av=e=>{e.compute($e(e.inputs[0],"Neg",t=>`-${t}`))},Pv=e=>{e.compute($e(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},kv=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Relu",n=>`select(vec4<${t}>(0.0), ${n}, ${n} > vec4<${t}>(0.0))`))},Dv=e=>{e.compute($e(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Cv=e=>Ie(e),Nv=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSigmoid",a=>`max(vec4<${n}>(0.0), min(vec4<${n}>(1.0), ${t.alpha} * ${a} + vec4<${n}>(${t.beta})))`,void 0,t.cacheKey))},zv=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSwish",n=>`${n} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${n} + vec4<${t}>(0.5)))`))},Rv=e=>{e.compute($e(e.inputs[0],"Sin","sin"))},Mv=e=>{e.compute($e(e.inputs[0],"Sinh","sinh"))},Bv=e=>{e.compute($e(e.inputs[0],"Sqrt","sqrt"))},Fv=e=>{e.compute($e(e.inputs[0],"Tan","tan"))},xs=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Lv=e=>{e.compute($e(e.inputs[0],"Tanh",xs))},Qu=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${xs("v")};
}
`,el=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,jv=e=>{let t=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"FastGelu",el,Qu(t),void 0,e.inputs[0].dataType))},Uv=(e,t)=>{let n=Ke(e.inputs[0].dataType);return e.compute($e(e.inputs[0],"ThresholdedRelu",a=>`select(vec4<${n}>(0.0), ${a}, ${a} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${n}>(${t.alpha});`,t.cacheKey)),0},Vv=e=>{e.compute($e(e.inputs[0],"Log","log"))},Gm=(e,t)=>`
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
`,Wm=e=>`quick_gelu_impl(${e})`,qv=(e,t)=>{let n=Ke(e.inputs[0].dataType);e.compute($e(e.inputs[0],"QuickGelu",Wm,Gm(n,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Hm,Km,Gv,$E=C(()=>{"use strict";ae(),ue(),Dl(),Hm=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Km=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let n=M("input",e[0].dataType,e[0].dims,4),a=M("bias",e[0].dataType,[e[0].dims[2]],4),u=Q("output",e[0].dataType,t,4),l=R.size(t)/4,d=Xe(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)}}),getShaderSource:c=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${c.declareVariables(n,a,u)}

  ${po(d)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes(l)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${u.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Gv=e=>{Hm(e.inputs),e.compute(Km(e.inputs))}}),Xm,Zm,Ot,Wv,Hv,Kv,Xv,Zv,Yv,Jv,Qv,e2,t2,TE=C(()=>{"use strict";oe(),ae(),ue(),Xm=(e,t,n,a,u,l,d,c,o,r,i,s)=>{let p,h;typeof c=="string"?p=h=(_,S)=>`${c}((${_}),(${S}))`:typeof c=="function"?p=h=c:(p=c.scalar,h=c.vector);let m=Q("outputData",i,a.length,4),b=M("aData",o,t.length,4),x=M("bData",r,n.length,4),$;if(u)if(l){let _=R.size(t)===1,S=R.size(n)===1,O=t.length>0&&t[t.length-1]%4===0,E=n.length>0&&n[n.length-1]%4===0;_||S?$=m.setByOffset("global_idx",h(_?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),S?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):$=`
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
            ${S}[${O}] = ${E}(${p(P,k)});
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
      }`},Zm=(e,t,n,a,u,l,d=n.dataType)=>{let c=n.dims.map(Number),o=a.dims.map(Number),r=!R.areEqual(c,o),i=c,s=R.size(c),p=!1,h=!1,m=[r];if(r){let b=$n.calcShape(c,o,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");i=b.slice(),s=R.size(i);let x=R.size(c)===1,$=R.size(o)===1,_=c.length>0&&c[c.length-1]%4===0,S=o.length>0&&o[o.length-1]%4===0;m.push(x),m.push($),m.push(_),m.push(S);let O=1;for(let E=1;E<i.length;E++){let P=c[c.length-E],k=o[o.length-E];if(P===k)O*=P;else break}O%4===0?(h=!0,p=!0):(x||$||_||S)&&(p=!0)}else p=!0;return m.push(p),{name:e,shaderCache:{hint:t+m.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>Xm(b,c,o,i,p,r,h,u,n.dataType,a.dataType,d,l),getRunData:()=>({outputs:[{dims:i,dataType:d}],dispatchGroup:{x:Math.ceil(s/64/4)},programUniforms:[{type:12,data:Math.ceil(R.size(i)/4)},...ie(c,o,i)]})}},Ot=(e,t,n,a,u,l)=>{e.compute(Zm(t,u??"",e.inputs[0],e.inputs[1],n,a,l))},Wv=e=>{Ot(e,"Add",(t,n)=>`${t}+${n}`)},Hv=e=>{Ot(e,"Div",(t,n)=>`${t}/${n}`)},Kv=e=>{Ot(e,"Equal",{scalar:(t,n)=>`u32(${t}==${n})`,vector:(t,n)=>`vec4<u32>(${t}==${n})`},void 0,void 0,9)},Xv=e=>{Ot(e,"Mul",(t,n)=>`${t}*${n}`)},Zv=e=>{let t=M("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Ot(e,"Pow",{scalar:(n,a)=>`pow_custom(${n},${a})`,vector:(n,a)=>`pow_vector_custom(${n},${a})`},`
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
      `)},Yv=e=>{Ot(e,"Sub",(t,n)=>`${t}-${n}`)},Jv=e=>{Ot(e,"Greater",{scalar:(t,n)=>`u32(${t}>${n})`,vector:(t,n)=>`vec4<u32>(${t}>${n})`},void 0,void 0,9)},Qv=e=>{Ot(e,"Less",{scalar:(t,n)=>`u32(${t}<${n})`,vector:(t,n)=>`vec4<u32>(${t}<${n})`},void 0,void 0,9)},e2=e=>{Ot(e,"GreaterOrEqual",{scalar:(t,n)=>`u32(${t}>=${n})`,vector:(t,n)=>`vec4<u32>(${t}>=${n})`},void 0,void 0,9)},t2=e=>{Ot(e,"LessOrEqual",{scalar:(t,n)=>`u32(${t}<=${n})`,vector:(t,n)=>`vec4<u32>(${t}<=${n})`},void 0,void 0,9)}}),Ym,Jm,Qm,eg,r2,n2,IE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Ym=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let n=0,a=e[n],u=a.dataType,l=a.dims.length;e.forEach((d,c)=>{if(c!==n){if(d.dataType!==u)throw new Error("input tensors should be one type");if(d.dims.length!==l)throw new Error("input tensors should have the same shape");d.dims.forEach((o,r)=>{if(r!==t&&o!==a.dims[r])throw new Error("non concat dimensions must match")})}})},Jm=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Qm=(e,t)=>{let n=e.length,a=[];for(let u=0;u<n;++u){let l=t.setByOffset("global_idx",e[u].getByIndices("indices"));n===1?a.push(l):u===0?a.push(`if (inputIndex == ${u}u) { ${l} }`):u===n-1?a.push(`else { ${l} }`):a.push(`else if (inputIndex == ${u}) { ${l} }`)}return a.join(`
`)},eg=(e,t,n,a)=>{let u=R.size(n),l=new Array(e.length),d=new Array(e.length),c=0,o=[],r=[],i=[{type:12,data:u}];for(let b=0;b<e.length;++b)c+=e[b].dims[t],l[b]=c,r.push(e[b].dims.length),d[b]=M(`input${b}`,a,r[b]),o.push("rank"),i.push({type:12,data:l[b]});for(let b=0;b<e.length;++b)i.push(...ie(e[b].dims));i.push(...ie(n));let s=Q("output",a,n.length),p=s.indicesGet("indices",t),h=Array.from(Array(l.length).keys()).map(b=>`uniforms.sizeInConcatAxis${b}`).join(","),m=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)b.registerUniform(`sizeInConcatAxis${x}`,"u32");return b.declareVariables(...d,s)})()}

  ${Jm(l.length,h)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${s.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${p});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${l.length}u>(${h});
      ${p} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Qm(d,s)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:n,dataType:a}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:i}),getShaderSource:m}},r2=(e,t)=>{let n=e.inputs,a=n[0].dims,u=R.normalizeAxis(t.axis,a.length);Ym(n,u);let l=a.slice();l[u]=n.reduce((c,o)=>c+(o.dims.length>u?o.dims[u]:0),0);let d=n.filter(c=>R.size(c.dims)>0);e.compute(eg(d,u,l,n[0].dataType),{inputs:d})},n2=e=>Ie({axis:e.axis})}),en,tn,rn,Cl,sn=C(()=>{"use strict";oe(),ae(),en=(e,t,n="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${n}(uniforms.clip_min)), ${t}(${n}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${n}(uniforms.alpha) * value + ${n}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${n}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},tn=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},rn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Cl=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[n,a]=e?.activation_params||[.2,.5];return{activation:t,alpha:n,beta:a}}else if(t==="Clip"){let[n,a]=e?.activation_params||[E1,A1];return{activation:t,clipMax:a,clipMin:n}}else if(t==="LeakyRelu"){let[n]=e?.activation_params||[.01];return{activation:t,alpha:n}}return{activation:t}}}),Je,i2,Nl=C(()=>{"use strict";Je=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},i2=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),o2,SE=C(()=>{"use strict";o2=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),mi,zl,Rl=C(()=>{"use strict";oe(),ae(),ue(),sn(),mi=(e,t,n,a,u)=>{let l=a-n;return`
      ${Array.from({length:n}).map((d,c)=>`
      if (${re(t.shape,c,t.rank)} != 1) {
        ${t.indicesSet(e,c,re(u,c+l,a))}
      } else {
        ${t.indicesSet(e,c,0)}
      }`).join("")}
`},zl=(e,t,n,a,u=!1,l)=>{let d=e[0].dims,c=e[1].dims,o=d[d.length-2],r=c[c.length-1],i=d[d.length-1],s=je(r),p=je(i),h=je(o),m=R.size(n)/s/h,b=e.length>2,x=a?a.slice(0,-2):n.slice(0,-2),$=[R.size(x),o,r],_=[{type:12,data:m},{type:12,data:o},{type:12,data:r},{type:12,data:i}];tn(t,_),_.push(...ie(x,d,c)),b&&_.push(...ie(e[2].dims)),_.push(...ie($));let S=O=>{let E=Al("batch_dims",e[0].dataType,x.length),P=M("a",e[0].dataType,d.length,p),k=M("b",e[1].dataType,c.length,s),I=Q("output",e[0].dataType,$.length,s),L=Xe(I.type.tensor),G=en(t,I.type.value,L),ee=[P,k],V="";if(b){let v=u?s:1;ee.push(M("bias",e[2].dataType,e[2].dims.length,v)),V=`${u?`value += bias[col / ${v}];`:`value += ${I.type.value}(bias[row + i]);`}`}let D=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];rn(t,D);let se=()=>{let v=`var a_data: ${P.type.value};`;for(let N=0;N<p;N++)v+=`
              let b_data${N} = b[(b_offset + (k + ${N}) * uniforms.N + col) / ${s}];`;for(let N=0;N<h;N++){v+=`a_data = a[(a_offset + (row + ${N}) * uniforms.K + k) / ${p}];`;for(let j=0;j<p;j++)v+=`
            values[${N}] = fma(${k.type.value}(a_data${p===1?"":`[${j}]`}), b_data${j}, values[${N}]);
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
    ${mi("a_indices",P,P.rank-2,E.rank,"batch_indices")}
    ${P.indicesSet("a_indices",P.rank-2,0)}
    ${P.indicesSet("a_indices",P.rank-1,0)}
    let a_offset = ${P.indicesToOffset("a_indices")};

    var b_indices: ${k.type.indices};
    ${mi("b_indices",k,k.rank-2,E.rank,"batch_indices")}
    ${k.indicesSet("b_indices",k.rank-2,0)}
    ${k.indicesSet("b_indices",k.rank-1,0)}
    let b_offset = ${k.indicesToOffset("b_indices")};
    var values: array<${I.type.value}, ${h}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${p}) {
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
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${s};${p};${h};${u}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:l?l(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:_}),getShaderSource:S}}}),tg,rg,tl,$s,ng,rl,ig,xo,Ml=C(()=>{"use strict";oe(),ae(),ue(),sn(),Rl(),Nl(),tg=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,rg=(e,t)=>e?`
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
        }`,tl=(e,t,n="f32",a,u=!1,l=32,d=!1,c=32)=>{let o=t[1]*e[1],r=t[0]*e[0],i=u?o:l,s=u?l:o,p=i/t[0],h=l/t[1];if(!((u&&p===4&&e[1]===4||!u&&(p===3||p===4))&&i%t[0]===0&&l%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${u} is true, innerElementSize ${p} and workPerThread[1] ${e[1]} must be 4.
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
  ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${o};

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
          ${tg(u,a)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${h}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${a?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${p===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${rg(u,p)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},$s=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,ng=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",rl=(e,t,n="f32",a,u=!1,l=32,d=!1,c=32,o=!1)=>{let r=e[1]*t[1],i=e[0]*t[0],s=u?r:l,p=u?l:r;if(!(p%t[1]===0&&s%t[0]===0&&l%t[1]===0))throw new Error(`tileAHight ${p} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${s} must be divisible by workgroupSize[0]${t[0]}, tileInner ${l} must be divisible by workgroupSize[1]${t[1]}`);let h=p/t[1],m=s/t[0],b=l/t[1],x=o?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${r};
    let globalColStart = i32(workgroupId.x) * ${i};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${p}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${s}; inputCol = inputCol + ${t[0]}) {
          ${$s(u,a)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${l}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${i}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${a?", batchIndices":""});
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
      ${$s(u,a)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${b}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${a?", batchIndices":""});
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
      ${ng(u)}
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
    ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${d?`${Math.ceil(c/l)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${d?`i32(globalId.z) * ${c}`:"0"};

    var acc : array<array<${n}, colPerThread>, rowPerThread>;
    ${x}
  }
`},ig=(e,t,n,a,u=!1)=>{let[l,d,c,o]=a,r=Xe(a[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${l.type.indices}) -> ${Je(e,r)} {
      var value = ${Je(e,r)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${d.type.indices};
        ${mi("aIndices",d,d.rank-2,l.rank,"batchIndices")}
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
        ${mi("bIndices",c,c.rank-2,l.rank,"batchIndices")}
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
        ${o.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},xo=(e,t,n,a,u=!1,l)=>{let d=e[0].dims,c=e[1].dims,o=d.slice(0,-2),r=c.slice(0,-2),i=a?a.slice(0,-2):n.slice(0,-2),s=R.size(i),p=d[d.length-2],h=d[d.length-1],m=c[c.length-1],b=h%4===0&&m%4===0,x=p<=8?[4,1,1]:[4,4,1],$=[8,8,1],_=[Math.ceil(m/$[0]/x[0]),Math.ceil(p/$[1]/x[1]),Math.ceil(s/$[2]/x[2])],S=b?4:1,O=[...o,p,h/S],E=O.length,P=[...r,h,m/S],k=P.length,I=[s,p,m/S],L=[{type:6,data:p},{type:6,data:m},{type:6,data:h}];tn(t,L),L.push(...ie(i,O,P));let G=["rank","rank"],ee=e.length>2;ee&&(L.push(...ie(e[2].dims)),G.push("rank")),L.push(...ie(I));let V=D=>{let se=i.length,v=Al("batchDims",e[0].dataType,se,1),N=Xe(e[0].dataType),j=M("a",e[0].dataType,E,S),X=M("b",e[1].dataType,k,S),W=Q("result",e[0].dataType,I.length,S),te=[j,X];if(ee){let be=u?S:1;te.push(M("bias",e[2].dataType,e[2].dims.length,be))}let F=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];rn(t,F);let J=Xe(W.type.tensor),K=en(t,W.type.value,J),q=ig(S,ee,K,[v,j,X,W],u);return`
  ${D.registerUniforms(F).registerInternalVariables(v).declareVariables(...te,W)}
  ${q}
  ${b?tl(x,$,N,v):rl(x,$,N,v)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${b};${u}`,inputDependencies:G},getRunData:()=>({outputs:[{dims:l?l(n):n,dataType:e[0].dataType}],dispatchGroup:{x:_[0],y:_[1],z:_[2]},programUniforms:L}),getShaderSource:V}}}),og,a2,OE=C(()=>{"use strict";oe(),Zt(),ue(),sn(),Nl(),SE(),Ml(),og=(e,t,n,a,u=!1,l,d=4,c=4,o=4,r="f32")=>{let i=L=>{switch(L){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${r}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${L} is not supported.`)}},s=L=>{switch(L){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${L} is not supported.`)}},p=e?`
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
      ${p}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${i(d)}
    }
    return resData;`,S=e?t&&a?`
    let col = colIn * ${d};
    ${_}`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${_}
    }
    return ${Je(d,r)}(0.0);`:a&&n?`
    let col = colIn * ${d};
    ${_}`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${_}
    }
    return ${Je(d,r)}(0.0);`,O=e?a&&n?s(c):`
    let col = colIn * ${c};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${s(c)}
    }
    return ${Je(c,r)}(0.0);`:`
    let col = colIn * ${c};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${s(c)}
    }
    return ${Je(c,r)}(0.0);`,E=Je(o,r),P=Je(e?d:c,r),k=Je(e?c:d,r),I=en(l,E,r);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${P} {
      ${e?S:O}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${k} {
      ${e?O:S}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${E}) {
      let col = colIn * ${o};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${h}
      ${i2(u)}
      ${I}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},a2=(e,t,n,a,u,l,d,c,o)=>{let r=t.format==="NHWC",i=r?e[0].dims[3]:e[0].dims[1],s=n[0],p=r?n[2]:n[3],h=r?n[1]:n[2],m=r?n[3]:n[1],b=r&&(i%4===0||i%3===0)&&m%4===0,x=r?m:p*h,$=r?p*h:m,_=[8,8,1],S=a<=8?[4,1,1]:[4,4,1],O=[Math.ceil(x/_[0]/S[0]),Math.ceil($/_[1]/S[1]),Math.ceil(s/_[2]/S[2])];ve("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${O}`);let E=b?r&&i%4!==0?3:4:1,P=_[1]*S[1],k=_[0]*S[0],I=Math.max(_[0]*E,_[1]),L=a%P===0,G=u%k===0,ee=l%I===0,V=b?[E,4,4]:[1,1,1],D=[{type:6,data:a},{type:6,data:u},{type:6,data:l},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];tn(t,D),D.push(...ie(e[0].dims,e[1].dims));let se=["rank","rank"];d&&(D.push(...ie(e[2].dims)),se.push("rank")),D.push(...ie(n));let v=N=>{let j=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];rn(t,j);let X=b?4:1,W=Xe(e[0].dataType),te=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${W}>`:W}) {
        result[flatIndex] = ${b?`vec4<${W}>`:W}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${W}>`:W}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,F=M("x",e[0].dataType,e[0].dims.length,E===3?1:E),J=M("w",e[1].dataType,e[1].dims.length,X),K=[F,J],q=Q("result",e[0].dataType,n.length,X);if(d){let be=M("bias",e[2].dataType,e[2].dims.length,X);K.push(be),te+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${W}>`:W} {
          return bias[coords.${r?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${o2("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${N.registerUniforms(j).declareVariables(...K,q)}
        ${te}
        ${og(r,L,G,ee,d,t,V[0],V[1],V[2],W)}
        ${b?tl(S,_,W,void 0,!r,I):rl(S,_,W,void 0,!r,I,!1,void 0,c)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${E};${b};${L};${G};${ee};${P};${k};${I}`,inputDependencies:se},getRunData:()=>({outputs:[{dims:o?o(n):n,dataType:e[0].dataType}],dispatchGroup:{x:O[0],y:O[1],z:O[2]},programUniforms:D}),getShaderSource:v}}}),ag,Ts,Zn,sg,Is,ug,s2,u2,EE=C(()=>{"use strict";oe(),Zt(),ae(),ue(),sn(),Nl(),ag=e=>{let t=1;for(let n=0;n<e.length;n++)t*=e[n];return t},Ts=e=>typeof e=="number"?[e,e,e]:e,Zn=(e,t)=>t<=1?e:e+(e-1)*(t-1),sg=(e,t,n,a=1)=>{let u=Zn(t,a);return Math.floor((e[0]*(n-1)-n+u)/2)},Is=(e,t,n,a,u)=>{u==null&&(u=sg(e,t[0],a[0]));let l=[0,0,0,n];for(let d=0;d<3;d++)e[d]+2*u>=t[d]&&(l[d]=Math.trunc((e[d]-t[d]+2*u)/a[d]+1));return l},ug=(e,t,n,a,u,l,d,c,o,r)=>{let i,s,p,h;if(e==="VALID"&&(e=0),typeof e=="number"){i={top:e,bottom:e,left:e,right:e,front:e,back:e};let m=Is([t,n,a,1],[c,o,r],1,[u,l,d],e);s=m[0],p=m[1],h=m[2]}else if(Array.isArray(e)){if(!e.every((b,x,$)=>b===$[0]))throw Error(`Unsupported padding parameter: ${e}`);i={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let m=Is([t,n,a,1],[c,o,r],1,[u,l,d],e[0]);s=m[0],p=m[1],h=m[2]}else if(e==="SAME_UPPER"){s=Math.ceil(t/u),p=Math.ceil(n/l),h=Math.ceil(a/d);let m=(s-1)*u+c-t,b=(p-1)*l+o-n,x=(h-1)*d+r-a,$=Math.floor(m/2),_=m-$,S=Math.floor(b/2),O=b-S,E=Math.floor(x/2),P=x-E;i={top:S,bottom:O,left:E,right:P,front:$,back:_}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:i,outDepth:s,outHeight:p,outWidth:h}},s2=(e,t,n,a,u,l=!1,d="channelsLast")=>{let c,o,r,i,s;if(d==="channelsLast")[c,o,r,i,s]=e;else if(d==="channelsFirst")[c,s,o,r,i]=e;else throw new Error(`Unknown dataFormat ${d}`);let[p,,h,m,b]=t,[x,$,_]=Ts(n),[S,O,E]=Ts(a),P=Zn(h,S),k=Zn(m,O),I=Zn(b,E),{padInfo:L,outDepth:G,outHeight:ee,outWidth:V}=ug(u,o,r,i,x,$,_,P,k,I),D=l?p*s:p,se=[0,0,0,0,0];return d==="channelsFirst"?se=[c,D,G,ee,V]:d==="channelsLast"&&(se=[c,G,ee,V,D]),{batchSize:c,dataFormat:d,inDepth:o,inHeight:r,inWidth:i,inChannels:s,outDepth:G,outHeight:ee,outWidth:V,outChannels:D,padInfo:L,strideDepth:x,strideHeight:$,strideWidth:_,filterDepth:h,filterHeight:m,filterWidth:b,effectiveFilterDepth:P,effectiveFilterHeight:k,effectiveFilterWidth:I,dilationDepth:S,dilationHeight:O,dilationWidth:E,inShape:e,outShape:se,filterShape:t}},u2=(e,t,n,a,u,l)=>{let d=l==="channelsLast",c=d?e[0].dims[3]:e[0].dims[1],o=!1,r=[64,1,1],i={x:n.map((_,S)=>S)},s=[Math.ceil(ag(i.x.map(_=>n[_]))/r[0]),1,1];ve("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${s}`);let p=o?d&&c%4!==0?3:4:1,h=R.size(n),m=[{type:12,data:h},{type:12,data:a},{type:12,data:u},{type:12,data:t.strides},{type:12,data:t.dilations}];tn(t,m),m.push(...ie(e[0].dims,e[1].dims));let b=["rank","rank"],x=e.length===3;x&&(m.push(...ie(e[2].dims)),b.push("rank")),m.push(...ie(n));let $=_=>{let S=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:a.length},{name:"pads",type:"u32",length:u.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];rn(t,S);let O=o?4:1,E=Xe(e[0].dataType),P=M("x",e[0].dataType,e[0].dims.length,p===3?1:p),k=M("W",e[1].dataType,e[1].dims.length,O),I=[P,k],L=Q("result",e[0].dataType,n.length,O),G="";if(x){let D=M("bias",e[2].dataType,e[2].dims.length,O);I.push(D),G+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${o?`vec4<${E}>`:E} {
          return bias[${d?re("coords",4,5):re("coords",1,5)}${o?"/ 4":""}];
        }`}let ee=Je(p,E),V=en(t,ee,E);return`
            ${G}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${E} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${P.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${E} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${k.getByIndices("aIndices")};
            }
          ${_.registerUniforms(S).declareVariables(...I,L)}
          ${_.mainStart()}
          ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${L.offsetToIndices("global_idx")};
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
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${d};${p};${x}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:s[0],y:s[1],z:s[2]},programUniforms:m}),getShaderSource:$}}}),l2,d2,AE=C(()=>{"use strict";oe(),ae(),ue(),sn(),l2=(e,t,n,a)=>{let u=e.length>2,l=u?"value += b[output_channel];":"",d=e[0].dims,c=e[1].dims,o=t.format==="NHWC",r=o?n[3]:n[1],i=r/t.group,s=o&&i>=4?je(r):1,p=R.size(n)/s,h=[{type:12,data:p},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:i}];tn(t,h),h.push(...ie(d,[c[0],c[1],c[2],c[3]/s]));let m=u?["rank","rank","rank"]:["rank","rank"];h.push(...ie([n[0],n[1],n[2],n[3]/s]));let b=x=>{let $=Q("output",e[0].dataType,n.length,s),_=Xe($.type.tensor),S=en(t,$.type.value,_),O=M("x",e[0].dataType,d.length),E=M("w",e[1].dataType,c.length,s),P=[O,E];u&&P.push(M("b",e[2].dataType,e[2].dims,s));let k=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];rn(t,k);let I=o?`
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
    let output_channel: u32 = outputIndices[${o?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${o?1:2}], outputIndices[${o?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${s} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${o?2:1}];

    var value: ${$.type.value} = ${$.type.value}(0);
    ${I}
    ${l}
    ${S}
    ${$.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${s}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:h}),getShaderSource:b}},d2=(e,t,n,a)=>{let u=e.length>2,l=je(n[3]),d=je(n[2]),c=R.size(n)/l/d,o=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/l],r=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/l],i=[n[0],n[1],n[2],n[3]/l],s=[{type:12,data:c},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];tn(t,s),s.push(...ie(o,r,i));let p=(d-1)*t.strides[1]+r[1],h=m=>{let b=Q("output",e[0].dataType,i.length,l),x=Xe(b.type.tensor),$=en(t,b.type.value,x),_=M("x",e[0].dataType,o.length,l),S=M("w",e[1].dataType,r.length,l),O=[_,S];u&&O.push(M("b",e[2].dataType,e[2].dims,l));let E=u?"value += b[output_channel];":"",P=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return rn(t,P),`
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

    var x_vals: array<${_.type.value}, ${p}>;
    var values: array<${b.type.value}, ${d}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${r[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${p}; i++) {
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
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${l};${d};${p};${r[0]};${r[1]}`,inputDependencies:u?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:s}),getShaderSource:h}}}),lg,to,dg,ro,nl,Ss,cg,pg,il,PE=C(()=>{"use strict";ae(),OE(),EE(),Ml(),AE(),sn(),Rl(),yr(),lg=(e,t,n,a,u,l)=>{let d=e[0],c=e.slice(l?1:2,l?3:4),o=c.length,r=t[0],i=t.slice(2).map((p,h)=>p+(p-1)*(n[h]-1)),s=c.map((p,h)=>p+a[h]+a[h+o]).map((p,h)=>Math.floor((p-i[h]+u[h])/u[h]));return s.splice(0,0,d),s.splice(l?3:1,0,r),s},to=[2,3,1,0],dg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[1]*t.group;if(n!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},ro=(e,t)=>{let n=e.kernelShape.slice();n.length<t[1].dims.length-2&&n.push(...Array(t[1].dims.length-2-n.length).fill(0));for(let l=2;l<t[1].dims.length;++l)n[l-2]===0&&(n[l-2]=t[1].dims[l]);let a=e.pads.slice();wo.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,a,e.format==="NHWC",e.autoPad);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:a}),u},nl=e=>{let t=Cl(e),n=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],u=e.dilations,l=e.group,d=e.kernel_shape,c=e.pads,o=e.strides,r=e.w_is_const();return{autoPad:a,format:n,dilations:u,group:l,kernelShape:d,pads:c,strides:o,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},Ss=(e,t,n,a)=>{let u=n.format==="NHWC",l=lg(t[0].dims,t[1].dims,n.dilations,n.pads,n.strides,u);if(n.group!==1){let P=[t[0]];if(u){let k=e.kernelCustomData.wT??e.compute(pt(t[1],to),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=k),P.push(k)}else P.push(t[1]);t.length===3&&P.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&u&&t[1].dims[0]===n.group&&t[1].dims[1]===1&&n.dilations[0]===1&&n.dilations[1]===1?e.compute(d2(P,n,l,a),{inputs:P}):e.compute(l2(P,n,l,a),{inputs:P});return}let d=t.length===3,c=t[0].dims[u?1:2],o=t[0].dims[u?2:3],r=t[0].dims[u?3:1],i=t[1].dims[2],s=t[1].dims[3],p=l[u?1:2],h=l[u?2:3],m=l[u?3:1],b=u&&i===c&&s===o&&n.pads[0]===0&&n.pads[1]===0;if(b||i===1&&s===1&&n.dilations[0]===1&&n.dilations[1]===1&&n.strides[0]===1&&n.strides[1]===1&&n.pads[0]===0&&n.pads[1]===0){let P=l[0],k,I,L,G=[];if(u){let D=e.kernelCustomData.wT??e.compute(pt(t[1],to),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];if(n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=D),b){let se=c*o*r;k=t[0].reshape([1,P,se]),I=D.reshape([1,se,m]),L=[1,P,m]}else k=t[0].reshape([P,c*o,r]),I=D.reshape([1,r,m]),L=[P,p*h,m];G.push(k),G.push(I)}else k=t[0].reshape([P,r,c*o]),I=t[1].reshape([1,m,r]),L=[P,m,p*h],G.push(I),G.push(k);d&&G.push(t[2]);let ee=L[2],V=G[0].dims[G[0].dims.length-1];ee<8&&V<8?e.compute(zl(G,n,l,L,u,a),{inputs:G}):e.compute(xo(G,n,l,L,u,a),{inputs:G});return}let x=!0,$=e.kernelCustomData.wT??e.compute(pt(t[1],to),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=$);let _=[t[0],$];d&&_.push(t[2]);let S=u?p*h:m,O=u?m:p*h,E=i*s*r;e.compute(a2(_,n,l,S,O,E,d,x,a),{inputs:_})},cg=(e,t)=>{let n=t.format==="NHWC",a=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let u=[0,t.pads[0],0,t.pads[1]],l=[1].concat(t.strides),d=[1].concat(t.dilations),c=[1].concat(t.kernelShape),o=ro({...t,pads:u,strides:l,dilations:d,kernelShape:c},a);Ss(e,a,o,r=>n?[r[0],r[2],r[3]]:[r[0],r[1],r[3]])},pg=(e,t,n)=>{let a=n.format==="NHWC"?"channelsLast":"channelsFirst",u=ro(n,t),l=n.autoPad==="NOTSET"?n.pads:n.autoPad,d=s2(t[0].dims,t[1].dims,n.strides,n.dilations,l,!1,a);e.compute(u2(t,u,d.outShape,[d.filterDepth,d.filterHeight,d.filterWidth],[d.padInfo.front,d.padInfo.top,d.padInfo.left],a))},il=(e,t)=>{if(dg(e.inputs,t),e.inputs[0].dims.length===3)cg(e,t);else if(e.inputs[0].dims.length===5)pg(e,e.inputs,t);else{let n=ro(t,e.inputs);Ss(e,e.inputs,n)}}}),c2,kE=C(()=>{"use strict";oe(),Zt(),ae(),ue(),c2=(e,t,n)=>{let a=e.length>2,u=t.outputShape,l=t.format==="NHWC",d=t.group,c=e[1].dims,o=c[2]/d,r=c[3],i=l?je(o):1,s=l&&r===1&&o>=4,p=s?Math.floor(o/4)*4:Math.floor(o/i)*i,h=o-p,m=l?je(r):1,b=l?r===1?i:m:1,x=R.size(u)/m,$=[Math.ceil(x/64),1,1];ve("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${$}`);let _=["rank","rank"],S=[t.strides[0],t.strides[1]],O=[t.kernelShape[l?1:2],t.kernelShape[l?2:3]],E=[t.dilations[0],t.dilations[1]],P=[O[0]+(t.dilations[0]<=1?0:(t.kernelShape[l?1:2]-1)*(t.dilations[0]-1)),O[1]+(t.dilations[1]<=1?0:(t.kernelShape[l?2:3]-1)*(t.dilations[1]-1))],k=[P[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),P[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],I=[{type:12,data:x},{type:12,data:S},{type:12,data:O},{type:12,data:E},{type:12,data:P},{type:6,data:k},{type:12,data:p},{type:12,data:o},{type:12,data:r},...ie(e[0].dims,e[1].dims)];a&&(I.push(...ie(e[2].dims)),_.push("rank")),I.push(...ie(u));let L=G=>{let ee=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:S.length},{name:"filter_dims",type:"u32",length:O.length},{name:"dilations",type:"u32",length:O.length},{name:"effective_filter_dims",type:"u32",length:P.length},{name:"pads",type:"i32",length:k.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],V=Xe(e[0].dataType),D=l?1:2,se=l?2:3,v=l?3:1,N=M("W",e[1].dataType,e[1].dims.length,b),j=M("Dy",e[0].dataType,e[0].dims.length,i),X=[j,N];a&&X.push(M("bias",e[2].dataType,[u[v]].length,m));let W=Q("result",e[0].dataType,u.length,m),te=()=>{let K="";if(s)i===4?K+=`
        let xValue = ${j.getByOffset("x_offset")};
        let wValue = ${N.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:i===2?K+=`
          dotProd = dotProd + dot(vec4<${V}>(${j.getByOffset("x_offset")}, ${j.getByOffset("x_offset + 1u")}), vec4<${V}>(${N.getByOffset("w_offset")}, ${N.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:i===1&&(K+=`
          dotProd = dotProd + dot(vec4<${V}>(${j.getByOffset("x_offset")}, ${j.getByOffset("x_offset + 1u")}, ${j.getByOffset("x_offset + 2u")}, ${j.getByOffset("x_offset + 3u")}), vec4<${V}>(${N.getByOffset("w_offset")}, ${N.getByOffset("w_offset + 1u")}, ${N.getByOffset("w_offset + 2u")}, ${N.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(K+=`
                  let xValue = ${l?j.getByOffset(`${j.indicesToOffset(`${j.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i}`):j.get("batch","inputChannel","idyR","idyC")};
        `,i===1)K+=`
          let w_offset = ${N.indicesToOffset(`${N.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${N.getByOffset(`w_offset / ${b}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let q=0;q<i;q++)K+=`
            let wValue${q} = ${N.getByOffset(`${N.indicesToOffset(`${N.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${q}, wOutChannel)`)} / ${b}`)};
            dotProd = dotProd + xValue[${q}] * wValue${q};`;return K},F=()=>{if(h===0)return"";if(!s)throw new Error(`packInputAs4 ${s} is not true.`);let K="";if(i===1){K+="dotProd = dotProd";for(let q=0;q<h;q++)K+=`
            + ${j.getByOffset(`x_offset + ${q}`)} * ${N.getByOffset(`w_offset + ${q}`)}`;K+=";"}else if(i===2){if(h!==2)throw new Error(`Invalid inputChannelsRemainder ${h}.`);K+=`
          let xValue = ${j.getByOffset("x_offset")};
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
                var x_offset = ${j.indicesToOffset(`${j.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i};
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
            let value = dotProd${a?` + bias[d1 / ${m}]`:""};
            ${W.setByOffset("global_idx","value")};
          `;return`
    ${G.registerUniforms(ee).declareVariables(...X,W)}
      ${G.mainStart()}
      ${G.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${J}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${i}${b}${m}${s}${h}`,inputDependencies:_},getRunData:()=>({dispatchGroup:{x:$[0],y:$[1],z:$[2]},outputs:[{dims:n?n(u):u,dataType:e[0].dataType}],programUniforms:I}),getShaderSource:L}}}),hg,fg,mg,Os,p2,gg,Es,bg,h2,DE=C(()=>{"use strict";kE(),sn(),yr(),hg=(e,t,n,a,u,l)=>(e-1)*t+n+(a-1)*u+1-l,fg=(e,t,n,a,u)=>{let l=Math.floor(e/2);t==="SAME_UPPER"?(n[a]=l,n[u]=e-l):t==="SAME_LOWER"&&(n[a]=e-l,n[u]=l)},mg=(e,t,n,a,u,l,d,c,o,r)=>{let i=e.length-2,s=r.length===0;o.length<i&&o.push(...Array(i-o.length).fill(0));let p=e[0],h=t[c?3:1]*u;for(let m=0,b=e.length-i-(c?1:0);m<i;++m,++b){let x=e[b],$=s?x*d[m]:r[m],_=hg(x,d[m],l[m],t[b],n[m],$);fg(_,a,l,m,m+i),s&&r.push(d[m]*(x-1)+o[m]+(t[b]-1)*n[m]+1-l[m]-l[m+i])}r.splice(0,0,p),r.splice(c?3:1,0,h)},Os=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((s,p)=>s*p,1)===0){n.length=0;for(let s=2;s<t[1].dims.length;++s)n.push(t[1].dims[s])}let a=e.format==="NHWC";n.splice(0,0,t[1].dims[0]),n.splice(a?3:1,0,t[1].dims[1]);let u=e.pads.slice(),l=e.outputShape.slice(),d=e.outputPadding.slice(),c=t[0].dims,o=e.dilations.slice();if(o.reduce((s,p)=>s+p,0)===0){let s=t[0].dims.length-2;o=new Array(s).fill(1)}let r=e.strides.slice();if(r.reduce((s,p)=>s+p,0)===0){let s=t[0].dims.length-2;r=new Array(s).fill(1)}mg(c,n,o,e.autoPad,e.group,u,r,a,d,l);let i=Object.assign({},e);return Object.assign(i,{kernelShape:n,pads:u,outputPadding:d,outputShape:l,dilations:o,strides:r}),i},p2=e=>{let t=Cl(e),n=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],u=e.dilations,l=e.group??1,d=e.kernelShape,c=e.pads,o=e.strides,r=e.wIsConst(),i=e.outputPadding,s=e.outputShape;return{autoPad:a,format:n,dilations:u,group:l,kernelShape:d,outputPadding:i,outputShape:s,pads:c,strides:o,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},gg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[0];if(n!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let u=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==u))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.reduce((d,c)=>d+c,0)>0&&t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.reduce((d,c)=>d+c,0)>0&&t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.reduce((d,c)=>d+c,0)>0&&t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.outputPadding.length!==l&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${l}D`);if(t.kernelShape.reduce((d,c)=>d+c,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Es=(e,t,n,a)=>{let u=e.kernelCustomData.wT??e.compute(pt(t[1],[2,3,0,1]),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=u);let l=[t[0],u];t.length===3&&l.push(t[2]),e.compute(c2(l,n,a),{inputs:l})},bg=(e,t)=>{let n=t.format==="NHWC",a=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let u=t.kernelShape;(u.length===0||u[0]===0)&&(u=[e.inputs[1].dims[2]]);let l=t.dilations;(l.length===0||l[0]===0)&&(l=[1]);let d=t.strides;(d.length===0||d[0]===0)&&(d=[1]);let c=t.pads;c.length===0&&(c=[0,0]),c=[0,c[0],0,c[1]],d=[1].concat(d),l=[1].concat(l),u=[1].concat(u);let o=t.outputPadding;o=[0].concat(o);let r=Os({...t,pads:c,strides:d,dilations:l,kernelShape:u,outputPadding:o},a);Es(e,a,r,i=>n?[i[0],i[2],i[3]]:[i[0],i[1],i[3]])},h2=(e,t)=>{if(gg(e.inputs,t),e.inputs[0].dims.length===3)bg(e,t);else{let n=Os(t,e.inputs);Es(e,e.inputs,n)}}}),yg,f2,m2,CE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),yg=(e,t,n,a)=>{let u=R.size(t),l=t.length,d=M("input",e,l),c=Q("output",e,l),o=n.dataType===6?n.getInt32Array()[0]:Number(n.getBigInt64Array()[0]),r=R.normalizeAxis(o,l),i=s=>{let p=` i32(${d.indicesGet("inputIndices","uniforms.axis")}) `,h=re("uniforms.input_shape","uniforms.axis",l),m=a.reverse?p+(a.exclusive?" + 1":""):"0",b=a.reverse?h:p+(a.exclusive?"":" + 1");return`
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
                }`};return{name:"CumSum",shaderCache:{hint:a.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:[{type:12,data:u},{type:12,data:r},...ie(t,t)]}),getShaderSource:i}},f2=(e,t)=>{let n=e.inputs[0].dims,a=e.inputs[0].dataType,u=e.inputs[1];e.compute(yg(a,n,u,t),{inputs:[0]})},m2=e=>{let t=e.exclusive===1,n=e.reverse===1;return Ie({exclusive:t,reverse:n})}}),_g,wg,vg,g2,b2,NE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),_g=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},wg=(e,t,n,a)=>{let u=[];u.push(`fn perm(i: ${a.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`);for(let l=0;l<t;++l)u.push(n.indicesSet("a",e[l],`i[${l}]`));return u.push("return a;}"),u.join(`
`)},vg=(e,t)=>{let n,a,u,l,d,c,o=t.format==="NHWC",r=t.blocksize,i=t.mode==="DCR";o?([n,a,u,l]=e.dims,d=i?[n,a,u,r,r,l/r**2]:[n,a,u,l/r**2,r,r],c=i?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([n,a,u,l]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],d=i?[n,r,r,l/r**2,a,u]:[n,l/r**2,r,r,a,u],c=i?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let s=e.reshape(d),p=s.dims.length,h=e.dataType,m=M("a",h,p),b=Q("output",h,p),x=$=>`
  ${$.registerUniform("output_size","u32").declareVariables(m,b)}

  ${wg(c,p,m,b)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",m.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:$=>{let _=o?[n,a*r,u*r,l/r**2]:[n,l/r**2,a*r,u*r],S=R.size(_),O=s.dims,E=R.sortBasedOnPerm(O,c);return{outputs:[{dims:_,dataType:$[0].dataType}],dispatchGroup:{x:Math.ceil(S/64)},programUniforms:[{type:12,data:S},...ie(O,E)]}},getShaderSource:x}},g2=(e,t)=>{_g(e.inputs),e.compute(vg(e.inputs[0],t))},b2=e=>Ie({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Wt,Yn,no,As,or,xg,$g,Tg,Ps,ks,Ds,Ig,Sg,Cs,Og,y2,_2,zE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Wt=256,Yn=512,no=2*Math.PI,As=e=>{let t=[],n=e;for(let a of[4,2,3,5])for(;n%a===0;)t.push(a),n/=a;return n===1?t:void 0},or=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},xg=(e,t,n,a,u)=>{let l=n/e,d=Yn-a,c=r=>`smem[${d}u + base + ${r*t}u]`,o=`  for (var t = local_idx; t < ${l}u; t += ${Wt}u) {
`;o+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,o+=`    var leg: array<vec2<f32>, 5>;
`;for(let r=0;r<e;r++){let i=`${a}u + t + ${r*l}u`;if(r===0)o+=`    leg[0] = smem[${i}];
`;else{let s=u*no*r/(e*t);o+=`    { let a = ${or(s)} * angleUnit; leg[${r}] = cmul(smem[${i}], vec2<f32>(cos(a), sin(a))); }
`}}if(o+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)o+=`    ${c(0)} = leg[0] + leg[1];
    ${c(1)} = leg[0] - leg[1];
`;else if(e===4){let r=u<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";o+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,o+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,o+=`    let oddRot = ${r};
`,o+=`    ${c(0)} = evenSum + oddSum;
    ${c(1)} = evenDiff + oddRot;
`,o+=`    ${c(2)} = evenSum - oddSum;
    ${c(3)} = evenDiff - oddRot;
`}else for(let r=0;r<e;r++){let i=["leg[0]"];for(let s=1;s<e;s++){let p=u*no*(s*r)/e,h=or(Math.cos(p)),m=or(Math.sin(p));i.push(`vec2<f32>(leg[${s}].x*${h} - leg[${s}].y*${m}, leg[${s}].x*${m} + leg[${s}].y*${h})`)}o+=`    ${c(r)} = ${i.join(" + ")};
`}return`${o}  }
  workgroupBarrier();
`},$g=(e,t,n)=>{let a="",u=1,l=0;for(let d of e)a+=xg(d,u,t,l,n),u*=d,l=Yn-l;return{code:a,resultOffset:l}},Tg=(e,t,n,a,u)=>{let l=e.dims,d=l.length,c=l[d-1],o=l[t],r=n&&a?(o-1)*2:o;u!==void 0&&(r=u);let i=n&&a?1:2,s=a&&!n?Math.floor(r/2)+1:r,p=l.slice();p[t]=s,p[d-1]=i;let h=1;for(let b=t+1;b<d-1;b++)h*=l[b];let m=R.size(l)/c/o;return{dataType:e.dataType,outputDims:p,length:r,signalLength:o,inner:h,batch:m,inputComponents:c,outputComponents:i,outputLength:s,inverse:n,onesided:a}},Ps=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),ks=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],Ds=(e,t,n)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,n),Ig=e=>{let{dataType:t,length:n,inputComponents:a,outputComponents:u,inverse:l,onesided:d}=e,c=Ke(t),o=l?1:-1,r=l?1/n:1,i=As(n),s=p=>{let h=M("x",t,[1]),m=Q("y",t,[1]),b=E=>{let P=`inBase + (${E}) * uniforms.inner * ${a}u`,k=`f32(${h.getByOffset(P)})`,I=a===2?`f32(${h.getByOffset(`${P} + 1u`)})`:"0.0";return`vec2<f32>(${k}, ${I})`},x;if(l&&d){let E=Math.floor(n/2)+1,P=n%2===0?`select(provided, provided - 1u, provided == ${E}u)`:"provided";x=`
    let provided = min(uniforms.signalLength, ${E}u);
    for (var i = local_idx; i < ${n}u; i += ${Wt}u) {
      if (i < provided) { smem[i] = ${b("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${P}; k += ${Wt}u) {
      let h = smem[k];
      smem[${n}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else x=`
    let loadCount = min(uniforms.signalLength, ${n}u);
    for (var i = local_idx; i < ${n}u; i += ${Wt}u) {
      if (i < loadCount) { smem[i] = ${b("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:$,resultOffset:_}=$g(i,n,o),S=r===1?`smem[${_}u + i]`:`smem[${_}u + i] * ${or(r)}`,O=u===2?m.setByOffset("off + 1u",`${c}(v.y)`):"";return`
  ${Ds(p,h,m)}
  var<workgroup> smem: array<vec2<f32>, ${2*Yn}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${p.mainStart(Wt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${a}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${u}u;
    ${x}
${$}    for (var i = local_idx; i < uniforms.outputLength; i += ${Wt}u) {
      let v = ${S};
      let off = outBase + i * uniforms.inner * ${u}u;
      ${m.setByOffset("off",`${c}(v.x)`)}
      ${O}
    }
  }`};return{name:"DFT",shaderCache:{hint:Ps(e,"fft"),inputDependencies:["type"]},getShaderSource:s,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:ks(e),dispatchGroup:{x:e.batch}})}},Sg=e=>{let{dataType:t,length:n,inputComponents:a,outputComponents:u,inverse:l,onesided:d}=e,c=Ke(t),o=l?1:-1,r=l?1/n:1,i=s=>{let p=M("x",t,[1]),h=Q("y",t,[1]),m=S=>{let O=`inBase + (${S}) * uniforms.inner * ${a}u`,E=`f32(${p.getByOffset(O)})`,P=a===2?`f32(${p.getByOffset(`${O} + 1u`)})`:"0.0";return`vec2<f32>(${E}, ${P})`},b=l&&d?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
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
      let angle = ${or(o*no)} * f32(knMod) / ${or(n)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${n}u) { knMod -= ${n}u; }`,$=u===2?h.setByOffset("off + 1u",`${c}(v.y)`):"",_=r===1?"acc":`acc * ${or(r)}`;return`
  ${Ds(s,p,h)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${b}
  ${s.mainStart(Wt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${a}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${u}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${Wt}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${n}u; n++) {${x}
      }
      let v = ${_};
      let off = outBase + k * uniforms.inner * ${u}u;
      ${h.setByOffset("off",`${c}(v.x)`)}
      ${$}
    }
  }`};return{name:"DFT",shaderCache:{hint:Ps(e,"direct"),inputDependencies:["type"]},getShaderSource:i,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:ks(e),dispatchGroup:{x:e.batch}})}},Cs=e=>{if(!e||e.dataType===0)return;if(R.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},Og=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let n=t[t.length-1];if(n!==1&&n!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},y2=(e,t)=>{Og(e.inputs);let n=e.inputs[0],a=n.dims.length,u=t.inverse!==0,l=t.onesided!==0,d=Cs(e.inputs[1]);if(d!==void 0&&d<=0)throw new Error("dft_length must be greater than zero.");let c=R.normalizeAxis(Cs(e.inputs[2])??t.axis,a);if(c===a-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(u&&l&&n.dims[a-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let o=Tg(n,c,u,l,d);if(o.length<=0)throw new Error(`Invalid DFT length: ${o.length}`);let r=o.length<=Yn&&As(o.length)!==void 0?Ig(o):Sg(o);e.compute(r,{inputs:[0]})},_2=e=>Ie({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),io,Jn,Ns,Eg,Ag,Pg,kg,zs,Dg,w2,v2,RE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),io="[a-zA-Z]|\\.\\.\\.",Jn="("+io+")+",Ns="^"+Jn+"$",Eg="("+Jn+",)*"+Jn,Ag="^"+Eg+"$",Pg=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let n=this.symbolToIndices.get(e);n===void 0?n=[t]:n.push(t),this.symbolToIndices.set(e,n)}},kg=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[n,a]=t.includes("->")?t.split("->",2):[t,""];if(!n.match(RegExp(Ag)))throw new Error("Invalid LHS term");if(n.split(",").forEach((u,l)=>{let d=e[l].dims.slice();if(!u.match(RegExp(Ns)))throw new Error("Invalid LHS term");let c=this.processTerm(u,!0,d,l);this.lhs.push(c)}),a==="")a+=[...this.symbolToInfo.entries()].filter(([u,l])=>l.count===1||u==="...").map(([u])=>u).join("");else if(!a.match(RegExp(Jn)))throw new Error("Invalid RHS");a.match(RegExp(io,"g"))?.forEach(u=>{if(u==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let l=this.symbolToInfo.get(u);if(l===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(l.dimValue)}}),this.rhs=this.processTerm(a,!1,this.outputDims)}addSymbol(e,t,n){let a=this.symbolToInfo.get(e);if(a!==void 0){if(a.dimValue!==t&&a.count!==1)throw new Error("Dimension mismatch");a.count++,a.inputIndices.push(n)}else a={count:1,dimValue:t,inputIndices:[n]};this.symbolToInfo.set(e,a)}processTerm(e,t,n,a=-1){let u=n.length,l=!1,d=[],c=0;if(!e.match(RegExp(Ns))&&!t&&e!=="")throw new Error("Invalid LHS term");let o=e.match(RegExp(io,"g")),r=new Pg(a);return o?.forEach((i,s)=>{if(i==="..."){if(l)throw new Error("Only one ellipsis is allowed per input term");l=!0;let p=u-o.length+1;if(p<0)throw new Error("Ellipsis out of bounds");if(d=n.slice(c,c+p),this.hasEllipsis){if(this.ellipsisDims.length!==d.length||this.ellipsisDims.toString()!==d.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=d;else throw new Error("Ellipsis must be specified in the LHS");for(let h=0;h<d.length;h++){let m=String.fromCharCode(48+h);r.addSymbol(m,s+h),this.addSymbol(m,n[c++],a)}}else r.addSymbol(i,s+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(i,n[c++],a)}),r}},zs=e=>e+"_max",Dg=(e,t,n,a)=>{let u=e.map(r=>r.length).map((r,i)=>M(`input${i}`,t,r)),l=R.size(a),d=Q("output",t,a.length),c=[...n.symbolToInfo.keys()].filter(r=>!n.rhs.symbolToIndices.has(r)),o=r=>{let i=[],s="var prod = 1.0;",p="var sum = 0.0;",h="sum += prod;",m=[],b=[],x=[],$=[],_=n.symbolToInfo.size===n.rhs.symbolToIndices.size;n.symbolToInfo.forEach((O,E)=>{if(n.rhs.symbolToIndices.has(E)){let P=n.rhs.symbolToIndices.get(E)?.[0];P!==void 0&&n.lhs.forEach((k,I)=>{if(O.inputIndices.includes(I)){let L=k.symbolToIndices.get(E);if(L===void 0)throw new Error("Invalid symbol error");L.forEach(G=>{i.push(`${u[I].indicesSet(`input${I}Indices`,G,d.indicesGet("outputIndices",P))}`)})}})}else n.lhs.forEach((P,k)=>{if(O.inputIndices.includes(k)){let I=P.symbolToIndices.get(E);if(I===void 0)throw new Error("Invalid symbol error");I.forEach(L=>{m.push(`${u[k].indicesSet(`input${k}Indices`,L,`${E}`)}`)}),$.push(`prod *= ${u[k].getByIndices(`input${k}Indices`)};`)}}),b.push(`for(var ${E}: u32 = 0; ${E} < uniforms.${zs(E)}; ${E}++) {`),x.push("}")});let S=_?[...i,`let sum = ${u.map((O,E)=>O.getByIndices(`input${E}Indices`)).join(" * ")};`]:[...i,p,...b,...m,s,...$,h,...x];return`
            ${r.registerUniforms(c.map(O=>({name:`${zs(O)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...u,d)}

            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${d.offsetToIndices("global_idx")};
            ${u.map((O,E)=>`var input${E}Indices: ${u[E].type.indices};`).join(`
`)}
            ${S.join(`
`)};
            ${d.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:n.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let r=c.filter(s=>n.symbolToInfo.has(s)).map(s=>({type:12,data:n.symbolToInfo.get(s)?.dimValue||0}));r.push({type:12,data:l});let i=e.map((s,p)=>[...ie(s)]).reduce((s,p)=>s.concat(p),r);return i.push(...ie(a)),{outputs:[{dims:a,dataType:t}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:i}},getShaderSource:o}},w2=(e,t)=>{let n=new kg(e.inputs,t.equation),a=n.outputDims,u=e.inputs.map((l,d)=>l.dims);e.compute(Dg(u,e.inputs[0].dataType,n,a))},v2=e=>{let t=e.equation.replace(/\s+/g,"");return Ie({equation:t})}}),Cg,Rs,Ng,zg,x2,ME=C(()=>{"use strict";oe(),ae(),ue(),Cg=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),a=n.length<t.length?0:n.length-t.length,u=t.length<n.length?0:t.length-n.length;for(;a<n.length&&u<t.length;++a,++u)if(n[a]!==t[u]&&n[a]!==1&&t[u]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Rs=(e,t)=>{let n=e.length-t.length,a=[];for(let u=0;u<n;++u)a.push(e[u]);for(let u=0;u<t.length;++u)a.push(t[u]===1?e[u+n]:t[u]);return a},Ng=(e,t)=>e.length>t.length?Rs(e,t):Rs(t,e),zg=e=>{let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),a=Ng(t,n),u=e[0].dataType,l=u===9||R.size(t)===1,d=u===9||t.length>0&&t[t.length-1]%4===0?4:1,c=l||a.length>0&&a[a.length-1]%4===0?4:1,o=Math.ceil(R.size(a)/c),r=s=>{let p=M("input",u,t.length,d),h=Q("output",u,a.length,c),m;if(u===9){let b=(x,$,_="")=>`
          let outputIndices${$} = ${h.offsetToIndices(`outputOffset + ${$}u`)};
          let offset${$} = ${p.broadcastedIndicesToOffset(`outputIndices${$}`,h)};
          let index${$} = offset${$} / 4u;
          let component${$} = offset${$} % 4u;
          ${x}[${$}] = ${_}(${p.getByOffset(`index${$}`)}[component${$}]);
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
    ${m}`},i=[{type:12,data:o},...ie(t,a)];return{name:"Expand",shaderCache:{hint:`${a.length};${d}${c}`,inputDependencies:["rank"]},getShaderSource:r,getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:i})}},x2=e=>{Cg(e.inputs),e.compute(zg(e.inputs),{inputs:[0]})}}),Rg,$2,BE=C(()=>{"use strict";oe(),ae(),ue(),Dl(),Rg=e=>{let t=e[0].dataType,n=R.size(e[0].dims),a=R.size(e[1].dims),u=a%4===0,l=d=>{let c=M("x",t,[1],4),o=M("bias",t,[1],4),r=Q("y",t,[1],4),i=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],s=h=>`
      let bias${h}_offset: u32 = (global_idx * 4 + ${h}) % uniforms.bias_size;
      let bias${h} = ${o.getByOffset(`bias${h}_offset / 4`)}[bias${h}_offset % 4];`,p=u?`
      let bias = ${o.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${s(0)}${s(1)}${s(2)}${s(3)}
      let bias = ${c.type.value}(bias0, bias1, bias2, bias3);`;return`${d.registerUniforms(i).declareVariables(c,o,r)}

    ${Qu(Ke(t))}

    ${d.mainStart(Tn)}
      ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${c.getByOffset("global_idx")};
      ${p}
      let x_in = x + bias;
      ${r.setByOffset("global_idx",el("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${u}`,inputDependencies:["type","type"]},getShaderSource:l,getRunData:d=>({outputs:[{dims:d[0].dims,dataType:d[0].dataType}],programUniforms:[{type:12,data:Math.ceil(n/4)},{type:12,data:a}],dispatchGroup:{x:Math.ceil(n/Tn/4)}})}},$2=e=>{e.inputs.length<2||R.size(e.inputs[1].dims)===0?jv(e):e.compute(Rg(e.inputs))}}),Mg,Bg,T2,I2,FE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Mg=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Bg=(e,t)=>{let n=e[0].dims,a=e[1].dims,u=n.length,l=R.normalizeAxis(t.axis,u),d=n.slice(0);d.splice(l,1,...a);let c=n[l],o=e[0].dataType===9?4:1,r=Math.ceil(R.size(d)/o),i=[{type:12,data:r},{type:6,data:c},{type:12,data:l},...ie(e[0].dims,e[1].dims,d)],s=p=>{let h=M("data",e[0].dataType,e[0].dims.length,o),m=M("inputIndices",e[1].dataType,e[1].dims.length),b=Q("output",e[0].dataType,d.length,o),x=_=>{let S=a.length,O=`var indicesIndices${_}  = ${m.type.indices}(0);`;for(let E=0;E<S;E++)O+=`${S>1?`indicesIndices${_}[${E}]`:`indicesIndices${_}`} = ${d.length>1?`outputIndices${_}[uniforms.axis + ${E}]`:`outputIndices${_}`};`;O+=`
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
        let outputOffset = global_idx * ${o};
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
      ${p.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(h,m,b)}
      ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${$}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:i}),getShaderSource:s}},T2=e=>Ie({axis:e.axis}),I2=(e,t)=>{let n=e.inputs;Mg(n),e.compute(Bg(e.inputs,t))}}),Fg,S2,O2,LE=C(()=>{"use strict";oe(),ae(),ue(),Fg=(e,t,n,a,u,l,d,c,o)=>{let r=[{type:12,data:l},{type:12,data:a},{type:12,data:u},{type:12,data:n},{type:12,data:d},{type:12,data:c},{type:12,data:o}],i=[l];r.push(...ie(t.dims,i));let s=p=>{let h=M("indices_data",t.dataType,t.dims.length),m=Q("input_slice_offsets_data",12,1,1),b=[h,m],x=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:u.length},{name:"sizes_from_slice_dims_data",type:"u32",length:n.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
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
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${u.length}_${n.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:r}),getShaderSource:s},{inputs:[t],outputs:[-1]})[0]},S2=(e,t)=>{let n=e.inputs,a=n[0].dims,u=n[0].dataType,l=n[1].dims,d=l[l.length-1],c=R.sizeToDimension(l,l.length-1),o=R.sizeFromDimension(a,t.batchDims+d),r=R.sizeToDimension(a,t.batchDims),i=R.sizeFromDimension(a,t.batchDims),s=c/r,p=new Array(d),h=o;for(let O=0;O<d;++O)p[d-1-O]=h,h*=a[t.batchDims+d-1-O];let m=Fg(e,n[1],p,t.batchDims,a,c,s,i,d),b=t.batchDims+d;if(b>a.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let x=l.slice(0,-1).concat(a.slice(b)),$=R.size(x),_=[{type:12,data:$},{type:12,data:o},...ie(n[0].dims,m.dims,x)],S=O=>{let E=M("data",n[0].dataType,n[0].dims.length),P=M("slice_offsets",12,m.dims.length),k=Q("output",n[0].dataType,x.length);return`
          ${O.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(E,P,k)}
            ${O.mainStart()}
            ${O.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:u}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:_}),getShaderSource:S},{inputs:[n[0],m]})},O2=e=>({batchDims:e.batch_dims,cacheKey:""})}),Lg,jg,E2,A2,jE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Lg=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let n=R.normalizeAxis(t.quantizeAxis,e[0].dims.length),a=t.blockSize,u=e[0],l=e[2],d=e.length===4?e[3]:void 0;if(l.dims.length!==u.dims.length||!u.dims.map((c,o)=>o===n?Math.ceil(c/a)===l.dims[o]:c===l.dims[o]).reduce((c,o)=>c&&o,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(d){if(d.dataType!==u.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(d.dims.length!==l.dims.length||!d.dims.map((c,o)=>c===l.dims[o]).reduce((c,o)=>c&&o,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},jg=(e,t)=>{let n=e[0].dims,a=e[1].dims,u=n.length,l=R.normalizeAxis(t.gatherAxis,u),d=R.normalizeAxis(t.quantizeAxis,u),c=n.slice(0);c.splice(l,1,...a);let o=R.size(c),r=e[2].dataType,i=e[0].dataType===22,s=[{type:12,data:o},{type:12,data:d},{type:12,data:l},{type:12,data:t.blockSize},...ie(...e.map((h,m)=>h.dims),c)],p=h=>{let m=M("data",e[0].dataType,e[0].dims.length),b=M("inputIndices",e[1].dataType,e[1].dims.length),x=M("scales",e[2].dataType,e[2].dims.length),$=e.length>3?M("zeroPoint",e[3].dataType,e[3].dims.length):void 0,_=Q("output",r,c.length),S=[m,b,x];$&&S.push($);let O=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${h.registerUniforms(O).declareVariables(...S,_)}
        ${h.mainStart()}
        let output_indices = ${_.offsetToIndices("global_idx")};
        var indices_indices = ${b.type.indices}(0);
        ${a.length>1?`
          for (var i: u32 = 0; i < ${a.length}; i++) {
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
        for (var i = uniforms.gather_axis + 1; i < ${c.length}; i++) {
          let index = ${_.indicesGet("output_indices",`i + ${a.length} - 1`)};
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
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((h,m)=>m!==1).map(h=>h.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(h,m)=>"rank")},getRunData:()=>({outputs:[{dims:c,dataType:r}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:s}),getShaderSource:p}},E2=(e,t)=>{let n=e.inputs;Lg(n,t),e.compute(jg(e.inputs,t))},A2=e=>Ie({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Ug,Vg,P2,k2,UE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Ug=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Vg=(e,t)=>{let n=e[0].dims,a=e[0].dataType,u=n.length,l=e[1].dims,d=e[1].dataType,c=R.normalizeAxis(t.axis,u),o=n[c],r=l.slice(0),i=R.size(r),s=M("input",a,u),p=M("indicesInput",d,l.length),h=Q("output",a,r.length),m=[{type:12,data:i},{type:6,data:o},{type:12,data:c}];return m.push(...ie(n,l,r)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:m}),getShaderSource:b=>`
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
  }`}},P2=e=>Ie({axis:e.axis}),k2=(e,t)=>{let n=e.inputs;Ug(n),e.compute(Vg(e.inputs,t))}}),qg,Gg,D2,C2,VE=C(()=>{"use strict";oe(),ae(),ue(),qg=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Gg=(e,t)=>{let n=e[0].dims.slice(),a=e[1].dims.slice(),[u,l,d]=O1.getShapeOfGemmResult(n,t.transA,a,t.transB,e.length===3?e[2].dims:void 0),c=[u,l];if(!c)throw new Error("Can't use gemm on the given tensors");let o=16,r=Math.ceil(l/o),i=Math.ceil(u/o),s=!0,p=R.size(c),h=[{type:12,data:s?r:p},{type:12,data:u},{type:12,data:l},{type:12,data:d},{type:1,data:t.alpha},{type:1,data:t.beta}],m=["type","type"];e.length===3&&(h.push(...ie(e[2].dims)),m.push("rank")),h.push(...ie(c));let b=$=>{let _="";t.transA&&t.transB?_="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?_="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?_="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(_="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let S=t.alpha===1?"":"value *= uniforms.alpha;",O=M("a",e[0].dataType,e[0].dims),E=M("b",e[1].dataType,e[1].dims),P=O.type.value,k=null,I=[O,E];e.length===3&&(k=M("c",e[2].dataType,e[2].dims.length),I.push(k));let L=Q("output",e[0].dataType,c.length);I.push(L);let G=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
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
    ${k!=null?`let cOffset = ${k.broadcastedIndicesToOffset("vec2(m, n)",L)}; value += ${P}(uniforms.beta) * ${k.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},x=$=>{let _=M("a",e[0].dataType,e[0].dims),S=M("b",e[1].dataType,e[1].dims),O=null,E=[_,S];e.length===3&&(O=M("c",e[2].dataType,e[2].dims.length),E.push(O));let P=Q("output",e[0].dataType,c.length);E.push(P);let k=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],I="",L="";t.transA&&t.transB?(L=`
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
      `,I="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(L=`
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
      `,I="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(L=`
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
      `,I="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(L=`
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
  var<workgroup> tile_a: array<array<${_.type.storage}, ${o}>, ${o}>;
  var<workgroup> tile_b: array<array<${S.type.storage}, ${o}>, ${o}>;
  ${$.mainStart([o,o,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${o};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${o};
    let num_tiles = (uniforms.K - 1) / ${o} + 1;
    var k_start = 0u;
    var value = ${P.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${L}
      k_start = k_start + ${o};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${o}; k++) {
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
  }`};return s?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:r*i},programUniforms:h}),getShaderSource:x}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:h}),getShaderSource:b}},D2=e=>{let t=e.transA,n=e.transB,a=e.alpha,u=e.beta;return{transA:t,transB:n,alpha:a,beta:u,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},C2=(e,t)=>{qg(e.inputs),e.compute(Gg(e.inputs,t))}}),Rt,Ht,Pr,kr,Wg,Hg,Kg,Xg,Zg,Yg,Jg,Qg,N2,z2,qE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),[Rt,Ht,Pr,kr]=[0,1,2,3],Wg=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Hg=`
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
`,Kg=e=>`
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
`,Xg=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Zg=e=>`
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
`,Yg=(e,t,n)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Rt}] = batch;
     indices[${Ht}] = channel;`+(()=>{switch(n.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Pr}] = u32(r);
            indices[${kr}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Pr}] = u32(clamp(r, 0, H - 1));
          indices[${kr}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Pr}] = gs_reflect(r, border[1], border[3]);
          indices[${kr}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${n.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Jg=(e,t,n)=>(()=>{switch(n.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Rt}], indices[${Ht}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Rt}], indices[${Ht}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Rt}], indices[${Ht}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Rt}], indices[${Ht}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Rt}], indices[${Ht}], border);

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
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Rt}], indices[${Ht}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${n.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Qg=(e,t)=>{let n=M("x",e[0].dataType,e[0].dims.length),a=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],u=M("grid",e[1].dataType,a.length,2),l=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(l=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Rt,Ht,Pr,kr]=[0,3,1,2]);let d=Q("output",e[0].dataType,l.length),c=n.type.value,o=R.size(l),r=[{type:12,data:o},...ie(e[0].dims,a,l)],i=s=>`
  ${s.registerUniform("output_size","u32").declareVariables(n,u,d)}
  ${Hg}
  ${Kg(c)}
  ${Xg(t)}
  ${Zg(t)}
  ${Yg(n,c,t)}

  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Pr}]);
      let W_in = i32(uniforms.x_shape[${kr}]);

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
      var grid_indices = vec3<u32>(indices[${Rt}], indices[${Pr}], indices[${kr}]);
      let nxy = ${u.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Jg(d,c,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:s=>{let p=R.size(l);return{outputs:[{dims:l,dataType:s[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:r}},getShaderSource:i}},N2=(e,t)=>{Wg(e.inputs),e.compute(Qg(e.inputs,t))},z2=e=>Ie({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),rt,eb,R2,Ms,tb,di,M2,B2=C(()=>{"use strict";oe(),ae(),Ue(),El(),kl(),ue(),yr(),rt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,eb=(e,t)=>{let n=e[0],a=rt(e,1),u=rt(e,2),l=rt(e,3),d=rt(e,4),c=rt(e,5),o=rt(e,6),r=rt(e,7);if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let i=n.dims[0],s=n.dims[1],p=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],h=s,m=0,b=0,x=Math.floor(p/t.numHeads);if(o&&r&&R.size(o.dims)&&R.size(r.dims)){if(o.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(o.dims[0]!==i||o.dims[1]!==t.numHeads||o.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(r.dims[0]!==i||r.dims[1]!==t.numHeads||r.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(o.dims[2]!==r.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(r.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');m=o.dims[2],b=o.dims[2]}else if(o&&R.size(o.dims)||r&&R.size(r.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $;if(a&&R.size(a.dims)>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(a.dims[2]!==n.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');$=2,h=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(u)throw new Error('Expect "value" be none when "key" has packed kv format.');$=5,h=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');$=0,h=a.dims[2]}}else{if(n.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(n.dims[2]!==t.numHeads||n.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}if(l&&R.size(l.dims)>0){if(l.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(a&&a.dims.length===5&&a.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let _=m+h,S=0;if(d&&R.size(d.dims)>0){S=8;let k=d.dims;throw k.length===1?k[0]===i?S=1:k[0]===3*i+2&&(S=3):k.length===2&&k[0]===i&&k[1]===_&&(S=5),S===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let O=!1,E=p;if(u&&R.size(u.dims)>0){if(u.dims.length!==3&&u.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==u.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(u.dims.length===3){if(h!==u.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');E=u.dims[2]}else{if(h!==u.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');E=u.dims[1]*u.dims[3],O=!0}}let P=!1;if(d&&R.size(d.dims)>0)throw new Error("Key padding mask is not supported");if(c&&R.size(c.dims)>0){if(c.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(c.dims[0]!==i||c.dims[1]!==t.numHeads||c.dims[2]!==s||c.dims[3]!==_)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:i,sequenceLength:s,pastSequenceLength:m,kvSequenceLength:h,totalSequenceLength:_,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:p,vHiddenSize:E,headSize:x,vHeadSize:Math.floor(E/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:S,scale:t.scale,broadcastResPosBias:P,passPastInKv:O,qkvFormat:$}},R2=e=>Ie({...e}),Ms=Ie({perm:[0,2,1,3]}),tb=(e,t,n,a,u,l,d)=>{let c=[a,u,l],o=R.size(c),r=[{type:12,data:o},{type:12,data:d},{type:12,data:l}],i=s=>{let p=Q("qkv_with_bias",t.dataType,c),h=M("qkv",t.dataType,c),m=M("bias",n.dataType,c),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${s.registerUniforms(b).declareVariables(h,m,p)}
  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:c,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:r}),getShaderSource:i},{inputs:[t,n],outputs:[-1]})[0]},di=(e,t,n,a,u,l,d,c)=>{let o=l;if(d&&R.size(d.dims)>0){if(a===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return o=tb(e,l,d,t,a,n*u,c),o=o.reshape([t,a,n,u]),n===1||a===1?o:e.compute(pt(o,Ms.perm),{inputs:[o],outputs:[-1]})[0]}else return l.dims.length===3&&(o=l.reshape([t,a,n,u])),n===1||a===1?o:e.compute(pt(o,Ms.perm),{inputs:[o],outputs:[-1]})[0]},M2=(e,t)=>{let n=eb(e.inputs,t),a=e.inputs[0],u=rt(e.inputs,1),l=rt(e.inputs,2),d=rt(e.inputs,3),c=rt(e.inputs,4),o=rt(e.inputs,5),r=rt(e.inputs,6),i=rt(e.inputs,7);if(a.dims.length===5)throw new Error("Packed QKV is not implemented");if(u?.dims.length===5)throw new Error("Packed KV is not implemented");let s=u&&l&&u.dims.length===4&&l.dims.length===4,p=di(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,a,d,0);if(s)return _i(e,p,u,l,c,void 0,r,i,o,n);if(!u||!l)throw new Error("key and value must be provided");let h=di(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.headSize,u,d,n.hiddenSize),m=di(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.vHeadSize,l,d,2*n.hiddenSize);_i(e,p,h,m,c,void 0,r,i,o,n)}}),rb,nb,ib,ob,ol,F2,L2,j2=C(()=>{"use strict";oe(),ae(),Ue(),ue(),rb=e=>{if(!e||e.length<1)throw new Error("too few inputs")},nb=(e,t)=>{let n=[],a=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(u=>n.push(Number(u))),a=n.length),Ie({numOutputs:a,axis:t.axis,splitSizes:n})},ib=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${re("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,ob=e=>{let t=e.length,n=[];for(let a=0;a<t;++a){let u=e[a].setByIndices("indices","input[global_idx]");t===1?n.push(u):a===0?n.push(`if (output_number == ${a}u) { ${u} }`):a===t-1?n.push(`else { ${u} }`):n.push(`else if (output_number == ${a}) { ${u} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${n.join(`
`)}
      }`},ol=(e,t)=>{let n=e[0].dims,a=R.size(n),u=e[0].dataType,l=R.normalizeAxis(t.axis,n.length),d=new Array(t.numOutputs),c=M("input",u,n.length),o=new Array(t.numOutputs),r=[],i=[],s=0,p=[{type:12,data:a}];for(let m=0;m<t.numOutputs;m++){s+=t.splitSizes[m],o[m]=s;let b=n.slice();b[l]=t.splitSizes[m],i.push(b),d[m]=Q(`output${m}`,u,b.length),r.push({dims:i[m],dataType:e[0].dataType})}p.push({type:12,data:o},...ie(n,...i));let h=m=>`
  ${m.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",o.length).declareVariables(c,...d)}
  ${ib(o.length)}
  ${ob(d)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${c.offsetToIndices("global_idx")};
    var index = ${c.indicesGet("indices",l)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${re("uniforms.size_in_split_axis","output_number - 1u",o.length)};
      ${c.indicesSet("indices",l,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:h,getRunData:()=>({outputs:r,dispatchGroup:{x:Math.ceil(a/64)},programUniforms:p})}},F2=(e,t)=>{rb(e.inputs);let n=e.inputs.length===1?t:nb(e.inputs,t);e.compute(ol(e.inputs,n),{inputs:[0]})},L2=e=>{let t=e.axis,n=e.splitSizes,a=e.numOutputs<0?n.length:e.numOutputs;if(a!==n.length)throw new Error("numOutputs and splitSizes length must be equal");return Ie({axis:t,numOutputs:a,splitSizes:n})}}),ab,$o,U2,V2=C(()=>{"use strict";oe(),ae(),Ue(),ue(),ab=(e,t)=>{let[n,a,u,l]=e,{numHeads:d,rotaryEmbeddingDim:c}=t;if(n.dims.length!==3&&n.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${n.dims.length}`);if(!R.areEqual(a.dims,[])&&!R.areEqual(a.dims,[1])&&a.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${a.dims.length}`);if(u.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${u.dims.length}`);if(l.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${l.dims.length}`);if(!R.areEqual(u.dims,l.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(c>0&&d===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let o=n.dims[0],r=n.dims[n.dims.length-2],i=u.dims[0],s=R.sizeFromDimension(n.dims,1)/r,p=c===0?u.dims[1]*2:s/d;if(c>p)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(a.dims.length===2){if(o!==a.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${a.dims[0]}`);if(r!==a.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${a.dims[1]}`)}if(r>i)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(p/2!==u.dims[1]&&c/2!==u.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${u.dims[1]}`)},$o=(e,t)=>{let{interleaved:n,numHeads:a,rotaryEmbeddingDim:u,scale:l}=t,d=e[0].dims[0],c=R.sizeFromDimension(e[0].dims,1),o=e[0].dims[e[0].dims.length-2],r=c/o,i=e[2].dims[1],s=u===0?i*2:r/a,p=new Array(d,o,r/s,s-i),h=R.computeStrides(p),m=[{type:1,data:l},{type:12,data:p},{type:12,data:h},...e[0].dims.length===3?new Array({type:12,data:[c,r,s,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[c,s,o*s,1]}):[],...ie(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=x=>{let $=M("input",e[0].dataType,e[0].dims.length),_=M("position_ids",e[1].dataType,e[1].dims.length),S=M("cos_cache",e[2].dataType,e[2].dims.length),O=M("sin_cache",e[3].dataType,e[3].dims.length),E=Q("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:p.length},{name:"global_strides",type:"u32",length:h.length},{name:"input_output_strides",type:"u32",length:h.length}]),`
        ${x.declareVariables($,_,S,O,E)}

        ${x.mainStart(Tn)}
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
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Ie({interleaved:n}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(R.size(p)/Tn)},programUniforms:m})}},U2=(e,t)=>{ab(e.inputs,t),e.compute($o(e.inputs,t))}}),sb,ub,Bs,lb,q2,GE=C(()=>{"use strict";Ue(),oe(),kl(),B2(),j2(),yr(),V2(),ue(),sb=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let n=e[0],a=e[1],u=e[2],l=e[3],d=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let c=!1,o=n.dims[0],r=n.dims[1],i=n.dims.length===3?c?n.dims[2]/3:n.dims[2]:t.numHeads*n.dims[4],s=r,p=0,h=!a||a.dims.length===0,m=Math.floor(h?i/(t.numHeads+2*t.kvNumHeads):i/t.numHeads);h&&(i=m*t.numHeads);let b=l&&l.dims.length!==0,x=d&&d.dims.length!==0;if(b&&l.dims.length===4&&l.dims[0]===o&&l.dims[1]!==t.kvNumHeads&&l.dims[2]===t.kvNumHeads&&l.dims[3]===m)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&x){if(l.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');p=l.dims[2]}else if(b||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $=1;if(a&&a.dims.length>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(n.dims[2]%a.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');s=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==m)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(u)throw new Error('Expect "value" be none when "key" has packed kv format.');s=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==m)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');s=a.dims[2]}}else{if(n.dims.length!==3&&n.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(n.dims.length===5&&(n.dims[2]!==t.numHeads||n.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}let _=0,S=!1,O=t.kvNumHeads?m*t.kvNumHeads:i;if(u&&u.dims.length>0){if(u.dims.length!==3&&u.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==u.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(u.dims.length===3){if(s!==u.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');O=u.dims[2]}else{if(s!==u.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');O=u.dims[1]*u.dims[3],S=!0}}let E=e.length>4?e[5]:void 0;if(E){if(E.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let P=E.dims.reduce((k,I)=>k*I,1);if(P!==o)throw new Error(`seqlens_k must have batch_size (${o}) elements, got ${P}.`);for(let k=0;k<E.dims.length;k++)if(E.dims[k]!==1&&E.dims[k]!==o)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${o}), got dims[${k}] = ${E.dims[k]}.`)}return{batchSize:o,sequenceLength:r,pastSequenceLength:p,kvSequenceLength:s,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:i,vHiddenSize:O,headSize:m,vHeadSize:Math.floor(O/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:S,qkvFormat:$}},ub=Ie({perm:[0,2,1,3]}),Bs=(e,t,n)=>{let a=t,u=n.kvNumHeads;return t.dims.length===3&&n.kvSequenceLength!==0&&(a=t.reshape([n.batchSize,n.kvSequenceLength,u,n.headSize]),a=e.compute(pt(a,ub.perm),{inputs:[a],outputs:[-1]})[0]),a},lb=(e,t,n,a)=>{let u=7,l=["type","type"],d=[e*t],c=e*t,o=[{type:12,data:c},{type:12,data:t},{type:12,data:e}],r=i=>{let s=M("seq_lens",n.dataType,n.dims),p=M("total_seq_lens",a.dataType,a.dims),h=Q("pos_ids",u,d),m=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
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
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:d,dataType:u}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:o}),getShaderSource:r}},q2=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let n=sb(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let a=e.inputs[0],u=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,l=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,d=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,c=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,o=e.inputs.length>4?e.inputs[5]:void 0,r=e.inputs.length>5?e.inputs[6]:void 0,i=n.kvNumHeads?n.kvNumHeads:n.numHeads,s=Ie({axis:2,numOutputs:3,splitSizes:[n.numHeads*n.headSize,i*n.headSize,i*n.headSize]}),[p,h,m]=!u&&!l?e.compute(ol([a],s),{inputs:[a],outputs:[-1,-1,-1]}):[a,u,l],b,x;if(t.doRotary){let O=e.compute(lb(n.batchSize,n.sequenceLength,o,r),{inputs:[o,r],outputs:[-1]})[0],E=e.inputs[7],P=e.inputs[8],k=Ie({interleaved:t.rotaryInterleaved!==0,numHeads:n.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),I=[p,O,E,P],L=[-1];b=e.compute($o(I,k),{inputs:I,outputs:L})[0],I.splice(0,1,h);let G=Ie({interleaved:t.rotaryInterleaved!==0,numHeads:n.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});x=e.compute($o(I,G),{inputs:I,outputs:L})[0]}let $=di(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,t.doRotary?b:p,void 0,0),_=Bs(e,t.doRotary?x:h,n),S=Bs(e,m,n);_i(e,$,_,S,void 0,void 0,d,c,void 0,n,o,r)}}),Fs,db,cb,G2,WE=C(()=>{"use strict";oe(),ae(),yr(),ue(),Fs=(e,t,n,a,u,l,d,c)=>{let o=je(l),r=o===1?"f32":`vec${o}f`,i=o===1?"vec2f":`mat2x${o}f`,s=u*d,p=64;s===1&&(p=256);let h=[u,d,l/o],m=[u,d,2],b=["rank","type","type"],x=[];x.push(...ie(h,m));let $=_=>{let S=M("x",t.dataType,3,o),O=M("scale",n.dataType,n.dims),E=M("bias",a.dataType,a.dims),P=Q("output",1,3,2),k=[S,O,E,P];return`
  var<workgroup> workgroup_shared : array<${i}, ${p}>;
  const workgroup_size = ${p}u;
  ${_.declareVariables(...k)}
  ${_.mainStart(p)}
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
      let sum_final = ${gr("workgroup_shared[0][0]",o)} / f32(hight * ${o});
      let squared_sum_final = ${gr("workgroup_shared[0][1]",o)} / f32(hight * ${o});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${c}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${o};${c};${p}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:m,dataType:1}],dispatchGroup:{x:s},programUniforms:x}),getShaderSource:$},{inputs:[t,n,a],outputs:[-1]})[0]},db=(e,t,n)=>{let a=t[0].dims,u=a,l=2,d=a[0],c=a[1],o=R.sizeFromDimension(a,l),r=je(o),i=R.size(u)/r,s=Fs(e,t[0],t[1],t[2],d,o,c,n.epsilon),p=[d,c,o/r],h=[d,c],m=["type","none"],b=x=>{let $=M("x",t[0].dataType,p.length,r),_=M("scale_shift",1,h.length,2),S=Q("output",t[0].dataType,p.length,r),O=[$,_,S];return`
  ${x.registerUniform("output_size","u32").declareVariables(...O)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${S.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${_.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${$.getByOffset("global_idx")} * ${S.type.value}(scale_shift.x) + ${S.type.value}(scale_shift.y);
      ${S.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${r}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:u,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},...ie(p,h,p)]}),getShaderSource:b},{inputs:[t[0],s]})},cb=(e,t,n)=>{let a=t[0].dims,u=a,l=a[0],d=a[a.length-1],c=R.sizeFromDimension(a,1)/d,o=je(d),r=R.size(u)/o,i=[{type:12,data:c},{type:12,data:Math.floor(d/o)}],s=["type","type"],p=!1,h=[0,a.length-1];for(let $=0;$<a.length-2;$++)p=p||a[$+1]!==1,h.push($+1);p=p&&a[a.length-1]!==1;let m=p?e.compute(pt(e.inputs[0],h),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:a.length},($,_)=>a[h[_]])),b=Fs(e,m,t[1],t[2],l,c,d,n.epsilon),x=$=>{let _=Xe(t[0].dataType),S=o===1?"vec2f":`mat${o}x2f`,O=k=>{let I=k===0?"x":"y",L=o===1?"f32":`vec${o}f`;switch(o){case 1:return`${_}(${L}(scale.${I}))`;case 2:return`vec2<${_}>(${L}(scale[0].${I}, scale[1].${I}))`;case 4:return`vec4<${_}>(${L}(scale[0].${I}, scale[1].${I}, scale[2].${I}, scale[3].${I}))`;default:throw new Error(`Not supported compoents ${o}`)}},E=M("input",t[0].dataType,t[0].dims,o),P=Q("output",t[0].dataType,u,o);return`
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
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${o}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:u,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:i}),getShaderSource:x},{inputs:[t[0],b]})},G2=(e,t)=>{t.format==="NHWC"?cb(e,e.inputs,t):db(e,e.inputs,t)}}),pb,hb,W2,HE=C(()=>{"use strict";oe(),ae(),ue(),pb=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},hb=(e,t,n)=>{let a=t.simplified,u=e[0].dims,l=e[1],d=!a&&e[2],c=u,o=R.normalizeAxis(t.axis,u.length),r=R.sizeToDimension(u,o),i=R.sizeFromDimension(u,o),s=R.size(l.dims),p=d?R.size(d.dims):0;if(s!==i||d&&p!==i)throw new Error(`Size of X.shape()[axis:] == ${i}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${s} and bias size of ${p}`);let h=[];for(let E=0;E<u.length;++E)E<o?h.push(u[E]):h.push(1);let m=je(i),b=["type","type"],x=[{type:12,data:r},{type:1,data:i},{type:12,data:Math.floor(i/m)},{type:1,data:t.epsilon}];d&&b.push("type");let $=n>1,_=n>2,S=E=>{let P=Xe(e[0].dataType),k=[M("x",e[0].dataType,e[0].dims,m),M("scale",l.dataType,l.dims,m)];d&&k.push(M("bias",d.dataType,d.dims,m)),k.push(Q("output",e[0].dataType,c,m)),$&&k.push(Q("mean_data_output",1,h)),_&&k.push(Q("inv_std_output",1,h));let I=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${E.registerUniforms(I).declareVariables(...k)}
  ${E.mainStart()}
    ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Zu("f32",m)};
    var mean_square_vector = ${Zu("f32",m)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${wn(P,m,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${gr("mean_vector",m)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${gr("mean_square_vector",m)} / uniforms.norm_size ${a?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${wn(P,m,"x[j + offset]")};
      let f32scale = ${wn(P,m,"scale[j]")};
      output[j + offset] = ${k[0].type.value}((f32input ${a?"":"- mean"}) * inv_std_dev * f32scale
        ${d?`+ ${wn(P,m,"bias[j]")}`:""}
      );
    }

    ${$?"mean_data_output[global_idx] = mean":""};
    ${_?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},O=[{dims:c,dataType:e[0].dataType}];return $&&O.push({dims:h,dataType:1}),_&&O.push({dims:h,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${m};${n};${a}`,inputDependencies:b},getRunData:()=>({outputs:O,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:x}),getShaderSource:S}},W2=(e,t)=>{pb(e.inputs),e.compute(hb(e.inputs,t,e.outputCount))}}),fb,H2,KE=C(()=>{"use strict";ae(),Rl(),Ml(),fb=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},H2=e=>{fb(e.inputs);let t=$n.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let n=t[t.length-1],a=e.inputs[0].dims[e.inputs[0].dims.length-1];if(n<8&&a<8)e.compute(zl(e.inputs,{activation:""},t));else{let u=t[t.length-2],l=R.size(e.inputs[0].dims.slice(0,-2)),d=R.size(e.inputs[1].dims.slice(0,-2));if(l!==1&&u===1&&d===1){let c=e.inputs[0].reshape([1,l,a]),o=e.inputs[1].reshape([1,a,n]),r=[1,l,n],i=[c,o];e.compute(xo(i,{activation:""},t,r),{inputs:i})}else e.compute(xo(e.inputs,{activation:""},t))}}}),mb,gb,bb,K2,X2,XE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),mb=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let n=e[0],a=n.dims.length;if(n.dims[a-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let u=Math.floor((t.k+t.blockSize-1)/t.blockSize),l=t.blockSize/8*t.bits,d=e[1];if(!R.areEqual(d.dims,[t.n,u,l]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let c=e[2].dims;if(R.size(c)!==t.n*u)throw new Error("scales input size error.");if(e.length===4){let o=e[3].dims,r=t.n*(t.bits===8?u:Math.floor((u*t.bits+7)/8));if(R.size(o)!==r)throw new Error("zeroPoints input size error.")}},gb=(e,t)=>{let n=e[0].dims,a=n.length,u=n[a-2],l=t.k,d=t.n,c=n.slice(0,a-2),o=R.size(c),r=e[1].dims[2]/4,i=e[0].dataType,s=je(t.k),p=je(r),h=je(d),m=c.concat([u,d]),b=u>1&&d/h%2===0?2:1,x=R.size(m)/h/b,$=64,_=[],S=[o,u,l/s],O=R.convertShape(e[1].dims).slice();O.splice(-1,1,r/p),_.push(...ie(S)),_.push(...ie(O)),_.push(...ie(e[2].dims)),e.length===4&&_.push(...ie(R.convertShape(e[3].dims)));let E=[o,u,d/h];_.push(...ie(E));let P=k=>{let I=S.length,L=M("a",e[0].dataType,I,s),G=M("b",12,O.length,p),ee=M("scales",e[2].dataType,e[2].dims.length),V=[L,G,ee],D=e.length===4?M("zero_points",12,e[3].dims.length):void 0;D&&V.push(D);let se=E.length,v=Q("output",e[0].dataType,se,h),N=Xe(e[0].dataType),j=(()=>{switch(s){case 1:return`array<${N}, 8>`;case 2:return`mat4x2<${N}>`;case 4:return`mat2x4<${N}>`;default:throw new Error(`${s}-component is not supported.`)}})(),X=Math.floor(32/t.bits),W=Math.floor(X/8),te=()=>{let K="";for(let q=0;q<W;q++){let be=q*t.bits*4,we=be+t.bits;K+=`
          // reuse a data (pass ${q})
            var input_offset${q>0?q:""} = ${q===0?L.indicesToOffset(`${L.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${q>0?q:""}: ${j};
            for (var j${q>0?q:""}: u32 = 0; j${q>0?q:""} < ${8/s}; j${q>0?q:""}++) {
              a_data${q>0?q:""}[j${q>0?q:""}] = ${L.getByOffset(`input_offset${q>0?q:""}`)};
              input_offset${q>0?q:""}++;
            }
          `;for(let ye=0;ye<h*b;ye++)K+=`
            b_value = ${p===1?`b${ye}_data`:`b${ye}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${q*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${be}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${we}u) & b_mask);`}
            b_quantized_values = ${j}(${Array.from({length:4},(Ve,Ae)=>`${N}(b_value_lower[${Ae}]), ${N}(b_value_upper[${Ae}])`).join(", ")});
            b_dequantized_values = ${s===1?`${j}(${Array.from({length:8},(Ve,Ae)=>`(b_quantized_values[${Ae}] - ${D?`zero_point${ye}`:"zero_point"}) * scale${ye}`).join(", ")});`:`(b_quantized_values - ${j}(${Array(8).fill(`${D?`zero_point${ye}`:"zero_point"}`).join(",")})) * scale${ye};`};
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
            var b_quantized_values: ${j};
            var b_dequantized_values: ${j};`,K};return`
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
            for (var word: u32 = 0; word < ${r}; word += ${p}) {
              ${J()}
              for (var i: u32 = 0; i < ${p}; i++) {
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
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${s};${p};${h};${b};${$}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:m,dataType:i}],dispatchGroup:{x},programUniforms:_}),getShaderSource:P}},bb=(e,t)=>{let n=e[0].dims,a=n.length,u=n[a-2],l=t.k,d=t.n,c=n.slice(0,a-2),o=R.size(c),r=e[1].dims[2]/4,i=e[0].dataType,s=je(t.k),p=je(r),h=c.concat([u,d]),m=128,b=d%8===0?8:d%4===0?4:1,x=m/b,$=Math.floor(32/t.bits),_=x*p*$,S=_/s,O=_/t.blockSize,E=R.size(h)/b,P=[],k=[o,u,l/s],I=R.convertShape(e[1].dims).slice();I.splice(-1,1,r/p),P.push(...ie(k)),P.push(...ie(I)),P.push(...ie(e[2].dims)),e.length===4&&P.push(...ie(R.convertShape(e[3].dims)));let L=[o,u,d];P.push(...ie(L));let G=ee=>{let V=k.length,D=M("a",e[0].dataType,V,s),se=M("b",12,I.length,p),v=M("scales",e[2].dataType,e[2].dims.length),N=[D,se,v],j=e.length===4?M("zero_points",12,e[3].dims.length):void 0;j&&N.push(j);let X=L.length,W=Q("output",e[0].dataType,X),te=Xe(e[0].dataType),F=()=>{switch(s){case 1:return`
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
            let scale = ${v.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${se.getByIndices(`${se.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/s};
            for (var i: u32 = 0; i < ${p}; i++) {
              let b_value = ${p===1?"b_data":"b_data[i]"};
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
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${s};${p};${x};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:h,dataType:i}],dispatchGroup:{x:E},programUniforms:P}),getShaderSource:G}},K2=(e,t)=>{mb(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(bb(e.inputs,t)):e.compute(gb(e.inputs,t))},X2=e=>Ie(e)}),yb,_b,wb,vb,xb,$b,Tb,Ib,Z2,ZE=C(()=>{"use strict";oe(),ae(),ue(),yb=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},_b=(e,t,n)=>{let a="";for(let u=t-1;u>=0;--u)a+=`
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
            ${a}
            value = x[offset];
          }
      `},wb=(e,t,n)=>{let a="";for(let u=t-1;u>=0;--u)a+=`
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
              ${a}
              value = x[offset];
          `},vb=(e,t,n)=>{let a="";for(let u=t-1;u>=0;--u)a+=`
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
              ${a}
              value = x[offset];
          `},xb=(e,t,n)=>{let a="";for(let u=t-1;u>=0;--u)a+=`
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
              ${a}
              value = x[offset];
          `},$b=(e,t,n)=>{switch(n.mode){case 0:return _b(e,t,n.pads.length);case 1:return wb(e,t,n.pads.length);case 2:return vb(e,t,n.pads.length);case 3:return xb(e,t,n.pads.length);default:throw new Error("Invalid mode")}},Tb=(e,t)=>{let n=R.padShape(e[0].dims.slice(),t.pads),a=e[0].dims,u=R.size(n),l=[{type:12,data:u},{type:6,data:t.pads}],d=e.length>=3&&e[2].data;t.mode===0&&l.push({type:d?e[2].dataType:1,data:t.value}),l.push(...ie(e[0].dims,n));let c=["rank"],o=r=>{let i=Q("output",e[0].dataType,n.length),s=M("x",e[0].dataType,a.length),p=s.type.value,h=$b(i,a.length,t),m=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&m.push({name:"constant_value",type:d?p:"f32"}),`
            ${r.registerUniforms(m).declareVariables(s,i)}
            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${i.offsetToIndices("global_idx")};

            var value = ${p}(0);
            ${h}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${d}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(R.size(n)/64)},programUniforms:l}),getShaderSource:o}},Ib=(e,t)=>{if(e.length>1){let n=e[1].getBigInt64Array(),a=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,u=e[0].dims.length,l=new Int32Array(2*u).fill(0);if(e.length>=4){let c=e[3].getBigInt64Array();for(let o=0;o<c.length;o++)l[Number(c[o])]=Number(n[o]),l[Number(c[o])+u]=Number(n[o+c.length])}else n.forEach((c,o)=>l[Number(o)]=Number(c));let d=[];return l.forEach(c=>d.push(c)),{mode:t.mode,value:a,pads:d}}else return t},Z2=(e,t)=>{yb(e.inputs);let n=Ib(e.inputs,t);e.compute(Tb(e.inputs,n),{inputs:[0]})}}),Qn,Ls,js,Us,Vs,Sb,Ob,qs,Gs,Y2,J2,Ws,Q2,ex,Hs,tx,rx,nx,ix,YE=C(()=>{"use strict";tt(),oe(),ae(),ue(),Qn=e=>{if(le.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Ls=(e,t,n)=>{let a=t.format==="NHWC",u=e.dims.slice();a&&u.splice(1,0,u.pop());let l=Object.hasOwnProperty.call(t,"dilations"),d=t.kernelShape.slice(),c=t.strides.slice(),o=l?t.dilations.slice():[],r=t.pads.slice();wo.adjustPoolAttributes(n,u,d,c,o,r);let i=wo.computePoolOutputShape(n,u,c,o,d,r,t.autoPad,t.ceilMode),s=Object.assign({},t);l?Object.assign(s,{kernelShape:d,strides:c,pads:r,dilations:o,cacheKey:t.cacheKey}):Object.assign(s,{kernelShape:d,strides:c,pads:r,cacheKey:t.cacheKey});let p=i.slice();return p.push(p.splice(1,1)[0]),[s,a?p:i]},js=(e,t)=>{let n=t.format==="NHWC",a=R.size(e),u=R.size(t.kernelShape),l=[{type:12,data:a},{type:12,data:u}],d=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let c=t.kernelShape[t.kernelShape.length-1],o=t.strides[t.strides.length-1],r=t.pads[t.pads.length/2-1],i=t.pads[t.pads.length-1],s=!!(r+i);l.push({type:12,data:c},{type:12,data:o},{type:12,data:r},{type:12,data:i}),d.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let p=!1;if(t.kernelShape.length===2){let h=t.kernelShape[t.kernelShape.length-2],m=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];p=!!(b+x),l.push({type:12,data:h},{type:12,data:m},{type:12,data:b},{type:12,data:x}),d.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[l,d,!0,s,p]}else{if(n)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let c=R.computeStrides(t.kernelShape);l.push({type:12,data:c},{type:12,data:t.pads},{type:12,data:t.strides}),d.push({name:"kernelStrides",type:"u32",length:c.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let o=t.pads.reduce((r,i)=>r+i);return[l,d,!!o,!1,!1]}},Us=(e,t,n,a,u,l,d,c,o,r,i,s)=>{let p=u.format==="NHWC",h=t.type.value,m=Q("output",t.type.tensor,a);if(u.kernelShape.length<=2){let b="",x="",$="",_=n-(p?2:1);if(i?b=`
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
                }`,u.kernelShape.length===2){let S=n-(p?3:2);s?x=`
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
            ${e.registerUniforms(o).declareVariables(t,m)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${m.offsetToIndices("global_idx")};
              var xIndices = ${m.offsetToIndices("global_idx")};

              var value = ${h}(${c});
              var pad = 0;
              ${x}
              ${b}
              ${$}
              ${d}

              output[global_idx] = value;
            }`}else{if(p)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let b=u.kernelShape.length,x=u.pads.length,$="";return r?$=`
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
            ${e.registerUniforms(o).declareVariables(t,m)}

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
                  ${$}
              }
              ${d}

              output[global_idx] = value;
            }`}},Vs=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Sb=e=>`${Vs(e)};${e.countIncludePad}`,Ob=e=>`${Vs(e)};${e.storageOrder};${e.dilations}`,qs=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Gs=(e,t,n,a)=>{let[u,l]=Ls(t,a,n),d=M("x",t.dataType,t.dims.length),c=d.type.value,o="value += x_val;",r="";u.countIncludePad?r+=`value /= ${c}(uniforms.kernelSize);`:r+=`value /= ${c}(i32(uniforms.kernelSize) - pad);`;let[i,s,p,h,m]=js(l,u);i.push(...ie(t.dims,l));let b=["rank"];return{name:e,shaderCache:{hint:`${a.cacheKey};${p};${h};${m}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(R.size(l)/64)},programUniforms:i}),getShaderSource:x=>Us(x,d,t.dims.length,l.length,u,o,r,0,s,p,h,m)}},Y2=e=>{let t=e.count_include_pad!==0,n=qs(e);if(n.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let a={countIncludePad:t,...n,cacheKey:""};return{...a,cacheKey:Sb(a)}},J2=(e,t)=>{Qn(e.inputs),e.compute(Gs("AveragePool",e.inputs[0],!1,t))},Ws={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Q2=e=>{let t=e.format;return{format:t,...Ws,cacheKey:t}},ex=(e,t)=>{Qn(e.inputs),e.compute(Gs("GlobalAveragePool",e.inputs[0],!0,t))},Hs=(e,t,n,a)=>{let[u,l]=Ls(t,a,n),d=`
      value = max(x_val, value);
    `,c="",o=M("x",t.dataType,t.dims.length),r=["rank"],[i,s,p,h,m]=js(l,u);return i.push(...ie(t.dims,l)),{name:e,shaderCache:{hint:`${a.cacheKey};${p};${h};${m}`,inputDependencies:r},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(R.size(l)/64)},programUniforms:i}),getShaderSource:b=>Us(b,o,t.dims.length,l.length,u,d,c,t.dataType===10?-65504:-1e5,s,p,h,m)}},tx=(e,t)=>{Qn(e.inputs),e.compute(Hs("MaxPool",e.inputs[0],!1,t))},rx=e=>{let t=e.storage_order,n=e.dilations,a=qs(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(a.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let u={storageOrder:t,dilations:n,...a,cacheKey:""};return{...u,cacheKey:Ob(u)}},nx=e=>{let t=e.format;return{format:t,...Ws,cacheKey:t}},ix=(e,t)=>{Qn(e.inputs),e.compute(Hs("GlobalMaxPool",e.inputs[0],!0,t))}}),Eb,Ab,ox,ax,JE=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Eb=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((n,a)=>n===e[2].dims[a]).reduce((n,a)=>n&&a,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((u,l)=>l===t.axis||u===e[0].dims[l]).reduce((u,l)=>u&&l,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let n=e[0].dims[t.axis],a=e[1].dims[t.axis];if(t.blockSize<Math.ceil(n/a)||t.blockSize>Math.ceil(n/(a-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Ab=(e,t)=>{let n=R.normalizeAxis(t.axis,e[0].dims.length),a=e[0].dataType,u=a===3,l=e[0].dims,d=e[1].dataType,c=R.size(l),o=a===3||a===2,r=o?[Math.ceil(R.size(e[0].dims)/4)]:e[0].dims,i=e[1].dims,s=e.length>2?e[2]:void 0,p=s?o?[Math.ceil(R.size(s.dims)/4)]:s.dims:void 0,h=i.length===0||i.length===1&&i[0]===1,m=h===!1&&i.length===1,b=je(c),x=h&&(!o||b===4),$=x?b:1,_=x&&!o?b:1,S=M("input",o?12:a,r.length,_),O=M("scale",d,i.length),E=s?M("zero_point",o?12:a,p.length):void 0,P=Q("output",d,l.length,$),k=[S,O];E&&k.push(E);let I=[r,i];s&&I.push(p);let L=[{type:12,data:c/$},{type:12,data:n},{type:12,data:t.blockSize},...ie(...I,l)],G=ee=>{let V=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${ee.registerUniforms(V).declareVariables(...k,P)}
      ${ee.mainStart()}
          ${ee.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${P.offsetToIndices("global_idx")};

          // Set input x
          ${o?`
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
          ${E?h?o?`
                let zero_point_input = ${E.getByOffset("0")};
                let zero_point_vec =  ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${E.getByOffset("0")}`:m?o?`
                let zero_point_index = ${P.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${E.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${P.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${E.getByOffset("zero_point_index")};`:o?`
                let zero_point_offset = ${O.indicesToOffset("scale_indices")};
                let zero_point_input = ${E.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${u?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${E.getByIndices("scale_indices")};`:`let zero_point_value = ${o?u?"i32":"u32":S.type.value}(0);`};
      // Compute and write output
      ${P.setByOffset("global_idx",`${P.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:E?["rank","rank","rank"]:["rank","rank"]},getShaderSource:G,getRunData:()=>({outputs:[{dims:l,dataType:d}],dispatchGroup:{x:Math.ceil(c/$/64),y:1,z:1},programUniforms:L})}},ox=(e,t)=>{Eb(e.inputs,t),e.compute(Ab(e.inputs,t))},ax=e=>Ie({axis:e.axis,blockSize:e.blockSize})}),Pb,kb,sx,QE=C(()=>{"use strict";tt(),oe(),ue(),Pb=(e,t,n)=>{let a=e===t,u=e<t&&n<0,l=e>t&&n>0;if(a||u||l)throw new Error("Range these inputs' contents are invalid.")},kb=(e,t,n,a)=>{let u=Math.abs(Math.ceil((t-e)/n)),l=[u],d=u,c=[{type:12,data:d},{type:a,data:e},{type:a,data:n},...ie(l)],o=r=>{let i=Q("output",a,l.length),s=i.type.value,p=[{name:"outputSize",type:"u32"},{name:"start",type:s},{name:"delta",type:s}];return`
        ${r.registerUniforms(p).declareVariables(i)}
        ${r.mainStart()}
        ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${s}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${a}`},getShaderSource:o,getRunData:()=>({outputs:[{dims:l,dataType:a}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c})}},sx=e=>{let t=0,n=0,a=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],n=e.inputs[1].getInt32Array()[0],a=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],n=e.inputs[1].getFloat32Array()[0],a=e.inputs[2].getFloat32Array()[0]),le.webgpu.validateInputContent&&Pb(t,n,a),e.compute(kb(t,n,a,e.inputs[0].dataType),{inputs:[]})}}),Db,Cb,ux,lx,eA=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Db=(e,t,n,a)=>{if(e!=="none"&&a!=="i32"&&a!=="u32"&&a!=="f32")throw new Error(`Input ${a} is not supported with reduction ${e}.`);let u=`{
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
              }`;switch(e){case"none":return`${t}=${n};`;case"add":return a==="i32"||a==="u32"?`atomicAdd(&${t}, bitcast<${a}>(${n}));`:`
              ${u}bitcast<${a}>(oldValue) + (${n})${l}`;case"max":return a==="i32"||a==="u32"?`atomicMax(&${t}, bitcast<${a}>(${n}));`:`
                ${u}max(bitcast<f32>(oldValue), (${n}))${l}`;case"min":return a==="i32"||a==="u32"?`atomicMin(&${t}, bitcast<${a}>(${n}));`:`${u}min(bitcast<${a}>(oldValue), (${n}))${l}`;case"mul":return`${u}(bitcast<${a}>(oldValue) * (${n}))${l}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Cb=(e,t)=>{let n=e[0].dims,a=e[1].dims,u=n,l=1,d=Math.ceil(R.sizeToDimension(a,a.length-1)/l),c=a[a.length-1],o=R.sizeFromDimension(n,c),r=[{type:12,data:d},{type:12,data:c},{type:12,data:o},...ie(e[1].dims,e[2].dims,u)],i=s=>{let p=M("indices",e[1].dataType,e[1].dims.length),h=M("updates",e[2].dataType,e[2].dims.length,l),m=t.reduction!=="none"&&t.reduction!==""?N1("output",e[0].dataType,u.length):Q("output",e[0].dataType,u.length,l);return`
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
    ${Db(t.reduction,"output[data_offset + i]","value",m.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:r}),getShaderSource:i}},ux=e=>Ie({reduction:e.reduction}),lx=(e,t)=>{e.compute(Cb(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),Nb,zb,Rb,Ks,Mb,Bb,Fb,Lb,jb,Ub,Vb,qb,Xs,Gb,Wb,Hb,Kb,Xb,dx,cx,tA=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Nb=(e,t)=>{if(e.every(n=>n>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},zb=(e,t,n)=>{t.every(u=>u>=0&&u<n||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let a=new Array(n).fill(1);return t.forEach((u,l)=>a[u]=e[l]),a},Rb=(e,t,n,a,u,l)=>{let[d,c,o]=n>10?[1,2,3]:[-1,e.length>1?1:-1,-1],r=e[0].dims.length;if(d>0&&e.length>d&&e[d].dims.length>0)e[d].getFloat32Array().forEach(i=>l.push(i));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(c>0&&e.length>c&&e[c].dims.length===1&&e[c].dims[0]>0){if(e[c].getFloat32Array().forEach(i=>a.push(i)),a.length!==0&&a.length!==r&&n>=18&&a.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Nb(a,t),t.axes.length>0&&zb(a,t.axes,r).forEach((i,s)=>a[s]=i)}if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0&&(e[o].getBigInt64Array().forEach(i=>u.push(Number(i))),u.length!==0&&u.length!==r&&n>=18&&u.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(u.length!==0&&u.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof a<"u"&&typeof u<"u"&&a.length>0&&u.length>r)throw new Error("Resize requires only of scales or sizes to be specified")},Ks=(e,t,n,a)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${a}(big / (${n}));
  let fract = ${a}(big % (${n})) / ${a}(${n});
  return whole + fract;
`,Mb=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Ks("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Ks("xResized","lengthOriginal - 1","lengthResized - 1",t)}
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
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Bb=(e,t,n)=>`fn getNearestPixelFromOriginal(xOriginal: ${n}, isDownSample: bool) -> ${n} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Fb=(e,t,n)=>{let a=new Array(n).fill(0).concat(new Array(n).fill(1)),u=e.length===0?a:e.slice();return t.length>0?(t.forEach((l,d)=>{a[l]=u[d],a[d+n]=u[t.length+d]}),a):u},Lb=(e,t,n,a)=>{let u=[];if(n.length>0)if(a.length>0){if(e.forEach(l=>u.push(l)),Math.max(...a)>e.length)throw new Error("axes is out of bound");a.forEach((l,d)=>u[l]=n[d])}else n.forEach(l=>u.push(l));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");u=e.map((l,d)=>Math.round(l*t[d]))}return u},jb=(e,t,n)=>{let a=(()=>{switch(n.keepAspectRatioPolicy){case"not_larger":return n.axes.length>0?Math.min(...n.axes.map(l=>t[l]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return n.axes.length>0?Math.max(...n.axes.map(l=>t[l]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let u=e.slice();return n.axes.length>0?(n.axes.forEach(l=>t[l]=a),n.axes.forEach(l=>u[l]=Math.round(e[l]*t[l]))):(t.fill(a,0,t.length),u.forEach((l,d)=>u[d]=Math.round(l*t[d]))),u},Ub=(e,t,n,a,u)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${n.length}> {
      var original_indices: array<${e.type.value}, ${n.length}>;
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${re("uniforms.scales","i",a)};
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
    }`,Vb=(e,t,n,a,u,l,d)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${a.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${re("uniforms.scales","i",u)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${re("uniforms.roi","i",l)};
          var roi_hi = ${re("uniforms.roi",`i + ${n.length}`,l)};
          var input_shape_i = ${re("uniforms.input_shape","i",n.length)};
          var output_shape_i = ${re("uniforms.output_shape","i",a.length)};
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
    }`,qb=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${re("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Xs=(e,t,n,a)=>e.rank>a?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",n,"batch")};
`:"",Gb=(e,t,n,a,u)=>{let[l,d,c,o]=n.length===2?[-1,0,1,-1]:[0,2,3,1],r=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${r} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",d,`max(0, min(row, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",c,`max(0, min(col, ${n[c]} - 1))`)};
      ${Xs(e,o,l,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${r} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${r} = originalIndices[${d}];
      var col:${r} = originalIndices[${c}];
      ${a?`if (row < 0 || row > (${n[d]} - 1) || col < 0 || col > (${n[c]} - 1)) {
        return ${u};
      }`:""};
      row = max(0, min(row, ${n[d]} - 1));
      col = max(0, min(col, ${n[c]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${n.length>2?`u32(originalIndices[${o}])`:"0"};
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
    }`},Wb=(e,t,n,a,u,l,d,c,o,r)=>{let i=n.length===2,s=!0,[p,h]=i?[0,1]:s?[2,3]:[1,2],m=e.type.value,b=x=>{let $=x===p?"row":"col";return`
      fn ${$}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${m} {
        var output_index = ${t.indicesGet("output_indices",x)};
        var originalIdx: ${m} = getOriginalCoordinateFromResizedCoordinate(output_index, ${u[x]},
        ${a[x]}, ${n[x]}, ${l[x]}, ${l[x]} + ${n.length});
        var fractOriginalIdx: ${m} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${c} && (originalIdx < 0 || originalIdx > (${n[x]} - 1))) {
          return ${o};
        }
        var data: array<${m}, 4> = array<${m}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${$}: ${m} = originalIdx + ${m}(i);
          if (${$} < 0 || ${$} >= ${n[x]}) {
            ${r?`coefs[i + 1] = 0.0;
                        continue;`:c?`return ${o};`:`${$} = max(0, min(${$}, ${n[x]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",x,`u32(${$})`)};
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
    `},Hb=(e,t,n,a,u)=>{let[l,d,c,o,r]=n.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],i=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${i} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",d,`max(0, min(depth, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",c,`max(0, min(height, ${n[c]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(width, ${n[o]} - 1))`)};
      ${Xs(e,r,l,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${i} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${i} = originalIndices[${d}];
      var height:${i} = originalIndices[${c}];
      var width:${i} = originalIndices[${o}];
      ${a?`if (depth < 0 || depth > (${n[d]} - 1) || height < 0 || height > (${n[c]} - 1) || width < 0 || (width > ${n[o]} - 1)) {
      return ${u};
        }`:""};

    depth = max(0, min(depth, ${n[d]} - 1));
      height = max(0, min(height, ${n[c]} - 1));
      width = max(0, min(width, ${n[o]} - 1));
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
    }`},Kb=(e,t,n,a,u,l)=>{let d=e.dims,c=Fb(l,t.axes,d.length),o=Lb(d,a,u,t.axes),r=a.slice();a.length===0&&(r=d.map((_,S)=>_===0?1:o[S]/_),t.keepAspectRatioPolicy!=="stretch"&&(o=jb(d,r,t)));let i=Q("output",e.dataType,o.length),s=M("input",e.dataType,d.length),p=R.size(o),h=d.length===o.length&&d.every((_,S)=>_===o[S]),m=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,x=s.type.value,$=_=>`
      ${h?"":`
      ${Mb(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${qb(s,d)};
              ${Bb(t.nearestMode,n,x)};
              ${Vb(s,i,d,o,r.length,c.length,m)};
              `;case"linear":return`
              ${Ub(i,d,o,r.length,c.length)};
              ${(()=>{if(d.length===2||d.length===4)return`${Gb(s,i,d,m,b)}`;if(d.length===3||d.length===5)return`${Hb(s,i,d,m,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(d.length===2||d.length===4)return`${Wb(s,i,d,o,r,c,t.cubicCoeffA,m,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${_.registerUniform("output_size","u32").registerUniform("scales","f32",r.length).registerUniform("roi","f32",c.length).declareVariables(s,i)}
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
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${n}|${r.length>0?t.mode==="cubic"?r:r.length:""}|${u.length>0?u:""}|${c.length>0?c:""}|${h}|${t.mode==="nearest"?d.length:d}`,inputDependencies:["rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:o,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:[{type:12,data:p},{type:1,data:r},{type:1,data:c},...ie(d,o)]})}},Xb=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},dx=(e,t)=>{let n=[],a=[],u=[],l=Xb(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Rb(e.inputs,t,l,n,a,u),e.compute(Kb(e.inputs[0],t,l,n,a,u),{inputs:[0]})},cx=e=>{let t=e.antialias,n=e.axes,a=e.coordinateTransformMode,u=e.cubicCoeffA,l=e.excludeOutside!==0,d=e.extrapolationValue,c=e.keepAspectRatioPolicy,o=e.mode,r=e.nearestMode===""?"simple":e.nearestMode;return Ie({antialias:t,axes:n,coordinateTransformMode:a,cubicCoeffA:u,excludeOutside:l,extrapolationValue:d,keepAspectRatioPolicy:c,mode:o,nearestMode:r})}}),Zb,Yb,px,rA=C(()=>{"use strict";oe(),ae(),ue(),Zb=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],n=e[1],a=e[2];if(t.dataType!==n.dataType||t.dataType!==a.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(n.dims.length!==3&&n.dims.length!==2)throw new Error("Skip must be 2D or 3D");let u=t.dims[t.dims.length-1],l=t.dims[t.dims.length-2];if(n.dims[n.dims.length-1]!==u)throw new Error("Skip must have the same hidden size as input");if(n.dims[n.dims.length-2]!==l)throw new Error("Skip must have the same sequence length as input");if(a.dims.length!==1)throw new Error("Gamma must be 1D");if(a.dims[a.dims.length-1]!==u)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let d=e[3];if(d.dims.length!==1)throw new Error("Beta must be 1D");if(d.dims[d.dims.length-1]!==u)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let d=e[4];if(d.dims.length!==1)throw new Error("Bias must be 1D");if(d.dims[d.dims.length-1]!==u)throw new Error("Bias must have the same hidden size as input")}},Yb=(e,t,n,a)=>{let u=t.simplified,l=e[0].dims,d=R.size(l),c=l,o=d,r=l.slice(-1)[0],i=a?l.slice(0,-1).concat(1):[],s=!u&&e.length>3,p=e.length>4,h=a&&n>1,m=a&&n>2,b=n>3,x=64,$=je(r),_=[{type:12,data:o},{type:12,data:$},{type:12,data:r},{type:1,data:t.epsilon}],S=E=>{let P=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],k=[M("x",e[0].dataType,e[0].dims,$),M("skip",e[1].dataType,e[1].dims,$),M("gamma",e[2].dataType,e[2].dims,$)];s&&k.push(M("beta",e[3].dataType,e[3].dims,$)),p&&k.push(M("bias",e[4].dataType,e[4].dims,$)),k.push(Q("output",e[0].dataType,c,$)),h&&k.push(Q("mean_output",1,i)),m&&k.push(Q("inv_std_output",1,i)),b&&k.push(Q("input_skip_bias_sum",e[0].dataType,c,$));let I=Xe(e[0].dataType),L=Xe(1,$);return`

      ${E.registerUniforms(P).declareVariables(...k)}
      var<workgroup> sum_shared : array<${L}, ${x}>;
      var<workgroup> sum_squared_shared : array<${L}, ${x}>;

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
          let f32_value = ${wn(I,$,"value")};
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
        let mean = ${gr("sum",$)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${gr("square_sum",$)} / f32(uniforms.hidden_size) ${u?"":"- mean * mean"} + uniforms.epsilon);
        ${h?"mean_output[global_idx] = mean;":""}
        ${m?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${u?"":`- ${I}(mean)`}) *
            ${I}(inv_std_dev) * gamma[offset1d + i]
            ${s?"+ beta[offset1d + i]":""};
        }
      }`},O=[{dims:c,dataType:e[0].dataType}];return n>1&&O.push({dims:i,dataType:1}),n>2&&O.push({dims:i,dataType:1}),n>3&&O.push({dims:l,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${$};${h};${m};${b}`,inputDependencies:e.map((E,P)=>"type")},getShaderSource:S,getRunData:()=>({outputs:O,dispatchGroup:{x:Math.ceil(o/r)},programUniforms:_})}},px=(e,t)=>{Zb(e.inputs);let n=[0];e.outputCount>1&&n.push(-3),e.outputCount>2&&n.push(-3),e.outputCount>3&&n.push(3),e.compute(Yb(e.inputs,t,e.outputCount,!1),{outputs:n})}}),Jb,ei,Qb,Zs,ey,ty,hx,fx,nA=C(()=>{"use strict";oe(),ae(),Ue(),ue(),Jb=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((n,a)=>{if(e[a+1].dataType!==6&&e[a+1].dataType!==7)throw new Error(`Input ${a} must be an array of int32 or int64`)})},ei=(e,t)=>{let n=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(a=>n.push(Number(a)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(a=>n.push(Number(a)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return n},Qb=(e,t)=>{if(e.length>1){let n=ei(e,1),a=ei(e,2),u=ei(e,3);return u.length===0&&(u=[...Array(e[0].dims.length).keys()]),Ie({starts:n,ends:a,axes:u})}else return t},Zs=(e,t,n,a,u)=>{let l=e;return e<0&&(l+=n[a[t]]),u[t]<0?Math.max(0,Math.min(l,n[a[t]]-1)):Math.max(0,Math.min(l,n[a[t]]))},ey=(e,t,n)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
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
      }`,ty=(e,t)=>{let n=e[0].dims,a=R.size(n),u=t.axes.length>0?R.normalizeAxes(t.axes,n.length):[...Array(n.length).keys()],l=ei(e,4);l.forEach($=>$!==0||(()=>{throw new Error("step cannot be 0")})),l.length===0&&(l=Array(u.length).fill(1));let d=t.starts.map(($,_)=>Zs($,_,n,u,l)),c=t.ends.map(($,_)=>Zs($,_,n,u,l));if(u.length!==d.length||u.length!==c.length)throw new Error("start, ends and axes should have the same number of elements");if(u.length!==n.length)for(let $=0;$<n.length;++$)u.includes($)||(d.splice($,0,0),c.splice($,0,n[$]),l.splice($,0,1));let o=l.map($=>Math.sign($));l.forEach(($,_,S)=>{if($<0){let O=(c[_]-d[_])/$,E=d[_],P=E+O*l[_];d[_]=P,c[_]=E,S[_]=-$}});let r=n.slice(0);u.forEach(($,_)=>{r[$]=Math.ceil((c[$]-d[$])/l[$])});let i={dims:r,dataType:e[0].dataType},s=Q("output",e[0].dataType,r.length),p=M("input",e[0].dataType,e[0].dims.length),h=R.size(r),m=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:d.length},{name:"signs",type:"i32",length:o.length},{name:"steps",type:"u32",length:l.length}],b=[{type:12,data:h},{type:12,data:d},{type:6,data:o},{type:12,data:l},...ie(e[0].dims,r)],x=$=>`
      ${$.registerUniforms(m).declareVariables(p,s)}
        ${ey(p,s,n)}
        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${s.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${s.setByOffset("global_idx",p.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${o.length}_${d.length}_${l.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[i],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:b})}},hx=(e,t)=>{Jb(e.inputs,t);let n=Qb(e.inputs,t);e.compute(ty(e.inputs,n),{inputs:[0]})},fx=e=>{let t=e.starts,n=e.ends,a=e.axes;return Ie({starts:t,ends:n,axes:a})}}),ry,ny,mx,gx,iA=C(()=>{"use strict";oe(),ae(),Ue(),yr(),ue(),ry=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},ny=(e,t)=>{let n=e.inputs[0],a=n.dims,u=R.size(a),l=a.length,d=R.normalizeAxis(t.axis,l),c=d<a.length-1,o,r=[];c?(r=Array.from({length:l},(k,I)=>I),r[d]=l-1,r[l-1]=d,o=e.compute(pt(n,r),{inputs:[n],outputs:[-1]})[0]):o=n;let i=o.dims,s=i[l-1],p=u/s,h=je(s),m=s/h,b=64;p===1&&(b=256);let x=(k,I)=>I===4?`max(max(${k}.x, ${k}.y), max(${k}.z, ${k}.w))`:I===2?`max(${k}.x, ${k}.y)`:I===3?`max(max(${k}.x, ${k}.y), ${k}.z)`:k,$=M("x",o.dataType,o.dims,h),_=Q("result",o.dataType,o.dims,h),S=$.type.value,O=Xe(o.dataType)==="f32"?`var threadMax = ${S}(-3.4028234663852886e+38f);`:`var threadMax = ${S}(-65504.0h);`,E=k=>`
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
          rowSumShared = ${S}(${gr("threadShared[0]",h)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${S}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,P=e.compute({name:"Softmax",shaderCache:{hint:`${h};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:i,dataType:o.dataType}],dispatchGroup:{x:p},programUniforms:[{type:6,data:m}]}),getShaderSource:E},{inputs:[o],outputs:[c?-1:0]})[0];c&&e.compute(pt(P,r),{inputs:[P]})},mx=(e,t)=>{ry(e.inputs),ny(e,t)},gx=e=>Ie({axis:e.axis})}),Ys,iy,oy,ay,bx,oA=C(()=>{"use strict";oe(),ae(),ue(),Ys=e=>Array.from(e.getBigInt64Array(),Number),iy=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Ys(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},oy=(e,t)=>{let n=[];for(let a=0;a<e.length;++a)n.push(e[a]*t[a]);return n},ay=(e,t)=>{let n=e[0].dims,a=t??Ys(e[1]),u=oy(n,a),l=R.size(u),d=e[0].dataType,c=M("input",d,n.length),o=Q("output",d,u.length),r=i=>`
      const inputShape = ${c.indices(...n)};
      ${i.registerUniform("output_size","u32").declareVariables(c,o)}
      ${i.mainStart()}
      ${i.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${o.offsetToIndices("global_idx")};
      var input_indices: ${c.type.indices};
      for (var i = 0; i < ${n.length}; i++) {
        let input_dim_i = ${c.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${o.indicesGet("output_indices","i")}  % input_dim_i;

        ${c.indicesSet("input_indices","i","input_dim_value")}
      }
      ${o.setByOffset("global_idx",c.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${a}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:[{type:12,data:l},...ie(e[0].dims,u)]}),getShaderSource:r}},bx=e=>{iy(e.inputs),e.compute(ay(e.inputs),{inputs:[0]})}}),sy,uy,yx,aA=C(()=>{"use strict";oe(),ae(),ue(),sy=(e,t,n,a,u)=>{let l=Q("output_data",u,n.length,4),d=M("a_data",t[1].dataType,t[1].dims.length,4),c=M("b_data",t[2].dataType,t[2].dims.length,4),o=M("c_data",t[0].dataType,t[0].dims.length,4),r,i=(s,p,h)=>`select(${p}, ${s}, ${h})`;if(!a)r=l.setByOffset("global_idx",i(d.getByOffset("global_idx"),c.getByOffset("global_idx"),o.getByOffset("global_idx")));else{let s=(p,h,m="")=>{let b=`a_data[index_a${h}][component_a${h}]`,x=`b_data[index_b${h}][component_b${h}]`,$=`bool(c_data[index_c${h}] & (0xffu << (component_c${h} * 8)))`;return`
            let output_indices${h} = ${l.offsetToIndices(`global_idx * 4u + ${h}u`)};
            let offset_a${h} = ${d.broadcastedIndicesToOffset(`output_indices${h}`,l)};
            let offset_b${h} = ${c.broadcastedIndicesToOffset(`output_indices${h}`,l)};
            let offset_c${h} = ${o.broadcastedIndicesToOffset(`output_indices${h}`,l)};
            let index_a${h} = offset_a${h} / 4u;
            let index_b${h} = offset_b${h} / 4u;
            let index_c${h} = offset_c${h} / 4u;
            let component_a${h} = offset_a${h} % 4u;
            let component_b${h} = offset_b${h} % 4u;
            let component_c${h} = offset_c${h} % 4u;
            ${p}[${h}] = ${m}(${i(b,x,$)});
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
        ${e.registerUniform("vec_size","u32").declareVariables(o,d,c,l)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${r}
      }`},uy=e=>{let t=e[1].dims,n=e[2].dims,a=e[0].dims,u=e[1].dataType,l=!(R.areEqual(t,n)&&R.areEqual(n,a)),d=t,c=R.size(t);if(l){let r=$n.calcShape($n.calcShape(t,n,!1),a,!1);if(!r)throw new Error("Can't perform where op on the given tensors");d=r,c=R.size(d)}let o=Math.ceil(c/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:r=>sy(r,e,d,l,u),getRunData:()=>({outputs:[{dims:d,dataType:u}],dispatchGroup:{x:Math.ceil(c/64/4)},programUniforms:[{type:12,data:o},...ie(a,t,n,d)]})}},yx=e=>{e.compute(uy(e.inputs))}}),_x,sA=C(()=>{"use strict";wE(),kl(),vE(),xE(),$E(),TE(),IE(),PE(),DE(),CE(),NE(),zE(),RE(),ME(),BE(),FE(),LE(),jE(),UE(),VE(),qE(),GE(),WE(),HE(),KE(),XE(),B2(),ZE(),YE(),JE(),QE(),eA(),Pl(),tA(),V2(),rA(),nA(),iA(),j2(),oA(),yr(),Dl(),aA(),_x=new Map([["Abs",[lv]],["Acos",[dv]],["Acosh",[cv]],["Add",[Wv]],["ArgMax",[ov,Ju]],["ArgMin",[iv,Ju]],["Asin",[pv]],["Asinh",[hv]],["Atan",[fv]],["Atanh",[mv]],["Attention",[av]],["AveragePool",[J2,Y2]],["BatchNormalization",[sv]],["BiasAdd",[uv]],["BiasSplitGelu",[Gv]],["Cast",[bv,gv]],["Ceil",[_v]],["Clip",[yv]],["Concat",[r2,n2]],["Conv",[il,nl]],["ConvTranspose",[h2,p2]],["Cos",[wv]],["Cosh",[vv]],["CumSum",[f2,m2]],["DepthToSpace",[g2,b2]],["DequantizeLinear",[ox,ax]],["DFT",[y2,_2]],["Div",[Hv]],["Einsum",[w2,v2]],["Elu",[xv,li]],["Equal",[Kv]],["Erf",[$v]],["Exp",[Tv]],["Expand",[x2]],["FastGelu",[$2]],["Floor",[Iv]],["FusedConv",[il,nl]],["Gather",[I2,T2]],["GatherElements",[k2,P2]],["GatherBlockQuantized",[E2,A2]],["GatherND",[S2,O2]],["Gelu",[Sv]],["Gemm",[C2,D2]],["GlobalAveragePool",[ex,Q2]],["GlobalMaxPool",[ix,nx]],["Greater",[Jv]],["GreaterOrEqual",[e2]],["GridSample",[N2,z2]],["GroupQueryAttention",[q2]],["HardSigmoid",[Nv,Cv]],["HardSwish",[zv]],["InstanceNormalization",[G2]],["LayerNormalization",[W2]],["LeakyRelu",[Ov,li]],["Less",[Qv]],["LessOrEqual",[t2]],["Log",[Vv]],["MatMul",[H2]],["MatMulNBits",[K2,X2]],["MaxPool",[tx,rx]],["Mul",[Xv]],["MultiHeadAttention",[M2,R2]],["Neg",[Av]],["Not",[Ev]],["Pad",[Z2]],["Pow",[Zv]],["QuickGelu",[qv,li]],["Range",[sx]],["Reciprocal",[Pv]],["ReduceMin",[Q1]],["ReduceMean",[K1]],["ReduceMax",[J1]],["ReduceSum",[tv]],["ReduceProd",[ev]],["ReduceL1",[X1]],["ReduceL2",[Z1]],["ReduceLogSum",[nv]],["ReduceLogSumExp",[Y1]],["ReduceSumSquare",[rv]],["Relu",[kv]],["Resize",[dx,cx]],["RotaryEmbedding",[U2]],["ScatterND",[lx,ux]],["Sigmoid",[Dv]],["Sin",[Rv]],["Sinh",[Mv]],["Slice",[hx,fx]],["SkipLayerNormalization",[px]],["Split",[F2,L2]],["Sqrt",[Bv]],["Softmax",[mx,gx]],["Sub",[Yv]],["Tan",[Fv]],["Tanh",[Lv]],["ThresholdedRelu",[Uv,li]],["Tile",[bx]],["Transpose",[R1,M1]],["Where",[yx]]])}),wx,uA=C(()=>{"use strict";tt(),Zt(),ue(),wx=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n,a,u){Ft(e.programInfo.name);let l=this.backend.device,d=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let c=[];for(let r of t)c.push({binding:c.length,resource:{buffer:r.buffer}});for(let r of n)c.push({binding:c.length,resource:{buffer:r.buffer}});u&&c.push({binding:c.length,resource:u});let o=l.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:c,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let r={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:o,dispatchGroup:a};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(r)}d.setPipeline(e.computePipeline),d.setBindGroup(0,o),d.dispatchWorkgroups(...a),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Pt(e.programInfo.name)}dispose(){}build(e,t){Ft(e.name);let n=this.backend.device,a=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(r=>{n.features.has(r.feature)&&a.push(`enable ${r.extension};`)});let u=z1(t,this.backend.device.limits),l=e.getShaderSource(u),d=`${a.join(`
`)}
${u.additionalImplementations}
${l}`,c=n.createShaderModule({code:d,label:e.name});ve("verbose",()=>`[WebGPU] ${e.name} shader code: ${d}`);let o=n.createComputePipeline({compute:{module:c,entryPoint:"main"},layout:"auto",label:e.name});return Pt(e.name),{programInfo:e,computePipeline:o,uniformVariablesInfo:u.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,n=typeof e=="number"?1:e.y||1,a=typeof e=="number"?1:e.z||1,u=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=u&&n<=u&&a<=u)return[t,n,a];let l=t*n*a,d=Math.ceil(Math.sqrt(l));if(d>u){if(d=Math.ceil(Math.cbrt(l)),d>u)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[d,d,d]}else return[d,d,1]}}}),vx={};nn(vx,{WebGpuBackend:()=>xx});var ly,dy,cy,xx,lA=C(()=>{"use strict";tt(),oe(),Zt(),P1(),yE(),sA(),uA(),ly=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let n=[];for(let a=0;a<e.length;++a){let u=e[a].dataType;switch(t[a]){case"none":{n.push("");break}case"type":{n.push(`${u}`);break}case"rank":{let l=e[a].dims.length;n.push(`${u};${l}`);break}case"dims":{let l=e[a].dims.join(",");n.push(`${u};${l}`);break}default:throw new Error(`unsupported input dependency: ${t[a]}`)}}return n.join("|")},dy=(e,t,n)=>{let a=e.name;return e.shaderCache?.hint&&(a+="["+e.shaderCache.hint+"]"),a+=":"+n+`:${ly(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,a},cy=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},xx=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let n=[],a={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:n},u=c=>t.features.has(c)&&n.push(c)&&!0;u("chromium-experimental-timestamp-query-inside-passes")||u("timestamp-query"),u("shader-f16"),u("subgroups"),this.device=await t.requestDevice(a);let l=t,d=t.info??(typeof l.requestAdapterInfo=="function"?await l.requestAdapterInfo():void 0);this.adapterInfo=new cy(d),this.gpuDataManager=C1(this),this.programManager=new wx(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Sl(e.logLevel,!!e.debug),this.device.onuncapturederror=c=>{c.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${c.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Ft(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),n=this.pendingQueries.get(e);for(let a=0;a<t.length/2;a++){let u=n[a],l=u.kernelId,d=this.kernels.get(l),c=d.kernelType,o=d.kernelName,r=u.programName,i=u.inputTensorViews,s=u.outputTensorViews,p=t[a*2],h=t[a*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=p);let m=Number(p-this.queryTimeBase),b=Number(h-this.queryTimeBase);if(!Number.isSafeInteger(m)||!Number.isSafeInteger(b))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:i.map(x=>({dims:x.dims,dataType:Kt(x.dataType)})),outputsMetadata:s.map(x=>({dims:x.dims,dataType:Kt(x.dataType)})),kernelId:l,kernelType:c,kernelName:o,programName:r,startTime:m,endTime:b});else{let x="";i.forEach((_,S)=>{x+=`input[${S}]: [${_.dims}] | ${Kt(_.dataType)}, `});let $="";s.forEach((_,S)=>{$+=`output[${S}]: [${_.dims}] | ${Kt(_.dataType)}, `}),console.log(`[profiling] kernel "${l}|${c}|${o}|${r}" ${x}${$}start time: ${m} ns, execution time: ${b-m} ns`)}ho("GPU",`${r}::${p}::${h}`)}e.unmap(),this.pendingQueries.delete(e)}),Pt()}run(e,t,n,a,u,l){Ft(e.name);let d=[];for(let _=0;_<t.length;++_){let S=t[_].data;if(S===0)continue;let O=this.gpuDataManager.get(S);if(!O)throw new Error(`no GPU data for input: ${S}`);d.push(O)}let{outputs:c,dispatchGroup:o,programUniforms:r}=e.getRunData(t),i=n.length===0?c.map((_,S)=>S):n;if(i.length!==c.length)throw new Error(`Output size ${i.length} must be equal to ${c.length}.`);let s=[],p=[];for(let _=0;_<c.length;++_){if(!Number.isInteger(i[_])||i[_]<-3||i[_]>=l)throw new Error(`Invalid output index: ${i[_]}`);if(i[_]===-3)continue;let S=i[_]===-1,O=i[_]===-2,E=S||O?u(c[_].dataType,c[_].dims):a(i[_],c[_].dataType,c[_].dims);if(s.push(E),E.data===0)continue;let P=this.gpuDataManager.get(E.data);if(!P)throw new Error(`no GPU data for output: ${E.data}`);if(S&&this.temporaryData.push(P),O){let k=this.kernelPersistentData.get(this.currentKernelId);k||(k=[],this.kernelPersistentData.set(this.currentKernelId,k)),k.push(P)}p.push(P)}if(d.length!==t.length||p.length!==s.length){if(p.length===0)return Pt(e.name),s;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let h;if(r){let _=0,S=[];r.forEach(k=>{let I=typeof k.data=="number"?[k.data]:k.data;if(I.length===0)return;let L=k.type===10?2:4,G,ee;k.type===10?(ee=I.length>4?16:I.length>2?8:I.length*L,G=I.length>4?16:L*I.length):(ee=I.length<=2?I.length*L:16,G=16),_=Math.ceil(_/ee)*ee,S.push(_);let V=k.type===10?8:4;_+=I.length>4?Math.ceil(I.length/V)*G:I.length*L});let O=16;_=Math.ceil(_/O)*O;let E=new ArrayBuffer(_);r.forEach((k,I)=>{let L=S[I],G=typeof k.data=="number"?[k.data]:k.data;if(k.type===6)new Int32Array(E,L,G.length).set(G);else if(k.type===12)new Uint32Array(E,L,G.length).set(G);else if(k.type===10)new Uint16Array(E,L,G.length).set(G);else if(k.type===1)new Float32Array(E,L,G.length).set(G);else throw new Error(`Unsupported uniform type: ${Kt(k.type)}`)});let P=this.gpuDataManager.create(_,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(P.buffer,0,E,0,_),this.gpuDataManager.release(P.id),h={offset:0,size:_,buffer:P.buffer}}let m=this.programManager.normalizeDispatchGroupSize(o),b=m[1]===1&&m[2]===1,x=dy(e,t,b),$=this.programManager.getArtifact(x);if($||($=this.programManager.build(e,m),this.programManager.setArtifact(x,$),ve("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),r&&$.uniformVariablesInfo){if(r.length!==$.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${$.uniformVariablesInfo.length}, got ${r.length} in program "${$.programInfo.name}".`);for(let _=0;_<r.length;_++){let S=r[_],O=S.type,E=typeof S.data=="number"?1:S.data.length,[P,k]=$.uniformVariablesInfo[_];if(O!==P||E!==k)throw new Error(`Uniform variable ${_} mismatch: expect type ${P} with size ${k}, got type ${O} with size ${E} in program "${$.programInfo.name}".`)}}if(ve("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${m[0]}x${m[1]}x${m[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let _={kernelId:this.currentKernelId,programName:$.programInfo.name,inputTensorViews:t,outputTensorViews:s};this.pendingKernels.push(_),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(_)}return this.programManager.run($,d,p,m,h),Pt(e.name),s}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,n,a){let u=_x.get(e);if(!u)throw new Error(`kernel not implemented: ${e}`);let l={kernelType:e,kernelName:a,kernelEntry:u[0],attributes:[u[1],n]};this.kernels.set(t,l)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let n of t)this.gpuDataManager.release(n.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,n){let a=this.kernels.get(e);if(!a)throw new Error(`kernel not created: ${e}`);let u=a.kernelType,l=a.kernelName,d=a.kernelEntry,c=a.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${u}] ${l}" is not allowed to be called recursively`);this.currentKernelId=e,c[0]&&(c[1]=c[0](c[1]),c[0]=void 0),ve("info",()=>`[WebGPU] Start to run kernel "[${u}] ${l}"...`);let o=this.env.debug;this.temporaryData=[];try{return o&&this.device.pushErrorScope("validation"),d(t,c[1]),0}catch(r){return n.push(Promise.resolve(`[WebGPU] Kernel "[${u}] ${l}" failed. ${r}`)),1}finally{o&&n.push(this.device.popErrorScope().then(r=>r?`GPU validation error for kernel "[${u}] ${l}": ${r.message}`:null));for(let r of this.temporaryData)this.gpuDataManager.release(r.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,n,a){let u=this.sessionExternalDataMapping.get(e);u||(u=new Map,this.sessionExternalDataMapping.set(e,u));let l=u.get(t),d=this.gpuDataManager.registerExternalBuffer(n,a,l);return u.set(t,[d,n]),d}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(n=>this.gpuDataManager.unregisterExternalBuffer(n[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,n){return async()=>{let a=await Xu(this,e,t);return Ol(a.buffer,n)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ve("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ve("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ve("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),n=e.length;this.pendingKernels=[];for(let a=0;a<n;a++){let u=this.getComputePassEncoder(),l=e[a];this.writeTimestamp(this.pendingDispatchNumber*2),u.setPipeline(l.computePipeline),u.setBindGroup(0,l.bindGroup),u.dispatchWorkgroups(...l.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[a]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),$x={};nn($x,{init:()=>Tx});var oo,py,Tx,dA=C(()=>{"use strict";oe(),Zt(),ae(),bE(),oo=class Ix{constructor(t,n,a,u){this.module=t,this.dataType=n,this.data=a,this.dims=u}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=R.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(R.size(t)!==R.size(this.dims))throw new Error("Invalid new shape");return new Ix(this.module,this.dataType,this.data,t)}},py=class{constructor(e,t,n){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let a=e.PTR_SIZE,u=n/e.PTR_SIZE,l=a===4?"i32":"i64";this.opKernelContext=Number(e.getValue(a*u++,l));let d=Number(e.getValue(a*u++,l));this.outputCount=Number(e.getValue(a*u++,l)),this.customDataOffset=Number(e.getValue(a*u++,"*")),this.customDataSize=Number(e.getValue(a*u++,l));let c=[];for(let o=0;o<d;o++){let r=Number(e.getValue(a*u++,l)),i=Number(e.getValue(a*u++,"*")),s=Number(e.getValue(a*u++,l)),p=[];for(let h=0;h<s;h++)p.push(Number(e.getValue(a*u++,l)));c.push(new oo(e,r,i,p))}this.inputs=c}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let n=t?.inputs?.map(d=>typeof d=="number"?this.inputs[d]:d)??this.inputs,a=t?.outputs??[],u=(d,c,o)=>new oo(this.module,c,this.output(d,o),o),l=(d,c)=>{let o=Xr(d,c);if(!o)throw new Error(`Unsupported data type: ${d}`);let r=o>0?this.backend.gpuDataManager.create(o).id:0;return new oo(this.module,d,r,c)};return this.backend.run(e,n,a,u,l,this.outputCount)}output(e,t){let n=this.module.stackSave();try{let a=this.module.PTR_SIZE,u=a===4?"i32":"i64",l=this.module.stackAlloc((1+t.length)*a);this.module.setValue(l,t.length,u);for(let d=0;d<t.length;d++)this.module.setValue(l+a*(d+1),t[d],u);return this.module._JsepOutput(this.opKernelContext,e,l)}catch(a){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${a}`)}finally{this.module.stackRestore(n)}}},Tx=async(e,t,n,a)=>{let u=t.jsepInit;if(!u)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let l=(lA(),vn(vx)).WebGpuBackend,d=new l;await d.initialize(n,a),u("webgpu",[d,c=>d.alloc(Number(c)),c=>d.free(c),(c,o,r,i=!1)=>{if(i)ve("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(c)}, dst=${Number(o)}, size=${Number(r)}`),d.memcpy(Number(c),Number(o));else{ve("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(c)}, gpuDataId=${Number(o)}, size=${Number(r)}`);let s=t.HEAPU8.subarray(Number(c>>>0),Number(c>>>0)+Number(r));d.upload(Number(o),s)}},async(c,o,r)=>{ve("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${c}, dataOffset=${o}, size=${r}`),await d.download(Number(c),()=>t.HEAPU8.subarray(Number(o)>>>0,Number(o+r)>>>0))},(c,o,r)=>d.createKernel(c,Number(o),r,t.UTF8ToString(t._JsepGetNodeName(Number(o)))),c=>d.releaseKernel(c),(c,o,r,i)=>{ve("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${r}, kernel=${c}, contextDataOffset=${o}`);let s=new py(t,d,Number(o));return d.computeKernel(Number(c),s,i)},()=>d.captureBegin(),()=>d.captureEnd(),()=>d.replay()])}else{let l=new D1(n);u("webnn",[l,()=>l.reserveTensorId(),d=>l.releaseTensorId(d),async(d,c,o,r,i)=>l.ensureTensor(d,c,o,r,i),(d,c)=>{l.uploadTensor(d,c)},async(d,c)=>l.downloadTensor(d,c),(d,c)=>l.registerMLContext(d,c),!!n.trace])}}}),hy,Bl,Fl,ar,fy,Js,To,Ll,jl,Qs,Ul,Vl,ql,Sx=C(()=>{"use strict";tt(),fE(),mE(),oe(),an(),xl(),S1(),hy=(e,t)=>{ze()._OrtInit(e,t)!==0&&Ee("Can't initialize onnxruntime.")},Bl=async e=>{hy(e.wasm.numThreads,_o(e.logLevel))},Fl=async(e,t)=>{ze().asyncInit?.();let n=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(n){if(typeof n.limits!="object"||typeof n.features!="object"||typeof n.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=e.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let u=e.webgpu.forceFallbackAdapter;if(u!==void 0&&typeof u!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${u}"`);if(n=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:u}),!n)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let a=(dA(),vn($x)).init;t==="webgpu"&&await a("webgpu",ze(),e,n),t==="webnn"&&await a("webnn",ze(),e)}},ar=new Map,fy=e=>{let t=ze(),n=t.stackSave();try{let a=t.PTR_SIZE,u=t.stackAlloc(2*a);t._OrtGetInputOutputCount(e,u,u+a)!==0&&Ee("Can't get session input/output count.");let l=a===4?"i32":"i64";return[Number(t.getValue(u,l)),Number(t.getValue(u+a,l))]}finally{t.stackRestore(n)}},Js=(e,t)=>{let n=ze(),a=n.stackSave(),u=0;try{let l=n.PTR_SIZE,d=n.stackAlloc(2*l);n._OrtGetInputOutputMetadata(e,t,d,d+l)!==0&&Ee("Can't get session input/output metadata.");let c=Number(n.getValue(d,"*"));u=Number(n.getValue(d+l,"*"));let o=n.HEAP32[u/4];if(o===0)return[c,0];let r=n.HEAPU32[u/4+1],i=[];for(let s=0;s<r;s++){let p=Number(n.getValue(u+8+s*l,"*"));i.push(p!==0?n.UTF8ToString(p):Number(n.getValue(u+8+(s+r)*l,"*")))}return[c,o,i]}finally{n.stackRestore(a),u!==0&&n._OrtFree(u)}},To=e=>{let t=ze(),n=t._malloc(e.byteLength);if(n===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},Ll=async(e,t)=>{let n,a,u=ze();Array.isArray(e)?[n,a]=e:e.buffer===u.HEAPU8.buffer?[n,a]=[e.byteOffset,e.byteLength]:[n,a]=To(e);let l=0,d=0,c=0,o=[],r=[],i=[];try{if([d,o]=await I1(t),t?.externalData&&u.mountExternalData){let O=[];for(let E of t.externalData){let P=typeof E=="string"?E:E.path,k=typeof E=="string"?E:E.data;O.push(Il(k).then(I=>{u.mountExternalData(P,I)}))}await Promise.all(O)}for(let O of t?.executionProviders??[])if((typeof O=="string"?O:O.name)==="webnn"){if(u.shouldTransferToMLTensor=!1,typeof O!="string"){let E=O,P=E?.context,k=E?.gpuDevice,I=E?.deviceType,L=E?.powerPreference;P?u.currentContext=P:k?u.currentContext=await u.webnnCreateMLContext(k):u.currentContext=await u.webnnCreateMLContext({deviceType:I,powerPreference:L})}else u.currentContext=await u.webnnCreateMLContext();break}l=await u._OrtCreateSession(n,a,d),u.webgpuOnCreateSession?.(l),l===0&&Ee("Can't create a session."),u.jsepOnCreateSession?.(),u.currentContext&&(u.webnnRegisterMLContext(l,u.currentContext),u.currentContext=void 0,u.shouldTransferToMLTensor=!0);let[s,p]=fy(l),h=!!t?.enableGraphCapture,m=[],b=[],x=[],$=[],_=[];for(let O=0;O<s;O++){let[E,P,k]=Js(l,O);E===0&&Ee("Can't get an input name."),r.push(E);let I=u.UTF8ToString(E);m.push(I),x.push(P===0?{name:I,isTensor:!1}:{name:I,isTensor:!0,type:Kt(P),shape:k})}for(let O=0;O<p;O++){let[E,P,k]=Js(l,O+s);E===0&&Ee("Can't get an output name."),i.push(E);let I=u.UTF8ToString(E);b.push(I),$.push(P===0?{name:I,isTensor:!1}:{name:I,isTensor:!0,type:Kt(P),shape:k});{if(h&&t?.preferredOutputLocation===void 0){_.push("gpu-buffer");continue}let L=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[I]??"cpu",G=u.webnnIsGraphOutput;if(L==="cpu"&&G&&G(l,I)){_.push("ml-tensor-cpu-output");continue}if(L!=="cpu"&&L!=="cpu-pinned"&&L!=="gpu-buffer"&&L!=="ml-tensor")throw new Error(`Not supported preferred output location: ${L}.`);if(h&&L!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${L}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);_.push(L)}}let S=null;return _.some(O=>O==="gpu-buffer"||O==="ml-tensor"||O==="ml-tensor-cpu-output")&&(c=u._OrtCreateBinding(l),c===0&&Ee("Can't create IO binding."),S={handle:c,outputPreferredLocations:_,outputPreferredLocationsEncoded:_.map(O=>O==="ml-tensor-cpu-output"?"ml-tensor":O).map(O=>Ku(O))}),ar.set(l,[l,r,i,S,h,!1]),[l,m,b,x,$]}catch(s){throw r.forEach(p=>u._OrtFree(p)),i.forEach(p=>u._OrtFree(p)),c!==0&&u._OrtReleaseBinding(c)!==0&&Ee("Can't release IO binding."),l!==0&&u._OrtReleaseSession(l)!==0&&Ee("Can't release session."),s}finally{u._free(n),d!==0&&u._OrtReleaseSessionOptions(d)!==0&&Ee("Can't release session options."),o.forEach(s=>u._free(s)),u.unmountExternalData?.()}},jl=e=>{let t=ze(),n=ar.get(e);if(!n)throw new Error(`cannot release session. invalid session id: ${e}`);let[a,u,l,d,c]=n;d&&(c&&t._OrtClearBoundOutputs(d.handle)!==0&&Ee("Can't clear bound outputs."),t._OrtReleaseBinding(d.handle)!==0&&Ee("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),u.forEach(o=>t._OrtFree(o)),l.forEach(o=>t._OrtFree(o)),t._OrtReleaseSession(a)!==0&&Ee("Can't release session."),ar.delete(e)},Qs=async(e,t,n,a,u,l,d=!1)=>{if(!e){t.push(0);return}let c=ze(),o=c.PTR_SIZE,r=e[0],i=e[1],s=e[3],p=s,h,m;if(r==="string"&&(s==="gpu-buffer"||s==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(d&&s!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${l} when enableGraphCapture is true.`);if(s==="gpu-buffer"){let $=e[2].gpuBuffer;m=Xr(Kr(r),i);{let _=c.jsepRegisterBuffer;if(!_)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');h=_(a,l,$,m)}}else if(s==="ml-tensor"){let $=e[2].mlTensor;m=Xr(Kr(r),i);let _=c.webnnRegisterMLTensor;if(!_)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');h=_(a,$,Kr(r),i)}else{let $=e[2];if(Array.isArray($)){m=o*$.length,h=c._malloc(m),n.push(h);for(let _=0;_<$.length;_++){if(typeof $[_]!="string")throw new TypeError(`tensor data at index ${_} is not a string`);c.setValue(h+_*o,At($[_],n),"*")}}else{let _=c.webnnIsGraphInput,S=c.webnnIsGraphOutput;if(r!=="string"&&_&&S){let O=c.UTF8ToString(u);if(_(a,O)||S(a,O)){let E=Kr(r);m=Xr(E,i),p="ml-tensor";let P=c.webnnCreateTemporaryTensor,k=c.webnnUploadTensor;if(!P||!k)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let I=await P(a,E,i);k(I,new Uint8Array($.buffer,$.byteOffset,$.byteLength)),h=I}else m=$.byteLength,h=c._malloc(m),n.push(h),c.HEAPU8.set(new Uint8Array($.buffer,$.byteOffset,m),h)}else m=$.byteLength,h=c._malloc(m),n.push(h),c.HEAPU8.set(new Uint8Array($.buffer,$.byteOffset,m),h)}}let b=c.stackSave(),x=c.stackAlloc(4*i.length);try{i.forEach((_,S)=>c.setValue(x+S*o,_,o===4?"i32":"i64"));let $=c._OrtCreateTensor(Kr(r),h,m,x,i.length,Ku(p));$===0&&Ee(`Can't create tensor for input/output. session=${a}, index=${l}.`),t.push($)}finally{c.stackRestore(b)}},Ul=async(e,t,n,a,u,l)=>{let d=ze(),c=d.PTR_SIZE,o=ar.get(e);if(!o)throw new Error(`cannot run inference. invalid session id: ${e}`);let r=o[0],i=o[1],s=o[2],p=o[3],h=o[4],m=o[5],b=t.length,x=a.length,$=0,_=[],S=[],O=[],E=[],P=[],k=d.stackSave(),I=d.stackAlloc(b*c),L=d.stackAlloc(b*c),G=d.stackAlloc(x*c),ee=d.stackAlloc(x*c);try{[$,_]=T1(l),Yr("wasm prepareInputOutputTensor");for(let v=0;v<b;v++)await Qs(n[v],S,E,e,i[t[v]],t[v],h);for(let v=0;v<x;v++)await Qs(u[v],O,E,e,s[a[v]],b+a[v],h);Jr("wasm prepareInputOutputTensor");for(let v=0;v<b;v++)d.setValue(I+v*c,S[v],"*"),d.setValue(L+v*c,i[t[v]],"*");for(let v=0;v<x;v++)d.setValue(G+v*c,O[v],"*"),d.setValue(ee+v*c,s[a[v]],"*");if(p&&!m){let{handle:v,outputPreferredLocations:N,outputPreferredLocationsEncoded:j}=p;if(i.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${i.length}).`);Yr("wasm bindInputsOutputs");for(let X=0;X<b;X++){let W=t[X];await d._OrtBindInput(v,i[W],S[X])!==0&&Ee(`Can't bind input[${X}] for session=${e}.`)}for(let X=0;X<x;X++){let W=a[X];u[X]?.[3]?(P.push(O[X]),d._OrtBindOutput(v,s[W],O[X],0)!==0&&Ee(`Can't bind pre-allocated output[${X}] for session=${e}.`)):d._OrtBindOutput(v,s[W],0,j[W])!==0&&Ee(`Can't bind output[${X}] to ${N[X]} for session=${e}.`)}Jr("wasm bindInputsOutputs"),ar.set(e,[r,i,s,p,h,!0])}d.jsepOnRunStart?.(r),d.webnnOnRunStart?.(r);let V;p?V=await d._OrtRunWithBinding(r,p.handle,x,G,$):V=await d._OrtRun(r,L,I,b,ee,x,G,$),V!==0&&Ee("failed to call OrtRun().");let D=[],se=[];Yr("wasm ProcessOutputTensor");for(let v=0;v<x;v++){let N=Number(d.getValue(G+v*c,"*"));if(N===O[v]||P.includes(O[v])){D.push(u[v]),N!==O[v]&&d._OrtReleaseTensor(N)!==0&&Ee("Can't release tensor.");continue}let j=d.stackSave(),X=d.stackAlloc(4*c),W=!1,te,F=0;try{d._OrtGetTensorData(N,X,X+c,X+2*c,X+3*c)!==0&&Ee(`Can't access output tensor data on index ${v}.`);let J=c===4?"i32":"i64",K=Number(d.getValue(X,J));F=d.getValue(X+c,"*");let q=d.getValue(X+c*2,"*"),be=Number(d.getValue(X+c*3,J)),we=[];for(let Ae=0;Ae<be;Ae++)we.push(Number(d.getValue(q+Ae*c,J)));d._OrtFree(q)!==0&&Ee("Can't free memory for tensor dims.");let ye=we.reduce((Ae,Le)=>Ae*Le,1);te=Kt(K);let Ve=p?.outputPreferredLocations[a[v]];if(te==="string"){if(Ve==="gpu-buffer"||Ve==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ae=[];for(let Le=0;Le<ye;Le++){let ot=d.getValue(F+Le*c,"*"),xr=d.getValue(F+(Le+1)*c,"*"),ki=Le===ye-1?void 0:xr-ot;Ae.push(d.UTF8ToString(ot,ki))}D.push([te,we,Ae,"cpu"])}else if(Ve==="gpu-buffer"&&ye>0){let Ae=d.jsepGetBuffer;if(!Ae)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Le=Ae(F),ot=Xr(K,ye);if(ot===void 0||!$l(te))throw new Error(`Unsupported data type: ${te}`);W=!0,D.push([te,we,{gpuBuffer:Le,download:d.jsepCreateDownloader(Le,ot,te),dispose:()=>{d._OrtReleaseTensor(N)!==0&&Ee("Can't release tensor.")}},"gpu-buffer"])}else if(Ve==="ml-tensor"&&ye>0){let Ae=d.webnnEnsureTensor,Le=d.webnnIsGraphInputOutputTypeSupported;if(!Ae||!Le)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Xr(K,ye)===void 0||!Tl(te))throw new Error(`Unsupported data type: ${te}`);if(!Le(e,te,!1))throw new Error(`preferredLocation "ml-tensor" for ${te} output is not supported by current WebNN Context.`);let ot=await Ae(e,F,K,we,!1);W=!0,D.push([te,we,{mlTensor:ot,download:d.webnnCreateMLTensorDownloader(F,te),dispose:()=>{d.webnnReleaseTensorId(F),d._OrtReleaseTensor(N)}},"ml-tensor"])}else if(Ve==="ml-tensor-cpu-output"&&ye>0){let Ae=d.webnnCreateMLTensorDownloader(F,te)(),Le=D.length;W=!0,se.push((async()=>{let ot=[Le,await Ae];return d.webnnReleaseTensorId(F),d._OrtReleaseTensor(N),ot})()),D.push([te,we,[],"cpu"])}else{let Ae=Do(te),Le=new Ae(ye);new Uint8Array(Le.buffer,Le.byteOffset,Le.byteLength).set(d.HEAPU8.subarray(F,F+Le.byteLength)),D.push([te,we,Le,"cpu"])}}finally{d.stackRestore(j),te==="string"&&F&&d._free(F),W||d._OrtReleaseTensor(N)}}p&&!h&&(d._OrtClearBoundOutputs(p.handle)!==0&&Ee("Can't clear bound outputs."),ar.set(e,[r,i,s,p,h,!1]));for(let[v,N]of await Promise.all(se))D[v][2]=N;return Jr("wasm ProcessOutputTensor"),D}finally{d.webnnOnRunEnd?.(r),d.stackRestore(k),S.forEach(V=>d._OrtReleaseTensor(V)),O.forEach(V=>d._OrtReleaseTensor(V)),E.forEach(V=>d._free(V)),$!==0&&d._OrtReleaseRunOptions($),_.forEach(V=>d._free(V))}},Vl=e=>{let t=ze(),n=ar.get(e);if(!n)throw new Error("invalid session id");let a=n[0],u=t._OrtEndProfiling(a);u===0&&Ee("Can't get an profile file name."),t._OrtFree(u)},ql=e=>{let t=[];for(let n of e){let a=n[2];!Array.isArray(a)&&"buffer"in a&&t.push(a.buffer)}return t}}),sr,gt,fn,ti,ri,ao,eu,so,Dr,Cr,my,Ox,Ex,Ax,Px,kx,Dx,Cx,Nx=C(()=>{"use strict";tt(),Sx(),an(),wl(),sr=()=>!!le.wasm.proxy&&typeof document<"u",fn=!1,ti=!1,ri=!1,so=new Map,Dr=(e,t)=>{let n=so.get(e);n?n.push(t):so.set(e,[t])},Cr=()=>{if(fn||!ti||ri||!gt)throw new Error("worker not ready")},my=e=>{switch(e.data.type){case"init-wasm":fn=!1,e.data.err?(ri=!0,eu[1](e.data.err)):(ti=!0,eu[0]()),ao&&(URL.revokeObjectURL(ao),ao=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=so.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},Ox=async()=>{if(!ti){if(fn)throw new Error("multiple calls to 'initWasm()' detected.");if(ri)throw new Error("previous call to 'initWasm()' failed.");if(fn=!0,sr())return new Promise((e,t)=>{gt?.terminate(),x1().then(([n,a])=>{try{gt=a,gt.onerror=l=>t(l),gt.onmessage=my,eu=[e,t];let u={type:"init-wasm",in:le};!u.in.wasm.wasmPaths&&(n||Hu)&&(u.in.wasm.wasmPaths={wasm:new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href}),gt.postMessage(u),ao=n}catch(u){t(u)}},t)});try{await vl(le.wasm),await Bl(le),ti=!0}catch(e){throw ri=!0,e}finally{fn=!1}}},Ex=async e=>{if(sr())return Cr(),new Promise((t,n)=>{Dr("init-ep",[t,n]);let a={type:"init-ep",in:{epName:e,env:le}};gt.postMessage(a)});await Fl(le,e)},Ax=async e=>sr()?(Cr(),new Promise((t,n)=>{Dr("copy-from",[t,n]);let a={type:"copy-from",in:{buffer:e}};gt.postMessage(a,[e.buffer])})):To(e),Px=async(e,t)=>{if(sr()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Cr(),new Promise((n,a)=>{Dr("create",[n,a]);let u={type:"create",in:{model:e,options:{...t}}},l=[];e instanceof Uint8Array&&l.push(e.buffer),gt.postMessage(u,l)})}else return Ll(e,t)},kx=async e=>{if(sr())return Cr(),new Promise((t,n)=>{Dr("release",[t,n]);let a={type:"release",in:e};gt.postMessage(a)});jl(e)},Dx=async(e,t,n,a,u,l)=>{if(sr()){if(n.some(d=>d[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(u.some(d=>d))throw new Error("pre-allocated output tensor is not supported for proxy.");return Cr(),new Promise((d,c)=>{Dr("run",[d,c]);let o=n,r={type:"run",in:{sessionId:e,inputIndices:t,inputs:o,outputIndices:a,options:l}};gt.postMessage(r,ql(o))})}else return Ul(e,t,n,a,u,l)},Cx=async e=>{if(sr())return Cr(),new Promise((t,n)=>{Dr("end-profiling",[t,n]);let a={type:"end-profiling",in:e};gt.postMessage(a)});Vl(e)}}),tu,gy,zx,cA=C(()=>{"use strict";tt(),Nx(),oe(),_l(),S1(),tu=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},gy=e=>{switch(e[3]){case"cpu":return new it(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!$l(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:a,dispose:u}=e[2];return it.fromGpuBuffer(n,{dataType:t,dims:e[1],download:a,dispose:u})}case"ml-tensor":{let t=e[0];if(!Tl(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:a,dispose:u}=e[2];return it.fromMLTensor(n,{dataType:t,dims:e[1],download:a,dispose:u})}default:throw new Error(`invalid data location: ${e[3]}`)}},zx=class{async fetchModelAndCopyToWasmMemory(e){return Ax(await Il(e))}async loadModel(e,t){Ft();let n;typeof e=="string"?n=await this.fetchModelAndCopyToWasmMemory(e):n=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Px(n,t),Pt()}async dispose(){return kx(this.sessionId)}async run(e,t,n){Ft();let a=[],u=[];Object.entries(e).forEach(s=>{let p=s[0],h=s[1],m=this.inputNames.indexOf(p);if(m===-1)throw new Error(`invalid input '${p}'`);a.push(h),u.push(m)});let l=[],d=[];Object.entries(t).forEach(s=>{let p=s[0],h=s[1],m=this.outputNames.indexOf(p);if(m===-1)throw new Error(`invalid output '${p}'`);l.push(h),d.push(m)});let c=a.map((s,p)=>tu(s,()=>`input "${this.inputNames[u[p]]}"`)),o=l.map((s,p)=>s?tu(s,()=>`output "${this.outputNames[d[p]]}"`):null),r=await Dx(this.sessionId,u,c,d,o,n),i={};for(let s=0;s<r.length;s++)i[this.outputNames[d[s]]]=l[s]??gy(r[s]);return Pt(),i}startProfiling(){}endProfiling(){Cx(this.sessionId)}}}),Rx={};nn(Rx,{OnnxruntimeWebAssemblyBackend:()=>sl,initializeFlags:()=>al,wasmBackend:()=>Mx});var al,sl,Mx,pA=C(()=>{"use strict";tt(),Nx(),cA(),al=()=>{(typeof le.wasm.initTimeout!="number"||le.wasm.initTimeout<0)&&(le.wasm.initTimeout=0);let e=le.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),le.wasm.simd=!1),typeof le.wasm.proxy!="boolean"&&(le.wasm.proxy=!1),typeof le.wasm.trace!="boolean"&&(le.wasm.trace=!1),typeof le.wasm.numThreads!="number"||!Number.isInteger(le.wasm.numThreads)||le.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)le.wasm.numThreads=1;else{let t=typeof navigator>"u"?ru("node:os").cpus().length:navigator.hardwareConcurrency;le.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},sl=class{async init(e){al(),await Ox(),await Ex(e)}async createInferenceSessionHandler(e,t){let n=new zx;return await n.loadModel(e,t),n}},Mx=new sl});tt();tt();tt();var hA="1.30.0";{let e=(cE(),vn(m1)).onnxjsBackend;Zr("webgl",e,-10)}{let e=(pA(),vn(Rx)).wasmBackend;Zr("webgpu",e,5),Zr("webnn",e,5),Zr("cpu",e,10),Zr("wasm",e,10)}Object.defineProperty(le.versions,"web",{value:hA,enumerable:!0});var Lx={landmarker:"64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff",swapperFp16:"c4eccca86ad177586c85c28bf1a64a9d9ed237e283a15818d831f7facfd3f420",swapperFp32:"a290273ed497312095dac48cdef20feec9d5208298223dd01288ab202b54bea7",arcface:"4c06341c33c2ca1f86781dab0e829f88ad5b64be9fba56e56bc9ebdefc619e43",segmenter:"c6748b1253a99067ef71f7e26ca71096cd449baefa8f101900ea23016507e0e0",hyperswap:"c0e98a8a03a238f461ed3d2570e426b49f46745ee400854a60dceeb70c246add"},qP={url:"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",sha256:Lx.landmarker,bytes:3758596},GP={url:"https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/1/selfie_multiclass_256x256.tflite",sha256:Lx.segmenter,bytes:16371837},mA="heisenbert-faceswap-models-v1";async function jx(e){let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(n=>n.toString(16).padStart(2,"0")).join("")}var Gl=3,Bx=8*1024*1024;function gA(e){try{return new URL(e,typeof location>"u"?void 0:location.href).host}catch{return e.split(/[?#]/)[0]}}var jt=class extends Error{model;stage;host;status;retryable;attempts=0;constructor(t,n,a,u,l=!1,d,c){let o=gA(a),r={swapper:"\u63DB\u9762\u6A21\u578B",hyperswap:"\u9AD8\u6E05\u63DB\u9762\u6A21\u578B",arcface:"\u8EAB\u4EFD\u6A21\u578B",landmarker:"\u4EBA\u81C9\u8FFD\u8E64\u6A21\u578B",segmenter:"\u906E\u64CB\u6A21\u578B"},i={configuration:"\u6AA2\u67E5\u8A2D\u5B9A",fetch:"\u9023\u63A5\u4E0B\u8F09\u4F86\u6E90",response:"\u6AA2\u67E5\u4F86\u6E90\u56DE\u61C9",read:"\u8B80\u53D6\u6A21\u578B\u5167\u5BB9",verify:"\u6821\u9A57\u6A21\u578B"};super(`${r[t]?`${r[t]}\uFF08${t}\uFF09`:t}\u4E0B\u8F09\u5931\u6557\uFF1A${i[n]} [${n}]\uFF0C\u4F86\u6E90 ${o}${d===void 0?n==="fetch"?"\uFF08\u672A\u6536\u5230 HTTP \u56DE\u61C9\uFF09":"":` (HTTP ${d})`}\u3002${u}`,{cause:c}),this.name="ModelDownloadError",this.model=t,this.stage=n,this.host=o,this.status=d,this.retryable=l}},Co=(e,t)=>t?.aborted||e instanceof Error&&e.name==="AbortError",Fx=e=>e instanceof Error?e.message:String(e);async function bA(e,t,n,a,u){u?.throwIfAborted();let l;try{l=await fetch(n,{signal:u,credentials:"omit"})}catch(i){throw Co(i,u)?i:new jt(e,"fetch",n,Fx(i),!0,void 0,i)}if(!l.ok)throw await l.body?.cancel().catch(()=>{}),new jt(e,"response",n,l.statusText||"The host rejected the model request.",l.status===429||l.status>=500,l.status);if(!l.body)throw new jt(e,"response",n,"The host returned no model body.",!1,l.status);if(l.headers.get("content-type")?.toLowerCase().startsWith("text/html"))throw await l.body.cancel().catch(()=>{}),new jt(e,"response",n,"The host answers with a web page, not a model.",!1,l.status);let d=Number(l.headers.get("content-length"))||t.bytes||0,c=l.body.getReader(),o=new Uint8Array(d),r=0;try{for(;;){let i;try{i=await c.read()}catch(p){throw Co(p,u)?p:new jt(e,"read",n,`Reading stopped after ${r} bytes${d?` of ${d}`:""}. ${Fx(p)}${r>Bx?" Automatic restart is disabled after a large partial download.":""}`,r<=Bx,l.status,p)}if(u?.throwIfAborted(),i.done)break;let s=i.value;if(r+s.byteLength>o.byteLength){let p=new Uint8Array(Math.max(r+s.byteLength,o.byteLength*2));p.set(o.subarray(0,r)),o=p}o.set(s,r),r+=s.byteLength,a?.({model:e,loaded:r,total:Math.max(d,r)})}}finally{c.releaseLock()}if(r<o.byteLength&&(o=o.slice(0,r)),t.sha256&&await jx(o.buffer)!==t.sha256.toLowerCase())throw new jt(e,"verify",n,"The model didn\u2019t match its fingerprint; not used.",!1,l.status);return u?.throwIfAborted(),o.buffer}async function Ux(e,t,n,a){a?.throwIfAborted();let u=[...new Set([t.url,...t.fallbackUrls??[]])];if(u.length>1&&!t.sha256)throw new jt(e,"configuration",t.url,"Fallback URLs require one shared SHA-256 fingerprint.");let l=t.sha256?.toLowerCase(),d=typeof caches<"u"?await caches.open(mA).catch(()=>null):null,c=t.url,o=await d?.match(c).catch(()=>{}),r=async h=>{await d?.put(c,new Response(h,{headers:{"content-type":"application/octet-stream",...l&&{"x-sha256":l}}})).catch(()=>{})};if(o&&(!l||!o.headers.get("x-sha256")||o.headers.get("x-sha256")?.toLowerCase()===l)){let h;try{h=await o.arrayBuffer()}catch(m){if(Co(m,a))throw m}if(a?.throwIfAborted(),h&&(!l||o.headers.get("x-sha256")||await jx(h)===l))return l&&!o.headers.get("x-sha256")&&await r(h),a?.throwIfAborted(),n?.({model:e,loaded:h.byteLength,total:h.byteLength}),h}let i=0,s=!1,p;for(let h of u){for(;i<Gl;){i++;try{let m=await bA(e,t,h,n,a);return await r(m),a?.throwIfAborted(),m}catch(m){if(Co(m,a)||!(m instanceof jt)||(m.attempts=i,!m.retryable))throw m;if(p=m,!s&&i<Gl){s=!0;continue}break}}if(i>=Gl)break}throw p.message+=`\uFF08\u5DF2\u5617\u8A66 ${i} \u6B21\u8ACB\u6C42\uFF0C\u81EA\u52D5\u5617\u8A66\u5DF2\u505C\u6B62\u3002\uFF09`,p}function yA(e,t){let n=e.triangles,a=new Float32Array(n.length/3);for(let u=0;u<a.length;u++){let l=n[u*3]*2,d=n[u*3+1]*2,c=n[u*3+2]*2;a[u]=(t[d]-t[l])*(t[c+1]-t[l+1])-(t[d+1]-t[l+1])*(t[c]-t[l])}return a}function No(e,t){let n=yA(e,t),a=e.triangles,u=n.length,l=n.reduce((i,s)=>i+s,0)>=0?1:-1,d=n.map(i=>i*l<0?1:0),c=new Uint8Array(e.weights.length),o=!0;for(let i=0;i<u;i++)d[i]&&(e.contour[a[i*3]]||e.contour[a[i*3+1]]||e.contour[a[i*3+2]])&&(c[a[i*3]]=c[a[i*3+1]]=c[a[i*3+2]]=1);for(;o;){o=!1;for(let i=0;i<u;i++){if(!d[i])continue;let[s,p,h]=[a[i*3],a[i*3+1],a[i*3+2]];(c[s]||c[p]||c[h])&&!(c[s]&&c[p]&&c[h])&&(c[s]=c[p]=c[h]=1,o=!0)}}let r=e.weights.slice();for(let i=0;i<u;i++){if(d[i])continue;let s=[a[i*3],a[i*3+1],a[i*3+2]];if(s.some(p=>c[p]))for(let p of s)r[p]=c[p]?0:Math.min(r[p],.5)}return{front:l,away:d,weights:r}}var _A=[[38.2946,51.6963],[73.5318,51.5014],[56.0252,71.7366],[41.5493,92.3655],[70.7299,92.2041]];function Wl(e){let t=e%112===0?e/112:e/128,n=e%112===0?0:8*t;return _A.map(([a,u])=>[a*t+n,u*t])}function Ti(e,t){let n=e.length,a=0,u=0,l=0,d=0;for(let p=0;p<n;p++)a+=e[p][0],u+=e[p][1],l+=t[p][0],d+=t[p][1];a/=n,u/=n,l/=n,d/=n;let c=0,o=0,r=0;for(let p=0;p<n;p++){let h=e[p][0]-a,m=e[p][1]-u,b=t[p][0]-l,x=t[p][1]-d;c+=h*b+m*x,o+=h*x-m*b,r+=h*h+m*m}let i=r?c/r:1,s=r?o/r:0;return[i,-s,l-(i*a-s*u),s,i,d-(s*a+i*u)]}function Gx([e,t,n,a,u,l]){let d=e*u-t*a;return[u/d,-t/d,(t*l-n*u)/d,-a/d,e/d,(n*a-e*l)/d]}var zo=([e,t,n,a,u,l],[d,c])=>[e*d+t*c+n,a*d+u*c+l],Wx=([e,t,n,a,u,l])=>[e,a,t,u,n,l],wA=[468,473],Vx=[[33,133],[362,263]],vA=1,qx=[61,291];function Ro(e,t,n,a=3){let u=i=>[e[i*a]*t,e[i*a+1]*n],l=(i,s)=>{let p=u(i),h=u(s);return[(p[0]+h[0])/2,(p[1]+h[1])/2]},d=e.length>=478*a,c=i=>{let s=l(Vx[i][0],Vx[i][1]);if(!d)return s;let p=u(wA[i]);return[p[0]*.6+s[0]*.4,p[1]*.6+s[1]*.4]},o=[c(0),c(1)].sort((i,s)=>i[0]-s[0]),r=[u(qx[0]),u(qx[1])].sort((i,s)=>i[0]-s[0]);return[o[0],o[1],u(vA),r[0],r[1]]}var Hx=[{center:468,rim:[33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7]},{center:473,rim:[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249]}],Hl={upper:[78,191,80,81,82,13,312,311,310,415,308],lower:[78,95,88,178,87,14,317,402,318,324,308]},Kx=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];var xA=70,$A=Object.freeze({eyes:12,mouth:16,skin:90,contour:120});function Xx(e,t){let n=Math.max(0,e),a=o=>Math.min(1,n/o);if(!t){let o=a(xA);return[o,o,o,o]}let{eyes:u,mouth:l,skin:d,contour:c}=$A;return[a(u),a(l),a(d),a(c)]}function Zx(e){let t=e.weights.length,n=Array.from({length:t},()=>new Set);for(let r=0;r<e.triangles.length;r+=3){let[i,s,p]=e.triangles.subarray(r,r+3);n[i].add(s).add(p),n[s].add(i).add(p),n[p].add(i).add(s)}let a=r=>{let i=new Int32Array(t).fill(-1),s=[];for(let p of r)p<t&&i[p]===-1&&(i[p]=0,s.push(p));for(let p=0;p<s.length;p++){let h=s[p];if(!(i[h]>=2))for(let m of n[h])i[m]===-1&&(i[m]=i[h]+1,s.push(m))}return i},u=a(Hx.flatMap(({center:r,rim:i})=>[r,...i])),l=a([...Hl.upper,...Hl.lower,61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185]),d=a(Array.from(e.contour.keys()).filter(r=>e.contour[r])),c=r=>r===0?1:r===1?.75:r===2?.25:0,o=new Float32Array(t*4);for(let r=0;r<t;r++){let i=c(u[r]),s=c(l[r]),p=i+s,h=i/Math.max(1,p),m=s/Math.max(1,p),b=Math.max(0,1-h-m),x=b*c(d[r]);o.set([h,m,b-x,x],r*4)}return o}var TA=`#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,IA=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D frame;
out vec4 color;
void main() { color = texture(frame, uv); }`,SA=`#version 300 es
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
}`,OA=`#version 300 es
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
}`;function Yx(e,t,n){let a=e.createProgram();for(let[u,l]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let d=e.createShader(u);if(e.shaderSource(d,l),e.compileShader(d),!e.getShaderParameter(d,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(d)??"shader");e.attachShader(a,d)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(a)??"program");return a}function Kl(e){let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}var Ii=class{canvas;gl;frameProg;faceProg;previousTexLocation;frameTex;skinTex;posBuf;weightBuf;mesh;slots;current=-1;hasPrevious=!1;regionalUpdates=!1;count;constructor(t){this.canvas=new OffscreenCanvas(2,2);let n=this.canvas.getContext("webgl2",{alpha:!1,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!n)throw new Error("WebGL2 is needed to draw the swapped face.");this.gl=n,this.frameProg=Yx(n,TA,IA),this.faceProg=Yx(n,SA,OA),this.previousTexLocation=n.getAttribLocation(this.faceProg,"previousTex"),this.frameTex=Kl(n),this.skinTex=Kl(n),n.pixelStorei(n.UNPACK_ALIGNMENT,1),this.setSkin(null);let a=t.weights.length,u=(r,i,s)=>{let p=n.createBuffer();return n.bindBuffer(i,p),n.bufferData(i,r,s),p};this.posBuf=u(new Float32Array(a*2),n.ARRAY_BUFFER,n.DYNAMIC_DRAW),this.mesh=t;let l=this.weightBuf=u(t.weights,n.ARRAY_BUFFER,n.DYNAMIC_DRAW),d=u(Zx(t),n.ARRAY_BUFFER,n.STATIC_DRAW),c=u(t.triangles,n.ELEMENT_ARRAY_BUFFER,n.STATIC_DRAW),o=(r,i,s)=>{let p=n.getAttribLocation(this.faceProg,r);n.bindBuffer(n.ARRAY_BUFFER,i),n.enableVertexAttribArray(p),n.vertexAttribPointer(p,s,n.FLOAT,!1,0,0)};this.slots=[0,1].map(()=>{let r=u(new Float32Array(a*2),n.ARRAY_BUFFER,n.DYNAMIC_DRAW),i=n.createVertexArray();return n.bindVertexArray(i),o("pos",this.posBuf,2),o("tex",r,2),o("previousTex",r,2),o("weight",l,1),o("region",d,4),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,c),n.bindVertexArray(null),{tex:Kl(n),texBuf:r,vao:i,since:0}}),this.count=t.triangles.length}setFace(t,n){let a=this.gl;this.hasPrevious=this.current>=0,this.current=(this.current+1)%2;let u=this.slots[this.current];a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,u.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t),a.bindBuffer(a.ARRAY_BUFFER,u.texBuf),a.bufferSubData(a.ARRAY_BUFFER,0,n),u.since=performance.now()}clearFace(){this.current=-1,this.hasPrevious=!1}setRegionalUpdates(t){this.regionalUpdates=t}setSkin(t){let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.skinTex),t?n.texImage2D(n.TEXTURE_2D,0,n.R8,t.width,t.height,0,n.RED,n.UNSIGNED_BYTE,t.data):n.texImage2D(n.TEXTURE_2D,0,n.R8,1,1,0,n.RED,n.UNSIGNED_BYTE,new Uint8Array([255]))}drawFrame(t,n,a){let u=this.gl;(this.canvas.width!==n||this.canvas.height!==a)&&(this.canvas.width=n,this.canvas.height=a),u.viewport(0,0,n,a),u.disable(u.BLEND),u.disable(u.CULL_FACE),u.useProgram(this.frameProg),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,this.frameTex),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,t),u.drawArrays(u.TRIANGLES,0,3)}place(t){let n=this.gl,{front:a,weights:u}=No(this.mesh,t);n.bindBuffer(n.ARRAY_BUFFER,this.posBuf),n.bufferSubData(n.ARRAY_BUFFER,0,t),n.bindBuffer(n.ARRAY_BUFFER,this.weightBuf),n.bufferSubData(n.ARRAY_BUFFER,0,u),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.frontFace(a>0?n.CW:n.CCW)}beginFaces(t,n,a,[u,l,d,c,o,r]=[1,0,0,0,1,0]){let i=this.gl;i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.useProgram(this.faceProg),i.uniform2f(i.getUniformLocation(this.faceProg,"size"),t,n),i.uniform1i(i.getUniformLocation(this.faceProg,"hasPrevious"),0),i.uniform4f(i.getUniformLocation(this.faceProg,"fades"),1,1,1,1),i.uniformMatrix3fv(i.getUniformLocation(this.faceProg,"ride"),!1,[u,c,0,l,o,0,d,r,1]),i.activeTexture(i.TEXTURE1),this.setSkin(a),i.uniform1i(i.getUniformLocation(this.faceProg,"skin"),1),i.uniform1i(i.getUniformLocation(this.faceProg,"face"),0),i.uniform1i(i.getUniformLocation(this.faceProg,"previousFace"),2)}drawFace(t,n=t){let a=this.gl;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,t.tex),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,n.tex),a.bindVertexArray(t.vao),a.bindBuffer(a.ARRAY_BUFFER,n.texBuf),a.vertexAttribPointer(this.previousTexLocation,2,a.FLOAT,!1,0,0),a.drawElements(a.TRIANGLES,this.count,a.UNSIGNED_SHORT,0)}drawStill(t,n,a,u,l){let d=this.gl;if(this.drawFrame(t,n,a),!!u.length){this.beginFaces(n,a,l);for(let c of u)this.current=-1,this.setFace(c.image,c.uv),this.hasPrevious=!1,this.place(c.points),d.uniform1f(d.getUniformLocation(this.faceProg,"strength"),1),this.drawFace(this.slots[this.current]);d.bindVertexArray(null)}}draw(t,n,a,u,l,d=null,c){let o=this.gl;if(this.drawFrame(t,n,a),!u||this.current<0||l<=.001)return!1;this.beginFaces(n,a,d,c),this.place(u);let r=this.slots[this.current],i=Xx(performance.now()-r.since,this.regionalUpdates),s=this.hasPrevious&&i.some(p=>p<1);return o.uniform1f(o.getUniformLocation(this.faceProg,"strength"),l),o.uniform4f(o.getUniformLocation(this.faceProg,"fades"),...i),o.uniform1i(o.getUniformLocation(this.faceProg,"hasPrevious"),s?1:0),this.drawFace(r,s?this.slots[(this.current+1)%2]:r),o.bindVertexArray(null),!0}};function Jx(e){let t=[];return e.webgpu.available&&t.push("webgpu"),e.webnn&&t.push("webnn"),t.push("wasm"),t}function Mo(e,t){let n={graphOptimizationLevel:e==="wasm"?"all":"basic",enableCpuMemArena:!1};return e==="webgpu"?{...n,executionProviders:[{name:"webgpu",preferredLayout:"NHWC"}]}:e==="webnn"?{...n,executionProviders:[{name:"webnn",deviceType:"gpu",powerPreference:"high-performance"}]}:{...n,executionProviders:["wasm"],intraOpNumThreads:t.wasmThreads?Math.max(1,Math.min(8,t.cores-1)):1}}var Bo=class{y=null;filter(t,n){return this.y=this.y===null?t:n*t+(1-n)*this.y,this.y}last(){return this.y}reset(){this.y=null}},Qx=(e,t)=>1/(1+1/(2*Math.PI*e*t)),Fo=class{x=new Bo;dx=new Bo;t=null;minCutoff;beta;dCutoff;constructor(t=1.2,n=.02,a=1){this.minCutoff=t,this.beta=n,this.dCutoff=a}filter(t,n){let a=this.t===null?.03333333333333333:Math.max(.001,(n-this.t)/1e3);this.t=n;let u=this.x.last(),l=u===null?0:(t-u)/a,d=this.dx.filter(l,Qx(this.dCutoff,a));return this.x.filter(t,Qx(this.minCutoff+this.beta*Math.abs(d),a))}reset(){this.x.reset(),this.dx.reset(),this.t=null}},Xl=class{filters=[];minCutoff;beta;constructor(t=1.2,n=.02){this.minCutoff=t,this.beta=n}filter(t,n){for(;this.filters.length<t.length;)this.filters.push(new Fo(this.minCutoff,this.beta));return t.map((a,u)=>this.filters[u].filter(a,n))}reset(){this.filters=[]}},Lo=class{pose=[0,1,2,3].map(()=>new Fo(1.5,.2,5));shape;ref=null;radius=1;constructor(t=3,n=.02){this.shape=new Xl(t,n)}filter(t,n){let a=t.length/2,u=0,l=0;for(let D=0;D<t.length;D+=2)u+=t[D],l+=t[D+1];u/=a,l/=a;let d=Array.from(t,(D,se)=>D-(se%2?l:u));this.ref||(this.ref=d,this.radius=Math.sqrt(d.reduce((D,se)=>D+se*se,0)/a)||1);let c=this.ref,o=0,r=0,i=0;for(let D=0;D<d.length;D+=2)o+=c[D]*d[D]+c[D+1]*d[D+1],r+=c[D]*d[D+1]-c[D+1]*d[D],i+=c[D]**2+c[D+1]**2;let s=Math.hypot(o,r)/i||1,p=Math.atan2(r,o),h=Math.cos(-p)/s,m=Math.sin(-p)/s,b=[];for(let D=0;D<d.length;D+=2)b.push(h*d[D]-m*d[D+1],m*d[D]+h*d[D+1]);let x=this.radius,[$,_,S,O]=this.pose,E=$.filter(u,n),P=_.filter(l,n),k=Math.exp(S.filter(Math.log(s)*x,n)/x),I=O.filter(p*x,n)/x,L=this.shape.filter(b,n),G=Math.cos(I)*k,ee=Math.sin(I)*k,V=[];for(let D=0;D<L.length;D+=2)V.push(E+G*L[D]-ee*L[D+1],P+ee*L[D]+G*L[D+1]);return V}reset(){this.pose.forEach(t=>t.reset()),this.shape.reset(),this.ref=null}};var e$=200,Zl=1e3;var t$=(e,t)=>t-e<=Zl;function r$(e,t,n){let a=e.get(t),u=e.get(n);return a&&u?Ti(a,u):[1,0,0,0,1,0]}function jo(e,t){let n=0,a=0,u;do u=e[t++],n+=(u&127)*2**a,a+=7;while(u&128);return[n,t]}function*Yl(e,t,n){let a=t;for(;a<n;){let u;[u,a]=jo(e,a);let l=Math.floor(u/8),d=u&7;if(d===0){let[c,o]=jo(e,a);yield{field:l,wire:d,start:a,end:o,value:c},a=o}else if(d===2){let[c,o]=jo(e,a);yield{field:l,wire:d,start:o,end:o+c,value:c},a=o+c}else if(d===5)yield{field:l,wire:d,start:a,end:a+4,value:0},a+=4;else if(d===1)yield{field:l,wire:d,start:a,end:a+8,value:0},a+=8;else throw new Error(`Unsupported protobuf wire type ${d}`)}}function n$(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n;for(let u of Yl(t,0,t.length))u.field===7&&u.wire===2&&(n=u);if(!n)throw new Error("Not an ONNX model (no graph).");let a=null;for(let u of Yl(t,n.start,n.end)){if(u.field!==5||u.wire!==2)continue;let l=[],d=0,c,o;for(let i of Yl(t,u.start,u.end))if(i.field===1&&i.wire===0)l.push(i.value);else if(i.field===1&&i.wire===2)for(let s=i.start;s<i.end;){let[p,h]=jo(t,s);l.push(p),s=h}else i.field===2?d=i.value:i.field===9?c=i:i.field===4&&i.wire===2&&(o=i);if(l.length!==2||l[0]!==512||l[1]!==512)continue;let r=c??o;if(r){if(d===1)a=new Float32Array(new Uint8Array(t.subarray(r.start,r.end)).buffer);else if(d===10){let i=new Uint16Array(new Uint8Array(t.subarray(r.start,r.end)).buffer);a=Float32Array.from(i,EA)}}}if(!a||a.length!==512*512)throw new Error("No 512\xD7512 identity projection found in the swap model.");return a}function EA(e){let t=e&32768?-1:1,n=e>>10&31,a=e&1023;return n===0?t*2**-14*(a/1024):n===31?a?NaN:t*(1/0):t*2**(n-15)*(1+a/1024)}function i$(e,t){let n=Si(e),a=new Float32Array(512);for(let u=0;u<512;u++){let l=0;for(let d=0;d<512;d++)l+=n[d]*t[d*512+u];a[u]=l}return Si(a)}function Si(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n]*e[n];return t=Math.sqrt(t)||1,e.map(n=>n/t)}function Jl(e,t,n){let a=new Float32Array(e.length);for(let u=0;u<e.length;u++)a[u]=e[u]*(1-n)+t[u]*n;return Si(a)}function Uo(e,t){if(e.length===1||t<=e[0].yaw)return e[0].latent;for(let n=1;n<e.length;n++){let a=e[n-1],u=e[n];if(t<=u.yaw)return Jl(a.latent,u.latent,(t-a.yaw)/(u.yaw-a.yaw||1))}return e[e.length-1].latent}var Vo={yaw:6,pitch:.045,mouthOpen:.045,mouthWidth:.065,leftEye:.04,rightEye:.04},qo=Object.keys(Vo),Oi=e=>!!e&&qo.every(t=>Number.isFinite(e[t]));function a$(e,t,n,a){if(e.length<468*3||t<=0||n<=0||!Number.isFinite(a))return null;let u=_=>[e[_*3]*t,e[_*3+1]*n],l=(_,S)=>{let O=u(_),E=u(S);return Math.hypot(O[0]-E[0],O[1]-E[1])},d=u(33),c=u(263),o=u(1),r=u(152),i=l(33,263),s=l(10,152),p=l(61,291);if(i<4||s<4||p<2||l(33,133)<1||l(263,362)<1)return null;let h=-(c[1]-d[1])/i,m=(c[0]-d[0])/i,b=(d[0]+c[0])/2,x=(d[1]+c[1])/2;(r[0]-b)*h+(r[1]-x)*m<0&&(h*=-1,m*=-1);let $={yaw:a,pitch:((o[0]-b)*h+(o[1]-x)*m)/s,mouthOpen:l(13,14)/p,mouthWidth:p/i,leftEye:(l(159,145)+l(158,153))/(2*l(33,133)),rightEye:(l(386,374)+l(385,380))/(2*l(263,362))};return Oi($)?$:null}function o$(e,t){return!Oi(e)||!Oi(t)||e.mouthOpen>=.1!=t.mouthOpen>=.1||e.leftEye<.11!=t.leftEye<.11||e.rightEye<.11!=t.rightEye<.11?!1:qo.every(n=>Math.abs(e[n]-t[n])<=Vo[n])}var Go=class{maxEntries;maxBytes;maxAgeMs;refreshAfterMs;entries=[];identityEpoch=0;nextId=0;hits=0;misses=0;evictions=0;generated=0;bytes=0;constructor({maxEntries:t=24,maxBytes:n=8*1024*1024,maxAgeMs:a=800,refreshAfterMs:u=250}={}){this.maxEntries=Math.max(1,t),this.maxBytes=Math.max(1,n),this.maxAgeMs=Math.max(1,a),this.refreshAfterMs=Math.min(this.maxAgeMs,Math.max(0,u))}clear(t=this.identityEpoch){this.entries=[],this.bytes=0,this.identityEpoch=t}put(t,n){if(t.provenance!=="neural")throw new Error("The atlas only accepts generated neural face patches.");let{image:a,uv:u,signature:l,capturedAtMs:d}=t;if(t.identityEpoch!==this.identityEpoch||!Oi(l)||!Number.isFinite(n)||!Number.isFinite(d)||n<d||n-d>this.maxAgeMs)return null;if(a.width<1||a.height<1||a.data.length!==a.width*a.height*4)throw new Error("Invalid neural patch dimensions.");if(!u.length||u.length%2||!u.every(Number.isFinite))throw new Error("Invalid neural patch UVs.");let c=a.data.byteLength+u.byteLength;if(c>this.maxBytes)return null;this.prune(n);let o=this.entries.findIndex(i=>o$(i.signature,l)&&qo.every(s=>Math.abs(i.signature[s]-l[s])<=Vo[s]*.25));for(o>=0&&this.removeAt(o);this.entries.length>=this.maxEntries||this.bytes+c>this.maxBytes;)this.evictOldest();let r={id:++this.nextId,identityEpoch:t.identityEpoch,signature:{...l},pixels:a.data.slice(),width:a.width,height:a.height,uv:u.slice(),capturedAtMs:d,lastUsedAtMs:n,bytes:c};return this.entries.push(r),this.bytes+=c,this.generated++,r}lookup(t,n,a,u=!0){this.prune(a);let l=null,d=1/0;if(t===this.identityEpoch&&Oi(n))for(let c of this.entries){if(!o$(c.signature,n))continue;let o=qo.reduce((r,i)=>r+((c.signature[i]-n[i])/Vo[i])**2,0)+(a-c.capturedAtMs)/this.maxAgeMs*.1;o<d&&(d=o,l=c)}return l?(l.lastUsedAtMs=a,u&&this.hits++):u&&this.misses++,l}fresh(t,n){return n-t.capturedAtMs<=this.refreshAfterMs}snapshot(){return{atlasHits:this.hits,atlasMisses:this.misses,atlasEntries:this.entries.length,atlasBytes:this.bytes,atlasEvictions:this.evictions,atlasGenerated:this.generated,atlasMaxAgeMs:this.maxAgeMs,atlasRefreshAfterMs:this.refreshAfterMs}}prune(t){for(let n=this.entries.length-1;n>=0;n--)(t<this.entries[n].capturedAtMs||t-this.entries[n].capturedAtMs>this.maxAgeMs)&&(this.removeAt(n),this.evictions++)}evictOldest(){let t=0;for(let n=1;n<this.entries.length;n++)this.entries[n].lastUsedAtMs<this.entries[t].lastUsedAtMs&&(t=n);this.removeAt(t),this.evictions++}removeAt(t){this.bytes-=this.entries[t].bytes,this.entries.splice(t,1)}};var Ne=128,id=0,od=255,AA=.3,md=null,Pn=null,dn=null,Pi="wasm",cn,ad=null,kn=null,Ai=null,Xo=0,un=null,h$=0,f$=0,Qo=0,Zo=0,sd=0,ud=0,ld=new Lo,Wo=!1,dd=new Map,Ut,Ql=null,_r,Yo=null,ed=0,Ho=0,Ei=new Map,ea=new OffscreenCanvas(Ne,Ne),m$=ea.getContext("2d"),Jo=new OffscreenCanvas(Ne,Ne),Ko=Jo.getContext("2d",{willReadFrequently:!0}),ln=384,gd=()=>{let e=new OffscreenCanvas(ln,ln);return{canvas:e,ctx:e.getContext("2d",{willReadFrequently:!0}),ox:0,oy:0,k:1}},g$=gd(),s$=gd(),u$=gd(),b$=new OffscreenCanvas(Ne,Ne),Dt=b$.getContext("2d",{willReadFrequently:!0}),Dn=[],y$=0,wr=0,vr=new Go,Cn=!1,cd=!1,l$=0,pd=0,Nn=null,zn=null,td=0,rd=0,d$=Promise.resolve(),bd=e=>{let t=d$.then(e);return d$=t.catch(()=>{}),t},ht=(e,t=[])=>self.postMessage(e,t),_$=e=>e<=0?0:e>=1?1:e*e*(3-2*e),w$=(e,t)=>t<=0?1:(performance.now()-e)/t;function hd(e){if(!Ai)return null;let t=Uo(Ai,e);if(!kn)return t;let n=_$(w$(h$,f$));return n>=1?(kn=null,t):Jl(Uo(kn,e),t,n)}var c$=e=>e.map(t=>({latent:ad?i$(t.embedding,ad):Si(t.embedding),yaw:t.yaw})).sort((t,n)=>t.yaw-n.yaw),PA=.3,fd=()=>Qo+(Zo-Qo)*_$(w$(sd,ud));async function kA(e,t){let n=await In.create(new Uint8Array(e),Mo(t,cn));return{run:async(a,u)=>(await n.run({target:new it("float32",a,[1,3,Ne,Ne]),source:new it("float32",u,[1,512])})).output.data,release:()=>n.release()}}async function nd(e,t){let n=null,a=new Float32Array(3*Ne*Ne).fill(.5),u=new Float32Array(512).fill(.04),l=t.filter(d=>d!=="wasm").length>1;for(let d of t){if(d==="wasm"&&n)break;try{let c=performance.now(),o=await kA(e,d);await o.run(a,u),ht({type:"log",message:`${d}: ready in ${Math.round(performance.now()-c)} ms`});let r=1/0;if(l&&d!=="wasm"){for(let i=0;i<5;i++){let s=performance.now();await o.run(a,u),r=Math.min(r,performance.now()-s)}ht({type:"log",message:`${d}: ${r.toFixed(1)} ms per swap`})}!n||r<n.ms?(await n?.s.release(),n={s:o,b:d,ms:r}):await o.release()}catch(c){ht({type:"log",message:`${d} unavailable: ${c instanceof Error?c.message:c}`})}}if(!n)throw new Error("No way to run the face model on this device.");return n}function v$(e,t,n){return Jo.width!==n&&(Jo.width=n,Jo.height=n),Ko.setTransform(...Wx(t)),Ko.drawImage(e,0,0),Ko.setTransform(1,0,0,1,0,0),Ko.getImageData(0,0,n,n)}function yd(e,t,n){let a=1/0,u=1/0,l=-1/0,d=-1/0;for(let p of Kx){let h=n[p*2],m=n[p*2+1];a=Math.min(a,h),u=Math.min(u,m),l=Math.max(l,h),d=Math.max(d,m)}let c=1.6*Math.max(l-a,d-u),o=(a+l-c)/2,r=(u+d-c)/2,i=ln/c;e.ctx.clearRect(0,0,ln,ln),e.ctx.drawImage(t,o,r,c,c,0,0,ln,ln),e.ox=o,e.oy=r,e.k=i;let s=new Float32Array(n.length);for(let p=0;p<n.length;p+=2)s[p]=(n[p]-o)*i,s[p+1]=(n[p+1]-r)*i;return s}function DA(e,t,n){return new it("float32",x$(e,t,n),[1,3,e.height,e.width])}function x$(e,t,n){let a=e.width*e.height,u=e.data,l=new Float32Array(3*a);for(let d=0;d<a;d++)l[d]=(u[d*4]-t)/n,l[a+d]=(u[d*4+1]-t)/n,l[2*a+d]=(u[d*4+2]-t)/n;return l}function CA(e){let t=e.map(u=>u*Ne),{away:n}=No(_r,t);Dt.clearRect(0,0,Ne,Ne),Dt.filter="blur(3px)",Dt.fillStyle="#fff",Dt.beginPath();let a=_r.triangles;for(let u=0;u<n.length;u++){let[l,d,c]=[a[u*3],a[u*3+1],a[u*3+2]];u>=_r.skin||n[u]||_r.weights[l]<1||_r.weights[d]<1||_r.weights[c]<1||(Dt.moveTo(t[l*2],t[l*2+1]),Dt.lineTo(t[d*2],t[d*2+1]),Dt.lineTo(t[c*2],t[c*2+1]),Dt.closePath())}return Dt.fill("nonzero"),Dt.filter="none",Dt.getImageData(0,0,Ne,Ne).data}async function NA(e,t,n,a){let u=performance.now(),l=await bd(()=>md.run(x$(e,id,od),n));y$++;for(let x=0;x<l.length;x++)l[x]=(l[x]*od+id)/255;let d=Ne*Ne,c=e.data,o=[0,0,0],r=[0,0,0],i=0;for(let x=0;x<d;x++)if(!(t[x*4+3]/255<.5)){i++;for(let _=0;_<3;_++)o[_]+=c[x*4+_],r[_]+=l[_*d+x]*255}let s=i?[0,1,2].map(x=>(o[x]-r[x])/i*AA):[0,0,0],p=dd.get(a),h=p?p.map((x,$)=>x+(s[$]-x)*.4):s;dd.set(a,h);let m=new ImageData(Ne,Ne),b=m.data;for(let x=0;x<d;x++)b[x*4]=l[x]*255+h[0],b[x*4+1]=l[d+x]*255+h[1],b[x*4+2]=l[2*d+x]*255+h[2],b[x*4+3]=255;return Dn.push(performance.now()-u),Dn.length>30&&Dn.shift(),m}async function $$(e,t,n,a,u=null){let l=Ti(Ro(t,1,1,2),Wl(Ne)),d=v$(e.canvas,l,Ne),c=t.length/2,o=new Float32Array(c*2);for(let i=0;i<c;i++){let[s,p]=zo(l,[t[i*2],t[i*2+1]]);o[i*2]=s/Ne,o[i*2+1]=p/Ne}let r=CA(o);if(u){let{mask:i,w:s,h:p,ride:h=[1,0,0,0,1,0]}=u,m=Gx(l),b=i.width/s,x=i.height/p;for(let $=0;$<Ne;$++)for(let _=0;_<Ne;_++){let[S,O]=zo(m,[_+.5,$+.5]),[E,P]=zo(h,[S/e.k+e.ox,O/e.k+e.oy]),k=Math.floor(E*b),I=Math.floor(P*x);k>=0&&I>=0&&k<i.width&&I<i.height&&i.data[I*i.width+k]<128&&(r[($*Ne+_)*4+3]=0)}}return{image:await NA(d,r,n,a),uv:o}}async function p$(e,t){if(!Pn){if(!dn)throw new Error("The identity model isn\u2019t loaded.");Pn=await In.create(new Uint8Array(dn),Mo(Pi==="webnn"?"webgpu":Pi,cn)).catch(()=>In.create(new Uint8Array(dn),Mo("wasm",cn))),dn=null}let n=new Float32Array(t.length/3*2);for(let c=0;c<n.length/2;c++)n[c*2]=t[c*3]*e.width,n[c*2+1]=t[c*3+1]*e.height;let a=yd(s$,e,n),u=v$(s$.canvas,Ti(Ro(a,1,1,2),Wl(112)),112),l=Pn,d=await bd(()=>l.run({[l.inputNames[0]]:DA(u,127.5,127.5)}));return new Float32Array(d[l.outputNames[0]].data)}function T$(e){e.id!==zn&&(m$.putImageData(new ImageData(e.pixels,e.width,e.height),0,0),Ut.setFace(ea,e.uv),zn=e.id)}async function zA(e,t,n,a,u,l,d,c){let o=wr,r=pd,{image:i,uv:s}=await $$(g$,e,t,"live",u&&{mask:u,w:n,h:a,ride:l});if(!(o!==wr||r!==pd)){if(Cn){vr.put({provenance:"neural",identityEpoch:o,signature:d,image:i,uv:s,capturedAtMs:c},performance.now());let p=vr.lookup(wr,Nn,performance.now(),!1);p&&T$(p);return}m$.putImageData(i,0,0),Ut.setFace(ea,s)}}function RA(e,t,n,a){let u="displayWidth"in e?e.displayWidth:e.width,l="displayHeight"in e?e.displayHeight:e.height,d=fd();Nn=t?a$(t,u,l,n):null;let c=Yo&&t$(Yo.ts,a)?Yo:null,o=null,r=a;if(!t&&un&&a-un.ts<e$)o=un.points,r=un.ts;else if(t){let p=t.length/3,h=new Array(p*2);for(let m=0;m<p;m++)h[m*2]=t[m*3]*u,h[m*2+1]=t[m*3+1]*l;o=Float32Array.from(ld.filter(h,a)),un={points:o,ts:a},Ei.set(a,Ro(o,1,1,2));for(let m of Ei.keys()){if(a-m<=Zl)break;Ei.delete(m)}}else ld.reset(),un=null,Ei.clear(),Ut.clearFace(),zn=null;let i=r$(Ei,r,c?.ts??r);if(t&&o){Xo+=(n-Xo)*PA;let p=hd(Xo),h=performance.now(),m=Cn&&d>.001&&p?vr.lookup(wr,Nn,h):null;Cn&&d>.001&&p&&(m?T$(m):(Ut.clearFace(),zn=null));let b=!!m&&vr.fresh(m,h);if(b&&!Wo&&l$++,d>.001&&!Wo&&p&&md&&!b){Wo=!0;let x=yd(g$,e,o);zA(x,p,u,l,c,i,Nn,h).catch($=>ht({type:"log",message:`swap failed: ${$}`})).finally(()=>{Wo=!1})}}Ut.draw(e,u,l,o,d,c,i)&&c&&(ed+=a-c.ts,Ho++),td++;let s=performance.now();return s-rd>1e3&&(ht({type:"stats",neuralRuns:y$,fps:td*1e3/(s-rd||1),inferMs:Dn.length?Dn.reduce((p,h)=>p+h,0)/Dn.length:0,backend:Pi,maskAgeMs:Ho?Math.round(ed/Ho):null,experiments:{atlasEnabled:Cn,regionalUpdates:cd,...vr.snapshot(),atlasRefreshSkips:l$}}),td=0,rd=s,ed=0,Ho=0),Ut.canvas}self.onmessage=async e=>{let t=e.data;try{if(t.type==="init"){if(cn=t.caps,t.runtimeParts?.length){let o=t.runtimeParts.reduce((s,p)=>s+(p.bytes||0),0),r=new Uint8Array(o),i=0;for(let s=0;s<t.runtimeParts.length;s++){let p=await Ux(`runtime-part-${s+1}`,t.runtimeParts[s]);if(i+p.byteLength>o)throw new Error("AI runtime parts exceed declared size");r.set(new Uint8Array(p),i),i+=p.byteLength}if(i!==o)throw new Error("AI runtime parts are incomplete");le.wasm.wasmBinary=r}t.wasmPaths&&(le.wasm.wasmPaths=t.wasmPaths),le.wasm.numThreads=cn.wasmThreads?Math.max(1,Math.min(8,cn.cores-1)):1;let n=t.model==="hyperswap";[Ne,id,od]=n?[256,127.5,127.5]:[128,0,255];for(let o of[ea,b$])o.width=Ne,o.height=Ne;ad=n?null:n$(t.swapper);let a=Jx(cn).filter(o=>!(n&&o==="webnn")),u=t.swapper,{backend:l,fallback:d}=t,c=l==="auto"?await nd(u,a):await nd(u,[l]).catch(o=>{if(!d)throw o;return nd(u,a.filter(r=>r!==l))});md=c.s,Pi=c.b,dn=t.arcface??null,_r=t.mesh,Ut=new Ii(t.mesh),vr.clear(wr),t.masks&&(t.masks.onmessage=o=>{Yo=o.data}),ht({type:"ready",backend:Pi})}else if(t.type==="experiments"){let n=Cn!==t.atlas;Cn=t.atlas,cd=t.regions,Ut.setRegionalUpdates(cd),(n||t.clearAtlas)&&(pd++,vr.clear(wr),zn=null,Nn=null,Ut.clearFace())}else if(t.type==="release-arcface")await bd(async()=>{Pn&&(await Pn.release(),Pn=null),dn=null}),ht({type:"released",id:t.id});else if(t.type==="arcface")dn=t.bytes;else if(t.type==="identity"){wr++,vr.clear(wr),zn=null,Nn=null,Ut?.clearFace(),un=null,ld.reset(),dd.clear();let n=t.views?null:t.embedding??(t.image&&t.landmarks?await p$(t.image,t.landmarks):null);t.image?.close();let a=t.views??(n?[{embedding:n,yaw:0}]:null);if(!a?.length)throw new Error("No face found in that picture.");kn=Ai?kn?[{latent:hd(Xo),yaw:0}]:Ai:null,Ai=c$(a),h$=performance.now(),f$=kn?t.morphMs:0,Zo===0&&(Qo=fd(),Zo=1,sd=performance.now(),ud=t.morphMs||300);let u=a.reduce((l,d)=>Math.abs(d.yaw)<Math.abs(l.yaw)?d:l).embedding.slice();ht({type:"identity",id:t.id,embedding:u},[u.buffer])}else if(t.type==="embed"){let n=[];for(let a of t.faces)n.push(await p$(t.image,a));t.image.close(),ht({type:"embeddings",id:t.id,embeddings:n},n.map(a=>a.buffer))}else if(t.type==="still"){let n=t.frame.width,a=t.frame.height,u=[];for(let d of t.faces){let c=d.identity?Uo(c$(d.identity),d.yaw):hd(d.yaw);if(!c)continue;let o=yd(u$,t.frame,d.points),{image:r,uv:i}=await $$(u$,o,c,d.key,t.mask&&{mask:t.mask,w:n,h:a});u.push({image:r,uv:i,points:d.points})}Ql??=new Ii(_r),Ql.drawStill(t.frame,n,a,u,t.mask),t.frame.close();let l=Ql.canvas.transferToImageBitmap();ht({type:"frame",id:t.id,frame:l},[l])}else if(t.type==="strength")Qo=fd(),Zo=t.value,sd=performance.now(),ud=t.ms;else if(t.type==="frame"){let n=RA(t.frame,t.landmarks,t.yaw,t.ts);if(typeof VideoFrame<"u"&&t.frame instanceof VideoFrame){let u=new VideoFrame(n,{timestamp:t.frame.timestamp});t.frame.close(),ht({type:"frame",id:t.id,frame:u},[u])}else{t.frame.close();let u=n.transferToImageBitmap();ht({type:"frame",id:t.id,frame:u},[u])}}}catch(n){t.type==="frame"&&t.frame.close?.(),ht({type:"error",id:"id"in t?t.id:void 0,message:n instanceof Error?n.message:String(n)})}};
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
