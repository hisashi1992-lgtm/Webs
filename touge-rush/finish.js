// One power-of-two atlas per racer. The top half wraps the curved tail, the
// next row holds the rear glass, wheel and nose. The final strip is the side.
import {texture} from './geometry.js'
const paints=[
 ['#f8f9fc','#ffffff','#b5bed1','#535973'],
 ['#ffd128','#fff08a','#e79606','#8a4d10'],
 ['#f1f3f6','#ffffff','#b1bed3','#51596b'],
 ['#2365df','#85caff','#183a99','#101e59'],
 ['#f5f2e6','#ffffff','#bbb9b7','#666475'],
 ['#f12624','#ff8871','#b00918','#6e1020'],
 ['#19a990','#75edd0','#147165','#133d46'],
 ['#5a6271','#c4ccd8','#333b4b','#161b27'],
 ['#1758c6','#84c8ff','#0d3696','#091b57'],
 ['#e92d29','#ff9483','#aa1120','#540d1b'],
 ['#dedfe4','#ffffff','#949ba9','#3f485a'],
 ['#f6f7f6','#ffffff','#bbc3cf','#515969']
]
const nightPaints={
 0:['#e9efff','#fffefa','#acbddb','#353e5b'],
 1:['#ffcf13','#fff48e','#e59006','#8b4b1a'],
 2:['#e8ecf3','#ffffff','#94a8c8','#434e70'],
 6:['#21bdaa','#acf7dd','#08716e','#153c4d']
}
export const palette=(i,ink=false)=>ink&&nightPaints[i]||paints[i]
const black='#090e17',chrome='#dce4ec'
export function finish(id,spec,ink=false){
 const [p,hi,lo,dark]=palette(id,ink)
 return texture(1024,1024,c=>{
  c.lineJoin='round';c.lineCap='round'
  function fill(d,col,edge,w=2){
   const shape=new Path2D(d)
   if(col){c.fillStyle=col;c.fill(shape)}
   if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(shape)}
  }
  function rect(x,y,w,h,col,r=0){
   c.fillStyle=col
   if(!r)c.fillRect(x,y,w,h)
   else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
  }
  function oval(x,y,r,h,col,edge,w=1){
   c.beginPath();c.ellipse(x,y,r,h,0,0,Math.PI*2);c.fillStyle=col;c.fill()
   if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
  }
  function grad(y,h,...stops){
   const g=c.createLinearGradient(0,y,0,y+h)
   stops.forEach((col,i)=>g.addColorStop(i/(stops.length-1),col))
   return g
  }
  function text(t,x,y,s,col,style='bold',font='sans-serif',width=980){
   c.font=style+' '+s+'px '+font;c.fillStyle=col;c.textAlign='center';c.fillText(t,x,y,width)
  }
  function both(fn,width=1000){fn();c.save();c.translate(width,0);c.scale(-1,1);fn();c.restore()}
  function sheen(d){fill(d,'#f1f6ff4a')}
  function region(x,y,w,h,lw,lh,fn){
   c.save();c.translate(x,y);c.scale(w/lw,h/lh);c.beginPath();c.rect(0,0,lw,lh);c.clip();fn();c.restore()
  }
  const red=grad(70,105,'#6c0821','#bc0a20','#fa2330','#840920','#500914')
  const silver=grad(46,49,'#a7b8cb','#fffde3','#78889e')
  function hatch(x,y,w,h){
   rect(x-2,y-2,w+4,h+4,'#090e1777',7)
   rect(x,y,w,h,grad(y,h,'#36313d','#161826','#03060b'),4)
  }
  // Small lens flutes stay sharp close up and filter down into colour at racing distance.
  function flutes(x,y,w,h){
   for(let i=x;i<x+w;i+=4)rect(i,y,1,h,'#fffadd26')
   for(let j=y;j<y+h;j+=5)rect(x,j,w,1,'#080e2833')
  }
  function lens(x,y,r,col='#fa1926',amber=false){
   oval(x,y,r,r,'#240e1a','#140819',2)
   const g=c.createRadialGradient(x,y+2,1,x,y,r)
   ;[col,col,amber?'#ab3c11':'#a3091e',col,amber?'#673322':'#5c0014'].forEach((s,i)=>g.addColorStop([0,.35,.58,.78,1][i],s))
   oval(x,y,r-1,r-1,g)
   oval(x,y,r*.49,r*.49,'#ffffff16','#12061b66',2)
   oval(x-r*.12,y-r*.55,r*.54,r*.12,'#ffe8d944')
  }
  function plate(x,y,w=200){
   const h=w*.508
   rect(x-w/2-5,y-5,w+10,h+11,'#080d19a6',7)
   rect(x-w/2,y,w,h,grad(y,h,'#a8acaa','#f6f4e7','#fffdf3','#f5f2dc'),4)
   rect(x-w/2,y+h-3,w,3,'#aaa994',1)
   for(let i of [-1,1])oval(x+i*w*.356,y+h*.15,w*.021,w*.021,'#929799','#57595e',1.5)
   text('群馬  5'+(id+2),x,y+h*.361,h*.273,'#214032','bold','sans-serif',w*.61)
   text('わ',x-w*.414,y+h*.795,h*.24,'#214032')
   text(spec.plate,x+w*.063,y+h*.88,h*.53,'#0c3029','bold','monospace',w*.795)
  }
  function badge(t,x,y,w,size=18,col='#e7e7ec'){
   text(t,x+1,y+2,size,'#0a1123c2','italic bold','sans-serif',w)
   text(t,x,y,size,col,'italic bold','sans-serif',w)
  }
  function mazda(x,y,r){
   oval(x,y+2,r,r*.794,'#0000','#212332cc',5)
   oval(x,y,r,r*.794,'#0000',chrome,3)
   fill('M'+(x-r)+' '+(y-8)+'q'+r+' 3 '+r+' 13q3 -9 '+r+' -13l-2 6q-12 2 -'+(r-2)+' 14q-6 -10 -'+(r-2)+' -14Z','#f4f9fa','#293345',1)
  }
  function honda(y,base){
   rect(479,y,42,34,'#36303a',9);rect(481,y+1,38,31,chrome,8);rect(484,y+3,32,27,base,6)
   fill('M487 '+(y+3)+'l4 1 3 10h12l3 -10 4 -1 -2 27h-4l-1 -11h-12l-1 11h-4Z',chrome)
  }
  function perodua(x,y,r){
   c.save();c.translate(x,y);c.scale(r/30,r/30)
   oval(0,0,30,22,'#11212a','#202532',4)
   oval(0,0,29,21,'#102329',grad(-21,42,'#fff','#8792a0','#e6f4fa'),3)
   fill('M-25 1Q-25 -17 2 -17Q-12 -7 -13 13Q-23 9 -25 1Z','#139363')
   fill('M-8 16Q-6 -15 11 -15Q24 -15 24 -3Q23 7 1 9L-1 16Z','#e32a35',chrome,2)
   fill('M4 2Q7 -10 15 -9Q23 -2 4 2Z','#182631')
   c.restore()
  }
  function myviPlate(x,y,w){
   const h=w*.233
   rect(x-w/2-3,y-3,w+6,h+6,'#afbac7',4)
   rect(x-w/2,y,w,h,'#07080a',3)
   text(spec.plate,x,y+h*.78,h*.77,'#f6f7fa','bold','sans-serif',w*.91)
  }
  function rear(){
   rect(0,0,1000,400,grad(0,400,hi,p,p,lo,hi,p,p,lo,dark))
   if(id===11){
    // D20N rear door. The number plate lives in the lower bumper.
    rect(0,0,1000,400,grad(0,400,hi,lo,p,'#eceff3',lo,hi,p,'#939ead'))
    fill('M103 5Q500 24 897 5L873 122 805 218Q797 231 759 231Q500 239 241 231Q203 231 195 218L127 122Z',
     grad(10,224,'#fafafa','#d7dce3','#f4f5f7','#e5e8eb','#b5bdc9'),dark,3)
    fill('M125 3Q500 17 875 3L768 46H232Z',grad(0,50,hi,'#f4f6fa',lo))
    fill('M147 113Q283 123 388 115L435 63 422 133 227 131Z M853 113Q717 123 612 115L565 63 578 133 773 131Z','#6b799933')
    fill('M191 207Q500 187 809 207L789 220Q769 231 500 231Q231 231 211 220Z',grad(198,35,'#a9b3c3','#d8dee6'))
    fill('M201 224Q500 244 799 224L778 234Q500 248 222 234Z','#5b6275')
    fill('M0 282L211 299 307 282H693L789 299 1000 282 829 320H171Z',grad(271,49,'#9da8b8','#e0e6f0','#727b8b'))
    both(()=>{
     // Clear reversing lens and separate outer indicator cut into the red housing.
     fill('M1 7L113 8Q196 13 257 36L271 53Q251 98 200 101L136 106 132 125 13 112 0 96Z',
      grad(6,116,'#f15650','#c60b20','#751026','#320e20'),black,4)
     fill('M0 13L118 14Q220 24 258 45L119 36 0 44Z','#ff4544')
     fill('M9 15L103 15 232 34 138 26 36 24Z','#ffbfb1')
     fill('M17 47L111 44 246 49Q229 83 196 85L119 89 22 91Z',grad(43,49,'#747c89','#f8faf8','#c6d2db','#eef7fe','#6c7686'),'#461224',4)
     fill('M23 53L62 52 72 79 32 84Z','#96756f')
     fill('M81 51L100 50 101 83 87 84Z M181 55H218L203 77 181 78Z','#677180')
     flutes(27,50,74,32);flutes(132,53,66,24)
     fill('M0 95L117 96 118 116 9 106Z','#ea1626')
     fill('M115 8L125 119',null,black,4)
     fill('M22 288L170 308Q159 348 118 360L21 365Z',grad(296,75,'#090c10','#0f1421','#08090e'),'#474e5b',4)
     for(let j=0;j<4;j++)fill('M28 '+(307+j*13)+'l'+(126-j*14)+' '+(11-j*4)+' -4 5 -101 -3Z','#242a35')
     for(const x of [139,346])oval(x,263,6,6,'#d2d9e0','#737e90',1.75)
     fill('M0 367L194 366 228 375 196 400H0Z',grad(366,35,lo,'#5a6473',black))
    })
    rect(458,59,84,59,'#969ca7',17);rect(462,62,76,54,'#c0c6cf',15)
    rect(475,94,50,16,'#313645',6);rect(478,96,45,5,'#080d16',2)
    perodua(500,76,39)
    badge('MYVI',792,128,91,18,'#e5e9ef')
    badge('1.5',793,142,44,11,'#c6c7d0')
    badge('eco',195,125,53,14,'#dae3ea')
    fill('M179 400L280 302Q290 291 321 291H679Q710 291 720 302L821 400Z',grad(291,109,'#080b11','#2b3039','#111622','#070a11'),dark,3)
    myviPlate(500,322,292)
    return
   }else if(id===7){
    rect(0,32,1000,143,grad(30,145,'#10131e','#404355','#191e2b','#333b46','#15151e'))
    both(()=>{
     for(const [x,r] of [[97,62],[226,58]]){
      oval(x,101,r+5,r+7,'#0c1017','#707182',3)
      lens(x,101,r)
     }
     rect(12,182,147,21,'#df691f',4);rect(159,182,119,21,silver,3)
     flutes(17,183,256,17)
     fill('M0 260H286L293 271H0Z','#222a3e')
    })
    hatch(357,49,286,132);plate(500,58,222)
    badge('NISSAN',321,70,65,17);badge('GT',687,100,54,24);badge('R',687,137,47,42,'#ff2539')
    text('S K Y L I N E',500,228,34,dark)
    text('S K Y L I N E',500,225,34,'#c3c6cd')
    rect(0,330,1000,70,grad(330,67,'#0b0d19','#343c4a','#12161d'))
   }else if(id===8){
    rect(0,47,1000,130,grad(47,130,lo,p,lo,dark))
    both(()=>{
     fill('M0 44L281 50L314 81 293 169 0 173Z',red,'#390d1d',5)
     fill('M3 54L274 60L297 84 287 101 0 103Z',silver)
     rect(1,55,108,48,grad(55,48,'#c44619','#ffc258','#fd6921'))
     flutes(9,60,270,97)
     fill('M0 106H298L297 111H0Z','#580e23')
     rect(0,234,324,4,lo)
    })
    text('S U B A R U',500,109,39,chrome)
    badge('IMPREZA',399,156,132,20);badge('STi',636,160,62,34,'#ff226a')
    hatch(344,196,312,140);plate(500,211,221)
    rect(0,362,1000,39,black)
   }else if(id===9){
    both(()=>{
     fill('M0 34L252 50Q302 51 319 95L280 166H178L141 118 0 112Z',red,'#411629',5)
     fill('M11 44L110 50 89 103 0 101Z',grad(43,61,'#bd3418','#ff9c28','#f56b1b'))
     fill('M203 63L267 65 306 96 288 113 206 106Z',silver)
     flutes(37,59,215,46);flutes(167,116,105,30)
     fill('M13 174H302L352 190',null,dark,3)
     hatch(31,276,156,47)
     for(let j=0;j<2;j++)rect(42,285+j*17,135,6,lo,3)
    })
    fill('M500 46L518 73 500 102 482 73ZM500 102H464L447 130H483ZM500 102H536L553 130H517Z',chrome,dark,2)
    badge('LANCER',344,164,98,20);badge('EVOLUTION VI',711,191,178,19)
    hatch(351,205,298,136);plate(500,218,212)
    rect(0,351,1000,55,grad(351,48,dark,black))
   }else if(id===10){
    fill('M0 253L138 273 313 259 368 202H632L687 259 862 273 1000 253V401H0Z',grad(230,170,'#222734','#080b14','#30343d','#090a14'),black,3)
    both(()=>{
     for(const [x,y,r] of [[117,102,65],[240,106,51]]){
      oval(x,y,r+6,r+6,black,'#55536a',3);lens(x,y,r)
      oval(x,y,.55*r,.55*r,'#410c19','#ff453e',6)
      oval(x,y,.27*r,.27*r,'#9e1528')
     }
     fill('M36 230L238 239 199 257 60 249Z',red,black,3)
     fill('M314 350L345 316 340 398H311Z',black,'#4a5464')
     fill('M309 38L338 152 360 172H501',null,lo,3)
    })
    hatch(355,181,290,124);plate(500,190,206)
    oval(500,91,33,32,lo,chrome,6);rect(462,81,76,21,black,6)
    badge('NISSAN',500,98,69,16);badge('GT',674,145,61,24);badge('R',674,183,52,46,'#cf0b29')
    rect(452,339,96,31,'#8c1421',4)
   }else if(id===1){
    // FD. The upper garnish arches over the emblem. The two lamp pods drop
    // below it while the reversing lenses sit in the bumper, next to the plate.
    rect(0,0,1000,400,grad(0,400,hi,p,p,'#ffbf09','#f7ab04',p,'#ffb409',lo,dark))
    fill('M0 184 Q500 138 1000 184L1000 359 Q500 376 0 359Z',grad(151,212,'#ffd247','#ffe77b',p,'#ffbc0a','#ffb405',lo,'#b35a0c'))
    fill('M0 166Q470 129 1000 166Q507 138 0 169Z','#8d4b1290')
    sheen('M23 214Q444 174 976 214Q942 230 835 216Q560 194 25 224Z')
    fill('M0 386L96 335Q117 312 179 322Q500 367 821 322Q888 316 904 335L1000 386V406H0Z',grad(318,88,'#241b1a','#090d13','#232830','#08090d'))
    fill('M291 337L709 337 677 371 323 371Z','#0c1017')
    both(()=>{
     fill('M501 -3C340 -1 295 34 141 29C59 26 28 55 24 108Q24 127 46 127L217 127Q244 127 254 105L268 80C276 66 313 68 353 62Q424 53 501 53Z',grad(0,125,'#22222a','#0b0b16','#111220','#05050c','#10111c'))
     fill('M259 26L279 72',null,'#454557',2)
     fill('M56 96Q66 60 111 55L253 40L232 96Q226 106 205 106L60 106Z',grad(43,65,'#080813','#311321','#2a0e21','#15131f'))
     lens(105,82,20,'#ad4411',true)
     for(let x of [159,216])lens(x,76,27)
     flutes(83,60,150,35)
     sheen('M54 84Q76 38 132 42Q192 42 258 25Q228 54 161 55L84 67Z')
     fill('M82 247Q81 239 97 239L220 238Q233 240 233 258Q233 280 215 279L117 274Q81 271 82 247Z',grad(235,44,'#630a1d','#d00d1b','#a51013','#550818'),'#732015',3)
     rect(177,245,48,27,'#3c1c2a',10);rect(181,248,40,20,grad(248,20,'#676878','#f9f9eb','#929aaa'),8)
     flutes(99,245,119,21)
     rect(2,247,15,34,'#7c111a',6)
    })
    rect(424,20,152,10,'#8f0b1b',5)
    fill('M298 36Q500 -8 702 36Q484 8 298 36Z','#9ca3bf59')
    mazda(500,88,24);oval(500,132,5,5,black,'#dbbe68')
    badge('RX-7',334,97,71,18);badge('mazda',665,97,68,16)
    rect(385,234,230,117,'#b05c0e',11);hatch(391,237,218,113);plate(500,246,197)
   }else if(id===0){
    rect(0,0,1000,400,grad(0,152,'#e4e7ee','#ffffff','#dde2ea','#a7abb7'))
    badge('APEX TWIN CAM 16',186,59,158,17);badge('TOYOTA  TRUENO',822,59,181,18)
    oval(500,27,7,7,'#3e4655',chrome,2)
    rect(0,74,1000,326,black)
    rect(0,82,1000,31,grad(82,31,'#7c1021','#d0212e','#c70e22','#690917'))
    both(()=>{
     rect(0,119,326,70,grad(119,70,'#320f21','#9a1522','#cb1f2d','#4a0b17'))
     rect(0,122,71,63,grad(121,60,'#522017','#c65b14','#7b3514'))
     rect(268,121,52,64,grad(120,64,'#586174','#bbaea7','#545166'))
     flutes(0,125,318,58);rect(321,78,4,126,black);rect(68,121,4,69,black)
     rect(1,197,306,4,'#303642');sheen('M10 125H277L14 146Z')
    })
    hatch(339,119,322,109);plate(500,122,203)
    rect(0,245,1000,36,grad(245,36,'#aeb3b7','#fffef5','#e3e5e9','#777984'))
    rect(0,282,1000,118,grad(283,117,'#242935','#171b24','#151619','#070810','#11151a'))
    rect(0,348,1000,3,'#484955');rect(0,354,1000,6,'#080912')
   }else if(id===2){
    rect(0,0,1000,400,grad(0,240,hi,p,lo,lo,dark))
    badge('RX-7',226,66,97,20);badge('mazda',774,66,93,20)
    rect(464,16,72,16,'#f2d8d1',5);oval(500,53,6,6,black,chrome,1.5)
    rect(0,83,1000,148,black)
    both(()=>{
     rect(0,90,366,110,grad(87,114,'#380615','#9b0c1a','#680a14','#8b0716','#490718'))
     rect(0,91,87,108,grad(91,108,'#49221d','#a74b10','#ec7516','#572520'))
     lens(138,147,42,'#e42827');lens(220,147,42,'#ef2024')
     rect(273,102,36,89,grad(102,89,'#9a989c','#fff4eb','#8c9193'),5)
     rect(87,207,165,16,'#ed342c',3);flutes(0,96,360,101)
     rect(0,145,365,3,'#210a15bf')
     sheen('M6 92H357L331 108H40Z')
    })
    plate(500,99,216)
    rect(0,234,1000,166,grad(234,166,'#586485',p,hi,p,lo,dark))
    rect(0,316,1000,4,'#293246');rect(0,321,1000,3,hi)
   }else if(id===3){
    rect(0,0,1000,400,grad(0,400,'#69b1ff','#428bf6','#327ef1','#2368dd','#0946ba','#459bfe','#1660df','#1545b2','#112e78'))
    fill('M154 0C159 23 258 34 267 62L279 151H721L733 62Q735 43 813 20L846 0',null,'#0a266b',3)
    fill('M0 166H253Q279 166 279 150M721 150Q721 166 747 166H1000M266 52H734',null,'#123078',3)
    rect(445,11,110,14,'#920f28',5)
    both(()=>{lens(101,83,61,'#e52632');lens(216,96,47,'#ec252e')
     oval(216,96,23,23,'#ff841a','#752318',3);oval(216,90,16,9,'#ffcc70a8')
     sheen('M54 67Q86 15 147 62L116 56Z')
    })
    oval(500,97,25,20,'#30436a',chrome,5);rect(470,91,60,11,chrome,3);text('NISSAN',500,100,9,'#2d3644')
    oval(669,78,10,10,'#dce5ec',black,2)
    badge('G T',672,115,42,14);badge('R',672,139,39,31,'#f61029')
    text('S K Y L I N E',500,179,26,'#98c5fc','bold','sans-serif',341)
    text('S K Y L I N E',500,177,26,'#154596','bold','sans-serif',341)
    rect(0,196,1000,4,'#133895');rect(0,202,1000,6,'#9ccaff')
    hatch(288,239,424,46);rect(293,243,94,36,grad(243,36,'#7a8496','#fffaf2','#818697'),5)
    rect(612,243,94,36,grad(243,36,'#800813','#ff1d29','#990d19'),5)
    flutes(298,244,82,32);flutes(619,244,82,32)
    rect(386,248,228,110,'#0c1f4a',6);plate(500,250,198)
    fill('M93 400L95 349Q95 337 106 337H375L385 358H615L625 337H895Q907 337 907 349V400Z',grad(336,64,'#2454bf','#102860','#0c1531'),'#558be3',3)
    fill('M173 400Q186 350 221 350H295Q333 350 345 400Z',black)
   }else if(id===4){
    rect(0,0,1000,400,grad(0,390,hi,p,'#cfced3','#eeeae2','#fffef7','#fffef7','#eeeae4','#bcb8b4',p))
    both(()=>{
     fill('M0 0H119L148 172H0Z',grad(0,170,'#550913','#bc1023','#ed292e','#9c0d1f','#ee1625','#770b1a'),'#500811',3)
     fill('M2 96L122 95L128 127L0 129Z',grad(95,34,'#adadb1','#fffde4','#a7a9ae'),'#5f565e',2)
     rect(91,97,5,30,'#807881')
     flutes(3,23,116,133)
     sheen('M14 74L82 18H103L53 82Z')
     fill('M148 172L152 183Q157 193 180 193H500',null,'#70605f',3)
    })
    honda(6,'#a60421')
    fill('M301 57Q306 45 359 45H641Q695 45 699 57L687 152Q686 169 650 169H350Q314 169 313 152Z',grad(46,123,'#fffef0','#b8b3ad','#dad6d4','#c7c6cc','#a7a3a2'),'#827b70')
    plate(500,57,198)
    badge('CIVIC',751,148,57,17,'#333337');badge('TYPE',751,159,52,11,'#616267');badge('R',803,159,39,32,'#de0f22')
    rect(0,202,1000,118,grad(202,118,'#bdc0c7','#ffffff','#f5f3e9','#efebdd','#dbd7cc'))
    rect(0,322,1000,5,'#928e87');rect(0,329,1000,8,'#fffef6')
    fill('M208 400L244 373Q500 363 756 373L792 400Z',black)
   }else if(id===5){
    rect(0,0,1000,400,grad(0,382,'#cd141b',p,p,'#ff564c','#e00b19','#c00613','#5b0311'))
    fill('M22 0H978L951 122Q951 131 933 131H67Q49 131 49 122Z',grad(0,130,'#490611','#761328','#ca0519','#890214','#670814'),black,5)
    both(()=>{
     fill('M47 3H152L163 60H40Z',red,black,3)
     rect(92,70,269,47,grad(70,47,'#810011','#e31b23','#990f1e'),7)
     rect(369,68,60,57,'#260e16',3);rect(376,73,47,45,grad(75,43,'#735867','#c4998d','#664455'),4)
     flutes(71,71,278,46);rect(430,65,4,63,'#330615')
    })
    honda(78,'#660b1b')
    rect(0,137,1000,57,grad(137,57,'#c9000f','#ff4a49','#ff6761','#ef101e'))
    rect(0,284,1000,5,'#74071a')
    fill('M103 400L135 287H865L897 400Z',grad(283,117,'#0c0f1a','#252033','#0b0f17','#03050b'))
    rect(339,310,322,8,'#363644');rect(322,348,356,9,'#31313b')
    hatch(379,215,242,115);plate(500,223,203)
   }else{
    rect(0,0,1000,400,grad(0,400,'#6fe5c1',p,p,lo,p,hi,p,lo,dark))
    badge('SAVANNA RX-7',175,83,178,20,'#363843');badge('mazda',819,83,110,23,'#252738')
    oval(500,77,8,8,black,chrome,2)
    rect(0,111,1000,113,black)
    rect(339,119,322,95,grad(119,96,'#646070','#453f50','#272437','#0a0d18'))
    both(()=>{
     rect(0,117,329,99,grad(117,99,'#501225','#bb1424','#e61d2d','#651323'))
     rect(0,117,90,99,grad(117,99,'#572521','#de5e1a','#6c2415'))
     rect(266,117,61,99,grad(117,99,'#655556','#e4e5de','#645d69'))
     flutes(10,121,318,85)
     rect(159,118,6,93,'#321e2d')
    })
    for(let j=0;j<2;j++)rect(0,145+34*j,1000,7,black)
    rect(0,244,1000,65,grad(244,65,'#252d3b','#090c18','#212430','#0f1015'))
    plate(500,299,184)
   }
   if(ink){
    // Hard shadow bands and small specular cuts around the tail panel.
    fill('M0 0H1000V10L656 7L517 15L216 8H0Z','#e4f2ff88')
    fill('M0 390L175 372L298 379L585 381L826 373L1000 386V400H0Z','#0a153485')
    both(()=>{
     fill('M0 0H78L21 86L0 285Z','#0e1a393d')
     fill('M51 16L243 9L197 15L79 23Z','#ffefcde6')
     fill('M4 243L118 226L22 247Z','#b4e3ff7e')
    })
    if(id===0){
     rect(0,72,1000,5,'#26314d')
     rect(0,90,1000,5,'#ff6156')
     both(()=>{
      rect(81,131,174,32,'#ff342f5c',8)
      rect(88,132,158,4,'#ffce98c4')
      rect(19,283,293,5,'#526588')
     })
    }
    if(id===1||id===2)both(()=>{
     for(const x of (id===1?[159,216]:[138,220])){
      const y=id===1?76:147,r=id===1?19:31
      oval(x,y,r,r,'#ff372944','#ff6157',3)
      oval(x,y-5,r*.58,r*.25,'#ffbfa355')
     }
    })
   }
   const edges=c.createLinearGradient(0,0,1000,0)
   ;[[0,'#11102731'],[.055,'#30304822'],[.14,'#31122800'],[.858,'#31122800'],[.95,'#20132733'],[1,'#09082325']].forEach(([x,s])=>edges.addColorStop(x,s))
   rect(0,0,1000,400,edges)
  }
  // Reflected ridge, with cut-in strokes of light along the window gasket.
  function reflection(){
   if(spec.lamps||id===11)c.globalAlpha=.42
   fill('M0 5H512V91L427 62L385 70L318 52L289 61L223 47L161 75L124 66L79 77L0 127Z','#709df662')
   fill('M0 21H512L376 30L317 51L274 34L120 88L182 47L74 76Z','#77baff55')
   fill('M192 9L93 83L149 61L0 186V146L113 46L28 83L64 9Z','#b7e6ff37')
   fill('M482 52L424 112L431 93L299 186L481 31Z M456 126L379 180L470 77Z','#597ee944')
   fill('M12 12H490L348 18L180 23L84 32L65 41Z','#a7ddffbd')
   for(let j=0;j<21;j++){
    const x=12+j*24,y=92+26*Math.sin(j*.7)+12*Math.sin(j*4)
    fill('M'+x+' '+y+'l-38 21 23 -6 -40 26 29 -9 -45 24 36 -10 -18 21 59 -38 -21 6 24 -25 -25 11Z','#060f2d69')
   }
   fill('M50 179L272 59L215 104L118 142L203 99Z','#b8e7ff44')
   if(spec.lamps||id===11)c.globalAlpha=1
  }
  function glass(){
   rect(0,0,512,256,grad(2,240,'#0b1020','#172035','#2b3d5b','#111a31','#0b0f1a'))
   fill('M39 174L70 67Q242 52 442 67L473 174Z',grad(60,122,'#355177','#455b78','#192640'))
   for(let x of [140,370]){
    rect(x-63,137,126,108,id===4?'#632534':'#13182a',27)
    rect(x-44,94,88,75,id===4?'#6f2438':'#101623',15)
    rect(x-34,100,68,6,'#9faecc25',3)
    rect(x-28,126,56,10,'#02081575',3)
   }
   const glassR=c.createLinearGradient(75,20,138,254)
   ;['#060b14b8','#495e82bd','#34466969','#0f122594','#080e19bb'].forEach((k,i)=>glassR.addColorStop(i/4,k))
   rect(0,0,512,256,glassR)
   fill('M0 19Q231 10 512 18L512 60 454 56 417 68 401 60 355 60 277 77 172 70 83 98 0 98Z','#93b7da24')
   fill('M19 198L32 80 119 14H165L103 61Z M426 226L481 88 490 162Z','#bdceec18')
   if(ink)reflection()
   if(id!==5)for(let j=1;j<=10;j++)rect(14,14+j*20,484,1.15,'#d9b7a337')
   fill('M0 0H512V256H0ZM14 219Q12 237 48 238H465Q501 237 498 219L493 51Q491 12 456 12H56Q22 13 20 51Z','#090e17')
   if(id!==5&&id!==4){
    const d=id===11?'M309 245L278 208 224 193 112 191 109 179 224 180 288 196 324 240Z':id===1||id===2?'M116 251L120 220 124 190 130 64 140 59 136 196 123 253Z':id===3||id===6?'M245 239L232 219 167 207 43 210 40 204 191 201 248 225Z':'M194 249L141 198 122 176 102 52 109 51 131 175 198 237Z'
    fill(d,black,'#29334a',2)
    oval(id===11?317:id===1||id===2?118:id===0?194:244,241,10,6,black)
   }
  }
  function rim(){
   const alloys={
    0:['#484e5c','#191c24','#0e1015','#323642'],
    1:['#f7f9ff','#b9c5d5','#626c7d','#e4e9f3'],
    2:['#ffffff','#a5b2c5','#66677c','#f1f5ff'],
    11:['#eef4ff','#798596','#394251','#cbd6e8'],
    7:['#a1afbd','#586279','#2b2e37','#848697'],
    8:['#ffe696','#eab751','#925020','#f8cd65'],
    9:['#ffffff','#f3f3f3','#8f98b3','#ffffff'],
    10:['#a3aab6','#505365','#171b24','#606671'],
    6:['#d7f5fb','#73869c','#1c3644','#6f92a5']
   }
   const metal=grad(25,198,...(alloys[id]||(id===4?['#fff7de','#f3eac8','#d6ccb0','#fff9f3']:id===3?['#a5b0c6','#515668','#292937','#747686']:['#ffffff','#a5aaba','#51576f','#dfe6f9'])))
   oval(128,128,128,128,'#10131a')
   oval(128,128,118,118,'#0c1018',metal,9)
   oval(128,128,94,94,ink?'#171824':'#383945','#151823',7)
   oval(128,128,67,67,'#20253b','#6d6e7a',3)
   for(let i=0;i<36;i++){
    const a=i*2*Math.PI/36
    oval(128+83*Math.cos(a),128+83*Math.sin(a),3,3,'#171922')
   }
   rect(47,79,39,99,id===0||id===6||id===11?'#484854':'#a51f21',11)
   c.save();c.translate(128,128)
   for(let i=0;i<spec.spokes;i++){
    if(id===11){
     // The AV wheel has five pairs of machined faces around black pockets.
     fill('M-16 -23Q-14 -55 -49 -105L-31 -114 -8 -77Q2 -63 10 -83L24 -115 44 -108Q13 -68 14 -22Z',metal,'#0b111a',3)
     fill('M-34 -106L-10 -71Q-2 -57 7 -70L23 -107 10 -63Q3 -49 0 -26L-6 -57Z','#141823')
     fill('M-47 -104L-32 -111 -14 -82 -31 -99Z M38 -106L27 -108 14 -80Z','#fbfcff')
     c.rotate(2*Math.PI/spec.spokes);continue
    }
    fill(id===0?'M-13 -24Q-22 -53 -12 -106L-19 -117H19L12 -106Q22 -53 13 -24Z':
     id===1?'M-21 -21L-14 -101L-22 -119H22L14 -101L21 -21Z':id===6?'M-7 -14L-14 -115H4L6 -13Z':'M-14 -20L-17 -87L-23 -116H22L17 -87L14 -20Z',metal,'#191c26',2)
    fill('M-12 -28L-13 -106 -10 -111 -8 -22Z',id===0?'#bcd3ff32':'#ffffff55')
    c.rotate(2*Math.PI/spec.spokes)
   }
   c.restore()
   oval(128,128,33,33,metal);oval(128,128,15,15,id===4?'#cf1726':'#232637',chrome,2)
   const bolts=id===0||id===6||id===11?4:5
   for(let j=0;j<bolts;j++)oval(128+24*Math.cos(6.283*j/bolts),128+24*Math.sin(6.283*j/bolts),5,5,black,chrome)
   if(ink){
    oval(128,128,123,123,'#0000','#a0b2cb',2.5)
    oval(128,128,112,112,'#0000','#516282',2)
    oval(128,128,9,9,id===0?'#c92c22':'#0b1629',chrome)
   }
  }
  function front(){
   const paired=fn=>both(fn,512)
   rect(0,0,512,210,grad(0,210,hi,p,lo,p,lo,dark))
   if(id===11){
    rect(0,0,512,210,grad(0,210,p,'#e3e6eb','#ffffff','#c7ceda','#e0e4e8','#8d99af'))
    fill('M104 4Q256 21 408 4L375 60Q256 71 137 60Z',grad(0,60,'#20232d','#080a10','#1b2129'),black,4)
    for(let i=0;i<3;i++){
     const y=19+i*14,w=141-i*9
     fill('M'+(256-w)+' '+y+'q'+w+' 14 '+(w*2)+' 0',null,i===0?'#737e8e':'#495261',3)
    }
    for(let x=159;x<362;x+=25)fill('M'+x+' 23l'+(256-x)*.12+' 34',null,'#333a47',3)
    fill('M119 8L165 38 235 41 226 49 158 43Z M393 8L347 38 277 41 286 49 354 43Z',grad(7,42,'#f5fbfe','#a6afbd','#f3faff'))
    fill('M52 184L106 119Q115 108 137 108H375Q397 108 406 119L460 184Z',grad(105,72,'#292d35','#05080a','#171a24'),black,3)
    for(let i=0;i<3;i++)rect(115-14*i,126+16*i,282+28*i,5,'#343e4c',2)
    for(let x=117;x<410;x+=29)rect(x,124,3,50,'#222831')
    paired(()=>{
     fill('M0 2L72 1 110 5 143 60Q107 58 57 45L0 40Z',grad(2,56,'#0f141e','#59687c','#0d1117'),black,3)
     fill('M1 5L66 5 104 12 133 51 83 41 24 34 0 21Z',grad(6,42,'#82899b','#fffde7','#8796aa','#c3d7e9'))
     fill('M0 6L33 7 20 32 2 28Z M55 8L76 11 60 36 43 35Z M92 15L115 33 122 48 93 41Z','#495566')
     fill('M18 28L41 8 54 8 41 31Z M64 33L80 14 87 18 87 37Z M99 36L111 32 121 45Z','#f5ffff')
     fill('M0 5Q72 5 106 15L100 21 29 9Z','#fff')
     fill('M6 96L23 87 81 106Q64 134 37 152L14 146Z',grad(86,67,'#090c12','#252832','#0b0e16'),dark,3)
     fill('M12 98L23 92 74 107 66 113 22 99Z',chrome)
     oval(39,122,16,17,'#172133','#818996',3)
     oval(39,122,12,12,grad(109,25,'#e7faee','#fbf9d8','#91acc9'))
     fill('M1 132L46 167 99 120 57 181 3 168Z',lo)
    })
    fill('M0 161L59 180Q256 189 453 180L512 161V210H0Z',grad(165,42,'#3d4352','#0b0d16','#252e3c','#050610'))
    fill('M59 184H453L424 192Q256 198 88 192Z','#767d89')
    perodua(256,39,25);myviPlate(256,76,155)
    return
   }
   if(id>=7){
    const gtr=id===10,sti=id===8,evo=id===9
    fill(gtr?'M129 10H383L364 74 407 185H105L148 74Z':'M117 24H395L361 79H151Z',black,lo,5)
    if(!gtr)fill('M111 107H401L370 177H142Z',black,dark,4)
    for(let j=0;j<7;j++)rect(153,112+j*9,206,4,'#505563')
    paired(()=>{
     if(gtr){
      fill('M4 13L93 1 132 68 78 52Z',silver,black,4)
      fill('M12 116L107 105 75 177H19Z',black)
      rect(19,129,65,7,'#f6fcff',4)
     }else{
      fill(sti?'M4 21L145 31 147 71 28 68Z':evo?'M6 11L161 33 140 72 34 60Z':'M4 18L145 24 136 69 7 67Z',grad(18,54,'#192436','#d4d8e2','#fcfaf4','#4c5370'),black,4)
      for(const x of [63,110])oval(x,46,19,17,'#fffade','#c6d9f5',4)
      fill('M9 24L39 27 34 60 11 58Z','#ffa638')
      hatch(15,95,97,84)
      if(sti||evo){
       oval(64,137,sti?35:28,sti?35:28,grad(101,70,'#8f93b3','#fff7d1','#ffcf61'),chrome,4)
       oval(62,129,20,9,'#fffef6')
      }else rect(23,124,77,15,'#bec6d2',3)
     }
    })
    if(evo)fill('M256 29L266 43 256 57 246 43ZM256 57H239L230 71H247ZM256 57H273L282 71H265Z','#ef3030')
    else if(sti){oval(256,52,23,13,'#133c85',chrome,2);badge('✦',256,58,27,18)}
    else badge('GT-R',gtr?325:256,56,52,22)
    rect(0,186,512,27,black)
    return
   }
   if(id===1){
    // Late FD: the marker follows the curve of the nose over separate ducts.
    rect(0,0,512,210,grad(0,210,'#ffc431','#ffdd42','#ffe570',p,'#ffbf08','#ffad03','#f49b06','#fbc00f','#ffc515','#c06b06'))
    fill('M0 5Q256 -1 512 5L512 14Q256 3 0 14Z','#fff29b55')
    fill('M115 134Q115 121 137 119Q256 112 375 119Q397 121 397 134L393 167Q390 179 373 180Q256 188 139 180Q122 179 119 167Z',
     grad(116,70,'#a3620c','#ffe030','#ffed9a'),'#ffc92e',5)
    fill('M121 137Q120 124 137 123Q256 117 375 123Q392 124 391 137L387 164Q386 174 371 175Q256 180 141 175Q126 174 125 164Z',
     grad(122,54,'#080a12','#1d2535','#070913'),'#9a580a',4)
    for(let y=137;y<=168;y+=6)rect(134,y,244,2,'#38414d')
    for(let x=146;x<378;x+=21)rect(x,131,4,42,'#0a101b')
    paired(()=>{
     fill('M15 68Q20 46 40 45Q91 46 112 87Q79 98 36 91Q15 85 15 68Z',hi)
     fill('M18 61Q22 50 40 51Q90 53 107 85Q73 92 36 87Q15 82 18 61Z',
      grad(50,40,'#0a101c','#2e3544','#111525','#303545'),black,4)
     fill('M23 66L32 54Q79 56 98 80L79 82 61 76 34 80Z',grad(55,24,'#8392af','#dee6f6','#4b5665'))
     oval(39,69,10,9,'#e9923b','#5b433b',2)
     oval(40,66,7,3,'#ffdd8b')
     oval(67,71,13,10,'#333e51','#e1e6ef',2)
     oval(68,71,9,7,'#bdccdf');oval(66,69,5,3,hi)
     flutes(29,61,51,19)
     fill('M24 61Q55 52 84 69L45 59Z','#e8f4ff')
     fill('M18 128Q20 113 40 112L83 116Q99 117 96 137L91 164Q89 181 69 181H36Q14 178 15 151Z',grad(109,70,'#d28100',hi))
     fill('M22 129Q24 118 39 117L80 120Q93 122 90 137L86 163Q84 174 68 174H38Q20 173 19 153Z',
      grad(116,58,'#080915','#202835','#090e1d'),'#95500b',3)
     fill('M24 130L71 123 87 125 80 165 69 170H38Q18 169 24 130Z','#080c15')
     for(let y=135;y<165;y+=7)rect(32,y,44,2,'#1f2734')
     fill('M4 98Q56 106 113 93L102 99 49 106Z','#fff7bc5e')
     fill('M3 183Q62 199 110 184L88 193 35 196Z',hi)
    })
    fill('M0 202Q247 209 512 202L512 210H0Z','#965409')
    mazda(256,35,13)
    return
   }
   if(id===2){
    // The FC bumper has a straight shoulder, smoked position lights above
    // amber indicators, and narrow white crossbars across the main intake.
    rect(0,0,512,210,grad(0,210,hi,p,'#bec5ce','#eef1f6',hi,'#b0b7c3',p,hi,'#d7dee5'))
    rect(0,76,512,4,'#535964');rect(0,81,512,4,hi)
    rect(0,124,512,5,'#8d97a3');rect(0,129,512,3,hi)
    rect(99,134,314,52,'#858c98',7)
    rect(103,138,306,44,grad(138,45,'#080c14','#1f2530','#050709'),5)
    for(let x=113;x<409;x+=16)rect(x,140,2,39,'#2e3440')
    for(let x=142;x<400;x+=57)rect(x,139,6,46,lo)
    rect(101,156,310,8,'#8791a4');rect(101,155,310,5,hi)
    paired(()=>{
     fill('M31 21L117 24 117 56 37 55Z',grad(21,34,'#232c3e','#acbcc6','#424c5b','#151a26'),black,3)
     fill('M38 26H115V31L69 34Z','#e3edfa')
     flutes(39,27,76,25)
     rect(36,89,80,27,'#5d4a3d',3)
     rect(40,92,72,21,grad(91,22,'#cc590d','#ffba36','#fb7c12','#a14912'),2)
     rect(44,95,62,3,'#fff3c5');flutes(41,96,70,17)
     rect(27,138,58,43,'#979fac',6);rect(30,140,52,36,black,6)
     rect(34,144,43,14,grad(144,14,'#19202d','#5e6366','#1e212a'),4)
     fill('M18 187Q38 194 97 185L86 194 21 194Z',hi)
    })
    rect(0,196,512,3,'#b7c0cd')
    badge('mazda',357,52,53,12,'#a3aebc')
    return
   }
   const wide=id===5
   if(id===0)rect(0,74,512,140,grad(74,140,'#292837','#080d19','#191b25'))
   if(!wide){rect(139,20,234,55,black,8);rect(153,31,206,4,'#44495d')}
   if(id===3||id===4){
    paired(()=>{
     fill('M14 24L148 32L131 69L29 65Z',grad(26,41,'#293041','#e9ede7','#69708a'),black,4)
     for(let x of [55,105])oval(x,47,17,15,'#fff5d5','#cccfe4',3)
    })
   }else paired(()=>{
    fill('M16 65L126 75L118 91L26 90Z',silver,black,3)
    rect(25,70,28,16,'#ed8c24',6)
   })
   fill('M111 107Q256 86 401 107L363 174H149Z','#111520',dark,5)
   for(let j=0;j<5;j++)rect(159,116+j*11,194,3,'#343848')
   paired(()=>{
    rect(26,115,71,52,'#0a0a12',10);rect(35,134,51,9,'#424254',5)
    oval(62,141,18,16,id===0?'#ffe478':'#747782',chrome)
   })
   rect(0,190,512,20,black);badge(id===3?'GT-R':id===0?'TRUENO':id===4?'H':'',256,56,70,24)
  }
  function side(reverse=false){
   if(id===11){
    rect(0,0,1024,210,grad(0,210,'#d5dae3',hi,'#dee2e9','#f2f3f3','#d9dfe5','#b2bcc9','#dce2ec'))
    fill('M0 56Q190 21 460 30T1024 20L1024 33Q576 24 246 51L0 77Z','#adb6c155')
    fill('M301 78Q455 32 705 57L438 60Z','#fff9')
    fill('M260 123L785 137 700 159 411 149Z','#949ca934')
    fill('M274 5Q262 76 278 161L296 187 627 189 682 179 725 133Q736 115 794 87Q836 63 850 1M570 1L576 57 566 189',null,'#444c5ab8',2.2)
    fill('M308 170L720 166 713 177 332 178Z','#353e50')
    fill('M301 177L719 172 555 178Z','#fafafa')
    fill('M0 0L45 3 56 17 22 51 0 44Z',grad(0,54,'#434a5c','#b0c1d7','#fcfcff','#505969'),black,3)
    fill('M0 8L39 8 28 29 1 39Z','#e6effc')
    fill('M0 7L22 11 15 32Z','#59657a')
    fill('M1024 4L986 5Q904 18 935 38Q973 54 1024 59Z',grad(3,67,'#ea463e','#e11225','#6e0821','#330d18'),black,3)
    fill('M1024 13Q983 10 944 24L1024 21Z','#ffb6ae')
    fill('M1024 32L984 33 998 43H1024Z','#f0222a')
    fill('M1017 72L979 113 997 176',null,'#4d586b77',2)
    fill('M0 158L52 166 57 209H0Z M954 203L976 181 1024 185V210Z',black)
    return
   }
   if(id===1){
    rect(0,0,1024,210,grad(0,210,'#ffdb4e','#ffe572','#ffcf12','#ffb708','#e88c04','#ffbf06','#ffce11','#e99204','#a35408'))
    fill('M0 15Q308 30 644 9L815 2 567 18 82 26Z','#fff7c686')
    fill('M216 62Q458 24 731 38L611 48 359 50Z','#fff1a94f')
    fill('M325 10Q305 53 327 130Q335 167 374 172H630Q657 166 663 126L699 8',null,'#571a0585',2.5)
    c.save();c.translate(48,0)
    fill('M217 49Q241 64 269 55L246 142 225 148 215 135Z',grad(52,98,'#141321','#0d1018','#59472c'),'#ad660b',3)
    fill('M215 153Q248 129 270 60L248 151 212 168Z',grad(70,99,p,lo,hi))
    c.restore()
    fill('M236 161L686 158 655 183H216Z','#7a400d4f')
    fill('M184 191L689 166 723 171 581 184Z',hi)
    fill('M38 48H69Q75 54 64 57H36Z','#ed9b1b','#a24f0f',2)
    fill('M3 32L139 17 99 28 136 24 11 44Z','#fff5c050')
    fill('M649 29L830 11 764 21 818 19 710 33Z','#fff2ac8c')
    fill('M967 91L1024 86V91Z','#ffe08979')
    rect(990,125,34,14,'#872033',4)
    return
   }
   if(id===2){
    rect(0,0,1024,210,grad(0,210,hi,'#eef0f3','#c8d0dd',p,'#bec4cd','#949eae','#dce3ec',lo,'#70798b'))
    fill('M10 10L597 8 623 17 23 21Z M642 13L884 5 822 18Z','#f8faffaa')
    rect(0,85,1024,4,'#727d8a');rect(0,89,1024,4,hi)
    rect(0,109,1024,4,'#788293')
    fill('M280 4L271 83 288 173H630L672 28V0',null,'#262b3e99',2.5)
    rect(600,18,50,16,'#2d3141',3);rect(604,17,41,8,p,2)
    rect(38,92,32,11,'#f39026',3);rect(38,93,29,2,'#f9dc92')
    rect(985,68,39,13,'#8e2636',4)
    fill('M210 168L761 165 700 186 227 188Z','#3540604f')
    fill('M225 184L757 179 708 189 260 195Z',hi)
    return
   }
   rect(0,0,1024,210,grad(0,210,hi,p,p,lo,p,lo,dark))
   fill('M0 25Q410 18 1024 43L1024 90Q542 40 0 86Z','#0811232c')
   sheen('M0 16Q542 3 1024 16L1024 23Q455 16 0 21Z')
   fill('M0 63L1024 56V60L0 65Z','#ffffff4a')
   const handle=[620,637,614,605,625,578,630,620,606,553,622,555][id],a=handle+18
   if(id===0){rect(0,80,1024,130,black);rect(0,93,1024,22,p);rect(0,125,1024,3,'#585866')}
   else if(id!==5){rect(0,109,1024,id===6?28:11,id===6?black:'#11152855');rect(0,107,1024,2,hi)}
   fill('M324 1L313 78 326 164H'+(a-25)+'L'+a+' 13V0',null,'#15131f8a',2)
   fill('M277 180L745 178 680 195H288Z',id===0?'#1c202c':p)
   if(id===5){
    const x=590
    c.save();c.translate(x,0)
    fill('M2 77Q72 84 96 54L66 149 32 164 8 143Z',grad(56,98,dark,black,dark),lo,2)
    fill('M0 142Q68 127 101 52L69 162 14 174Z',grad(70,110,p,lo,hi,lo));c.restore()
   }
   rect(handle-30,21,38,13,dark,4);rect(handle-29,19,37,6,id===0?black:p,3)
   if(id===9){
    fill('M790 4L760 57 709 74 666 164H549',null,'#331421bb',2)
    rect(703,18,38,13,dark,4);rect(704,16,37,7,p,3)
   }
   if(id===10)fill('M277 81L345 59 320 152 295 153Z',black,chrome,3)
   rect(56,44,29,9,'#ffac33',4)
   if(id===4)fill('M978 0L1024 0V87H984Z',grad(0,87,'#730311','#dc1c21','#9d0a1d'))
   else if(id!==0)rect(989,57,35,14,'#872033',4)
   if(ink){
    const ae=id===0
    fill('M30 6H1014L960 14L461 9L278 20L98 14Z','#fff7dcdb')
    fill('M5 41L189 14L148 31L398 16L161 51L212 36Z','#adccff42')
    fill('M333 151H724L651 172H344Z','#14234250')
    fill('M681 33L829 16L729 36L872 24L761 49Z','#fff4cb9c')
    if(ae){
     rect(0,77,1024,4,'#111427')
     rect(0,85,1024,4,'#415173')
     rect(0,119,1024,6,'#000614')
    }else{
     // Recessed rocker panel, kept in the body colour.
     fill('M317 163L710 159L690 174H326Z','#101b362f')
     fill('M321 164L692 161L646 165H321Z',hi)
    }
   }
   if(id===4){
    if(reverse){c.translate(1296,0);c.scale(-1,1)}
    badge('TYPE R',648,153,79,16,'#dc0410')
   }
  }
  region(0,0,1024,512,1000,400,rear)
  region(0,512,512,256,512,256,glass)
  region(512,512,256,256,256,256,rim)
  rect(512,512,27,27,'white')
  region(768,512,256,132,512,210,front)
  region(768,644,256,124,512,256,()=>{
   rect(0,0,512,256,grad(0,256,'#070c18','#203756','#253951','#152139','#060c1a'))
   fill('M49 174L78 67Q250 44 429 68L468 176Z','#415472')
   for(let x of [139,374]){
    rect(x-67,133,134,81,id===4?'#712a37':'#141a26',15)
    rect(x-45,89,90,66,id===4?'#902e39':'#181f32',17)
   }
   oval(145,193,64,47,'#0000','#070911',9)
   rect(243,6,16,42,black);rect(197,37,114,31,black,8)
   fill('M0 31Q220 -4 512 39L476 122 357 106 285 124 227 102 102 162 14 139Z','#99c3ed35')
   fill('M0 202Q266 170 512 202V256H0Z','#0a101b')
   rect(0,0,512,256,grad(0,256,'#0a102599','#677eaa61','#15233763','#050e1c5a'))
   if(ink)reflection()
  })
  // Only the Civic needs separate left/right UVs for its factory badge.
  if(id===4){
   region(0,768,1024,128,1024,210,side)
   region(0,896,1024,128,1024,210,()=>side(true))
  }else region(0,768,1024,256,1024,210,side)
  if(spec.lamps){
   // Carry the perimeter paint across each bumper joint, then fade into
   // the side highlights. Work on the same atlas, once per vehicle.
   c.save()
   for(let i=0;i<12;i++){
    c.globalAlpha=(1-i/12)**2
    c.drawImage(c.canvas,769,513,1,129,4+i*4,769,4,253)
    c.drawImage(c.canvas,4,3,1,507,1016-i*4,769,4,253)
   }
   c.restore()
  }
 })
}
