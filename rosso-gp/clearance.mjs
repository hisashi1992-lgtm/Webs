// Sample the drivable corridor every 50 cm. Bucket triangles by 8 m cells
// and intersect each vertical probe against nearby geometry in the XZ plane.
import assert from 'node:assert/strict'
import * as T from './lib/three.module.min.js'
import {point,LEN,pitIn,setTrack,circuit} from './track.js'
import {buildTrack} from './world.js'
const m=Object.fromEntries(['plain','alpha','carbon','track','decal','road'].map(k=>[k,new T.MeshBasicMaterial({side:T.DoubleSide})]))
for(let i=0;i<4;i++){
setTrack(i)
let tr=buildTrack(m)
const cells=new Map()
const key=(x,z)=>Math.floor(x/8)*500+Math.floor(z/8)
tr.world.traverse(obj=>{
 if(!obj.isMesh)return
 assert(obj.geometry.attributes.position.count<18000)
 assert(obj.geometry.userData.source.every(Number.isFinite))
 const p=obj.geometry.attributes.position.array,I=obj.geometry.index.array
 for(let n=0;n<I.length;n+=3){
  const a=I[n]*3,b=I[n+1]*3,c=I[n+2]*3
  const x=p[a],y=p[a+1],z=p[a+2],dx=p[b]-x,dy=p[b+1]-y,dz=p[b+2]-z,ux=p[c]-x,uy=p[c+1]-y,uz=p[c+2]-z
  const den=dx*uz-dz*ux
  if(Math.abs(den)<1e-6||Math.max(y,y+dy,y+uy)<.11)continue
  const tri={x,y,z,dx,dy,dz,ux,uy,uz,den,id:obj.id,n}
  for(let X=Math.floor((x+Math.min(0,dx,ux))/8);X<=Math.floor((x+Math.max(0,dx,ux))/8);X++)
   for(let Z=Math.floor((z+Math.min(0,dz,uz))/8);Z<=Math.floor((z+Math.max(0,dz,uz))/8);Z++){
     const k=X*500+Z;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(tri)
   }
 }
})
let bad=[],ct=0
for(let s=0;s<LEN;s+=.5){
 for(let x=-10.25;x<=10.25;x+=.5)check(s,x)
 if(s>=pitIn+50||s<=124)for(let x=12;x<=18.6;x+=.5)check(s,x)
}
function check(s,x){
 const p=point(s,x)
 ct++
 for(const t of cells.get(key(p.x,p.z))||[]){
  const a=((p.x-t.x)*t.uz-(p.z-t.z)*t.ux)/t.den
  if(a<0||a>1)continue
  const b=((p.z-t.z)*t.dx-(p.x-t.x)*t.dz)/t.den
  if(b<0||a+b>1)continue
  const h=t.y+t.dy*a+t.uy*b-p.y
  if(h>.16&&h<3.6){bad.push([s,x,h.toFixed(2),t.id,t.n]);break}
 }
}
console.log(circuit.title,ct,'samples,',bad.length,'obstructions')
assert.equal(bad.length,0,JSON.stringify(bad.slice(0,8)))
}
