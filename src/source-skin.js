/** Sample both cheeks inside the detected source face, avoiding hair, eyes and lips. RGB only. */
export function sourceSkinRGB(pixels,width,height,bounds){
 const values=[[],[],[]];for(const [cx,cy] of [[.27,.56],[.73,.56]]){const x0=Math.max(0,Math.floor((bounds.x+bounds.width*(cx-.07))*width)),x1=Math.min(width,Math.ceil((bounds.x+bounds.width*(cx+.07))*width)),y0=Math.max(0,Math.floor((bounds.y+bounds.height*(cy-.05))*height)),y1=Math.min(height,Math.ceil((bounds.y+bounds.height*(cy+.05))*height));for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=(y*width+x)*4,r=pixels[i],g=pixels[i+1],b=pixels[i+2],l=(r+g+b)/3;if(l<20||l>248)continue;values[0].push(r/255);values[1].push(g/255);values[2].push(b/255);}}
 if(values[0].length<8)throw Error('來源面部太細或太暗，未能準備膚色；請揀清晰正面相。');return values.map(a=>{a.sort((x,y)=>x-y);return a[Math.floor(a.length/2)];});
}
