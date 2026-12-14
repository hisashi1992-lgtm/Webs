import {seed,canvas,glow,circle,line,poly,rect,label,grad,noise,TAU,clamp} from './art.js';
const W=6144,H=1024,K=W/TAU;
const at=a=>W/2+a*K;
function panorama(island,mode=2){
 const c=canvas(W,H),r=seed(127);
 const sky=c.createLinearGradient(0,H,0,0);
 for(let [p,k] of [[0,'#ff9d66'],[.095,'#fc7e79'],[.18,'#ba6896'],[.3,'#6859a2'],[.48,'#283e82'],[.72,'#112450'],[1,'#101637']])sky.addColorStop(p,k);
 rect(c,sky,0,0,W,H);
 const day=mode<2,night=mode===3;
 if(day||night){
   let g=c.createLinearGradient(0,H,0,0);
   const palette=[['#ffe0a7','#f8c793','#93c9e5','#62afe4','#356fc1'],['#d1ecff','#b6e8ff','#79bcea','#429cdc','#1255b0'],[],['#514569','#272c51','#121f3a','#070c22','#04091b']][mode];
   palette.forEach((col,i)=>g.addColorStop([0,.14,.31,.64,1][i],col));rect(c,g,0,0,W,H);
 }
 const sunX=at(day?mode===1?-1.92:-2.83:-.455);if(!night){glow(c,'#ffb563d6',sunX,H-76,550,.52);
 glow(c,'#ffde8de3',sunX,H-90,210,.7);circle(c,'#fff5c2',sunX,H-(mode===1?674:221),day?26:39);}
 if(!day)
 for(let k=0;k<1450;k++)circle(c,'#fffdf0'+(r()>.85?'c9':'66'),r()*W,r()*(H-292),r()**3*1.35+.22);
 // Wind-sheared evening clouds with warm undersides.
 let n=Array.from({length:65536},()=>r()),f=t=>t*t*(3-2*t);
 function cloud(x,y){let i=x|0,j=y|0,dx=f(x-i),dy=f(y-j),a=(i&255)+((j&255)<<8),b=((i+1)&255)+((j&255)<<8);return (1-dy)*(n[a]*(1-dx)+n[b]*dx)+dy*(n[(a+256)&65535]*(1-dx)+n[(b+256)&65535]*dx)}
 const sc=canvas(W/2,H/2),pixels=sc.createImageData(W/2,H/2);
 for(let y=50;y<H/2;y++)for(let x=0;x<W/2;x++){
 let u=x/145,v=y/36+.45*Math.sin(x/134)+.13*Math.sin(x/41);
 let h=cloud(u,v)*.52+cloud(u*2,v*2)*.24+cloud(u*4,v*4)*.13+cloud(u*8,v*9)*.07+cloud(u*16,v*19)*.04;
 let i=(y*W/2+x)*4,b=clamp(1-(h-.53)*8)*clamp((y-280)/165);
 pixels.data[i]=55+b*204;pixels.data[i+1]=48+b*97;pixels.data[i+2]=102+b*42;pixels.data[i+3]=clamp((h-.49)*6)*clamp((y-100)/190)*clamp((512-y)/90)*195;
 }
 if(day||night)for(let i=0;i<pixels.data.length;i+=4){
  let a=pixels.data[i];pixels.data[i]=day?248:32;pixels.data[i+1]=day?248:36;pixels.data[i+2]=day?250:62;
  pixels.data[i+3]*=day?.87:.45
 }
 sc.putImageData(pixels,0,0);c.drawImage(sc.canvas,0,0,W,H);
 for(let j=0;j<3;j++){
 let cr=(day?['#9caec1','#7a9ab1','#568090']:['#a66385','#6f507a','#433963'])[j],h=0;
 for(let x=0;x<W;x+=2){
 h=h*.94+(r()-.5)*6;
 let y=H-(.73+.3*Math.cos(x/136))*(114+43*Math.sin(x/110)+31*Math.cos(x/47)-j*28)+h;
 rect(c,cr,x,y,2,H-y);
 if(j==2&&r()<.52)rect(c,'#ffbe7a',x,y+r()*60,1.35,1.13)
 }}
 const pale=['#ffe89d','#d9edfc','#ffbb65','#b3dbff','#ff7556','#fbfcff'];
 const neon=['#ff2355','#71e4ff','#ffb63c','#2b91ff','#d76eff','#6cffcd'];
 function tower(x,w,h,type=0,far=false){
 const b=H-3,y=b-h,q=x+w,l=neon[r()*neon.length|0],col=far?'#453557':['#131e40','#241f41','#182745','#1d213d','#252944'][r()*5|0];
 rect(c,day?['#456780','#708395','#567086','#889fa9'][Math.floor(w)%4]:col,x,y,w,h);
 rect(c,'#688add33',x,y,w*.29,h);
 rect(c,'#13123488',x,y,w,3);
 let sh=type?4:3+(r()*3|0),sw=type?4:3+(r()*3|0);
 let base=pale[r()*pale.length|0];
 for(let j=y+5;j<b;j+=sh){
 let lit=r()<.19;
 for(let i=x+2;i<q-2;i+=sw){
 if(!lit&&r()<.53) continue;
 c.globalAlpha=(far?.42:.9)*(.4+.6*r());
 rect(c,day?'#bdd7e2':r()<.38?pale[r()*pale.length|0]:base,i,j,sw*.56,sh*.44);
 }
 c.globalAlpha=1}
 if(!type){
 if(w>20&&r()<.35){rect(c,col,x+w*.2,y-6,w*.59,7);rect(c,col,x+w*.36,y-19,2,18);circle(c,'#ff392b',x+w*.36+1,y-20,1.6)}
 if(!day&&!far&&w>20&&r()<.45){
 c.shadowBlur=6;c.shadowColor=l;rect(c,l,x,y+1,w,2.5);if(r()<.52)rect(c,l,x+1,y,2,h);
 if(w>=30){rect(c,'#190f34',x+1,y+6,w-2,13);label(c,l,['香港','灣仔','HK','中環','海港','光華'][r()*6|0],x+w/2,y+13,11,w-3)}
 c.shadowBlur=0
 }
 return}
 let glowLine=(col,size,...pts)=>{c.shadowColor=col;c.shadowBlur=7;line(c,col,size,...pts);c.shadowBlur=0};
 if(type===1){ // IFC's stepped aluminium crown
 for(let j=0;j<6;j++){rect(c,'#223155',x+j*3,y-5*j,w-j*6,8);rect(c,'#bbfaff',x+j*3,y-5*j,w-j*6,1.5)}
 for(let i=3;i<w;i+=5){let top=y-5*Math.min(5,Math.floor(Math.min(i,w-i)/3));glowLine('#98dfff',1.6,x+i,b,x+i,top);glowLine('#f2ffff',2.5,x+i,top+61,x+i,top-1)}
 for(let j=0;j<4;j++)glowLine('#bdffff',2,x,y+66*j+3,q,y+66*j+3)
 }else if(type===2){
 poly(c,'#222640',x,y,q,y-w*.77,q,y+1);
 for(let i of [0,6])glowLine('#d9eeff',1.7,q-i,y,q-i,y-w*.77-39);
 let step=h/4;
 for(let i=0;i<4;i++){
  let t=y+step*i;
  glowLine('#b8eeff',2.5,x,t,q,t+step);glowLine('#defcff',2.5,q,t,x,t+step)}
 glowLine('#d7fcff',2.5,x,b,x,y,q,y-w*.77,q,b)
 }else{
 for(let j=0;j<h;j+=9)rect(c,'#81e8ff69',x,y+j,w,2);
 glowLine('#ffe898',3,x,b,x,y,x+w/2,y-34,q,y,q,b);glowLine('#fff6ba',2,x+w/2,y-70,x+w/2,y-22)
 }
 }
 for(let i=0;i<2;i++)for(let x=0;x<W;){
 let w=9+r()*36,h=24+r()**2*(i?96:124);
 tower(x,w,h,0,!i);x+=w*(.77+r()*.5)
 }
 for(let [a,w,h,k] of [[-.656,57,263,1],[-.285,47,165,2],[-1.23,53,190,3],[-1.9,67,189,1],[-2.42,48,147,2],[.52,50,186,3],[-.84,45,149,0],[-.56,40,137,0],[-.19,38,98,0]])tower(at(a)-w/2,w,h,k);
 for(let x=0;x<W;){
 let w=16+r()*48;tower(x,w,9+r()*37);x+=w*.94
 }
 for(let x=0;x<W;x+=2){
 let l=r()<.65?'#ffdb86':neon[r()*6|0];rect(c,l,x,H-4-r()*4,2,2);if(r()<.18)glow(c,l+'90',x,H-6,10)
 }
 rect(c,'#17192e',0,H-3,W,3);noise(c,6,r);
 if(island&&!day){
  // Blend a Hong Kong Island panorama into the original sky. The water shader
  // samples the exact same panorama for reflections on both render paths.
  const w=2360,h=561,strip=canvas(w,h);
  strip.drawImage(island,0,0,island.width,island.height*.875,0,0,w,h);
  strip.globalCompositeOperation='destination-in';
  for(const [x,y] of [[w,0],[0,h]]){
   const fade=strip.createLinearGradient(0,0,x,y);
   fade.addColorStop(0,'transparent');fade.addColorStop(x?.084:.32,'#fff');
   if(x){fade.addColorStop(.914,'#fff');fade.addColorStop(1,'transparent')}
   rect(strip,fade,0,0,w,h)
  }
  c.drawImage(strip.canvas,Math.round(at(-1.43)-w/2),H-h)
 }
 if(night){rect(c,'#06163e42',0,0,W,H);circle(c,'#fffcdf',at(-1.16),346,21);glow(c,'#e4ffff69',at(-1.16),346,105)}
 if(mode===0){glow(c,'#ffc878b3',at(-2.83),H-212,390);circle(c,'#ffffd7',at(-2.83),H-212,22)}
 // Match the edges of the equirectangular panorama at the far east bearing.
 for(let x=0;x<240;x++){
   c.globalAlpha=(1-x/240)*.98;
   c.drawImage(c.canvas,W-1-x,0,1,H,x,0,1,H)
 }
 c.globalAlpha=1;
 return c.canvas
}
// Generate the distant skyline and a small, seamless ripples tile only once.
export function scenery(island){
 const r=seed(412),wave=canvas(512,512);
 for(let i=0;i<3200;i++){
  const x=r()*512,y=r()*512,w=r()*22+1;
  for(let u of [x,x-512])poly(wave,r()<.35?'#c6ecff55':'#080e2d88',u,y,u+w/2,y-1-r()*2,u+w,y,u+.6*w,y+2)
 }
 let current=2,sky=panorama(island),rev=0;
 return {sky,wave:wave.canvas,change(mode){
   if(mode===current)return false;
   current=mode;sky.getContext('2d').drawImage(panorama(island,mode),0,0);rev++;return true
 }}
}
export const seaShader=`
uniform sampler2D panorama;
uniform vec4 weather;
uniform sampler2D ripples;
uniform vec4 frame;
uniform vec2 angles;
const float TAU = 6.2831853;
vec3 skyline(float u,float height){
 float a=atan(u*cos(angles.y));
 vec3 col=texture2D(panorama,vec2(fract(.5+(angles.x+a)/TAU),clamp(.999-height*.95493/sqrt(1.+u*u),.001,.999))).rgb;
 return mix(col,vec3(.38,.435,.51),weather.y*.44);
}
void main(){
 float time=frame.w*(1.+weather.z*1.92), f=frame.z;
 float u=(gl_FragCoord.x-.5*frame.x)/f;
 float d=(.5*frame.y-gl_FragCoord.y)/f-tan(angles.y);
 if(d<0.){gl_FragColor=vec4(skyline(u,-d),1.);return;}
 float row=d*f;
 float a=sin(row*1.79+time*1.84)+sin(row*.71-time*2.73);
 float reflectHeight=d*(.45+.39*sin(row*3.19+time*.93));
 vec3 reflected=skyline(u+a*(.001+.047*d),reflectHeight);
 vec3 water=mix(vec3(.082,.172,.34),vec3(.026,.072,.157),clamp(d*1.32,0.,1.));
 if(weather.x<1.5)water=vec3(.095,.38,.48);
 vec3 col=mix(water,reflected,.86/(1.+2.44*d));
 vec2 pos=vec2((u+angles.x)*1.13/(.36+2.7*d),log(d+.032)*.45);
 vec4 wave=texture2D(ripples,pos+vec2(-.017,.029)*time);
 vec4 wave2=texture2D(ripples,pos*vec2(1.6,2.3)+vec2(.006,-.018)*time);
 col=mix(col,wave.rgb,wave.a*.84);
 col=mix(col,wave2.rgb,wave2.a*.5);
 gl_FragColor=vec4(col,1.);
}`;
// No GPU available. Project into cached colour buffers with one upload per frame.
export function harbour(ctx,{sky,wave},wx){
 let src=new Uint32Array(sky.getContext('2d').getImageData(0,0,W,H).data.buffer);
 const waveData=new Uint32Array(wave.getContext('2d').getImageData(0,0,512,512).data.buffer);
 let frame,pixels,still,columns,scales,last='',base;
 return (w,h,f,yaw,pitch,t)=>{
 if(wx.changed){src=new Uint32Array(sky.getContext('2d').getImageData(0,0,W,H).data.buffer);last=''}
 t*=1+wx.wind*1.7;
 let hor=Math.round(h*.5+Math.tan(pitch)*f);
 if(!frame||frame.width!==w||frame.height!==h){
 frame=ctx.createImageData(w,h);pixels=new Uint32Array(frame.data.buffer);still=pixels.slice();columns=new Int32Array(w);scales=new Float32Array(w);last=''
 }
 if(last!==yaw||base!==hor){
 last=yaw;base=hor;
 for(let x=0;x<w;x++){
 let u=(x+.5-w*.5)/f;
 columns[x]=((at(yaw+Math.atan(u*Math.cos(pitch)))%W+W)%W)|0;
 scales[x]=K/(f*Math.sqrt(1+u*u))
 }
 for(let y=0;y<Math.min(h,hor);y++)for(let x=0,j=y*w;x<w;x++){
 let v=Math.max(0,H-1-((hor-y)*scales[x]|0));
 still[j+x]=src[v*W+columns[x]]
 }}
 pixels.set(still);
 for(let y=Math.max(hor,0);y<h;y++){
 let row=y-hor,d=row/f,off=(Math.sin(row*1.79+t*1.84)+Math.sin(row*.71-t*2.73))*(1+d*42)|0;
 let sample=Math.max(0,hor-1-(row*(.45+.39*Math.sin(row*3.19+t*.93))|0))*w;
 let k=clamp(.86/(1+2.44*d)),wr=((Math.log(d+.032)*218+800+t*16)&511)*512,step=512/(w*(.29+d*1.97)),u=(yaw*120-t*10);
 for(let x=0,idx=y*w;x<w;x++,u+=step){
 let sx=x+off,ref=hor>0?still[sample+Math.max(0,Math.min(w-1,sx))]:0xff342211,tex=waveData[wr+(u&511)],a=(tex>>>24)*.0031,s=1-a;
 let rr=(tex&255)*a+s*((ref&255)*k+11*(1-k));
 let gg=((tex>>8)&255)*a+s*(((ref>>8)&255)*k+38*(1-k));
 let bb=((tex>>16)&255)*a+s*(((ref>>16)&255)*k+76*(1-k));
 pixels[idx+x]=0xff000000|(bb<<16)|(gg<<8)|rr
 }
 }
 ctx.putImageData(frame,0,0)
 }
}
