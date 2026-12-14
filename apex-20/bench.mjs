// Repeatable raster / simulation workload, independent of a browser refresh clock.
// From apex-20 run node --expose-gc bench.mjs [path to a baseline game].
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const {Image,ImageData,createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
const root=resolve(process.argv[2]||'.')
process.chdir(root)
const moduleAt=name=>import(pathToFileURL(resolve(name+'.js')))
const {View}=await moduleAt('scene'),{Race}=await moduleAt('race'),{setTrack,LEN,pitIn,pitBox}=await moduleAt('track')
function canvas(){
 const c=createCanvas(5,5),get=c.getContext.bind(c)
 c.getContext=(kind,...args)=>kind==='2d'?get(kind,...args):null
 c.addEventListener=()=>{}
 return c
}
Object.assign(globalThis,{innerWidth:844,innerHeight:390,devicePixelRatio:1,Image,ImageData,
 document:{createElement:canvas,getElementById:canvas,body:{classList:{toggle(){}}}},
 fetch:async path=>new Response(readFileSync(path))})
const view=new View()
function count(){
 const geo=new Set(),tex=new Set()
 view.scene.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.material?.map)tex.add(o.material.map)})
 let buffers=0,maps=0
 for(const g of geo)for(const a of [...Object.values(g.attributes),g.index])buffers+=a?.array.byteLength||0
 for(const t of tex)maps+=t.image.width*t.image.height*4*(t.generateMipmaps?4/3:1)
 return {geometry:geo.size,textures:tex.size,buffers,textureEstimate:Math.round(maps),wasm:view.renderer.cpu.memory.buffer.byteLength}
}
const pct=(list,f)=>+list.sort((a,b)=>a-b)[Math.floor((list.length-1)*f)].toFixed(2)
const n=Number(process.env.FRAMES)||180
let r=new Race(false,3,44),start=performance.now()
await view.init(r)
// Keep the sky and final screen presentation out of the timed loop.
view.renderer.ctx.putImageData=()=>{};view.paintSky=()=>{}
const effects=!!process.env.EFFECTS
if(!effects)view.effects=()=>{}
if(process.env.ONBOARD)view.onboard=true
function draw(r,dt){
 view.draw(r,dt,1)
 if(effects)view.fx.getImageData(0,0,1,1)
}
console.log('load ms',Math.round(performance.now()-start),view.renderer.canvas.width,view.renderer.canvas.height)
for(const test of ['grid','pass','wet night','pit']){
 const rain=test==='wet night'
 r=new Race(rain,3,44)
 r.night=rain
 if(test==='pass'||rain){
  for(const c of r.cars){c.s+=1880;c.v=255}
  r.p.v=291;r.p.x=0;r.toggleBoost()
 }
 if(test==='pit'){
  r.p.s=pitBox-36;r.p.v=80;r.p.x=14.3
  r.box=true;r.pit='entry';r.pitAt=pitIn;r.pitX=3;r.next='Hard';r.damage=15
 }
 view.reset(r)
 for(let j=0;j<8;j++)draw(r,.016)
 const times=[],tris=[],calls=[]
 for(let i=0;i<n;i++){
   // Discard deferred drawing commands held by the headless canvas backend.
   if(effects&&i%8===0)view.fx.canvas.width=innerWidth
   const a=performance.now()
   for(let j=0;j<3;j++)r.step(1/90,{steer:0,brake:false})
   draw(r,1/30)
   times.push(performance.now()-a);calls.push(view.renderer.calls);tris.push(view.renderer.tris)
 }
 if(test==='pit'&&n>=180)assert.equal(r.stops,1)
 global.gc?.()
 console.log(JSON.stringify({test,frames:n,medianMs:pct(times,.5),p95Ms:pct(times,.95),calls:pct(calls,.5),triangles:pct(tris,.5),heap:process.memoryUsage().heapUsed,...count()}))
}
if(process.env.RELOADS){
 const prior={}
 for(let i=0;i<8;i++){
   setTrack(i%4)
   r=new Race(i%2===1,1,44)
   await view.init(r);view.draw(r,.016,1)
   await new Promise(resolve=>setImmediate(resolve))
   global.gc?.()
   const stats=count()
   if(i>=4)assert.deepEqual(stats,prior[i%4])
   prior[i%4]=stats
   console.log(i,stats.geometry,stats.textures,stats.wasm)
 }
}
