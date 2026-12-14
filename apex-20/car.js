import {teams,drivers} from './grid.js'
import * as T from 'three/src/Three.js'
import {Batch,tint,group,white} from './mesh.js'
import {UV,tile} from './materials.js'
import {kits,panelUV,wingBox,gripUV} from './livery.js'
const PI=Math.PI, black=0x191720,graphite=0x383643
function reflect(color,shine){
 const mix=(c,hi)=>Math.min(255,c+(hi-c)*shine)|0
 return (mix(color>>16,239)<<16)|(mix(color>>8&255,245)<<8)|mix(color&255,255)
}
// Longitudinal sections [z, bottom, top, radiusX, centerX] with superellipse cross-sections.
// Split only at mirrored UV seams and the unpainted end of the nose.
function body(b,rows,c,n,round=.7,metal=false,panel=''){
 if(metal&&!b.glints)b.glints=[]
 const angle=Array.from({length:n+1},(_,j)=>{
   const s=Math.sin(2*PI*j/n),t=Math.cos(2*PI*j/n)
   const light=.61+.38*t-.22*s+.41*Math.pow(Math.max(0,t*.78-s*.625),12)+.32*Math.pow(Math.max(0,t*.82+s*.572),24)
   const shine=metal?.29*Math.pow(Math.max(0,t*.825-s*.565),18)+.49*Math.pow(Math.max(0,t*.54+s*.842),26)+.11*Math.max(0,t):0
   return {s,t,px:Math.sign(s)*Math.abs(s)**round,py:Math.sign(t)*Math.abs(t)**round,light,shine}
 })
 function strip(j0,j1,first,last,key){
   const [u,v,U,V]=key?panelUV[key]:[0,0,0,0]
   const width=j1-j0+1
   for(let row=first;row<=last;row++){
     const [z,y0,y1,w,cx=0,col=c]=rows[row]
     for(let j=j0;j<=j1;j++){
       const {s,t,px,py,light,shine}=angle[j]
       const x=cx+px*w,y=(y0+y1)*.5+py*(y1-y0)*.5
       let shade,tx=0,ty=0
       if(key){
         const a=panel==='nose'?.5+x/.59:panel==='cover'?z/2.2:(z+.836)/2.436
         const h=panel==='nose'?(z+2.89)/1.94:panel==='cover'?(y-.18)/.865:(y-.136)/.487
         tx=u+(U-u)*Math.min(1,Math.max(0,a))
         ty=v+(V-v)*Math.min(1,Math.max(0,h))
         shade=0x010101*Math.min(255,Math.round(166+86*t-22*s))
       }else{
         shade=tint(col,light)
         if(metal)shade=reflect(shade,shine)
       }
       const id=b.v([x,y,z],shade,tx,ty)
       if(metal)b.glints.push(id,s,t)
       if(row>first&&j>j0){
         const prev=id-width
         b.idx.push(prev-1,id-1,id,prev-1,id,prev)
       }
     }
   }
 }
 const end=rows.length-1
 if(!metal&&n<=7){
   // The closed lower arc is hidden by the floor at medium distance.
   strip(0,Math.ceil(n*.35),0,end,'')
   strip(Math.floor(n*.65),n,0,end,'')
 }else if(!metal||!panel)strip(0,n,0,end,'')
 else if(panel==='cover'){
   strip(0,n/2,0,end,'coverR');strip(n/2,n,0,end,'cover')
 }else if(panel==='nose'){
   const cut=rows.findIndex(row=>row[0]>=-.62)
   strip(0,n,0,cut,'nose');strip(0,n,cut,end,'')
 }else strip(0,n,0,end,rows[0][4]>0?'podR':'pod')
}
// Only the player's curved panels need moving highlights. No environment map or
// second scene pass. Update when the heading changes by more than a degree.
function polish(mesh,glints){
 const attr=mesh.geometry.attributes.color,base=attr.array.slice()
 mesh.geometry.userData.glints=glints
 attr.setUsage(T.DynamicDrawUsage)
 let last=Infinity,exposure=-1
 return (angle,pool=1)=>{
  const band=Math.round(pool*9)
  if(Math.abs(last-angle)<.024&&exposure===band)return
  last=angle;exposure=band
  const ambient=.74+.26*pool
  const side=.68*Math.cos(angle+.48),top=Math.sqrt(1-side*side)
  for(let i=0;i<glints.length;i+=3){
   const index=glints[i],x=glints[i+1],y=glints[i+2],light=Math.max(0,x*side+y*top)
   const l2=light*light,l4=l2*l2,l8=l4*l4,l16=l8*l8
   const level=(.42*l16*l16*l4+.095*l8)*(.5+.5*pool)
   const k=3*index
   attr.setXYZ(index,base[k]*ambient+(1-base[k])*level,base[k+1]*ambient+(.88-base[k+1])*level,base[k+2]*ambient+(.78-base[k+2])*level)
  }
  attr.needsUpdate=true
 }
}
function lampPanel(b,x,y,z,w,h,color){
 b.quad([x-w,y-h,z],[x+w,y-h,z],[x+w,y+h,z],[x-w,y+h,z],color)
}
function wheels(b,d,side,z,front,high,trim,close,gpu){
 const x=side*(front?.924:.902),w=front?.33:.43,r=.382,y=r+.012
 const n=high?(gpu?36:22):close?(gpu?20:14):gpu?10:8
 const profile=high?[[-.5,.3],[-.495,.338],[-.456,.368],[-.36,.38],[-.29,.381],[-.21,.382],[-.10,.383],[.12,.383],[.19,.382],[.27,.382],[.38,.38],[.46,.365],[.5,.33],[.5,.22],[.51,0]]:[[-.5,.35],[-.38,.38],[.38,.38],[.5,.34],[.5,0]]
 // Hold the light on the smooth contact surface as the rim turns. The
 // shoulder highlights and centre abrasion use the same draw as the rubber.
 const bands=[.43,.66,1.07,1.2,1,.91,1.04,.95,.87,1.03,1.21,.72,.47,.45,.37]
 const rubber=(q,k)=>{
    const face=Math.max(0,Math.cos(q-.72)),rim=Math.max(0,Math.cos(q-.22))
    const value=.26+.48*face+.79*face**9+.64*rim**36
    return tint(0x383a44,value*bands[k])
 }
 const pos=([u,R],q)=>[x+side*u*w,y+R*Math.cos(q),z+R*Math.sin(q)]
 const light=q=>.55+.4*Math.cos(q)+.23*Math.sin(q)+.85*Math.pow(Math.max(0,Math.cos(q-.74)),7)
 // The tyre profile shares vertices between adjacent quads. Keep coloured
 // tyre rings separate for quick compound changes at the pit stop.
 const cols=profile.length-(high?0:1)
 const [u,v,U,V]=gripUV
 for(let i=0;i<=n;i++){
   const a=i*2*PI/n
   for(let j=0;j<cols;j++){
    const vtx=high?b.v(pos(profile[j],a),rubber(a,j),u+(U-u)*(.5+profile[j][0]),v+(V-v)*i/n)
      :b.v(pos(profile[j],a),tint(0x272937,light(a)*(j===0||j===cols-1?.52:1)))
    if(!i||!j)continue
    // The final outside row collapses to the hub. Only one triangle has area.
    if(!high||j<cols-1)b.idx.push(vtx-cols-1,vtx-cols,vtx)
    b.idx.push(vtx-cols-1,vtx,vtx-1)
   }
 }
 // Use indexed closed rings for the tyre shoulder and inner rim. The
 // circumferential seams need no duplicate vertices on these solid colours.
 const cap=x-side*w*.505
 if(!high){
   for(const sign of [-1,1]){
     const centre=b.v([x+side*sign*w*.5,y,z],0x17151d)
     for(let i=0;i<n;i++){
       const j=b.v(pos(profile[sign>0?cols-1:0],i*2*PI/n),0x17151d)
       b.idx.push(centre,j,i===0?centre+n:j-1)
     }
   }
   return
 }
 const solid=(pos,c)=>b.v(pos,c,.75,.11)
 function ring(x,r,outer,tone,offset=0){
   const start=b.data.length/8
   for(let i=0;i<n;i++){
     const a=i*2*PI/n,c=typeof tone==='function'?tone(a):tone
     const j=solid([x,y+r*Math.cos(a),z+r*Math.sin(a)],c)
     solid([x+offset,y+outer*Math.cos(a),z+outer*Math.sin(a)],c)
     const k=i===n-1?start:j+2
     b.idx.push(j,j+1,k+1,j,k+1,k)
   }
 }
 b.stripes=[]
 for(const k of [-1,1]){
   b.stripes.push(b.data.length/8)
   ring(x+side*w*k*.475,.359,.37,tint(trim,.82),-side*w*k*.025)
 }
 b.stripeCount=n*2
 // Inner face and brake shroud in the onboard view.
 const centre=solid([cap,y,z],tint(0x282735,.62))
 for(let i=0;i<n;i++){
   const a=i*2*PI/n
   const j=solid([cap,y+.328*Math.cos(a),z+.328*Math.sin(a)],tint(0x282735,.52+.38*Math.max(0,Math.cos(a))))
   b.idx.push(centre,j,i===0?centre+n:j-1)
 }
 if(front)ring(cap-side*.002,.234,.213,a=>tint(0x555766,.81+.53*Math.cos(a)),-side*.001)
 const X=x+side*w*.515
 d.quad([X,y-r,z+side*r],[X,y-r,z-side*r],[X,y+r,z-side*r],[X,y+r,z+side*r],white,UV.wheel)
}
export function formula(m,col,level=0,tyre='Soft',driver=teams[0].drivers[0]){
 const team=teams[driver.team],kit=kits[driver.team]
 // The GPU template uses primary channels as instanced paint selectors.
 const template=level!==0&&col===0xff0000
 const accent=template?0x0000ff:team.trim,cover=template?0x00ff00:kit[6]
 const wingColor=template?0x00ffff:kit[7]
 const high=level===0,mid=level<1,close=level===.5
 let b=new Batch(),d=new Batch(),a=new Batch(),carbon=high?new Batch():b
 const rubber=[],rims=[]
 const wheelCenters=[]
 const deep=tint(col,.62),bright=tint(col,1.14),trim=tyre==='Soft'?0xf52031:0xeeeeee
 // Floor, longitudinal skid blocks, diffuser tunnels
 carbon.box(0,.134,.24,1.775,.084,3.83,0x33313d)
 b.box(0,.187,1.98,1.23,.12,.87,0x0e0e16)
 if(mid)for(let k=-3;k<=3;k++)b.box(k*.171,.16,2.29,.019,.205,.38,graphite)
 else for(let k=-2;k<=2;k++)lampPanel(b,k*.193,.16,2.48,.014,.099,graphite)
 body(b,[[-2.88,.15,.16,.08],[-2.78,.142,.249,.135],[-2.5,.21,.32,.158],[-1.88,.302,.493,.194],[-1.19,.249,.595,.237],[-.62,.18,.637,.288],[.14,.13,.66,.36],[.94,.15,.53,.324],[1.86,.2,.35,.178],[2.1,.2,.21,.13]],col,high?24:close?16:7,.72,high,'nose')
 // Coke-bottle rear body, dorsal fin, air inlet
 body(b,[[.016,.38,.75,.165],[.21,.36,.956,.248],[.47,.32,.91,.285],[.85,.28,.765,.27],[1.4,.2,.57,.2],[1.89,.21,.445,.176],[2.1,.19,.37,.16]],cover,high?24:close?16:7,.87,high,'cover')
 b.quad([0,.43,.48],[0,.52,1.64],[0,.63,1.64],[0,.93,.42],bright)
 b.box(0,.943,.235,.217,.12,.19,cover)
 b.box(0,1.023,.235,.34,.034,.076,black)
 b.box(0,1.052,.233,.131,.029,.065,driver===team.drivers[1]||driver.number===team.drivers[1].number?0xffed36:graphite)
 if(high){
   // Centreline number and team trim
   b.quad([-.158,.699,1.11],[.158,.699,1.11],[.153,.918,.519],[-.153,.918,.519],white,panelUV.cowl)
   for(let i=-1;i<2;i++){
    let x=i*.028
    b.quad([x-.014,.70,1.11],[x+.014,.70,1.11],[x+.014,.54,1.55],[x-.014,.54,1.55],(team.id?[accent,white,accent]:[0x20b485,white,0xff2a27])[i+1])
   }
   b.box(0,.964,.128,.148,.061,.04,black)
   body(b,[[-.828,.58,.61,.045],[-.566,.57,.668,.24],[-.28,.52,.65,.264],[.17,.57,.65,.21]],black,12)
   body(b,[[-.594,.71,.75,.043],[-.54,.62,.813,.112],[-.413,.6,.864,.155],[-.348,.615,.875,.167],[-.23,.624,.841,.129],[-.184,.645,.8,.032]],accent,14,1)
   body(b,[[-.601,.709,.766,.068],[-.53,.705,.794,.141],[-.4,.696,.793,.16],[-.32,.69,.76,.16]],0x34304b,12)
   b.rod([0,.55,-.938],[0,.728,-.898],.022,black,7)
   b.rod([0,.695,-.899],[0,.855,-.75],.025,black,7)
   for(let j=0;j<14;j++){let a=j*PI/14,A=(j+1)*PI/14
     b.rod([.313*Math.cos(a),.838,-.407-.35*Math.sin(a)],[.313*Math.cos(A),.838,-.407-.35*Math.sin(A)],.026,graphite,7)
   }
   d.quad([-.136,.345,-2.434],[.136,.345,-2.434],[.136,.47,-2.02],[-.136,.47,-2.02],white,UV.num)
 }
 for(const s of [-1,1]){
   // Sidepods, undercut cooling inlets, edge vanes
   body(b,[[-.755,.34,.46,.215,s*.535,deep],[-.62,.286,.574,.291,s*.53],[-.22,.23,.604,.322,s*.543],[.31,.18,.56,.31,s*.534],[.79,.174,.43,.284,s*.505],[1.34,.16,.32,.16,s*.431],[1.73,.153,.189,.095,s*.316]],col,high?20:close?12:6,.62,high,'pod')
   if(mid)b.box(s*.89,.19,.169,.027,.082,2.4,deep)
   if(mid)b.box(s*.534,.42,-.76,.406,.104,.024,black)
   if(mid)b.box(s*.45,.53,1.952,.043,.47,.1,black)
   if(high){
     const edge=team.id===10&&s>0?white:accent
     b.quad([s*.78,.54,.287],[s*.81,.512,.287],[s*.649,.345,1.10],[s*.604,.391,1.10],edge)
     const L=s*.48-.119,R=s*.48+.119
     b.quad([L,.395,1.009],[R,.395,1.009],[R,.522,.491],[L,.522,.491],white,panelUV.shoulder)
     b.rod([s*.313,.833,-.409],[s*.257,.758,.152],.025,graphite,6)
     b.rod([s*.257,.758,.15],[s*.18,.589,.267],.032,black)
     b.rod([s*.234,.56,-.969],[s*.77,.648,-.924],.014,black)
     b.box(s*.752,.665,-.932,.169,.075,.105,col)
     b.box(s*.752,.666,-.875,.145,.049,.006,0x928aac)
     for(let j=0;j<6;j++)b.rod([s*.39,.599-j*.009,.016+j*.074],[s*.689,.582-j*.013,.106+j*.073],.011,black,4)
     b.rod([s*.868,.203,-.63],[s*.88,.225,.687],.012,accent,4)
     b.rod([s*.364,.578,.18],[s*.294,.45,1.02],.013,accent,4)
     b.rod([s*.609,.999,2.48],[s*.609,.967,2.04],.011,accent,4)
     b.rod([s*.85,.16,-1.27],[s*.97,.35,-1.3],.024,black)
   }
   for(let z of [-1.772,1.67]){
    const i=wheelCenters.length
    if(high){
     wheelCenters.push([s*(z<0?.924:.902),.394,z])
     rubber.push(new Batch([.75,.11,.75,.11]));rims.push(new Batch())
    }
    wheels(high?rubber[i]:b,high?rims[i]:a,s,z,z<0,high,trim,close,!!m.paint)
    for(const h of mid?[.227,.45]:[.29]){
     for(let off of [-.43,.43])b.rod([s*.145,h+.037,z+off],[s*.86,h,z],.024,graphite,high?6:3)
    }
    b.rod([s*.144,.55,z],[s*.87,.196,z],.023,graphite,high?6:3)
   }
   if(!high){
     b.quad([s*.794,.493,.21],[s*.828,.448,.21],[s*.592,.311,1.21],[s*.556,.346,1.21],accent)
     b.quad([s*.62,.572,.23],[s*.757,.56,.23],[s*.59,.341,1.2],[s*.502,.353,1.2],cover)
   }
   const plateUV=uv=>s<0?uv:[uv[2],uv[1],uv[0],uv[3]]
   // Multi-element front wing and sculpted end plates
   for(let j=0;j<(mid?4:1);j++){
    let z=-2.872+j*.119,h=.086+j*.04
    b.quad([s*.092,h,z],[s*1.092,h+.014,z+.137],[s*1.092,h+.057,z+.275],[s*.092,h+.034,z+.135],j===0||j===3?col:graphite)
   }
   b.quad([s*1.089,.071,-2.8],[s*1.095,.073,-2.147],[s*1.088,.393,-2.203],[s*1.089,.267,-2.661],high?white:col,high?plateUV(panelUV.front):undefined)
   if(mid)b.box(s*.171,.553,2.128,.036,.65,.135,0x24232c)
   else lampPanel(b,s*.171,.554,2.20,.022,.319,0x24232c)
   // Rear end plates with a cutaway lower edge
   b.quad([s*.598,.465,2.045],[s*.606,.62,2.472],[s*.603,1.004,2.485],[s*.596,.959,2.036],high?white:col,high?plateUV(panelUV.end):undefined)
   if(mid)b.box(s*.585,.774,2.457,.034,.192,.024,0xff282c)
 }
 b.box(0,.713,2.234,1.205,.065,.425,graphite)
 if(mid)b.box(0,.62,2.256,1.139,.049,.284,black)
 b.box(0,.448,2.24,.178,.172,.32,0x17151d)
 if(mid)b.box(0,.438,2.407,.119,.082,.025,0x07080f)
 b.box(0,.268,2.437,.083,.097,.029,0xef121e)
 if(high){
  // Channel the carbon diffuser into the trailing edge, with silver strakes.
  for(let k=-3;k<3;k++){
    const L=k*.171,R=(k+1)*.171
    b.quad([L,.10,2.14],[R,.10,2.14],[R,.221,2.475],[L,.221,2.475],[0x090a10,0x090a10,0x363744,0x22212b])
    b.quad([L,.221,2.475],[R,.221,2.475],[R,.231,2.475],[L,.231,2.475],0x686979)
  }
  for(let dir of [-1,1]){
    b.rod([dir*.126,.394,2.35],[dir*.584,.592,2.23],.018,0x616371,5)
    b.rod([dir*.122,.491,2.289],[dir*.556,.35,2.277],.014,0x9495a2,5)
    for(let j=0;j<4;j++)
      lampPanel(b,dir*.595,.71+j*.047,2.48,.0175,.0175,0xff826b)
  }
  b.box(0,.304,2.463,.115,.17,.059,0x10131a)
  for(let i=-1;i<=1;i++)for(let j=0;j<4;j++)
    lampPanel(b,i*.029,.245+j*.037,2.502,.011,.013,0xcb1e2a)
  b.box(0,.609,2.16,.048,.645,.084,0x2e2936)
  // Collector, exhaust lip and rear beam edges.
  b.rod([0,.453,2.336],[0,.453,2.45],.086,0x988784,14,.078)
  b.rod([0,.453,2.449],[0,.453,2.461],.068,0x090810,14)
  for(let i=0;i<12;i++){
    let a=i*PI/6,q=(i+1)*PI/6
    b.tri([0,.453,2.461],[.069*Math.cos(a),.453+.069*Math.sin(a),2.461],[.069*Math.cos(q),.453+.069*Math.sin(q),2.461],0x0d0c10)
  }
  b.box(0,.753,2.444,1.202,.013,.02,0x9999a5)
  for(let j=0;j<18;j++){
    const a=j*PI/9,q=(j+1)*PI/9
    const lip=(u,r)=>[r*Math.cos(u),.453+r*Math.sin(u),2.469]
    const highlight=tint(0xe3c09d,.71+.33*Math.sin(a))
    b.quad(lip(a,.065),lip(q,.065),lip(q,.085),lip(a,.085),highlight)
  }
 }else{
  b.box(0,.865,2.338,1.168,.218,.177,wingColor)
  lampPanel(b,0,.932,2.439,.55,.018,accent)
 }
 if(close){
   body(b,[[-.73,.58,.64,.18],[-.34,.56,.83,.19],[-.22,.56,.75,.15]],graphite,10)
   b.rod([0,.59,-.88],[0,.85,-.77],.027,graphite,6)
   for(let i=0;i<12;i++){
    const p=a=>[.316*Math.cos(a),.84,-.407-.36*Math.sin(a)]
    b.rod(p(i*PI/12),p((i+1)*PI/12),.029,graphite,5)
   }
   for(let side of [-1,1]){
     b.rod([side*.31,.84,-.408],[side*.25,.65,.17],.028,graphite,5)
     b.rod([side*.24,.575,-.916],[side*.743,.633,-.887],.012,black,5)
     b.box(side*.737,.655,-.88,.16,.084,.124,col)
     for(let n=0;n<6;n++)b.rod([side*.43,.596-n*.007,.041+n*.072],[side*.68,.575-n*.017,.123+n*.076],.012,black,3)
     b.rod([side*.58,.97,2.455],[side*.58,.8,2.455],.023,white,5)
   }
   b.rod([0,.453,2.336],[0,.453,2.45],.086,0x988784,12,.078)
 }
 let batches={plain:b}
 if(high){
   // Unmapped solid faces use the white patch of the same atlas.
   for(let k=6;k<b.data.length;k+=8)if(b.data[k]===0||b.data[k]===1){
     b.data[k]=.75;b.data[k+1]=.11
   }
   batches.carbon=carbon;batches.decal=d;batches.alpha=a
 }
 const car=group(m,batches)
 if(high){
   const hull=car.children[0]
   if(m.skin)hull.material=m.skin
   if(m.paint){
    hull.material=m.paint;hull.geometry.computeVertexNormals()
    // Smooth the curved shell across split UV edges, keeping aero plates sharp.
    const n=hull.geometry.attributes.normal
    for(let j=0;j<b.glints.length;j+=3)n.setXYZ(b.glints[j],b.glints[j+1],b.glints[j+2],.12)
   }else car.userData.polish=polish(hull,Float32Array.from(b.glints))
 }
 car.userData.rotors=[]
 if(high){
   const strips=[]
   for(let j=0;j<4;j++){
     const center=wheelCenters[j]
     for(const batch of [rubber[j],rims[j]]){
       const vertices=batch.data
       for(let k=0;k<vertices.length;k+=8)for(let n=0;n<3;n++)vertices[k+n]-=center[n]
     }
     const axle=group(m,{plain:rubber[j],alpha:rims[j]})
     if(m.trim)axle.children[0].material=m.trim
     const tread=axle.children[0].geometry,cover=axle.children[1].geometry
     strips.push({tread,cover,indices:rubber[j].stripes,count:rubber[j].stripeCount})
     axle.position.set(...center);axle.userData.center=center
     axle.rotation.order='YXZ'
     car.add(axle);car.userData.rotors.push(axle)
   }
   // Both compounds share the same body, suspension, wheels and texture.
   const edge=new T.Color()
   car.userData.compound=next=>{
     if(next===car.userData.tyre)return
     car.userData.tyre=next
     const hard=next==='Hard',[u,v,r,t]=hard?UV.hardWheel:UV.wheel
     edge.setHex(tint(hard?0xeeeeee:0xf52031,.82))
     for(const {tread,cover,indices,count} of strips){
       const a=tread.attributes.color,uv=cover.attributes.uv
       for(const first of indices)for(let i=first;i<first+count;i++)a.setXYZ(i,edge.r,edge.g,edge.b)
       a.needsUpdate=true
       uv.setXY(0,u,v);uv.setXY(1,r,v);uv.setXY(2,r,t);uv.setXY(3,u,t);uv.needsUpdate=true
       const src=cover.userData.source
       if(src){
         for(let j=0;j<4;j++){src[j*8+6]=uv.getX(j);src[j*8+7]=uv.getY(j)}
         cover.userData.revision=(cover.userData.revision||0)+1
       }
     }
   }
   car.userData.tyre='Soft'
   car.userData.compound(tyre)
   const light=new Batch()
   for(let i=-1;i<=1;i++)for(let j=0;j<4;j++)
     lampPanel(light,i*.029,.245+j*.037,2.509,.012,.014,0xffcc98)
   for(let dir of [-1,1])light.box(dir*.595,.781,2.486,.032,.174,.015,0xffb595)
   const rear=light.mesh(m.plain);car.add(rear);car.userData.rear=rear
   let flap=new Batch(),ad=new Batch()
   flap.box(0,.105,-.036,1.165,.212,.075,deep)
   flap.box(0,.222,-.026,1.178,.022,.109,0x191721)
   for(let x of [-.55,-.32,.32,.55])flap.box(x,.209,.012,.016,.012,.012,0xc4cad7)
   ad.quad([-.58,.004,.005],[.58,.004,.005],[.58,.213,.005],[-.58,.213,.005],[0xd2cbd8,0xc2bdcf,0xf7f6fe,white],UV.wing)
   flap.box(0,.232,-.022,1.184,.009,.113,accent)
   const wing=group(m,{plain:flap,decal:ad})
   wing.position.set(0,.768,2.413);car.add(wing);car.userData.wing=wing
 }
 return car
}
export function shadow(m){
 const a=new Batch()
 a.quad([-1.55,.043,3.37],[1.55,.043,3.37],[1.55,.043,-3.37],[-1.55,.043,-3.37],white,UV.shadow)
 for(let side of [-1,1])for(let z of [-1.77,1.67]){
  let x=side*.904
  a.quad([x-.47,.046,z+.61],[x+.47,.046,z+.61],[x+.47,.046,z-.61],[x-.47,.046,z-.61],white,UV.shadow)
 }
 let sh=a.mesh(m.alpha);sh.renderOrder=1;return sh
}
// The near rival's existing wing draw also carries its sponsor strips,
// number tabs and four hub covers. Only the flap vertices move during DRS.
export function rearLivery(m,driver){
 const i=drivers.findIndex(d=>d.number===driver.number)
 const b=new Batch()
 const [u,v,r,t]=tile(...wingBox(i))
 b.quad([-.573,.76,2.445],[.573,.76,2.445],[.573,.97,2.445],[-.573,.97,2.445],white,[u,v,r,t])
 const wheels=[]
 for(const s of [-1,1]){
   const side=(a,c)=>s<0?[a,v,c,t]:[c,v,a,t]
   b.quad([s*.864,.329,-.543],[s*.854,.272,.389],[s*.854,.479,.389],[s*.864,.541,-.543],0xedebfc,side(u,u+(r-u)*.76))
   b.quad([s*.27,.65,.226],[s*.282,.606,.413],[s*.282,.764,.413],[s*.27,.816,.226],white,side(u+(r-u)*.82,r))
   for(const z of [-1.772,1.67]){
     const x=s*(z<0?1.091:1.119),n=b.v([x,.394,z],white)
     wheels.push(n)
     for(let j=0;j<=14;j++){
       const a=j*Math.PI/7
       const k=b.v([x,.394+.347*Math.cos(a),z+.347*Math.sin(a)],white)
       if(j)b.idx.push(n,k-1,k)
     }
   }
 }
 const mesh=b.mesh(m.decal),g=mesh.geometry
 let opened=false,compound
 mesh.userData.update=c=>{
   if(opened===c.drs&&compound===c.tyre)return
   const source=g.userData.source
   if(opened!==c.drs){
     opened=c.drs
     const a=g.attributes.position
     for(let j=0;j<4;j++){
       const y=opened?(j<2?.883:.954):j<2?.76:.97,z=opened?(j<2?2.51:2.31):2.445
       a.setY(j,y);a.setZ(j,z)
       if(source){source[j*8+1]=y;source[j*8+2]=z}
     }
     a.needsUpdate=true
   }
   if(compound!==c.tyre){
     compound=c.tyre
     const [l,b,r,t]=compound==='Hard'?UV.hardWheel:UV.wheel
     const uv=g.attributes.uv
     for(const start of wheels)for(let j=-1;j<=14;j++){
       const a=j*Math.PI/7,i=start+1+j
       const U=(r+l)*.5+(j<0?0:.48*(r-l)*Math.sin(a))
       const V=(t+b)*.5+(j<0?0:.48*(t-b)*Math.cos(a))
       uv.setXY(i,U,V)
       if(source){source[i*8+6]=U;source[i*8+7]=V}
     }
     uv.needsUpdate=true
   }
   if(source)g.userData.revision=(g.userData.revision||0)+1
 }
 mesh.userData.update(driver)
 return mesh
}
export function farCar(c){
 const b=new Batch()
 b.box(0,.28,0,1.52,.315,3.85,c);b.box(0,.57,.1,.541,.57,2.56,c)
 b.box(0,.843,2.02,1.3,.293,.23,c)
 b.box(0,.15,-2.27,2.12,.134,.443,c)
 b.box(0,.11,.07,1.78,.1,3.5,graphite)
 b.box(0,.33,2.17,.128,.17,.16,0xff3c39)
 for(let s of [-.91,.91]){
   b.box(s*.5,.59,1.98,.09,.58,.13,black)
   for(let z of [-1.65,1.69]){
    b.rod([s-.207,.388,z],[s+.207,.388,z],.383,0x302d35,9)
    b.rod([0,.3,z],[s,.3,z],.065,black,3)
   }
 }
 return b
}
