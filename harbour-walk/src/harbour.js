import {seed,canvas,glow,circle,line,poly,rect,label,grad,noise,TAU,clamp} from './art.js';
const W=6144,H=1024,K=W/TAU;
const at=a=>W/2+a*K;
import {panorama} from './island.js';
// Generate the distant skyline and a small, seamless ripples tile only once.
export function scenery(){
 const r=seed(412),wave=canvas(512,512);
 for(let i=0;i<3200;i++){
  const x=r()*512,y=r()*512,w=r()*22+1;
  for(let u of [x,x-512])poly(wave,r()<.31?'#ffebce42':'#150d285e',u,y,u+w/2,y-1-r()*2,u+w,y,u+.6*w,y+2)
 }
 let current=2,sky=panorama(2);
 return {sky,wave:wave.canvas,change(mode){
   if(mode===current)return false;
   current=mode;sky.getContext('2d').drawImage(panorama(mode),0,0);return true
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
 float row=d*473.;
 vec2 tex=vec2((u+angles.x)*.4/(.19+1.8*d),log(d+.028)*.71);
 vec4 wave=texture2D(ripples,tex+vec2(-.031,.042)*time);
 float h=sin(row*2.74+time*1.42+sin(54.*u+row*.4-time))*0.58+sin(row*.95-time*3.21)*.33+.64*(wave.a-.22);
 float swing=sin(row*1.24+time*2.+u*13.)+sin(row*3.76-time*2.);
 float v=d*max(.018,.63+h*.82);
 vec3 reflected=skyline(u+swing*(.001+.021*d)+wave.a*.009,v);
 vec3 base=mix(vec3(.138,.11,.23),vec3(.058,.049,.118),min(1.,2.8*d));
 if(weather.x<1.5)base=mix(vec3(.19,.38,.48),vec3(.06,.19,.26),min(1.,d*1.6));
 float brightness=max(reflected.r,max(reflected.g,reflected.b));
 float strength=.62/(1.+2.85*d)+.47*smoothstep(.56,.96,brightness);
 vec3 col=mix(base,reflected,min(.95,strength));
 col=mix(col,wave.rgb,wave.a*.52);
 col+=vec3(.105,.064,.044)*max(0.,h-.59);
 gl_FragColor=vec4(col,1.);
}`;
// No GPU available. Project into cached colour buffers with one upload per frame.
export function harbour(ctx,{sky,wave},wx){
 let src=new Uint32Array(sky.getContext('2d').getImageData(0,0,W,H).data.buffer);
 const waveData=new Uint32Array(wave.getContext('2d').getImageData(0,0,512,512).data.buffer);
 let frame,pixels,still,columns,scales,waveX,waveZ,last='',base,lastRain;
 return (w,h,f,yaw,pitch,t,spans)=>{
 if(wx.changed){src=new Uint32Array(sky.getContext('2d').getImageData(0,0,W,H).data.buffer);last=''}
 t*=1+wx.wind*1.7;
 let hor=Math.round(h*.5+Math.tan(pitch)*f);
 if(!frame||frame.width!==w||frame.height!==h){
 frame=ctx.createImageData(w,h);pixels=new Uint32Array(frame.data.buffer);still=pixels.slice();columns=new Int32Array(w);scales=new Float32Array(w);last='';
 waveX=Float32Array.from(scales,(_,x)=>Math.sin(54*x/w));
 waveZ=Float32Array.from(scales,(_,x)=>Math.cos(54*x/w))
 }
 if(last!==yaw||base!==hor||lastRain!==wx.rain){
 lastRain=wx.rain;
 last=yaw;base=hor;
 for(let x=0;x<w;x++){
 let u=(x+.5-w*.5)/f;
 columns[x]=((at(yaw+Math.atan(u*Math.cos(pitch)))%W+W)%W)|0;
 scales[x]=K/(f*Math.sqrt(1+u*u))
 }
 for(let y=0;y<Math.min(h,hor);y++)for(let x=0,j=y*w;x<w;x++){
 let v=Math.max(0,H-1-((hor-y)*scales[x]|0));
 let color=src[v*W+columns[x]];
 if(wx.rain){
  const a=wx.rain*.51,k=1-a;
  color=0xff000000|(((color>>16&255)*k+135*a)<<16)|(((color>>8&255)*k+115*a)<<8)|((color&255)*k+108*a)
 }
 still[j+x]=color
 }}
 pixels.set(still);
 for(let y=Math.max(hor,0);y<h;y++){
 const start=spans[2*y],end=spans[2*y+1];
 if(start>=end)continue;
 const d=(y-hor)/f,row=d*473,swing=(Math.sin(row*1.24+t*2)+Math.sin(row*3.76-t*2))*(.001+.021*d)*w,
  wr=((Math.log(d+.028)*363+3600+t*19)&511)*512,step=512/(w*(.33+d*2)),bg=wx.time<2?[29,72,93]:[21,17,43],kr=.62/(1+2.85*d);
 let u=yaw*120-t*13+start*step;
 const n=Math.sin(row*.95-t*3.21)*.33;
 const A=Math.sin(row*.4-t),B=Math.cos(row*.4-t),C=Math.sin(row*2.74+t*1.42),D=Math.cos(row*2.74+t*1.42);
 for(let x=start,idx=y*w;x<end;x++,u+=step){
  const tex=waveData[wr+(u&511)],a=(tex>>>24)*.00212,fade=1-a;
  const q=waveX[x]*B+waveZ[x]*A,qq=q*q;
  const h=(C*(1-qq*(.5-.04*qq))+D*q*(1-qq*.16))*.58+n+1.19*a-.14;
  const j=Math.max(0,Math.min(w-1,x+swing+5*a|0));
  const Y=Math.max(0,H-1-((y-hor)*scales[x]*Math.max(.018,.63+h*.82)|0));
  const ref=src[Y*W+columns[j]],red=ref&255,green=ref>>8&255,blue=ref>>16&255;
  const k=Math.min(.95,kr+.47*clamp((Math.max(red,green,blue)-143)/101));
  const rr=(tex&255)*a+fade*(red*k+bg[0]*(1-k));
  const gg=((tex>>8)&255)*a+fade*(green*k+bg[1]*(1-k));
  const bb=((tex>>16)&255)*a+fade*(blue*k+bg[2]*(1-k));
  pixels[idx+x]=0xff000000|(bb<<16)|(gg<<8)|rr
 }
 }
 ctx.putImageData(frame,0,0)
 }
}
