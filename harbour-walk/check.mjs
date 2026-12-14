import assert from 'node:assert/strict';
const ctx=new Proxy({canvas:{width:4096,height:2560},getImageData:()=>({data:[]}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get:(t,k)=>t[k]||(()=>{})});
globalThis.document={createElement:()=>({getContext:()=>ctx})};
const {textures,tiles,ATLAS_H}=await import('./src/art.js');
textures();
for(const [k,v] of Object.entries(tiles))assert.ok(v.x+v.w<=4096&&v.y+v.h<=ATLAS_H,'Atlas '+k);
const {destinations,blocked,ground}=await import('./src/places.js');
const {coast,shore,dock,road,lane,statue,latlon,oceanPoint,oceanUV,pier,entrance}=await import('./src/geo.js');
const {move,districts,signals,boats}=await import('./src/world.js');
const {vehicles,nearVehicle,stepRide,vehiclesDraw,updateTraffic,traffic,spawnVehicle}=await import('./src/drive.js');
const {Batch}=await import('./src/engine.js');
const {crowd}=await import('./src/life.js');
const world=districts(),people=crowd(),b=new Batch();
for(let [name,,x,z,yaw,angle,roof] of destinations){
 assert.ok(!blocked(x,z,roof),'Bad spawn '+name);
 const p={x,z,yaw,roof};
 const groups=world(x,z,yaw);
 b.clear();people(b,p,1,1/60,false,()=>{});signals(b,p,42);boats(b,p,42,.5);vehiclesDraw(b,p,null,.017,traffic);
 for(let batch of [...groups,b])for(let i=0;i<batch.len;i++)assert.ok(batch.faces[i][9]&&batch.faces[i].slice(0,9).every(Number.isFinite),name);
}
for(let [x,z,lat,lng] of [[36,-432,22.29359,114.16954],[168,-215,22.294353,114.171869],[...dock.point(41,0),22.2944,114.17479],[statue.x,statue.z,22.29555,114.1764],[80,-180,22.29353,114.17203],[...oceanPoint(0,320),22.29463,114.16516]]){
 let [a,c]=latlon(x,z);assert(Math.hypot((a-lat)*110740,(c-lng)*103040)<12,'Anchor drift');
}
// Walk the waterfront-facing ferry arcade and check the direct link from the
// pier to the stairs. Use the rendered orientation and actual collision solver.
const {beltMotion,placeOcean,H,TOP}=await import('./src/ocean.js');
const {shelter,weather}=await import('./src/weather.js');
const {location}=await import('./src/world.js');
const pos=([x,z])=>({x,z,roof:false});
assert(!blocked(...oceanPoint(-14.3,-27.3)));
assert(!blocked(...oceanPoint(0,-26)));
const p=pos(pier.point(3,99));
shelter(p,0);assert(weather.inside);
assert.match(location(p.z,p.x,false),/天星碼頭/);
traverse(p,...pier.point(3,10));
traverse(p,...pier.point(11,10));
traverse(p,...destinations[17].slice(2,4));
traverse(p,...oceanPoint(-5,-11.5));
traverse(p,...oceanPoint(0,-8));
shelter(p,0);assert(!weather.inside);
traverse(p,...oceanPoint(0,0));
const landing=pos(oceanPoint(0,9.6));
assert(Math.abs(ground(landing.x,landing.z)-H)<.002);
const [footLat,footLon]=latlon(p.x,p.z),[topLat,topLon]=latlon(landing.x,landing.z);
assert(Math.abs(footLat-topLat)<1e-8 && topLon<footLon);
assert(Math.hypot(...pier.point(7.6,2).map((a,i)=>a-oceanPoint(-12,0)[i]))<14);
for(const u of [13,15]){
 const a=pos(oceanPoint(u,u===13?.12:9.49));
 for(let i=0;i<1000;i++){
  const v=beltMotion(a.x,a.z)/60;
  move(a,-Math.sin(entrance.a)*v,Math.cos(entrance.a)*v)
 }
 const [w,d]=oceanUV(a.x,a.z);
 assert(Math.abs(w-u)<.001&&(u===13?d>=9.6:d<=0),'belt direction');
}
for(let d of [9.6,15,23,103,287,299.5,320.4])traverse(p,...oceanPoint(0,d));
assert(p.roof&&ground(p.x,p.z,p.roof)===TOP);
for(let d of [299.5,287,103,23,15,9.6,0,-12,-20.4])traverse(p,...oceanPoint(0,d));
assert(!p.roof&&ground(p.x,p.z)===0);
const marks=new Batch();
for(let d of [0,2,15,22,25,50,100,125,320])marks.front(2,3,-d,1,.5);
placeOcean(marks);
for(let i=0;i<marks.len;i++){
 const [x,,z]=marks.faces[i], [u,d]=oceanUV(x,z);
 assert(Math.abs(u-2)<.001&&Math.abs(d-[0,2,15,22,25,50,100,125,320][i])<.001)
}
for(let z=-451;z<=395;z+=.1){let f=coast(z,4.2);assert(!blocked(f.x,f.z),'coast blocked at '+z)}
for(let u=1;u<79;u+=.1){let f=dock.point(u,0);assert(!blocked(...f),'K11 blocked at '+u)}
for(let v of vehicles){
 assert(nearVehicle(v)===v);const before=v.z;
 for(let j=0;j<360;j++)stepRide(v,1,0,0,1/60,0,0);
 assert(Math.abs(v.z-before)>60);assert(v.speed>15);
}
const {branches,sideStreet}=await import('./src/geo.js');
for(const f of branches)for(let s=0;s<57;s+=.2){
 const q=f.point(s,0);assert(!blocked(...q),'Closed junction at '+q);
}
for(let i=0;i<2;i++){
 const v=spawnVehicle(!!i),[,,x,z]=destinations[12+i];
 Object.assign(vehicles[i],v);
 assert(nearVehicle({x,z})===vehicles[i]);
 for(let t=0;t<120;t++)stepRide(v,1,0,0,1/60,1,.04);
 for(let t=0;t<90;t++)stepRide(v,0,0,true,1/60,1,.04);
 assert.equal(v.speed,0);
}
// Follow a single continuous path from the forecourt past the pier and along
// the curved handrail, then approach the statue from inland.
function traverse(p,x,z){
 const a=p.x,b=p.z,n=Math.ceil(Math.hypot(x-a,z-b)*10);
 for(let k=0;k<n;k++)move(p,(x-a)/n,(z-b)/n);
 assert(Math.hypot(x-p.x,z-p.z)<.11,'blocked at '+JSON.stringify(p)+' toward '+[x,z])
}
for(let a of [destinations[17].slice(2,4),pier.point(11,10),pier.point(3,10),pier.point(3,99),[7,-483],[6,-453],[4.2,-442]])traverse(p,...a);
for(let s=-441;s<=394;s+=1){const f=coast(s,4.2);traverse(p,f.x,f.z)}
traverse(p,...statue.point(6.1,-2.7));
let bridge={x:13,z:-405};traverse(bridge,13,-348);assert.equal(ground(bridge.x,bridge.z),4.32);traverse(bridge,13,-298);assert.equal(ground(bridge.x,bridge.z),0);
const [x,z]=dock.point(-2,0);
traverse({x,z},...dock.point(78,0));
// The live WebGL path writes 3D joint transforms instead of the CPU cards.
const gpu=new Batch(true);
const {atCounter,stallView}=await import('./src/nightmarket.js');
const {serving}=await import('./src/serving.js');
const {makeCamera}=await import('./src/engine.js');
const {streetTrees,begin,end}=await import('./src/geo.js');
for(const index of [0,18,19]){
 const [name,,x,z,yaw]=destinations[index];
 for(const t of [0,.6,1,2.3,5.58,9.4]){
  gpu.clear();people(gpu,{x,z,yaw},t,1/60,false,()=>{});
  assert(gpu.parts.get('head')?.n>=3,'Missing visitors at '+name);
  for(const list of gpu.parts.values())for(let j=0;j<list.n;j++){
   assert(list[j].every(Number.isFinite),'Invalid rig at '+name)
  }
 }
}
const [,,cx,cz,angle]=destinations[18];
assert(atCounter({x:cx,z:cz,yaw:angle}));
assert(!atCounter({x:cx,z:cz,yaw:angle+Math.PI}));
const [mx,mz]=stallView();
assert(atCounter({x:mx,z:mz,yaw:angle})&&!blocked(mx,mz));
assert(blocked(...branches[2].point(34.3,5.25)));
const cam=makeCamera();
cam.position.set(cx,1.66,cz);cam.rotation.set(.1,-angle,0,'YXZ');cam.updateMatrixWorld();
for(let age=0;age<6;age+=.125){
 gpu.clear();serving(gpu,cam,age,0);
 assert(gpu.len>50);
 for(const face of gpu.faces.slice(0,gpu.len))assert(face[9]&&face.slice(0,9).every(Number.isFinite));
}
for(let s=begin+14;s<end;s+=16){
 const mask=streetTrees(s);
 if(mask&1)assert(blocked(...road(s,-13.1).point(0,0)));
 if(mask&2)assert(blocked(...road(s,12.99).point(0,0)))
}
console.log(destinations.length+' destinations / 3D crowds / fishball stall / roadside planters / pier to stairs / both escalators / 4 junctions / forecourt to statue / both decks / K11 / 2 vehicles / '+Object.keys(tiles).length+' atlas regions passed');
