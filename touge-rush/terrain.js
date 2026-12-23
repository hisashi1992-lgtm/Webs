import * as T from './lib/three.module.min.js'
import {v,Batch,shade,rng} from './geometry.js'
import {themes,panorama,pavement,signs,shopTiles} from './materials.js'

import {treeline,lightMap} from './night-art.js'
import {nightSector} from './roadside.js'
import {nightLight} from './night-light.js'

const white='#faf4e5',span=126
export function terrain(idx,route,gpu=true){
 const t=themes[idx],night=!!(t.night||t.dusk),root=new T.Group()
 const morning=idx===1,lookout=idx===2,maple=idx===3,coast=idx===4,snow=idx===5
 const seed=route.data.seed,rand=rng(seed)
 const isBridge=s=>coast&&((s>=-8&&s<162)||(s>=1392&&s<1532)||(s>=2240&&s<2380))
 const village=s=>(!coast&&s>=-12&&s<68)||(s>route.length-70&&s<route.length+84)
 const hillSide=s=>isBridge(s)?0:coast?-1:Math.floor((s+150)/460)%2===0?-1:1
 const bankHeight=s=>(coast?3.65:2.92)+1.18*Math.sin(s*.029)+.61*Math.cos(s*.076)
 const stage={...t,coast,snow,maple,bankHeight}
 const profile=s=>({q:s,shops:village(s),bank:hillSide(s),bridge:isBridge(s),awana:idx===1})
 const sky=panorama(idx),asphalt=pavement(true),atlas=signs(route),chunks=new Map()
 root.add(sky)
 const trees=treeline(t.leaves),halo=lightMap(),basic={side:T.DoubleSide,vertexColors:true}
 const panels=[null,asphalt,atlas].map(map=>new T.MeshBasicMaterial({...basic,map}))
 panels.push(new T.MeshBasicMaterial({...basic,map:trees,alphaTest:.43,alphaToCoverage:gpu}))
 panels.push(new T.MeshBasicMaterial({...basic,map:halo,transparent:true,opacity:.94,depthWrite:false,blending:T.AdditiveBlending,fog:false}))
 const headlights=night&&gpu?nightLight(panels[1],panels[0],panels[2]):null
 const cube=new T.BoxGeometry(),paint=new T.MeshBasicMaterial()
 const m=new T.Object3D(),p=(s,x,y)=>{const a=route.at(s,x);return v(a.x,a.y+y,a.z)}
 const offset=(a,x,y,z)=>v(a.x+x*Math.cos(a.h)-z*Math.sin(a.h),a.y+y,a.z+x*Math.sin(a.h)+z*Math.cos(a.h))
 function build(start){
  const end=start+span,rand=rng(seed+start*173),group=new T.Group(),instances=[]
  const batches=panels.map(()=>new Batch()),[props,surface,sign,foliage,halos]=batches
  const detail=nightSector({route,seed,start,point:p,offset,profile,inst,band,solid:props,road:surface,sign,foliage,halos,stage})
  function inst(_type,s,x,y,w,h,d,tint,turn=0){
   const a=route.at(s,x)
   m.position.set(a.x,a.y+y,a.z);m.scale.set(w,h,d);m.rotation.set(0,-a.h+turn,0);m.updateMatrix()
   instances.push({matrix:m.matrix.clone(),color:tint})
  }
  function box(s,x,y,w,h,d,c){
   const a=route.at(s,x);props.box(a.x,a.y+y,a.z,w,h,d,c,a.h)
  }
  function board(tile,s,x,y,w,h,rotation=0,tint=white){
   const a=route.at(s,x),dir=a.h+rotation
   const pt=(i,j)=>v(a.x+i*w*Math.cos(dir)*.5,a.y+y+j*h*.5,a.z+i*w*Math.sin(dir)*.5)
   const u=(tile%4)*.25,l=1-Math.floor(tile/4)*.125
   sign.q(pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1),tint,u+.001,l-.124,u+.249,l-.001)
  }
  function band(s,n,l,r,y,Y,c,c2=c){
   props.q(p(s,l,y),p(s,r,Y),p(n,r,Y),p(n,l,y),c,0,0,1,1,c2)
  }
  let bend=route.turns.findIndex(t=>t.end>start)
  for(let s=start;s<end;s+=2){
   const n=s+2,k=route.at(s).k,hill=hillSide(s),inTown=village(s),turn=Math.abs(k)>.015
   if(bend!==-1&&route.turns[bend].end<=s)bend=bend<route.turns.length-1?bend+1:-1
   const segment=profile(s)
   detail.surface(s,n,segment,route.turns[bend])
   for(const f of [-1,1]){
    detail.shoulder(s,n,f,segment)
    if(snow){
     band(s,n,f*5.27,f*5.84,.019,.492,'#c0cfe6')
     band(s,n,f*5.84,f*6.866,.492,.582,'#f7fbff')
     band(s,n,f*6.866,f*7.2,.582,.02,'#aec8e5')
    }
    if(isBridge(s)){
     band(s,n,f*5.99,f*5.99,.72,1.095,'#157aab')
     band(s,n,f*5.86,f*6.129,1.10,1.10,'#edfdff')
    }
    const hillHere=!inTown&&f===hill
    const bank=q=>!village(q)&&hillSide(q)===f?bankHeight(q):0
    const h1=bank(s),h2=bank(n)
    band(s,n,f*5.65,f*6.78,-.01,.016,inTown?t.edge:t.land)
    if(inTown){
     const open=s<68&&(morning||lookout||f>0&&(maple||snow))
     // A paved apron with a short fence at the edge of each overlook.
     band(s,n,f*6.76,f*13,.012,.014,snow?'#c5ddf7':night?'#2c2a43':'#647078')
     if(open){
      const rail=lookout||morning?8.5:7.42
      const metal=maple?'#b62b1c':t.edge
      for(const y of [.48,.89])band(s,n,f*rail,f*rail,y,y+.109,metal)
      if(s%3===0)inst(0,s,f*rail,.533,.15,1.13,.15,metal)
      if(s%4===0){
       if(!lookout||f<0)detail.tree(s,10.83*f,-.24,5.2,2.24,3)
       if(snow||morning&&f<0)detail.tree(s,f*(13+rand()*4),-.8,8.1,9+rand()*5,snow?1:2)
       if(lookout&&f<0&&s%12===0)detail.tree(s,f*14,-.25,7,10+rand()*6,0)
      }
     }
    }
    if(h1>0||h2>0){
     sign.q(p(s,f*6.74,-.04),p(n,f*6.74,-.04),p(n,f*7.72,h2),p(s,f*7.72,h1),shade(t.brick,.66+.1*Math.sin(s*.41)),.002,.377,.248,.498,shade(t.brick,1.54))
     props.q(p(s,f*7.66,h1),p(n,f*7.66,h2),p(n,f*7.98,h2),p(s,f*7.98,h1),snow?'#effaff':t.edge)
     if(s%6===0&&h1&&h2){
      props.rod(p(s,f*6.69,.12),p(s,f*7.65,h1),.061,t.brick,4)
      if(!snow)detail.tree(s,f*8.64,h1-.63,4,1.65,3)
     }
    }
    const outer=(q,h)=>village(q)?-.29:h>0?h+8:coast?-38:-9
    if(!isBridge(s))props.q(p(s,f*(h1?7.7:6.73),h1-.03),p(n,f*(h2?7.7:6.73),h2-.03),p(n,f*23,outer(n,h2)),p(s,f*23,outer(s,h1)),t.land)
    // Close the seabound face of the headland where it meets a viaduct.
    if(coast&&f===-1){
     const height=bankHeight(s)
     const foot=(u,x)=>p(u,-x,-61)
     props.q(p(s,-23,height+8),p(n,-23,bankHeight(n)+8),foot(n,23),foot(s,23),'#2f5057')
     if(isBridge(s)){
      props.q(p(s,-23,height+8),p(n,-23,bankHeight(n)+8),p(n,-18,-5),p(s,-18,-5),'#326049')
      props.q(p(s,-18,-5),p(n,-18,-5),foot(n,18),foot(s,18),'#203e4b')
      if(s%4===0){
       detail.tree(s,-21,-1.7,8,10+rand()*6,2)
       detail.tree(s,-19,-4.6,7,6.5,3)
      }
     }
     if(isBridge(s)!==isBridge(s-2)){
      const edge=p(s,-6.72,-.03),ridge=p(s,-7.73,height),top=p(s,-23,height+8)
      props.tri(edge,ridge,top,'#214738')
      props.q(edge,top,foot(s,23),foot(s,6.72),'#294952')
      for(let j=0;j<5;j++)detail.tree(s,-8.8-j*2.9,-1,6,5+j*2,2)
     }
    }
    if(!hillHere&&!inTown){
     band(s,n,f*5.77,f*5.77,.398,.711,shade(t.edge,1.03))
     band(s,n,f*5.74,f*5.84,.716,.716,white)
     band(s,n,f*5.749,f*5.749,.51,.57,shade(t.edge,.72))
     if(s%4===0)inst(2,s,5.88*f,.43,.15,.9,.14,t.brick)
    }
    if(!inTown&&Math.abs(k)>.012&&f*k<0&&s%12===0&&(coast||s%36!==0||(s%72===0?-1:1)!==f)){
     const x=6.13*f
     inst(2,s,x,.92,.1,1.84,.11,'#747384')
     board(k>0?1:0,s-.102,x,1.8,1.57,.8,-f*.48)
     if(night)detail.glow(s-.28,x,1.8,2.36,.74,'#f35f27')
    }
    if(turn&&s%6===0){
     band(s,s+.26,f*4.22,f*4.87,.031,.031,'#fff3de')
     band(s,s+.26,f*.34,f*.89,.031,.031,'#fff3de')
    }
   }
   if(!coast&&s%36===0){
    const side=s%72===0?-1:1,x=6.07*side,post=night?'#3a445e':'#68768b'
    inst(0,s,x,3.23,.15,6.56,.148,post)
    inst(0,s,x,.87,.258,1.74,.26,'#242633')
    for(const y of [.48,1.04,1.6])inst(0,s,x,y,.263,.205,.27,'#ed9825')
    props.rod(p(s,x,6.31),p(s,4.63*side,7.22),.076,post)
    inst(0,s,4.27*side,7.2,1.14,.172,.43,post)
    inst(0,s,4.27*side,7.09,1.05,.088,.393,night?'#ffe6a6':'#b8c9d8')
    if(night){
     detail.glow(s-.25,4.27*side,7.08,6.25,4.98,'#fff4d5')
     detail.glow(s-.23,4.27*side,7.08,8.1,.79,'#ffd58f')
     inst(0,s,x-side*.08,4.03,.036,4.64,.151,'#cc8b53')
    }
   }
  }
  // Traditional storefronts, eaves and roadside vending machines.
  function shop(s,f,tile){
   if((morning||lookout||coast)&&s<68)return
   if((snow||maple)&&f===1&&s<68)return
   if(s===7&&idx>2)tile=maple?20:22
   if(coast&&s===route.length-57)tile=21
   const x=f*10.9,h=5.81+rand()*.97,a=route.at(s,x)
   const facade=tile===6?1:tile===11?2:tile===7||tile===22?0:3
   const u=facade*.25+.002,wall=night?'#252134':'#594546'
   box(s,x,h*.5-.6,6.78,h+1.2,9.86,wall)
   function face(point){
    sign.q(point(-1,-.16),point(1,-.16),point(1,h),point(-1,h),white,u,.002,u+.246,.248)
   }
   face((k,y)=>offset(a,k*3.419,y,4.953))
   face((k,y)=>offset(a,-3.411*f,y,k*f*4.93))
   // Timber awnings and a pitched tile roof on each individual shop.
   for(const z of [-1,1]){
    const end=(i,j)=>offset(a,i*4.1,h+.05+1.44*j,z*5.48*(1-j))
    props.q(end(-1,0),end(1,0),end(1,1),end(-1,1),snow?'#deeafe':'#1b2036',0,0,1,1,snow?'#fff':'#3e405b')
    props.tri(offset(a,z*3.4,h,5.48),offset(a,z*3.4,h,-5.48),offset(a,z*3.4,h+1.44,0),wall)
   }
   box(s,x,h,8.32,.189,11.07,'#16182a')
   box(s,x,h+1.46,8.42,.15,.19,snow?'#eefaff':'#454863')
   box(s,7.34*f,h*.5,.75,.18,10.26,'#251d2b')
   board(tile,s,6.907*f,h*.5+.33,4.91,.81,f*Math.PI*.5)
   box(s-4.25,f*6.79,3.6,.75,2.46,.22,'#2c2431')
   const label=route.at(s-4.25,6.79*f)
   const vertex=(i,j)=>offset(label,i*.351,3.6+j*1.18,.15)
   const X=shopTiles.indexOf(tile)/16
   sign.q(vertex(-1,-1),vertex(1,-1),vertex(1,1),vertex(-1,1),white,X+.001,.626,X+.0615,.749)
   if(facade===2||facade===1){
    box(s-4.9,f*6.82,.985,.76,2.1,1.19,'#9e1527')
    board(10,s-4.9,f*6.42,.985,1.17,2.05,f*Math.PI*.5)
   }
   for(const j of [-2.76,2.76]){
    const q=s+j
    props.rod(p(q,6.79*f,2.27),p(q,6.79*f,2.79),.18,'#f74623',8)
    box(q,6.79*f,2.8,.224,.1,.23,'#311c27')
    if(night)detail.glow(q-.21,6.72*f,2.54,1.95,1.57,'#ff5531')
   }
   detail.tree(s,f*16.6,-.7,10,11+rand()*3,maple?2:0)
  }
  for(const [s,f,n] of [[7,-1,5],[22,-1,6],[37,-1,11],[15,1,7],[32,1,5],[51,1,11],[route.length-57,-1,7],[route.length-31,1,5],[route.length-13,-1,11],[route.length+17,1,6]])if(s>=start&&s<end)shop(s,f,n)
  for(let s=start;s<end;s++){
   // Ridge rest stop and bus shelter. The far side is open to the valley.
   if((lookout||morning)&&s===10){
    for(const d of [-3,3]){
     inst(0,s+d,-8.22,1.35,.115,2.95,.13,'#171e35')
     inst(0,s+d,-6.63,1.35,.115,2.95,.13,'#172338')
    }
    box(s,-7.48,2.83,2.36,.16,6.86,'#202b42')
    box(s,-7.48,2.95,2.4,.105,6.92,morning?'#3c949c':'#656a85')
    box(s,-8.24,1.39,.12,2.72,6.04,'#2b3b53')
    board(15,s-3.27,-7.54,2.02,2.1,1.23)
    if(morning){
     for(const d of [0,1.8]){
      box(s+d,-7.73,.55,.66,.13,1.61,'#b67c3e')
      box(s+d,-8.01,.89,.106,.62,1.61,'#c88841')
      for(const z of [-.62,.62])box(s+d+z,-7.69,.25,.48,.5,.11,'#394349')
     }
    }else{
     for(let j=0;j<3;j++){
      const q=s-1.96+j*1.48
      box(q,-7.46,1.14,.89,2.28,1.42,j===1?'#1c668e':'#c32731')
      board(10,q,-6.994,1.14,1.38,2.18,-Math.PI*.5)
      detail.glow(q,-6.85,1.87,2.4,2,'#ffdeb6')
     }
    }
   }
   // Vermilion gates and lanterns on the maple route.
   if(maple&&(s===16||s===54||s%472===155||s%472===178||s===route.length-36)){
    for(let f of [-1,1]){
     box(s,f*6.19,3.42,.45,6.87,.45,'#c9361d')
     box(s,f*6.19,.56,.54,1.12,.54,'#2f2630')
     box(s,4.83*f,4.98,.065,.81,.065,'#37222b')
     box(s,4.83*f,4.46,.41,.59,.41,'#ff9b28')
     box(s,4.83*f,4.78,.28,.083,.31,'#2f2630')
     box(s,4.83*f,4.13,.23,.084,.28,'#392b28')
     detail.glow(s-.24,4.83*f,4.46,3,2.87,'#ff8627')
    }
    box(s,0,5.44,14.18,.294,.31,'#d93c1a')
    box(s,0,6.748,14.77,.48,.54,'#c63018')
    box(s,0,7.07,15.33,.232,.83,'#232231')
    box(s,0,6.06,1.28,1.35,.31,'#271c23')
    board(17,s-.236,0,6.06,1.31,1.14)
   }
   if(maple&&s%16===0){
    for(let f of [-1,1]){
     detail.tree(s,f*(village(s)?14.6:10.28),village(s)?-.6:.05,8.75,9.4,2)
     if(!village(s)||f===1&&s<68&&s!==16){
      inst(2,s,f*6.29,.962,.11,1.97,.11,'#42242b')
      inst(3,s,f*6.29,2.06,.298,.483,.29,'#ffac3c')
      inst(3,s,f*6.29,2.329,.399,.088,.39,'#462535')
      detail.glow(s-.21,f*6.28,2.1,2.16,2.28,'#ff9e39')
     }
    }
   }
   // Blue bridge towers, handrails and suspension stays.
   if(coast&&isBridge(s)&&s%30===0){
    for(let f of [-1,1]){
     const steel='#147ca8',x=f*6.32
     box(s,x,5.4,.754,12.48,.956,steel)
     box(s,x,1.26,.882,2.52,1.16,'#e2e6e2')
     box(s,x,11.72,.37,.246,.31,'#f54a30')
     for(let j of [-12,-8,-4,4,8,12])props.rod(p(s,x,7.65+.21*Math.abs(j)),p(s+j,x,1.04),.072,'#ebf8ff',4)
     props.rod(p(s,x,5.92),p(s,x*.55,8.96),.283,steel,4)
    }
    box(s,0,9.13,13.32,.694,.847,'#0d6692')
    box(s,0,9.52,13.34,.11,.872,'#bfe5ed')
   }
   if(coast&&s%456===306&&!isBridge(s)){
    const q=p(s,17,-7)
    props.rod(q,q.clone().add(v(0,17,0)),2.11,'#fff4e9',12,1.017)
    props.rod(q.clone().add(v(0,12,0)),q.clone().add(v(0,14,0)),1.43,'#e43731',12,1.28)
    box(s,17,10.06,2.86,.428,2.86,'#28415a')
    box(s,17,11.22,1.98,2.025,1.98,'#fff5b7')
    props.rod(p(s,17,12.19),p(s,17,13.88),1.93,'#db452d',12,.19)
   }
   if(snow){
    if(s%10===0){
     for(const f of [-1,1]){
      // Leave the face of the yellow curve warning and the lamp posts clear.
      if(f<0&&Math.abs((s-52)-168*Math.round((s-52)/168))<=2)continue
      if(s%36===0&&f===(s%72===0?-1:1))continue
      inst(2,s,5.983*f,1.41,.114,2.82,.108,'#fd4339')
      for(let j=0;j<3;j++)inst(3,s,5.983*f,1.14+j*.55,.123,.282,.127,'#fff')
     }
    }
    if(s%18===0){
     if(!village(s))detail.tree(s,9.51,-1,7.53,12.4,1)
    }
   }
   if((s-29)%336===0&&s>0&&s<route.length-110){
    box(s,-5.98,3,.144,6,.152,t.edge)
    box(s,-4.14,5.7,3.86,.14,.14,t.edge)
    box(s,-2.5,5.58,4.53,2.16,.14,'#223848')
    board(coast?18:snow?19:s===29?2:3,s-.107,-2.5,5.58,4.45,2.09)
   }
   if((s-52)%168===0){box(s,-5.73,1.41,.096,2.82,.092,t.edge);board(s===52?14:4,s-.086,-5.73,2.48,1.14,.881,.17)}
   if(!coast&&s%490===147){
    for(let j of [-1,1])box(s+j*1.9,-8.42,2.79,.43,5.58,.43,'#c03524')
    box(s,-8.42,4.32,.44,.29,5.61,'#c03524');box(s,-8.42,5.61,.56,.46,6.12,'#cd3621');box(s,-8.42,5.93,.66,.29,6.89,'#241c28')
   }
   if(s===route.length||s===-4){
    for(let i=0;i<18;i++)for(let j=0;j<2;j++)band(s+j*.57,s+(j+1)*.57,-5+i*10/18,-5+(i+1)*10/18,.038,.038,(i+j)%2?white:'#1a1922')
    if(s>0){
     for(let f of [-1,1])box(s,5.9*f,3.15,.28,6.3,.25,black)
     board(12,s,0,5.39,6,1.82);for(let f of [-1,1])board(13,s,f*4.52,5.39,3.04,1.82)
    }
   }
  }
  for(let i=0;i<batches.length;i++){
   const batch=batches[i]
   if(batch.idx.length)group.add(new T.Mesh(batch.geo(),panels[i]))
  }
  if(instances.length){
   const o=new T.InstancedMesh(cube,paint,instances.length)
   instances.forEach(({matrix,color},i)=>{o.setMatrixAt(i,matrix);o.setColorAt(i,new T.Color(color))})
   o.computeBoundingSphere();group.add(o)
  }
  root.add(group)
  return group
 }
 // Recycle each flake individually at the edges of a camera-centred volume.
 // World-space motion stays continuous even through a fast change of direction.
 let snowfall
 if(snow){
  const f=new Batch(),particles=[]
  for(let i=0;i<670;i++){
   particles.push({x:rand()*34,z:rand()*34,y:rand()*13,d:.009+rand()*.027})
   f.tri(v(),v(),v(),'#fff')
  }
  const flakes=f.mesh(),positions=flakes.geometry.attributes.position
  positions.setUsage(T.DynamicDrawUsage)
  flakes.frustumCulled=false
  root.add(flakes)
  const wrap=(x,w)=>x-w*Math.round(x/w)
  snowfall=(cam,time)=>{
   const a=cam.position,wind=Math.sin(time*.71)*.55
   flakes.position.copy(a)
   const cs=Math.cos(cam.rotation.y),sn=-Math.sin(cam.rotation.y)
   let j=0
   for(const particle of particles){
    const x=wrap(particle.x+wind+time*.34-a.x,34),z=wrap(particle.z-a.z,34)
    const y=wrap(particle.y-time*(1.03+particle.d*33)-a.y,13)
    const d=particle.d*Math.min(1,(x*x+y*y+z*z)*.24)
    positions.setXYZ(j++,x-cs*d,y-d,z-sn*d)
    positions.setXYZ(j++,x+cs*d,y-d,z+sn*d)
    positions.setXYZ(j++,x,y+d,z)
   }
   positions.needsUpdate=true
  }
 }
 function release(group){
  root.remove(group)
  for(const mesh of group.children){
   if(mesh.isInstancedMesh)mesh.dispose()
   else mesh.geometry.dispose()
  }
 }
 // Keep one extra sector ready ahead of the car, including on a restart.
 return {root,sky,headlights,update(s,cam,time){
  const from=Math.floor((s+5)/span),to=Math.floor((s+t.range[1]+68)/span)
  for(const [i,g] of chunks)if(i<from||i>to+1){release(g);chunks.delete(i)}
  for(let i=from;i<=to+1;i++){
   if(!chunks.has(i))chunks.set(i,build(i*span-42))
   chunks.get(i).visible=i<=to
  }
  snowfall?.(cam,time)
  sky.position.copy(cam.position)
 },dispose(){
  for(const group of chunks.values())release(group)
  chunks.clear()
  for(const asset of [cube,paint,...panels,asphalt,atlas,halo,trees])asset.dispose()
 }}
}
const black='#171625'
