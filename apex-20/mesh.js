import * as T from 'three/src/Three.js'
export const white=0xffffff
const FULL=[0,0,1,1],lin=Array.from({length:256},(_,i)=>new T.Color().setRGB(i/255,0,0,T.SRGBColorSpace).r)
export function tint(c,b){return Math.min(255,(c>>16)*b|0)<<16|Math.min(255,((c>>8)&255)*b|0)<<8|Math.min(255,(c&255)*b|0)}
export const add=(p,x,y,z)=>[p[0]+x,p[1]+y,p[2]+z]
export class Batch{
 constructor(uv=FULL){this.data=[];this.idx=[];this.uv=uv}
 v(a,c,u=this.uv[0],v=this.uv[1]){const n=this.data.length/8;this.data.push(...a,c>>16,(c>>8)&255,c&255,u,v);return n}
 quad(a,b,c,d,color,uv=this.uv){
  let grad=Array.isArray(color),[u,v,r,t]=uv
  let n=this.v(a,grad?color[0]:color,u,v);this.v(b,grad?color[1]:color,r,v);this.v(c,grad?color[2]:color,r,t);this.v(d,grad?color[3]:color,u,t)
  this.idx.push(n,n+1,n+2,n,n+2,n+3)
 }
 tri(a,b,c,color){
   let n=this.v(a,color);this.v(b,color);this.v(c,color);this.idx.push(n,n+1,n+2)
 }
 box(x,y,z,w,h,d,c){
   let X=w*.5,Z=d*.5,Y=h*.5
   let a=[x-X,y-Y,z+Z],b=[x+X,y-Y,z+Z],p=[x+X,y-Y,z-Z],q=[x-X,y-Y,z-Z]
   let e=add(a,0,h,0),f=add(b,0,h,0),g=add(p,0,h,0),j=add(q,0,h,0)
   this.quad(a,b,f,e,tint(c,.88));this.quad(p,q,j,g,tint(c,.76))
   this.quad(b,p,g,f,tint(c,.68));this.quad(q,a,e,j,tint(c,.93));this.quad(e,f,g,j,tint(c,1.16));this.quad(a,b,p,q,tint(c,.45))
 }
 rod(a,b,r,c,n=5,r2=r){
   let ax=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize()
   let U=new T.Vector3(Math.abs(ax.y)>.96?1:0,Math.abs(ax.y)>.96?0:1,0).cross(ax).normalize(),V=ax.clone().cross(U)
   // Adjacent faces share each tube edge, including the final seam.
   const first=this.data.length/8
   for(let i=0;i<n;i++){
     const A=i/n*2*Math.PI,q=U.clone().multiplyScalar(Math.cos(A)).addScaledVector(V,Math.sin(A))
     const shade=tint(c,.89+.28*q.y-.16*q.x)
     const k=this.v(add(a,q.x*r,q.y*r,q.z*r),shade)
     this.v(add(b,q.x*r2,q.y*r2,q.z*r2),shade)
     const j=i===n-1?first:k+2
     this.idx.push(k,j,j+1,k,j+1,k+1)
   }
 }
 mesh(m){
   if(!this.data.length)return null
   const count=this.data.length/8,pos=new Float32Array(count*3),color=new Float32Array(count*3),uv=new Float32Array(count*2)
   for(let i=0;i<count;i++){
    let k=i*8
    for(let a=0;a<3;a++){pos[i*3+a]=this.data[k+a];color[i*3+a]=lin[this.data[k+a+3]]}
    uv[i*2]=this.data[k+6];uv[i*2+1]=this.data[k+7]
   }
   let geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(color,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2))
   geo.setIndex(this.idx);geo.computeBoundingSphere()
   geo.userData.source=Float32Array.from(this.data)
   return new T.Mesh(geo,m)
 }
}
export function group(m,batches){
 let g=new T.Group()
 for(let key in batches){
   let mat=m[key],mesh=batches[key].mesh(mat)
   if(mesh){mesh.renderOrder=mat.transparent?2:0;g.add(mesh)}
 }
 return g
}
// Combine repeated low-detail opponents into a single draw per distance tier.
export function fleet(template,m,count){
 const source=template.geometry
 const inst=new T.InstancedMesh(source,m,count)
 inst.instanceMatrix.setUsage(T.DynamicDrawUsage);inst.frustumCulled=false
 return inst
}
