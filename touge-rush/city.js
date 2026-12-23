import * as T from './lib/three.module.min.js'
import {Batch,v,rng,shade,color} from './geometry.js'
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
const bridges=[[106,'walk'],[655,'walk'],[878,'walk'],[1610,'rail'],[1835,'road'],[2382,'road'],[2666,'road'],[3000,'road'],[3298,'walk'],[3807,'walk']]

export function kualaLumpur(route,gpu){
 const root=new T.Group(),sky=skyline(gpu),chunks=new Map()
 root.add(sky)
 const maps=[null,pavement(true),cityAtlas(),lightMap(),fronds(),treeline()]
 const panels=maps.map((map,i)=>new T.MeshBasicMaterial({
  map,side:T.DoubleSide,vertexColors:true,...(i>=4?{alphaTest:.38,alphaToCoverage:gpu}:{}),
  ...(i===3?{transparent:true,depthWrite:false,opacity:.92,blending:T.AdditiveBlending}:{}),
 }))
 const headlights=gpu?nightLight(panels[1],panels[0],panels[2],4):null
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
   const x=side*6.32,u=x-side*2.05,h=short?6.25:8.45
   post(s,x,0,h-.93,.104,'#8594ab',.069)
   solid.rod(point(s,x,h-1),point(s,x-side*.96,h-.1),.066,'#8d92aa')
   solid.rod(point(s,x-side*.96,h-.1),point(s,u,h),.064,'#8997ad')
   box(s,u,h,.98,.13,.31,'#69768b')
   box(s,u,h-.098,.88,.08,.29,'#fff6cd')
   glow(s-.14,u,h-.14,6.4)
  }
  function palm(s,side,distance){
   const x=side*distance,h=5.1+rand()*3.4,w=h*1.13
   post(s,x,-.32,h+.36,.18,'#534056',.083)
   panel(-2,s,x,h-.48,w,w,0)
   panel(-2,s,x,h-.42,w*.79,w*.93,1.2)
  }
  function verge(s,side,distance){
   const w=6+rand()*4,x=distance*side
   panel(-3,s,x,5,w,11.4,.42*side)
   panel(-4,s-3,x-side*1.9,1.4,w,3.2,.72*side)
  }
  function lampTint(s,side){
   const u=(s-(side<0?12:30))*Math.PI/36
   return Math.pow(Math.abs(Math.cos(u)),6)
  }
  function roadbed(s){
   const n=s+3,local=s<648,up=elevated(s),edge=5.67
   // Crossfall light bands carry the pools under each sodium lamp from
   // the pavement onto the white edge lines and shoulder.
   for(const side of [-1,1]){
    const light=lampTint(s,side),next=lampTint(n,side)
    const base=color('#2b3b5e'),warm=color('#ac7363')
    const middle=color('#334265')
    const outer=base.clone().lerp(warm,light*.91)
    const end=base.clone().lerp(warm,next*.91)
    const x=side*edge,u=.5+side*.5
    road.q(point(s,0,0),point(s,x,0),point(n,x,0),point(n,0,0),middle,.5,s/18,u,n/18,middle)
    const offset=road.col.length-12
    outer.toArray(road.col,offset+3);end.toArray(road.col,offset+6)
    mark(s,n,side*5.18,.135,local?'#ffd06d':'#d1d9e6')
    if(!local&&s%9===0)mark(s,n,side*1.72,.14,'#e4e1d6')
    // Thin broken highlights on damp tar, avoiding an extra reflection pass.
    for(let j=0;j<(gpu?5:2);j++){
     const d=side*(2.92+rand()*2.22)
     mark(s+rand(),n-rand(),d,.016+rand()*.055,shade('#ffba89',.06+light*rand()*.34),.011)
    }
    if(local){
     band(s,n,x,side*10,.15,.15,shade('#696382',.35+light*.4),shade('#696382',.35+next*.4))
     band(s,n,x,side*5.9,.161,.161,'#62637a')
     band(s,n,side*7.78,side*7.82,.164,.164,'#23243c')
     band(s,s+.045,x,side*10,.165,.165,'#2c2d4d')
     band(s,n,x,x,0,.16,s%6===0?'#ede8d6':'#192338')
     band(s,n,side*9,side*32,0,0,'#202c42')
     mark(s,n,side*5.39,.083,'#ffbe3d')
     if(s%6===0)mark(s,s+.58,side*5.54,.12,'#212438')
    }else{
     // Jersey barrier, beveled faces, reflectors and an opposing carriageway.
     band(s,n,x,x-side*.22,-.03,.42,'#465170')
     band(s,n,x-side*.222,x-side*.222,.34,.43,'#181f3c')
     band(s,n,x-side*.22,x-side*.18,.42,1.01,shade('#8490ad',.39+light*.78),shade('#8490ad',.39+next*.78))
     band(s,n,x-side*.18,side*6.17,1.01,1.01,'#bdc4c8')
     band(s,n,x-side*.245,x-side*.245,.49,.61,'#303651')
     band(s,n,x-side*.24,x-side*.24,.9,.97,light>.4?'#ffdb80':'#e5b65c')
     if(s%6===0)band(s,s+.043,side*5.415,side*5.415,.43,.99,'#34425b')
     if(s%9===0)box(s,side*5.47,1.06,.17,.13,.21,side<0?'#ff8851':'#fff1b1')
     if(side>0){
      band(s,n,6.12,16,-.08,-.08,'#2c3850')
      if(s%9===0)mark(s,n,10.8,.15,'#a9b3c9',-.064)
      band(s,n,16,16,-.15,.73,'#687489')
     }
     if(!up&&side<0)band(s,n,-5.8,-34,-.24,-.24,'#202e47')
     if(!up&&side>0)band(s,n,16,36,-.24,-.24,'#202e47')
    }
    if(s%12===0&&side*route.at(s).k<-.006){
     const h=local?1.5:1.71
     post(s,side*6,0,h,.052)
     panel(side<0?21:20,s,side*5.96,h,1.62,.85,side*.48)
    }
   }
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
    box(s,side*6.1,h*.5,.24,h,.29,'#78859f')
    box(s,side*6.1,.68,.5,1.36,.61,'#9097ac')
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
    tiles.q(pt(-d,l,w),pt(d,l,w),pt(d,b,w),pt(-d,b,w),'#afbedc',u+.002,top-.123,u+.248,top-.002)
    const parts=Math.max(1,Math.round(width/23))
    for(let i=0;i<parts;i++){
     const z=w*(2*i/parts-1),Z=w*(2*(i+1)/parts-1)
     tiles.q(pt(-side*d,l,z),pt(-side*d,l,Z),pt(-side*d,b,Z),pt(-side*d,b,z),white,u+.002,top-.123,u+.248,top-.002)
    }
   }
   if(floors>=10){
    post(s,x,ground+h,4,.063,'#b5b9c8')
    glow(s,x,ground+h+4,1.84,'#ff1534')
   }
  }
  function shop(s,side){
   const tile=4+Math.abs(s/12+(side>0?1:3)+Math.floor(s/60))%4,x=side*9.8
   const facade=rand()<.5?'#867d92':'#5c6c83'
   box(s,x+side*3.5,4.5,7,9,11.7,facade)
   panel(tile,s,x-side*.07,2.05,11.58,4.11,side*Math.PI/2)
   panel(tile===4?29:tile%2,s,x-side*.08,6.47,11.62,4.58,side*Math.PI/2,'#a4b6d5')
   for(let j of [-4.6,3.1]){
    box(s+j,x-side*.31,4.95,.52,.48,.81,'#a4abb8')
    box(s+j,x-side*.6,4.95,.08,.37,.58,'#3f5066')
   }
   box(s,x-side*.16,4.23,.54,.14,11.72,'#192443')
   box(s,x-side*.67,2.78,1.76,.19,11.84,'#283045')
   box(s,x-side*1.5,2.66,.12,.16,11.76,['#f4415c','#30caca','#ffb95a','#6aa7ff'][tile-4])
   box(s,x,9.12,.84,.32,11.96,'#bda685')
   for(const j of [-4.95,0,4.95]){
    post(s+j,x-side*1.26,0,2.76,.09,'#ac96a0')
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
   // Ribbed red and cream retail frontage below the hotel block.
   box(s,25,7,14,16,12.63,'#9b6168')
   panel(28,s,17.89,9,12.53,11.76,Math.PI/2)
   panel(3,s,17.86,1.75,12.32,3.49,Math.PI/2)
   box(s,17.16,3.59,2.27,.41,12.53,'#ce9276')
   for(let y of [3.43,14.67])box(s,16.78,y,.33,.16,12.53,'#ffdcaf')
   if(s%48===0){
    box(s,17.33,9.25,.86,8.59,11.88,'#9e192d')
    panel(18,s,16.87,9.22,11.65,7.74,Math.PI/2)
    glow(s,16.21,5.66,4,'#ff7851')
   }
  }
  function overpass(s,type){
   const walk=type==='walk',rail=type==='rail'
   const y=walk?5.92:rail?7.3:9.3,turn=walk?0:rail?.28:-.39
   const span=walk?41:220,w=walk?3.4:rail?7.3:11.2
   const beam=(h,t,d,col,z=0)=>box(s-z*Math.cos(turn),-z*Math.sin(turn),y+h,span,t,d,col,turn)
   beam(0,walk?.72:1.28,w,'#737c92')
   beam(-.47,.61,w*.75,'#3b445e')
   beam(.75,.92,w,walk?'#384d71':'#8b94a9')
   beam(.36,.13,w+.08,'#ffad53')
   beam(1.29,.13,w+.09,'#e9dab9')
   for(const side of [-1,1]){
    const x=side*(walk?8.21:12.62)
    box(s-x*Math.sin(turn),x*Math.cos(turn),y/2-1,walk?.69:2.05,y+1,w*.54,'#58637b',turn)
   }
   if(!walk)for(const side of [-1,1])for(let d=33;d<108;d+=21){
    const x=side*d
    box(s-x*Math.sin(turn),x*Math.cos(turn),y/2-8,2.26,y+15,w*.54,'#4d566c',turn)
   }
   if(walk){
    beam(3.16,.31,4.04,'#2e536f')
    beam(2.95,.098,3.94,'#fff8ce')
    for(let x=-20;x<=20;x+=2){
     box(s-1.47,x,y+1.94,.091,2.21,.15,'#bec4cb')
     solid.rod(point(s-1.51,x,y+1.13),point(s-1.51,x+2,y+3.1),.053,steel)
    }
    panel(s<200?26:s<700?9:s<900?18:15,s-1.79,0,y+1.72,8.4,2.44)
   }else if(rail){
    beam(2.98,3.4,3.46,'#c4dbe6')
    for(let i=-2;i<=2;i++)panel(24,s-i*14*Math.sin(turn)-1.83,i*14*Math.cos(turn)-.53,y+2.98,13.92,3.4,turn)
   }else{
    for(let j=-2;j<=2;j++){
     const x=j*15*Math.cos(turn),S=s-j*15*Math.sin(turn)
     post(S,x,y+1,5.16,.08)
     glow(S,x,y+6.2,5.63)
    }
   }
   for(const x of [-4,0,4]){
    box(s-x*Math.sin(turn),x,y-.81,1.1,.085,.23,'#ffe8c3',turn)
    glow(s-x*Math.sin(turn),x,y-.94,3.9)
   }
  }
  // A second ramp rises across the road and turns away from the ring road.
  function ramp(s){
   const n=s+3,x=q=>-14+Math.sin((q-2240)*.013)*26
   const y=q=>10.1+Math.cos((q-2240)*.012)*2.4-Math.max(0,2180-q,q-3042)*.31
   const pt=(a,b,c)=>point(a,x(a)+b,y(a)+c)
   for(const [a,b,c,d,f] of [[-4,4,-1.6,-1.6,'#313956'],[-4,-4,-1.6,.66,'#646d87'],[4,4,-1.6,.66,'#75809a'],[-4,4,0,0,'#333d5a']]){
    solid.q(pt(s,a,c),pt(s,b,d),pt(n,b,d),pt(n,a,c),f)
   }
   for(const j of [-4.02,4.02]){
    solid.q(pt(s,j,.49),pt(s,j,.71),pt(n,j,.71),pt(n,j,.49),'#ffcb78')
    solid.q(pt(s,j,-1.36),pt(s,j,-1.22),pt(n,j,-1.22),pt(n,j,-1.36),'#2e3451')
   }
   if(s%30===0&&Math.abs(x(s))>10&&y(s)>0){
    box(s,x(s),y(s)/2-7,2.46,y(s)+11,2.46,'#596584')
    box(s,x(s),y(s)-2.22,6.7,1.4,2.61,'#717d94')
    post(s,x(s)+3,y(s),5.8,.083)
    glow(s,x(s)+3,y(s)+5.8,4.2)
   }
  }
  for(let s=start;s<end;s+=3){
   const local=s<648,up=elevated(s)
   roadbed(s)
   if(s>=2124&&s<3096)ramp(s)
   if(s>=-24&&s<100&&s%6===0)mark(s,s+.5,0,.12,'#fff4dc')
   if(s%36===12&&s>=100)lamp(s,-1,local)
   if(s%36===30||s===6)lamp(s,1,local)
   if(s%12===0){
    if(s>=672&&s<864)viva(s)
    if(!up&&s>100&&s<3900&&s%24===0){
     if(s%72===0)palm(s,-1,8.8)
     else if(!shopArea(s)||s>620)verge(s,-1,11)
     if(!mall(s)&&s>640)verge(s,1,20)
    }
    for(const side of [-1,1]){
     const stationSide=s<111&&side<0
     if(shopArea(s)&&!stationSide&&!(s>=1920&&s<2088&&side<0)&&!(s>3840&&side>0)){
      const block=Math.floor((s+(side<0?28:0))/48)
      if(local&&block%3===1){
       if(s%24===0)verge(s,side,10.66)
       if(s%48===0)building(s,side,12,10,21,5,1)
       box(s,side*7.42,.63,.34,1.05,11.3,'#394965')
      }else if(local||side<0)shop(s,side)
     }
     if(s%48===0&&!up&&!stationSide&&s<643)palm(s+3,side,8.06)
     if(s>=660&&s%48===0&&!up&&!mall(s))palm(s,side,side<0?14:18)
    }
   }
   if(local&&s%24===0){
    const x=7.48
    post(s,x,0,7.75,.108,'#39415d')
    box(s,x,7.21,1.64,.11,.13,'#3f4c5e')
    for(const d of [-.65,.08,.65]){
     for(let i=0;i<4;i++){
      const sag=t=>7.29-Math.sin(t*Math.PI/4)*.72
      solid.rod(point(s+6*i,x+d,sag(i)),point(s+6*i+6,x+d,sag(i+1)),.019,'#151c30',3)
     }
    }
   }
   if(s%24===0){
    const open=up||s>=880&&s<955
    const side=(s%48===0?-1:1),residential=s<640||s>=1680&&s<2112
    if(!mall(s)&&!open&&s>32){
     building(s,side,side<0?15+rand()*10:20+rand()*9,13,25+rand()*10,residential?5+Math.floor(5*rand()):7+Math.floor(rand()*9),residential?[0,1,29][Math.floor(rand()*3)]:2)
    }
    if(open&&s%72===0&&s%288!==0){
     building(s,side,38+rand()*25,18,33,7+Math.floor(rand()*8),rand()>.6?3:2,-14)
    }
   }
   if(s>=648&&s<900&&s%24===12)palm(s,1,16.12)
   if(s>620&&s<3920&&s%60===12){
    box(s,-5.85,1.14,.3,.6,.3,'#14172c')
    glow(s,-5.77,1.48,1.11,'#ff8052')
   }
  }
  if(inside(40))station()
  if(inside(766)){
   building(766,1,25,19,42,17,3)
   panel(19,766,24.78,44,30,9.44,Math.PI/2)
  }
  if(inside(680)){
   box(680,16.01,11.12,7.3,8.14,1.08,'#9e2332')
   panel(18,679.39,16.01,11.12,7.31,8.15)
  }
  if(inside(336))building(336,-1,24,14,37,7,29)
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
  for(const [s,type] of bridges)if(inside(s))overpass(s,type)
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
  for(let i=0;i<panels.length;i++)if(batches[i].idx.length)group.add(new T.Mesh(batches[i].geo(),panels[i]))
  root.add(group)
  return group
 }
 function release(g){
  root.remove(g)
  for(const mesh of g.children)mesh.geometry.dispose()
 }
 return {root,headlights,update(s,cam){
  const from=Math.floor((s+12)/span),to=Math.floor((s+klNight.range[1]+64)/span)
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
