// Mountain roads for the three short races and the continuous summit descent.
// All scenery uses route coordinates — no duplicated world or hard-coded compass bearings.
import * as T from './lib/three.module.min.js'
import {Batch,rng,shade,v,color} from './geometry.js'
import {themes,panorama,pavement} from './materials.js'
import {midnight,treeline,lightMap} from './night-art.js'
import {nightSector} from './roadside.js'
import {nightLight} from './night-light.js'
import {highlandAtlas} from './highland-art.js'

const pi=Math.PI,white='#fffbe4',gold='#ffd243',dark='#23222c'
const sides=[-1,1],span=120
const wrap=(x,m)=>((x%m)+m)%m

// The same silhouette is used for rainforest crowns and the low shrubs along the rail.
function crown(){
 const b=new Batch()
 b.rod(v(0,-.42,0),v(.02,.71,0),.032,'#9e6950',4,.016)
 for(let j=0;j<4;j++){
  const a=j*2.094,r=j===3?.27:.21
  const x=j===3?0:.16*Math.cos(a),z=j===3?0:.16*Math.sin(a),y=j===3?.8:.57+.043*j
  const pt=(k,d,h)=>v(x+Math.cos(a+k*pi/3)*d,y+h,z+Math.sin(a+k*pi/3)*d)
  for(let k=0;k<6;k++){
   const u=pt(k,r,0),q=pt(k+1,r,0)
   b.tri(u,q,pt(0,0,-r*.85),shade('#e3edff',.38+k*.026))
   b.tri(u,q,pt(0,0,r*.81),shade('#f8ffbe',.82+.28*Math.cos(a+k)))
  }
 }
 return b.geo()
}
function fern(){
 const b=new Batch()
 b.rod(v(0,-.23,0),v(.053,.79,0),.023,'#ac8b67',5,.014)
 for(let j=0;j<11;j++){
  const a=j*2.4,d=.26+(j%4)*.056,h=.87+j%3*.067
  const frond=(r,y,w=0)=>v(.053+r*Math.sin(a)+w*Math.cos(a),y,r*Math.cos(a)-w*Math.sin(a))
  const O=frond(0,.756),A=frond(.48*d,h,-.068),B=frond(.48*d,h,.068)
  const C=frond(.5*d,h+.033),end=frond(d,.535+j%4*.091)
  for(const q of [A,B]){
   const col=shade('#dcff90',.58+(j%3)*.18+(q===A?.09:.35))
   b.tri(O,q,C,col);b.tri(q,end,C,col)
  }
 }
 return b.geo()
}

// A single shared gondola shape with tinted windows, undercarriage and hangers.
function gondola(){
 const g=new Batch()
 g.box(0,0,0,2.28,.77,1.8,'#ec212a')
 g.box(0,.77,0,2.33,.98,1.81,'#17293e')
 g.box(0,1.3,0,2.37,.16,1.91,'#ed2634')
 g.box(0,-.455,0,1.85,.16,1.37,'#181c29')
 for(const f of sides){
  for(let j=-1;j<=1;j++){
   g.box(j*.716,.778,f*.91,.638,.736,.036,'#497b94')
   g.box(j*.716,.98,f*.934,.638,.23,.02,'#aedce2')
  }
  g.box(f*1.17,.78,0,.026,.706,1.48,'#75a9bf')
  g.box(f*1.178,.78,0,.039,.74,.06,dark)
  g.box(0,.202,f*.91,2.18,.085,.024,'#ffb75a')
 }
 g.rod(v(0,1.32,0),v(.16,2.28,0),.085,dark,5)
 g.box(.14,2.28,0,.68,.17,.26,dark)
 return g.geo()
}

export function highlands(idx,route,ink=false,gpu=true){
 const t=ink?midnight:themes[idx],night=!!t.night,lit=night||t.dusk,root=new T.Group()
 const sky=panorama(idx,t),atlas=highlandAtlas(t),asphalt=pavement(ink)
 root.add(sky)
 const models=[new T.BoxGeometry(),crown(),fern(),gondola()]
 const basic={side:T.DoubleSide,vertexColors:true}
 const paints=models.map((_,i)=>new T.MeshBasicMaterial({...basic,vertexColors:i!==0}))
 const panels=[null,asphalt,atlas].map(map=>new T.MeshBasicMaterial({...basic,map}))
 const extras=[]
 let headlights
 if(ink){
  const trees=treeline(),halo=lightMap()
  extras.push(trees,halo)
  panels.push(new T.MeshBasicMaterial({...basic,map:trees,alphaTest:.43,alphaToCoverage:gpu}))
  panels.push(new T.MeshBasicMaterial({...basic,map:halo,transparent:true,opacity:.96,depthWrite:false,blending:T.AdditiveBlending,fog:false}))
  if(gpu)headlights=nightLight(panels[1],panels[0],panels[2])
 }
 const dummy=new T.Object3D(),cache=new Map()
 const {sections,seed}=route.data
 const parts=sections.map((part,i)=>{
  const {area,start,end}=part
  // Reserve the same straights for landmarks in both sprint and XL.
  const wires=area==='peak'?[58,812,2134,3400]:area==='awana'?[46,145,572,1150,1480,2144,2681,3080]:[]
  return {...part,wires,exit:i===sections.length-1,dist:end-start}
 })
 const partAt=s=>parts.find(p=>s<p.end)||parts.at(-1)
 // Account for the underside of a slope where a cutting meets the open viaduct.
 function profile(s){
  const part=partAt(s),q=s-part.start,peak=part.area==='peak',awana=part.area==='awana',town=part.area==='town'
  const tunnel=town&&((q>=868&&q<1010)||(q>=2188&&q<2320))
  const shops=town&&(q<118||q>=1920&&q<1992||q>=3060&&q<3126||q>=part.dist-115&&q<part.dist+36)
  const exposed=peak&&(q<141||q>part.dist-136)||awana&&(q<214||q>=part.dist-128)
  const bridge=awana&&(q<217||(q>=1090&&q<1288)||(q>=1442&&q<1664)||(q>=2462&&q<2676))
  const bank=(shops||bridge||exposed||tunnel)?0:Math.floor((q+188)/454)%2?1:-1
  return {q,peak,awana,town,part,tunnel,shops,exposed,bridge,bank}
 }
 const point=(s,x,y)=>{const a=route.at(s,x);return v(a.x,a.y+y,a.z)}
 // Tile position relative to a fixed building, even on steep roads.
 const offset=(a,x,y,z)=>v(a.x+x*Math.cos(a.h)-z*Math.sin(a.h),a.y+y,a.z+x*Math.sin(a.h)+z*Math.cos(a.h))

 function build(start){
  const end=start+span,rand=rng((start+1827)*19+seed),group=new T.Group()
  const batches=[new Batch(),new Batch(),new Batch()], [solid,road,sign]=batches
  const foliage=ink&&new Batch(),halos=ink&&new Batch()
  if(ink)batches.push(foliage,halos)
  const detail=ink&&nightSector({route,seed,start,point,offset,profile,inst,band,solid,road,sign,foliage,halos})
  const byModel=models.map(()=>[]),cars=[]
  function inst(type,s,x,y,w,h,d,tint,yaw=0){
   const a=route.at(s,x)
   dummy.position.set(a.x,a.y+y,a.z);dummy.scale.set(w,h,d);dummy.rotation.set(0,-a.h+yaw,0);dummy.updateMatrix()
   byModel[type].push([dummy.matrix.clone(),color(tint)])
  }
  function box(s,x,y,w,h,d,col){
   const a=route.at(s,x);solid.box(a.x,a.y+y,a.z,w,h,d,col,a.h)
  }
  function tile(i,A,B,C,D,col='#fff'){
   const u=(i%4)*.25,l=1-Math.floor(i/4)*.125
   sign.q(A,B,C,D,col,u+.001,l-.124,u+.249,l-.001)
  }
  function board(i,s,x,y,w,h,yaw=0,col='#fff'){
   const a=route.at(s,x);a.h+=yaw
   const P=(l,r)=>offset(a,w*l,y+h*r,0)
   tile(i,P(-.5,-.5),P(.5,-.5),P(.5,.5),P(-.5,.5),col)
  }
  function band(s,n,l,r,y,Y,col,far=col){
   solid.q(point(s,l,y),point(s,r,Y),point(n,r,Y),point(n,l,y),col,0,0,1,1,far)
  }
  function gantry(s,id){
   const beam=ink?'#364463':night?'#6c7693':'#797e89'
   for(const f of sides){
    inst(0,s,f*6.03,3.16,.25,6.44,.3,beam)
    inst(0,s,f*6.03,.53,.52,1.1,.61,'#a7abb2')
    solid.rod(point(s,f*6,4.58),point(s,f*4.26,6.16),.079,beam,4)
   }
   inst(0,s,0,6.17,12.45,.257,.31,beam)
   inst(0,s,0,5.94,12.43,.153,.32,'#42485b')
   box(s-.26,0,6.16,6.99,2.47,.16,'#1d3140')
   board(id,s-.37,0,6.16,6.87,2.39)
   if(ink){
    for(const f of sides){
     for(let j=0;j<6;j++)solid.rod(point(s,f*(j+.5),5.55),point(s,f*(j+1.5),6.43),.042,'#526384',4)
     inst(0,s-.45,f*3.33,7.57,.16,.12,.19,'#ff8678')
     detail.glow(s-.56,f*3.33,7.56,1.65,.96,'#ff3434')
    }
    inst(0,s-.26,0,7.405,7.16,.123,.55,'#7d90ae')
    inst(0,s-.26,0,4.935,7.16,.087,.47,'#273855')
   }
   for(const f of sides)board(21,s-.2,4.94*f,6.78,1.54,.79)
  }
  function lamp(s,f){
   const x=f*6.25,C=ink?'#3c455e':night?'#676181':'#747b83'
   inst(0,s,x,3.91,.136,7.82,.133,C)
   inst(0,s,x,.64,.258,1.29,.24,dark)
   inst(0,s,x,1.27,.267,.18,.251,gold)
   solid.rod(point(s,x,7.738),point(s,f*4.47,8.45),.073,C,4)
   inst(0,s,f*4.2,8.43,1.02,.179,.417,C)
   inst(0,s,f*4.2,8.32,.959,.081,.372,lit?'#ffe49a':'#fefbe1')
   if(lit){
    inst(0,s,f*4.2,8.251,.802,.067,.32,'#fffeda')
    if(ink){
     detail.glow(s-.19,f*4.2,8.26,6.4,5.4,'#fff1cb')
     detail.glow(s-.21,f*4.2,8.27,7.4,1.21,'#ffc380')
     inst(0,s,x-f*.061,4.75,.037,5.94,.137,'#d19955')
    }else inst(0,s,x,5.86,.167,2.33,.178,'#ff9e50')
   }
  }
  function hotel(s,f,height,x=24,kind=0){
   const a=route.at(s,x*f),width=kind===2?17:23,depth=kind===2?13:21
   solid.box(a.x,a.y+(height-9)*.5,a.z,width,height+9,depth,'#556073',a.h)
   solid.box(a.x,a.y+height+.4,a.z,width+.8,.81,depth+.9,lit?'#ffb252':'#fff9dd',a.h)
   solid.box(a.x,a.y+height+1.3,a.z,width*.74,1.39,depth*.8,'#52617a',a.h)
   if(ink)for(const side of sides)detail.glow(s-depth*.51,x*f+side*width*.49,height+.7,3,1.5,'#ff4a35')
   const front=(l,y)=>offset(a,l*width*.501,y,depth*.503)
   const side=(z,y)=>offset(a,-f*width*.504,y,z*depth*.501)
   for(let j=-1;j<2;j++){
    const y0=j*height/2,y1=(j+1)*height/2
    tile(16+kind,front(-1,y0),front(1,y0),front(1,y1),front(-1,y1),lit?'#dac5dd':'#fff')
    tile(kind===2?18:17,side(-f,y0),side(f,y0),side(f,y1),side(-f,y1),lit?'#bb9eb3':'#cce0ef')
   }
   if(!kind){
    const z=offset(a,0,0,depth*.513)
    solid.box(z.x,z.y+height+2.59,z.z,13.14,4.3,.14,dark,a.h)
    tile(20,offset(a,-6.44,height+.51,depth*.525),offset(a,6.44,height+.51,depth*.525),offset(a,6.44,height+4.66,depth*.525),offset(a,-6.44,height+4.66,depth*.525))
   }
  }
  function pagoda(s,f){
   const a=route.at(s,(ink?22:18)*f),P=(y,x=0,z=0)=>offset(a,x,y,z)
   const roof=night?'#804433':'#ae3f29'
   solid.box(a.x,a.y-2.6,a.z,12,8.5,12,'#d4b78c',a.h)
   for(let i=0;i<9;i++){
    const y=i*2.57+1.5,r=4.82-.198*i
    if(ink)detail.glow(s-r-1,22*f,y+1.48,10,4.35,'#ff7233')
    solid.rod(P(y),P(y+2.51),r*.62,'#c93022',8,r*.581)
    solid.rod(P(y+.39),P(y+1.67),r*.633,lit?'#ffe1a0':'#ffd775',8)
    for(let j=0;j<8;j++){
     const pt=(k,R,H)=>P(y+H,R*Math.cos(k*pi/4),R*Math.sin(k*pi/4))
     solid.rod(pt(j,r*.64,.1),pt(j,r*.64,1.89),.178,'#ba2820',4)
     solid.q(pt(j,r,1.94),pt(j+.5,r*.918,1.54),pt(j+.5,r*.57,2.5),pt(j,r*.58,2.5),roof)
     solid.q(pt(j+.5,r*.918,1.54),pt(j+1,r,1.94),pt(j+1,r*.58,2.5),pt(j+.5,r*.57,2.5),'#e8712e')
     solid.rod(pt(j,r,1.94),pt(j+.5,r*.918,1.54),.061,gold,3)
     solid.rod(pt(j+.5,r*.918,1.54),pt(j+1,r,1.94),.061,gold,3)
    }
   }
   solid.rod(P(24.38),P(27.18),2.68,roof,8,.21)
   solid.rod(P(26.87),P(30.08),.43,gold,8,.022)
   board(26,s-6.23,f*(ink?21.94:17.94),2.3,6.9,2.69,-f*.27)
  }
  function shop(s,f,n){
   const a=route.at(s,11.57*f),height=6.82+1.36*(n%3)
   solid.box(a.x,a.y+height*.5-1,a.z,8,height+2,9.47,night?'#57516b':'#cdab96',a.h)
   box(s,f*11.38,height+.07,8.58,.34,9.78,lit?'#f8b46f':'#ffecb2')
   board(28,s,f*7.53,height-1.46,9.41,2.51,f*pi/2)
   board(14+n%2,s,f*7.511,1.39,9.43,2.95,f*pi/2)
   board(8+n%4,s,f*7.298,3.41,9.2,1.42,f*pi/2)
   board(8+n%4,s-4.83,f*10.45,4.6,5.49,2.12)
   box(s,f*7.336,2.71,1.91,.195,9.54,dark)
   inst(0,s,f*6.348,2.59,.052,.15,9.51,['#ff6c51','#3de5b5','#fae477','#f893ff'][n%4])
   for(const j of [-4,-1.3,1.3,4]){
    inst(0,s+j,f*6.72,2.27,.36,.44,.35,'#f13c29')
    inst(0,s+j,f*6.72,2.27,.38,.192,.37,'#ffac41')
    inst(0,s+j,f*7.44,1.42,.27,2.75,.25,dark)
   }
  }
  function templeGate(s){
   for(const f of sides){
    box(s+f*3.8,-7.95,3.27,.57,6.66,.61,'#bb251e')
    box(s+f*3.8,-7.95,.55,.91,1.15,.97,'#91827a')
    inst(0,s+f*3.8,-7.95,4.22,.69,.34,.7,gold)
   }
   box(s,-7.95,5.27,.65,1.83,9.73,'#ae3022')
   box(s,-7.95,6.34,2.23,.48,11.13,'#b34424')
   box(s,-7.95,6.69,1.65,.33,10.45,gold)
   board(26,s,-7.59,5.23,5.96,1.67,-pi/2)
  }
  function cable(s,signum){
   const a=route.at(s)
   a.h+=.27*signum
   const along=(x,lane)=>offset(a,x,13.7+.068*x*signum+.00027*x*x,lane)
   for(const f of sides){
    const x=f*22.5,P=along(x,0),y=P.y
    solid.rod(P.clone().add(v(0,-29,0)),P,.78,'#626b79',8,.39)
    solid.box(P.x,y-.3,P.z,1.02,.43,7,'#4c596b',a.h)
    for(const g of sides){
     solid.rod(offset(a,x,y-a.y-3.9,0),along(x,g*3.25),.13,'#454b51',4)
     const pulley=along(x,g*2.55)
     solid.box(pulley.x,y,pulley.z,2.74,.4,.95,'#2a3545',a.h)
    }
   }
   for(const f of sides){
    for(let j=-128;j<128;j+=16)solid.rod(along(j,f*2.55),along(j+16,f*2.55),.055,'#111924',3)
    for(let k=0;k<6;k++)cars.push({along,angle:a.h,f,x:k*40+(f<0?8:25)+s%22})
   }
  }
  function tube(s,n,entrance){
   for(const f of sides){
    if(ink){
     const tint=shade('#62708d',.45+.42*Math.pow(Math.cos((s-1)*pi/6),2))
     band(s,n,f*5.72,f*5.72,.03,4.55,tint)
     for(let i=1;i<7;i++)band(s,n,f*5.71,f*5.71,.68*i,.68*i+.023,'#1e243a')
     band(s,n,f*5.68,f*5.68,4.24,4.53,'#252537')
     band(s,n,f*5.66,f*5.66,4.33,4.4,'#9d7257')
     band(s,n,f*3.3,f*3.3,6.365,6.55,'#1c2030')
     band(s,n,f*.56,f*.78,6.67,6.67,'#131a2b')
     if(s%6===0)band(s,s+.069,f*5.71,f*5.71,.08,4.55,'#202638')
    }else band(s,n,f*5.72,f*5.72,.03,4.55,'#777892')
    band(s,n,f*5.69,f*5.69,.14,.69,'#303347')
    band(s,n,f*5.68,f*5.68,1.12,1.46,'#ffb644')
    band(s,n,f*5.73,f*3.62,4.53,6.53,ink?'#242b42':'#44485d')
    band(s,n,f*3.62,0,6.525,6.85,ink?'#181e33':'#31384c')
    if(s%6===0){
     band(s,s+2.9,f*3.76,f*3.37,6.31,6.31,'#fff7cc')
     band(s,s+2.9,f*3.77,f*3.77,6.31,6.54,'#ffcf73')
     band(s,s+2.9,f*3.36,f*3.36,6.31,6.54,'#fff4bc')
    }
    if(s%10===0){
     inst(0,s,f*5.61,2.4,.16,4.67,.25,dark)
     inst(0,s,f*5.59,2.75,.21,2.63,.27,'#ffbd68')
    }
    if(entrance){
     box(s,f*8.1,3.36,4.76,7.37,2.1,'#605e6c')
     board(25,s-1.094,f*6.27,2.03,.87,4.1)
     inst(0,s,f*7.33,3.92,.21,7.74,1.57,'#ffd18c')
    }
   }
   if(entrance){
    box(s,0,8.48,21.04,3.97,2.26,'#797b8b')
    board(22,s-1.172,0,8.26,6.76,2.86)
    for(const f of sides)inst(0,s-1.16,f*4.69,8.22,1.05,.39,.14,'#2cff89')
   }
  }
  function checks(s,finish){
   for(let j=0;j<2;j++)for(let k=0;k<18;k++){
    band(s+j*.57,s+(j+1)*.57,-5+10*k/18,-5+10*(k+1)/18,.043,.043,(j+k)%2?white:dark)
   }
   if(finish){
    for(const f of sides){
     inst(0,s,f*5.93,3.25,.26,6.5,.27,dark)
     board(13,s,f*4.55,5.39,3.1,2.08)
    }
    board(12,s,0,5.39,6.1,2.08)
   }
  }
  for(const part of parts){
   const {area,start:base,dist}=part
   const here=(d,fn)=>{const s=base+d;if(start<=s&&s<end)fn(s)}
   // The roadside features are part-local so the XL course crosses no
   // internal finish lines or loading screens.
   if(area==='peak'){
    here(19,s=>gantry(s,20))
    here(39,s=>hotel(s,-1,22,24,1))
    here(69,s=>hotel(s,-1,29,30))
    here(102,s=>hotel(s,-1,19,26,1))
    here(ink?77:93,s=>pagoda(s,1))
    here(129,s=>templeGate(s))
    here(354,s=>hotel(s,-1,20,31,2))
    here(872,s=>hotel(s,1,16,29,2))
    here(1364,s=>gantry(s,2))
    here(2548,s=>gantry(s,2))
    here(dist-74,s=>pagoda(s,-1))
    here(dist-36,s=>templeGate(s))
   }else if(area==='awana'){
    here(25,s=>gantry(s,19))
    here(74,s=>hotel(s,-1,13,26,2))
    here(520,s=>gantry(s,3))
    here(1459,s=>gantry(s,3))
    here(2654,s=>gantry(s,3))
    here(dist-84,s=>hotel(s,1,22,24,2))
    here(dist-46,s=>hotel(s,1,14,26,2))
   }else{
    here(25,s=>gantry(s,27))
    for(const d of [0,1924,3064,dist-107,dist-52]){
     for(const f of sides)for(let i=0;i<(d===0?10:5);i++){
      here(d+6+i*10+(f===1?3:0),s=>shop(s,f,i+2+(f+1)/2))
     }
    }
    here(144,s=>hotel(s,-1,24,27,2))
    here(698,s=>gantry(s,4))
    here(1819,s=>gantry(s,5))
    here(2762,s=>gantry(s,5))
   }
   part.wires.forEach((d,i)=>here(d,s=>cable(s,i%2===0?1:-1)))
   if(!part.exit)here(dist-4,s=>gantry(s,area==='peak'?3:4))
  }
  if(start<=-4&&end> -4)checks(-4,false)
  if(start<=route.length&&end>route.length)checks(route.length,true)

  // Use a single forward pointer rather than scanning every turn per road slab.
  let bend=route.turns.findIndex(t=>t.end>start)
  const tree=()=>t.tree[Math.floor(rand()*t.tree.length)]
  for(let s=start;s<end;s+=2){
   const section=profile(s)
   const {q,peak,awana,town,part,tunnel,shops,exposed,bridge,bank}=section
   const n=s+2,k=route.at(s).k
   if(bend!==-1&&route.turns[bend].end<=s)bend=bend<route.turns.length-1?bend+1:-1
   const next=route.turns[bend],ahead=next?.start-s
   if(ink)detail.surface(s,n,section,next)
   else{
    const light=u=>tunnel?.64+.86*Math.pow(Math.cos((u-1)*pi/6),2):shops?1+.34*Math.cos(u*.597):lit?.81+.55*Math.pow(Math.cos(u*pi/36),4):.9+.074*Math.sin(u*.24)+.097*Math.cos(u*.086)
    const tone=u=>shade(tunnel?'#464358':shops?'#624664':t.street,light(u))
    road.q(point(s,-5.67,0),point(s,5.67,0),point(n,5.67,0),point(n,-5.67,0),tone(s),0,s/21,1,n/21,tone(n))
    if(s%10<4)band(s,n,-.098,.098,.024,.024,white)
    // Yellow rumble strips ease the approach to the tightest hairpins.
    if(next&&Math.abs(next.degrees)>=100&&ahead<38&&ahead>9&&!tunnel&&s%4===0){
     for(const f of sides)band(s,s+.55,f*.25,f*4.93,.025,.025,'#ffcc24')
    }
   }
   if(next&&ahead>=54&&ahead<56&&Math.abs(next.degrees)>=100&&!tunnel){
    inst(0,s,-6.24,1.58,.113,3.16,.11,'#646777')
    board(6,s-.107,-6.24,2.92,2.16,1.02,.22)
   }
   if(s>0&&q>144&&q<part.dist-116&&q%388===158&&!tunnel){
    inst(0,s,-6.25,1.69,.16,3.38,.15,dark)
    board(peak?7:town?5:3,s-.167,-6.42,2.96,3.05,1.61,.32)
   }
   if(tunnel)tube(s,n,q===868||q===2188)
   if(!tunnel&&(s%36===0||shops&&s%18===0))lamp(s,Math.floor(s/36)%2===0||bridge?-1:1)
   for(const f of sides){
    if(ink)detail.shoulder(s,n,f,section)
    else{
     band(s,n,f*4.95,f*5.08,.024,.024,white)
     const edge=bridge||shops||exposed||tunnel
     band(s,n,f*5.42,f*5.76,.015,.166,q%4===0?dark:edge?gold:'#e0e5d7')
    }
    if(tunnel)continue
    const high=bank===f
    const h=u=>high?3.75+1.66*Math.sin(u/26):0
    const a=h(s),b=h(n)
    band(s,n,f*5.7,f*6.95,.15,.072,shops?'#9d8998':t.land)
    if(bridge){
     band(s,n,f*6.22,f*6.22,-1.51,.854,t.brick)
     if(s%28===0)inst(0,s,f*4.74,-12.5,.93,24.85,1.73,t.brick)
     band(s,n,f*5.73,f*5.95,.16,.87,t.brick)
     band(s,n,f*5.95,f*6.24,.87,.87,t.edge)
     band(s,n,f*5.96,f*5.96,.952,1.115,'#206774')
     if(s%4===0)inst(0,s,5.983*f,.99,.106,.38,.109,dark)
     if(s%12===0)inst(0,s,5.895*f,.69,.12,.245,.17,gold)
    }else if(high){
     // Close the cut at each end. Step the exposed face down to the
     // valley so the roots stay inside the hillside from oblique angles.
     for(const j of sides){
      if(profile(s+j*2).bank===f)continue
      const u=j<0?s:n,H=h(u),rock=shade(t.land,.7)
      const A=point(u,f*6.74,0),B=point(u,f*7.8,H)
      const C=point(u,f*24,H+9),D=point(u+j*13,f*24,-7)
      const M=point(u+j*5,f*12,H-1.1),E=point(u+j*6,f*7.14,-1)
      solid.tri(A,B,M,rock);solid.tri(A,M,E,t.land)
      solid.tri(M,B,C,t.land);solid.tri(C,D,M,rock)
      solid.tri(E,M,D,t.land)
      solid.q(E,D,point(u,f*24,-18),point(u,f*6.74,-18),rock)
      if(!ink)for(let k=0;k<4;k++)inst(1,u+j*(2+k*.6),f*(9.7+3.18*k),H-3.85+k*.87,7.5,5.2,8.5,t.tree[k],k)
     }
     if(ink){
      const wall=(u,h)=>point(u,f*(6.75+1.07*h),.03+((u===s?a:b)-.03)*h)
      const light=.43+.61*Math.pow(Math.cos(s*pi/36),4)
      for(let j=0;j<2;j++){
       const low=j/2,top=low+.5
       sign.q(wall(s,low),wall(n,low),wall(n,top),wall(s,top),shade('#7c8cb2',light),.751,.251,.999,.374,shade('#8190b0',light*.7))
      }
      solid.q(point(s,f*6.65,.08),point(n,f*6.65,.08),point(n,f*6.75,.41),point(s,f*6.75,.41),'#1e2e47')
     }else tile(23,point(s,f*6.75,.03),point(n,f*6.75,.03),point(n,f*7.82,b),point(s,f*7.82,a),t.brick)
     solid.q(point(s,f*7.8,a),point(n,f*7.8,b),point(n,f*8.17,b),point(s,f*8.17,a),t.edge)
     solid.q(point(s,f*7.95,a),point(n,f*7.95,b),point(n,f*24,b+9),point(s,f*24,a+9),t.land)
    }else{
     const drop=shops?-.16:-9
     solid.q(point(s,f*6.8,0),point(n,f*6.8,0),point(n,f*28,drop),point(s,f*28,drop),shops?'#847583':t.land)
     if(!shops){
      if(ink){
       const rail=['#182643','#8394ba','#465578','#1a2740','#93aacf','#495878','#adc8e5']
       const fold=[[5.77,.35],[5.71,.39],[5.68,.43],[5.8,.55],[5.68,.628],[5.68,.702],[5.74,.75],[5.87,.757]]
       const energy=u=>.36+.67*Math.pow(Math.cos(u*pi/36),6)
       for(let i=0;i<rail.length;i++){
        const [x,y]=fold[i],[z,w]=fold[i+1]
        band(s,n,f*x,f*z,y,w,shade(rail[i],energy(s)),shade(rail[i],energy(n)))
       }
       if(s%4===0){
        inst(0,s,f*5.66,.49,.054,.073,.06,'#a1b0c7')
        inst(0,s,f*5.669,.64,.048,.059,.053,'#1a2946')
       }
      }else{
       band(s,n,f*5.76,f*5.76,.37,.74,t.edge)
       band(s,n,f*5.75,f*5.96,.74,.74,white)
       band(s,n,f*5.751,f*5.751,.488,.572,shade(t.edge,.61))
      }
      if(s%4===0)inst(0,s,f*5.89,.442,.165,.896,.13,t.brick)
      if(!ink&&s%10===0)inst(0,s,f*5.83,.828,.132,.16,.122,f===1?'#ff5044':'#ffc334')
     }
    }
    if(Math.abs(k)>.011&&k*f<0&&s%14===0&&!shops){
     inst(0,s,f*6.11,1.13,.117,2.15,.104,dark)
     board(k>0?1:0,s-.1,f*6.11,2.012,1.64,.86,-f*.39)
    }
    if(ink||shops)continue
    if(bridge){
     if(q%10===0&&q>125)inst(1,s,f*(14+rand()*7),-13,13,10+rand()*9,15,tree(),rand()*6.28)
     continue
    }
    if(exposed){
     if(q%12===0)inst(2,s,f*9.8,-.84,5.86,6+rand()*2.5,7,tree(),rand()*6.28)
     if(q%4===0)inst(1,s,f*7.23,-1.12,3.5,2.14,4.05,tree(),rand()*6.28)
     continue
    }
    if(s%4===0){
     const grove=high||Math.sin(s*.029)>.16
     for(let row=0;row<(grove?3:1);row++){
      const u=s+rand()*3.1,x=8.91+row*4.84+rand()*2.9
      const palm=row===0&&rand()<(awana?.44:.26)
      const base=high?h(u)+(x-8)*.46-.5:-.43*(x-7)-.44
      const size=grove?5+rand()*8:2.9+rand()*4.8
      inst(palm?2:1,u,f*x,base,size*.89,size,size,tree(),rand()*6.28)
     }
     if(!high&&rand()>.19)inst(1,s,f*7.451,-1.124,3.9,1.89+rand(),4.81,tree(),rand()*6)
    }
   }
  }
  const owned=[]
  batches.forEach((b,i)=>{
   if(!b.idx.length)return
   const g=b.geo();owned.push(g)
   const mesh=new T.Mesh(g,panels[i])
   if(i===4)mesh.renderOrder=2
   group.add(mesh)
  })
  byModel.forEach((list,i)=>{
   if(!list.length)return
   const mesh=new T.InstancedMesh(models[i],paints[i],list.length)
   list.forEach(([m,c],k)=>{mesh.setMatrixAt(k,m);mesh.setColorAt(k,c)})
   mesh.computeBoundingSphere();group.add(mesh)
  })
  let cabins
  if(cars.length){
   cabins=new T.InstancedMesh(models[3],paints[3],cars.length)
   cabins.frustumCulled=false;cabins.instanceMatrix.setUsage(T.DynamicDrawUsage)
   for(let i=0;i<cars.length;i++)cabins.setColorAt(i,color('#fff'))
   group.add(cabins)
  }
  root.add(group)
  return {
   group,move(time){
    if(!cabins)return
    for(let i=0;i<cars.length;i++){
     const car=cars[i],x=wrap(car.x+car.f*time*4.75+120,240)-120
     dummy.position.copy(car.along(x,car.f*2.55));dummy.position.y-=2.915
     dummy.scale.setScalar(1.28);dummy.rotation.set(0,-car.angle,0)
     dummy.updateMatrix();cabins.setMatrixAt(i,dummy.matrix)
    }
    cabins.instanceMatrix.needsUpdate=true
   },
   release(){
    root.remove(group)
    for(const g of owned)g.dispose()
    for(const mesh of group.children)if(mesh.isInstancedMesh)mesh.dispose()
   }
  }
 }
 // Only visible sectors are submitted. Warm up the next one in spare
 // browser time and evict passed chunks without disposing the shared atlas.
 let idle,upcoming=-1
 const dropWarmup=()=>{if(idle!==undefined)cancelIdleCallback(idle);idle=undefined}
 return {root,sky,headlights,update(s,cam,time){
  const from=Math.floor((s-37+42)/span)
  const to=Math.floor((s+t.range[1]+27+42)/span)
  if(upcoming!==to+1){dropWarmup();upcoming=to+1}
  for(const [i,chunk] of cache)if(i<from||i>upcoming){chunk.release();cache.delete(i)}
  for(let i=from;i<=to;i++){
   if(!cache.has(i))cache.set(i,build(i*span-42))
   const chunk=cache.get(i);chunk.group.visible=true;chunk.move(time)
  }
  const remaining=upcoming*span-42-s-t.range[1]-27
  if(remaining<70&&idle===undefined&&!cache.has(upcoming)&&typeof requestIdleCallback==='function'){
   idle=requestIdleCallback(()=>{
    const chunk=build(upcoming*span-42)
    chunk.group.visible=false;cache.set(upcoming,chunk);idle=undefined
   })
  }
  sky.position.copy(cam.position)
 },dispose(){
  dropWarmup()
  for(const chunk of cache.values())chunk.release()
  cache.clear()
  for(const obj of [...models,...paints,...panels,...extras,atlas,asphalt])obj.dispose()
 }}
}
