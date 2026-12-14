import * as T from 'three/src/Three.js'
import {delta} from './track.js'
// CPU-side packed scenery pages, streamed into a bounded set of mesh slots.
// Roads, timing lines, skyline and collision data never leave memory.
export function pack(batch){
 return {data:Float32Array.from(batch.data),index:Uint16Array.from(batch.idx)}
}
const linear=Float32Array.from({length:256},(_,i)=>new T.Color(i<<16).r)
function slot(chunks,key,material,software){
 const size=Math.max(1,...chunks.map(c=>c[key].data.length/8))
 const n=Math.max(3,...chunks.map(c=>c[key].index.length))
 const geo=new T.BufferGeometry()
 const field=(array,d)=>new T.BufferAttribute(array,d).setUsage(T.DynamicDrawUsage)
 const pos=field(new Float32Array(size*3),3),rgb=field(new Float32Array(size*3),3),uv=field(new Float32Array(size*2),2)
 geo.setAttribute('position',pos);geo.setAttribute('color',rgb);geo.setAttribute('uv',uv)
 geo.setIndex(field(new Uint16Array(n),1))
 if(software)geo.userData.source=new Float32Array(size*8)
 geo.boundingSphere=new T.Sphere(new T.Vector3(),105)
 const mesh=new T.Mesh(geo,material);mesh.renderOrder=material.transparent?2:0
 return {mesh,assign(chunk){
   const {data,index}=chunk[key],count=data.length/8
   if(software){
     geo.userData.source.set(data)
     geo.userData.activeCount=count
     geo.userData.revision=(geo.userData.revision||0)+1
   }else{
     for(let i=0;i<count;i++){
       const k=i*8
       pos.setXYZ(i,data[k],data[k+1],data[k+2])
       rgb.setXYZ(i,linear[data[k+3]],linear[data[k+4]],linear[data[k+5]])
       uv.setXY(i,data[k+6],data[k+7])
     }
     pos.needsUpdate=rgb.needsUpdate=uv.needsUpdate=true
   }
   geo.index.array.set(index);geo.index.needsUpdate=true;geo.setDrawRange(0,index.length)
   const p=chunk.p;geo.boundingSphere.center.set(p.x,p.y,p.z)
 }}
}
export function stream(world,m,chunks,software){
 const slots=Array.from({length:10},()=>{
   const opaque=slot(chunks,'foliage',m.plain,software),alpha=slot(chunks,'fences',m.alpha,software)
   world.add(opaque.mesh,alpha.mesh)
   return {opaque,alpha,page:null}
 })
 let cursor=0
 return function show(s,v,quality){
   const look=Math.max(quality.near+115,Math.abs(v)/3.6*3+170)
   for(const entry of slots){
    const c=entry.page
    if(c){
     const d=delta(c.s-s)
     if(d< -160||d>look+96){
       c.slot=null;entry.page=null
       entry.opaque.mesh.visible=entry.alpha.mesh.visible=false
     }
    }
   }
   let drawn=0
   for(const c of chunks){
    const d=delta(c.s-s)
    if(d< -160||d>look+96)continue
    if(!c.slot&&d<=look){
      let entry
      for(let j=0;j<slots.length;j++){
        const test=slots[cursor]
        cursor=(cursor+1)%slots.length
        if(!test.page){entry=test;break}
      }
      if(!entry)continue
      c.slot=entry;entry.page=c
      entry.opaque.assign(c);entry.alpha.assign(c)
    }
    if(c.slot){
      const on=d>-75&&d<quality.near+48
      c.slot.opaque.mesh.visible=on&&c.foliage.index.length>0
      c.slot.alpha.mesh.visible=on&&c.fences.index.length>0
      if(on)drawn++
    }
   }
   return drawn
 }
}
