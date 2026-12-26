// Original panels for the KL shopping district. Everything, including the
// illustrated LED screens, fits in the city's existing single draw atlas.
export function puduArt({tile,c,day,text,rect,rand,arrow}){
 const ink='#141530',cream='#fff3ce',gold='#ffce76'
 function gradient(a,b,across=false){
  const g=c.createLinearGradient(0,0,across?512:0,across?0:256)
  g.addColorStop(0,a);g.addColorStop(1,b);return g
 }
 function disc(x,y,r,f){
  c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
 }
 function poly(f,...points){
  c.fillStyle=f;c.beginPath()
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.closePath();c.fill()
 }
 function screen(){
  for(let y=1;y<256;y+=5)rect(0,y,512,1,'#38174850')
 }
 for(const [i,a,b,d] of [
  [8,'Jalan Pudu','Bukit Bintang',0],[9,'LaLaport','BBCC',0],
  [10,'Jalan Imbi','B. Times Square',1],[11,'Sultan Ismail','Bukit Bintang',-1],
  [12,'Bukit Bintang','Pavilion KL',1]
 ])tile(i,i===9?'#008569':'#12539a',()=>{
  c.strokeStyle='#ebfeff';c.lineWidth=7;c.strokeRect(10,11,492,234)
  arrow(67,126,d,'#fffde6')
  text(a,302,111,77,'#fff',365);rect(127,133,343,3,'#9deaff')
  text(b,299,207,58,'#ffedab',358)
 })
 tile(13,'#553928',()=>{
  rect(0,0,512,256,gradient('#765338','#272537'))
  for(let x=0;x<512;x+=10)rect(x,0,2,256,'#eda85f66')
  for(const y of [6,238])rect(0,y,512,6,'#ffe09e')
  c.font='bold 98px Georgia,serif';c.textAlign='center'
  c.shadowBlur=9;c.shadowColor='#ffdb70';c.fillStyle='#fffff6'
  c.fillText('P A V I L I O N',256,148,477)
  text('K U A L A   L U M P U R',256,202,30,cream,293)
 })
 // Layer the atrium's internal floors behind the curtain wall grid.
 tile(14,'#302847',()=>{
  for(let y=0;y<256;y+=64){
   rect(0,y,512,57,gradient(day?'#a6d8e5':'#d8894a',day?'#44739d':'#ffe4a2'))
   rect(0,y+7,512,3,'#fffad8')
   for(let x=0;x<512;x+=32){
    rect(x+9,y+12,5,37,rand()>.4?'#ffffffaa':'#7d333873')
    rect(x+2,y+41,28,16,'#37243d58')
    rect(x,y,3,64,'#3b3e50')
   }
   rect(0,y+56,512,3,gold)
  }
  for(let x=-150;x<512;x+=170)poly('#fff8df24',x,0,x+69,0,x+194,256,x+125,256)
 })
 tile(15,'#f2efe3',()=>{
  for(let x=0;x<512;x+=8)rect(x,0,2,256,'#d2bda6')
  rect(0,29,512,198,gradient('#184e83','#156aaa',true))
  for(const [x,y] of [[48,104],[90,146]]){
   rect(x-13,y-21,26,44,'#fff');disc(x,y-21,13,'#fff');disc(x,y+23,13,'#fff')
  }
  disc(48,162,13,'#fff');disc(90,87,13,'#fff')
  text('LaLaport',306,151,92,'#fff',372)
  text('B U K I T   B I N T A N G   C I T Y   C E N T R E',304,194,17,cream,344)
 })
 tile(16,'#fffbe9',()=>{
  rect(0,0,512,36,'#71b632');rect(0,223,512,33,'#132659')
  rect(20,68,157,124,'#6eae24');text('MR5',98,155,68,'#fff',146);text('Imbi',346,168,110,ink,252)
 })
 tile(17,'#174865',()=>{
  for(let i=0;i<6;i++)rect(58+i*7,98-i*10,6,29+i*10,gold)
  for(let i=0;i<6;i++)rect(104+i*7,48+i*10,6,79-i*10,'#d9ffed')
  text('BERJAYA',312,96,49,cream,318);text('TIMES SQUARE',256,193,71,'#fffff4')
  rect(0,224,512,7,'#ffd479')
 })
 tile(18,'#91ce19',()=>{
  for(let x=-30;x<512;x+=54)poly('#d3f94366',x,0,x+16,0,x+96,256,x+80,256)
  text('LOT',135,168,111,'#fff',202);text('10',357,195,198,'#faffdd',228)
 })
 tile(19,'#2e1251',()=>{
  rect(0,0,512,256,gradient('#37119e','#d1166e',true))
  for(let j=0;j<70;j++){
   const x=rand()*630-100
   poly('#8a94ff46',x,0,x+rand()*7,0,x+120,256)
  }
  c.transform(1,-.08,-.16,1,25,27)
  text('BUKIT',235,109,110,'#44ffff',432)
  text('BINTANG',265,225,125,'#fff7f4',476);screen()
 })
 tile(22,ink,()=>{
  rect(0,0,512,256,gradient('#271875','#ed2588'))
  disc(332,139,108,'#ffbd57')
  for(let i=0;i<10;i++)rect(185,102+i*14,277,i*.85,'#fa396e')
  for(let i=0;i<40;i++){
   const y=128+rand()*93
   rect(i*14,y,16,256,ink)
   for(let j=y+3;j<256;j+=8)if(rand()>.45)rect(i*14+2,j,5,2,'#49eeef')
  }
  for(const x of [84,123]){
   for(let i=0;i<4;i++)rect(x+2*i,121-i*14,31-4*i,97,ink)
   rect(x+14,36,3,82,ink)
  }
  rect(92,142,44,6,ink)
  c.transform(1,-.09,-.18,1,62,14)
  text('KL  /  03',246,215,69,'#fffce2',380);screen()
 })
 // An original comic close-up in a single panel with speed lines and dots.
 tile(23,ink,()=>{
  poly('#ffbfa1',0,108,512,-13,512,151,0,269)
  poly('#fff6d4',0,164,512,3,512,121,0,257)
  poly(ink,63,146,129,108,362,91,262,117,166,202,163,155)
  poly('#fff',97,147,146,127,271,117,177,189)
  disc(183,148,38,ink);disc(182,146,30,'#00bada')
  disc(186,139,24,ink);disc(200,126,10,'#fff');disc(170,161,5,'#fff')
  poly(ink,76,46,291,68,413,32,265,95,135,83)
  poly(ink,338,-1,395,-1,311,165,479,0,437,0,416,211,512,98,512,0)
  poly('#fa265f',0,116,0,47,269,0,140,53)
  poly('#f93654',238,255,512,153,512,215)
  for(let i=0;i<60;i++){
   const y=rand()*260,x=i%2?0:512
   poly(i%3?'#ffffffbf':ink,x,y,x,y+rand()*6,x+(x?-1:1)*rand()*181,y+(x?39:-39))
  }
  for(let x=240;x<410;x+=7)for(let y=214-x*.13;y<259-x*.2;y+=7)disc(x,y,1.8,'#b33f45')
  screen()
 })
 tile(25,'#bb192a',()=>{
  rect(11,12,490,233,'#761634');rect(17,18,478,222,'#c53029')
  text('P A S A R',256,81,52,cream);text('PUDU',256,207,134,'#fff4cc')
 })
 tile(26,'#291c30',()=>{
  rect(0,0,512,256,gradient(day?'#4d6f8e':'#65373a',day?'#b7dce6':'#f5c273'))
  for(let x=0;x<512;x+=128){
   rect(x,10,5,244,'#372335')
   rect(x+10,13,109,5,cream);rect(x+14,213,98,21,'#534154')
   poly('#ffeca642',x+44,20,x+74,20,x+120,213,x+5,213)
   disc(x+63,76,13,'#f6d7aa')
   poly(x%256?ink:'#ffe6c8',x+39,93,x+91,93,x+78,130,x+106,205,x+22,205,x+50,130)
  }
  rect(0,240,512,10,gold)
 })
 tile(31,'#ddc495',()=>text('P U D U',256,171,116,ink))
 tile(30,'#170e42',()=>{
  rect(0,0,512,256,gradient('#e53c18','#9f0d57',true))
  text('SUNGEI WANG',256,144,78,'#fff',471);text('P L A Z A',256,212,49,gold)
  rect(0,22,512,7,'#fae7b4')
 })
}
