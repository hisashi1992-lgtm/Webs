import {Vector3} from 'three/src/math/Vector3.js'
import {CatmullRomCurve3} from 'three/src/extras/curves/CatmullRomCurve3.js'
import {layouts} from './layouts.js'
export let line,sectors,seed,LEN,dry,wet,circuit,corners,zones,pitIn,pitBox,pitOut
let path
export const WIDTH=8.6, WALL=9.65
export const wrap=s=>s-Math.floor(s/LEN)*LEN
export const delta=s=>wrap(s+LEN/2)-LEN/2
export const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
export const ease=v=>(v=clamp(v,0,1),v*v*(3-2*v))
export const mix=(a,b,p)=>a+(b-a)*p
export function setTrack(index){
 if(circuit===layouts[index])return
 circuit=layouts[index]
 LEN=circuit.length;corners=circuit.corners;zones=circuit.zones
 pitIn=LEN-225;pitBox=LEN-49;pitOut=180
 sectors=[[1850,3460],[1640,3540],[1960,3860],[1550,2940]][index]
 seed=[8612,1999,1922,1969][index]
 line=new Float32Array(LEN)
 const raw=circuit.points
 const curve=new CatmullRomCurve3(raw.map(([x,z])=>new Vector3(x,0,z)),true)
 curve.arcLengthDivisions=10000
 const ps=curve.getSpacedPoints(LEN)
 path=[]
 // Smooth survey-point jitter before computing normals and turn radii.
 for(let s=0;s<LEN;s++){
   let w=0,x=0,z=0
   for(let d=-21;d<=21;d++){
     const a=Math.exp(-d*d/86),p=ps[wrap(s+d)]
     x+=a*p.x; z+=a*p.z; w+=a
   }
   const hill=(a,b,c)=>ease((s-a)/(b-a))*ease((c-s)/(c-b))
   const y=index===0?8.5*hill(292,755,1320)+2.6*hill(2500,2810,3280)+1.7*hill(3990,4380,4780)
     :index===1?10*hill(255,1070,2160)+5*hill(1780,2320,2940)+9*hill(2880,3560,4760)
     :index===2?6*hill(270,1800,3340)+3*hill(3230,3770,4910)
     :34*hill(210,1300,2420)+15*hill(1870,2380,2930)+20*hill(2640,3260,3950)
   path.push({x:x/w,z:z/w,y})
 }
 for(let i=0;i<LEN;i++){
   const a=path[wrap(i-2)],b=path[wrap(i+2)],l=Math.hypot(b.x-a.x,b.z-a.z)
   Object.assign(path[i],{fx:(b.x-a.x)/l,fz:(b.z-a.z)/l,grade:(b.y-a.y)/l})
 }
 dry=new Float32Array(LEN);wet=new Float32Array(LEN)
 for(let i=0;i<LEN;i++){
   const a=path[wrap(i-10)],b=path[wrap(i+10)]
   let k=path[i].k=Math.atan2(a.fx*b.fz-a.fz*b.fx,a.fx*b.fx+a.fz*b.fz)/20
   dry[i]=clamp(Math.sqrt(32/Math.max(.0004,Math.abs(k))) * 3.6,80,365)
   wet[i]=clamp(dry[i]*.81,69,331)
 }
 for(let i=0;i<LEN;i++){
   const p=path[i]
   line[i]=clamp(path[wrap(i+15)].k*103,-2.15,2.15)
   p.bank=clamp(p.k*1.27,-.033,.033)
 }
 // Back-propagated speed envelopes, in km/h, at 1 m intervals.
 for(const profile of [dry,wet]){
  for(let i=LEN*2-1;i>=0;i--){
    let j=i%LEN
    profile[j]=Math.min(profile[j],Math.sqrt(profile[(j+1)%LEN]**2+2*(profile===dry?22:15.5)*12.96))
  }
 }
}
setTrack(0)
export function point(d,x=0,o={}){
  const s=wrap(d),i=s|0,q=s-i,a=path[i],b=path[(i+1)%LEN]
  o.fx=mix(a.fx,b.fx,q);o.fz=mix(a.fz,b.fz,q);o.k=mix(a.k,b.k,q);o.grade=mix(a.grade,b.grade,q)
  o.x=mix(a.x,b.x,q)-o.fz*x; o.z=mix(a.z,b.z,q)+o.fx*x; o.bank=mix(a.bank,b.bank,q);o.y=mix(a.y,b.y,q)-o.bank*x
  o.yaw=Math.atan2(-o.fx,-o.fz)
  return o
}
export function zone(s){
 s=wrap(s)
 for(let i=0;i<zones.length;i++){
  const [a,b]=zones[i]
  if(wrap(s-a)<b-a)return i+1
 }
 return 0
}
export const untilDRS=s=>zone(s)?0:Math.min(...zones.map(z=>wrap(z[0]-s)))
export const pitWidth=s=>s>pitIn-22?ease((s-pitIn+22)/75):s<220?ease((220-s)/100):0
