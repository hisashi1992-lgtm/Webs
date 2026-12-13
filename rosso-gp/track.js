import {Vector3,CatmullRomCurve3} from './lib/three.module.min.js'
import raw from './centreline.js'
export const LEN=5281, WIDTH=8.6, WALL=9.65
export const wrap=s=>s-Math.floor(s/LEN)*LEN
export const delta=s=>wrap(s+LEN/2)-LEN/2
export const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
export const ease=v=>(v=clamp(v,0,1),v*v*(3-2*v))
export const mix=(a,b,p)=>a+(b-a)*p
const curve=new CatmullRomCurve3(raw.map(([x,z])=>new Vector3(x,0,z)),true)
curve.arcLengthDivisions=10000
const ps=curve.getSpacedPoints(LEN)
const path=[]
// Smooth survey-point jitter before computing normals and turn radii.
for(let s=0;s<LEN;s++){
  let w=0,x=0,z=0
  for(let d=-21;d<=21;d++){
    const a=Math.exp(-d*d/86),p=ps[wrap(s+d)]
    x+=a*p.x; z+=a*p.z; w+=a
  }
  const y=8.5*ease((s-292)/410)*ease((1320-s)/565)+2.6*ease((s-2500)/310)*ease((3280-s)/450)+1.7*ease((s-3990)/180)*ease((4780-s)/185)
  path.push({x:x/w,z:z/w,y})
}
for(let i=0;i<LEN;i++){
  const a=path[wrap(i-2)],b=path[wrap(i+2)],l=Math.hypot(b.x-a.x,b.z-a.z)
  Object.assign(path[i],{fx:(b.x-a.x)/l,fz:(b.z-a.z)/l,grade:(b.y-a.y)/l})
}
export const dry=new Float32Array(LEN),wet=new Float32Array(LEN)
for(let i=0;i<LEN;i++){
  const a=path[wrap(i-10)],b=path[wrap(i+10)]
  let k=path[i].k=Math.atan2(a.fx*b.fz-a.fz*b.fx,a.fx*b.fx+a.fz*b.fz)/20
  dry[i]=clamp(Math.sqrt(32/Math.max(.0004,Math.abs(k))) * 3.6,80,365)
  wet[i]=clamp(dry[i]*.81,69,331)
}
// Back-propagated speed envelopes, in km/h, at 1 m intervals.
for(const profile of [dry,wet]){
 for(let i=LEN*2-1;i>=0;i--){
   let j=i%LEN
   profile[j]=Math.min(profile[j],Math.sqrt(profile[(j+1)%LEN]**2+2*(profile===dry?22:15.5)*12.96))
 }
}
export function point(d,x=0,o={}){
  const s=wrap(d),i=s|0,q=s-i,a=path[i],b=path[(i+1)%LEN]
  o.fx=mix(a.fx,b.fx,q);o.fz=mix(a.fz,b.fz,q);o.k=mix(a.k,b.k,q);o.grade=mix(a.grade,b.grade,q)
  o.x=mix(a.x,b.x,q)-o.fz*x; o.z=mix(a.z,b.z,q)+o.fx*x; o.y=mix(a.y,b.y,q)
  o.yaw=Math.atan2(-o.fx,-o.fz)
  return o
}
export const corners=[270,517,705,954,1325,2524,2592,2815,3630,3959,4105,4240,4355,4471,4776,4990]
export const zones=[[1585,2355],[2757,3420]]
export const zone=s=>s>=zones[0][0]&&s<zones[0][1]?1:s>=zones[1][0]&&s<zones[1][1]?2:0
export const untilDRS=s=>zone(s)?0:Math.min(...zones.map(z=>wrap(z[0]-s)))
export const pitIn=LEN-225,pitBox=LEN-49,pitOut=180
export const pitWidth=s=>s>pitIn-22?ease((s-pitIn+22)/75):s<220?ease((220-s)/100):0
