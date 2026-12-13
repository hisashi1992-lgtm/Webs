// Optional diagnostics. Sampling stays off unless explicitly enabled.
export function bytes(){
 const items=performance.getEntriesByType('navigation').concat(performance.getEntriesByType('resource'))
 let transfer=0,decoded=0,encoded=0,hits=0
 for(const e of items){
  transfer+=e.transferSize||0;decoded+=e.decodedBodySize||0;encoded+=e.encodedBodySize||0
  if(!e.transferSize)hits++
 }
 return {transfer,encoded,decoded,hits}
}
export class Profile{
 constructor(element){
  this.el=element;this.on=new URLSearchParams(location.search).has('profile')
  this.ms=new Float32Array(360)
  this.sorted=new Float32Array(360)
  this.clear()
 }
 clear(){this.n=0;this.last=0;this.el.hidden=true}
 toggle(){
  this.on=!this.on
  this.clear()
  return this.on
 }
 sample(view,dt,now){
  if(!this.on||dt<=0||dt>.5)return
  this.ms[this.n++%360]=dt*1000
  if(now-this.last<900)return
  this.last=now
  const v=view.renderer,n=Math.min(this.n,360),data=this.sorted.subarray(0,n)
  data.set(this.ms.subarray(0,n));data.sort()
  const a=data[Math.floor((n-1)*.5)],b=data[Math.floor((n-1)*.95)]
  const mb=x=>(x/1e6).toFixed(2),size=bytes(),mem=v.gpu?.info.memory
  const mode=v.gpu?'WebGL 2':'WASM'
  const heap=performance.memory?.usedJSHeapSize
  this.el.hidden=false
  this.el.textContent=[
   mode+'   ·   Q'+v.quality.level+'   ·   '+v.canvas.width+' × '+v.canvas.height,
   Math.round(1000/a)+' fps   ·   p50 '+a.toFixed(1)+'   p95 '+b.toFixed(1)+' ms',
   v.calls+' calls   ·   '+v.tris+' triangles',
   (mem?mem.geometries+' geo   '+mem.textures+' tex':mb(v.cpu.memory.buffer.byteLength)+' MB WASM')+(heap?'   ·   '+mb(heap)+' MB heap':''),
   size.transfer+' B transferred   ·   '+size.hits+' cached',
   size.encoded+' B encoded   ·   '+size.decoded+' B decoded'
  ].join('\n')
 }
}
