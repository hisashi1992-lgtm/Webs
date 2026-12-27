// Capture short taps even when press and release fall between frames.
export const HOLD_MS=240, TURN_MS=320, DRIFT_SPEED=15
export class DriveControls{
 constructor(){this.reset()}
 reset(){
  this.dir=0
  this.downAt=null
  this.readyUntil=this.slide=0
  this.stopped=this.braking=false
 }
 set(dir,brake,speed,now,cancelled=false){
  this.dir=dir
  if(cancelled){this.readyUntil=this.slide=0}
  if(brake&&this.downAt===null){
   this.downAt=now
   this.readyUntil=this.slide=0
  }else if(!brake&&this.downAt!==null){
   if(!cancelled&&now-this.downAt<=HOLD_MS&&speed>=DRIFT_SPEED)this.readyUntil=now+TURN_MS
   this.downAt=null
  }
  if(dir&&now<this.readyUntil){this.slide=dir;this.readyUntil=0}
 }
 tick(dt,now,speed){
  this.braking=this.downAt!==null
  this.stopped=this.braking&&speed<=0
  if(now>=this.readyUntil||speed<DRIFT_SPEED)this.readyUntil=0
 }
}
