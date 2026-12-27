import {dimensions} from './dimensions.js'
import {miharja,citySlope} from './miharja.js'
import {pudu} from './pudu.js'
import {DriveControls} from './controls.js'
import {highlandRoutes,descent} from './genting.js'
// Distances are metres. Positive bends, steering and offsets all point to the right.
export const cars=[
 {name:'AE86',driver:'Trueno',brand:'Toyota',drive:'FR',color:'#f5f7ff',max:47,accel:8.8,steer:1.04,grip:1.05,slip:1,red:8250,sound:1},
 {name:'RX-7 FD',driver:'FD3S',brand:'Mazda',drive:'FR',color:'#ffcf13',max:52,accel:9.4,steer:.96,grip:.97,slip:1.08,red:7800,sound:1.25},
 {name:'RX-7 FC',driver:'FC3S',brand:'Mazda',drive:'FR',color:'#eef1f6',max:49.5,accel:9,steer:1,grip:1.01,slip:.94,red:7800,sound:1.2},
 {name:'GT-R R34',driver:'Skyline',brand:'Nissan',drive:'AWD',color:'#347afa',max:56.5,accel:9.95,steer:.94,grip:.99,slip:.79,red:8100,sound:.8,six:true},
 {name:'Civic EK9',driver:'Type R',brand:'Honda',drive:'FF',color:'#fff5dc',max:46.5,accel:8.95,steer:1.09,grip:1.075,slip:.71,red:8550,sound:1.09},
 {name:'NSX NA1',driver:'NSX',brand:'Honda',drive:'MR',color:'#ff4425',max:54.5,accel:9.3,steer:1.025,grip:1.045,slip:.91,red:8200,sound:1.49},
 {name:'RX-7 FB',driver:'Savanna',brand:'Mazda',drive:'FR',color:'#27c2a1',max:47.8,accel:8.9,steer:1.06,grip:1.02,slip:1.13,red:7350,sound:1.33},
 {name:'GT-R R32',driver:'BNR32',brand:'Nissan',drive:'AWD',color:'#5a6271',max:53.5,accel:9.7,steer:.98,grip:1.03,slip:.87,red:8000,sound:.84},
 {name:'Impreza STI',driver:'GC8',brand:'Subaru',drive:'AWD',color:'#1758c6',max:50.5,accel:9.65,steer:1.04,grip:1.09,slip:.86,red:7900,sound:.69},
 {name:'Lancer Evo VI',driver:'CP9A',brand:'Mitsubishi',drive:'AWD',color:'#e92d29',max:51.5,accel:9.8,steer:1.08,grip:1.07,slip:.83,red:7600,sound:.96},
 {name:'GT-R R35',driver:'R35',brand:'Nissan',drive:'AWD',color:'#dedfe4',max:62,accel:11.4,steer:.94,grip:1.08,slip:.72,red:7100,sound:.75,six:true},
 {name:'Myvi',driver:'1.5 AV',brand:'Perodua',drive:'FF',color:'#f6f7f6',max:46,accel:8.35,steer:1.115,grip:1.075,slip:.74,red:6500,sound:1.06,cvt:true}
]
cars.forEach((c,i)=>{const d=dimensions[i];Object.assign(c,{length:d.length,width:d.width,height:d.height,wheelbase:d.wheelbase})})
export const tracks=[
 {name:'Akane Pass',slug:'akane-pass',jp:'茜峠',time:'Sunset',rank:'Easy',grade:.067,seed:37,pace:.951,
 bends:[[98,95,58],[70,110,-77],[80,90,50],[28,76,-56],[56,142,143],[49,92,-43],[61,105,-107],[38,88,64],[64,115,-76],[48,126,136],[68,80,-39],[45,100,-57],[75,88,45]]},
 {name:'Aoba Ridge',slug:'aoba-ridge',jp:'青葉丘',time:'Morning',rank:'Medium',grade:.084,seed:204,pace:.978,
 bends:[[90,86,-55],[46,78,69],[40,92,-84],[52,112,157],[26,85,-51],[40,115,-149],[44,84,73],[22,91,-45],[65,96,83],[28,87,-78],[32,122,159],[55,124,-152],[35,88,55],[29,82,-67],[46,110,91],[32,110,-110],[56,80,66],[32,100,-42]]},
 {name:'Tsuki Peak',slug:'tsuki-peak',jp:'月見岳',time:'Night',rank:'Hard',grade:.099,seed:718,pace:1.021,
 bends:[[87,76,53],[34,76,-72],[22,76,58],[28,82,-72],[45,97,157],[38,96,-163],[24,97,155],[53,89,-65],[35,80,74],[25,86,-93],[32,85,86],[66,109,-168],[29,90,110],[22,75,-64],[35,85,71],[32,100,-156],[39,95,164],[41,81,-72],[24,68,51],[33,89,-93],[27,83,79],[51,90,-67],[48,95,58]]},
 {name:'Momiji Pass',slug:'momiji-pass',jp:'紅葉峠',time:'Autumn',rank:'Medium',grade:.081,seed:9041,pace:.98,
 bends:[[112,104,82],[42,88,-68],[45,83,70],[76,112,-155],[62,120,149],[34,85,-55],[41,90,64],[59,117,-156],[52,110,144],[65,101,-88],[46,90,75],[60,119,-131],[32,70,43],[30,82,-51],[80,117,146],[55,91,-56],[60,89,75],[60,123,-150],[83,99,65]]},
 {name:'Shio Coast',slug:'shio-coast',jp:'潮見岬',time:'Daylight',rank:'Easy',grade:.047,seed:4431,pace:.952,
 bends:[[185,114,-65],[64,119,83],[46,100,-50],[108,85,45],[84,110,-82],[30,94,67],[78,91,-40],[125,124,93],[90,121,-111],[39,95,59],[93,84,-35],[57,89,49],[158,95,-68],[53,88,47],[65,119,-42]]},
 {name:'Yuki Ridge',slug:'yuki-ridge',jp:'雪見岳',time:'Snow',rank:'Hard',grade:.103,seed:3842,pace:1.006,ice:true,
 bends:[[101,85,-58],[46,79,78],[43,94,-101],[53,106,146],[39,90,-72],[28,98,63],[38,108,-155],[38,105,151],[36,101,-153],[73,82,71],[25,77,-57],[36,95,102],[30,94,-127],[98,84,68],[27,78,-62],[60,88,71],[21,88,-85],[47,116,158],[55,113,-162],[48,81,52],[36,90,-82],[72,115,147],[37,114,-134],[64,89,86],[35,83,-51]]},
 ...highlandRoutes,miharja,pudu
]
export const clamp=(n,min,max)=>Math.min(max,Math.max(min,n))
const mix=(a,b,t)=>a+(b-a)*t
export function course(index){
 const data=tracks[index], k=[],turns=[]
 function append(run,arc,degrees,scored=true){
  for(let i=0;i<run;i++)k.push(0)
  const r=16, peak=degrees*Math.PI/180/(arc-r)
  if(scored)turns.push({start:k.length,end:k.length+arc,peak,degrees})
  for(let i=0;i<arc;i++) k.push(peak*Math.min(1,(.5+i)/r,(arc-i-.5)/r))
 }
 for(const bend of data.bends)append(...bend)
 const length=k.length+120,points=[]
 if(data.runoff)append(120,...data.runoff,false)
 let x=0,y=0,z=0,h=0
 for(let i=0;i<=length+340;i++){
  const curve=k[i]||0,slope=data.city?(data.slope||citySlope)(i):data.sections?descent(data,i):data.grade+.022*Math.sin(i/51)+.014*Math.cos(i/29)
  points.push({x,y,z,h,slope,k:curve})
  x+=Math.sin(h+curve/2);z-=Math.cos(h+curve/2);y-=slope;h+=curve
 }
 function at(s,d=0){
  const i=clamp(Math.floor(s),0,points.length-2),t=s-i,a=points[i],b=points[i+1],h=mix(a.h,b.h,t)
  return {x:mix(a.x,b.x,t)+d*Math.cos(h),y:mix(a.y,b.y,t),z:mix(a.z,b.z,t)+d*Math.sin(h),h,slope:mix(a.slope,b.slope,t),k:mix(a.k,b.k,t)}
 }
 const nodes=points.slice(0,length+1).filter((_,i)=>!(i%6)),xs=nodes.map(n=>n.x),zs=nodes.map(n=>n.z)
 const x0=Math.min(...xs),z0=Math.min(...zs),w=Math.max(...xs)-x0,b=Math.max(...zs)-z0
 function map(p){return [9+182*(p.x-x0)/w,9+82*(p.z-z0)/b]}
 return {data,length,points,at,turns,map,path:nodes.map(p=>map(p).map(n=>n.toFixed(1)).join(',')).join(' ')}
}
export const layouts=tracks.map((_,i)=>course(i))
function vehicle(id,x){return {id,s:0,x,v:0,lateral:0,slip:0,steer:0,drift:0,scrape:0,gear:cars[id].cvt?'D':1,rpm:1150,lastShift:0,throttle:false,braking:false,time:0}}
// Keep the opponent picked in the garage. Fill the front row from the active
// roster, including the local Myvi, without duplicating either selected car.
export function gridIds(id,opp,idx){
 const grid=[id,opp]
 if(layouts[idx].data.field===4)grid.push(...[11,8,9,3].filter(i=>!grid.includes(i)).slice(0,2))
 return grid
}
export function raceState(id,opp,idx){
 const grid=gridIds(id,opp,idx)
 const slots=grid.length===4?[[-2.52,0],[2.52,1.2],[-1.49,7.5],[1.49,8.7]]:[[-2.1,0],[2.1,0]]
 const field=grid.map((car,i)=>({...vehicle(car,slots[i][0]),s:slots[i][1],lane:slots[i][0]}))
 return {controls:new DriveControls(),p:field[0],ai:field[1],field,rivals:field.slice(1),route:layouts[idx],track:idx,elapsed:0,hits:0,driftDistance:0,driftChain:0,comboTime:0,collision:0,done:false,turn:0}
}
export function position(r,car=r.p){
 let place=1
 for(const other of r.field){
  if(other===car)continue
  if(car.time){
   if(other.time&&other.time<car.time)place++
  }else if(other.time||other.s>=car.s)place++
 }
 return place
}
function speedLimit(r,vehicle,boost){
 const a=cars[vehicle.id]
 let v=a.max
 // Look ahead through several samples to brake progressively before tight turns.
 const pts=r.route.points,base=Math.floor(vehicle.s)
 for(let j=0;j<86;j+=8){
  const k=Math.abs(pts[base+j].k)
  if(k>.001)v=Math.min(v,Math.sqrt((13.1+boost)*a.grip*(r.route.data.ice?(a.drive==="AWD"?.96:.887):1)/k+2*10.3*j))
 }
 return v
}
function drive(a,c,limit,dt,throttle,acceleration=1){
 a.throttle=throttle
 let rate=throttle?c.accel*acceleration*(1-.77*Math.pow(a.v/c.max,1.65)):-(1.55+.0022*a.v*a.v)
 const assist=clamp((a.v-limit)*4.7,0,14)
 if(assist>0)rate=Math.min(rate,-assist)
 a.braking=assist>3
 a.v=clamp(a.v+dt*rate,0,c.max)
}
function rev(a,dt){
 const spec=cars[a.id],red=spec.red
 if(spec.cvt){
  // The CVT holds revs under load and drops back smoothly when coasting.
  const cruise=1100+a.v*69,load=1100+Math.min(4300,a.v*255)+a.v*16
  const target=(a.throttle?load:cruise)+a.drift*310
  a.rpm=mix(a.rpm,Math.min(red,target),1-Math.exp(-dt*6))
  return
 }
 const gears=spec.six?[0,14,22,30,38,46,57]:[0,15,24,33,41.5,spec.max]
 a.lastShift=Math.max(0,a.lastShift-dt)
 if(!a.lastShift){
  const g=a.gear
  if(g<gears.length-1 && a.v>gears[g])a.gear++
  if(g>1 && a.v<gears[g-1]*.82)a.gear--
  if(g!==a.gear)a.lastShift=.18
 }
 const target=clamp(1150+(red-1300)*a.v/gears[a.gear]+a.drift*940,1050,red+300)
 a.rpm=mix(a.rpm,target,1-Math.exp(-dt*16))
}
// The pack evaluates passing lanes before moving, so each driver sees the
// same field, even in a three-wide squeeze. A small bias prevents weaving.
function planLane(r,a,i){
 const k=r.route.points[Math.floor(a.s)+14].k
 const preferred=clamp(k*129,-2.7,2.7)+[.62,-1.35,1.05][i]+.92*Math.sin(a.s/78+i*3)
 let chosen=a.lane,best=Infinity
 for(const lane of [-3.45,-1.72,0,1.72,3.45]){
  let cost=Math.abs(lane-preferred)+.45*Math.abs(lane-a.x)+(lane===a.lane?0:1.3)
  for(const b of r.field){
   if(a===b||b.time)continue
   const gap=b.s-a.s
   if(gap< -9||gap>Math.max(19,6+(a.v-b.v)*1.55))continue
   // Never aim through a car which is already alongside.
   if(Math.abs(gap)<7&&(lane-b.x)*(a.x-b.x)<=0)cost+=24
   const space=Math.abs(lane-b.x)
   if(space<2.55)cost+=(2.55-space)*(gap< -5?2:gap<9?9:4)
  }
  if(cost<best){chosen=lane;best=cost}
 }
 return chosen
}
// Ease out of pursuit near the player and over the last 180 metres.
function rivalPace(r,a,i,k,dt){
 const c=cars[a.id],player=cars[r.p.id],gap=r.p.s-a.s
 const chase=clamp((gap-4)/23,0,1)*clamp((r.route.length-r.p.s)/180,0,1)
 const lead=clamp((-gap-5)/42,0,1)
 const pace=clamp(r.route.data.pace,.94,1)+[0,.009,-.012][i]+.135*chase-.095*lead
 const ceiling=Math.min(c.max,player.max*(.979+.055*chase-.08*lead))
 const launch=Math.min([.98,1,.95][i],player.accel/c.accel)*(1+.22*chase-.17*lead)
 const bend=Math.abs(k),load=clamp((a.v-11)/12,0,1)
 const target=Math.sign(k)*clamp((bend-.005)*36,0,.55)*load*c.slip
 const blend=1-Math.exp(-dt*5)
 a.slip=mix(a.slip,target,blend)
 a.drift=clamp((Math.abs(a.slip)-.07)*3.6,0,1)
 a.steer=mix(a.steer,clamp(k*42-a.slip*2.2,-1,1),blend)
 const limit=Math.min(ceiling,speedLimit(r,a,1+1.5*chase)*pace)
 drive(a,c,limit,dt,true,launch)
 // Scrub speed on large slides and on the transition back to grip.
 a.v=Math.max(0,a.v-dt*(2*Math.abs(a.slip)+4*Math.abs(target-a.slip)))
}
function drivePack(r,dt){
 const {p,rivals,route}=r
 for(const [i,a] of rivals.entries()){
  if(a.time||a.s<24)continue
  a.think=(a.think||0)-dt
  if(a.think<=0){a.think=.15+i*.024;a.lane=planLane(r,a,i)}
 }
 for(const [i,a] of rivals.entries()){
  if(a.time){coast(a,route,dt);continue}
  const k=route.points[Math.floor(a.s)+9].k
  rivalPace(r,a,i,k,dt)
  a.lateral=mix(a.lateral,clamp((a.lane-a.x)*1.8,-4.2,4.2),1-Math.exp(-6*dt))
  a.x=clamp(a.x+a.lateral*dt,-4.1,4.1)
  a.s+=a.v*dt*(1+a.x*k)
 }
 resolvePack(r)
 for(const a of rivals)if(!a.time&&a.s>=route.length)a.time=r.elapsed-(a.s-route.length)/Math.max(1,a.v)
}
function coast(a,route,dt){
 a.s=Math.min(route.length+165,a.s+a.v*dt);a.v=Math.max(0,a.v-dt*6)
}
// Project the bumper corners onto the road normal using the same yaw as
// the car model. Allow for curvature and the nose reaching the median first.
const sideGap=(a,b)=>(cars[a.id].width+cars[b.id].width)*.5+.12
function sideClearance(a,route){
 const yaw=a.slip+a.lateral*.017
 const c=cars[a.id]
 const extent=(c.width*.5+.06)*Math.abs(Math.cos(yaw))+(c.length*.5+.06)*Math.abs(Math.sin(yaw))
 const edge=route.data.city?(route.data===miharja?5.34+.24*clamp((645-a.s)/12,0,1):5.58):route.data.ice?5.25:5.37
 return Math.min(4.18,edge-extent)
}
function resolvePack(r){
 const {field,p,controls}=r
 for(const a of field){
  a.room=Math.min(a===p?4.18:4.1,sideClearance(a,r.route))
  a.x=clamp(a.x,-a.room,a.room)
 }
 // Resolve all six possible pairs. Repeat only when a nudge may have put a
 // third car in contact. A held brake pins the player to the road.
 for(let pass=0;pass<12;pass++){
  let touching=false
  for(let i=0;i<field.length-1;i++)for(let j=i+1;j<field.length;j++){
   const a=field[i],b=field[j],length=(cars[a.id].length+cars[b.id].length)*.5
   const dx=Math.abs(a.x-b.x),ds=Math.abs(a.s-b.s),width=sideGap(a,b),gap=width+.01,half=gap*.5
   if(a.time||b.time||ds>=length||dx>=width)continue
   touching=true
   const pinned=a===p&&controls.stopped
   const front=a.s>b.s?a:b,back=front===a?b:a
   if(ds>length-.62&&dx<width-.24&&!(pinned&&back===p)){
    back.s=front.s-length-.002
    back.v=Math.min(back.v,front.v*.993)
    continue
   }
   const side=b.x>=a.x?1:-1
   if(pinned){
    b.x=a.x+(Math.abs(a.x+side*gap)<=b.room?side:-side)*gap
   }else{
    const left=side>0?a:b,right=side>0?b:a
    const mid=clamp((a.x+b.x)*.5,half-left.room,right.room-half)
    a.x=mid-side*half;b.x=mid+side*half
    a.lateral*=.84
   }
   b.lateral*=.84
  }
  if(!touching)break
 }
}
export function step(r,dt,now=(r.elapsed+dt)*1000){
 if(r.done)return
 r.elapsed+=dt
 const {p,ai,route}=r,c=cars[p.id],k=route.points[Math.floor(p.s)].k,
 soft=(a,b,hz)=>mix(a,b,1-Math.exp(-hz*dt)),sign=Math.sign(k),bend=clamp(Math.abs(k)*78,0,1.6)
 const controls=r.controls
 controls.tick(dt,now,p.v)
 const dir=controls.dir
 p.steer=soft(p.steer,dir,dir?8.8:10.5)
 const ice=route.data.ice,traction=ice?(c.drive==="AWD"?.91:.79):1
 const brake=controls.braking,entry=controls.slide
 controls.slide=0
 const load=clamp((p.v-12)/19,0,1.2), loose=c.slip/traction
 const spinning=p.spin>0
 if(spinning){
  p.spin=Math.max(0,p.spin-dt)
  p.spinYaw=p.spinDir*2*Math.PI*(1-p.spin/.82)
  p.slip=0
 }else{
  p.spinYaw=0
  if(entry&&p.v>=15&&!p.scrape){
   p.slip+=entry*(.16+.24*load)*loose
  }
  // Steering into a slide adds yaw. Opposite lock arrests it.
  if(Math.abs(p.slip)>.045){
   const lock=dir*Math.sign(p.slip)
   const rate=lock>0?(.24+.64*load)*loose:lock<0?-1.62:-.32
   p.slip=Math.sign(p.slip)*Math.max(0,Math.abs(p.slip)+dt*(rate-(brake?1:0)-(p.v<12?2:0)))
  }else p.slip=soft(p.slip,0,10)
  if(Math.abs(p.slip)>.89){
   p.spin=.82;p.spinDir=Math.sign(p.slip);p.v*=.48;p.slip=0
  }
 }
 const angle=Math.abs(p.slip)
 p.drift=soft(p.drift,p.spin?1:clamp(angle*2.6,0,1),10)
 const clean=clamp(1-Math.abs(sign*p.slip-.34)*4,0,1)
 const limit=speedLimit(r,p,0)
 const excess=clamp((p.v-limit)/9,0,1)
 const aid=clean*clamp((bend-.72)*2,0,1)
 p.throttle=!(brake||p.spin)
 if(!p.throttle)p.v=Math.max(0,p.v-dt*(p.spin?7:20*traction))
 else drive(p,c,Math.min(c.max,limit+4+aid*2),dt,true)
 p.v=Math.max(0,p.v-dt*(angle*(3-2.5*aid)+Math.max(0,angle-.5)*25+excess*2))
 p.braking=brake||!!p.spin||p.braking
 if(brake&&!p.v){
  p.lateral=p.drift=p.slip=0;p.gear=c.cvt?'D':1;p.lastShift=0
  controls.stopped=true
 }
 const grip=clamp(p.v/19,0,1)
 const outward=sign*(Math.min(1,bend)*4.55+Math.max(0,bend-1)*1.45)*grip*(1+excess*.48-aid*.22)
 const input=p.spin?0:(p.steer*6.1*c.steer*(1-(c.drive==="FF"?.22:.08)*excess) + p.slip*5.2)*clamp(p.v/13,0,1)
 p.lateral=soft(p.lateral,input-outward-(dir?0:p.x*.42)*grip,(7.3-3.45*p.drift)*traction)
 p.x+=p.lateral*dt
 p.scrape=Math.max(0,p.scrape-dt)
 r.collision=Math.max(0,r.collision-dt)
 const edge=sideClearance(p,route)
 if(Math.abs(p.x)>edge){
  if(!p.scrape&&p.v>3){r.hits++;p.v*=route.data.city ? .50 : .70;r.collision=.24}
  p.scrape=.38;p.x=Math.sign(p.x)*(edge-.06);p.lateral=-Math.sign(p.x)*1.4;p.v*=1-.65*dt;p.slip*=.81
 }
 if(sign*p.slip>0&&Math.abs(k)>.003&&p.drift>.52&&Math.abs(p.slip)>.15&&!p.scrape){
  r.driftChain+=p.v*dt;r.driftDistance+=p.v*dt;r.comboTime=.78
 }else{r.comboTime=Math.max(0,r.comboTime-dt);if(!r.comboTime)r.driftChain=0}
 p.s+=p.v*dt*clamp(1+p.x*k-.024*Math.abs(p.slip),.90,1.1)
 if(r.rivals.length>1)drivePack(r,dt)
 else if(!ai.time){
  const bot=cars[ai.id],q=route.points[Math.floor(ai.s)+9],dif=p.s-ai.s
  rivalPace(r,ai,0,q.k,dt)
  const choice=clamp(q.k*105,-2.38,2.38)+.43*Math.sin(ai.s/46)
  let lane=mix(2.1,choice,clamp((ai.s-22)/60,0,1))
  if(Math.abs(dif)<12 && Math.abs(lane-p.x)<2.35)lane=p.x<0?2.45:-2.45
  ai.lateral=soft(ai.lateral,clamp((lane-ai.x)*1.66,-4,4),6)
  ai.x+=ai.lateral*dt
  ai.s+=ai.v*dt*(1+ai.x*q.k)
  // Check both cars again after advancing along the curve. A nudge from
  // the other car cannot push the outside bumper past the guardrail.
  const aiRoom=Math.min(4.1,sideClearance(ai,route)),playerRoom=sideClearance(p,route)
  ai.x=clamp(ai.x,-aiRoom,aiRoom)
  p.x=clamp(p.x,-playerRoom,playerRoom)
  // Shoulder rub and bumpers. Neither car can occupy the same lane through the other.
  const clearance=(c.length+bot.length)*.5,width=sideGap(p,ai)
  if(Math.abs(ai.s-p.s)<clearance && Math.abs(ai.x-p.x)<width){
   const d=Math.sign(ai.x-p.x)||1
   if(controls.stopped){
    // Keep the stopped car fixed and let the rival pass on the open side.
    ai.x=p.x+(p.x<0?width:-width)
   }else if(Math.abs(ai.s-p.s)>clearance-.68&&Math.abs(ai.x-p.x)<width-.35){
    const lead=p.s>ai.s?p:ai,trail=lead===p?ai:p
    trail.s=lead.s-clearance;trail.v=Math.min(trail.v,lead.v*.98)
   }else{
    const delta=(width-Math.abs(ai.x-p.x))*.5
    ai.x=clamp(ai.x+d*delta,-aiRoom,aiRoom);p.x=clamp(ai.x-d*width,-playerRoom,playerRoom)
    ai.x=p.x+d*width
    p.lateral*=.83;ai.lateral*=.83
   }
  }
  if(ai.s>=route.length)ai.time=r.elapsed-(ai.s-route.length)/Math.max(1,ai.v)
 }else coast(ai,route,dt)
 for(const car of r.field)rev(car,dt)
 if(r.turn<route.turns.length && route.turns[r.turn].end<p.s)r.turn++
 if(p.s>=route.length){
  p.time=r.elapsed-(p.s-route.length)/Math.max(1,p.v);r.done=true;r.won=position(r)===1
 }
}
export function clock(t){
 return Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0')+'.'+String(Math.floor(t*100)%100).padStart(2,'0')
}
