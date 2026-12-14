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
 const rings=shapes[kind],n=kind==='head'?12:kind==='case'?6:8;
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
   uv.push(.5+a*.268,1-v);
   if(i&&j){const k=i*(n+1)+j;indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1)}
  }
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
 return geo
}
export function figureRenderer(scene,map,weather){
 const pools=new Map(),matrix=new T.Matrix4(),faces=[0,1,2,3].map(i=>{
  const t=tiles['face'+i];return new T.Vector4(t.x/4096,t.y/ATLAS_H,t.w/4096,t.h/ATLAS_H)
 });
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{sheet:{value:map},heads:{value:faces},weather},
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
 uniform vec4 heads[4],weather;
 void main(){
   vec3 n=normalize(vNormal),v=normalize(vLook),c=paintV.rgb;
   if(paintV.a>=0.){
     vec4 box=heads[int(paintV.a+.1)];
     vec2 st=vec2(.5+(coord.x-.5)*.95,coord.y);
     vec3 face=texture2D(sheet,box.xy+clamp(st,.01,.985)*box.zw).rgb;
     c=mix(c,face,1.-smoothstep(.34,.433,abs(coord.x-.5)));
   }
   vec3 panel=normalize(cross(dFdx(vLook),dFdy(vLook)));
   n=normalize(mix(n,panel,.64));
   float direct=dot(n,normalize(vec3(-.8,.62,-.35)));
   float rim=pow(max(0.,1.-abs(dot(n,v))),3.);
   vec3 amb=weather.x<1.5?vec3(.8,.77,.78):weather.x>2.5?vec3(.55,.47,.58):vec3(.756,.6,.55);
   if(weather.w>.5)amb=vec3(.79,.7,.65);
   c*=amb+vec3(.43,.355,.22)*floor(max(direct,0.)*4.+.28)*.25+.08*n.y;
   if(paintV.a<0.){
    float folds=sin(44.*coord.y+2.*sin(13.*coord.x))+sin(77.*coord.y+sin(33.*coord.x));
    c*=1.+.064*folds;
   }
   c+=rim*vec3(.132,.086,.043)+vec3(.015,.009,.019);
   c=floor(c*51.+.5)/51.;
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
const palettes=[0xf0e6cd,0xb93a2e,0x18161e,0x996746,0xe5d5c7,0xd79b36,0x1a5757,0x882639,0x3f5577,0xedb28e,0xeddcc2,0x29363b];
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
 const kneel=a.pose==='kneel',cheer=a.pose==='cheer',cook=a.pose==='cook',snack=a.pose==='snack';
 const secs=(t+(a.delay||0))%5.6,jump=cheer?clamp((secs-.66)/.66):0;
 const rise=jump*(1-jump)*1.2;
 const arms=cheer?clamp(Math.min((secs-.33)*2.9,(2.08-secs)*2.4)):0;
 const floor=a.base||0;
 const base=floor+rise,angle=a.angle??(a.dir>0?0:Math.PI),cos=Math.cos(angle),sin=Math.sin(angle);
 const female=look%2===0,skirt=!kneel&&!cook&&!snack&&female&&(a.skirt??(id%3!==0)),near=d<15,close=d<7.5;
 const walking=!a.pose,shoot=kneel||a.pose==='photo',pose=a.pose==='model',stride=walking?Math.sin(phase):0;
 // With a planted foot, local travel cancels forward motion. Only the
 // foot swinging forward is lifted. Hold the feet still on moving belts.
 const legTravel=2/Math.PI*Math.asin(stride)*(a.reach??.29);
 const sway=(walking?.018:.012)*Math.sin(t*1.82+id)+(walking?0:.018*Math.sin(id)),bounce=kneel?-.584+sway*.54:walking?.026*(1-stride*stride):sway*.31;
 const breath=1+sway*.24,coatWidth=female?.186:.221,bag=!kneel&&!cook&&!cheer&&id%4===1,shoes=id%4?0xece2d3:0x312731;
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
  if(!b.gpuPeople||d>19){
   const front=cos*cameraX-sin*cameraZ,screenWidth=Math.hypot(w*front,l*(sin*cameraX+cos*cameraZ))*s;
   const show=index>=0&&front>.59;
   let vx=cameraX,vy=0,vz=cameraZ;
   if(end){let ax=yx*cameraX+yz*cameraZ,n=Math.hypot(yy,ax)||1;vx*=yy/n;vy=-ax/n;vz*=yy/n}
   // Place silhouettes at the front of the volume they represent. In the
   // fallback, coincident planes otherwise alternate across scanlines.
   const torso=kind==='blouse'||kind==='coat';
   const radius=.43*s*Math.hypot(l*front,w*(sin*cameraX+cos*cameraZ));
   const bias=radius+(kind==='skirt'?.042:torso?.024:kind==='fringe'?.038:index>=0?.028:0);
   if(end&&near){
    const normal=Math.hypot(vx,vy)||1;vx/=normal;vy/=normal;
   }
   const size=screenWidth*(end?1.06:1);
   const tex=show?'portrait'+index:kind==='fringe'?'fringeMask':kind==='skirt'?'skirtMask':torso?'torsoMask':kind==='case'?'white':end?'sleeveMask':'roundMask';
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
 b.floor(x,floor+.052,z,1.05*s,.82*s,'shade',0xffffff,.93-rise);
 if(near){
  const a1=1.02*s;
  b.q(x+.31*a1,floor+.039,z+.41*a1,.61,0,-.38,.85*a1,0,1.26*a1,'cast',0xffffff,.48-rise*.58)
 }
 b.floor(x-.17,floor+.048,z+.21,1.54*s,1.89*s,'shade',0xffffff,.44);
 const shoulder=1.387+bounce,hip=.909+bounce,neck=1.477+bounce;
 part(female?'blouse':'coat',sway,1.148+bounce,0,coatWidth*2,.622,.302*breath,top);
 part('oval',0,hip-.008,0,female?.355:.35,.219,.246,skirt?top:pants);
 if(skirt)part('skirt',0,.73+bounce+(cheer?.056:0),0,.48,cheer?.423:.542,.37,id%2?top:pants);
 if(near&&id%4===0)part('case',sway,1.004+bounce,0,coatWidth*1.94,.038,.308,0x593931);
 if(near&&cook){
  part('case',sway,1.047+bounce,.149,.35,.58,.054,0x152039);
  for(let side of [-1,1])joint('case',[side*.131,1.31,.154],[side*.129,1.45,.081],.038,0x18263e);
  part('case',0,1.697+bounce,.01,.231,.065,.279,0xc62d23)
 }
 if(kneel&&near){
  part('case',.219,1.006+bounce,-.03,.119,.213,.31,0x5b392c);
  joint('case',[.239,1.123+bounce,-.08],[-.12,1.414+bounce,-.129],.033,0x9d7456)
 }
 if(near&&cheer&&female){
  part('case',sway,.971+bounce,0,.36,.075,.294,face);
  part('case',sway,.914+bounce,0,.37,.058,.308,0x291a20);
  part('case',sway,.916+bounce,.157,.083,.055,.017,0xf1c077);
 }
 if(near&&cheer&&!female){
  for(let j=-3;j<=3;j++)part('oval',j*.027,1.342+bounce+Math.abs(j)*.024,.161,.031,.032,.024,0xffdf98)
 }
 part('oval',sway,neck,0,.132,.216,.124,face);
 const gaze=walking?sway*10:Math.sin(t*.96+id)*.086;
 part('head',sway,1.612+bounce,.022,.202,.252,.221,face,look,null,gaze);
 part('fringe',sway,1.735+bounce,-.009,.224,.145,.26,hair,-1,null,gaze);
 part('oval',sway,1.64+bounce,-.058,.211,.253,.19,hair);
 if(female){
  part('oval',sway,1.485+bounce,-.109,.249,.431,.19,hair);
  if(id%3===0)part('oval',sway,1.742+bounce,-.114,.132,.145,.146,hair)
 }else if(id%4===3){
  part('fringe',sway,1.741+bounce,0,.236,.106,.26,top);
  part('oval',sway,1.699+bounce,.128,.207,.022,.153,top)
 }
 if(near){
  if(id%7===2&&!cheer&&!cook){
   for(const q of [-1,1])part('case',sway+q*.042,1.631+bounce,.135,.082,.046,.012,0x24202c);
   part('case',sway,1.641+bounce,.146,.035,.009,.009,0xc8ac76)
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
 const lift=kneel?.88+.12*Math.cos(t*1.8):shoot?clamp(Math.min((cycle-.09)*5,(.93-cycle)*6)):pose?.5+.5*Math.sin(t*.7+id):0;
 let phone;
 for(const q of [-1,1]){
  const u=(walking?.092:.119+.027*Math.sin(id*5))*q,swing=q*(walking?legTravel:a.pose==='ride'||a.pose==='turn'?0:.084*Math.sin(id)),raise=walking?Math.max(0,q*Math.cos(phase))*.127:0;
  const ankle=[u,.082+raise+(q>0?rise*.44:0),swing-(q>0?rise*.87:0)],knee=[u,.48+raise*.46+bounce,skirt?swing*.25+.018+raise*.27:swing*.48+.041+raise*.69];
  if(kneel){
   ankle[2]=q>0?.244:-.34;
   knee[1]=q>0?.518:.099;knee[2]=q>0?.38:.053
  }else if(cheer&&q===(id%2?1:-1)){
   ankle[1]+=.33*arms;ankle[2]=.114*arms;
   knee[1]+=.248*arms;knee[2]+=.32*arms
  }
  if(!skirt)joint('leg',[u,knee[1]-.056,knee[2]],[.094*q,hip+.035,0],female?.163:.177,pants,.187);
  else if(cheer)joint('leg',knee,[u,.764+bounce,0],.143,face,.16);
  joint('leg',ankle,[u,knee[1]+.065,knee[2]],skirt?.113:.148,skirt?face:pants,skirt?.119:.16);
  part('boot',u,ankle[1]-.011,ankle[2]+.055,.127,.137,.272,shoes);
  if(near){
   part('oval',u,ankle[1]-.053,ankle[2]+.055,.134,.051,.285,0xe1d7c7);
   let [fx,,fz]=r(...ankle);
   b.floor(fx,floor+.055,fz,.39,.41,'shade',0xffffff,.7-rise)
  }
  const armU=coatWidth*q+sway;
  let A=[armU,shoulder,0],elbow=[armU*1.14,1.101+bounce,-swing*.52-.039],hand=[armU*1.125,.827+bounce,-swing*.84+.072];
  if(cheer){
   elbow=[q*(.233+.152*arms),1.106+.5*arms+bounce,.082];
   hand=[q*(.238+.273*arms),.858+1.015*arms+bounce,.128];
   if(arms>.94&&near)for(let j of [-1,1])joint('sleeve',[hand[0]+.016*j,hand[1]+.021,.133],[hand[0]+.038*j,hand[1]+.119,.138],.018,face)
  }else if(cook){
   const stir=Math.sin(t*3+id);
   elbow=[q*.227,1.19,.19];
   hand=[q*.156+.056*stir,1.118+(q===1?.063*stir:.05),.428];
   if(q===1){
    joint('case',hand,[.18+.13*stir,.95,.598],.02,0x926735);
    part('oval',.18+.13*stir,.961,.598,.081,.051,.094,0xa79374)
   }
  }else if(snack){
   const taste=clamp(.45+Math.sin(id+t*1.8));
   elbow=[q*.254,1.089,.099];
   hand=q===1?[.127,1.202+taste*.29,.339-taste*.106]:[-.083,1.13,.356];
   if(q===1){
    const b1=[.044,hand[1]+.06,hand[2]-.054];
    joint('case',hand,b1,.017,0xffe2b2);part('oval',...b1,.053,.05,.053,0xf49c28)
   }else part('case',-.067,1.178,.361,.159,.125,.122,0xffecd7);
  }else if(shoot){
   elbow=[armU*1.02,1.12+.213*lift+bounce,.148+.104*lift];
   hand=[q*.055,1.209+.349*lift+bounce,.312+.139*lift];
   phone=[0,hand[1]+.029,hand[2]+.019]
  }else if(a.pose==='relax'&&q===1){
   elbow=[.308,1.139,.022];hand=[.177,.94,.102]
  }else if(pose&&q===1){
   elbow=[.337,1.167+.105*lift,.084];hand=[.306,1.42+.11*lift,.14];
   if(near)for(const j of [-1,1])joint('sleeve',[.306+j*.015,hand[1]+.026,.14],[.31+j*.04,hand[1]+.11,.14],.018,face)
  }
  const width=female?.104:.124;
  const short=cheer&&female||kneel;
  joint('sleeve',elbow,[A[0],A[1]+.04,A[2]],width*1.13,short?face:top);
  joint('leg',hand,[elbow[0],elbow[1]+(hand[1]>elbow[1]?-.031:.036),elbow[2]],width*.877,id%3===1&&!a.pose?top:face);
  part('oval',...hand,.079,.115,.086,face);
  if(!a.pose&&!bag&&q===1&&id%3===2){
   const [u,h,v]=hand;
   part('case',u+.052,h-.284,v,.178,.316,.335,id%2?0xd8994f:0xe8daca);
   if(near)for(let k of [-1,1])joint('case',[u+.05,h-.136,v+k*.089],hand,.016,0x513028)
  }
 }
 if(phone){
  const [u,h,v]=phone;
  part('case',u,h,v,.112,.181,.024,0x1e1b28);
  part('case',u,h,v-.015,.086,.153,.005,0x7398bd);
  part('case',u,h-.042,v-.018,.085,.054,.004,0x424d75);
  part('oval',u,h-.052,v-.021,.018,.018,.003,0xffedca);
  part('oval',u+.018,h+.056,v+.011,.033,.032,.016,0x394752);
  if(kneel?secs>.97&&secs<1.13:cycle>.56&&cycle<.583){
   const [px,py,pz]=r(u,h+.05,v+.039);
   b.sprite(px,py,pz,.7,.7,yaw,'halo',0xf2faff,.84)
  }
 }
}
