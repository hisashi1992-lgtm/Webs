import {delta,WIDTH,clamp} from './track.js'
import {driveTrain} from './race.js'
export class Sound{
 constructor(){this.enabled=true;this.level=.73;this.muted=true;this.lastGear=1}
 start(){
  if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});return}
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  let c=this.ctx=new Audio({latencyHint:'interactive'})
  this.mix=c.createGain();this.mix.gain.value=0
  let comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4
  this.mix.connect(comp);comp.connect(c.destination)
  this.motor=c.createGain();this.motor.gain.value=0
  this.filter=c.createBiquadFilter();this.filter.frequency.value=2300;this.filter.Q.value=.71
  this.motor.connect(this.filter);this.filter.connect(this.mix)
  const waves=(parts)=>{
   let o=c.createOscillator(),a=Float32Array.from(parts)
   o.setPeriodicWave(c.createPeriodicWave(new Float32Array(a.length),a));o.connect(this.motor);o.start();return o
  }
  this.a=waves([0,.6,.21,1,.28,.18,.6,.15,.19,.34,.21,.13,.19,.093,.13,.16,.07,.022,.052])
  this.b=waves([0,1,.13,.6,.09,.24,.25,.09,.035,.11])
  this.c=waves([0,.3,.051,.088,.087,.035,.1])
  const buffer=c.createBuffer(1,c.sampleRate*2,c.sampleRate)
  const data=buffer.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  this.noise=(freq,Q=1)=>{
   const n=c.createBufferSource();n.buffer=buffer;n.loop=true
   const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=Q
   const g=c.createGain();g.gain.value=0;n.connect(f);f.connect(g);g.connect(this.mix);n.start();return g.gain
  }
  this.kerb=this.noise(112,3.3)
  // Only the nearest two opponents get voices, regardless of field size.
  this.rivals=[-1,1].map(()=>{
    const voice=c.createOscillator(),gain=c.createGain(),pan=c.createStereoPanner?.()
    voice.type='triangle';voice.frequency.value=135;gain.gain.value=0
    voice.connect(gain)
    if(pan){gain.connect(pan);pan.connect(this.mix)}else gain.connect(this.mix)
    voice.start()
    return {voice,gain,pan}
  })
  this.wind=this.noise(858,.5);this.slide=this.noise(1880,4);this.bang=this.noise(176,.9);this.hiss=this.noise(5400,1)
  this.hum=c.createOscillator();this.hum.frequency.value=972;this.skid=c.createGain()
  this.skid.gain.value=0;this.hum.connect(this.skid);this.skid.connect(this.mix);this.hum.start()
  this.ctx.resume().catch(()=>{})
 }
 tone(f=660,d=.15,g=.18,end=f){
  if(!this.ctx||!this.enabled)return
  let c=this.ctx,t=c.currentTime,o=c.createOscillator(),a=c.createGain()
  o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d)
  a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(g,t+.009);a.gain.exponentialRampToValueAtTime(.0001,t+d)
  o.connect(a);a.connect(this.mix);o.start();o.stop(t+d+.02)
 }
 burst(node,vol,d){
  if(!this.ctx)return
  const t=this.ctx.currentTime;node.cancelScheduledValues(t);node.setValueAtTime(vol,t);node.exponentialRampToValueAtTime(.001,t+d)
 }
 impact(){this.burst(this.bang,2.1,.44);this.tone(133,.28,.7,36)}
 volume(value){
  this.level=clamp(value,0,1);this.mute(this.muted)
 }
 mute(v){
  this.muted=v
  if(this.ctx)this.mix.gain.setTargetAtTime(!v&&this.enabled?.72*this.level:0,this.ctx.currentTime,.036)
 }
 update(r,grid){
  if(!this.ctx||!this.enabled)return
  const t=this.ctx.currentTime,v=r.p.v,{gear,rpm}=driveTrain(v)
  let f=grid?99+10*Math.sin(t*13):rpm*16.667+1.7*Math.sin(t*25)
  let cut=!grid&&gear!==this.lastGear
  const apply=(p,v,d=.055)=>p.setTargetAtTime(v,t,d)
  if(cut){this.burst(this.bang,.25,.09);this.lastGear=gear}
  apply(this.a.frequency,f,.024);apply(this.b.frequency,f*1.496,.028);apply(this.c.frequency,f*.501,.032)
  apply(this.filter.frequency,grid?1450:r.p.braking?820:1200+v*6)
  apply(this.motor.gain,cut?.025:grid?.182:(r.p.braking||r.coasting)?.09:.13+Math.min(v/162,1)*.098,cut?.01:.055)
  let first=null,second=null,d1=80,d2=80
  for(const car of r.cars){
   if(car===r.p)continue
   const gap=Math.abs(delta(car.s-r.p.s))
   if(gap<d1){d2=d1;second=first;d1=gap;first=car}
   else if(gap<d2){d2=gap;second=car}
  }
  for(let i=0;i<2;i++){
    const c=i?second:first,d=i?d2:d1,{voice,gain,pan}=this.rivals[i]
    if(!c){apply(gain.gain,0);continue}
    const doppler=clamp((v-c.v)*Math.sign(delta(c.s-r.p.s))/1225,-.14,.14)
    apply(voice.frequency,driveTrain(c.v).rpm*22.6*(1+doppler),.088)
    apply(gain.gain,.107/(1+(d/12)**2))
    if(pan)apply(pan.pan,clamp((c.x-r.p.x)/5,-1,1))
  }
  const onKerb=!r.pit&&Math.abs(r.p.x)>WIDTH-1.02&&Math.abs(r.place.k)>.003
  apply(this.kerb,onKerb?.48*Math.min(1,v/90)*(.66+.34*Math.sin(r.p.s*3.14)):0,.014)
  apply(this.wind,.012+v*.00033+(r.rain?.09:0))
  const slip=r.spin?.65:Math.abs(r.slip)*.32+(v>110&&Math.abs(r.place.k)>.009?.054:0)
  apply(this.slide,slip);apply(this.hum.frequency,810+174*slip+Math.sin(t*32)*27);apply(this.skid.gain,.11*slip)
  apply(this.hiss,(r.drs?.055:.01)+(r.rain?.04:0)+(r.pit==='stop'?.12*Math.max(0,Math.sin(t*20)):0))
 }
}
