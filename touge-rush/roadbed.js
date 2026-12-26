// Shared cross sections for the mountain stages. Both sides of a sector
// boundary evaluate the same profile at the same metre, in every light.
import {shade} from './geometry.js'

const sides=[-1,1]
const rail=[[5.77,.35],[5.71,.39],[5.68,.43],[5.8,.55],[5.68,.628],[5.68,.702],[5.74,.75],[5.87,.757]]
const nightRail=['#182643','#8394ba','#465578','#1a2740','#93aacf','#495878','#adc8e5']
const dayRail=['#545e6a','#ccd3d6','#8b9ba6','#616c78','#d0d7d9','#adb6c0','#f6f8ed']

// Ease the slope, wall and its tree line into a level verge over 16 m.
export function bankTaper(profile,u,f){
 if(profile(u).bank!==f)return 0
 for(let d=2;d<=16;d+=2){
  if(profile(u-d).bank!==f||profile(u+d).bank!==f){
   const t=(d-2)/16
   return t*t*(3-2*t)
  }
 }
 return 1
}

export function roadbed({point,band,solid,sign,inst,profile,stage}){
 const {snow,coast,highland,land,brick,edge,bankHeight}=stage
 const lit=stage.night||stage.dusk
 const rock=shade(land,.66),structure=lit?'#36445b':'#788695'
 const deck=6.86,base=-.14,top=.052
 function verge(s,n,f,section){
  const left=bankTaper(profile,s,f),right=bankTaper(profile,n,f)
  const a=left*bankHeight(s),b=right*bankHeight(n),x=f*deck,z=f*7.85
  const A=point(s,x,top),B=point(n,x,top),C=point(n,z,top+b),D=point(s,z,top+a)
  if(a||b){
   const light=lit?.51+.59*Math.pow(Math.cos(s*Math.PI/36),4):1
   const tile=highland?23:16,u=(tile%4)*.25+.002,v=1-Math.floor(tile/4)*.125
   const tint=highland&&lit?'#788db0':brick
   sign.q(A,B,C,D,shade(tint,light*.79),u,v-.123,u+.246,v-.002,shade(tint,light*1.26))
   if(s%6===0&&a>.36)solid.rod(A,D,.053,brick,4)
  }else solid.q(A,B,C,D,section.shops?edge:land)
  const E=point(s,f*8.14,top+a),F=point(n,f*8.14,top+b)
  solid.q(D,C,F,E,a||b?snow?'#f0f6ff':edge:land)
  const ridge=(q,h,hill)=>{
   const apron=profile(q).shops
   const drop=apron?-.12:coast&&f>0?-32:-9
   const y=drop+(h+8.65-drop)*hill
   return [point(q,f*15,apron?-.015:y*.445+h*.555),point(q,f*23.5,y)]
  }
  const [G,H]=ridge(s,a,left),[I,J]=ridge(n,b,right)
  const ground=section.shops?(snow?'#c7dbf0':lit?'#3a3b50':'#777e81'):land
  let ledges
  if(coast&&f>0&&!section.shops){
   // The curved bay exposes the underside of the next headland. Continue
   // the ledge into irregular, shaded basalt faces below the road.
   const ledge=q=>{
    const cut=Math.sin(q*.47)+.52*Math.sin(q*1.31)
    const h=profile(q).shops?0:1
    return [point(q,9.8+h*cut*.54,-h*(1.4+.53*cut)),
     point(q,11.4+h*cut*.7,-h*(4.1+.71*cut))]
   }
   const [K,L]=ledge(s),[M,N]=ledge(n)
   ledges=[[K,L],[M,N]]
   const light=.74+.14*Math.cos(s*.31)+.16*Math.sin(s*1.74)
   const cliff=lit?'#20304c':'#70747d'
   solid.q(E,F,M,K,land,0,0,1,1,rock)
   solid.q(K,M,N,L,shade(cliff,light*1.24),0,0,1,1,shade(cliff,light))
   solid.q(L,N,I,G,shade(cliff,light*.74),0,0,1,1,shade(cliff,.32))
   solid.q(G,I,J,H,shade(cliff,.32),0,0,1,1,rock)
  }else{
   solid.q(E,F,I,G,ground)
   solid.q(G,I,J,H,section.shops?ground:land,0,0,1,1,rock)
  }
  const floor=q=>point(q,f*23.5,-42)
  solid.q(H,J,floor(n),floor(s),rock)
  // Seal the bank across the full width at each bridge abutment.
  for(const dir of sides){
   if(!profile(s+dir*2).bridge)continue
   const q=dir<0?s:n,pts=dir<0?[A,D,E,G,H]:[B,C,F,I,J]
   if(ledges)pts.splice(3,0,...ledges[dir<0?0:1])
   for(let i=1;i<pts.length;i++){
    const l=pts[i-1],r=pts[i]
    solid.q(l,r,r.clone().setY(floor(q).y),l.clone().setY(floor(q).y),rock)
   }
  }
 }
 function guard(s,n,f){
  const colors=lit?nightRail:dayRail
  const light=u=>lit?.43+.56*Math.pow(Math.cos(u*Math.PI/36),6):.95
  const a=light(s),b=light(n)
  for(let j=0;j<colors.length;j++){
   const [x,y]=rail[j],[X,Y]=rail[j+1]
   band(s,n,f*x,f*X,y,Y,shade(colors[j],a),shade(colors[j],b))
  }
  band(s,n,f*5.87,f*5.87,.757,.35,structure)
  if(s%4===0)inst(0,s,f*5.88,.435,.15,.855,.15,brick)
  if(s%8===0)inst(0,s,f*5.75,.814,.086,.18,.088,'#334052')
 }
 function viaduct(s,n,f){
  const x=f*deck,paint=coast?'#147ba5':brick
  band(s,n,f*5.79,f*5.99,.12,.86,paint)
  band(s,n,f*5.99,f*6.25,.86,.86,edge)
  band(s,n,f*6.25,f*6.25,.86,top,structure)
  band(s,n,f*6.04,f*6.04,.98,1.12,coast?'#1984a6':'#408090')
  band(s,n,f*5.96,f*6.13,1.12,1.12,'#dfedef')
  if(s%4===0)inst(0,s,f*6.04,.99,.095,.35,.107,structure)
  if(s%8===0)inst(0,s,f*5.886,.65,.132,.19,.16,f>0?'#ff7754':'#ffc650')
  band(s,n,x+f*.009,x+f*.009,-.65,-.49,paint)
  band(s,n,f*4.67,f*4.67,-1.94,-1.24,structure)
  band(s,n,f*4.67,f*5.23,-1.94,-1.94,rock)
  band(s,n,f*5.23,f*5.23,-1.94,-1.24,structure)
  if(s%24===0){
   inst(0,s,f*4.98,-2.2,2.64,.86,2.85,structure)
   inst(0,s,f*4.98,-22.45,1.52,40.3,1.99,brick)
  }
  for(const dir of sides)if(!profile(s+dir*2).bridge){
   const q=dir<0?s:n
   solid.q(point(q,f*5.79,.12),point(q,f*5.99,.86),point(q,f*6.25,.86),point(q,f*6.25,top),structure)
   inst(0,q,f*6.04,.97,.13,.34,.13,structure)
  }
 }
 return function slice(s,n,section){
  band(s,n,-deck,deck,base,base,structure)
  band(s,n,-deck,deck,-1.28,-1.28,rock)
  for(const f of sides){
   const x=f*deck
   band(s,n,f*5.65,f*5.88,-.05,-.05,structure)
   band(s,n,f*5.88,f*5.88,-.05,.159,structure)
   band(s,n,f*5.88,x,.159,top,section.shops?edge:shade(land,1.18))
   band(s,n,x,x,-1.28,top,structure)
   if(section.tunnel)continue
   if(section.bridge){
    viaduct(s,n,f)
    if(coast&&f<0){
     const pt=(q,x,y)=>point(q,-x,y)
     const crest=q=>pt(q,23.5,6.4+Math.sin(q*.13)*1.91+Math.sin(q*.41)*.56)
     solid.q(crest(s),crest(n),pt(n,17,-5),pt(s,17,-5),shade(land,.74+.22*Math.cos(s*.36)),0,0,1,1,rock)
     solid.q(pt(s,17,-5),pt(n,17,-5),pt(n,17,-42),pt(s,17,-42),rock)
    }
   }else{
    verge(s,n,f,section)
    if(!section.shops&&section.bank!==f)guard(s,n,f)
   }
  }
 }
}
