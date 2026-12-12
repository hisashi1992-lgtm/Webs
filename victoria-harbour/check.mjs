// Headless regression checks for the route, shared meshes and sound scheduling.
import assert from 'node:assert/strict';
global.document={createElement:()=>({getContext:()=>({})})};
const {bounds,move,greenAt,districts,signals,boats,traffic,piers}=await import('./src/world.js');
const {crowd,audio}=await import('./src/life.js');
const {Batch}=await import('./src/engine.js');
const {tiles}=await import('./src/art.js');
for(let k of ['white','shade','halo','glass','taxi','cab','brick','pier','route','dot','lit','street','sail','road','walk','clock','tree','man0','man1','wall0','wall1',...Array.from({length:8},(_,j)=>['shop'+j,'sign'+j]).flat()])tiles[k]={};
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
assert.equal(p.z,bounds[0]);assert(lines>0);assert(maxRegions<=10);
for(let z of piers){
 p={x:2.84,z:z+13.7};
 for(let i=0;i<110;i++)move(p,-.15,0);
 assert.equal(p.x,-10.11);
 for(let i=0;i<100;i++)move(p,0,.1);
 assert(p.z<z+16);
}
assert(!greenAt(9)&&greenAt(10)&&greenAt(17.99)&&!greenAt(18));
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
 sound.tick({x:6.6,z:-9,yaw:0,speed:0},ac.currentTime,0)
}
let slow=starts.filter(a=>a[1]===872).length,fast=starts.filter(a=>a[1]===1005).length;
assert(fast>slow*3);let count=starts.length;
for(let i=0;i<60;i++){ac.currentTime+=1/60;sound.tick({x:2,z:21,yaw:0,speed:0},ac.currentTime,0)}
assert.equal(count,starts.length);assert.equal(sound.set(false),false);
console.log({metres:bounds[1]-bounds[0],maxRegions,maxFaces,lines,slow,fast})
