import {teams,drivers} from './grid.js'
import {layouts} from './layouts.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three/src/Three.js'
import {formula,farCar} from './car.js'
import {buildTrack} from './world.js'
import {Race,driveTrain} from './race.js'
import {point,zone,LEN,wrap,pitIn,circuit,setTrack,zones,clamp,dry as dryLimit,wet as rainLimit} from './track.js'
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
assert(model.userData.wing&&model.userData.rotors.length===4)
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

assert.equal(teams.length,11)
for(const driver of drivers){
 const race=new Race(false,30,driver.number)
 assert.equal(race.p.name,driver.name)
 assert.equal(race.p.team,driver.team)
 assert.equal(race.cars.length,20);assert.equal(new Set(race.cars.map(c=>c.team)).size,11)
 assert.equal(new Set(race.cars.map(c=>c.number)).size,20)
 assert.equal(race.end,30*LEN)
}
const lane=solo(false,1660,190,3)
tick(lane,120)
assert(Math.abs(lane.p.x-3)<.1,'release on a straight should preserve the lane')
const bend=solo(false,220,191)
tick(bend,136)
assert(bend.damage>0,'an unattended car should run wide at the first bend')
const avoid=solo(false,1800,0),bot=new Race().cars[0]
avoid.time=19
Object.assign(bot,{s:1730,x:0,v:200})
avoid.cars.push(bot)
for(let i=0;i<330;i++)tick(avoid,1,{brake:true})
assert(bot.s>avoid.p.s&&avoid.damage===0,'AI should pass a stopped car')
const pass=solo(false,1700,295)
Object.assign(bot,{s:1722,v:240,x:0,lane:0,vx:0})
pass.cars.push(bot);pass.position=2;pass.toggleBoost();tick(pass,225)
assert.equal(pass.pass,1);assert.equal(pass.damage,0);assert.equal(pass.p.v,350)
assert(Math.abs(pass.p.x)<.35,'DRS should not steer for the player')
console.log('All 22 driver selections, lane holding and predictive avoidance passed.')

// Controller for tests only. Supply steering and braking explicitly for each lap.
function drive(wet,laps){
 const r=new Race(wet,laps,44),p=r.p
 let top=0,sparks=0,steps=0
 const limit=wet?rainLimit:dryLimit
 while(!r.finished&&steps++<laps*20000){
   if(!r.armed&&zone(p.s)&&p.s>=0)r.toggleBoost()
   const load=point(p.s+p.v*.05).k*(p.v/3.6)**2*(wet?.283:.216)
   r.step(dt,{steer:clamp((load-p.x*.63)/10,-1,1),brake:p.v>limit[wrap(p.s+8)|0]*1.02})
   if(r.sparks){sparks++;assert(p.v>200)}
   top=Math.max(top,p.v)
   assert(p.v>=0&&p.v<=350)
   assert(r.position>=1&&r.position<=20)
   assert(driveTrain(p.v).gear>=1&&driveTrain(p.v).gear<=8)
   if(steps%90===0)for(const c of r.cars){
    assert(Number.isFinite(c.s)&&Number.isFinite(c.x))
    if(c!==p&&r.time>14)assert(c.v>10,'AI deadlock at '+circuit.title)
   }
 }
 assert(r.finished&&r.times.length===laps&&r.lap===laps)
 assert(sparks>0&&r.pass>0)
 console.log(circuit.title,wet?'Wet':'Dry',laps+' lap(s)',top.toFixed(1)+' km/h',r.pass+' DRS passes')
 return r
}
for(let i=0;i<layouts.length;i++){
 setTrack(i)
 assert.equal(LEN,layouts[i].length)
 for(let [start,end] of zones){
  assert(zone(start));assert(zone(end-.01));assert(!zone(end))
 }
 const test=solo(false,pitIn-125,167)
 test.damage=45;test.requestPit()
 tick(test,2390)
 assert(test.stops===1&&test.damage===0&&!test.pit)
 const dryRun=drive(false,i?1:3),wetRun=drive(true,1)
 assert(wetRun.time>dryRun.time/dryRun.laps)
}
console.log('All checks passed.')
