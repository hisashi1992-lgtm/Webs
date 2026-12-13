import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from './lib/three.module.min.js'
import {formula,farCar} from './car.js'
import {buildTrack} from './world.js'
import {Race,driveTrain} from './race.js'
import {point,zone,LEN,wrap,pitIn} from './track.js'
import {fleet} from './mesh.js'
const m=Object.fromEntries(['plain','alpha','carbon','track','decal','road'].map(k=>[k,new T.MeshBasicMaterial()]))
const tr=buildTrack(m)
const model=formula(m,0xee101f)
for(let group of [tr.world,model,formula(m,0xddddff,1)]){
  group.traverse(c=>{
   if(!c.isMesh)return
   const geo=c.geometry
   assert(geo.attributes.position.count<18000 && geo.userData.source.every(Number.isFinite))
   assert(geo.index.array.every(i=>i<geo.attributes.position.count))
  })
}
assert(model.userData.wing&&model.userData.rotors.length===2)
const inst=fleet(farCar(0xff0000).mesh(m.plain),m.plain,19)
assert(inst.isInstancedMesh&&inst.count===19)
const wasm=readFileSync('lib/raster.wasm')
assert(WebAssembly.validate(wasm))
const camera=new T.PerspectiveCamera(54,2,.25,540)
for(let s=0;s<LEN;s+=5){
 const p=point(s),left=point(s,-1),right=point(s,1)
 camera.position.set(p.x-7.6*p.fx,p.y+3,p.z-7.6*p.fz)
 camera.rotation.set(-.207,p.yaw,0,'YXZ');camera.updateMatrixWorld()
 const project=q=>new T.Vector3(q.x,q.y,q.z).project(camera).x
 assert(project(left)<project(p)&&project(p)<project(right))
}
const dt=1/90
function solo(wet=false,s=1640,v=216,x=0){
 let r=new Race(wet);r.cars=[r.p];Object.assign(r.p,{s,v,x});return r
}
function tick(r,n,input={}){for(let i=0;i<n;i++)r.step(dt,input)}
const left=solo(),right=solo()
tick(left,37,{steer:-1});tick(right,37,{steer:1});assert(left.p.x< -1&&right.p.x>1)
const wet=solo(true),dry=solo()
tick(wet,52,{steer:1});tick(dry,52,{steer:1})
const beforeW=wet.p.x,beforeD=dry.p.x
tick(wet,49);tick(dry,49);assert(wet.p.x-beforeW>dry.p.x-beforeD)
let r=solo(false,1500,270)
r.toggleBoost();tick(r,10);assert(r.armed&&!r.drs)
tick(r,135);assert(r.drs)
let prev=r.p.v;tick(r,25,{brake:true})
assert(!r.drs&&!r.armed&&r.p.v<prev)
r=solo(false,2340,291);r.toggleBoost();tick(r,44);assert(!r.drs&&!r.armed)
r=solo(false,259,137,9.62);r.p.vx=6;tick(r,1,{steer:1})
assert(r.spin>0&&r.damage===5);tick(r,60);assert(Math.abs(r.spinYaw)>1);tick(r,120);assert(!r.spin&&r.damage===5)
r=solo(false,1562,150,9.6);r.p.vx=7;tick(r,2,{steer:1});assert.equal(r.damage,5)
tick(r,27,{steer:1});assert.equal(r.damage,5)
r=new Race();r.cars=[r.p,r.cars[0]]
Object.assign(r.p,{s:1810,v:229,x:0});Object.assign(r.cars[1],{s:1814,v:201,x:0})
tick(r,1);assert.equal(r.damage,5)
r=solo(false,pitIn-200,208);r.damage=35;r.wear=.63;r.next='Hard'
r.requestPit();assert(r.box);r.requestPit();assert(!r.box)
r.requestPit();let stopped=0
for(let i=0;i<3600&&r.box;i++){
 if(r.pit==='stop'){assert.equal(r.p.v,0);stopped++}
 tick(r,1)
}
assert(Math.abs(stopped*dt-2.2)<.02)
assert(!r.box&&!r.pit&&r.stops===1&&r.damage===0&&r.tyre==='Hard'&&r.wear===0)
console.log('Direction, steering, traction, damage, spin, braking, DRS and pit tests passed.')
function run(wet,boost){
 let race=new Race(wet),max=0,zoneCount=0,sparks=0,prevArea=0,steps=0
 assert.equal(race.cars.length,20)
 while(!race.finished&&steps++<50000){
   let area=zone(race.local)
   if(area&&!prevArea&&boost){race.toggleBoost();zoneCount++}
   prevArea=area
   race.step(dt)
   if(race.sparks){sparks++;assert(race.p.v>200)}
   max=Math.max(max,race.p.v)
   assert(race.p.v>=0&&race.p.v<=350)
   assert(race.position>=1&&race.position<=20)
   assert(race.cars.every(c=>Number.isFinite(c.s)&&Number.isFinite(c.x)))
   assert(driveTrain(race.p.v).gear>=1&&driveTrain(race.p.v).gear<=8)
 }
 assert(race.finished&&race.times.length===3&&race.lap===3)
 if(!wet)assert(sparks>0)
 if(boost)assert.equal(zoneCount,6)
 console.log({wet,boost,max,position:race.position,time:race.time,drsPasses:race.pass,damage:race.damage})
 return {race,max}
}
const unassisted=run(false,false),boosted=run(false,true),rain=run(true,true)
assert(boosted.max===350&&boosted.race.pass>=1&&boosted.race.time<unassisted.race.time)
assert(rain.race.time>boosted.race.time)
console.log('All checks passed.')
