// Build the WebGL scene graph without a graphics driver. This exercises geometry,
// transforms, batching, culling and resource ownership, not driver or shader timing.
import {createCanvas,Image} from '@napi-rs/canvas'
import assert from 'node:assert/strict'
import {View} from './scene.js'
import {Race} from './race.js'
import {setTrack,circuit,LEN} from './track.js'
const canvas=()=>createCanvas(2,2)
Object.assign(globalThis,{innerWidth:844,innerHeight:390,devicePixelRatio:2,Image,
  document:{createElement:canvas,getElementById:canvas,body:{classList:{toggle(){}}}}})
const view=new View()
view.initialized=true
const renderer=view.renderer
renderer.gpu={setSize(){},renderLists:{dispose(){}}}
renderer.render=()=>{}
view.paintSky=()=>{}
view.effects=()=>{}
// Exercise wet effects independently from the WebGL driver. Count only
// rival wakes, excluding the separate player plumes and projected lights.
function checkSpray(race){
 const [p,rival]=[race.p,race.cars[8]]
 const initial=JSON.stringify(race.cars)
 const oldP=p.v,oldV=rival.v
 p.v=rival.v=190
 view.draw(race,.016)
 const rain=view.rainFX,original=view.fx
 let calls=0
 view.fx={canvas:original.canvas,beginPath(){},moveTo(){},lineTo(){},stroke(){},
   drawImage(sprite,...box){
     assert(box.every(Number.isFinite))
     if(sprite===rain.wake)calls++
   }}
 for(const level of [0,1,2,3]){
   renderer.quality.level=level;calls=0
   rain.draw(view,race,.016)
   assert.equal(calls,1)
   assert.equal(view.fx.globalAlpha,1)
 }
 renderer.quality.level=2
 calls=0;view.field[rival.id].mark.visible=false
 rain.draw(view,race,.016);assert.equal(calls,0)
 view.fx=original
 p.v=oldP;rival.v=oldV
 assert.equal(JSON.stringify(race.cars),initial)
}
const previous=[]
for(let index=0;index<8;index++){
 const i=index%4
 setTrack(i)
 const race=new Race(i%2===0,2,[44,63,1,6,14,77,5,41][index],i%3===0)
 await view.init(race)
 assert.equal(view.instances.length,3)
 assert(view.player.children[0].material.isMeshStandardMaterial)
 const skin=view.player.children[0].material.map
 assert.deepEqual([skin.image.width,skin.image.height],[1024,512])
 assert.equal(view.cockpit.material.map,skin)
 if(race.rain)checkSpray(race)
 const initialState=JSON.stringify(race.cars)
 const exterior=view.player.children[0]
 const lamps=view.track.illumination
 for(const d of [-20,0,123,LEN-1,LEN+104]){
   const intensity=lamps(d,2)
   assert(intensity>=0&&intensity<=1)
   assert.equal(intensity,lamps(d+LEN,2))
 }
 // Switching, resizing and automatically showing service use a single view.
 for(const [width,height] of [[390,844],[844,390]]){
   globalThis.innerWidth=width;globalThis.innerHeight=height;view.resize()
   for(const [requested,spin,pit,expected] of [
     [false,0,'',false],[true,0,'',true],[true,1,'',false],
     [true,0,'stop',false],[true,0,'exit',true],[false,0,'',false]
   ]){
     view.onboard=requested;race.spin=spin;race.pit=pit
     view.draw(race,.016)
     assert.equal(view.onCar,expected)
     assert.equal(view.cockpit.visible,expected)
     assert.equal(exterior.visible,!expected)
     assert.equal(view.player.userData.rotors.filter(w=>w.visible).length,expected?2:4)
     assert(view.camera.matrixWorld.elements.every(Number.isFinite))
     assert(view.shadows.isInstancedMesh)
     assert.equal(view.shadows.count,view.field.filter(f=>f.mark.visible).length)
     assert(view.shadows.instanceMatrix.array.every(Number.isFinite))
   }
 }
 assert.equal(JSON.stringify(race.cars),initialState)
 const shader={vertexShader:'#include <color_vertex>'}
 view.instances[0].material.onBeforeCompile(shader)
 assert(shader.vertexShader.includes('vColor.ggg * wingPaint'))
 assert(shader.vertexShader.includes('vColor.rrr * instanceColor.xyz'))
 for(const group of view.instances){
   for(const key of ['coverPaint','wingPaint','flashPaint']){
     const attr=group.geometry.attributes[key]
     assert.equal(attr.count,19)
     assert(attr.isInstancedBufferAttribute)
   }
 }
 const maps=new Set(),geometry=new Set(),disposed=new Set()
 view.scene.traverse(o=>{
  if(o.geometry)geometry.add(o.geometry)
  if(o.material?.map)maps.add(o.material.map)
  if(o.material?.envMap)maps.add(o.material.envMap)
 })
 for(const o of [...maps,...geometry])o.addEventListener('dispose',()=>disposed.add(o))
 let count=0
 for(let j=0;j<LEN;j+=29){
   for(const c of race.cars){c.s=j-8*c.id;c.v=350}
   view.draw(race,1/60)
   let visible=0
   for(const group of view.instances){
     assert(group.instanceMatrix.array.every(Number.isFinite))
     visible+=group.count
   }
   assert(visible<=19)
   count=Math.max(count,visible)
 }
 assert(count>=8)
 let buffers=0,texels=0,pages=0
 for(const g of geometry){
   assert(!g.userData.source)
   const count=g.attributes.position.count
   assert(g.index.array.every(j=>j<count))
   for(const attr of Object.values(g.attributes))assert(attr.array.every(Number.isFinite))
   for(const a of [...Object.values(g.attributes),g.index])buffers+=a?.array.byteLength||0
 }
 for(const map of maps)texels+=map.image.width*map.image.height*4*(map.generateMipmaps?4/3:1)
 for(const c of view.track.chunks)for(const page of [c.foliage,c.fences])pages+=page.data.byteLength+page.index.byteLength
 const stats={geometry:geometry.size,textures:maps.size,bytes:buffers,mapEstimate:Math.round(texels),pages}
 assert.equal(stats.textures,6)
 if(i===0)assert(stats.bytes<5468042)
 if(i<index)assert.deepEqual(stats,previous[i])
 previous[i]=stats
 console.log(circuit.title,JSON.stringify(stats))
 if(view.released)assert.equal(view.released.set.size,view.released.size)
 view.released={set:disposed,size:maps.size+geometry.size}
 await new Promise(resolve=>setImmediate(resolve))
 global.gc?.()
}
