import {highlandRoutes,descent} from './genting.js'
// Distances are metres. Positive bends, steering and offsets all point to the right.
export const cars=[
 {name:'AE86',driver:'Trueno',brand:'Toyota',drive:'FR',color:'#f5f7ff',max:47,accel:8.8,steer:1.04,grip:1.05,slip:1,red:8250,sound:1},
 {name:'RX-7 FD',driver:'FD3S',brand:'Mazda',drive:'FR',color:'#ffb71e',max:52,accel:9.4,steer:.96,grip:.97,slip:1.08,red:7800,sound:1.25},
 {name:'RX-7 FC',driver:'FC3S',brand:'Mazda',drive:'FR',color:'#ff414d',max:49.5,accel:9,steer:1,grip:1.01,slip:.94,red:7800,sound:1.2},
 {name:'GT-R R34',driver:'Skyline',brand:'Nissan',drive:'AWD',color:'#347afa',max:56.5,accel:9.95,steer:.94,grip:.99,slip:.79,red:8100,sound:.8,six:true},
 {name:'Civic EK9',driver:'Type R',brand:'Honda',drive:'FF',color:'#fff5dc',max:46.5,accel:8.95,steer:1.09,grip:1.075,slip:.71,red:8550,sound:1.09},
 {name:'NSX NA1',driver:'NSX',brand:'Honda',drive:'MR',color:'#ff4425',max:54.5,accel:9.3,steer:1.025,grip:1.045,slip:.91,red:8200,sound:1.49},
 {name:'RX-7 FB',driver:'Savanna',brand:'Mazda',drive:'FR',color:'#27c2a1',max:47.8,accel:8.9,steer:1.06,grip:1.02,slip:1.13,red:7350,sound:1.33}
]
cars.forEach((c,i)=>{c.length=[4.22,4.34,4.34,4.58,4.08,4.44,4.24][i]})
export const tracks=[
 {name:'Akane Pass',jp:'茜峠',time:'Sunset',rank:'Easy',grade:.067,seed:37,pace:.951,
 bends:[[98,95,58],[70,110,-77],[80,90,50],[28,76,-56],[56,142,143],[49,92,-43],[61,105,-107],[38,88,64],[64,115,-76],[48,126,136],[68,80,-39],[45,100,-57],[75,88,45]]},
 {name:'Aoba Ridge',jp:'青葉丘',time:'Morning',rank:'Medium',grade:.084,seed:204,pace:.978,
 bends:[[90,86,-55],[46,78,69],[40,92,-84],[52,112,157],[26,85,-51],[40,115,-149],[44,84,73],[22,91,-45],[65,96,83],[28,87,-78],[32,122,159],[55,124,-152],[35,88,55],[29,82,-67],[46,110,91],[32,110,-110],[56,80,66],[32,100,-42]]},
 {name:'Tsuki Peak',jp:'月見岳',time:'Night',rank:'Hard',grade:.099,seed:718,pace:1.021,
 bends:[[87,76,53],[34,76,-72],[22,76,58],[28,82,-72],[45,97,157],[38,96,-163],[24,97,155],[53,89,-65],[35,80,74],[25,86,-93],[32,85,86],[66,109,-168],[29,90,110],[22,75,-64],[35,85,71],[32,100,-156],[39,95,164],[41,81,-72],[24,68,51],[33,89,-93],[27,83,79],[51,90,-67],[48,95,58]]},
 {name:'Momiji Pass',jp:'紅葉峠',time:'Autumn',rank:'Medium',grade:.081,seed:9041,pace:.98,
 bends:[[112,104,82],[42,88,-68],[45,83,70],[76,112,-155],[62,120,149],[34,85,-55],[41,90,64],[59,117,-156],[52,110,144],[65,101,-88],[46,90,75],[60,119,-131],[32,70,43],[30,82,-51],[80,117,146],[55,91,-56],[60,89,75],[60,123,-150],[83,99,65]]},
 {name:'Shio Coast',jp:'潮見岬',time:'Daylight',rank:'Easy',grade:.047,seed:4431,pace:.952,
 bends:[[185,114,-65],[64,119,83],[46,100,-50],[108,85,45],[84,110,-82],[30,94,67],[78,91,-40],[125,124,93],[90,121,-111],[39,95,59],[93,84,-35],[57,89,49],[158,95,-68],[53,88,47],[65,119,-42]]},
 {name:'Yuki Ridge',jp:'雪見岳',time:'Snow',rank:'Hard',grade:.103,seed:3842,pace:1.006,ice:true,
 bends:[[101,85,-58],[46,79,78],[43,94,-101],[53,106,146],[39,90,-72],[28,98,63],[38,108,-155],[38,105,151],[36,101,-153],[73,82,71],[25,77,-57],[36,95,102],[30,94,-127],[98,84,68],[27,78,-62],[60,88,71],[21,88,-85],[47,116,158],[55,113,-162],[48,81,52],[36,90,-82],[72,115,147],[37,114,-134],[64,89,86],[35,83,-51]]},
 ...highlandRoutes
]
export const clamp=(n,min,max)=>Math.min(max,Math.max(min,n))
const mix=(a,b,t)=>a+(b-a)*t
export function course(index){
 const data=tracks[index], k=[],turns=[]
 for(const [run,arc,degrees] of data.bends){
  for(let i=0;i<run;i++)k.push(0)
  const r=16, peak=degrees*Math.PI/180/(arc-r)
  turns.push({start:k.length,end:k.length+arc,peak,degrees})
  for(let i=0;i<arc;i++) k.push(peak*Math.min(1,(.5+i)/r,(arc-i-.5)/r))
 }
 const length=k.length+120,points=[]
 let x=0,y=0,z=0,h=0
 for(let i=0;i<=length+340;i++){
  const curve=k[i]||0,slope=data.sections?descent(data,i):data.grade+.022*Math.sin(i/51)+.014*Math.cos(i/29)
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
function vehicle(id,x){return {id,s:0,x,v:0,lateral:0,slip:0,steer:0,drift:0,scrape:0,gear:1,rpm:1150,lastShift:0,braking:false,time:0}}
export function raceState(id,opp,idx){
 return {p:vehicle(id,-2.1),ai:vehicle(opp,2.1),route:layouts[idx],track:idx,elapsed:0,hits:0,driftDistance:0,driftChain:0,comboTime:0,collision:0,done:false,turn:0}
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
function drive(a,c,limit,dt){
 let rate=c.accel*(1-.77*Math.pow(a.v/c.max,1.65))
 if(a.v>limit) rate=-Math.min(14,(a.v-limit)*4.7)
 a.braking=rate< -3
 a.v=clamp(a.v+dt*rate,0,c.max)
}
function rev(a,dt){
 const spec=cars[a.id],red=spec.red,gears=spec.six?[0,14,22,30,38,46,57]:[0,15,24,33,41.5,spec.max]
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
export function step(r,dir,drift,brake,dt){
 if(r.done)return
 r.elapsed+=dt
 const {p,ai,route}=r,c=cars[p.id],bot=cars[ai.id],k=route.points[Math.floor(p.s)].k,
 soft=(a,b,hz)=>mix(a,b,1-Math.exp(-hz*dt)),sign=Math.sign(k),bend=clamp(Math.abs(k)*78,0,1.6)
 p.steer=soft(p.steer,dir,dir?8.8:10.5)
 const ice=route.data.ice,traction=ice?(c.drive==="AWD"?.91:.79):1
 // A short brake release transfers load. Long braking never arms a slide.
 brake=brake||drift
 p.window=Math.max(0,(p.window||0)-dt)
 if(brake){p.held=(p.held||0)+dt;p.window=0}
 else if(p.held){p.window=p.held<=.24?.32:0;p.held=0}
 const load=clamp((p.v-12)/19,0,1.2), loose=c.slip/traction
 const spinning=p.spin>0
 if(spinning){
  p.spin=Math.max(0,p.spin-dt)
  p.spinYaw=p.spinDir*2*Math.PI*(1-p.spin/.82)
  p.slip=0;p.window=0
 }else{
  p.spinYaw=0
  if(p.window&&dir&&load>.12&&!p.scrape){
   p.slip+=dir*(.16+.24*load)*loose
   p.window=0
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
 if(brake||p.spin)p.v=Math.max(0,p.v-dt*(p.spin?7:20*traction))
 else drive(p,c,Math.min(c.max,limit+4+aid*2),dt)
 p.v=Math.max(0,p.v-dt*(angle*(3-2.5*aid)+Math.max(0,angle-.5)*25+excess*2))
 p.braking=brake||!!p.spin||p.braking
 const grip=clamp(p.v/19,0,1)
 const outward=sign*(Math.min(1,bend)*4.55+Math.max(0,bend-1)*1.45)*grip*(1+excess*.48-aid*.22)
 const input=p.spin?0:(p.steer*6.1*c.steer*(1-(c.drive==="FF"?.22:.08)*excess) + p.slip*5.2)*clamp(p.v/13,0,1)
 p.lateral=soft(p.lateral,input-outward-(dir?0:p.x*.42)*grip,(7.3-3.45*p.drift)*traction)
 p.x+=p.lateral*dt
 p.scrape=Math.max(0,p.scrape-dt)
 r.collision=Math.max(0,r.collision-dt)
 if(Math.abs(p.x)>4.18){
  if(!p.scrape&&p.v>3){r.hits++;p.v*=.70;r.collision=.24}
  p.scrape=.38;p.x=Math.sign(p.x)*4.12;p.lateral=-Math.sign(p.x)*1.4;p.v*=1-.65*dt;p.slip*=.81
 }
 if(sign*p.slip>0&&p.drift>.52&&Math.abs(p.slip)>.15&&!p.scrape&&Math.abs(k)>.003){
  r.driftChain+=p.v*dt;r.driftDistance+=p.v*dt;r.comboTime=.78
 }else{r.comboTime=Math.max(0,r.comboTime-dt);if(!r.comboTime)r.driftChain=0}
 p.s+=p.v*dt*clamp(1+p.x*k-.024*Math.abs(p.slip),.90,1.1)
 if(!ai.time){
  const q=route.points[Math.floor(ai.s)+9],dif=p.s-ai.s
  let pace=route.data.pace+clamp(dif*.0022,-.113,.155)
  const top=speedLimit(r,ai,1.1)*pace
  drive(ai,{...bot,accel:bot.accel*(.98+clamp(dif*.005,-.20,.09))},top,dt)
  const choice=clamp(q.k*105,-2.38,2.38)+.43*Math.sin(ai.s/46)
  let lane=mix(2.1,choice,clamp((ai.s-22)/60,0,1))
  if(Math.abs(dif)<12 && Math.abs(lane-p.x)<2.35)lane=p.x<0?2.45:-2.45
  ai.lateral=soft(ai.lateral,clamp((lane-ai.x)*1.66,-4,4),6)
  ai.x+=ai.lateral*dt
  ai.slip=soft(ai.slip,clamp(q.k*12,-.41,.41),5)
  ai.drift=clamp((Math.abs(ai.slip)-.14)*5,0,1)
  ai.s+=ai.v*dt*(1+ai.x*q.k)
  // Shoulder rub and bumpers. Neither car can occupy the same lane through the other.
  const clearance=(c.length+bot.length)*.5
  if(Math.abs(ai.s-p.s)<clearance && Math.abs(ai.x-p.x)<1.95){
   const d=Math.sign(ai.x-p.x)||1
   if(Math.abs(ai.s-p.s)>clearance-.68&&Math.abs(ai.x-p.x)<1.60){
    const lead=p.s>ai.s?p:ai,trail=lead===p?ai:p
    trail.s=lead.s-clearance;trail.v=Math.min(trail.v,lead.v*.98)
   }else{
    const delta=(1.95-Math.abs(ai.x-p.x))*.5
    ai.x=clamp(ai.x+d*delta,-4.1,4.1);p.x=clamp(ai.x-d*1.95,-4.16,4.16)
    p.lateral*=.83;ai.lateral*=.83
   }
  }
  if(ai.s>=route.length)ai.time=r.elapsed-(ai.s-route.length)/Math.max(1,ai.v)
 }else{ai.s=Math.min(route.length+165,ai.s+ai.v*dt);ai.v=Math.max(0,ai.v-dt*6)}
 rev(p,dt);rev(ai,dt)
 if(r.turn<route.turns.length && route.turns[r.turn].end<p.s)r.turn++
 if(p.s>=route.length){
  p.time=r.elapsed-(p.s-route.length)/Math.max(1,p.v);r.done=true;r.won=!ai.time||p.time<ai.time
 }
}
export function clock(t){
 return Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0')+'.'+String(Math.floor(t*100)%100).padStart(2,'0')
}
