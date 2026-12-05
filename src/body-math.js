export const BODY_LIMITS=Object.freeze({yaw:20,limb:38,confidence:.6,maxAge:250});
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function extendedPoints(landmarks,width,height){const p=landmarks.map(v=>[v.x*width,v.y*height]);p.push(mid(p[11],p[12]),mid(p[2],p[5]),mid(p[23],p[24]));return p;}
export function validateSurface(a){
 if(!a||a.format!=='ming.front-surface'||a.version!==1)throw Error('唔係支援嘅正面人物資產。');
 if(!Number.isInteger(a.width)||!Number.isInteger(a.height)||a.width<64||a.height<64||a.width>1200||a.height>1600||Math.abs(a.aspect-a.width/a.height)>.0001)throw Error('人物資產尺寸無效。');
 if(!Array.isArray(a.points)||a.points.length!==36||!a.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))throw Error('人物骨架無效。');
 if(!Array.isArray(a.bones)||a.bones.length!==10||!a.bones.every(b=>b.length===2&&b.every(i=>Number.isInteger(i)&&i>=0&&i<36)&&len(a.points[b[0]],a.points[b[1]])>.001))throw Error('人物骨段無效。');
 const n=a.positions?.length/2;if(!Number.isInteger(n)||n<4||n>6000||!a.positions.every(Number.isFinite)||a.positions.some((v,i)=>v<-.05||v>(i%2?1.05:a.aspect+.05)))throw Error('人物表面無效。');
 if(a.skinIndices?.length!==n*2||a.skinWeights?.length!==n*2||!a.skinIndices.every(i=>Number.isInteger(i)&&i>=0&&i<10)||!a.skinWeights.every(w=>Number.isFinite(w)&&w>=0&&w<=1))throw Error('人物蒙皮無效。');
 for(let i=0;i<n;i++)if(Math.abs(a.skinWeights[i*2]+a.skinWeights[i*2+1]-1)>.001)throw Error('人物蒙皮權重無效。');
 if(!Array.isArray(a.triangles)||a.triangles.length%3||a.triangles.length>40000||!a.triangles.every(i=>Number.isInteger(i)&&i>=0&&i<n))throw Error('人物三角網格無效。');
 if(typeof a.texture!=='string'||a.texture.length>12_000_000||!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(a.texture)||!/^[a-f0-9]{64}$/.test(a.textureSha256))throw Error('人物外觀資料無效。');
 return a;
}
export function poseSafety(a,lm,world,width,height){
 if(!lm||lm.length!==33||!lm.every(p=>[p.x,p.y,p.visibility??1].every(Number.isFinite)))return 'lost';
 for(const i of [0,11,12,13,14,23,24,25,26,27,28]){const p=lm[i];if((p.visibility??1)<BODY_LIMITS.confidence||(p.presence??1)<.5||p.x<.01||p.x>.99||p.y<.01||p.y>.99)return 'partial';}
 if(!world||world.length!==33||!world.every(p=>[p.x,p.y,p.z].every(Number.isFinite)))return 'angle';
 const sa=world[11],sb=world[12],yaw=Math.atan2(Math.abs(sa.z-sb.z),Math.hypot(sa.x-sb.x,sa.y-sb.y))*180/Math.PI;
 if(yaw>BODY_LIMITS.yaw)return 'angle';
 const p=extendedPoints(lm,width,height),src=a.points,st=angle(src[35],src[33]),lt=angle(p[35],p[33]);
 for(const [i,j] of a.bones.slice(2)){if(Math.abs(wrap((angle(p[i],p[j])-lt)-(angle(src[i],src[j])-st)))*180/Math.PI>BODY_LIMITS.limb)return 'movement';}
 if(len(p[33],p[35])<height*.08)return 'small';
 return null;
}
/** Retarget directions while preserving the SOURCE limb lengths, shoulder width and silhouette proportions. */
export function retargetSurface(a,lm,width,height){
 const live=extendedPoints(lm,width,height),src=a.points,scale=len(live[33],live[35])/len(src[33],src[35]),rot=angle(live[35],live[33])-angle(src[35],src[33]),c=Math.cos(rot),s=Math.sin(rot),hip=live[35];
 const target=src.map(p=>{const x=p[0]-src[35][0],y=p[1]-src[35][1];return [hip[0]+scale*(c*x-s*y),hip[1]+scale*(s*x+c*y)];});
 for(const [i,j] of [a.bones[0],...a.bones.slice(2)]){const d=angle(live[i],live[j]),distance=len(src[i],src[j])*scale;target[j]=[target[i][0]+Math.cos(d)*distance,target[i][1]+Math.sin(d)*distance];}
 const transforms=a.bones.map(([i,j])=>{const d=angle(target[i],target[j])-angle(src[i],src[j]),c=Math.cos(d)*scale,s=Math.sin(d)*scale;return [c,-s,target[i][0]-c*src[i][0]+s*src[i][1],s,c,target[i][1]-s*src[i][0]-c*src[i][1]];});
 const out=new Float32Array(a.positions.length);
 for(let i=0;i<a.positions.length/2;i++){const x=a.positions[i*2],y=a.positions[i*2+1];for(let k=0;k<2;k++){const m=transforms[a.skinIndices[i*2+k]],w=a.skinWeights[i*2+k];out[i*2]+=(m[0]*x+m[1]*y+m[2])*w;out[i*2+1]+=(m[3]*x+m[4]*y+m[5])*w;}}
 return out;
}
export function backgroundDifference(plate,current,mask,width,height){
 let sum=0,n=0;for(let y=2;y<height-2;y+=4)for(let x=2;x<width-2;x+=4){const i=y*width+x;if(mask&&mask[i]>.1)continue;for(let c=0;c<3;c++){sum+=Math.abs(plate[i*4+c]-current[i*4+c]);n++;}}return n?sum/n:255;
}
