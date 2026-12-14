// Original flat artwork. Shared between the Blender garage UVs and the race atlas.
// Main partner, airbox, rear wing, wing endplate, nose, secondary, shoulder, wing.
export const kits=[
 ['Shell','hp','hp','IBM','UniCredit','AWS',0xf5f5f4,0xf20819],
 ['PETRONAS','star','PETRONAS','INEOS','adidas','CrowdStrike',0x131720,0x11151b],
 ['Chrome','mastercard','McLaren','OKX','Dell','Google',0x111216,0x101116],
 ['ORACLE','Bull','ORACLE','Ford','Mobil 1','TAG HEUER',0x183db8,0x143bc0],
 ['aramco','HONDA','aramco','Cognizant','JCB','Valvoline',0x006b61,0x006755],
 ['BWT','ALPINE','BWT','BWT','E-TECH','MSC',0x1c52df,0xff9acb],
 ['HAAS','GR','TOYOTA','HAAS','GR','TOYOTA',0xf3f3f3,0xe51e2a],
 ['VISA','Bull','VISA','Cash App','Ford','HUGO',0xffffff,0x103bdd],
 ['Atlassian','W','Atlassian','Gulf','KOMATSU','DURACELL',0x1235b0,0x122995],
 ['Revolut','rings','rings','Audi','adidas','Revolut',0x18181a,0x131416],
 ['TWG AI','Cadillac','CADILLAC','IFS','TWG','Tommy Hilfiger',0x121316,0x111215]
]
export const hex=n=>'#'+n.toString(16).padStart(6,'0')
const ink='#0b0e16',white='#ffffff',red='#ef1122',blue='#0059c5'
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function poly(g,c,...a){
 g.fillStyle=c;g.beginPath()
 for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1])
 g.closePath();g.fill()
}
function orb(g,c,x,y,r,stroke=0){
 g.beginPath();g.arc(x,y,r,0,Math.PI*2)
 if(stroke){g.strokeStyle=c;g.lineWidth=stroke;g.stroke()}else{g.fillStyle=c;g.fill()}
}
const reverse=new WeakSet()
function text(g,s,x,y,w,h,c,italic=false,weight=800){
 g.save();g.translate(x,y)
 if(reverse.has(g))g.scale(-1,1)
 g.font=(italic?'italic ':'')+weight+' 100px Arial, "Liberation Sans", "DejaVu Sans", sans-serif'
 g.textAlign='center';g.textBaseline='alphabetic'
 const metrics=g.measureText(s),top=metrics.actualBoundingBoxAscent||72,bottom=metrics.actualBoundingBoxDescent||0
 g.scale(w/metrics.width,h/(top+bottom));g.fillStyle=c
 g.fillText(s,0,(top-bottom)*.5)
 g.restore()
}
// Draw directly into the current tile so no intermediate bitmaps are required.
export function badge(g,name,x,y,w,h,fg=white){
 g.save();g.translate(x,y);g.scale(w/100,h/100)
 if(name==='hp'){
   orb(g,white,0,0,50);orb(g,'#0096db',0,0,48)
   text(g,'hp',-1,0,74,79,white,true,700)
 }else if(name==='Shell'){
   orb(g,white,0,-5,48);orb(g,red,0,-5,45);orb(g,'#ffd820',0,-6,39)
   poly(g,red,-47,1,-33,44,33,44,47,1,0,-4)
   poly(g,'#ffd820',-39,-4,-28,36,28,36,39,-4)
   for(let j=-3;j<=3;j++){g.save();g.translate(0,37);g.rotate(j*.206);poly(g,red,0,-73,-2,-9,2,-9);g.restore()}
 }else if(name==='star'){
   orb(g,fg,0,0,46,5)
   for(let i=0;i<3;i++){poly(g,fg,0,-48,-7,2,0,8,7,2);g.rotate(Math.PI*2/3)}
 }else if(name==='rings'){
   for(let i=-1.5;i<=1.5;i++)orb(g,fg,23*i,0,14,3.4)
 }else if(name==='Bull'){
   orb(g,'#ffca0c',0,0,39)
   // Angular charging motif, with an independent yellow keyline.
   for(const n of [1.06,1]){
    g.save();g.scale(n,n)
    poly(g,n===1?red:'#ffda28',-47,0,-36,-9,-25,-8,-11,-21,3,-19,30,-9,44,-20,35,1,17,4,8,15,-4,11,-18,29,-10,11,-30,7,-45,11,-37,6)
    g.restore()
   }
 }else if(name==='mastercard'){
   orb(g,'#ed001b',-17,-5,27);orb(g,'#ff9d00',17,-5,27)
   g.save();g.beginPath();g.arc(-17,-5,27,0,7);g.clip();orb(g,'#ff5c00',17,-5,27);g.restore()
   text(g,name,0,34,97,15,fg,false,500)
 }else if(name==='Chrome'){
   const colors=['#ea4235','#fbbc05','#31a853']
   for(let i=0;i<3;i++){g.fillStyle=colors[i];g.beginPath();g.moveTo(-38,-9);g.arc(-38,0,11,-2.6,-.45);g.fill();g.translate(-38,0);g.rotate(2*Math.PI/3);g.translate(38,0)}
   orb(g,white,-38,0,6);orb(g,'#3685f8',-38,0,5)
   text(g,name,13,0,73,56,fg,false,600)
 }else if(name==='Ford'){
   g.scale(1,.53);orb(g,white,0,0,49);orb(g,'#09288f',0,0,45)
   text(g,name,0,0,70,55,white,true)
 }else if(name==='GR'){
   rect(g,ink,-49,-41,98,82);poly(g,red,0,40,14,-40,49,-40,49,40)
   text(g,'GR',0,0,83,60,white,true)
 }else if(name==='Gulf'){
   orb(g,white,0,0,46);orb(g,'#ff751e',0,0,43);rect(g,white,-47,-15,94,30)
   text(g,'Gulf',0,0,74,26,'#102c61')
 }else if(name==='Atlassian'){
   poly(g,fg,-50,30,-45,-21,-42,30);poly(g,fg,-42,30,-46,-12,-42,-37,-35,30)
   text(g,'ATLASSIAN',9,0,81,67,fg)
 }else if(name==='IBM'){
   text(g,name,0,0,95,72,fg)
 }else if(name==='BWT'){
   g.lineWidth=1.4
   text(g,name,0,0,94,72,white)
   text(g,name,0,0,92,66,'#044da0')
 }else text(g,name,0,0,94,68,fg,['VISA','HAAS','W','IFS','adidas'].includes(name),['ORACLE','ALPINE','CADILLAC','PETRONAS'].includes(name)?600:900)
 g.restore()
}
export const dimensions={pod:[1024,256],cover:[1024,384],end:[384,384],front:[512,224],nose:[256,1024],wing:[512,128],cowl:[256,256]}
export function drawPanel(g,t,part,x,y,w,h,num=0,opposite=false){
 const i=t.id,k=kits[i],a=hex(t.color),b=hex(k[6]),stripe=hex(t.trim),wing=hex(k[7])
 const [W,H]=dimensions[part]
 const dark=[2,6,7,9].includes(i)
 const fg=dark?ink:white
 g.save();g.translate(x,y);g.scale(w/W,h/H)
 g.beginPath();g.rect(0,0,W,H);g.clip()
 const bg=c=>rect(g,c,0,0,W,H)
 const logo=(name,...p)=>badge(g,name,...p)
 const band=(c,...p)=>poly(g,c,...p)
 if(part==='pod'){
   bg(a)
   if(i===0){
     band('#b10418',0,198,620,148,1024,6,1024,256,0,256)
     band(red,0,198,640,146,1024,90,1024,233,0,240)
     logo('Shell',278,111,109,133)
     text(g,'UniCredit',472,94,206,54,white)
     text(g,'IBM',110,116,107,42,white)
   }else if(i===1){
     bg(ink)
     band(a,0,0,860,0,415,38,0,71)
     band(stripe,0,70,340,42,935,0,724,37,0,92)
     logo('PETRONAS',368,127,421,71)
     text(g,'adidas',93,142,94,26,white,true)
   }else if(i===2){
     bg(ink);band(a,0,0,1000,0,630,41,218,67,0,38)
     band(a,0,148,223,187,761,149,1024,0,1024,256,0,256)
     logo('Chrome',342,117,345,88)
   }else if(i===3){
     band('#101854',0,230,686,146,900,2,1024,0,1024,256,0,256)
     band(white,0,64,600,24,895,0,566,34,0,77)
     logo('ORACLE',330,112,440,85)
     text(g,'Mobil 1',309,177,139,25,white)
   }else if(i===4){
     logo('aramco',342,93,423,93)
     text(g,'Cognizant',342,165,195,32,white)
   }else if(i===5){
     band(stripe,0,0,725,0,587,132,412,191,0,240)
     logo('BWT',306,101,353,159)
   }else if(i===6){
     band(red,0,241,550,133,855,0,1024,0,1024,256,0,256)
     logo('HAAS',313,94,382,114,red)
   }else if(i===7){
     band(stripe,0,0,924,0,701,69,428,118,0,219)
     logo('VISA',256,78,305,109)
     text(g,'Cash App',437,143,167,33,ink)
   }else if(i===8){
     band('#0b1645',0,0,635,0,332,200,0,236)
     logo('Atlassian',311,100,436,84)
     text(g,'KOMATSU',270,171,154,27,white)
   }else if(i===9){
     band(ink,0,168,212,191,694,18,854,0,1024,0,1024,256,0,256)
     band(stripe,0,160,212,178,694,12,754,0,213,191,0,175)
     logo('Revolut',295,93,323,110,ink)
   }else{
     bg(opposite?white:'#15161a')
     for(let j=0;j<9;j++)band('#707275',480+j*33,260,677+j*33,0,695+j*33,0,495+j*33,260)
     logo('TWG AI',316,121,355,87,opposite?ink:white)
   }
   band(ink,0,232,535,186,889,84,1024,66,1024,256,0,256)
   band(stripe,0,224,548,179,916,69,995,65,535,190,0,239)
 }else if(part==='cover'){
   bg(b)
   if(i===0){
     band(a,0,259,320,173,740,63,1024,0,1024,384,0,384)
     band('#008051',0,234,363,146,660,75,391,148,0,245)
     logo('hp',248,102,132,126)
     text(g,'SCUDERIA FERRARI',522,164,212,25,white,true)
   }else if(i===1){
     for(let j=0;j<5;j++)for(let m=0;m<10;m++)logo('star',48+83*m+j%2*35,21+50*j,31,29,'#535969')
     logo('star',252,123,155,152)
     band(stripe,0,316,546,195,955,133,1024,135,521,212,0,341)
   }else if(i===2){
     band(a,0,223,489,131,832,17,1024,0,1024,384,0,384)
     logo('mastercard',249,93,162,153)
   }else if(i===3||i===7){
     if(i===7)band(stripe,0,301,670,81,1024,0,1024,384,0,384)
     else band('#0b1f74',0,205,612,127,1024,35,1024,384,0,384)
     logo('Bull',279,123,377,214)
     text(g,'Red Bull',509,173,173,42,i===3?white:red,true)
   }else if(i===4){
     logo('HONDA',271,112,234,54)
     text(g,'ASTON MARTIN',265,169,218,24,white)
   }else if(i===5){
     logo('ALPINE',277,107,305,72)
     band(stripe,0,271,237,257,1024,0,1024,157,0,340)
   }else if(i===6){
     band(red,0,306,1024,0,1024,384,0,384)
     logo('GR',280,109,139,128)
     text(g,'TOYOTA',476,126,158,33,ink)
   }else if(i===8){
     band(white,0,175,438,182,1024,41,1024,260,33,260)
     logo('W',257,106,175,139)
     text(g,'DURACELL',286,212,237,38,ink)
   }else if(i===9){
     band(stripe,441,0,812,0,464,384,113,384)
     logo('rings',244,119,227,222)
   }else{
     bg(opposite?white:ink);logo('Cadillac',274,113,249,85,opposite?ink:white)
     band('#898989',323,274,1024,0,1024,11,330,289)
   }
 }else if(part==='wing'){
   bg(wing)
   if(i===0){
    logo('hp',56,62,94,94);text(g,'FERRARI',240,62,245,53,white,true)
   }else if(i===9)logo('rings',216,62,250,248,stripe)
   else logo(k[2],213,61,349,99)
   rect(g,stripe,0,120,512,8)
   band(i===10?white:ink,417,0,512,0,512,128,386,128)
   if(num)text(g,String(num),458,65,String(num).length===1?39:79,73,i===10?ink:white,true,900)
   // Thin rim highlight and a darker trailing edge on the wing.
   const gloss=g.createLinearGradient(0,0,0,128)
   for(const [at,c] of [[0,'#fbffff70'],[.11,'#d0e1ff2a'],[.35,'#ffffff02'],[.72,'#290f270d'],[.95,'#10091d66'],[1,'#10091d05']])gloss.addColorStop(at,c)
   rect(g,gloss,0,0,512,128)
 }else if(part==='end'||part==='front'){
   const end=part==='end'
   bg(i===1||i===2||i===9||i===10?ink:i===7?blue:i===5?stripe:a)
   const name=end?k[3]:k[4]
   const f=i===6?red:white
   const size=['GR','Gulf','Ford'].includes(name)?142:268
   if(end){
     logo(name,182,127,size,size===142?146:113,f)
     band(stripe,0,200,W,243,W,277,0,218)
     text(g,k[5],163,251,210,34,f)
   }else{
     logo(name,254,132,Math.min(size*1.26,322),85,f)
     band(stripe,0,197,512,184,512,205,0,211)
   }
 }else if(part==='nose'){
   bg(i===3?stripe:i===10?ink:a)
   if(i===10)rect(g,white,128,0,128,1024)
   for(let j=0;j<2;j++)rect(g,i===0?white:stripe,54+j*141,0,6,1024)
   logo(k[1],128,393,111,118,i===3?ink:fg)
   text(g,k[4],128,555,127,49,i===3?ink:fg)
   text(g,k[5],128,705,100,47,i===3?ink:fg)
   logo(k[0],128,846,85,82,i===3?ink:fg)
 }else{
   bg(b)
   if(i===9)band(stripe,187,0,236,0,137,256,88,256)
   if(i===10)rect(g,white,128,0,128,256)
   const c=i===0||i===6||i===7?ink:white
   if(i===0){rect(g,'#059461',0,236,85,20);rect(g,a,170,236,86,20)}
   text(g,String(num),128,142,num<10?59:117,89,i===0?a:i===10?'#f92639':c,true)
   text(g,k[1]==='star'?'AMG':t.model,128,51,134,30,i===10?'#d7a849':c)
 }
 g.restore()
}

// Detail inserts share the unoccupied areas of the paint sheet. Keep the
// white texel at (768,456) for solid parts of the same draw.
export const gripUV=[194/1024,2/512,446/1024,118/512]
export const mirrorUV=[2/1024,2/512,189/1024,36/512]
export const haloUV=[643/1024,72/512,861/1024,117/512]
function inserts(g,t,number){
 const x=192,y=392
 let seed=193
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
 const grain=g.createImageData(256,120),data=grain.data
 for(let i=0;i<256;i++){
   const band=rand()*15+Math.sin(i*.39)*3+Math.sin(i*.12)*3
   for(let j=0;j<120;j++){
     const n=4*(256*j+i)
     const v=227+band+rand()*14-(rand()<.018?rand()*32:0)
     data[n]=v;data[n+1]=v;data[n+2]=v+3;data[n+3]=255
   }
 }
 g.putImageData(grain,x,y)
 // Stylised mirror glass. Reflected horizon, shoulder and guardrail.
 const mirror=g.createLinearGradient(0,474,0,512)
 for(const [s,c] of [[0,'#949ccc'],[.37,'#e6dcda'],[.39,'#1a2338'],[.55,'#191d2e'],[.64,'#687289'],[1,'#323950']])mirror.addColorStop(s,c)
 rect(g,mirror,0,474,192,38)
 poly(g,'#3b475d',0,479,115,490,0,494)
 poly(g,'#84d9ea',0,497,119,491,0,504)
 poly(g,'#d4d8f1',6,512,119,492,31,512)
 poly(g,hex(t.color),159,512,172,493,192,486,192,512)
 for(let n=0;n<8;n++){
  const x=112-108*.72**n
  rect(g,'#fffdd5',x,476+11*(1-.77**n),5*.79**n,2)
  rect(g,'#151829',x,478+11*(1-.77**n),1,10*.77**n)
 }
 const col=hex(t.trim)
 rect(g,'#10131c',640,392,224,51)
 for(let i=0;i<224;i+=4)for(let j=0;j<50;j+=4){
   rect(g,(i+j)%8?'#161b26':'#1c222c',640+i,392+j,4,3)
 }
 rect(g,col,640,393,224,3)
 rect(g,'#ffffff89',641,396,222,1)
 rect(g,'#05070c',640,438,224,5)
 const title=t.id===0?'SCUDERIA FERRARI':t.title.toUpperCase()
 text(g,title,735,417,145,20,white,true)
 poly(g,col,819,398,860,398,860,435,809,435)
 text(g,String(number),838,417,number<10?11:21,21,ink,true)
}
// One player atlas in GPU and software modes. The unused lower right is
// a white swatch for the solid-colour pieces of the same body draw.
const layout={
 pod:[0,0,448,112],podR:[448,0,448,112],
 cover:[0,112,448,168],coverR:[448,112,448,168],
 nose:[896,0,128,512],end:[0,280,192,192],front:[192,280,256,112],
 cowl:[448,280,192,192],shoulder:[640,280,224,112]
}
export const panelUV=Object.fromEntries(Object.entries(layout).map(([name,[x,y,w,h]])=>
 [name,[(x+2)/1024,1-(y+h-2)/512,(x+w-2)/1024,1-(y+2)/512]]))
export function playerSheet(g,t,number){
 rect(g,white,0,0,1024,512)
 inserts(g,t,number)
 for(const [key,box] of Object.entries(layout)){
   const other=key.endsWith('R')
   if(key==='shoulder'){
     const [x,y,w,h]=box
     rect(g,hex(kits[t.id][7]),...box)
     const s=kits[t.id][3]
     badge(g,s,x+w/2,y+h/2,['Gulf','Ford','GR'].includes(s)?95:186,86)
     rect(g,hex(t.trim),x,y+h-10,w,10)
   }else{
     if(other)reverse.add(g)
     drawPanel(g,t,key.replace(/R$/,''),...box,number,other)
     reverse.delete(g)
   }
 }
}
export function wingBox(index){
 return [768+320*(index%4),1794+42*Math.floor(index/4),320,40]
}
