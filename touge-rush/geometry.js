import * as T from './lib/three.module.min.js'
export const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
let colors=new Map()
export function color(h){if(h.isColor)return h;if(!colors.has(h))colors.set(h,new T.Color(h));return colors.get(h)}
export function shade(h,t){return color(h).clone().multiplyScalar(t)}
export function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
export function texture(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map
}
export class Batch{
 constructor(){this.pos=[];this.col=[];this.uv=[];this.idx=[]}
 pt(a,c,u,t){this.pos.push(a.x,a.y,a.z);this.col.push(c.r,c.g,c.b);this.uv.push(u,t)}
 tri(a,b,c,h){
  let i=this.pos.length/3;const tint=color(h);this.pt(a,tint,0,0);this.pt(b,tint,1,0);this.pt(c,tint,1,1);this.idx.push(i,i+1,i+2)
 }
 q(a,b,c,d,h,u=0,t=0,r=1,l=1,far=h){
  let i=this.pos.length/3;const tint=color(h),end=color(far)
  this.pt(a,tint,u,t);this.pt(b,tint,r,t);this.pt(c,end,r,l);this.pt(d,end,u,l)
  this.idx.push(i,i+1,i+2,i,i+2,i+3)
 }
 box(x,y,z,w,h,d,tint,theta=0){
  const s=Math.sin(theta),c=Math.cos(theta)
  const p=(i,j,k)=>v(x+(w*i*c-d*k*s)*.5,y+h*j*.5,z+(w*i*s+d*k*c)*.5)
  const a=p(-1,-1,-1),b=p(1,-1,-1),e=p(1,-1,1),f=p(-1,-1,1),g=p(-1,1,-1),m=p(1,1,-1),n=p(1,1,1),o=p(-1,1,1)
  this.q(a,b,m,g,shade(tint,.88));this.q(e,f,o,n,tint);this.q(b,e,n,m,shade(tint,.77));this.q(a,f,o,g,shade(tint,.64));this.q(g,m,n,o,shade(tint,1.19));this.q(a,b,e,f,shade(tint,.46))
 }
 rod(a,b,r,h,sides=5,r2=r){
  const d=b.clone().sub(a).normalize(),u=v().crossVectors(d,Math.abs(d.y)>.94?v(1,0,0):v(0,1,0)).normalize(),t=v().crossVectors(d,u)
  let prev,top
  for(let i=0;i<=sides;i++){
   const f=i*2*Math.PI/sides,n=u.clone().multiplyScalar(Math.cos(f)).addScaledVector(t,Math.sin(f))
   const p=a.clone().addScaledVector(n,r),q=b.clone().addScaledVector(n,r2)
   if(i)this.q(prev,p,q,top,shade(h,.85+n.y*.19-n.x*.14))
   prev=p;top=q
  }
 }
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3));g.setAttribute('color',new T.Float32BufferAttribute(this.col,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));g.setIndex(this.idx);return g}
 mesh(map=null,opts={}){return new T.Mesh(this.geo(),new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,map,...opts}))}
}
export function freeTree(root){
 const mats=new Set(),tex=new Set(),geos=new Set()
 root.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)mats.add(o.material);if(o.isInstancedMesh)o.dispose()})
 for(const m of mats){if(m.map)tex.add(m.map);m.dispose()}
 for(const t of tex)t.dispose()
 for(const g of geos)g.dispose()
}
