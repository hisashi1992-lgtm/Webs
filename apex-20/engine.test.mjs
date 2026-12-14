import assert from 'node:assert/strict'
import * as T from 'three/src/Three.js'
import {RaceClock,MAX_STEPS,STEP,Quality,lod,Traffic} from './engine.js'
import {setTrack,point,LEN,pitIn,pitBox,delta,circuit,sectors} from './track.js'
import {Race} from './race.js'
import {buildTrack,crew} from './world.js'
import {formula,rearLivery} from './car.js'
import {behind} from './onboard.js'

let reference
for(const rate of [30,60,90,120]){
 const clock=new RaceClock(),race=new Race()
 for(let i=0;i<rate*6;i++){
   const alpha=clock.tick(1/rate,race,{})
   assert(alpha>=0&&alpha<1)
 }
 assert(Math.abs(race.time-6)<1e-9)
 const scores=race.cars.map(c=>[c.s,c.x,c.v,c.wear,c.damage])
 if(reference)assert.deepEqual(scores,reference)
 reference=scores
}
let steps=0
new RaceClock().tick(2,{step(){steps++}},{})
assert.equal(steps,MAX_STEPS)
const q=new Quality()
for(let i=0;i<100;i++)q.update(.05)
assert.equal(q.level,0)
for(let i=0;i<1400;i++)q.update(1/60)
assert.equal(q.level,3)
assert.equal(lod(0,17),0)
assert.equal(lod(1,17),1)
assert.equal(lod(1,83),1)
assert.equal(lod(2,83),2)
const stalls=new Quality()
stalls.update(.62)
assert.equal(stalls.level,2)
for(let i=0;i<18;i++)stalls.update(.5)
assert.equal(stalls.level,0)

const close=new Race()
close.p.s=LEN-.7;close.p.x=0
const [left,right]=close.cars
Object.assign(left,{s:.7,x:-2.8})
Object.assign(right,{s:LEN-2,x:2.8})
assert.equal(close.alongside,3)
left.pit='entry'
assert.equal(close.alongside,2)
right.s+=14
assert.equal(close.alongside,0)
close.pit='stop'
assert.equal(close.alongside,0)
const slots=[{},{}]
const player={s:2,x:0},chaser={s:LEN-4,x:2},outer={s:LEN-28,x:3}
const other={s:LEN-17,x:-3},ahead={s:6,x:-3}
const mirrors={p:player,cars:[outer,other,ahead,chaser,player]}
behind(mirrors,slots)
assert.equal(slots[0].car,other)
assert.equal(slots[1].car,chaser)
assert.equal(slots[1].distance,6)
chaser.pit='entry';other.finish=1
behind(mirrors,slots)
assert.equal(slots[0].car,null)
assert.equal(slots[1].car,outer)
const traffic=new Traffic(LEN),grid=[{s:-1},{s:1},{s:200}]
traffic.rebuild(grid)
assert.deepEqual(traffic.around(grid[0]),[grid[1]])
const manual=new Race(false,3,44,true,false)
for(let i=0;i<100;i++)manual.step(STEP)
assert.equal(manual.p.v,0)
for(let i=0;i<100;i++)manual.step(STEP,{throttle:true})
assert(manual.p.v>35)
for(let i=0;i<60;i++)manual.step(STEP,{brake:true})
assert.equal(manual.p.v,0)
const race=new Race(),bot=race.cars[0]
Object.assign(bot,{s:pitIn-100,v:102,damage:25,wear:.9})
for(let i=0;i<2800;i++)race.step(STEP)
assert.equal(bot.stops,1)
assert.equal(bot.damage,0)
assert.equal(bot.tyre,'Hard')
assert.equal(bot.pit,'')
assert(bot.wear<.1)
console.log('Frame pacing, LOD, adaptive quality, wrapped traffic, manual pedals and AI service passed.')
const m=Object.fromEntries(['plain','alpha','carbon','track','decal','road'].map(k=>[k,new T.MeshBasicMaterial()]))
m.paint=new T.MeshStandardMaterial()
const rival=new Race().cars[0],plate=rearLivery(m,rival)
const pos=plate.geometry.attributes.position,uvPlate=plate.geometry.attributes.uv
const closed=pos.array.slice(),tyreU=uvPlate.getX(12)
rival.drs=true;plate.userData.update(rival)
assert.notDeepEqual(closed.slice(0,12),pos.array.slice(0,12))
assert.deepEqual(closed.slice(12),pos.array.slice(12))
rival.drs=false;rival.tyre='Hard';plate.userData.update(rival)
assert.deepEqual(pos.array,closed)
assert.notEqual(tyreU,uvPlate.getX(12))
const hero=formula(m,0xe00012)
assert(hero.children[0].geometry.attributes.normal.array.every(Number.isFinite))
const uv=hero.userData.rotors[0].children[1].geometry.attributes.uv
const before=uv.getX(0)
const treads=hero.userData.rotors.map(wheel=>wheel.children[0].geometry.attributes.color)
const soft=treads.map(color=>color.array.slice())
hero.userData.compound('Hard')
assert.notEqual(uv.getX(0),before)
for(const [i,color] of treads.entries()){
 // Exactly two closed shoulder rings, two vertices per sample at 36 angles.
 assert.equal(color.array.filter((v,j)=>j%3===1&&v!==soft[i][j]).length,2*2*36)
}
hero.userData.compound('Soft')
assert.equal(uv.getX(0),before)
for(const [i,color] of treads.entries())assert.deepEqual(color.array,soft[i])

// WebGL instances and the software clones must place each gun on the
// same wheel, including across the lap seam and while swapping compounds.
const gpuTeam=crew(m),cpuTeam=crew({...m,paint:null})
const batch=gpuTeam.team.children[0],matrix=new T.Matrix4(),tip=new T.Vector3()
assert(batch.isInstancedMesh&&batch.count===4)
assert.equal(new Set(cpuTeam.team.children.slice(0,4).map(o=>o.geometry)).size,1)
for(const stop of [2.2,1.88,1.1,.31,0]){
 const service={p:{s:pitBox-LEN},pit:'stop',box:true,stop,time:2.2-stop}
 gpuTeam.update(service);cpuTeam.update(service)
 assert(gpuTeam.team.visible&&cpuTeam.team.visible)
 for(let i=0;i<4;i++){
   const obj=cpuTeam.team.children[i]
   obj.updateMatrix();batch.getMatrixAt(i,matrix)
   assert(matrix.elements.every((v,k)=>Math.abs(v-obj.matrix.elements[k])<1e-6))
   assert(matrix.determinant()>.99)
   tip.set(-.606,.427,0).applyMatrix4(matrix)
   const [x,,z]=hero.userData.rotors[i].userData.center
   assert(Math.abs(tip.z-z)<1e-5&&Math.sign(tip.x)===Math.sign(x))
   if(stop>.25&&stop<1.95){
     const target=(z<0?1.089:1.117)+(stop===1.1?.405:0)
     assert(Math.abs(Math.abs(tip.x)-target)<.035)
     assert(Math.abs(tip.y+.05-(.394+.12+.037))<.03)
   }
 }
}
gpuTeam.update({box:false,p:{s:pitBox}})
assert(!gpuTeam.team.visible)
for(let i=0;i<4;i++){
 setTrack(i)
 const launch=new Race()
 launch.cars=[launch.p]
 launch.toggleBoost()
 assert.equal(launch.toDRS,i?78:1663)
 Object.assign(launch.p,{s:-1,v:145})
 launch.step(STEP)
 assert(launch.armed&&!launch.drs&&launch.toDRS>0)
 for(let j=0;j<5;j++)launch.step(STEP)
 assert.equal(launch.drs,i!==0)
 assert.equal(launch.toDRS===0,i!==0)
 const speed=launch.p.v
 launch.tapBrake()
 assert(!launch.armed&&!launch.drs)
 const tapClock=new RaceClock()
 tapClock.tick(STEP*.4,launch,{brake:false})
 assert(launch.brakeTap)
 tapClock.tick(STEP*.7,launch,{brake:false})
 assert(launch.p.v<speed&&launch.p.braking&&!launch.brakeTap)
 tapClock.tick(STEP,launch,{brake:false})
 assert(!launch.p.braking)
 const split=new Race()
 split.cars=[split.p]
 for(const [idx,sign] of [...sectors,LEN].entries()){
   Object.assign(split.p,{s:sign-.2,v:200,x:0})
   split.step(STEP);split.step(STEP)
   assert.equal(split.sector,(idx+1)%3+1)
   assert(split.splits[idx]>0)
 }
 assert.equal(split.lap,2)
 assert.equal(split.lastSplit.sector,3)
 assert.equal(split.lastSplit.delta,null)
 assert.deepEqual(split.splits,split.bestSectors)
 const first=split.bestSectors[0]
 split.time+=2
 Object.assign(split.p,{s:LEN+sectors[0]-.2,v:200,x:0})
 split.step(STEP)
 assert.equal(split.lastSplit.sector,1)
 assert(split.lastSplit.delta>0)
 assert.equal(split.bestSectors[0],first)
 const tr=buildTrack(m,0xc40008,false)
 const road=tr.chunks[0].base.children.find(o=>o.material===m.road)
 tr.light(false,false)
 const day=road.geometry.attributes.color.array.slice()
 tr.light(true,true)
 assert.notDeepEqual(day,road.geometry.attributes.color.array)
 const version=road.geometry.attributes.color.version
 tr.light(true,true)
 assert.equal(road.geometry.attributes.color.version,version)
 tr.light(false,false)
 assert.deepEqual(day,road.geometry.attributes.color.array)
 const slots=new Set(),geometries=new Set()
 let trees=0
 tr.world.traverse(o=>{
  if(o.isInstancedMesh)trees+=o.count
  if(o.geometry){
    assert(o.geometry.attributes.position.array.every(Number.isFinite))
    geometries.add(o.geometry)
  }
 })
 assert(trees>0)
 for(let s=-155;s<2*LEN;s+=17){
   tr.show(s,point(s),540,350,q)
   const used=new Set()
   for(const c of tr.chunks){
     const ds=delta(c.s-s)
     if(ds>=-75&&ds<=460)assert(c.slot,'Missing scenery page at '+s)
     if(!c.slot)continue
     assert(!used.has(c.slot))
     used.add(c.slot);slots.add(c.slot)
     for(const [key,layer] of [['foliage','opaque'],['fences','alpha']]){
       const mesh=c.slot[layer].mesh
       assert(geometries.has(mesh.geometry))
       assert.equal(mesh.geometry.drawRange.count,c[key].index.length)
       assert.equal(mesh.visible,ds> -75&&ds<q.near+48&&!!c[key].index.length)
     }
   }
 }
 assert.equal(slots.size,10)
 console.log(circuit.title,trees,'tree instances, two laps of streaming at 350 km/h, 10 reusable slots')
}
