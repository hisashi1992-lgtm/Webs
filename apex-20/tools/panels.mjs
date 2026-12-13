// Offline source textures for the garage. Only the finished WebP is downloaded.
import {createCanvas} from '@napi-rs/canvas'
import {writeFileSync,mkdirSync} from 'node:fs'
import {drawPanel,dimensions,hex,kits} from '../livery.js'
import {teams} from '../grid.js'
const dir=process.argv[2]
if(!dir)throw Error('Pass a temporary output directory')
mkdirSync(dir,{recursive:true})
for(const t of teams){
 for(const [part,[w,h]] of Object.entries(dimensions)){
   if(part==='cowl')continue
   for(const mirrored of [false,true]){
    const c=createCanvas(w,h),g=c.getContext('2d')
    drawPanel(g,t,part,0,0,w,h,0,mirrored)
    if(!mirrored&&part==='wing')g.drawImage(c,0,0,380,128,0,0,512,128)
    writeFileSync(dir+'/'+t.key+'-'+part+(mirrored?'R':'')+'.png',c.toBuffer('image/png'))
   }
 }
}
writeFileSync(dir+'/teams.json',JSON.stringify(teams.map(t=>[t.key,...[t.color,t.trim,kits[t.id][6],kits[t.id][7]].map(n=>hex(n).slice(1))])))
