import {shopMap,facade} from './shoplots.js'
// Mountain roads for the three short races and the continuous summit descent.
// All scenery uses route coordinates — no duplicated world or hard-coded compass bearings.
import * as T from './lib/three.module.min.js'
import {texture,Batch,shade,v,color} from './geometry.js'
import {themes,mountainTheme,panorama,pavement} from './materials.js'
import {treeline,lightMap} from './night-art.js'
import {roadbed} from './roadbed.js'
import {roadSector} from './roadside.js'
import {nightLight} from './night-light.js'
import {highlandAtlas} from './highland-art.js'

const pi=Math.PI,white='#fffbe4',gold='#ffd243',dark='#23222c'
const sides=[-1,1],span=120
const wrap=(x,m)=>((x%m)+m)%m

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

export function highlands(idx,route,ink=false,gpu=true,mode=ink?'night':'original'){
 const t=mountainTheme(idx,mode),night=!!t.night,lit=night||t.dusk,root=new T.Group()
 const sky=panorama(idx,t),atlas=highlandAtlas(t),asphalt=pavement(true)
 root.add(sky)
 const models=[new T.BoxGeometry(),gondola()]
 const basic={side:T.DoubleSide,vertexColors:true}
 const paints=models.map((_,i)=>new T.MeshBasicMaterial({...basic,vertexColors:i!==0}))
 const panels=[null,asphalt,atlas].map(map=>new T.MeshBasicMaterial({...basic,map}))
 const trees=treeline(t.leaves),halo=lightMap()
 panels.push(new T.MeshBasicMaterial({...basic,map:trees,alphaTest:.43,alphaToCoverage:gpu}))
 panels.push(new T.MeshBasicMaterial({...basic,map:halo,transparent:true,opacity:.96,depthWrite:false,blending:T.AdditiveBlending,fog:false}))
 const shops=route.data.sections.some(p=>p.area==='town')&&shopMap(texture,'GOHTONG')||null
 if(shops)panels.push(new T.MeshBasicMaterial({...basic,map:shops}))
 const headlights=lit&&gpu?nightLight(panels[1],panels[0],panels[2]):null
 const stage={...t,highland:true,bankHeight:u=>3.75+1.66*Math.sin(u/26)}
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
  const end=start+span,group=new T.Group()
  const batches=panels.map(()=>new Batch()),[solid,road,sign,foliage,halos]=batches
  const detail=roadSector({route,seed,start,point,offset,profile,inst,band,solid,road,sign,foliage,halos,stage})
  const lay=roadbed({point,band,solid,sign,inst,profile,stage})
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
   {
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
    {
     detail.glow(s-.19,f*4.2,8.26,6.4,5.4,'#fff1cb')
     detail.glow(s-.21,f*4.2,8.27,7.4,1.21,'#ffc380')
     inst(0,s,x-f*.061,4.75,.037,5.94,.137,'#d19955')
    }
   }
  }
  function hotel(s,f,height,x=24,kind=0){
   const a=route.at(s,x*f),width=kind===2?17:23,depth=kind===2?13:21
   solid.box(a.x,a.y+(height-9)*.5,a.z,width,height+9,depth,'#556073',a.h)
   solid.box(a.x,a.y+height+.4,a.z,width+.8,.81,depth+.9,lit?'#ffb252':'#fff9dd',a.h)
   solid.box(a.x,a.y+height+1.3,a.z,width*.74,1.39,depth*.8,'#52617a',a.h)
   if(lit)for(const side of sides)detail.glow(s-depth*.51,x*f+side*width*.49,height+.7,3,1.5,'#ff4a35')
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
   const a=route.at(s,22*f),P=(y,x=0,z=0)=>offset(a,x,y,z)
   const roof=night?'#804433':'#ae3f29'
   solid.box(a.x,a.y-2.6,a.z,12,8.5,12,'#d4b78c',a.h)
   for(let i=0;i<9;i++){
    const y=i*2.57+1.5,r=4.82-.198*i
    if(lit)detail.glow(s-r-1,22*f,y+1.48,10,4.35,'#ff7233')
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
   board(26,s-6.23,f*21.94,2.3,6.9,2.69,-f*.27)
  }
  function shop(s,f,n){
   const kind=[0,2,1,3,0,1,2,0,3,1][(n+(f>0?4:0))%10],floors=kind===3||kind===1?2:1,height=4.15+3.1*floors
   const a=route.at(s,11.57*f),cream=night?'#aaa2a1':'#eee3c9'
   const wall=['#e4c698','#b1cfc6','#d8a393','#c6ced3'][kind]
   const trim=['#923828','#b93324','#176759','#345472'][kind]
   // Keep the arcade, AC brackets and roof on the same level as this lot.
   function block(x,y,z,w,h,d,col){
    const p=offset(a,(x-11.57)*f,y,z)
    solid.box(p.x,p.y,p.z,w,h,d,col,a.h)
   }
   const pane=(id,x,y,w,h,old,tint='#fff')=>{
    if(!shops)return board(old,s,f*x,y,w,h,f*pi/2,tint)
    const pt=(u,v)=>offset(a,(x-11.57)*f,y+h*v,w*u*f)
    facade(batches[5],kind,id,[pt(-.5,-.5),pt(.5,-.5),pt(.5,.5),pt(-.5,.5)],0,1,tint)
   }
   block(11.57,height/2-1,0,8,height+2,9.98,night?'#786975':wall)
   block(11.3,height,0,8.72,.32,10,cream)
   block(7.03,height-.24,0,.29,.22,10,trim)
   for(let j=0;j<floors;j++){
    const y=5.65+3.1*j
    pane(0,7.52,y,9.37,2.95,28,night?'#a2abd2':'#fff')
    block(7.29,y-1.44,0,.73,.16,9.95,cream)
    if(shops)continue
    const z=(j?1:-1)*3.15
    block(7.16,y-.91,z,.68,.66,1.05,'#d2cfc2')
    block(6.8,y-.91,z,.06,.46,.65,'#52575a')
    for(let k=-1;k<=1;k++)block(6.75,y-.91+k*.12,z,.04,.034,.65,cream)
   }
   pane(2,7.51,1.38,9.51,2.82,kind<2?14:15)
   block(7.24,3.49,0,.76,1.42,9.92,trim)
   pane(1,6.83,3.49,9.76,1.37,8+kind)
   block(6.85,-.35,0,1.92,.98,10,'#91877b')
   block(6.75,2.74,0,2.05,.16,10,cream)
   block(5.73,2.59,0,.12,.28,10,trim)
   if(kind===3&&!shops){
    block(7.37,1.39,0,.18,2.55,8.98,'#34424b')
    for(const z of [-3,-1,1,3])block(7.24,1.4,z,.1,2.52,.1,cream)
    block(7.23,1.12,0,.1,.14,8.98,gold)
   }
   if(kind===1)for(let j=0;j<16;j++)block(5.65,2.48,j*.62-4.65,.14,.31,.62,j%2?cream:trim)
   for(const z of [-4.76,0,4.76]){
    block(6.06,1.38,z,.34,2.64,.36,cream)
    block(6.06,.46,z,.38,.73,.4,trim)
   }
   for(const z of [-2.36,2.36])block(6.6,2.62,z,.14,.08,2.2,'#fff6cf')
   for(const end of sides){
    const pt=(x,y)=>offset(a,x*end,y,end*5.01)
    tile(8+kind,pt(-3.94,2.83),pt(3.94,2.83),pt(3.94,4.16),pt(-3.94,4.16))
    for(let j=0;j<floors;j++){
     const y=4.25+j*3.1
     if(shops)facade(batches[5],kind,0,[pt(-3.7,y),pt(3.7,y),pt(3.7,y+2.77),pt(-3.7,y+2.77)],0,1,night?'#a2abd2':'#fff')
     else tile(28,pt(-3.7,y),pt(3.7,y),pt(3.7,y+2.77),pt(-3.7,y+2.77),wall)
    }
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
    {
     const tint=shade(lit?'#62708d':'#8a94a0',.45+.42*Math.pow(Math.cos((s-1)*pi/6),2))
     band(s,n,f*5.72,f*5.72,-.14,4.55,tint)
     for(let i=1;i<7;i++)band(s,n,f*5.71,f*5.71,.68*i,.68*i+.023,'#1e243a')
     band(s,n,f*5.68,f*5.68,4.24,4.53,'#252537')
     band(s,n,f*5.66,f*5.66,4.33,4.4,'#9d7257')
     band(s,n,f*3.3,f*3.3,6.365,6.55,'#1c2030')
     band(s,n,f*.56,f*.78,6.67,6.67,'#131a2b')
     if(s%6===0)band(s,s+.069,f*5.71,f*5.71,.08,4.55,'#202638')
    }
    band(s,n,f*5.69,f*5.69,.14,.69,'#303347')
    band(s,n,f*5.68,f*5.68,1.12,1.46,'#ffb644')
    band(s,n,f*5.72,f*3.62,4.55,6.53,lit?'#242b42':'#44485d')
    band(s,n,f*3.62,0,6.53,6.85,lit?'#181e33':'#31384c')
    if(s%6===0&&profile(s+2).tunnel){
     band(s,s+2.9,f*3.76,f*3.37,6.31,6.31,'#fff7cc')
     band(s,s+2.9,f*3.77,f*3.77,6.31,6.54,'#ffcf73')
     band(s,s+2.9,f*3.36,f*3.36,6.31,6.54,'#fff4bc')
    }
    if(s%10===0){
     inst(0,s,f*5.61,2.4,.16,4.67,.25,dark)
     inst(0,s,f*5.59,2.75,.21,2.63,.27,'#ffbd68')
    }
    // Close the hillside and arch at both ends of the bore.
    const exit=!profile(n).tunnel
    if(entrance||exit){
     const q=entrance?s:n
     box(q,f*8.1,3.36,4.76,7.37,2.1,'#605e6c')
     board(25,q+(exit?1.094:-1.094),f*6.27,2.03,.87,4.1)
     inst(0,q,f*7.33,3.92,.21,7.74,1.57,'#ffd18c')
    }
   }
   band(s,n,-10.51,10.51,10.46,10.46,'#303f50')
   for(const f of sides){
    band(s,n,f*10.51,f*10.51,-15,10.46,'#34455b')
    band(s,n,f*10.51,f*22,10.46,2.5,t.land)
    band(s,n,f*22,f*22,2.5,-18,t.land)
   }
   if(entrance||!profile(n).tunnel){
    const q=entrance?s:n
    box(q,0,8.48,21.04,3.97,2.26,'#797b8b')
    for(const f of sides){
     const v=(x,y)=>point(q,f*x,y)
     solid.tri(v(5.72,4.55),v(5.72,6.56),v(3.59,6.56),'#505770')
     solid.tri(v(10.51,10.46),v(22,2.5),v(10.51,2.5),t.land)
     solid.q(v(10.51,-15),v(22,-15),v(22,2.5),v(10.51,2.5),t.land)
     band(q-1.16,q+1.16,f*10.48,f*10.54,0,10.46,'#4a5d74')
    }
   }
   if(entrance){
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
    here(77,s=>pagoda(s,1))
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
   for(let s=start;s<end;s+=2){
   const section=profile(s)
   const {q,peak,town,part,tunnel,shops,bridge}=section
   const n=s+2,k=route.at(s).k
   if(bend!==-1&&route.turns[bend].end<=s)bend=bend<route.turns.length-1?bend+1:-1
   const next=route.turns[bend],ahead=next?.start-s
   lay(s,n,section)
   detail.surface(s,n,section,next)
   if(next&&ahead>=54&&ahead<56&&Math.abs(next.degrees)>=100&&!tunnel){
    inst(0,s,-6.24,1.58,.113,3.16,.11,'#646777')
    board(6,s-.107,-6.24,2.92,2.16,1.02,.22)
   }
   if(s>0&&q>144&&q<part.dist-116&&q%388===158&&!tunnel){
    inst(0,s,-6.25,1.69,.16,3.38,.15,dark)
    board(peak?7:town?5:3,s-.167,-6.42,2.96,3.05,1.61,.32)
   }
   if(tunnel)tube(s,n,!profile(s-2).tunnel)
   if(!tunnel&&(s%36===0||shops&&s%18===0))lamp(s,Math.floor(s/36)%2===0||bridge?-1:1)
   for(const f of sides){
    detail.shoulder(s,n,f,section)
    if(tunnel)continue
    if(Math.abs(k)>.011&&k*f<0&&s%14===0&&!shops){
     inst(0,s,f*6.11,1.13,.117,2.15,.104,dark)
     board(k>0?1:0,s-.1,f*6.11,2.012,1.64,.86,-f*.39)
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
   cabins=new T.InstancedMesh(models[1],paints[1],cars.length)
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
 const range=Math.max(themes[idx].range[1],265)
 let idle,upcoming=-1
 const dropWarmup=()=>{if(idle!==undefined)cancelIdleCallback(idle);idle=undefined}
 return {root,sky,theme:t,headlights,update(s,cam,time){
  const from=Math.max(0,Math.floor((s-32)/span))
  const to=Math.floor((s+range+90)/span)
  if(upcoming!==to+1){dropWarmup();upcoming=to+1}
  for(const [i,chunk] of cache)if(i<from||i>upcoming){chunk.release();cache.delete(i)}
  for(let i=from;i<=to;i++){
   if(!cache.has(i))cache.set(i,build(i*span-42))
   const chunk=cache.get(i);chunk.group.visible=true;chunk.move(time)
  }
  const remaining=upcoming*span-42-s-range-48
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
  shops?.dispose()
  for(const obj of [...models,...paints,...panels,trees,halo,atlas,asphalt])obj.dispose()
 }}
}
