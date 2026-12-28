import {shopMap,facade} from './shoplots.js'
import {puduArt} from './pudu-art.js'
import {puduStreet,puduShop,streetLight,crossingPaint} from './pudu-city.js'
import {bridges,nearCrossing,nearRamp} from './city-bridges.js'
import * as T from './lib/three.module.min.js'
import {texture,Batch,v,rng,shade,color} from './geometry.js'
import {pavement} from './materials.js'
import {lightMap,treeline} from './night-art.js'
import {nightLight} from './night-light.js'
import {cityAtlas,skyline,fronds} from './city-art.js'

export const klNight={night:true,fog:0x44578a,range:[37,235]}
const span=120,white='#fcfaf4',steel='#526885',gold='#ffba4d'
const elevated=s=>(s>=960&&s<1440)||(s>=2208&&s<3228)||(s>=3360&&s<3864)
const mall=s=>s>=636&&s<912
const shopArea=s=>(s>=-42&&s<616)||(s>=1488&&s<1752)||(s>=1992&&s<2136)||s>3840
// Each entry is a gantry, measured from the grid. Side destinations sit
// beside the through route. The playable course follows the straight arrows.
const signs=[
 [26,8],[234,9],[402,8],[542,9],[889,15],[1194,11],
 [1498,10,11],[1733,10,11],[2050,11],[2336,12,11],[2598,12,11],
 [2884,11,14],[3130,13],[3430,13,15],[3748,30],[3903,27]
]
const klDay={fog:0xaac5d4,range:[46,235]}
export function kualaLumpur(route,gpu,mode='original'){
 const puduRoute=route.data.slug==='pudu'
 const day=mode==='day',theme=day?klDay:klNight
 const root=new T.Group(),sky=skyline(gpu,day),chunks=new Map()
 root.add(sky)
 const maps=[null,pavement(true),cityAtlas(day,puduRoute?puduArt:null),lightMap(),fronds(),treeline(day?Array(4).fill(['#193c37','#275843','#467640','#76a343','#d2de6c']):undefined)]
 const shops=shopMap(texture,puduRoute?'PUDU':'MIHARJA')
 if(shops)maps.push(shops)
 const panels=maps.map((map,i)=>new T.MeshBasicMaterial({
  map,side:T.DoubleSide,vertexColors:true,...(i===4||i===5?{alphaTest:.38,alphaToCoverage:gpu}:{}),
  ...(i===3?{transparent:true,depthWrite:false,opacity:.92,blending:T.AdditiveBlending}:{}),
 }))
 const headlights=gpu&&!day?nightLight(panels[1],panels[0],panels[2],4):null
 const point=(s,x,y)=>{
  const a=route.at(s,x);return v(a.x,a.y+y,a.z)
 }
 function build(start){
  const end=start+span,rand=rng(route.data.seed+start*167),group=new T.Group()
  const batches=panels.map(()=>new Batch())
  const [solid,road,tiles,glows,palms,trees]=batches
  const inside=s=>s>=start&&s<end
  function box(s,x,y,w,h,d,tint,turn=0){
   const a=route.at(s,x)
   solid.box(a.x,a.y+y,a.z,w,h,d,tint,a.h+turn)
  }
  function band(s,n,x,X,y,Y,tint,far=tint){
   solid.q(point(s,x,y),point(s,X,Y),point(n,X,Y),point(n,x,y),tint,0,0,1,1,far)
  }
  function mark(s,n,x,w,tint=white,y=.023){band(s,n,x-w*.5,x+w*.5,y,y,tint)}
  function post(s,x,y,h,r,tint=steel,r2=r){
   solid.rod(point(s,x,y),point(s,x,y+h),r,tint,6,r2)
  }
  // Positive rotation faces the panel towards the left of the road.
  function panel(tile,s,x,y,w,h,turn=0,tint='#ffffff'){
   const a=route.at(s,x),cos=Math.cos(a.h+turn)*w/2,sin=Math.sin(a.h+turn)*w/2
   const pt=(u,t)=>v(a.x+cos*u,a.y+y+h*t*.5,a.z+sin*u)
   if(shops&&tile>=4&&tile<=7){
    const strip=(id,lo,hi)=>facade(batches[6],tile-4,id,[pt(-1,lo),pt(1,lo),pt(1,hi),pt(-1,hi)])
    strip(2,-1,.34);strip(1,.34,1)
    return
   }
   const batch=tile===-1?glows:tile===-2?palms:tile<0?trees:tiles
   const u=tile>=0?tile%4*.25:tile===-3?.5:tile===-4?.75:0
   const top=tile>=0?1-Math.floor(tile/4)*.125:1
   const width=tile>=0||tile<=-3?.25:1,height=tile<0?1:.125
   batch.q(pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1),tint,u+.002,top-height+.002,u+width-.002,top-.002)
  }
  function glow(s,x,y,size,tint='#ffebca'){
   panel(-1,s,x,y,size,size,0,tint)
  }
  function lamp(s,side,short=false){
   const x=side*(short?6.32:5.9),u=x-side*2.05,h=short?6.25:8.45
   if(!short)box(s,x,1.16,.37,.32,.37,'#5a6884')
   post(s,x,0,h-.93,.104,'#8594ab',.069)
   solid.rod(point(s,x,h-1),point(s,x-side*.96,h-.1),.066,'#8d92aa')
   solid.rod(point(s,x-side*.96,h-.1),point(s,u,h),.064,'#8997ad')
   box(s,u,h,.98,.13,.31,'#69768b')
   box(s,u,h-.098,.88,.08,.29,'#fff6cd')
   glow(s-.14,u,h-.14,6.4)
  }
  function palm(s,side,distance){
   const x=side*distance,h=5.1+rand()*3.4,w=Math.min(h*1.13,2*(distance-5.65))
   const base=-route.at(s).y-.42
   post(s,x,base,h-base,.18,'#534056',.083)
   panel(-2,s,x,h-.48,w,w,0)
   panel(-2,s,x,h-.42,w*.79,w*.93,1.2)
  }
  function verge(s,side,distance){
   const w=4+rand()*2.3,x=distance*side,base=-route.at(s).y
   panel(-3,s,x,base+5,w,11.4,.42*side)
   panel(-4,s-3,x-side*1.2,base+1.32,w,3.2,.72*side)
  }
  function lampTint(s,side){
   if(day)return .66
   const u=(s-(side<0?12:30))*Math.PI/36
   return Math.pow(Math.abs(Math.cos(u)),6)
  }
  // Every slice uses the same end points as its neighbours. The foundation
  // stays at ground level while the sealed highway deck follows the gradient.
  function foundation(s,n,local){
   const atGround=(q,x)=>{
    const a=route.at(q,x)
    return v(a.x,-.38,a.z)
   }
   solid.q(atGround(s,-42),atGround(s,42),atGround(n,42),atGround(n,-42),'#1b2940')
   if(local)return
   // Continuous slab under shoulders, median and opposite carriageway.
   band(s,n,-7.46,16.76,-.13,-.13,'#454f6a')
   band(s,n,-7.46,16.76,-1.42,-1.42,'#222d49')
   for(const x of [-7.46,16.76]){
    band(s,n,x,x,-1.42,-.13,'#53627c')
    band(s,n,x,x,-.58,-.43,'#79839a')
   }
   if(s===648){
    solid.q(point(s,-7.46,-1.42),point(s,16.76,-1.42),point(s,16.76,-.13),point(s,-7.46,-.13),'#455774')
   }
   const h=route.at(s).y
   if(h>2.55&&s%27===0){
    for(const x of [-1.1,10.52]){
     box(s,x,-1.97,9.6,1.14,2.93,'#65728b')
     box(s,x,-h/2-1.51,2.48,h-1.86,2.41,'#35435d')
    }
   }
   // The shaded verge is continuous at street level, including under ramps.
   for(const side of [-1,1]){
    const x=side<0?-7.46:16.76,X=side*35
    const lo=(q,d)=>{const p=atGround(q,d);p.y=-.22;return p}
    solid.q(lo(s,x),lo(s,X),lo(n,X),lo(n,x),'#222e46')
   }
  }
  function roadbed(s){
   const n=s+3,local=puduRoute||s<648,edge=5.67
   foundation(s,n,local)
   // Crossfall light bands carry the pools under each sodium lamp from
   // the pavement onto the white edge lines and shoulder.
   for(const side of [-1,1]){
    const light=lampTint(s,side),next=lampTint(n,side)
    const base=color(day?'#525e74':'#2b3b5e'),warm=color(day?'#738093':'#ac7363')
    const middle=color(day?'#677385':'#334265')
    const outer=base.clone().lerp(warm,light*.91)
    const end=base.clone().lerp(warm,next*.91)
    // Blend the shop lights across each shared seam in the road mesh.
    if(puduRoute&&!day){
     outer.lerp(color(streetLight(s,side)),.34)
     end.lerp(color(streetLight(n,side)),.34)
    }
    const x=side*edge,u=.5+side*.5
    road.q(point(s,0,0),point(s,x,0),point(n,x,0),point(n,0,0),middle,.5,s/18,u,n/18,middle)
    const offset=road.col.length-12
    outer.toArray(road.col,offset+3);end.toArray(road.col,offset+6)
    mark(s,n,side*5.18,.135,local?'#ffd06d':'#d1d9e6')
    if(!local&&s%9===0)mark(s,n,side*1.72,.14,'#e4e1d6')
    // Thin broken highlights on damp tar, avoiding an extra reflection pass.
    for(let j=0;j<(gpu?5:2);j++){
     const d=side*(2.92+rand()*2.22)
     mark(s+rand(),n-rand(),d,.016+rand()*.055,shade(puduRoute&&!day?streetLight(s,side):'#ffba89',.06+light*rand()*.34),.011)
    }
    if(local){
     band(s,n,x,side*10,.15,.15,shade('#696382',.35+light*.4),shade('#696382',.35+next*.4))
     band(s,n,x,side*5.9,.161,.161,'#62637a')
     band(s,n,side*7.54,side*7.93,.164,.164,'#23243c')
     for(let j=0;j<12;j++)band(s+j*.25,s+j*.25+.12,side*7.54,side*7.93,.17,.17,'#625f60')
     band(s,s+.045,x,side*10,.165,.165,'#2c2d4d')
     band(s,n,x,x,0,.16,s%6===0?'#ede8d6':'#192338')
     band(s,n,side*9,side*32,0,0,'#202c42')
     if(!puduRoute&&n===648){
      solid.q(point(n,x,-.38),point(n,side*10,-.38),point(n,side*10,.15),point(n,x,.15),'#404e65')
      solid.q(point(n,side*10,-.38),point(n,side*32,-.38),point(n,side*32,0),point(n,side*10,0),'#303e57')
     }
     mark(s,n,side*5.39,.083,'#ffbe3d')
     if(s%6===0)mark(s,s+.58,side*5.54,.12,'#212438')
    }else{
     // Close all four faces of each barrier. Reuse the exact same edge
     // coordinates for each slab, including the first section after town.
     const foot=side*5.65,toe=side*5.45,lip=side*5.49,back=side*6.19
     band(s,n,foot,foot,-.13,0,'#34405b')
     band(s,n,foot,toe,0,.42,'#465170')
     band(s,n,toe,lip,.42,1.01,shade('#8490ad',.39+light*.78),shade('#8490ad',.39+next*.78))
     band(s,n,lip,back,1.01,1.01,'#bdc4c8')
     band(s,n,back,back,1.01,-.13,'#465677')
     if(s===648){
      const cap=(a,b,c,d,e,f)=>solid.tri(point(s,a,b),point(s,c,d),point(s,e,f),'#8396af')
      cap(foot,0,toe,.42,back,0)
      cap(toe,.42,lip,1.01,back,0)
      cap(lip,1.01,back,1.01,back,0)
      solid.q(point(s,foot,-.13),point(s,back,-.13),point(s,back,0),point(s,foot,0),'#33435f')
     }
     band(s,n,side*5.425,side*5.425,.49,.61,'#303651')
     band(s,n,side*5.429,side*5.429,.9,.97,light>.4?'#ffdb80':'#e5b65c')
     if(s%6===0)band(s,s+.043,side*5.415,side*5.415,.43,.99,'#34425b')
     if(s%9===0)box(s,side*5.54,1.06,.17,.13,.21,side<0?'#ff8851':'#fff1b1')
     if(side>0){
      band(s,n,6.19,16,-.08,-.08,day?'#616c7b':'#2c3850')
      for(const d of [6.19,16])band(s,n,d,d,-.13,-.08,'#27344f')
      for(const d of [6.71,15.56])mark(s,n,d,.13,'#929fbb',-.06)
      if(s%9===0)mark(s,n,11.16,.15,'#a9b3c9',-.056)
      band(s,n,16,16,-.13,.78,'#687489')
      band(s,n,16,16.6,.78,.78,'#9eaabf')
      band(s,n,16.6,16.6,-.13,.78,'#455877')
      if(s===648)solid.q(point(s,16,-.13),point(s,16.6,-.13),point(s,16.6,.78),point(s,16,.78),'#6b7d99')
     }else{
      // Service walkway and rail beyond the left barrier.
      band(s,n,-7.46,-6.19,.01,.01,'#586881')
      band(s,n,-7.46,-7.46,-.13,.01,'#42546b')
      if(s%6===0)box(s,-7.32,.69,.1,1.39,.12,'#788ba3')
      for(const y of [1.07,1.38]){
       band(s,n,-7.32,-7.32,y-.042,y+.042,'#849aba')
       band(s,n,-7.38,-7.26,y+.042,y+.042,'#bdd0de')
      }
     }
    }
    if(s%12===0&&side*route.at(s).k<-.006){
     const h=local?1.5:1.71
     const q=s+(side<0&&s%36===12?2:0)
     post(q,side*6.06,0,h-.3,.052)
     panel(side<0?21:20,q-.12,side*5.96,h,1.62,.85,side*.48)
    }
   }
   if(puduRoute&&crossingPaint(s))return
   if(local&&s%9===0)mark(s,n,0,.16)
   if(s%9===0)for(const x of local?[0]:[-1.72,1.72])mark(s,s+.1,x,.19,'#fff2c1',.031)
   if(s%72===0||s===12){
    const lanes=local?[-2.6,2.6]:[-3.45,0,3.45]
    for(const x of lanes){
     mark(s,s+2.72,x,.23,'#e9e7d9')
     solid.tri(point(s+2.65,x-.65,.032),point(s+2.65,x+.65,.032),point(s+4.53,x,.032),'#e9e7d9')
    }
   }
  }
  function gantry(s,left,right){
   const wide=right!==undefined,finish=left===27
   const h=finish?5.36:5.74
   for(const side of [-1,1]){
    box(s,side*5.92,h*.5,.24,h,.29,'#78859f')
    box(s,side*5.92,.68,.47,1.36,.61,'#9097ac')
   }
   for(const y of [h,h+.71])box(s,0,y,12.5,.14,.18,steel)
   for(let i=-6;i<6;i++)solid.rod(point(s,i,h),point(s,i+1,h+.71),.045,'#98a3c7')
   for(let j=0;j<(wide?2:1);j++){
    const x=wide?(j?2.64:-2.64):0,w=finish?9.2:wide?5.16:6.85
    box(s-.17,x,h+.37,w+.1,2.36,.15,'#26324a')
    panel(j?right:left,s-.27,x,h+.37,w,2.26)
    for(const side of [-1,1]){
     box(s-.41,x+w*.31*side,h+1.59,.86,.08,.39,'#fdfce9')
     glow(s-.63,x+w*.31*side,h+1.56,1.29,'#a1faff')
    }
   }
  }
  // The low boundary follows the foot of the embankment. Step it down at
  // the taller viaducts to leave the city skyline visible over the rail.
  function boundary(s,side){
   const x=side<0?-13.5:23.5
   const height=q=>Math.max(.82,2.25-route.at(q).y*.27)
   const pt=(q,h,offset=0)=>{
    const p=route.at(q,x+offset)
    return v(p.x,h,p.z)
   }
   const n=s+6,y=height(s),Y=height(n)
   solid.q(pt(s,-.38),pt(n,-.38),pt(n,Y),pt(s,y),'#2e405a')
   solid.q(pt(s,y),pt(n,Y),pt(n,Y,.25),pt(s,y,.25),'#8193a9')
   if(s%12===0){
    const a=route.at(s,x)
    solid.box(a.x,y*.5-.09,a.z,.44,y+.48,.51,'#475e7b',a.h)
   }
  }
  // Facades use one rigid building frame even on curves. Side faces wrap
  // around the corner so the ends of each row remain lit on approach.
  function building(s,side,dist,depth,width,floors,tile,ground=0){
   const x=side*(dist+depth/2),h=3*floors
   box(s,x,ground+h*.5-1,depth,h+2,width,'#25324d')
   box(s,x,ground+h+.19,depth+.49,.38,width+.49,'#70758b')
   box(s,x+side*2,ground+h+.86,depth*.56,1.47,width*.49,'#313d58')
   const a=route.at(s,x),cs=Math.cos(a.h),sn=Math.sin(a.h)
   const pt=(X,Y,Z)=>v(a.x+X*cs-Z*sn,a.y+ground+Y,a.z+X*sn+Z*cs)
   const u=(tile%4)*.25,top=1-Math.floor(tile/4)*.125
   const levels=Math.ceil(floors/(tile===2||tile===3?8:4))
   for(let j=0;j<levels;j++){
    const l=j*h/levels,b=(j+1)*h/levels,w=width*.5+.02,d=depth*.5+.02
    for(const sign of [-1,1]){
     const end=sign*w,face=sign*d
     tiles.q(pt(-d,l,end),pt(d,l,end),pt(d,b,end),pt(-d,b,end),'#afbedc',u+.002,top-.123,u+.248,top-.002)
     const parts=Math.max(1,Math.round(width/23))
     for(let i=0;i<parts;i++){
      const z=w*(2*i/parts-1),Z=w*(2*(i+1)/parts-1)
      tiles.q(pt(face,l,z),pt(face,l,Z),pt(face,b,Z),pt(face,b,z),white,u+.002,top-.123,u+.248,top-.002)
     }
    }
   }
   if(floors>=10){
    post(s,x,ground+h,4,.063,'#b5b9c8')
    glow(s,x,ground+h+4,1.84,'#ff1534')
   }
  }
  // A 12 m shop bay shares the same 3 m cross sections as the sidewalk.
  // Split its atlas tile at the same points so a curve never opens a seam.
  function frontage(s,n,x,lo,hi,tile,part,tint=white){
   const u=tile%4*.25+.002+.0615*(x>0?3-part:part),top=1-Math.floor(tile/4)*.125
   const a=x>0?n:s,b=x>0?s:n
   tiles.q(point(a,x,lo),point(b,x,lo),point(b,x,hi),point(a,x,hi),tint,u,top-.123,u+.0615,top-.002)
  }
  function shopsHere(s,side){
   return shopArea(s)&&(s>=111||side>0)&&!nearCrossing(s,6)&&
    !(s>=1920&&s<2088&&side<0)&&(s<648||side<0)
  }
  const walled=(s,side)=>s<648&&Math.floor((s+(side<0?28:0))/48)%3===1
  const hasShop=puduRoute?puduShop:(s,side)=>shopsHere(s,side)&&!walled(s,side)
  function courtyard(s,side){
   const x=side*7.24,X=side*7.6
   if(s%24===0)verge(s,side,10.66)
   if(s%48===0)building(s,side,12,10,21,5,1)
   for(let q=s-6;q<s+6;q+=3){
    band(q,q+3,x,x,.14,1.12,'#394965')
    band(q,q+3,x,x,.97,1.03,'#8498b1')
    band(q,q+3,x,X,1.12,1.12,'#94a3ba')
    band(q,q+3,X,X,.14,1.12,'#273650')
   }
   for(const dir of [-1,1]){
    const next=s+dir*12
    if(dir<0||!shopsHere(next,side)||!walled(next,side))box(s+dir*6,side*7.42,.67,.48,1.18,.46,'#637593')
   }
  }
  function shop(s,side){
   const lot=Math.round(s/12)
   const tile=4+[0,2,1,3,2,0,3,1,0,3,2,1][(lot+(side>0?13:18))%12],x=side*9.8
   const upper=29,plaster=['#f2e5cf','#c9dedb','#f6c8ad','#d2d6df'][tile-4]
   const neon=['#f4415c','#30caca','#ffb95a','#6aa7ff'][tile-4]
   for(let i=0;i<4;i++){
    const q=s-6+3*i,n=q+3
    if(shops){
     const a=side>0?n:q,b=side>0?q:n
     const strip=(id,lo,hi,tint)=>facade(batches[6],tile-4,id,
      [point(a,x,lo),point(b,x,lo),point(b,x,hi),point(a,x,hi)],side>0?3-i:i,4,tint)
     strip(2,0,2.76)
     strip(1,2.76,4.2)
     strip(0,4.2,9,day?'#ffffff':'#a2abd2')
    }else{
     frontage(q,n,x,0,4.2,tile,i)
     frontage(q,n,x,4.2,9,upper,i,day?plaster:'#b5afbb')
    }
    band(q,n,x-side*1.72,x,.205,.205,'#998b7b')
    band(q,n,x-side*1.72,x-side*1.72,.08,.205,'#564d4c')
    band(q,n,x-side*1.41,x-side*.26,2.69,2.69,'#c7ba9b')
    band(q,n,x,x+side*7,9,9,'#42506b')
    band(q,n,x+side*7,x+side*7,0,9,'#35405b')
    band(q,n,x-side*.04,x-side*.04,4.12,4.32,'#192443')
    band(q,n,x,x-side*1.6,2.74,2.74,'#283045')
    band(q,n,x-side*1.6,x-side*1.6,2.59,2.76,neon)
    if(tile===7||tile===4){
     for(let j=0;j<6;j++){
      const z=q+j*.5
      band(z,z+.5,x-side*1.6,x-side*2,2.72,2.36,j%2?'#eadaba':tile===7?'#b55a23':'#96362c')
     }
    }
    if(i===0&&lot%3===1){
     const door=x-side*.12
     band(q,n,door,door,1.15,2.71,'#777c7a')
     for(let j=0;j<10;j++)band(q,n,door-side*.02,door-side*.02,1.15+j*.15,1.19+j*.15,'#494b49')
    }
    band(q,n,x-side*.07,x-side*.07,8.85,9.13,'#bda685')
   }
   for(const dir of [-1,1]){
    if(hasShop(s+dir*12,side))continue
    const q=s+dir*6
    panel(upper,q,x+side*3.5,6.59,7,4.82,0,'#92a7ce')
    panel(1,q,x+side*3.5,2.1,7,4.2,0,'#788db2')
    box(q,x,4.48,.31,9.02,.32,'#687b92')
    box(q,x+side*3.5,4.21,7,.22,.23,'#303d55')
   }
   if(!shops)for(const j of [-4.6,3.1]){
    box(s+j,x-side*.31,4.95,.52,.48,.81,'#a4abb8')
    box(s+j,x-side*.6,4.95,.08,.37,.58,'#3f5066')
   }
   for(const j of [-4.95,0,4.95]){
    box(s+j,x-side*1.26,1.42,.33,2.66,.33,plaster)
    box(s+j,x-side*1.26,.53,.37,.72,.37,'#625960')
    glow(s+j,x-side*1.54,2.65,1.6)
   }
   if(s%24===0){
    box(s,x-side*.43,5.87,1.7,1.04,.17,'#252b47')
    panel(tile,s-.11,x-side*.43,5.87,1.66,1)
   }
  }
  function train(s,side){
   const x=side*12
   box(s,x,1.95,3,3.23,16.62,'#c4d7e2')
   panel(24,s,x-side*1.53,1.98,16.44,3.18,side*Math.PI/2)
   box(s,x,3.78,2.21,.47,13,'#84949d')
   box(s-8.34,x,2.4,2.76,1.61,.126,'#14223c')
   box(s-8.37,x,.81,3,.49,.17,'#ac2444')
   for(const k of [-1,1]){
    box(s-8.49,x+k,.99,.35,.18,.12,white)
    glow(s-8.59,x+k,1,2.3)
   }
  }
  function station(){
   // At-grade Ampang Line platforms, curved steel canopy and a stopped train.
   box(40,-9.26,.36,3.09,.72,112,'#465477')
   box(40,-8.03,.77,.24,.096,112,gold)
   for(const x of [-12.7,-11.3])box(40,x,.08,.1,.18,121,'#a2abc2')
   for(let s=-9;s<95;s+=17)train(s,-1)
   for(let j=0;j<12;j++){
    const a=j/12*Math.PI,b=(j+1)/12*Math.PI
    const x=-11.4+4.92*Math.cos(a),X=-11.4+4.92*Math.cos(b)
    const y=5.12+2.12*Math.sin(a),Y=5.12+2.12*Math.sin(b)
    band(-15,96,x,X,y,Y,j%2?'#4c7499':'#6086a4')
    for(let s=-12;s<=96;s+=12)solid.rod(point(s,x,y-.05),point(s,X,Y-.05),.105,'#d6ecfc')
   }
   box(40,-6.51,5.11,.29,.28,112,'#d0e8f8')
   box(40,-6.47,4.94,.32,.098,112,'#ffad27')
   for(let s=-12;s<=96;s+=12){
    post(s,-7.44,0,5.17,.155,'#c1d2de')
    solid.rod(point(s,-7.44,3.47),point(s,-9.17,6.57),.097,'#dae9f3')
    box(s,-7.61,4.74,.28,.12,6,'#edffff')
    glow(s,-7.59,4.59,2.2,'#a2f5ff')
   }
   for(const s of [4,36,76])panel(16,s,-7.02,3.93,5.64,1.24,-1.45)
   for(const s of [14,57]){
    post(s,-7.05,0,2.78,.101)
    panel(17,s-.16,-6.98,3.53,2.72,1.71,-.16)
   }
  }
  function viva(s){
   // The mall follows the outside of the bend, including its canopy and roof.
   const x=17.89,n=s+3,part=((s-666)%12)/3
   frontage(s,n,x,0,3.6,3,part)
   frontage(s,n,x,3.6,15,28,part)
   band(s,n,x,x,-.38,0,'#4b5368')
   band(s,n,x,32,15,15,'#af7a79')
   band(s,n,32,32,-.38,15,'#704e67')
   band(s,n,16.68,x,3.59,3.59,'#ce9276')
   band(s,n,16.68,16.68,3.42,3.67,'#ffdcaf')
   band(s,n,17.7,x,14.72,14.72,'#dba880')
   band(s,n,17.7,17.7,14.63,14.81,'#ffdcaf')
   if(s%60===0){
    box(s,17.57,9.25,1.03,8.59,11.88,'#9e192d')
    panel(18,s,17.01,9.22,11.65,7.74,Math.PI/2)
    glow(s,16.94,5.66,4,'#ff7851')
   }
   if(s===666||n===858){
    const q=s===666?s:n,dir=q===666?-1:1
    panel(28,q,24.945,9.3,14.11,11.4)
    panel(3,q,24.945,1.61,14.11,3.98)
    box(q,24.945,3.59,14.2,.25,.49,'#ffdcaf')
    box(q,24.945,9.27,10.16,7.7,.64,'#9e192d')
    panel(18,q+dir*.37,24.945,9.27,10.04,7.58)
    for(const d of [x,32])box(q,d,7.46,.43,15.21,.44,'#b78c82')
   }
  }
  if(puduRoute){
   puduStreet(start,end,{route,gpu,day,solid,tiles,inside,point,box,band,mark,post,
    panel,glow,lamp,palm,verge,roadbed,gantry,building,shop,rand})
   return bake()
  }
  bridges(start,end,{route,solid,tiles,glows})
  for(let s=start;s<end;s+=3){
   const local=s<648,up=elevated(s)
   roadbed(s)
   if(s>=-24&&s<100&&s%6===0)mark(s,s+.5,0,.12,'#fff4dc')
   if(s%36===12&&s>=100&&!nearCrossing(s,1))lamp(s,-1,local)
   if((s%36===30||s===6)&&!nearCrossing(s,1))lamp(s,1,local)
   if(s>=666&&s<858)viva(s)
   if(s>=618&&s%6===0){
    boundary(s,-1)
    if(s<666||s>=858)boundary(s,1)
   }
   if(s%12===0){
    if(!up&&s>100&&s<3900&&s%24===0&&!nearCrossing(s,4)){
     if(s%72===0)palm(s,-1,8.8)
     else if(!shopArea(s)||s>620)verge(s,-1,11)
     if(!mall(s)&&s>640)verge(s,1,20)
    }
    for(const side of [-1,1]){
     const stationSide=s<111&&side<0
     if(shopsHere(s,side)){
      if(walled(s,side))courtyard(s,side)
      else shop(s,side)
     }
     if(s%48===0&&!up&&!stationSide&&s<643&&!nearCrossing(s+3,6)&&!hasShop(s,side))palm(s+3,side,8.06)
     if(s>=660&&s%48===0&&!up&&!mall(s)&&!nearCrossing(s,7)&&!hasShop(s,side))palm(s,side,side<0?14:20)
    }
   }
   if(local&&s%24===0){
    const x=7.48
    post(s,x,0,7.75,.108,'#39415d')
    box(s,x,7.21,1.64,.11,.13,'#3f4c5e')
    if(s<624&&!nearCrossing(s+12,13))for(const d of [-.65,.08,.65]){
     for(let i=0;i<4;i++){
      const sag=t=>7.29-Math.sin(t*Math.PI/4)*.72
      solid.rod(point(s+6*i,x+d,sag(i)),point(s+6*i+6,x+d,sag(i+1)),.019,'#151c30',3)
     }
    }
   }
   if(s%24===0){
    const open=up||s>=880&&s<955
    const side=(s%48===0?-1:1),residential=s<640||s>=1680&&s<2112
    if(!mall(s)&&!open&&s>32&&!nearCrossing(s,21)&&!nearRamp(s,side,14)){
     building(s,side,side<0?15+rand()*10:20+rand()*9,13,25+rand()*10,residential?5+Math.floor(5*rand()):7+Math.floor(rand()*9),residential?[0,1,29][Math.floor(rand()*3)]:2)
    }
    if(open&&s%72===0&&s%288!==0&&!nearCrossing(s,28)){
     const dist=42+rand()*18
     if(!nearRamp(s,side,dist-5)&&Math.abs(s-2820)>60)
      building(s,side,dist,18,33,5+Math.floor(rand()*7),rand()>.6?3:2,-route.at(s).y)
    }
   }
   if(s>620&&s<3920&&s%60===12){
    box(s,-5.85,1.14,.3,.6,.3,'#14172c')
    glow(s,-5.77,1.48,1.11,'#ff8052')
   }
  }
  // A second line of apartments breaks up the open sight lines where
  // the lower street emerges from under the ramps.
  for(const [s,side,d,floors] of [
   [633,-1,21,4],[696,-1,25,6],[781,-1,34,4],[844,-1,23,5],
   [945,1,31,4],[1145,-1,32,5],[1320,1,34,5],
   [2215,1,27,4],[2490,-1,42,6],[2640,1,33,5],
   [3110,1,29,5],[3165,1,31,4],[3202,1,28,6],[3405,-1,24,4],[3610,1,38,5]
  ])if(inside(s))building(s,side,d,12,26,floors,s%2?1:2,-route.at(s).y)
  if(inside(40))station()
  if(inside(648)){
   // Wrap the median around the end of the closed carriageway.
   box(648,11.11,.34,9.86,.86,.46,'#51637b')
   box(648,11.11,.79,9.86,.09,.5,'#bac9d6')
   for(let i=0;i<16;i++){
    const x=6.2+i*.614
    solid.q(point(647.73,x,.17),point(647.73,x+.617,.17),
     point(647.73,x+.82,.74),point(647.73,x+.207,.74),i%2?'#161f36':gold)
   }
   for(const side of [-1,1]){
    const x=side*5.84
    box(647.92,x,.58,.61,.89,.23,'#19233a')
    for(const y of [.29,.57,.85])box(647.79,x,y,.59,.118,.05,gold)
   }
  }
  if(inside(766)){
   building(766,1,25,19,42,17,3)
   panel(19,766,24.78,44,30,9.44,Math.PI/2)
  }
  // Closed side streets, crossing paint, roadside drains and traffic signals.
  for(const s of [97,262,396,530,617])if(inside(s)){
   for(let j=-7;j<=7;j++)mark(s,s+3.05,j*.68,.37,'#bfc4d1',.042)
   mark(s-1,s-.64,0,10.42,'#d5d4d4',.042)
   for(const side of [-1,1]){
    const x=side*6.52
    post(s+4,x,0,4.85,.088,'#3b4962')
    box(s+4,x,4.54,.51,1.42,.42,'#0d1326')
    for(let j=0;j<3;j++)box(s+3.765,x,4.12+j*.42,.27,.28,.08,j?'#25324a':'#59ffd7')
    glow(s+3.68,x,4.12,1.84,'#38ffda')
    for(let j=0;j<5;j++)mark(s-4+j*.21,s-3.89+j*.21,5.49*side,.26,'#161831',.04)
   }
  }
  for(const [s,tile] of [[21,22],[146,25],[376,22],[612,23],[951,23],[1980,23],[3203,23]]){
   if(!inside(s))continue
   post(s,-6.89,0,2.36,.077)
   panel(tile,s-.26,-6.81,2.67,3.32,.88,-.21)
  }
  for(const [s,l,r] of signs)if(inside(s))gantry(s,l,r)
  for(const s of [124,264,427,550,1683,1872,2730,2883,3063]){
   if(!inside(s))continue
   for(let i=0;i<5;i++)mark(s-i*2.12,s-i*2.12+.35,0,10.05,'#f4ae49',.032)
   if(s>660){
    post(s-16,-6.82,0,1.72,.08)
    panel(31,s-16.28,-6.78,2.14,3,1.14,-.27)
   }
  }
  for(const s of [12,3903])if(inside(s)){
   for(let j=-10;j<10;j++)for(let i=0;i<2;i++){
    mark(s+i*.5,s+(i+1)*.5,j*.5+.25,.5,(i+j)%2?'#242b45':white,.036)
   }
  }
  return bake()
  function bake(){
   for(let i=0;i<panels.length;i++)if((!day||i!==3)&&batches[i].idx.length)group.add(new T.Mesh(batches[i].geo(),panels[i]))
   root.add(group)
   return group
  }
 }
 function release(g){
  root.remove(g)
  for(const mesh of g.children)mesh.geometry.dispose()
 }
 return {root,theme,headlights,update(s,cam){
  // Keep the previous shoulder in frame during slides. Wide crossings can
  // reach into the fog well before their centre is inside view distance.
  const from=Math.max(0,Math.floor((s-18)/span)),to=Math.floor((s+klNight.range[1]+126)/span)
  for(const [key,g] of chunks)if(key<from||key>to+1){release(g);chunks.delete(key)}
  for(let i=from;i<=to+1;i++){
   if(!chunks.has(i))chunks.set(i,build(i*span-48))
   chunks.get(i).visible=i<=to
  }
  sky.position.copy(cam.position)
 },dispose(){
  for(const g of chunks.values())release(g)
  chunks.clear()
  for(const asset of [...panels,...maps])asset?.dispose()
 }}
}
