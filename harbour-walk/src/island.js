// The harbour is painted in angular space. Both renderers sample the same
// horizon, so the distant lights line up with their reflections as you pan.
import {canvas,seed,TAU,rect,poly,glow,line,circle,label,noise,clamp} from './art.js';
const W=6144,H=1024,K=W/TAU,at=a=>W*.5+K*a;
const skies=[
 ['#ffcd82','#ffb680','#ffa68b','#ba93ab','#648bc6','#2258a4','#203479'],
 ['#bcd0df','#99c2e5','#79ade5','#4d90e2','#1f6ed0','#0d4aa3','#173571'],
 ['#ffac39','#ff771c','#ee511e','#bf3341','#742b66','#2a256c','#101349'],
 ['#fa604a','#d54062','#a12965','#761f64','#361c61','#191650','#0b0e30']
];
const lights=['#ffd371','#ffb02e','#ff6550','#ff2681','#00deef','#f0ddca','#b543ff','#ff8041'];
export function panorama(mode){
 const c=canvas(W,H),r=seed(93456),day=mode<2,night=mode===3,late=mode===2;
 const base=c.createLinearGradient(0,H,0,0);
 skies[mode].forEach((s,i)=>base.addColorStop([0,.105,.215,.34,.48,.69,1][i],s));
 rect(c,base,0,0,W,H);
 const sunX=at([-2.41,-2.69,-1.375,-1.09][mode]),sunY=H-[181,577,178,420][mode];
 if(!night){
  glow(c,day?'#fffbc791':'#ff8d16ed',sunX,sunY,mode===1?396:716,.5);
  glow(c,late?'#ffbf223d':'#fff9c5ba',sunX,sunY,158,.92);
  circle(c,late?'#ffca45':mode?'#fffff4':'#fff3bd',sunX,sunY,late?43:28)
 }else{
  glow(c,'#ffe6a969',sunX,sunY,99);
  circle(c,'#ffe7b9',sunX,sunY,17)
 }
 // Thin dry-brushed bands of cirrus with broken, stepped edges.
 for(let j=0;j<42;j++){
  const x=r()*W,y=H-125-r()*532,w=60+r()*730;
  for(let k=0;k<10;k++){
   const X=x+r()*w*.76,Y=y+r()*10+j%4*2,L=w*(.14+r()*.26);
   poly(c,day?'#fffded15':night?'#3920481c':'#ffa25412',X,Y+1,X+.23*L,Y-3,X+L,Y-1,X+.51*L,Y+3);
  }
 }
 if(night)for(let i=0;i<501;i++)rect(c,'#f4e8ce65',r()*W,100+r()*491,1,1);
 // Victoria Peak and the stepped ridgeline recede in three separate planes.
 for(let j=0;j<3;j++){
  let walk=0;
  for(let x=0;x<W;x+=3){
   const a=(x-W*.5)/K,peak=Math.exp(-((a+1.55)**2)*5.8);
   walk=walk*.905+(r()-.52)*5.6;
   const h=93+peak*82+23*Math.sin(x/161+j)+15*Math.cos(x/65+j*2)+6*Math.cos(x/24)+walk-j*27;
   rect(c,(day?['#879eb9','#667e99','#526576']:night?['#872654','#5c254e','#42213d']:['#cb5444','#a83f43','#763943'])[j],x,H-h,3,h);
   if(!day&&r()<.44)rect(c,'#ffb56882',x,H-h+4+r()*30,2,1.5)
  }
 }
 const choose=arr=>arr[Math.floor(r()*arr.length)];
 function block(x,width,height,layer,icon=0){
  const q=x+width,y=H-height,mid=x+width*.5;
  const front=layer===2,background=layer===0;
  const colors=day?['#475767','#68747a','#806e5e','#55555e','#575d65']:night?['#1b1a2a','#20152b','#2c203f','#252038','#181827']:['#382131','#472631','#4b2c35','#332633','#52303a'];
  const face=choose(colors),shade=day?'#23334477':'#160f2377',lit=choose(['#ffd08d','#ffb24d','#ffe3ac','#ff973d','#e9e0a4']);
  const pitch=width>43?5:4,bright=choose(lights);
  c.globalAlpha=1;
  rect(c,face,x,y,width,height);
  rect(c,shade,x,y,width*.26,height);
  rect(c,day?'#eddac481':'#ffac623d',q-width*.13,y,width*.13,height);
  rect(c,day?'#364456':'#231b29',x,y,width,3);
  for(let t=y+5;t<H-2;t+=pitch){
   const floor=r()<.13;
   for(let i=x+2;i<q-1;i+=pitch){
    let on=floor||r()<(night?.48:.29);
    if(!day&&!on)continue;
    c.globalAlpha=.38+r()*.55;
    rect(c,day?on?'#a9bfcd':'#273444':lit,i,t,pitch-1.75,pitch*.51)
   }
   c.globalAlpha=1;
   if((t-y-5)%(pitch*6)===0)rect(c,'#13122770',x,t-1,width,1)
  }
  if(background){rect(c,day?'#94acc471':night?'#89144348':'#ea604062',x,y,width,height);return}
  if(icon===1){
   // Two International Finance Centre, vertical fins and stepped crown.
   for(let j=0;j<6;j++){
    rect(c,face,x+j*4,y-4*j,width-8*j,6);
    rect(c,day?'#cce0eb':'#ffe9b9',x+4*j,y-j*4,width-8*j,1)
   }
   for(let j=2;j<width;j+=5){
    let top=y-4*Math.min(5,Math.floor(Math.min(j,width-j)/4));
    rect(c,day?'#9ebccc':'#c9dde2a1',x+j,top,1.7,H-top);
    rect(c,day?'#d3dddf':'#fff3bd',x+j,top,2.4,41);
   }
   for(let j=1;j<=3;j++)rect(c,'#1d2034',x,y+j*height/4,width,4)
  }else if(icon===2){
   poly(c,face,x,y,q,y-36,q,y+1);
   const color=day?'#dfebfa':'#fff5d8';
   for(const u of [q-1,q-8])line(c,color,1.55,u,y-32,u,y-70);
   line(c,color,2,x,H,x,y,q,y-36,q,H);
   for(let j=0;j<4;j++){
    const t=y+height*j/4;
    line(c,color,2.3,x,t,q,t+height/4);
    line(c,color,1.9,q,t,x,t+height/4)
   }
  }else if(icon===3){
   poly(c,face,x,y,mid,y-34,q,y);
   line(c,'#ffdf96',2.1,x,H,x,y,mid,y-34,q,y,q,H);
   line(c,'#fff1b6',1.6,mid,y-35,mid,y-75);
   for(let j=0;j<4;j++)rect(c,lights[j],mid-2,y-41-6*j,4,5);
   for(let j=0;j<4;j++)rect(c,'#f7c285',x,y+45*j,width,1.6)
  }else{
   if(width>25&&r()<.4){
    rect(c,face,x+width*.15,y-6,width*.6,6);
    rect(c,face,mid,y-18,1,16);rect(c,'#ff574a',mid-1,y-20,3,2)
   }
   if(!day&&width>23&&r()<(front?.64:.38)){
    rect(c,bright,x+1,y+1,width-2,2);
    if(!front&&r()<.45)rect(c,bright,x+width*.24,y+2,1.4,height*.92);
    if(width>30&&r()<.72){
     rect(c,'#221721',x+2,y+3,width-4,14);
     label(c,bright,choose(['香港','九龍','中環','星光','H K','維港']),mid,y+9,10,width-5)
    }
    glow(c,bright+'66',mid,y+4,width*.84,.56)
   }
  }
  if(!day&&icon)glow(c,icon===3?'#ff9b443e':'#fffbc829',mid,y,width*1.25)
 }
 for(let k=0;k<2;k++)for(let x=-26;x<W;){
  const w=12+r()**1.2*39;
  let height=30+r()**1.5*(k===0?96:115);
  if(Math.abs(x-sunX)<96)height*=.73;
  block(x,w,height,k);
  x+=w*(.78+.3*r())
 }
 for(const [a,w,h,id] of [[-2.34,58,222,3],[-1.91,54,168,0],[-1.69,48,136,0],[-1.53,48,195,2],[-1.38,52,139,0],[-1.08,45,166,0],[-.909,42,169,0],[-.815,64,303,1],[-.657,44,177,0],[-.465,53,148,0],[1.08,78,313,0]]){
  block(at(a)-w/2,w,h,1,id)
 }
 for(let x=-3;x<W;){
  const w=13+47*r();block(x,w,14+r()*44,2);x+=w*.95
 }
 // Winged waterfront convention hall roof and the Central observation wheel.
 const A=at(-2.17);
 for(let k=0;k<3;k++){
  let x=A+k*43,y=H-30-k*3;
  poly(c,'#212236',x-39,H,x-39,y,x-15,y-19,x+29,y-31,x+61,y-29,x+25,y-14,x+25,H);
  line(c,day?'#b8bcc0':'#ffc676',3,x-39,y,x-15,y-19,x+29,y-31,x+61,y-29);
  for(let m=0;m<11;m++)rect(c,day?'#60808e':'#ffbf61',x-33+m*5,H-23,3,18)
 }
 const wheel=at(-1.026);
 for(let n=0;n<24;n++){
  const a=n/24*TAU,x=wheel+25*Math.sin(a),y=H-33-26*Math.cos(a);
  line(c,'#eda594bb',1,wheel,H-33,x,y);
  circle(c,day?'#9b3d44':'#ff4a35',x,y,2.31)
 }
 for(let x=0;x<W;x+=4){
  let l=choose(lights);
  rect(c,day?'#b2b3aa':'#ffe39f',x,H-6,4,2);
  rect(c,day?'#7c7770':l,x,H-5-r()*7,3,2);
  if(!day&&r()<.36)glow(c,l+'99',x,H-6,11)
 }
 if(late)glow(c,'#f65f173f',sunX,H-110,545,.58);
 rect(c,day?'#375067':'#1e1628',0,H-2,W,2);
 for(let x=0;x<90;x++){
  c.globalAlpha=1-x/90;c.drawImage(c.canvas,W-1-x,0,1,H,x,0,1,H)
 }
 c.globalAlpha=1;noise(c,5,seed(56));return c.canvas
}
