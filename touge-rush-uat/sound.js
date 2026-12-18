import {cars} from './race.js'
// Synthesised engine harmonics, filtered road noise and tyre squeal.
let ctx,bus,engine,noise,low,whine,rub,osc=[],master,enabled=true
const sampleNames=["loop_0.wav","loop_1_0.wav","loop_2_0.wav","loop_3_0.wav","loop_4_0.wav","loop_5_0.wav"]
const profiles=[{"name":"AE86","order":2,"rate":1.08,"cut":2400,"mix":0.55,"turbo":0},{"name":"RX-7 FD","order":2,"rate":1.16,"cut":3400,"mix":0.32,"turbo":0.16},{"name":"RX-7 FC","order":2,"rate":1.02,"cut":2500,"mix":0.32,"turbo":0.13},{"name":"GT-R R34","order":3,"rate":0.86,"cut":1500,"mix":0.42,"turbo":0.2},{"name":"Civic EK9","order":2,"rate":1.19,"cut":3100,"mix":0.55,"turbo":0},{"name":"NSX NA1","order":3,"rate":1.05,"cut":2800,"mix":0.48,"turbo":0},{"name":"RX-7 FB","order":2,"rate":1.12,"cut":2900,"mix":0.32,"turbo":0}]
let exhaustFilter,turboTone,turboGain
let samples=[],loading=false
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
async function loadSamples(){
 if(loading)return;loading=true
 try{
 const buffers=await Promise.all(sampleNames.map(async name=>{
 const r=await fetch(new URL('./audio/'+name,import.meta.url));if(!r.ok)throw Error('audio '+r.status)
 return ctx.decodeAudioData(await r.arrayBuffer())
 }))
 samples=buffers.map((buffer,i)=>{
 const source=ctx.createBufferSource();source.buffer=buffer;source.loop=true
 const g=gain(0,bus);source.connect(g);source.start();return {source,g}
 })
 }catch(e){console.warn('Engine samples unavailable; using fallback',e);loading=false}
}
export const soundOn=()=>enabled
function gain(value,to){
 const node=ctx.createGain();node.gain.value=value;node.connect(to);return node
}
function tone(type,f,node){
 const o=ctx.createOscillator();o.type=type;o.frequency.value=f;o.connect(node);o.start();return o
}
function ramp(param,v,t=.045){param.setTargetAtTime(v,ctx.currentTime,t)}
export function init(){
 if(!window.AudioContext)return
 if(ctx){if(ctx.state==='suspended')ctx.resume().catch(()=>{});return}
 try{
 ctx=new AudioContext()
 master=gain(enabled?.62:0,ctx.destination);bus=gain(0,master)
 const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=780;filter.connect(bus);exhaustFilter=filter
 engine=gain(0,filter)
 osc=[tone('sawtooth',60,gain(.23,engine)),tone('triangle',120,gain(.56,engine)),tone('sine',60,gain(.51,engine)),tone('sawtooth',180,gain(.09,engine))]
 const buff=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),data=buff.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 noise=ctx.createBufferSource();noise.buffer=buff;noise.loop=true
 function band(f,q,v){
  const b=ctx.createBiquadFilter();b.type='bandpass';b.Q.value=q;b.frequency.value=f
  const g=gain(v,bus);noise.connect(b);b.connect(g);return {b,g}
 }
 low=band(240,.65,0);whine=band(1500,15,0);rub=band(950,32,0);noise.start();turboGain=gain(0,bus);turboTone=tone('sine',900,turboGain);loadSamples()
 }catch{ctx=null}
}
export function toggle(){enabled=!enabled;init();if(ctx)ramp(master.gain,enabled?.62:0);return enabled}
export function cue(f=700,len=.09){
 if(!ctx||!enabled)return
 const g=gain(.18,master),o=tone('sine',f,g)
 g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+len);o.stop(ctx.currentTime+len+.01)
}
export function silence(){if(ctx)ramp(bus.gain,0,.025)}
export function motor(p){
 if(!ctx||!enabled)return
 const t=ctx.currentTime,base=p.rpm/60,v=p.v/50,d=p.drift*(.37+Math.abs(p.slip))
 ramp(bus.gain,.83)
 const level=p.lastShift>.07?.13:.24+.14*v
 const profile=profiles[p.id]||profiles[0]
 ramp(exhaustFilter.frequency,profile.cut*(.35+.65*clamp(p.rpm/8000,0,1)))
 ramp(engine.gain,level*(samples.length?1-profile.mix:1))
 ramp(turboTone.frequency,650+Math.max(0,p.rpm-2000)*.22)
 ramp(turboGain.gain,profile.turbo*level*clamp((p.rpm-2500)/4500,0,1)*(p.braking?.15:1))
 if(samples.length){
 const rpm=clamp(p.rpm,1000,8500),pos=clamp((rpm-1000)/7500*5,0,5)
 const ratio=clamp(cars[p.id].sound||1,.75,1.3)
 samples.forEach(({source,g},i)=>{
 const weight=Math.sqrt(Math.max(0,1-Math.abs(pos-i)))
 ramp(g.gain,weight*level*1.35*profile.mix,.06)
 ramp(source.playbackRate,clamp(rpm/(1000+i*1500)*profile.rate,.65,1.55),.045)
 })
 }
 const ratio=cars[p.id].sound
 osc.forEach((o,i)=>ramp(o.frequency,base*profile.order*[.5,1,1.0125,2.015][i],.028))
 ramp(low.g.gain,.02+v*.26+(p.scrape>.21?.86:0))
 ramp(whine.b.frequency,1340+270*d+90*Math.sin(t*19)+100*Math.sin(t*43),.015)
 ramp(rub.b.frequency,835+d*240+44*Math.sin(t*34),.02)
 ramp(whine.g.gain,d*.82,.035);ramp(rub.g.gain,d*1.54,.045)
}
