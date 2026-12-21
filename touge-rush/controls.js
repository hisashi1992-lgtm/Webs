// Input edges run on the browser clock, even if both arrive between two frames.
// The brake pulse and drift motion run in simulation seconds.
export const HOLD_MS=320, TURN_MS=650, DRIFT_SPEED=8
// Check entry speed before the brake pulse. Allow a slower slide after it.
const MIN_SLIDE=4
export class DriveControls{
 constructor(){this.reset()}
 reset(){
  this.dir=0
  this.downAt=null
  this.pulse=0
  this.braking=false
  this.stopped=false
  this.pendingStop=false
  this.canDrift=false
  this.readyUntil=0
  this.slide=0
  this.kick=0
  this.grace=0
 }
 set(dir,brake,speed,now,cancelled=false){
  if(brake&&this.downAt===null){
   this.reset()
   this.downAt=now
   this.pulse=.16
   this.canDrift=speed>=DRIFT_SPEED
  }else if(!brake&&this.downAt!==null){
   const held=now-this.downAt>=HOLD_MS||this.stopped
   this.downAt=null
   if(held||cancelled||speed<=0)this.pulse=0
   if(held&&!this.stopped&&!cancelled&&speed>0)this.pendingStop=true
   if(!held&&!cancelled&&this.canDrift&&speed>MIN_SLIDE)this.readyUntil=now+TURN_MS
   this.stopped=false
  }
  this.dir=dir
  if(cancelled){
   this.readyUntil=0
   this.slide=0
  }else if(dir&&this.readyUntil>now&&speed>MIN_SLIDE){
   this.readyUntil=0
   this.slide=dir
   this.kick=.19
   this.grace=.36
  }
 }
 tick(dt,now,speed){
  this.stopped=this.pendingStop||(this.downAt!==null&&now-this.downAt>=HOLD_MS)
  this.pendingStop=false
  this.braking=this.stopped||this.downAt!==null||this.pulse>0
  this.pulse=Math.max(0,this.pulse-dt)
  if(now>=this.readyUntil||speed<=MIN_SLIDE)this.readyUntil=0
  if(!this.slide)return
  // Allow a quick change of direction without a second brake tap.
  this.kick=Math.max(0,this.kick-dt)
  this.grace-=dt
  if(this.dir){
   if(this.dir!==this.slide){this.slide=this.dir;this.kick=.16}
   this.grace=Math.max(.23,this.grace)
  }
  if(this.grace<=0||speed<=MIN_SLIDE||this.stopped)this.slide=0
 }
}
