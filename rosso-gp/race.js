import {LEN,WIDTH,WALL,wrap,delta,dry,wet,point,clamp,mix,ease,zone,pitIn,pitBox,pitOut} from './track.js'
import {startingGrid} from './grid.js'
export const gears=[91,133,178,211,249,283,312,351]
export function driveTrain(v) {
  const i=gears.findIndex(x=>x>v),base=i?gears[i-1]:0
  return {gear:i+1,rpm:mix(i?9.3:4,12.9,(v-base)/(gears[i]-base))}
}
const approach=(a,b,v)=>a+clamp(b-a,-v,v)
export class Race{
 constructor(rain=false,laps=3,number=16){
  this.rain=rain;this.laps=laps;this.end=laps*LEN
  this.cars=startingGrid(number).map((driver,i)=>({...driver,id:i,s:-6-i*8,x:(i%2?1:-1)*2.65,v:0,vx:0,
    pace:1.005-.004*i+Math.sin(i*17)*.015,ax:1+Math.sin(i*74)*.048,lock:0,aim:0,lane:i%2?2.65:-2.65,finish:0,braking:false}))
  this.p=this.cars[9]
  this.time=0;this.lapStart=0;this.times=[];this.position=10;this.best=0;this.finished=false
  this.spin=0;this.spinYaw=0;this.spinSign=1;this.steer=0;this.slip=0;this.damage=0;this.chassis=0
  this.tyre='Soft';this.next='Soft';this.wear=0;this.armed=false;this.drs=false;this.area=0
  this.box=false;this.pit='';this.pitAt=0;this.stop=0;this.stops=0;this.pitDelta=0
  this.flash=0;this.wall=false;this.bumps=0;this.sparks=false;this.events=[];this.pass=0
  this.aiThink=0;this.place={}
 }
 get lap(){return clamp(1+Math.floor(this.p.s/LEN),1,this.laps)}
 get stamp(){return Math.max(0,this.time-this.lapStart)}
 get local(){return wrap(this.p.s)}
 get toPit(){return Math.max(0,Math.ceil(this.pitAt-this.p.s))}
 requestPit(){
   if(this.pit)return
   if(this.box){if(this.damage===100)return;this.box=false;this.events.push('cancel');return}
   const at=this.p.s+wrap(pitIn-this.p.s)
   if(at>this.end || (at>=this.end-250 && this.p.s>this.end-250))return
   this.box=true;this.pitAt=at;this.events.push('box')
 }
 toggleBoost(){
   if(this.pit||this.spin)return
   this.armed=!this.armed;this.drs=false
 }
 impact(side,strong){
   if(this.spin>0||this.pit)return
   this.bumps++;this.damage=Math.min(100,this.damage+5)
   this.flash=.38;this.p.v*=strong?.57:.84
   this.p.vx=-side*(strong?5.8:3.9);this.steer=0
   this.armed=this.drs=false
   if(strong){this.spin=1.55;this.spinSign=side;this.sparks=false;this.events.push('spin')}else this.events.push('hit')
   if(this.damage===100&&!this.box)this.requestPit()
 }
 think(){
  // Predict closing time before picking a lane. A spinning car occupies extra width.
  const p=this.p
  for(const c of this.cars){
    if(c===p)continue
    const loc=wrap(c.s),curve=point(c.s+15,0,this.place).k
    const line=this.time<4?c.lane:clamp(curve*103,-2.15,2.15)+Math.sin(c.id*1.6+this.time*.29)*.7
    let lead,space=Infinity,passX=0,room=0
    for(const b of this.cars){
      if(b===c||b===p&&this.pit&&p.x>10)continue
      const gap=delta(b.s-c.s),closing=(c.v-b.v)/3.6
      if(gap<0||gap>=space||gap>Math.max(b===p?42:26,closing*1.55+12))continue
      const predict=clamp(gap/Math.max(4,closing),0,1.05)
      const x=b.x+clamp(b.vx*predict,-2.35,2.35)
      const clearance=b===p?(this.spin?4.45:3.22):2.66
      if((Math.abs(b.x-c.x)<clearance||Math.abs(x-c.x)<clearance)&&
         (closing>-.65||gap<10||b===p&&closing>-3)){
        lead=b;space=gap;room=clearance;passX=x
      }
    }
    c.lock=Math.max(0,c.lock-.1)
    let limit=Infinity
    if(lead){
      const closing=(c.v-lead.v)/3.6
      let best=Infinity,target
      for(const dir of [-1,1]){
        const lane=passX+dir*(room+.43)
        if(Math.abs(lane)>6.5)continue
        let cost=Math.abs(lane-c.x)*.7+Math.abs(lane-line)*.27+Math.abs(lane-c.lane)*(c.lock?2.2:.12)
        for(const b of this.cars){
          if(b===c||b===lead)continue
          const d=delta(b.s-c.s),future=d+(b.v-c.v)*.27
          if(Math.min(d,future)>24||Math.max(d,future)<-12)continue
          const x=b.x+clamp(b.vx*.55,-1.6,1.6)
          if((x-c.x)*(x-lane)<0||Math.abs(x-lane)<(b===p?3.45:2.53)){
            if(Math.min(Math.abs(d),Math.abs(future))<10||d*future<=0){cost=Infinity;break}
            cost+=8
          }
        }
        if(cost<best){best=cost;target=lane}
      }
      if(target!==undefined){
        c.lane=target;c.lock=lead===p?1.65:1.1
      }
      // Yield before contact if neither lane is clear or the car cannot move over in time.
      const lateral=Math.max(0,room-Math.abs(c.x-passX))
      const seconds=.39+lateral/5.3
      if(target===undefined||space<7+Math.max(0,closing)*seconds||space<10){
        limit=Math.max(0,lead.v+clamp((space-8)*(target===undefined?2.1:1.65),-35,110))
      }
    }else if(!c.lock)c.lane=line
    // Leave a corridor for the player closing rapidly from behind. Hold the
    // chosen side until the pass clears, unless another car is already there.
    const fromPlayer=delta(c.s-p.s),gain=(p.v-c.v)/3.6
    if(!this.pit&&!this.spin&&fromPlayer>4.5&&fromPlayer<Math.min(43,10+gain*1.6)&&gain>2){
      const x=p.x+clamp(p.vx*.5,-1.75,1.75)
      if(Math.abs(c.x-x)<3.2){
       let side=Math.abs(c.x-x)<.4?(c.id%2?1:-1):Math.sign(c.x-x)
       if(Math.abs(x+side*3.35)>6.35)side*=-1
       const target=clamp(x+side*3.35,-6.4,6.4)
       let free=true
       for(const b of this.cars){
         if(b===p||b===c||Math.abs(delta(b.s-c.s))>14)continue
         if(Math.abs(b.x-target)<2.7||(b.x-c.x)*(b.x-target)<0){free=false;break}
       }
       if(free){c.lane=target;c.lock=1.22}
      }
    }
    let lo=-6.6,hi=6.6
    for(const b of this.cars){
      if(b===c||b===p&&this.pit&&p.x>10)continue
      const d=delta(b.s-c.s)
      if(Math.abs(d)>(b===p?13:8.5))continue
      const room=b===p?(this.spin?4.5:3.1):2.55
      const x=b.x+clamp(b.vx*.32,-1.45,1.45)
      if(b.x<c.x)lo=Math.max(lo,x+room)
      else hi=Math.min(hi,x-room)
    }
    if(lo<=hi)c.lane=clamp(c.lane,lo,hi)
    else{c.lane=clamp((lo+hi)/2,-6.6,6.6)}
    // Resolve overlapping avoidance requests without creating a circular queue.
    c.aim=Math.min((this.rain?wet:dry)[(loc+4|0)%LEN]*c.pace,(this.rain?282:312)*c.pace,Math.max(lead===p?0:57,limit))
  }
 }
 bots(dt){
  this.aiThink-=dt
  if(this.aiThink<=0){this.aiThink+=.1;this.think()}
  for(let c of this.cars){
   if(c===this.p)continue
   let target=this.time<(c.id%4)*.044?0:c.aim
   const a=(c.v<110?35:c.v<205?27:c.v<270?19:9)*c.ax*(this.rain?.82:1)
   c.braking=c.v>target+1
   c.v=approach(c.v,target,dt*(c.v>target?(this.rain?65:88):a))
   c.vx=approach(c.vx,clamp((c.lane-c.x)*3.12,-5.8,5.8),dt*18)
   c.x+=c.vx*dt;c.s+=c.v*dt/3.6
   if(!c.finish&&c.s>=this.end)c.finish=this.time
  }
  // Resolve the residual overlap between two opponents on the fixed step.
  for(let i=0;i<this.cars.length;i++)for(let j=i+1;j<this.cars.length;j++){
    const a=this.cars[i],b=this.cars[j]
    if(a===this.p||b===this.p)continue
    const dx=b.x-a.x
    if(Math.abs(dx)>=2.18)continue
    const ds=delta(b.s-a.s)
    if(Math.abs(ds)>=5.12)continue
    if(Math.abs(ds)>4.55&&Math.abs(dx)<1.76){
      const back=ds>0?a:b,front=ds>0?b:a
      back.v=Math.min(back.v,front.v)
      if(!back.finish)back.s-=Math.min(5.12-Math.abs(ds),back.v*dt/3.6)
    }else{
      const shift=(2.18-Math.abs(dx))*.51*(dx<0?-1:1)
      b.x=clamp(b.x+shift,-7,7);a.x=clamp(a.x-shift,-7,7)
    }
  }
 }
 service(dt){
  const p=this.p, q=p.s-this.pitAt, bay=pitBox-pitIn,exit=LEN-pitIn+pitOut
  this.pitDelta=q;this.drs=this.armed=false;this.steer=0;this.slip=0;p.vx=0;this.sparks=false
  if(this.pit==='stop'){
    this.stop-=dt
    if(this.stop<=1e-8){
     this.wear=0;this.tyre=this.next;this.damage=0;this.pit='exit';this.stops++;this.events.push('done')
    }
    return
  }
  const tv=q<bay-.01?Math.min(80,Math.sqrt(Math.max(0,bay-q)*2*9)*3.6):q>exit-36?125:80
  p.v=approach(p.v,tv,dt*(p.v>tv?88:33))
  p.x=mix(this.pitX,14.3,ease(q/47))+2.6*ease((q-bay+25)/25)*ease((bay+20-q)/20)
  if(q>exit-58)p.x=mix(14.3,4,ease((q-exit+58)/58))
  p.s+=p.v*dt/3.6
  if(this.pit==='entry'&&p.s>=this.pitAt+bay-.01){
    p.s=this.pitAt+bay;p.x=16.9;p.v=0;this.stop=2.2;this.pit='stop';this.events.push('service')
  }
  if(q>=exit){this.pit='';this.box=false;this.events.push('exit')}
 }
 driver(dt,input){
  const p=this.p,loc=this.local,m=this.rain,here=point(loc,0,this.place),v=p.v
  const steer=input.steer||0,brake=input.brake
  this.area=p.s<0?0:zone(loc)
  if((this.drs&&!this.area)||brake){this.armed=false;this.drs=false}
  if(this.armed&&this.area&&!this.drs&&!this.spin){this.drs=true;this.events.push('drs')}
  this.wear=Math.min(1,this.wear+v/3.6*dt/(LEN*(this.tyre==='Hard'?6.5:3.45))*(1+.2*Math.abs(steer)))
  const grip=(this.tyre==='Soft'?1.018:.982)*(1-.18*Math.max(0,this.wear-.61)/.39)
  // Auto throttle only. Speed envelopes belong to the AI and the braking cue.
  let limit=(this.drs?350:m?296:315)*(1-this.damage*.0035)
  if(this.damage>=100)limit=Math.min(120,limit)
  const pending=this.box&&this.toPit<155
  if(pending)limit=Math.min(limit,Math.sqrt(80*80+Math.max(0,this.toPit-3)*2*21*12.96))
  p.braking=brake||v>limit+4
  const accel=(v<100?37:v<197?29:v<260?20:v<300?15:8.2)+(this.drs?16:0)
  p.v=approach(v,brake||this.spin?0:limit,dt*(this.spin?38:brake?(m?72:105):v>limit?(m?66:92):accel*(m?.83:1)*grip))
  if(this.spin>0){
    this.spin=Math.max(0,this.spin-dt)
    this.spinYaw=this.spin?this.spinSign*6.283185*ease(1-this.spin/1.55):0
    p.x=clamp(p.x+p.vx*dt,-9,9);p.vx*=Math.exp(-1.32*dt)
    p.s+=p.v*dt/6;this.sparks=false;return
  }
  this.steer=mix(this.steer,steer,1-Math.exp(-dt*(m?6.8:11)))
  // Lateral inertia in the local road frame. No target lane or lateral
  // position feedback. On a bend the driver has to counter the outward load.
  const lat=here.k*(v/3.6)**2
  const force=-clamp(lat*(m?.283:.216),-18,18)
  const authority=(m?9.5:10.6)*grip*clamp(v/58,0,1)
  let desired=this.steer*authority+force
  if(pending)desired=clamp((4-p.x)*2,-7,7)
  if(this.wall&&Math.abs(p.x)>8.35&&Math.sign(desired)===Math.sign(p.x))desired=0
  p.vx=mix(p.vx,desired,1-Math.exp(-dt*(m?3.95:8.7)*grip))
  p.x+=p.vx*dt
  p.s+=p.v*dt/3.6*clamp(1+here.k*p.x*.44,.90,1.1)
  this.slip=clamp((desired-p.vx)/12+force*.085,-1,1)
  this.sparks=p.v>200&&(Math.abs(lat)>6.5||Math.abs(this.steer)>.55)
  if(Math.abs(p.x)>WIDTH+.25&&p.v>35)p.v=Math.max(35,p.v-dt*78)
  if(Math.abs(p.x)>=WALL){
    let side=Math.sign(p.x);p.x=side*(WALL-.1)
    if(!this.wall)this.impact(side,(Math.abs(here.k)>.0032&&p.v>(m?59:68)&&Math.abs(p.vx)>3.3)||(Math.abs(p.vx)>8.6&&p.v>228))
    this.wall=true
  }
  if(Math.abs(p.x)<8.4)this.wall=false
  for(const c of this.cars){
    if(c===p)continue
    let d=delta(c.s-p.s),x=c.x-p.x
    if(c.touch){if(Math.abs(d)>7.25||Math.abs(x)>2.38)c.touch=false;else continue}
    if(Math.abs(d)<4.7&&Math.abs(x)<1.95&&!this.spin){
      let side=x>0?1:-1
      c.touch=true
      if(Math.abs(d)<3.55||Math.abs(x)>1.45){
        p.x=clamp(p.x-side*(2-Math.abs(x))*.63,-WALL,WALL)
        c.x=clamp(c.x+side*.57,-7,7)
      }else if(d>0){
        p.s=Math.max(Math.floor(p.s/LEN)*LEN,p.s+d-4.75)
        p.v=Math.min(p.v,c.v+10)
      }else{c.s+=-4.75-d;c.v=Math.min(c.v,p.v*.9)}
      this.impact(side,Math.abs(p.v-c.v)>115&&Math.abs(here.k)>.003)
    }
  }
 }
 step(dt,input={}){
   if(this.finished)return
   this.time+=dt;this.flash=Math.max(0,this.flash-dt);this.bots(dt)
   const prev=this.p.s
   if(this.box&&!this.pit&&prev>=this.pitAt){
     this.pit='entry';this.p.v=Math.min(80,this.p.v);this.pitX=this.p.x;this.spin=this.spinYaw=0;this.wall=false;this.events.push('entry')
   }
   if(this.pit)this.service(dt);else this.driver(dt,input)
   if(this.p.v<=200)this.sparks=false
   if(prev<0&&this.p.s>=0)this.lapStart=this.time
   else if(Math.floor(prev/LEN)<Math.floor(this.p.s/LEN)&&this.p.s>0){
     this.times.push(this.stamp);this.best=Math.min(...this.times);this.lapStart=this.time;this.events.push('lap')
   }
   let pos=1
   for(let c of this.cars)if(c!==this.p&&(c.finish||c.s>this.p.s))pos++
   if(this.drs&&pos<this.position)this.pass+=this.position-pos
   this.position=pos
   if(this.p.s>=this.end){this.p.finish=this.time;this.finished=true;this.events.push('finish')}
 }
}



