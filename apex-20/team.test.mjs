import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createCanvas} from '@napi-rs/canvas'
import {teams,drivers} from './grid.js'
import {playerSheet,wingBox} from './livery.js'
import {engines,PowerUnit,revAt} from './engines.js'
import {createHash} from 'node:crypto'

const art=createCanvas(1024,512).getContext('2d')
const skins=new Set(),wings=new Set()
for(const d of drivers){
 playerSheet(art,teams[d.team],d.number)
 skins.add(createHash('sha256').update(art.getImageData(0,0,1024,512).data).digest('hex'))
 const [x,y,w,h]=wingBox(drivers.indexOf(d))
 assert(x>=768&&x+w<=2048&&y>=1792&&y+h<=2048)
 wings.add(x+','+y)
}
assert.equal(skins.size,22)
assert.equal(wings.size,22)

// Exercise live parameter automation without an audio device or sample files.
const parameter=()=>({setTargetAtTime(value,time,slew){
 assert(Number.isFinite(value)&&time>=0&&slew>0)
 this.value=value
}})
const connect=()=>{}
let oscillators=0
const context={
 currentTime:0,
 createBiquadFilter:()=>({connect,frequency:parameter(),gain:parameter(),Q:parameter()}),
 createGain:()=>({connect,gain:parameter()}),
 createOscillator(){
  oscillators++
  return {connect,frequency:parameter(),start(){},setPeriodicWave(wave){this.wave=wave}}
 },
 createPeriodicWave:(a,b)=>Array.from(b)
}
const voice=new PowerUnit(context,{})
const pitches=new Set(),timbres=new Set()
for(const team of teams){
 assert.equal(readFileSync('assets/'+team.key+'.webp').toString('ascii',8,12),'WEBP')
 voice.update(team.id,10,.9)
 pitches.add(voice.exhaust.osc.frequency.value)
 timbres.add(voice.exhaust.osc.wave.join(','))
 assert.equal(voice.exhaust.osc.wave,voice.waveFor(team.id))
 assert(engines[team.id].spectrum.every(Number.isFinite))
 const level=voice.exhaust.amp.value
 voice.update(team.id,10,.9,1)
 assert(voice.exhaust.amp.value<level/2)
 context.currentTime+=.2
 for(let j=0;j<186;j++){
   const [rpm,load,cut]=revAt(j/60)
   assert(rpm>3&&rpm<13&&load>=0&&load<=1)
   voice.update(team.id,rpm,load,cut)
   context.currentTime+=1/60
 }
}
assert.equal(oscillators,3)
assert.equal(timbres.size,11)
assert.equal(pitches.size,11)
assert.equal(new Set(teams.map(t=>t.engine)).size,5)
console.log('All 22 driver skins and wing slots, 11 garage images, V6 timbres, rev curves, shifts and oscillator reuse passed.')
