// APEX-20. Rendering reads the previous and current fixed-step poses.
// Physics never reads the graphics preset or the display clock.
export const STEP=1/90,MAX_STEPS=9
export class RaceClock{
 remainder=0
 tick(dt,race,input){
  this.remainder+=Math.min(STEP*MAX_STEPS,Math.max(0,dt))
  let n=0
  while(this.remainder+1e-12>=STEP&&n++<MAX_STEPS){
   race.step(STEP,input);this.remainder-=STEP
  }
  this.remainder=Math.max(0,this.remainder)
  return this.remainder/STEP
 }
}
export class Quality{
 level=2
 mean=1/50
 bad=0
 good=0
 stalls=0
 wait=0
 update(dt){
  if(dt<=0||!Number.isFinite(dt))return false
  // Ignore an isolated stall, but still reduce resolution if very slow
  // frames persist on software renderers.
  this.stalls=dt>.36?this.stalls+1:0
  if(this.stalls===1)return false
  dt=Math.min(.25,dt)
  this.mean+=.09*(dt-this.mean)
  if(this.wait>0){this.wait-=dt;return false}
  this.bad=this.mean>.035?this.bad+dt:Math.max(0,this.bad-dt)
  this.good=this.mean<.0205?this.good+dt:0
  if(this.bad>.55&&this.level>0)this.level--
  else if(this.good>4.5&&this.level<3)this.level++
  else return false
  this.wait=1.4;this.bad=this.good=0
  return true
 }
 get density(){return [.75,.88,1.05,1.25][this.level]}
 get effects(){return [.42,.65,.86,1][this.level]}
 get near(){return [126,168,215,254][this.level]}
}
// Hold each transition until the camera has crossed the return threshold.
export function lod(old,distance,level=2){
 const close=8+level*4,medium=57+level*12
 if(distance<close+(old===0?4:0))return 0
 if(distance<medium+(old<2?11:0))return 1
 return 2
}
// Position bins wrap at the start/finish line. Reuse all lists and bucket arrays.
export class Traffic{
 constructor(length){
  const size=Math.floor(length/32)
  this.ratio=size/length
  this.bins=Array.from({length:size},()=>[])
  this.list=[]
 }
 rebuild(cars){
  for(const bin of this.bins)bin.length=0
  for(const car of cars){
   const n=this.bins.length
   car.bin=((Math.floor(car.s*this.ratio)%n)+n)%n
   this.bins[car.bin].push(car)
  }
 }
 around(c,reach=1){
  const bins=this.bins,n=bins.length,out=this.list
  out.length=0
  for(let j=-reach;j<=reach;j++){
   const bucket=bins[(c.bin+n+j)%n]
   for(let k=0;k<bucket.length;k++)if(bucket[k]!==c)out.push(bucket[k])
  }
  return out
 }
}
