import * as T from './lib/three.module.min.js'
import {clamp} from './track.js'
const toSRGB=Float32Array.from({length:4096},(_,i)=>{
 const c=i/4095
 return c<=.0031308?c*12.92:1.055*c**(1/2.4)-.055
})
export class Renderer{
 constructor(canvas){
   this.canvas=canvas
   this.vp=new T.Matrix4();this.frustum=new T.Frustum();this.mx=new T.Matrix4()
   this.meshes=new Map();this.maps=new Map()
   this.drawList=[];this.scale=1
 }
 async init(){
   let gl
   try{gl=this.canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})}catch{}
   if(gl){
     this.gpu=new T.WebGLRenderer({canvas:this.canvas,context:gl,alpha:true,antialias:true})
     this.gpu.setClearColor(0,0)
   }else{
     this.ctx=this.canvas.getContext('2d',{desynchronized:true});this.scale=.83
     const bytes=await (await fetch('./lib/raster.wasm')).arrayBuffer()
     const {instance}=await WebAssembly.instantiate(bytes,{env:{abort(){throw Error('Renderer error')}}})
     this.cpu=instance.exports;this.heap=this.cpu.base()+128
     this.base=this.alloc(960000*8)
     this.tmp=this.alloc(18000*80+256)
     this.mat=this.alloc(16*4);this.checkpoint=this.heap
   }
   this.resize()
 }
 clearScene(){
   this.meshes.clear();this.maps.clear();this.drawList.length=0
   if(this.cpu)this.heap=this.checkpoint
   this.gpu?.renderLists.dispose()
 }
 alloc(n){
   let a=this.heap;this.heap+=Math.ceil(n/8)*8
   if(this.heap>this.cpu.memory.buffer.byteLength)this.cpu.memory.grow(Math.max(64,Math.ceil((this.heap-this.cpu.memory.buffer.byteLength)/65536)))
   return a
 }
 resize(){
   let ratio=Math.min(devicePixelRatio,this.cpu?1.35:1.8,Math.sqrt((this.cpu?650000:2100000)/innerWidth/innerHeight))*this.scale
   let w=Math.round(innerWidth*ratio),h=Math.round(innerHeight*ratio)
   if(this.gpu)this.gpu.setSize(w,h,false)
   else {this.canvas.width=w;this.canvas.height=h}
   this.image=null;this.slow=0;this.fast=0
 }
 adapt(dt){
   if(dt>.4)return
   if(dt>1/34){this.slow++;this.fast=0}else if(dt<1/52){this.fast++;this.slow=Math.max(0,this.slow-1)}
   if(this.slow>9&&this.scale>.59){this.scale=Math.max(.58,this.scale-.12);this.resize()}
   if(this.fast>135&&this.scale<1){this.scale=Math.min(1,this.scale+.07);this.resize()}
 }
 upload(mesh){
   const g=mesh.geometry,m=mesh.material.map
   const id=g.id*10000+mesh.material.id;let saved=this.meshes.get(id)
   if(saved){
     const color=g.attributes.color
     if(saved.version!==color.version){
       const view=new Float32Array(this.cpu.memory.buffer,saved.v,saved.count*8)
       for(let i=0;i<saved.count;i++)for(let j=0;j<3;j++)
         view[i*8+3+j]=Math.round(Math.min(1,Math.max(0,toSRGB[color.array[i*3+j]*4095|0]))*255)
       saved.version=color.version
     }
     return saved
   }
   let tex=null
   if(m){
     tex=this.maps.get(m.id)
     if(!tex){
       const src=m.image,cn=document.createElement('canvas')
       const w=cn.width=src.width,h=cn.height=src.height
       const ctx=cn.getContext('2d');ctx.drawImage(src,0,0)
       const addr=this.alloc(w*h*4)
       new Uint8Array(this.cpu.memory.buffer,addr,w*h*4).set(ctx.getImageData(0,0,w,h).data)
       tex={addr,w,h};this.maps.set(m.id,tex)
     }
   }
   const arr=g.userData.source,count=arr.length/8,idx=g.index.array
   const v=this.alloc(arr.byteLength),i=this.alloc(idx.length*4)
   new Float32Array(this.cpu.memory.buffer,v,arr.length).set(arr)
   new Uint32Array(this.cpu.memory.buffer,i,idx.length).set(idx)
   saved={v,count,i,n:idx.length,tex,map:m?.id,version:0};this.meshes.set(id,saved)
   return g.attributes.color.version?this.upload(mesh):saved
 }
 render(scene,camera){
   if(this.gpu){this.gpu.render(scene,camera);this.calls=this.gpu.info.render.calls;this.tris=this.gpu.info.render.triangles;return}
   const cpu=this.cpu,w=this.canvas.width,h=this.canvas.height
   scene.updateMatrixWorld();camera.updateMatrixWorld()
   this.vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
   this.frustum.setFromProjectionMatrix(this.vp)
   this.drawList.length=0
   scene.traverseVisible(m=>{if(m.isMesh&&(!m.frustumCulled||this.frustum.intersectsObject(m)))this.drawList.push(m)})
   this.drawList.sort((a,b)=>a.renderOrder-b.renderOrder||a.geometry.boundingSphere.center.distanceToSquared(camera.position)-b.geometry.boundingSphere.center.distanceToSquared(camera.position))
   cpu.start(w,h,scene.fog.color.getHex(),scene.fog.far,this.base)
   this.tris=0;this.calls=this.drawList.length
   for(const m of this.drawList){
     const {v,count,i,n,tex}=this.upload(m)
     this.tris+=n/3
     this.mx.multiplyMatrices(this.vp,m.matrixWorld)
     new Float32Array(cpu.memory.buffer,this.mat,16).set(this.mx.elements)
     cpu.draw(this.mat,v,count,i,n,this.tmp,tex?.addr||0,tex?.w||1,tex?.h||1)
   }
   if(!this.image||!this.image.data.byteLength)this.image=new ImageData(new Uint8ClampedArray(cpu.memory.buffer,this.base,w*h*4),w,h)
   this.ctx.putImageData(this.image,0,0)
 }
}


