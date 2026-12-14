// Reusable ring profiles. The bodies are articulated in local metres with +Z forward.
// The same joint positions drive the WebGL instances and CPU silhouettes.
import * as T from 'three';
import {tiles,TAU,ATLAS_H,clamp} from './art.js';
const shapes={
 oval:[[0,.02],[.09,.61],[.26,.89],[.5,1],[.74,.89],[.91,.61],[1,.02]],
 leg:[[0,.01],[.035,.6],[.09,.74],[.47,.89],[.81,1],[.94,.98],[1,.46]],
 sleeve:[[0,.63],[.05,.8],[.6,.95],[.78,1],[.91,.93],[.98,.56],[1,.02]],
 coat:[[0,.998],[.035,1],[.22,.976],[.45,.87],[.74,1],[.85,1.04],[.94,.92],[1,.41]],
 blouse:[[0,1],[.12,1.02],[.42,.76],[.69,.95],[.85,1],[.94,.89],[1,.39]],
 skirt:[[0,1],[.04,1],[.7,.78],[.89,.73],[1,.63]],
 boot:[[0,.69],[.12,.97],[.35,1],[.57,.98],[.76,.86,-.12],[.98,.72,-.39],[1,.34,-.38]],
 head:[[0,.33,.46],[.055,.58,.32],[.19,.78,.15],[.43,.98,.02],[.62,1,0],[.83,.94,-.02],[.97,.73,-.08],[1,.45,-.07]],
 fringe:[[0,.74,-.21],[.15,.96,-.07],[.43,1,0],[.74,.86,0],[.94,.55,0],[1,.09,0]],
 case:[[0,.8],[.1,.98],[.2,1],[.85,1],[.97,.91],[1,.67]]
};
function form(kind){
 const rings=shapes[kind],n=kind==='head'?24:kind==='case'?8:12;
 const geo=new T.BufferGeometry(),p=[],uv=[],indices=[];
 for(let i=0;i<rings.length;i++){
  const [v,r,z=0]=rings[i];
  for(let j=0;j<=n;j++){
   const a=(j/n-.5)*TAU,f=Math.cos(a),q=Math.sin(a);
   const flat=t=>kind==='case'?Math.sign(t)*Math.pow(Math.abs(t),.32):t;
   let x=flat(q)*r,depth=flat(f)*r+z,y=v;
   if(kind==='head')depth+=Math.max(f,0)**28*(i===3?.208:i===2?.06:.015);
   if(kind==='fringe'){
    y-=(Math.max(0,-f)*.99+.48*(1-f*f)+.15*Math.pow(Math.sin(3*a+.2),2))*(1-v);
    depth+=f*.07*Math.sin(a*3+.4)*(1-v)
   }
   p.push(x,y-.5,depth);
   uv.push(.5+a*.278,1-v);
   if(i&&j){const k=i*(n+1)+j;indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1)}
  }
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
 return geo
}
export function figureRenderer(scene,map){
 const pools=new Map(),matrix=new T.Matrix4(),faces=[0,1,2,3].map(i=>{
  const t=tiles['face'+i];return new T.Vector4(t.x/4096,t.y/ATLAS_H,t.w/4096,t.h/ATLAS_H)
 });
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{sheet:{value:map},heads:{value:faces}},
 vertexShader:`
 attribute vec4 paint;
 varying vec3 vNormal,vLook;
 varying vec4 paintV;
 varying vec2 coord;
 void main(){
   vec4 world=instanceMatrix*vec4(position,1.);
   mat3 rot=mat3(instanceMatrix);
   vec3 length2=vec3(dot(rot[0],rot[0]),dot(rot[1],rot[1]),dot(rot[2],rot[2]));
   vNormal=normalize(rot*(normal/max(length2,vec3(.000001))));
   vLook=cameraPosition-world.xyz;
   coord=uv;paintV=paint;
   gl_Position=projectionMatrix*viewMatrix*world;
 }`,
 fragmentShader:`
 varying vec3 vNormal,vLook;
 varying vec2 coord;
 varying vec4 paintV;
 uniform sampler2D sheet;
 uniform vec4 heads[4];
 void main(){
   vec3 n=normalize(vNormal),v=normalize(vLook),c=paintV.rgb;
   if(paintV.a>=0.){
     vec4 box=heads[int(paintV.a+.1)];
     vec2 st=vec2(.5+(coord.x-.5)*.95,coord.y);
     vec3 face=texture2D(sheet,box.xy+clamp(st,.01,.985)*box.zw).rgb;
     c=mix(c,face,1.-smoothstep(.34,.433,abs(coord.x-.5)));
   }
   float direct=dot(n,normalize(vec3(.53,.86,.34)));
   float rim=pow(max(0.,1.-abs(dot(n,v))),3.);
   c*=vec3(.67,.64,.73)+vec3(.39,.36,.27)*max(direct,0.)+.12*n.y;
   if(paintV.a<0.){
    float folds=sin(44.*coord.y+2.*sin(13.*coord.x))+sin(77.*coord.y+sin(33.*coord.x));
    c*=1.+.031*folds;
   }
   c+=rim*vec3(.165,.126,.085)+vec3(.028,.026,.04);
   gl_FragColor=vec4(mix(c,vec3(.43,.35,.54),min(.45,length(vLook)*.0034)),1.);
 }`
 });
 // One instanced draw per profile, independent of crowd size.
 return batch=>{
  for(const [kind,pool] of pools)pool.mesh.count=0;
  for(const [kind,list] of batch.parts){
   if(!list.n)continue;
   let pool=pools.get(kind);
   if(!pool||pool.cap<list.n){
    if(pool){scene.remove(pool.mesh);pool.mesh.dispose();pool.mesh.geometry.dispose()}
    const cap=2**Math.ceil(Math.log2(Math.max(32,list.n))),geo=form(kind);
    const paint=new T.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(T.DynamicDrawUsage);
    geo.setAttribute('paint',paint);
    const mesh=new T.InstancedMesh(geo,mat,cap);mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(mesh);pool={mesh,paint,cap};pools.set(kind,pool)
   }
   const {mesh,paint}=pool;mesh.count=list.n;
   for(let i=0;i<list.n;i++){
    const [x,y,z,xx,xy,xz,yx,yy,yz,zx,zy,zz,c,f]=list[i];
    matrix.set(xx,yx,zx,x,xy,yy,zy,y,xz,yz,zz,z,0,0,0,1);
    mesh.setMatrixAt(i,matrix);
    paint.setXYZW(i,(c>>16)/255,(c>>8&255)/255,(c&255)/255,f)
   }
   mesh.instanceMatrix.needsUpdate=paint.needsUpdate=true
  }
 }
}
const palettes=[0xefe2ce,0xc45443,0x202537,0x906c58,0xc3d7df,0xe3ae5c,0x226666,0x66283a,0x485578,0xf0c5ac,0xefe8df,0x364340];
const hairColors=[0x21151a,0x302122,0x412622,0x18131b,0x251a20];
const skins=[0xe5ab83,0xdca078,0xcd8a5d,0xdda075];
export function outfit(a,id){
 a.id=id;a.look=(id*7+Math.floor(id/7))%4;a.top=palettes[(id*7+Math.floor(id/5))%palettes.length];
 a.pants=[0x302531,0x36425c,0xb39a85,0x2c353e,0x5c728a][id%5];
 a.hair=hairColors[id%hairColors.length];a.face=skins[a.look];
 return a
}
export function visitor(b,a,d,yaw,t){
 const {x,z,s,phase,top,pants,hair,face,look,id}=a;
 const base=a.base||0,angle=a.angle??(a.dir>0?0:Math.PI),cos=Math.cos(angle),sin=Math.sin(angle);
 const female=look%2===0,skirt=female&&id%3!==0,near=d<15,close=d<7.5;
 const walking=!a.pose,shoot=a.pose==='photo',pose=a.pose==='model',stride=walking?Math.sin(phase):0;
 // With a planted foot, local travel cancels forward motion. Only the
 // foot swinging forward is lifted. Hold the feet still on moving belts.
 const legTravel=2/Math.PI*Math.asin(stride)*(a.reach??.29);
 const sway=(walking?.018:.012)*Math.sin(t*1.82+id)+(walking?0:.018*Math.sin(id)),bounce=walking?.026*(1-stride*stride):sway*.31;
 const breath=1+sway*.24,coatWidth=female?.192:.226,bag=id%4===1,shoes=id%4?0xece2d3:0x312731;
 const r=(u,y,v)=>[x+s*(cos*u+sin*v),base+y*s,z+s*(cos*v-sin*u)];
 const cameraX=Math.cos(yaw),cameraZ=Math.sin(yaw);
 // Each limb runs from a lower joint to an upper joint. The resulting basis also
 // lets hands turn to the camera while the shoulders remain aligned with the body.
 function part(kind,u,y,v,w,h,l,c,index=-1,end=null,twist=0){
  const [X,Y,Z]=r(u,y,v);
  let xx=Math.cos(angle+twist),xy=0,xz=-Math.sin(angle+twist),yx=0,yy=h*s,yz=0;
  if(end){
   let [tx,ty,tz]=r(...end);yx=(tx-X)*2;yy=(ty-Y)*2;yz=(tz-Z)*2;
   const dot=(xx*yx+xz*yz)/Math.max(.00001,yx*yx+yy*yy+yz*yz);
   xx-=yx*dot;xy=-yy*dot;xz-=yz*dot;
   const norm=Math.hypot(xx,xy,xz)||1;xx/=norm;xy/=norm;xz/=norm
  }
  if(!b.gpuPeople||d>21){
   const front=cos*cameraX-sin*cameraZ,screenWidth=Math.hypot(w*front,l*(sin*cameraX+cos*cameraZ))*s;
   const show=index>=0&&front>.59;
   let vx=cameraX,vy=0,vz=cameraZ;
   if(end){let ax=yx*cameraX+yz*cameraZ,n=Math.hypot(yy,ax)||1;vx*=yy/n;vy=-ax/n;vz*=yy/n}
   // Place silhouettes at the front of the volume they represent. In the
   // fallback, coincident planes otherwise alternate across scanlines.
   const torso=kind==='blouse'||kind==='coat';
   const radius=.43*s*Math.hypot(l*front,w*(sin*cameraX+cos*cameraZ));
   const bias=radius+(kind==='skirt'?.042:torso?.024:kind==='fringe'?.037:0);
   const size=screenWidth*(end?1.06:1);
   const tex=show?'portrait'+index:kind==='skirt'?'skirtMask':torso?'torsoMask':kind==='case'?'white':end?'sleeveMask':'roundMask';
   b.q(X-cameraZ*bias,Y,Z+cameraX*bias,vx*size,vy*size,vz*size,-yx,-yy,-yz,tex,show?0xebdece:c);
   return
  }
  const norm=Math.hypot(yx,yy,yz)||1,R=w*s*.5,D=l*s*.5/norm;
  let list=b.parts.get(kind);
  if(!list){list=[];list.n=0;b.parts.set(kind,list)}
  const rec=list[list.n++]??=new Float32Array(14);
  rec[0]=X;rec[1]=Y;rec[2]=Z;
  rec[3]=xx*R;rec[4]=xy*R;rec[5]=xz*R;
  rec[6]=yx;rec[7]=yy;rec[8]=yz;
  rec[9]=(xy*yz-xz*yy)*D;rec[10]=(xz*yx-xx*yz)*D;rec[11]=(xx*yy-xy*yx)*D;rec[12]=c;rec[13]=index
 }
 function joint(kind,A,B,w,c,depth=w){
  part(kind,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2,w,0,depth,c,-1,B)
 }
 b.floor(x,base+.052,z,1.18*s,1.05*s,'shade',0xffffff,.93);
 b.floor(x-.17,base+.048,z+.21,1.54*s,1.89*s,'shade',0xffffff,.44);
 const shoulder=1.387+bounce,hip=.909+bounce,neck=1.477+bounce;
 part(female?'blouse':'coat',sway,1.148+bounce,0,coatWidth*2,.622,.302*breath,top);
 part('oval',0,hip-.008,0,female?.355:.35,.219,.246,skirt?top:pants);
 if(skirt)part('skirt',0,.73+bounce,0,.536,.542,.398,id%2?top:pants);
 if(near&&id%4===0)part('case',sway,1.004+bounce,0,coatWidth*1.94,.038,.308,0x593931);
 part('oval',sway,neck,0,.132,.216,.124,face);
 const gaze=walking?sway*10:Math.sin(t*.96+id)*.086;
 part('head',sway,1.609+bounce,.022,.175,.224,.204,face,look,null,gaze);
 part('fringe',sway,1.725+bounce,-.009,.209,.134,.25,hair,-1,null,gaze);
 part('oval',sway,1.637+bounce,-.058,.203,.246,.184,hair);
 if(female){
  part('oval',sway,1.471+bounce,-.109,.237,.426,.163,hair);
  if(id%3===0)part('oval',sway,1.742+bounce,-.114,.132,.145,.146,hair)
 }else if(id%4===3){
  part('fringe',sway,1.741+bounce,0,.236,.106,.26,top);
  part('oval',sway,1.699+bounce,.128,.207,.022,.153,top)
 }
 if(near){
  if(id%7===2){
   for(const q of [-1,1])part('case',sway+q*.042,1.631+bounce,.116,.082,.046,.012,0x24202c);
   part('case',sway,1.641+bounce,.127,.035,.009,.009,0xc8ac76)
  }
  part('oval',sway,neck-.051,0,.204,.054,.182,id%3?top:0xefdeba);
  for(let sign of [-1,1]){
   part('oval',sway+sign*.092,1.601+bounce,0,.033,.061,.04,face);
   if(female)part('oval',sway+sign*.1,1.561+bounce,.015,.016,.031,.016,0xffce88);
   if(close&&female)part('oval',sway+sign*.093,1.56+bounce,-.027,.055,.271,.121,hair)
  }
  if(id%5===2){
   for(let j=0;j<5;j++)part('oval',sway,1.37+bounce-.088*j,.125,.014,.014,.012,0xe7cf93)
  }
 }
 if(bag){
  part('case',0,1.195+bounce,-.192,.332,.428,.194,0x292832);
  part('case',0,1.09+bounce,-.29,.27,.18,.075,0x4d4649);
  if(near)for(let q of [-1,1])joint('case',[.153*q,1.054+bounce,.116],[.139*q,1.43+bounce,.09],.035,0x312836,.058)
 }
 const cycle=(t*.151+id*.313)%1;
 const lift=shoot?clamp(Math.min((cycle-.09)*5,(.93-cycle)*6)):pose?.5+.5*Math.sin(t*.7+id):0;
 let phone;
 for(const q of [-1,1]){
  const u=(walking?.092:.119+.027*Math.sin(id*5))*q,swing=q*(walking?legTravel:a.pose==='ride'||a.pose==='turn'?0:.084*Math.sin(id)),raise=walking?Math.max(0,q*Math.cos(phase))*.127:0;
  const ankle=[u,.082+raise,swing],knee=[u,.48+raise*.46+bounce,skirt?swing*.25+.018+raise*.27:swing*.48+.041+raise*.69];
  if(!skirt)joint('leg',[u,knee[1]-.056,knee[2]],[.094*q,hip+.035,0],female?.163:.177,pants,.187);
  joint('leg',ankle,[u,knee[1]+.065,knee[2]],skirt?.113:.148,skirt?face:pants,skirt?.119:.16);
  part('boot',u,.071+raise,swing+.055,.127,.137,.272,shoes);
  if(near){
   part('oval',u,.029+raise,swing+.055,.134,.051,.285,0xe1d7c7);
   let [fx,,fz]=r(...ankle);
   b.floor(fx,base+.055,fz,.39,.41,'shade',0xffffff,.7)
  }
  const armU=coatWidth*q+sway;
  let A=[armU,shoulder,0],elbow=[armU*1.14,1.101+bounce,-swing*.52-.039],hand=[armU*1.125,.827+bounce,-swing*.84+.072];
  if(shoot){
   elbow=[armU*1.02,1.12+.213*lift,.148+.104*lift];hand=[q*.055,1.209+.349*lift,.312+.139*lift];
   phone=[0,hand[1]+.029,hand[2]+.019]
  }else if(a.pose==='relax'&&q===1){
   elbow=[.308,1.139,.022];hand=[.177,.94,.102]
  }else if(pose&&q===1){
   elbow=[.337,1.167+.105*lift,.084];hand=[.306,1.42+.11*lift,.14];
   if(near)for(const j of [-1,1])joint('sleeve',[.306+j*.015,hand[1]+.026,.14],[.31+j*.04,hand[1]+.11,.14],.018,face)
  }
  const width=female?.104:.124;
  joint('sleeve',elbow,[A[0],A[1]+.04,A[2]],width*1.13,top);
  joint('leg',hand,[elbow[0],elbow[1]+.036,elbow[2]],width*.877,id%3===1?top:face);
  part('oval',...hand,.079,.115,.086,face);
  if(!shoot&&!pose&&!bag&&q===1&&id%3===2){
   const [u,h,v]=hand;
   part('case',u+.052,h-.284,v,.178,.316,.335,id%2?0xd8994f:0xe8daca);
   if(near)for(let k of [-1,1])joint('case',[u+.05,h-.136,v+k*.089],hand,.016,0x513028)
  }
 }
 if(phone){
  const [u,h,v]=phone;
  part('case',u,h,v,.097,.175,.024,0x1e1b28);
  part('case',u,h,v-.015,.086,.153,.005,0x7398bd);
  part('case',u,h-.042,v-.018,.085,.054,.004,0x424d75);
  part('oval',u,h-.052,v-.021,.018,.018,.003,0xffedca);
  part('oval',u+.018,h+.056,v+.011,.033,.032,.016,0x394752);
  if(cycle>.56&&cycle<.583){
   const [px,py,pz]=r(u,h+.05,v+.039);
   b.sprite(px,py,pz,.7,.7,yaw,'halo',0xf2faff,.84)
  }
 }
}
