import {LEN,WIDTH,WALL,wrap,delta,dry,wet,point,clamp,mix,ease,zone,pitIn,pitBox,pitOut} from './track.js'
const grid=[['VEX',0x1849c7],['NVA',0xff8316],['AUR',0x00d5bd],['RSC',0xdc1019],['SOL',0xe79220],['JET',0x1148ad],['VLT',0x15ac93],['ORI',0xedf2f7],['AZR',0x138afa],['YOU',0xee0616],['STR',0x149380],['ION',0xba6def],['KAI',0x89e629],['SKY',0x147cf1],['RAY',0xff5a99],['BLZ',0xe6eaed],['EVO',0x2050dd],['LYN',0xee9911],['FOX',0xff509f],['ZEN',0x75da28]]
export const gears=[91,133,178,211,249,283,312,351]
export function driveTrain(v) {
  const i=gears.findIndex(x=>x>v),base=i?gears[i-1]:0
  return {gear:i+1,rpm:mix(i?9.3:4,12.9,(v-base)/(gears[i]-base))}
}
const approach=(a,b,v)=>a+clamp(b-a,-v,v)
export class Race{
 constructor(rain=false,laps=3){
  this.rain=rain;this.laps=laps;this.end=laps*LEN
  this.cars=grid.map(([name,color],i)=>({name,id:i,color,s:-6-i*8,x:(i%2?1:-1)*2.65,v:0,vx:0,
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
  const cars=this.cars,p=this.p
  for(const c of cars){
    if(c===p)continue
    c.block=999
    const loc=wrap(c.s),curve=point(c.s+15,0,this.place).k
    const line=clamp(curve*103,-2.15,2.15)+Math.sin(c.id*1.6+this.time*.29)*.7
    let lead,space=52,canL=true,canR=true
    for(const b of cars){
      if(b===c||(b===p&&(this.pit||this.spin)))continue
      let gap=delta(b.s-c.s),dx=b.x-c.x
      if(gap>0&&gap<space&&Math.abs(dx)<2.45){lead=b;space=gap}
      if(gap>-13&&gap<21){if(dx<0&&dx>-5.5)canL=false;if(dx>=0&&dx<5.5)canR=false}
    }
    c.lock=Math.max(0,c.lock-.125)
    if(lead&&space<29&&(lead.v<c.v+4||space<11)){
      if(!c.lock&&Math.abs(curve)<.018){
        const dir=(canL&&c.x> -3.4&&(!canR||c.x>0))?-1:canR&&c.x<3.4?1:0
        if(dir){c.lane=clamp(lead.x+dir*3.15,-5,5);c.lock=1.5}
      }
      c.block=lead.v+Math.max(-16,(space-7)*2.2)
    }else if(c.lock===0&&this.time>5)c.lane=line
    // Don't close a door occupied by a car alongside.
    for(const b of cars){
      if(b===c||(b===p&&(this.pit||this.spin))||Math.abs(delta(c.s-b.s))>7.5)continue
      let side=c.x>b.x?1:-1
      if((c.lane-b.x)*side<2.64)c.lane=clamp(b.x+side*2.72,-5.85,5.85)
    }
    c.aim=Math.min((this.rain?wet:dry)[(loc+4|0)%LEN]*c.pace,(this.rain?282:312)*c.pace,c.block)
  }
 }
 bots(dt){
  this.aiThink-=dt
  if(this.aiThink<=0){this.aiThink+=.125;this.think()}
  for(let c of this.cars){
   if(c===this.p)continue
   let target=this.time<(c.id%4)*.044?0:c.aim
   const a=(c.v<110?35:c.v<205?27:c.v<270?19:9)*c.ax*(this.rain?.82:1)
   c.braking=c.v>target+1
   c.v=approach(c.v,target,dt*(c.v>target?(this.rain?65:88):a))
   c.vx=approach(c.vx,clamp((c.lane-c.x)*2.65,-4.6,4.6),dt*13)
   c.x+=c.vx*dt;c.s+=c.v*dt/3.6
   if(!c.finish&&c.s>=this.end)c.finish=this.time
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
  this.area=zone(loc)
  if((this.drs&&!this.area)||brake){this.armed=false;this.drs=false}
  if(this.armed&&this.area&&!this.drs&&!this.spin){this.drs=true;this.events.push('drs')}
  this.wear=Math.min(1,this.wear+v/3.6*dt/(LEN*(this.tyre==='Hard'?6.5:3.45))*(1+.2*Math.abs(steer)))
  const grip=(this.tyre==='Soft'?1.018:.982)*(1-.18*Math.max(0,this.wear-.61)/.39)
  const profile=(m?wet:dry)[(loc+3|0)%LEN]
  let limit=Math.min(profile*grip,this.drs?350:m?296:315)*(1-this.damage*.0035)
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
  const lat=here.k*(v/3.6)**2
  let force=-clamp(lat/32,-1.7,1.7)*(m?3.15:1.5)
  let restoring=clamp(-p.x*.39,-2.1,2.1)
  let desired=(this.steer*(9.6+v*.007)+force+restoring*(1-Math.abs(this.steer)))*clamp(v/54,0,1)
  // Aim for a clear parallel lane while the rear wing is open. Manual inputs always take priority.
  if(this.drs&&!steer){
    if(!this.passTarget||delta(this.passTarget.s-p.s)<-8||delta(this.passTarget.s-p.s)>57){
     this.passTarget=null
     let best=50
     for(let c of this.cars){
       let d=delta(c.s-p.s)
       if(c!==p&&d>0&&d<best&&Math.abs(c.x-p.x)<2.6){this.passTarget=c;best=d}
     }
     if(this.passTarget){
       let target=this.passTarget,side=p.x<target.x?-1:1
       if(Math.abs(target.x)>3.2)side=-Math.sign(target.x)
       for(let c of this.cars)if(c!==target&&c!==p&&Math.abs(delta(c.s-target.s))<15&&Math.abs(c.x-target.x-side*3.3)<2.6)side=-side
       this.passSide=side
     }
    }
    if(this.passTarget)desired=clamp((clamp(this.passTarget.x+this.passSide*3.45,-6.35,6.35)-p.x)*2.7,-7,7)
  }else this.passTarget=null
  if(pending)desired=clamp((4-p.x)*2,-7,7)
  if(this.wall&&Math.abs(p.x)>8.35&&Math.sign(desired)===Math.sign(p.x))desired=0
  p.vx=mix(p.vx,desired,1-Math.exp(-dt*(m?3.55:8)*grip))
  p.x+=p.vx*dt
  p.s+=p.v*dt/3.6*clamp(1+here.k*p.x*.44,.90,1.1)
  this.slip=clamp((desired-p.vx)/12+force*.085,-1,1)
  this.sparks=p.v>200&&(Math.abs(lat)>6.5||Math.abs(this.steer)>.55)
  if(Math.abs(p.x)>WIDTH+.25)p.v=Math.max(0,p.v-dt*54)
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
