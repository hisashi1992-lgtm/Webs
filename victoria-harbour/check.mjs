// Headless regression checks for the route, shared meshes and sound scheduling.
import assert from 'node:assert/strict';
// Exercise the actual packing and every draw callback without a browser canvas.
const ctx=new Proxy({canvas:{width:4096,height:2048},getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get:(t,k)=>t[k]||(()=>{})});
global.document={createElement:()=>({getContext:()=>ctx})};
const {K,TERMINUS,ROAD,ground,blocked,rise,steps,tread,destinations,parked,bayX}=await import('./src/places.js');
const {bounds,move,greenAt,districts,signals,boats,traffic,piers}=await import('./src/world.js');
const {crowd,audio}=await import('./src/life.js');
const {Batch}=await import('./src/engine.js');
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
let crossing={x:2.84,z:-469};
for(let i=0;i<537;i++)assert(move(crossing,.1,0)>.099,'crossing blocked at '+crossing.x);
assert(crossing.x>56.5);assert(blocked(57,-469));
for(let [i,v] of parked)assert(blocked(bayX(i)+2.94,v));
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
console.log({tiles:packed.length,steps,destinations:destinations.length,metres:bounds[1]-bounds[0],maxRegions,maxFaces,lines,slow,fast})
