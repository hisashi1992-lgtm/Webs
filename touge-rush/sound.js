import {cars} from './race.js'
// Synthesised engine harmonics, filtered road noise and tyre squeal.
let ctx,bus,engine,noise,low,whine,rub,osc=[],master,enabled=true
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
 const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=780;filter.connect(bus)
 engine=gain(0,filter)
 osc=[tone('sawtooth',60,gain(.23,engine)),tone('triangle',120,gain(.56,engine)),tone('sine',60,gain(.51,engine)),tone('sawtooth',180,gain(.09,engine))]
 const buff=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),data=buff.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 noise=ctx.createBufferSource();noise.buffer=buff;noise.loop=true
 function band(f,q,v){
  const b=ctx.createBiquadFilter();b.type='bandpass';b.Q.value=q;b.frequency.value=f
  const g=gain(v,bus);noise.connect(b);b.connect(g);return {b,g}
 }
 low=band(240,.65,0);whine=band(1500,15,0);rub=band(950,32,0);noise.start()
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
 ramp(engine.gain,(p.lastShift>.07?.13:.24+.14*v)*(p.throttle?1:.52))
 const ratio=cars[p.id].sound
 osc.forEach((o,i)=>ramp(o.frequency,base*[1,2,2.025,4.03][i]*ratio,.028))
 ramp(low.g.gain,.02+v*.26+(p.scrape>.21?.86:0))
 ramp(whine.b.frequency,1340+270*d+90*Math.sin(t*19)+100*Math.sin(t*43),.015)
 ramp(rub.b.frequency,835+d*240+44*Math.sin(t*34),.02)
 ramp(whine.g.gain,d*.82,.035);ramp(rub.g.gain,d*1.54,.045)
}
