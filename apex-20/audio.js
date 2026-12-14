import {PowerUnit,engines,revAt} from './engines.js'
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
  this.engine=new PowerUnit(c,this.mix)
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
 preview(team,done,level){
  this.endPreview()
  if(!this.enabled||!this.level)return false
  this.start()
  if(!this.ctx)return false
  const now=this.ctx.currentTime
  for(const gain of [this.slide,this.hiss,this.wind,this.kerb,this.skid.gain,...this.rivals.map(v=>v.gain.gain)]){
    gain.cancelScheduledValues(now);gain.setValueAtTime(0,now)
  }
  this.previewEnd=done
  let prior=0
  const rev=()=>{
    const seconds=this.ctx.currentTime-now
    if(seconds>=3.1){this.endPreview();return}
    const [rpm,load,shift]=revAt(seconds)
    this.engine.update(team,rpm,load,shift&&prior>.7?1:0)
    if(load<.1&&prior>.7)this.burst(this.bang,engines[team].overrun*.36,.11)
    level?.(rpm/13)
    prior=load
    this.previewTimer=requestAnimationFrame(rev)
  }
  rev();this.mute(false)
  return true
 }
 endPreview(){
  if(!this.previewEnd)return
  cancelAnimationFrame(this.previewTimer)
  this.mute(true)
  const done=this.previewEnd;this.previewEnd=null;done()
 }
 update(r,grid){
  if(!this.ctx||!this.enabled)return
  const t=this.ctx.currentTime,v=r.p.v,{gear,rpm}=driveTrain(v)
  const team=r.p.team,u=engines[team],shift=grid?0:Math.sign(gear-this.lastGear)
  const load=grid?.56:r.p.braking||r.coasting||r.spin?.04:r.pit?.24:r.drs?1:.9
  const speed=grid?5.95+.68*Math.sin(t*13):r.pit==='stop'?3.65:r.spin?4.5:r.p.v<1&&load<.1?3.7:rpm
  const apply=(p,v,d=.055)=>p.setTargetAtTime(v,t,d)
  if(shift)this.burst(this.bang,u.overrun*(shift>0?.41:.28),.093)
  else if(load<.1&&this.lastLoad>.7&&v>145)this.burst(this.bang,u.overrun*.33,.13)
  this.engine.update(team,speed,load,shift)
  this.lastGear=gear;this.lastLoad=load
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
    if(this.rivals[i].team!==c.team){
      this.rivals[i].team=c.team
      voice.setPeriodicWave(this.engine.waveFor(c.team))
    }
    apply(voice.frequency,driveTrain(c.v).rpm*(1000/120)*engines[c.team].tune*(1+doppler),.061)
    apply(gain.gain,.091/(1+(d/12)**2))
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
