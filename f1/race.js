import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import JSZip from 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm';
const $=id=>document.getElementById(id), TAU=Math.PI*2, N=2048,L=8868.8, step=L/N, clamp=T.MathUtils.clamp, mod=(x,n)=>(x%n+n)%n, signed=t=>mod(t+Math.PI,TAU)-Math.PI, mix=T.MathUtils.lerp;
const move=(x,y,d)=>x<y?Math.min(x+d,y):Math.max(x-d,y);
let zip,prefix='',pts,tangents,scene,camera,renderer,player,ai=[],aiMesh,aiGeom,aiMat,env,weather,quality,scale=1,live=false,raf=0,camMode=0;
const loader=new GLTFLoader(), input={left:false,right:false,gas:false,brake:false,reverse:false,drs:false};
let drsRequest=false,drs=false,heading=0,steering=0,speed=0,health=100,tyres=100,elapsed=0,progress=0,lastS=0,lap=1,impact=0,service=0,serviced=false,lastStop=0,camYaw=0,camZoom=1,velocity=new T.Vector3(),wheels=[],drsRig=null,swaps=[],spark,worldCells=new Map(),bounds,opts;
let runToken=0;
const say=s=>$('status').textContent=s;
const db=()=>new Promise((ok,no)=>{let r=indexedDB.open('f1-v91-assets',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function cached(){let d=await db();return new Promise((ok,no)=>{let tx=d.transaction('files','readonly'),r=tx.objectStore('files').get('project');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);tx.oncomplete=()=>d.close()})}
async function cache(b){let d=await db();return new Promise((ok,no)=>{let tx=d.transaction('files','readwrite');tx.objectStore('files').put(b,'project');tx.oncomplete=()=>{d.close();ok()};tx.onerror=()=>no(tx.error)})}
function entry(p){let e=zip.file(prefix+p);if(!e)throw Error('Missing '+p);return e}
async function readPack(blob){$('start').disabled=true;say('Reading original Godot project…');let candidate=await JSZip.loadAsync(blob);let name=Object.keys(candidate.files).find(n=>n.endsWith('scripts/sepang_data.gd'));if(!name)throw Error('Select the Godot V9.1 Garage Edition ZIP');zip=candidate;prefix=name.slice(0,-'scripts/sepang_data.gd'.length);let raw=await entry('scripts/sepang_data.gd').async('string');let readArray=name=>{let re=new RegExp('const\\s+'+name+'\\s*=\\s*\\[([\\s\\S]*?)\\]');let a=raw.match(re);if(!a)throw Error('Missing track '+name);return Array.from(a[1].matchAll(/Vector2\(\s*([-\d.eE+]+)\s*,\s*([-\d.eE+]+)\s*\)/g),m=>new T.Vector3(+m[1],0,+m[2]))};pts=readArray('POINTS');tangents=readArray('TANGENTS');if(pts.length!==N||tangents.length!==N)throw Error('Unexpected track sample count');for(let p of ['assets/ferrari_44_red.glb','assets/ferrari_44_holo.glb','assets/car.glb','assets/car_player.glb','assets/track/asphalt_albedo.png','assets/track/grass_albedo.png','assets/track/concrete_albedo.png'])entry(p);worldCells.clear();bounds=new T.Box3().setFromPoints(pts);for(let i=0;i<N;i++){let a=pts[i],b=pts[(i+1)%N];for(let x=Math.floor((Math.min(a.x,b.x)-48)/48);x<=Math.floor((Math.max(a.x,b.x)+48)/48);x++)for(let z=Math.floor((Math.min(a.z,b.z)-48)/48);z<=Math.floor((Math.max(a.z,b.z)+48)/48);z++){let k=x+','+z;if(!worldCells.has(k))worldCells.set(k,[]);worldCells.get(k).push(i)}}$('start').disabled=false;say('Original V9.1 assets ready · 2,048 circuit samples')}
$('file').onchange=async e=>{try{let b=e.target.files[0];if(!b)return;await readPack(b);try{await cache(b)}catch{say('Assets ready. Browser storage unavailable; import again after reload.')}}catch(err){say(err.message);console.error(err)}};
const fileInput=$('file');fileInput.hidden=true;try{say('Loading original cars and Sepang circuit…');let response=await fetch('./assets.zip',{cache:'default'});if(!response.ok)throw Error('Asset pack unavailable');let blob=await response.blob();await readPack(blob);try{await cache(blob)}catch{}say('Original models ready. Select your car and start racing.')}catch(err){try{let b=await cached();if(!b)throw err;await readPack(b);say('Original models ready from device cache.')}catch{fileInput.hidden=false;say('Asset pack is not yet published. Upload the original ZIP here as a fallback.')}}

/* Pit crew: source GLB has six separately posed roles and matching props.
   Keep the asset separate from the race pack; animate merged role groups only. */
const CREW_PATH='./F1_Pit_Crew_PS2.glb';
const crewNames=['01_Wheel_Gun_Operator','02_Tyre_Carrier','03_Front_Jack_Operator','04_Release_Controller','05_Crew_Chief','06_Tyre_Removal_Assistant'];
const crewProps=['Wheel_Gun','Replacement_Tyre','Front_Jack','Release_Board',null,'Spare_Tyre'];
let pitCrew=null,crewBytes=null;
const crewField=document.createElement('label');
crewField.textContent='Pit crew model';
const crewInput=document.createElement('input');
crewInput.type='file';crewInput.accept='.glb,model/gltf-binary';crewInput.setAttribute('aria-label','Import pit crew GLB');
const crewStatus=document.createElement('small');crewStatus.textContent='Checking pit crew asset…';
crewField.append(crewInput,crewStatus);
document.querySelector('#menu .fields').append(crewField);
async function crewStorage(write){
  const d=await db();
  return new Promise((resolve,reject)=>{
    const tx=d.transaction('files',write?'readwrite':'readonly'),store=tx.objectStore('files');
    const req=write?store.put(write,'pit-crew-ps2'):store.get('pit-crew-ps2');
    let result;req.onsuccess=()=>{result=req.result};tx.oncomplete=()=>{d.close();resolve(result)};
    tx.onerror=()=>{d.close();reject(tx.error)};tx.onabort=()=>{d.close();reject(tx.error)};
  });
}
async function parseCrew(bytes){
  if(!(bytes instanceof ArrayBuffer)||bytes.byteLength<20||new DataView(bytes).getUint32(0,true)!==0x46546c67)throw Error('Select the original pit crew GLB');
  const gltf=await loader.parseAsync(bytes,'');
  if(!crewNames.every(n=>gltf.scene.getObjectByName(n)))throw Error('Pit crew GLB is missing the six required role groups');
  return gltf.scene;
}
function disposeCrewSource(source){
  const gs=new Set(),ms=new Set();
  source.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])ms.add(m)});
  gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());
}
crewInput.onchange=async()=>{
  const file=crewInput.files[0];if(!file)return;
  try{
    const bytes=await file.arrayBuffer(),source=await parseCrew(bytes);
    disposeCrewSource(source);crewBytes=bytes;
    crewStatus.textContent='Pit crew ready';
    try{await crewStorage(bytes);crewStatus.textContent='Pit crew ready · saved on this device'}catch{}
  }catch(e){crewStatus.textContent=e.message}
};
const crewReady=(async()=>{
  try{
    const response=await fetch(CREW_PATH,{cache:'default'});
    if(!response.ok)throw Error('No hosted crew');
    const bytes=await response.arrayBuffer(),source=await parseCrew(bytes);
    disposeCrewSource(source);if(!crewBytes){crewBytes=bytes;crewStatus.textContent='Pit crew ready · hosted';}
    return;
  }catch{}
  try{
    const bytes=await crewStorage();
    if(bytes&&!crewBytes){const source=await parseCrew(bytes);disposeCrewSource(source);if(!crewBytes){crewBytes=bytes;crewStatus.textContent='Pit crew ready · device cache';}}
  }catch{}
  if(!crewBytes)crewStatus.textContent='Optional: select F1_Pit_Crew_PS2.glb once';
})();
function bakeCrewRole(source,name,prop,material){
  const anchor=source.getObjectByName(name),inverse=anchor.matrixWorld.clone().invert(),pieces=[];
  for(const node of [anchor,prop&&source.getObjectByName(prop)].filter(Boolean)){
    node.traverse(o=>{
      if(!o.isMesh||Array.isArray(o.material))return;
      const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
      g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld));
      for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);
      if(!g.attributes.normal)g.computeVertexNormals();
      const color=o.material.color||new T.Color(0xffffff);
      const a=new Float32Array(g.attributes.position.count*3);
      for(let i=0;i<a.length;i+=3){a[i]=color.r;a[i+1]=color.g;a[i+2]=color.b}
      g.setAttribute('color',new T.BufferAttribute(a,3));pieces.push(g);
    });
  }
  const geometry=mergeGeometries(pieces,false);pieces.forEach(g=>g.dispose());
  if(!geometry)throw Error('Could not merge pit crew role '+name);
  return new T.Mesh(geometry,material);
}
async function buildPitCrew(){
  await crewReady;if(!crewBytes)return null;
  const source=await parseCrew(crewBytes);source.updateMatrixWorld(true);
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.88});
  const templates=[];
  try{for(let i=0;i<crewNames.length;i++)templates.push(bakeCrewRole(source,crewNames[i],crewProps[i],material));}
  catch(e){templates.forEach(m=>m.geometry.dispose());material.dispose();throw e;}
  finally{disposeCrewSource(source)}
  const root=new T.Group(),roles=[],v=tangent(0);
  root.name='PitCrew';root.position.copy(pitPoint(0,0,.07));root.rotation.y=Math.atan2(-v.x,-v.z);
  player.updateMatrixWorld(true);
  const wheelCenters=wheels.map(w=>player.worldToLocal(new T.Box3().setFromObject(w).getCenter(new T.Vector3())));
  const hx=playerShape.hx,hz=playerShape.hz;
  function add(role,x,z,yaw,side){
    const g=new T.Group();g.name=crewNames[role];g.add(templates[role].clone());root.add(g);
    const target=new T.Vector3(x,0,z);
    const wait=new T.Vector3(side*(6.4+Math.floor(roles.filter(r=>r.side===side).length/4)*.8),0,z);
    roles.push({g,target,wait,yaw,side,role});
  }
  // Reuse the same gun-operator mesh at all four corners.
  for(let i=0;i<4;i++){
    const w=wheelCenters[i],side=i%2===0?-1:1;
    const sx=w&&Math.abs(w.x)>.25?Math.sign(w.x):side;
    const x=w&&Math.abs(w.x)>.25?Math.abs(w.x):hx-.24;
    const z=w&&Math.abs(w.z)>.25?w.z:(i<2?-hz*.62:hz*.62);
    add(0,sx*(x+.82),z,-sx*Math.PI/2,sx);
  }
  for(const side of [-1,1]){
    add(1,side*(hx+1.85),-hz*.55,-side*Math.PI/2,side);
    add(5,side*(hx+1.85),hz*.55,-side*Math.PI/2,side);
  }
  add(2,0,-hz-1.1,0,1);
  add(3,-hx-1.3,-hz-1.3,Math.PI/4,-1);
  add(4,hx+2.6,-hz-1.4,-Math.PI/4,1);
  scene.add(root);
  function pose(u){
    const a=T.MathUtils.smoothstep(u,0,.20)*(1-T.MathUtils.smoothstep(u,.82,1));
    const working=T.MathUtils.smoothstep(u,.20,.30)*(1-T.MathUtils.smoothstep(u,.76,.86));
    for(const r of roles){
      r.g.position.copy(r.wait).lerp(r.target,a);
      r.g.rotation.y=r.yaw;
      r.g.rotation.x=r.role===0?Math.sin(u*TAU*8)*.055*working:r.role===2?-.12*working:Math.sin(u*TAU*2)*.025*working;
      r.g.position.y=r.role===0?Math.abs(Math.sin(u*TAU*6))*.018*working:0;
    }
  }
  pose(0);return {root,pose};
}

function center(t){let q=mod(t,TAU)*N/TAU,i=Math.floor(q),j=(i+1)%N,u=q-i,u2=u*u,u3=u2*u;return pts[i].clone().multiplyScalar(2*u3-3*u2+1).addScaledVector(tangents[i],(u3-2*u2+u)*step).addScaledVector(pts[j],-2*u3+3*u2).addScaledVector(tangents[j],(u3-u2)*step)}
function tangent(t){let q=mod(t,TAU)*N/TAU,i=Math.floor(q);return tangents[i].clone().lerp(tangents[(i+1)%N],q-i).normalize()}
function point(t,offset=0,y=0){let p=center(t),v=tangent(t);p.x-=v.z*offset;p.z+=v.x*offset;p.y=y;return p}
const pitOffset=t=>mix(13.6,29.6,1-T.MathUtils.smoothstep(Math.abs(t),.20,.33));
const pitPoint=(t,o=0,y=0)=>point(t,pitOffset(t)+o,y);
function nearest(p){let list=worldCells.get(Math.floor(p.x/48)+','+Math.floor(p.z/48));if(!list)list=pts.map((_,i)=>i);let best=Infinity,s=0,offset=0;for(let i of list){let a=pts[i],b=pts[(i+1)%N],dx=b.x-a.x,dz=b.z-a.z,u=clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1),rx=p.x-a.x-u*dx,rz=p.z-a.z-u*dz,d=rx*rx+rz*rz;if(d<best){best=d;s=(i+u)*step;offset=(-dz*rx+dx*rz)/(Math.hypot(dx,dz)||1)}}return {s:mod(s,L),t:signed(s/L*TAU),dist:Math.sqrt(best),offset}}
async function texture(path,normal=false){let b=await entry(path).async('blob');let url=URL.createObjectURL(b);try{let tex=await new T.TextureLoader().loadAsync(url);tex.colorSpace=normal?T.NoColorSpace:T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return tex}finally{URL.revokeObjectURL(url)}}
async function model(path,withAnimations=false){let b=await entry(path).async('arraybuffer');let gltf=await loader.parseAsync(b,'');return withAnimations?gltf:gltf.scene}
const DRS_DURATION=.22;
function setupDRSRig(gltf,car){
  const wing=gltf.scene.getObjectByName('Rear_Wing_Flap');
  if(!wing)return null;
  const clip=gltf.animations.find(c=>c.name==='DRS_Open');
  // The Holo GLB already contains a hinge, flap rotation and actuator
  // rod rotation/extension. Sample the authored clip in either direction.
  if(clip){
    const mixer=new T.AnimationMixer(gltf.scene),action=mixer.clipAction(clip);
    action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;action.play();action.paused=true;
    return {progress:0,apply(t){action.time=t*clip.duration;mixer.update(0)},dispose(){mixer.stopAllAction();mixer.uncacheRoot(gltf.scene)}};
  }
  // The Rosso and Oracle meshes have car-origin vertices, not a hinge.
  // Put a pivot at the measured rear edge of each flap, preserving its
  // original closed world transform, including any multi-material children.
  const parent=wing.parent,hinge=new T.Group();
  const p=car==='oracle'?[0,1.275,2.376]:[0,1.017,2.508];
  hinge.name='DRS_Hinge_Runtime';hinge.position.set(...p);parent.add(hinge);
  parent.updateWorldMatrix(true,true);hinge.attach(wing);
  return {progress:0,apply(t){hinge.rotation.x=T.MathUtils.degToRad(24)*t},dispose(){}};
}
function updateDRSAnimation(dt,reset=false){
  if(!drsRig)return;
  drsRig.progress=reset?0:move(drsRig.progress,drs?1:0,dt/DRS_DURATION);
  const p=drsRig.progress;
  drsRig.apply(p*p*(3-2*p));
}
const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.88,...extra});
function band(a,b,y,material,from=0,to=TAU,n=768,fn=point,filter=null){let pos=[],uv=[];function push(p){pos.push(p.x,p.y,p.z);uv.push(p.x/5,p.z/5)}for(let i=0;i<n;i++){let t=mix(from,to,i/n),u=mix(from,to,(i+1)/n);if(filter&&!filter(i,signed((t+u)/2)))continue;let p=fn(t,a,y),q=fn(t,b,y),r=fn(u,b,y),s=fn(u,a,y);[p,q,r,p,r,s].forEach(push)}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();material.side=T.DoubleSide;let mesh=new T.Mesh(g,material);scene.add(mesh);return mesh}
function box(pos,size,m,yaw=0){let mesh=new T.Mesh(new T.BoxGeometry(...size),m);mesh.position.copy(pos);mesh.rotation.y=yaw;scene.add(mesh);return mesh}
function segments(offset,y,width,height,material,skip){const n=768,inst=new T.InstancedMesh(new T.BoxGeometry(1,1,1),material,n),o=new T.Object3D();let j=0;for(let i=0;i<n;i++){let t=i/n*TAU,u=(i+1)/n*TAU;if(skip&&skip(signed((t+u)/2)))continue;let p=point(t,offset,y),q=point(u,offset,y);o.position.copy(p).lerp(q,.5);o.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);o.scale.set(width,height,p.distanceTo(q)+.25);o.updateMatrix();inst.setMatrixAt(j++,o.matrix)}inst.count=j;scene.add(inst)}
async function world(){const sky=weather==='night'?0x131d35:weather==='rain'?0x929da5:0xaecce0;scene.background=new T.Color(sky);scene.fog=new T.Fog(sky,weather==='rain'?80:220,weather==='rain'?490:850);let hemi=new T.HemisphereLight(0xe2efff,0x4e6050,weather==='night'?1.3:2.1);scene.add(hemi);let sun=new T.DirectionalLight(weather==='night'?0xa0b7ea:0xfff4e4,weather==='night'?.7:2.2);sun.position.set(90,150,80);scene.add(sun);let room=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer);env=pm.fromScene(room,.04);scene.environment=env.texture;scene.environmentIntensity=weather==='night'?.5:.8;room.dispose();pm.dispose();let [road,grass,concrete]=await Promise.all([texture('assets/track/asphalt_albedo.png'),texture('assets/track/grass_albedo.png'),texture('assets/track/concrete_albedo.png')]);let asphalt=mat(weather==='rain'?0xa5adb5:0xffffff,{map:road,roughness:weather==='rain'?.3:.94,metalness:weather==='rain'?.17:0});if(quality!=='low'){asphalt.normalMap=await texture('assets/track/asphalt_normal.png',true);asphalt.normalScale.set(.48,.48)}let gmat=mat(0xffffff,{map:grass}),runoff=mat(0xb9b9b5,{map:concrete}),white=mat(0xf4f5ed),red=mat(0xd82f3d),wall=mat(0x85909b),blue=mat(0x253e65),yellow=mat(0xf5c84b);let g=new T.PlaneGeometry(2880,2880);let uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*460,uv.getY(i)*460);let ground=new T.Mesh(g,gmat);ground.rotation.x=-Math.PI/2;ground.position.y=-.02;scene.add(ground);band(-20,20,.015,runoff);band(-16,16,.025,asphalt);band(-15.95,-15.76,.04,white);band(15.76,15.95,.04,white);for(let side of [-1,1]){for(let k=0;k<2;k++)band(side*16.05,side*16.95,.065,k?white:red,0,TAU,2304,point,(i,t)=>i%2===k&&!(side>0&&Math.abs(t)<.33&&Math.abs(t)>=.20));segments(side*20,.55,.42,1.1,wall,t=>side>0&&Math.abs(t)<.33)}
band(-5.28,5.28,.045,asphalt,-.33,.33,80,pitPoint);band(5.1,5.28,.057,white,-.33,.33,80,pitPoint);band(-5.28,-5.1,.058,white,-.20,.20,50,pitPoint);let t=tangent(0),yaw=Math.atan2(t.x,t.z);box(point(0,0,.06),[32,.025,.8],white,yaw);for(let i=0;i<20;i++){let a=-.012-Math.floor(i/4)*.013,o=[-9.6,-3.2,3.2,9.6][i%4];let v=tangent(a);box(point(a,o,.06),[2.7,.02,.25],white,Math.atan2(v.x,v.z))}box(pitPoint(0,0,.07),[6,.02,5],yellow,yaw);box(pitPoint(0,0,.085),[5.6,.025,4.6],asphalt,yaw);for(let i=-2;i<=2;i++)box(pitPoint(i*.006,14,1.5),[6,3,8],blue,yaw);let stands=mat(0x78818c),roof=mat(0xe1e5eb);for(let i=0;i<12;i++){let a=-.13+i*.022,v=tangent(a),r=Math.atan2(v.x,v.z);box(point(a,-34,3),[15,6,25],stands,r);box(point(a,-34,7),[19,.5,26],roof,r)}if(weather==='night'){let light=new T.PointLight(0xdce8ff,1500,105);light.name='localFlood';scene.add(light)}}
function bakeAI(source){source.updateMatrixWorld(true);let geos=[];source.traverse(o=>{if(!o.isMesh)return;let old=o.geometry,materials=Array.isArray(o.material)?o.material:[o.material];if(materials.length!==1)return;let g=old.index?old.toNonIndexed():old.clone();g.applyMatrix4(o.matrixWorld);for(let k of Object.keys(g.attributes))if(!['position','normal'].includes(k))g.deleteAttribute(k);if(!g.attributes.normal)g.computeVertexNormals();let c=materials[0].color||new T.Color(1,1,1),arr=new Float32Array(g.attributes.position.count*3);for(let i=0;i<arr.length;i+=3){arr[i]=c.r;arr[i+1]=c.g;arr[i+2]=c.b}g.setAttribute('color',new T.BufferAttribute(arr,3));geos.push(g)});let merged=mergeGeometries(geos,false);geos.forEach(g=>g.dispose());if(!merged)throw Error('AI mesh merge failed');return merged}
function release(){for(let k in input)set(k,false);drsRequest=false}
function set(k,v){if(k==='drs'&&v&&!input[k])drsRequest=true;input[k]=v;document.querySelector('[data-key="'+k+'"]')?.classList.toggle('on',v)}
let keys={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake',' ':'brake',x:'reverse',f:'drs',Enter:'drs'};
for(let b of document.querySelectorAll('[data-key]')){let k=b.dataset.key;b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);set(k,true)};for(let ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>set(k,false))}
for(let [ev,v] of [['keydown',true],['keyup',false]])addEventListener(ev,e=>{if(!live)return;let k=keys[e.key]||keys[e.key.toLowerCase()];if(k){e.preventDefault();set(k,v)}});addEventListener('blur',release);document.addEventListener('visibilitychange',release);
function dispose(){pitCrew=null;drsRig?.dispose();drsRig=null;live=false;cancelAnimationFrame(raf);release();if(scene){let gs=new Set(),ms=new Set(),ts=new Set();scene.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)for(let m of Array.isArray(o.material)?o.material:[o.material]){ms.add(m);for(let v of Object.values(m))if(v?.isTexture)ts.add(v)}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>t.dispose());env?.dispose()}if(renderer){renderer.dispose();renderer.domElement.remove()}scene=null;renderer=null}
function wheelList(){return ['Front_Left_Wheel','Front_Right_Wheel','Rear_Left_Wheel','Rear_Right_Wheel'].map(n=>player.getObjectByName(n)).filter(Boolean)}
function startSwap(){pitCrew?.pose(0);service=2.2+(Math.random()<.3?Math.random()*1.4:0);lastStop=service;swaps=wheels.map(w=>({old:w,parent:w.parent,base:w.position.clone(),fresh:w.clone(true),done:false}));for(let sw of swaps){sw.fresh.visible=false;sw.parent.add(sw.fresh)}}
function updateSwap(dt){service=Math.max(0,service-dt);let u=1-service/lastStop;pitCrew?.pose(u);for(let sw of swaps){let sign=sw.base.x<0?-1:1;if(u>.23&&u<.55){sw.old.position.x=sw.base.x+sign*clamp((u-.23)/.32,0,1)*1.05}if(u>=.55&&!sw.done){sw.old.removeFromParent();sw.fresh.visible=true;sw.done=true;wheels[wheels.indexOf(sw.old)]=sw.fresh}if(sw.done){sw.fresh.position.copy(sw.base);sw.fresh.position.x+=sign*(1-clamp((u-.55)/.30,0,1))*1.05}}if(service===0){swaps=[];tyres=100;health=100;serviced=true}}
function reset(){pitCrew?.pose(0);for(let sw of swaps){if(!sw.done){sw.old.position.copy(sw.base);sw.fresh.removeFromParent()}else sw.fresh.position.copy(sw.base)}swaps=[];wheels=wheelList();let slot=opts.grid===1?0:Math.min(9,Math.floor((opts.grid-1)/2)),t=opts.grid===1?0:-.012-Math.floor(slot/4)*.013,lane=opts.grid===1?0:[-9.6,-3.2,3.2,9.6][slot%4];player.position.copy(point(t,lane,.05));let v=tangent(t);heading=Math.atan2(-v.x,-v.z);camYaw=heading;camZoom=1;player.rotation.y=heading;speed=0;steering=0;health=100;tyres=100;elapsed=0;progress=0;lastS=mod(t/TAU*L,L);lap=1;impact=0;service=0;lastStop=0;serviced=false;drs=false;updateDRSAnimation(0,true);velocity.set(0,0,0);ai.forEach((r,i)=>{let j=i<slot?i:i+1;r.s=mod((-.012-Math.floor(j/4)*.013)/TAU*L,L);r.progress=0;r.lane=[-9.6,-3.2,3.2,9.6][j%4];r.homeLane=r.lane;r.contact=0;r.speed=0});release();cameraUpdate(1)}
function cameraUpdate(dt){let diff=signed(heading-camYaw);camYaw=heading-clamp(diff*Math.exp(-12*dt),-.12,.12);camZoom=mix(camZoom,1+.1*clamp(speed/(100/3.6),0,1),1-Math.exp(-3.5*dt));let offset=service>0?new T.Vector3(6.4,4.6,4.8):camMode?new T.Vector3(0,13,11):new T.Vector3(0,2.4,5.4).multiplyScalar(camZoom);offset.applyAxisAngle(T.Object3D.DEFAULT_UP,camYaw);camera.position.copy(player.position).add(offset);let anchor=player.position.clone().add(new T.Vector3(0,.55,0));if(!camMode&&service===0){let aim=anchor.sub(camera.position).normalize(),axis=new T.Vector3(1,0,0).applyAxisAngle(T.Object3D.DEFAULT_UP,camYaw);aim.applyAxisAngle(axis,Math.atan(.2*Math.tan(T.MathUtils.degToRad(camera.fov)/2)));camera.lookAt(camera.position.clone().add(aim))}else camera.lookAt(anchor)}
function mapDraw(){let c=$('map'),ctx=c.getContext('2d'),w=c.width,h=c.height,sc=Math.min((w-16)/(bounds.max.x-bounds.min.x),(h-16)/(bounds.max.z-bounds.min.z)),x=p=>8+(p.x-bounds.min.x)*sc,y=p=>8+(p.z-bounds.min.z)*sc;ctx.clearRect(0,0,w,h);ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(x(p),y(p)):ctx.moveTo(x(p),y(p)));ctx.closePath();ctx.strokeStyle='#9ca7b6';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ff414e';ctx.beginPath();ctx.arc(x(player.position),y(player.position),3,0,TAU);ctx.fill()}
// Oriented, model-sized collision boxes on the XZ plane.
const dummy=new T.Object3D();
let playerShape,aiShape;
function shapeFromBox(b){return {hx:Math.max(.45,(b.max.x-b.min.x)*.5),hz:Math.max(1,(b.max.z-b.min.z)*.5),ox:(b.max.x+b.min.x)*.5,oz:(b.max.z+b.min.z)*.5}}
function bodyAt(p,yaw,shape){let c=Math.cos(yaw),sn=Math.sin(yaw);return {x:p.x+c*shape.ox+sn*shape.oz,z:p.z-sn*shape.ox+c*shape.oz,ux:c,uz:-sn,vx:sn,vz:c,hx:shape.hx,hz:shape.hz}}
function overlap(a,b){let dx=b.x-a.x,dz=b.z-a.z;if(dx*dx+dz*dz>(Math.hypot(a.hx,a.hz)+Math.hypot(b.hx,b.hz))**2)return null;let depth=Infinity,nx=0,nz=0;for(let [x,z] of [[a.ux,a.uz],[a.vx,a.vz],[b.ux,b.uz],[b.vx,b.vz]]){let ra=a.hx*Math.abs(x*a.ux+z*a.uz)+a.hz*Math.abs(x*a.vx+z*a.vz),rb=b.hx*Math.abs(x*b.ux+z*b.uz)+b.hz*Math.abs(x*b.vx+z*b.vz),d=dx*x+dz*z,p=ra+rb-Math.abs(d);if(p<=0)return null;if(p<depth){depth=p;nx=d<0?-x:x;nz=d<0?-z:z}}return {nx,nz,depth}}
function poseAI(r){const t=r.s/L*TAU;r.pos=point(t,r.lane,.05);r.dir=tangent(t);r.yaw=Math.atan2(-r.dir.x,-r.dir.z);r.body=bodyAt(r.pos,r.yaw,aiShape)}
function pushAI(r,x,z){let ds=x*r.dir.x+z*r.dir.z;r.s=mod(r.s+ds,L);r.progress+=ds;r.lane=clamp(r.lane-r.dir.z*x+r.dir.x*z,-16+aiShape.hx,16-aiShape.hx);poseAI(r)}
function collideCars(dt){for(let r of ai)poseAI(r);for(let pass=0;pass<3;pass++){
let pb=bodyAt(player.position,heading,playerShape);
for(let r of ai){let hit=overlap(pb,r.body);if(!hit)continue;let {nx,nz,depth}=hit,d=(depth+.035)*.5,px=-Math.sin(heading),pz=-Math.cos(heading),closing=(velocity.x-r.dir.x*r.speed)*nx+(velocity.z-r.dir.z*r.speed)*nz;
// Resolve penetration every step, independently of damage cooldown.
if(service>0){pushAI(r,nx*d*2,nz*d*2)}else{player.position.x-=nx*d;player.position.z-=nz*d;pushAI(r,nx*d,nz*d)}
if(closing>0){let impulse=closing*.60;let nv=velocity.clone();nv.x-=nx*impulse;nv.z-=nz*impulse;if(service===0){speed=clamp(nv.x*px+nv.z*pz,-9,350/3.6);velocity.copy(nv)}r.speed=clamp(r.speed+impulse*(nx*r.dir.x+nz*r.dir.z),0,r.pace);r.contact=.3;if(impact===0&&closing>1.5){health=Math.max(0,health-2-closing*.27);impact=.6;drs=false;if(service===0&&Math.abs(px*nx+pz*nz)<.6)heading+=clamp((px*nz-pz*nx)*closing*.008,-.16,.16)}}
pb=bodyAt(player.position,heading,playerShape)}
// Rivals also block one another instead of overlapping in their assigned lanes.
for(let i=0;i<ai.length;i++)for(let j=i+1;j<ai.length;j++){let a=ai[i],b=ai[j],h=overlap(a.body,b.body);if(!h)continue;let {nx,nz,depth}=h,d=(depth+.035)*.5,closing=(a.dir.x*a.speed-b.dir.x*b.speed)*nx+(a.dir.z*a.speed-b.dir.z*b.speed)*nz;pushAI(a,-nx*d,-nz*d);pushAI(b,nx*d,nz*d);if(closing>0){let impulse=closing*.6;a.speed=clamp(a.speed-impulse*(nx*a.dir.x+nz*a.dir.z),0,a.pace);b.speed=clamp(b.speed+impulse*(nx*b.dir.x+nz*b.dir.z),0,b.pace);a.contact=b.contact=.3}}
}for(let i=0;i<ai.length;i++){let r=ai[i];dummy.position.copy(r.pos);dummy.rotation.y=r.yaw;dummy.updateMatrix();aiMesh.setMatrixAt(i,dummy.matrix)}if(aiMesh)aiMesh.instanceMatrix.needsUpdate=true}

// Speed-sensitive steering: quick initial response, fast return to neutral,
// and a lateral acceleration cap to prevent twitchy high-speed turns.
function steeringStep(current,target,metresPerSecond,tyrePct,grip,dt){
  const reversing=current*target<0;
  const tau=target===0?.045:reversing?.055:.085;
  let value=mix(current,target,1-Math.exp(-dt/tau));
  if(Math.abs(value)<.002&&target===0)value=0;
  const v=Math.abs(metresPerSecond);
  const lowSpeedRate=1.65;
  const lateralCap=42*mix(.76,1,tyrePct/100)*grip;
  const maxYaw=Math.min(lowSpeedRate*grip,lateralCap/Math.max(v,8));
  const yaw=value*maxYaw*clamp(metresPerSecond/6,-1,1);
  return {value,yaw};
}
function tick(dt){elapsed+=dt;impact=Math.max(0,impact-dt);let n=nearest(player.position),on=n.dist<=16,pit=Math.abs(n.t)<.33&&Math.abs(n.offset-pitOffset(n.t))<5.28;let rain=weather==='rain',grip=rain?.62:1,brakeGrip=rain?.60:1,available=!rain&&!pit&&on&&!input.brake&&!input.reverse&&health>60&&speed>=60/3.6&&((n.t>=-1.52&&n.t<=-.68)||(n.t>=-.42&&n.t<=.40));if(!available)drs=false;if(drsRequest&&available)drs=!drs;drsRequest=false;if(!pit)serviced=false;
if(service>0){speed=0;updateSwap(dt)}else{let limit=(320/3.6)*mix(.30,1,health/100)+(drs?30/3.6:0);if(pit)limit=Math.min(limit,80/3.6);if(health<=0)limit=Math.min(limit,30/3.6);if(input.brake)speed=move(speed,0,36*brakeGrip*dt);else if(input.reverse)speed=move(speed,speed>0?0:-9,(speed>0?36*brakeGrip:6*grip)*dt);else if(input.gas)speed=move(speed,limit,(drs?14:13)*mix(.35,1,health/100)*grip*dt);else speed=move(speed,0,3.5*dt);if(speed>limit)speed=pit?limit:move(speed,limit,4*dt);if(!pit&&!on)speed=move(speed,clamp(speed,-7,18),18*dt);let steer=steeringStep(steering,Number(input.left)-Number(input.right),speed,tyres,grip,dt);steering=steer.value;heading+=steer.yaw*dt;let desired=new T.Vector3(-Math.sin(heading)*speed,0,-Math.cos(heading)*speed);if(rain&&!pit&&Math.abs(speed)>2&&velocity.dot(desired)>0){velocity.lerp(desired,1-Math.exp(-2.3*dt));if(velocity.lengthSq()>0)velocity.setLength(Math.abs(speed))}else velocity.copy(desired);let old=player.position.clone();player.position.addScaledVector(velocity,dt);let nn=nearest(player.position);if(nn.dist>20&&Math.abs(nn.t)>.33&&n.dist<=20){player.position.copy(old);if(impact===0){health=Math.max(0,health-Math.abs(speed)*.25);impact=.5}speed*=.5}if(!pit)tyres=Math.max(0,tyres-Math.abs(speed)*dt*(.0025+Math.abs(steering)*.001));if(pit&&Math.abs(n.t)<.006&&Math.abs(n.offset-pitOffset(n.t))<2.9&&Math.abs(speed)<1.2&&!serviced){player.position.copy(pitPoint(0,0,.05));let v=tangent(0);heading=Math.atan2(-v.x,-v.z);startSwap()}}
player.rotation.y=heading;for(let w of wheels)if(service===0)w.rotation.x-=speed*dt/.38;
for(let r of ai){let t=r.s/L*TAU,turn=tangent(t).angleTo(tangent(t+.01)),target=Math.min(r.pace,Math.sqrt(8*Math.max(16,(L/TAU*.01)/Math.max(.0001,turn))))*(rain?.82:1);r.contact=Math.max(0,r.contact-dt);if(!r.contact){r.lane=move(r.lane,r.homeLane,dt*.8)}r.speed=move(r.speed,target,dt*(r.contact?2:8));r.s=mod(r.s+r.speed*dt,L);r.progress+=r.speed*dt}
collideCars(dt);player.rotation.y=heading;updateDRSAnimation(dt);
let nn=nearest(player.position),delta=nn.s-lastS;if(delta>L/2)delta-=L;if(delta< -L/2)delta+=L;if(Math.abs(delta)<20)progress+=delta;lastS=nn.s;lap=Math.max(1,1+Math.floor(Math.max(0,progress)/L));let rank=1;for(let r of ai)if(r.progress>progress+3)rank++;
if(spark){spark.visible=impact>.38||(speed>250/3.6&&Math.abs(steering)>.18);let attr=spark.geometry.attributes.position;for(let i=0;i<attr.count;i++)attr.setXYZ(i,(Math.random()-.5)*1.8,.08+Math.random()*.2,1+Math.random()*3);attr.needsUpdate=true}
let light=scene.getObjectByName('localFlood');if(light)light.position.copy(player.position).add(new T.Vector3(15,12,-12));cameraUpdate(dt);$('speed').textContent=Math.round(Math.abs(speed)*3.6);$('detail').textContent='TYRE '+Math.round(tyres)+'% · CAR '+Math.round(health)+'%';$('drsState').textContent=drs?'DRS ACTIVE':available?'DRS AVAILABLE':pit?'PIT · 80 KM/H':!on?'OFF TRACK':'DRS OFF';$('drsState').className=available?'green':'muted';const drsButton=document.querySelector('[data-key="drs"]');drsButton.classList.toggle('ready',available&&!drs);drsButton.classList.toggle('active-drs',drs);drsButton.setAttribute('aria-pressed',String(drs));$('service').textContent=service>0?'TYRE SERVICE '+service.toFixed(1)+' s':lastStop?'LAST STOP '+lastStop.toFixed(2)+' s':pit?'STOP IN YELLOW SERVICE BOX':'';$('lap').textContent='LAP '+lap;$('rank').textContent='P '+rank+' / '+opts.grid;$('timer').textContent=Math.floor(elapsed/60)+':'+(elapsed%60).toFixed(1).padStart(4,'0')}
async function start(){if(!zip)return;const token=++runToken;$('start').disabled=true;$('file').disabled=true;crewInput.disabled=true;say('Building original circuit and GLB models…');dispose();try{opts={car:$('car').value,grid:+$('grid').value,difficulty:+$('difficulty').value};weather=$('weather').value;quality=$('quality').value;scene=new T.Scene();camera=new T.PerspectiveCamera(65,innerWidth/innerHeight,.08,1100);renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'});scale=Math.min(devicePixelRatio,quality==='low'?.75:quality==='high'?1.6:1.1);renderer.setPixelRatio(scale);renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;document.body.prepend(renderer.domElement);await world();let path={red:'ferrari_44_red.glb',holo:'ferrari_44_holo.glb',oracle:'car_player.glb'}[opts.car];const playerGLTF=await model('assets/'+path,true);player=playerGLTF.scene;scene.add(player);playerShape=shapeFromBox(new T.Box3().setFromObject(player));wheels=wheelList();drsRig=setupDRSRig(playerGLTF,opts.car);updateDRSAnimation(0,true);try{pitCrew=await buildPitCrew()}catch(e){console.warn('Pit crew unavailable:',e);crewStatus.textContent='Pit crew unavailable: '+e.message}ai=[];aiMesh=null;if(opts.grid>1){let src=await model('assets/car.glb');aiGeom=bakeAI(src);aiGeom.computeBoundingBox();aiShape=shapeFromBox(aiGeom.boundingBox);aiMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.65,metalness:.12});aiMesh=new T.InstancedMesh(aiGeom,aiMat,opts.grid-1);aiMesh.instanceMatrix.setUsage(T.DynamicDrawUsage);aiMesh.frustumCulled=false;scene.add(aiMesh);for(let i=0;i<opts.grid-1;i++){ai.push({s:0,progress:0,lane:0,speed:0,pace:(350-i*3.5)/3.6*opts.difficulty});aiMesh.setColorAt(i,new T.Color([0xffffff,0xe9ad9f,0xaabce8,0xf5dc91,0xafd8c8][i%5]))}}
let sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(45),3));spark=new T.Points(sg,new T.PointsMaterial({color:0xffb331,size:.085,transparent:true,opacity:.85}));spark.frustumCulled=false;player.add(spark);reset();$('menu').hidden=true;$('hud').hidden=false;$('controls').hidden=false;$('rain').style.display=weather==='rain'?'block':'none';live=true;let last=performance.now(),frames=0,period=0,slow=0,mapTime=0,acc=0;function animate(now){if(!live||token!==runToken)return;raf=requestAnimationFrame(animate);let raw=(now-last)/1000;last=now;frames++;period+=raw;acc=Math.min(acc+raw,.10);while(acc>=1/60){tick(1/60);acc-=1/60}mapTime+=raw;if(mapTime>.15){mapDraw();mapTime=0}if(period>=1){let fps=frames/period;$('fps').textContent=Math.round(fps)+' FPS · '+Math.round(scale*100)+'%';slow=fps<48?slow+1:0;if(quality==='auto'&&slow>=2&&scale>.60){scale=Math.max(.60,scale-.12);renderer.setPixelRatio(scale);renderer.setSize(innerWidth,innerHeight);slow=0}frames=0;period=0}renderer.render(scene,camera)}raf=requestAnimationFrame(animate)}catch(e){dispose();say('Could not start: '+e.message);console.error(e)}finally{$('start').disabled=false;$('file').disabled=false;crewInput.disabled=false}}
$('start').onclick=start;$('reset').onclick=()=>{if(live)reset()};$('camera').onclick=()=>camMode=1-camMode;$('back').onclick=()=>{++runToken;dispose();$('menu').hidden=false;$('hud').hidden=true;$('controls').hidden=true;$('rain').style.display='none';say('Original assets ready')};addEventListener('resize',()=>{if(renderer){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)}});
