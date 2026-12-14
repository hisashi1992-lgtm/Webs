import {weather as wx} from './weather.js';
import * as T from 'three';
import {oceanUV,sideStreet} from './geo.js';
import {H,TOP} from './ocean.js';
import {figureRenderer} from './figures.js';
import {seaShader,scenery,harbour} from './harbour.js';
import {tiles,atlas,ATLAS_H} from './art.js';
// A batch is a list of affine transforms of a single unit quad.
// Each face encodes the centre, right and down spans, atlas tile, tint and opacity.
export class Batch {
 constructor(gpuPeople=false){this.faces=[];this.len=0;this.gpuPeople=gpuPeople;this.parts=new Map()}
 clear(){this.len=0;for(const list of this.parts.values())list.n=0}
 q(x,y,z,a,b,c,d,e,f,tex='white',col=0xffffff,alpha=1){
  let p=this.faces[this.len++]??=new Array(14);
  p[0]=x;p[1]=y;p[2]=z;p[3]=a;p[4]=b;p[5]=c;p[6]=d;p[7]=e;p[8]=f;
  p[9]=tiles[tex];p[10]=col>>16;p[11]=(col>>8)&255;p[12]=col&255;p[13]=alpha
 }
 front(x,y,z,w,h,...rest){this.q(x,y,z,w,0,0,0,-h,0,...rest)}
 side(x,y,z,w,h,...rest){this.q(x,y,z,0,0,-w,0,-h,0,...rest)}
 floor(x,y,z,w,h,...rest){this.q(x,y,z,w,0,0,0,0,h,...rest)}
 box(x,y,z,w,h,l,col,side=col,top=col){
  this.front(x,y,z+l*.5,w,h,'white',col);this.front(x,y,z-l*.5,w,h,'white',col);
  this.side(x-w*.5,y,z,l,h,'white',side);this.side(x+w*.5,y,z,l,h,'white',side);
  this.floor(x,y+h*.5,z,w,l,'white',top);this.floor(x,y-h*.5,z,w,l,'white',side)
 }
 sprite(x,y,z,w,h,yaw,...rest){this.q(x,y,z,w*Math.cos(yaw),0,w*Math.sin(yaw),0,-h,0,...rest)}
}
export function makeCamera(){let c=new T.PerspectiveCamera(64,1,.055,280);c.rotation.order='YXZ';return c}
export function renderer(el,back){
 const bg=scenery();
 let gl=el.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'});
 if(!gl){
 const sea=harbour(back.getContext('2d',{alpha:false}),bg,wx);
 const city=software(el);
 return {...city,ocean(w,h,f,yaw,pitch,t){
  wx.changed=bg.change(wx.time);
  sea(w,h,f,yaw,pitch,t,city.spans())
 }}
 }
 back.hidden=true;
 const gpu=new T.WebGLRenderer({canvas:el,context:gl,alpha:true,antialias:true});
 gpu.setClearColor(0,0);gpu.setPixelRatio(1);
 const scene=new T.Scene(),map=new T.CanvasTexture(atlas.canvas);
 map.flipY=false;map.anisotropy=Math.min(4,gpu.capabilities.getMaxAnisotropy());

 const sky=new T.CanvasTexture(bg.sky),wave=new T.CanvasTexture(bg.wave);
 for(let tex of [sky,wave]){
  tex.flipY=false;tex.wrapS=T.RepeatWrapping;
  tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;
 }
 wave.wrapT=T.RepeatWrapping;
 const weather={value:new T.Vector4()}; const waterUniforms={weather,panorama:{value:sky},ripples:{value:wave},frame:{value:new T.Vector4()},angles:{value:new T.Vector2()}};
 const drawPeople=figureRenderer(scene,map,weather);
 const surface=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:waterUniforms,
 vertexShader:'void main(){gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:seaShader,depthWrite:false}));
 surface.frustumCulled=false;surface.renderOrder=1;scene.add(surface);
 // A reduced-resolution planar reflection is only drawn in the new district.
 const mirror=makeCamera(),reflection=new T.WebGLRenderTarget(2,2);
 const polish={value:null},plane={value:-100},pass={value:0},display={value:new T.Vector2()};
 const proto=new T.PlaneGeometry(),mat=[0,1].map(mode=>new T.ShaderMaterial({
 uniforms:{sheet:{value:map},polish,plane,pass,display,weather,clock:waterUniforms.frame},transparent:!!mode,depthWrite:!mode,side:T.DoubleSide,forceSinglePass:true,
 vertexShader:`
 attribute vec4 sheetRect;
 attribute vec4 tint;
 uniform vec4 weather, clock;
 varying vec2 vUV;
 varying vec4 vTint;
 varying float depth;
 varying vec3 world;
 void main(){
  vUV=sheetRect.xy+vec2(uv.x,1.-uv.y)*sheetRect.zw;
  vTint=tint;
  world=(instanceMatrix*vec4(position,1.)).xyz;
  bool foliage=(sheetRect.z>.09&&abs(sheetRect.w-.15)<.001)||(abs(sheetRect.z-.07983)<.0002&&abs(sheetRect.w-.12461)<.0002);
  if(weather.z>.45 && foliage && world.y>2. && world.y<10.)
     world.z+=weather.z*.31*uv.y*sin(clock.w*4.+instanceMatrix[3].x);
  vec4 pos=modelViewMatrix*vec4(world,1.);
  depth=-pos.z;
  gl_Position=projectionMatrix*pos;
 }`,
 fragmentShader:`
 uniform sampler2D sheet,polish;
 uniform float plane,pass;
 uniform vec2 display;
 uniform vec4 weather, clock;
 varying vec2 vUV;
 varying vec4 vTint;
 varying float depth;
 varying vec3 world;
 void main(){
  if(pass>.5&&world.y<plane+.04)discard;
  vec4 col=texture2D(sheet,vUV)*vTint;
  if(col.a < ${mode?'0.012':'0.42'})discard;
  bool outside=weather.w<.5;
  bool day=weather.x<1.5;
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  vec3 sun=normalize(day?vec3(-.55,.87,-.33):vec3(-.89,.39,-.38));
  float exposure=dot(n,sun)*.5+.5;
  float lit=floor(exposure*4.+.24)/4.;
  vec3 key=day?vec3(.44,.37,.29):vec3(.39,.253,.136);
  vec3 ambient=day?vec3(.78,.78,.85):weather.x>2.5?vec3(.44,.48,.66):vec3(.69,.56,.64);
  float bright=max(col.r,max(col.g,col.b));
  float emission=smoothstep(.67,.98,bright)*.83;
  vec3 base=col.rgb;
  vec3 illumination=ambient+key*lit;
  if(!outside)illumination=vec3(.85,.77,.74)+vec3(.25,.19,.08)*lit;
  if(weather.x<.5)illumination*=vec3(1.07,.96,.88);
  col.rgb=base*mix(illumination,vec3(1.12,1.06,1.01),emission);
  col.rgb+=vec3(.019,.012,.017);
  if(outside)col.rgb=mix(col.rgb,vec3(.23,.28,.38),weather.y*.21);
  vec3 fog=day?vec3(.54,.64,.75):weather.x>2.5?vec3(.36,.13,.3):vec3(.66,.325,.26);
  col.rgb=mix(col.rgb,fog,min(.93,depth*(.0034+weather.y*.002)+smoothstep(78.,174.,depth)*.52));
  col.rgb=floor(col.rgb*55.+.5)/55.;
  if(plane>-.5&&pass<.5&&abs(world.y-plane)<(plane<.01?.054:.003)&&vTint.w>.99){
   vec2 uv=gl_FragCoord.xy/display;
   uv.y=1.-uv.y;
   float w=weather.y;
   float puddle=smoothstep(.43,.83,.5+.26*sin(world.x*1.7+sin(world.z*2.4))+.27*cos(world.z*2.+sin(world.x*3.)));
   uv.y+=w*sin(120.*world.z+sin(world.x*22.)+clock.w*3.)*.002;
   vec2 sm=vec2(.0019,.005);
   vec4 c=texture2D(polish,uv)*.4;
   c+=.15*(texture2D(polish,uv+sm)+texture2D(polish,uv-sm)+texture2D(polish,uv+vec2(sm.x,-sm.y))+texture2D(polish,uv+vec2(-sm.x,sm.y)));
   float amount=(plane<1.? .24:plane>6.? .145:.31)*smoothstep(.0,3.,depth);
   if(plane<.01||abs(plane-.119)<.001)amount=(.18+.28*puddle)*w+.048;
   col.rgb=mix(col.rgb,c.rgb,amount*c.a);
  }
  gl_FragColor=col;
 }`
 }));
 let cache=new Map(),m=new T.Matrix4();
 function dispose(pair){for(let mesh of pair){if(mesh){scene.remove(mesh);mesh.geometry.dispose();mesh.dispose()}}}
 function submit(batch,live){
 let pair=cache.get(batch);
 if(pair&&!live)return;
 if(!pair){pair=[];cache.set(batch,pair)}
 for(let k=0;k<2;k++){
 let count=0;
 for(let i=0;i<batch.len;i++)if(+(batch.faces[i][13]<1)===k)count++;
 let mesh=pair[k];
 if(!count){if(mesh)mesh.count=0;continue}
 if(!mesh||count>mesh.instanceMatrix.count){
 if(mesh)dispose([mesh]);
 let cap=live?2**Math.ceil(Math.log2(count)):count,geo=proto.clone();
 for(let a of ['sheetRect','tint'])geo.setAttribute(a,new T.InstancedBufferAttribute(new Float32Array(cap*4),4));
 mesh=pair[k]=new T.InstancedMesh(geo,mat[k],cap);mesh.frustumCulled=!live;
 if(live)mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
 scene.add(mesh)
 }
 mesh.count=count;
 let attrs=mesh.geometry.attributes,n=0;
 for(let i=0;i<batch.len;i++){
 let p=batch.faces[i];if(+(p[13]<1)!==k)continue;
 let a=p[9];
 m.set(p[3],-p[6],0,p[0],p[4],-p[7],0,p[1],p[5],-p[8],0,p[2],0,0,0,1);
 mesh.setMatrixAt(n,m);
 if(a===tiles.white)attrs.sheetRect.setXYZW(n,(a.x+2)/4096,(a.y+2)/ATLAS_H,0,0);else attrs.sheetRect.setXYZW(n,(a.x+.5)/4096,(a.y+.5)/ATLAS_H,(a.w-1)/4096,(a.h-1)/ATLAS_H);
 attrs.tint.setXYZW(n++,p[10]/255,p[11]/255,p[12]/255,p[13])
 }
 mesh.instanceMatrix.needsUpdate=attrs.sheetRect.needsUpdate=attrs.tint.needsUpdate=true;
 if(!live)mesh.computeBoundingSphere()
 }}
 return {name:'Three.js · WebGL 2',ocean(w,h,f,yaw,pitch,t){if(bg.change(wx.time))sky.needsUpdate=true;weather.value.set(wx.time,wx.rain,wx.wind,+wx.inside);waterUniforms.frame.value.set(w,h,f,t);waterUniforms.angles.value.set(yaw,pitch)},resize(w,h){
  gpu.setSize(w,h,false);display.value.set(w,h);
  let k=Math.min(.42,516/Math.max(w,h));
  reflection.setSize(Math.max(1,Math.round(k*w)),Math.max(1,Math.round(k*h)))
 },draw(cam,groups,actors,reflect){
 for(let [batch,pair] of cache)if(batch!==actors&&!groups.includes(batch)){dispose(pair);cache.delete(batch)}
 for(let b of groups)submit(b,false);submit(actors,true);
 drawPeople(actors);
 const {x,y,z}=cam.position,[u,d]=oceanUV(x,z);
 let extra=0;
 plane.value=-100;
 if(reflect&&d>=-25&&d<343){
  if(u> -18&&u<36&&d<.05)plane.value=.024;
  if(u> -18&&u<36&&d>9.57&&d<287.04)plane.value=H;
  if(y>TOP+1&&d>=299)plane.value=TOP;
 }
 if(reflect&&wx.wet>.3&&!wx.inside&&plane.value<0)plane.value=sideStreet(x,z)>=0?.119:.001;
 if(plane.value>0){
  mirror.copy(cam);mirror.position.y=2*plane.value-y;mirror.rotation.x*=-1;
  pass.value=1;polish.value=null;surface.visible=false;
  gpu.setRenderTarget(reflection);gpu.render(scene,mirror);extra=gpu.info.render.calls;
  gpu.setRenderTarget(null);pass.value=0;polish.value=reflection.texture;surface.visible=true
 }
 gpu.render(scene,cam);return (gpu.info.render.calls+extra)+' draws'
 }}
}
// A small perspective-correct software rasterizer for devices lacking WebGL 2.
// Cache the depth and colour of static geometry when the camera stops.
export function software(el){
 const ctx=el.getContext('2d'),tex=atlas.getImageData(0,0,4096,ATLAS_H).data;
 let w,h,frame,rgba,zbuf,staticZ,still,lastKey,lastGroups=[],f;
 const m=new T.Matrix4(),near=.055,pool=Array.from({length:10},()=>new Float64Array(5));
 let left,right,faceCount,spans;
 function raster(p){
 let a=p[9],v=m.elements;
 let A=p[3]*v[0]+p[4]*v[4]+p[5]*v[8],B=p[3]*v[1]+p[4]*v[5]+p[5]*v[9],C=-(p[3]*v[2]+p[4]*v[6]+p[5]*v[10]);
 let D=p[6]*v[0]+p[7]*v[4]+p[8]*v[8],E=p[6]*v[1]+p[7]*v[5]+p[8]*v[9],F=-(p[6]*v[2]+p[7]*v[6]+p[8]*v[10]);
 let z=-(p[0]*v[2]+p[1]*v[6]+p[2]*v[10]+v[14]),maxZ=z+(Math.abs(C)+Math.abs(F))*.5;
 if(maxZ<near)return;
 let x=p[0]*v[0]+p[1]*v[4]+p[2]*v[8]+v[12],y=p[0]*v[1]+p[1]*v[5]+p[2]*v[9]+v[13];
 if((Math.abs(x)-(Math.abs(A)+Math.abs(D))*.5)*f>maxZ*w*.5||(Math.abs(y)-(Math.abs(B)+Math.abs(E))*.5)*f>maxZ*h*.5)return;
 for(let i=0;i<4;i++){
 let l=i===1||i===2?.5:-.5,t=i>1?.5:-.5,u=pool[i];
 u[0]=x+A*l+D*t;u[1]=y+B*l+E*t;u[2]=z+C*l+F*t;u[3]=a.x+.5+(a.w-1)*(l+.5);u[4]=a.y+.5+(a.h-1)*(t+.5)
 }
 let n=4;
 for(let i=0;i<4;i++){
 let s=pool[(i+3)%4],t=pool[i];
 if((s[2]<near)!==(t[2]<near)){
 let l=(near-s[2])/(t[2]-s[2]),q=pool[n++];for(let j=0;j<5;j++)q[j]=s[j]+(t[j]-s[j])*l
 }
 if(t[2]>=near)pool[n++].set(t)
 }
 if(n<7)return;
 let minY=h,maxY=0,minX=w,maxX=0;
 for(let i=4;i<n;i++){
 let s=pool[i],iz=1/s[2];s[0]=s[0]*f*iz+w*.5;s[1]=h*.5-s[1]*f*iz;s[2]=iz;s[3]*=iz;s[4]*=iz;
 minY=Math.min(minY,s[1]);maxY=Math.max(maxY,s[1]);minX=Math.min(minX,s[0]);maxX=Math.max(maxX,s[0])
 }
 if(maxX<0||minX>=w||maxY<0||minY>=h)return;
 minY=Math.max(0,Math.ceil(minY-.5));maxY=Math.min(h,Math.ceil(maxY-.5));
 let area=0;
 for(let i=4;i<n;i++){let a=pool[i],b=pool[i+1===n?4:i+1];area+=a[0]*b[1]-b[0]*a[1]}
 if(Math.abs(area)<.22)return;
 faceCount++;
 for(let i=4;i<n;i++){
 let s=pool[i],t=pool[i+1===n?4:i+1],edge=(s[1]>t[1])===(area>0)?left:right;
 if(s[1]>t[1]){let tmp=s;s=t;t=tmp}
 let y1=Math.max(minY,Math.ceil(s[1]-.5)),y2=Math.min(maxY,Math.ceil(t[1]-.5));
 if(y1>=y2)continue;
 let step=1/(t[1]-s[1]);
 for(let j=y1;j<y2;j++){
 let b=(j+.5-s[1])*step,i=j*4;
 edge[i]=s[0]+(t[0]-s[0])*b;edge[i+1]=s[2]+(t[2]-s[2])*b;edge[i+2]=s[3]+(t[3]-s[3])*b;edge[i+3]=s[4]+(t[4]-s[4])*b
 }}
 let fog=Math.min(.9,Math.max(0,z*(.0034+.002*wx.rain))+Math.max(0,(z-78)*.0055)),alpha=p[13],flat=a===tiles.white;
 const nt=wx.time===3,day=wx.time<2,indoors=wx.inside;
 const F0=day?138:nt?91:164,F1=day?159:nt?34:82,F2=day?195:nt?81:72;
 const nx=p[4]*p[8]-p[5]*p[7],ny=p[5]*p[6]-p[3]*p[8],nz=p[3]*p[7]-p[4]*p[6];
 const lit=Math.abs((nx*.79-ny*.54+nz*.29)/Math.sqrt(nx*nx+ny*ny+nz*nz+.00000001));
 const fac=flat&&Math.max(p[10],p[11],p[12])<221?.74+lit*.32:1;
 const rr=p[10]*(1-fog)/255*fac,gg=p[11]*(1-fog)/255*fac,bb=p[12]*(1-fog)/255*fac;
 for(let y=minY;y<maxY;y++){
 let k=y*4,l=left[k],r=right[k],x1=Math.max(0,Math.ceil(l-.5)),x2=Math.min(w,Math.ceil(r-.5));
 if(x2<=x1)continue;
 let t=1/(r-l),dz=(right[k+1]-left[k+1])*t,du=(right[k+2]-left[k+2])*t,dv=(right[k+3]-left[k+3])*t;
 let delta=x1+.5-l,zz=left[k+1]+delta*dz,u=left[k+2]+delta*du,v=left[k+3]+delta*dv;
 for(let i=y*w+x1,end=y*w+x2;i<end;i++,zz+=dz,u+=du,v+=dv){
 if(zbuf[i]>zz)continue;
 let j=4*i,uv=flat?0:(((v/zz|0)*4096+(u/zz|0))*4),a=flat?alpha:tex[uv+3]*alpha/255;
 if(a<.012)continue;
 let red=(flat?255:tex[uv])*rr+fog*F0,green=(flat?255:tex[uv+1])*gg+fog*F1,blue=(flat?255:tex[uv+2])*bb+fog*F2;
 if(alpha===1){if(a<.42)continue;zbuf[i]=zz;rgba[j]=red;rgba[j+1]=green;rgba[j+2]=blue;rgba[j+3]=255}
 else{
 let old=rgba[j+3]*(1-a)/255,newA=old+a;
 rgba[j]=(red*a+rgba[j]*old)/newA;rgba[j+1]=(green*a+rgba[j+1]*old)/newA;rgba[j+2]=(blue*a+rgba[j+2]*old)/newA;rgba[j+3]=255*newA
 }
 }
 }}
 function submit(b,k){for(let i=0;i<b.len;i++){let p=b.faces[i];if((p[13]<1)===k)raster(p)}}
 return {name:'Three.js · CPU',spans:()=>spans,resize(width,height){
 spans=new Int32Array(height*2);
 w=el.width=width;h=el.height=height;frame=ctx.createImageData(w,h);rgba=frame.data;zbuf=new Float32Array(w*h);staticZ=zbuf.slice();still=rgba.slice();left=new Float64Array(h*4);right=left.slice();lastKey=''
 },draw(cam,groups,actors){
 m.copy(cam.matrixWorldInverse);f=h*.5*cam.projectionMatrix.elements[5];let key=m.elements.join(',')+' '+wx.time+' '+wx.mode;faceCount=0;
 if(lastKey!==key||lastGroups.length!==groups.length||groups.some((b,i)=>b!==lastGroups[i])){
 lastKey=key;lastGroups=groups.slice();rgba.fill(0);zbuf.fill(0);
 for(let b of groups)submit(b,false);
 for(let b of groups)submit(b,true);
 // Only shade water between the first and last uncovered samples.
 // Use static geometry only so moving people never reveal stale water.
 for(let y=0;y<h;y++){
  let a=0,c=w,row=w*y;
  while(a<c&&zbuf[row+a])a++;
  while(c>a&&zbuf[row+c-1])c--;
  spans[2*y]=a;spans[2*y+1]=c
 }
 staticZ.set(zbuf);still.set(rgba)
 }else{rgba.set(still);zbuf.set(staticZ)}
 submit(actors,false);submit(actors,true);ctx.putImageData(frame,0,0);return 'CPU'
 }}
}
