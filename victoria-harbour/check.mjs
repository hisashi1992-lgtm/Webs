// Headless regression checks for the route, shared meshes and sound scheduling.
import assert from 'node:assert/strict';
// Exercise the actual packing and every draw callback without a browser canvas.
const ctx=new Proxy({canvas:{width:4096,height:2048},getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get:(t,k)=>t[k]||(()=>{})});
global.document={createElement:()=>({getContext:()=>ctx})};
const {K,TERMINUS,ROAD,ground,blocked,rise,steps,tread,destinations}=await import('./src/places.js');
const {bounds,move,greenAt,districts,signals,boats,traffic,piers}=await import('./src/world.js');
const {crowd,audio}=await import('./src/life.js');
const {stands,house,corner,busView,bayX,parked}=await import('./src/forecourt.js');
const {Batch,makeCamera}=await import('./src/engine.js');
const {tiles,textures,ATLAS_H}=await import('./src/art.js');
textures();
const packed=[];
for(const [name,{x,y,w,h}] of Object.entries(tiles)){
 assert(x>=0&&y>=0&&x+w<=4096&&y+h<=ATLAS_H,name+' overflow');
 for(const t of packed)assert(x>=t.x+t.w||x+w<=t.x||y>=t.y+t.h||y+h<=t.y,name+' overlaps '+t.name);
 packed.push({name,x,y,w,h})
}
let p={x:2.84,z:bounds[1],yaw:0},dt=1/60,time=0;
const groups=districts(),persons=crowd(),cars=traffic(),actors=new Batch(),seen=new Set();
let maxFaces=0,maxRegions=0,lines=0;
function verify(b){
 if(seen.has(b))return;
 if(b!==actors)seen.add(b);
 for(let i=0;i<b.len;i++){
  const p=b.faces[i];
  if(!p[9]||!p.slice(0,9).every(Number.isFinite))throw Error('Invalid face '+i)
 }
}
for(let i=0;i<5350;i++){
 time+=dt;
 let d=move(p,0,-40/3.6*dt);
 assert(d<=40/3.6*dt+1e-8);
 if(i%12)continue;
 let set=groups(p.x,p.z,0);
 maxRegions=Math.max(maxRegions,set.length);
 for(let b of set)verify(b);
 actors.clear();persons(actors,p,time,dt*12,true,line=>{if(line)lines++});cars(actors,p.z,time,dt*12);boats(actors,p.z,time);signals(actors,p.z,time,0);
 verify(actors);maxFaces=Math.max(maxFaces,actors.len+set.reduce((a,b)=>a+b.len,0));
}
assert.equal(p.z,bounds[0]);assert(lines>0);assert(maxRegions<=11);
assert.equal(K-TERMINUS,640);
for(const [name,,x,z,yaw,,roof] of destinations){
 assert(!blocked(x,z,roof),name+' is inaccessible');
 let test={x,z,roof}; assert(move(test,.04*Math.sin(yaw),-.04*Math.cos(yaw))>.039,name+' is stuck');
 for(const b of groups(x,z,yaw))verify(b)
}
for(const dir of [-1,1]){
 const test={x:dir>0?3:70,z:K};
 let y=ground(test.x,test.z),peak=0;
 for(let j=0;j<670;j++){
  assert(move(test,dir*.1,0)>.099,'entrance blocked at '+test.x);
  const next=ground(test.x,test.z);
  assert(Math.abs(next-y)<.11,'height jump at '+test.x);
  if(test.x>=17.21&&test.x<=61.79)assert.equal(next,rise);
  peak=Math.max(peak,next);y=next
 }
 assert.equal(peak,rise);assert.equal(y,0)
}
for(let j=1;j<=steps;j++){
 for(let x of [13+tread*j,66-tread*j])assert(Math.abs(ground(x,K)-rise*j/steps)<1e-6)
}
for(let dz=-10.5;dz<=10.5;dz+=.25)assert.equal(ground(40,K+dz),rise);
assert(blocked(25,K+16));assert(blocked(22,K+4.6));
let [,,x,z,yaw]=destinations[0],entrance={x,z};
for(let j=0;j<300;j++)assert(move(entrance,.1*Math.sin(yaw),-.1*Math.cos(yaw))>.099,'default walk blocked');
assert(entrance.x>25&&ground(entrance.x,entrance.z)===rise);
// The crossing, bays, benches and posts share their rotated station frame.
function trace(start,end){
 const n=Math.ceil(Math.hypot(end[0]-start[0],end[1]-start[1])*10);
 const p={x:start[0],z:start[1]},dx=(end[0]-p.x)/n,dz=(end[1]-p.z)/n;
 for(let i=0;i<n;i++)move(p,dx,dz);
 assert(Math.hypot(end[0]-p.x,end[1]-p.z)<1e-6,'blocked at '+JSON.stringify(p))
}
trace(stands.point(8,-469),stands.point(47,-469));
for(const [i,v] of parked)assert(blocked(...stands.point(bayX(i)+2.94,v)));
for(let i=0;i<6;i++){
 assert.equal(ground(...stands.point(bayX(i),-496)),.123);
 assert(blocked(...stands.point(bayX(i),-476)))
}
for(let v=1;v<64;v++)assert(blocked(...house.point(2,v)));
assert(!blocked(...house.point(-23.1,4.53)));
assert(blocked(...house.point(-11,-8.32)));
assert(blocked(...house.point(-6.3,47.6)));
assert(Math.abs(corner[4]*180/Math.PI-83.9)<.001);
// Landmark positions in the reference are fractions of a 3:2 frame.
const {Vector3}=await import('three'),view=makeCamera();
view.aspect=1.5;view.updateProjectionMatrix();
view.position.set(corner[2],1.66,corner[3]);
view.rotation.set(corner[5],-corner[4],0,'YXZ');view.updateMatrixWorld();
const fronts=groups(corner[2],corner[3],corner[4]).flatMap(b=>b.faces.slice(0,b.len));
for(const [name,u,v] of [['starBanner',.445,.25],['arches',.57,.54],['watsons',.76,.62]]){
 const f=fronts.find(face=>face[9]===tiles[name]);
 const ndc=new Vector3(...f.slice(0,3)).project(view);
 assert(Math.abs(.5+ndc.x*.5-u)<.04&&Math.abs(.5-ndc.y*.5-v)<.05,'framing '+name)
}
trace(corner.slice(2,4),house.point(-18.6,-25));
trace(house.point(-18.6,-25),[28,-537]);
trace(house.point(-21,-6.25),house.point(12,-6.25));
trace(house.point(-3.15,-4),house.point(-3.15,60));
for(let z of piers){
 p={x:2.84,z:z+13.7};
 for(let i=0;i<110;i++)move(p,-.15,0);
 assert.equal(p.x,-10.11);
 for(let i=0;i<100;i++)move(p,0,.1);
 assert(p.z<z+16);
}
assert(!greenAt(9)&&greenAt(10)&&greenAt(17.99)&&!greenAt(18));
// Trace the complete, bidirectional walk including the overlap with the pavement.
const {CX,Z0,H,TOP,hcStops,beltMotion,deckFurniture}=await import('./src/ocean.js');
const {location}=await import('./src/world.js');
const here={x:CX,z:Z0+25};
function straight(p,dx,dz,n){
 for(let i=0;i<n;i++){
  const old=ground(p.x,p.z,p.roof);
  assert(move(p,dx,dz)>.099,'blocked '+JSON.stringify(p));
  assert(Math.abs(ground(p.x,p.z,p.roof)-old)<.083,'abrupt floor change '+JSON.stringify(p))
 }
}
straight(here,0,-.1,480);
assert.equal(ground(here.x,here.z,here.roof),H);
assert.equal(location(here.z,here.x,here.roof),'海港城 · 海運大廈');
straight(here,0,-.1,900);
assert(here.roof);
assert.equal(ground(here.x,here.z,true),TOP);
straight(here,-.1,0,475);
assert.equal(location(here.z,here.x,here.roof),'海運觀景台');
assert.equal(move(here,-.1,0),0);
straight(here,.1,0,475);
straight(here,0,.1,1380);
assert(!here.roof);assert.equal(ground(here.x,here.z),0);
assert.equal(ground(3,Z0-113,false),0);assert.equal(ground(3,Z0-113,true),TOP);
for(const [u,d] of deckFurniture)assert(blocked(CX+u,Z0-d,true));
for(const [u,d] of [[6,5],[12,4.6],[10.2,10.85],[4.11,15],[11,26],[9.3,83]])assert(blocked(CX+u,Z0-d));
for(const [u,dir] of [[13,-1],[15,1]]){
 const p={x:CX+u,z:Z0-(dir<0?.001:9.599)};
 for(let i=0;i<950;i++)move(p,0,beltMotion(p.x,p.z)/60);
 assert(dir<0?p.z<Z0-9.59:p.z>Z0);
}
for(let i=1;i<=24;i++)assert(Math.abs(ground(CX,Z0-i*.4)-i*.16)<1e-6);
for(let i=1;i<=30;i++)assert(Math.abs(ground(CX,Z0-79-i*.4)-H-i*.16)<1e-6);
// Reproduce the old half-cycle reversal on every actual two-way route.
// Forward is +Z in the figure frame. Test the whole cycle, including wrap.
const {terminalPeople}=await import('./src/tourists.js');
const {streetPeople,promenadeStep}=await import('./src/life.js');
const {walk}=await import('./src/walking.js');
const {people,local}=streetPeople();
const {visitor}=await import('./src/figures.js');
const body=new Batch(true);
let routes=0,turns=0,riders=0;
function verifyHeading(a,x,z){
 const dx=a.x-x,dz=a.z-z,len=Math.hypot(dx,dz);
 if(len<1e-7)return;
 assert(len<.11,'jump on route '+a.id);
 assert(dx*Math.sin(a.angle)+dz*Math.cos(a.angle)>.998*len,'backwards on route '+a.id)
}
for(const a of [...local,...terminalPeople()]){
 if(!a.path)continue;
 // Verify that the rendered head points along the track in both directions.
 for(const leg of a.path.legs){
  const t=leg.start+leg.time*.5+a.path.duration*Math.ceil(a.offset/a.path.duration)-a.offset;
  walk(a,t);body.clear();visitor(body,a,3,0,t);
  const head=body.parts.get('head')[0];
  assert(head[9]*leg.dx+head[11]*leg.dz>.96*Math.hypot(head[9],head[11])*leg.length)
 }
 routes++;walk(a,0);
 let turned=false;
 for(let t=.05;t<=a.path.duration+.1;t+=.05){
  const {x,z}=a;walk(a,t);
  verifyHeading(a,x,z);
  assert(!blocked(a.x,a.z,a.z<=-645),'walk into obstacle '+a.id+' at '+a.x+', '+a.z);
  if(a.pose==='turn')turned=true;
  if(a.pose==='ride')riders++
 }
 if(turned)turns++
}
assert(routes>=100&&turns===routes&&riders>0);
for(const a of people){
 a.z=-475-a.dir*38;
 for(let n=0;n<1820;n++){
  const {x,z}=a;
  promenadeStep(a,.05,z,()=>.5);verifyHeading(a,x,z);
  assert(!blocked(a.x,a.z),'pier lane '+[a.id,a.x,a.z])
 }
}
assert.equal(location(corner[3],corner[2]),'星光行');
assert.equal(location(busView[3],busView[2]),'尖沙咀碼頭巴士總站');
const gpuActors=new Batch(true);
for(let [name,,x,z,yaw,,roof] of hcStops){
 const p={x,z,yaw,roof};
 let active=groups(x,z,yaw);
 assert(active.length<=14);
 for(const batch of active)verify(batch);
 for(let i=0;i<18;i++){
  gpuActors.clear();persons(gpuActors,p,i*.47,.016,false,()=>{});
  assert(gpuActors.parts.get('head').n>=5,name);
  for(const [kind,list] of gpuActors.parts){
   for(let j=0;j<list.n;j++)assert(list[j].every(Number.isFinite),kind+' invalid joint transform')
  }
 }
}

const starts=[];
const node=()=>({gain:{setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},frequency:{setTargetAtTime(){}},connect(t){return t},start(){},stop(){}});
let ac;
global.window={AudioContext:class{
 constructor(){ac=this;this.sampleRate=8000;this.currentTime=0}
 createBuffer(){return {getChannelData:()=>new Float32Array(200)}}
 createGain=node
 createBufferSource=node
 createBiquadFilter=node
 createOscillator(){let n=node();n.start=t=>starts.push([t,n.frequency.value,n.gain.value]);return n}
 async resume(){}
 async suspend(){}
}};
let sound=audio();assert(sound.set(true));
for(let i=0;i<1200;i++){
 ac.currentTime=i/60;
 sound.tick({x:ROAD+6.6,z:-9,yaw:0,speed:0},ac.currentTime,0)
}
let slow=starts.filter(a=>a[1]===872).length,fast=starts.filter(a=>a[1]===1005).length;
assert(fast>slow*3);let count=starts.length;
for(let i=0;i<60;i++){ac.currentTime+=1/60;sound.tick({x:ROAD+2,z:21,yaw:0,speed:0},ac.currentTime,0)}
assert.equal(count,starts.length);assert.equal(sound.set(false),false);
console.log({routes,turns,tiles:packed.length,steps,destinations:destinations.length,metres:bounds[1]-bounds[0],maxRegions,maxFaces,lines,slow,fast})
