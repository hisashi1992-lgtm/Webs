import {teams} from './grid.js'
// Original sound design. Magnitudes are crank half-orders of a four-stroke V6,
// including the firing order at index six and its higher harmonics.
const harmonics={
 Ferrari:        [0,.08,.37,.57,.11,.08,1,.08,.07,.26,.09,.15,.68,.06,0,.2,0,.05,.56,0,0,.12,0,0,.31,0,0,.06,0,0,.19],
 Mercedes:       [0,.04,.16,.31,.05,.04,1,.03,.03,.07,.02,.04,.46,0,0,.05,0,0,.21,0,0,.03,0,0,.1],
 'Red Bull Ford':[0,.13,.56,.72,.1,.24,.82,.17,.07,.42,0,.21,.74,0,.07,.23,.07,0,.33,0,.08,.2,0,0,.39],
 Honda:          [0,.18,.34,.96,.04,.17,.71,.06,.12,.7,.04,0,.37,0,.02,.44,0,0,.31,0,0,.27,0,0,.14],
 Audi:           [0,.09,.8,.46,.2,.1,.93,.06,.03,.17,.22,.09,.54,.03,.01,.07,.1,0,.44,0,0,.04,0,.06,.19]
}
// Exhaust tuning is an artistic choice per chassis, separate from car physics.
// Pipe resonance, upper harmonics, intake, turbine, pitch, overrun, RPM slew
// and gain. Gains balance the RMS of a full garage rev across all eleven mixes.
const tuning={
 ferrari: [1480,1.18,.45,.105,1.025,.72,.026,1.15],
 mercedes:[1070,.84,.33,.185,1.002,.33,.044,0.87],
 mclaren: [1840,1.56,.52,.12,1.061,.56,.018,0.99],
 redbull: [1270,1.12,.68,.074,.97,1,.022,1.0],
 aston:   [920,.99,.49,.104,.946,.84,.032,1.03],
 alpine:  [2160,1.34,.24,.207,1.09,.64,.023,1.05],
 haas:    [870,.67,.75,.068,.924,.88,.05,0.85],
 racing:  [1650,1.38,.39,.151,1.043,.53,.019,1.27],
 williams:[780,.65,.67,.081,.955,.39,.052,0.74],
 audi:    [1320,1.19,.36,.223,.991,.68,.034,1.14],
 cadillac:[655,.51,.89,.055,.89,.95,.053,0.74]
}
export const engines=teams.map(t=>{
 const [resonance,edge,intake,whistle,tune,overrun,slew,gain]=tuning[t.key]
 const spectrum=Float32Array.from(harmonics[t.engine],(x,i)=>x*(i>8?edge:i===3?intake*1.8:1))
 return {resonance,edge,intake,whistle,tune,overrun,slew,gain,spectrum}
})
const wave=(ctx,values)=>ctx.createPeriodicWave(new Float32Array(values.length),values)
export class PowerUnit{
 constructor(ctx,out){
   this.ctx=ctx;this.waves=[];this.index=-1
   this.cutoff=ctx.createBiquadFilter()
   this.cutoff.type='lowpass';this.cutoff.Q.value=.6
   this.pipe=ctx.createBiquadFilter()
   this.pipe.type='peaking';this.pipe.Q.value=1.4;this.pipe.gain.value=5.4
   this.cutoff.connect(this.pipe);this.pipe.connect(out)
   const layer=()=>{
     const osc=ctx.createOscillator(),amp=ctx.createGain()
     amp.gain.value=0;osc.connect(amp);amp.connect(this.cutoff);osc.start()
     return {osc,amp:amp.gain}
   }
   this.exhaust=layer();this.intake=layer();this.turbo=layer()
   this.intake.osc.setPeriodicWave(wave(ctx,Float32Array.of(0,1,.47,.15,.32,.13,.062,.13,.037,.075)))
   this.turbo.osc.type='sine'
 }
 waveFor(team){
   return this.waves[team]??=wave(this.ctx,engines[team].spectrum)
 }
 // The garage rev and race engine feed the same components, including shift cuts.
 update(team,rpm,load,shift=0){
   const u=engines[team],t=this.ctx.currentTime
   if(this.index!==team){
    this.index=team;this.exhaust.osc.setPeriodicWave(this.waveFor(team))
   }
   const apply=(p,v,d)=>p.setTargetAtTime(v,t,d)
   const climb=rpm/13
   const flutter=.0027*Math.sin(85*t)+(.004+.009*(1-load))*Math.sin(37*t+team)
   const f=rpm*1000/120*u.tune*(1+flutter)*(shift<0?1.105:1)
   if(shift)this.cutEnd=t+(shift>0?.058:.034)
   const cut=t<this.cutEnd
   apply(this.pipe.frequency,u.resonance*(.77+.31*climb),.064)
   apply(this.cutoff.frequency,760+climb*(720+load*2660*u.edge),.04)
   apply(this.exhaust.osc.frequency,f,u.slew)
   apply(this.intake.osc.frequency,f*(2.006+.003*Math.sin(19*t)),u.slew*1.1)
   apply(this.turbo.osc.frequency,480+f*(12.8+team*.43)+load*165,.11)
   const amp=u.gain*(.116+.108*load+.072*climb)*(cut?.23:1)
   apply(this.exhaust.amp,amp,cut?.009:.032)
   apply(this.intake.amp,amp*u.intake*(1.3-.58*load),.035)
   apply(this.turbo.amp,amp*u.whistle*(.22+load*.81)*climb,.091)
 }
}
export function revAt(s){
 if(s<.2)return [3.7+.25*Math.sin(s*43),.15,0]
 if(s<.89)return [3.7+8.4*Math.pow((s-.2)/.69,.77),1,0]
 if(s<1.01)return [9,.12,1]
 if(s<1.65)return [9+(s-1.01)*5.8,1,0]
 if(s<2.14)return [12.7-(s-1.65)*15.6,.04,0]
 if(s<2.44)return [5.05+(s-2.14)*16,.87,0]
 return [Math.max(3.4,9.85-(s-2.44)*9.6),.06,0]
}
