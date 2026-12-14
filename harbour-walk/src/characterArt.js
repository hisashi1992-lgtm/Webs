// Compact painted faces with clear brows and hard-edged hair highlights.
import {tile,rect,poly,glow,line,circle,grad,noise,seed} from './art.js';
export function drawHead(c,i,size,cut){
 const female=i%2===0,skin=['#e7a679','#c08254','#e8aa76','#c68655'][i];
 c.save();c.scale(size/112,size/112);
 if(cut){
  c.beginPath();c.moveTo(15,1);c.lineTo(97,1);c.lineTo(101,46);c.lineTo(92,82);c.lineTo(70,108);c.lineTo(43,108);c.lineTo(20,82);c.lineTo(11,48);c.closePath();c.clip()
 }
 rect(c,skin,0,0,112,112);
 poly(c,'#6b2d2040',0,8,23,24,24,66,38,92,53,106,21,101,0,92);
 poly(c,'#72311c55',112,0,90,22,88,67,68,96,52,108,80,108,112,94);
 poly(c,'#ffa47878',51,40,58,40,64,67,58,71,49,69);
 poly(c,'#964324',48,70,63,68,58,73,52,72);
 line(c,'#ffc38d',2,54,54,53,65);
 for(let side of [-1,1]){
  const x=56+side*(female?20:21),y=i<2?49:48;
  glow(c,'#be593d77',x,66,19,.64);
  poly(c,'#713a2880',x-14,43,x,38,x+13,40,x+8,53,x-12,54);
  line(c,'#311a15',female?3.1:4.8,x-11*side,y-8,x+side*5,y-(i===3?13:11),x+side*13,y-8);
  poly(c,'#f7d3a6',x-11,y,x-5,y-3,x+6,y-3,x+11,y,x+4,y+3,x-6,y+3);
  circle(c,'#311817',x,y,female?4.8:3.8);circle(c,'#fff5d2',x+1.4,y-1.35,1.31);
  line(c,'#28171a',2.5,x-12*side,y+1,x,y-3.3,x+side*10,y-2,x+side*14,y-4)
 }
 poly(c,female?'#96302c':'#742d21',38,80,53,82,58,82,75,79,66,88,54,91,44,87);
 poly(c,'#ffebc5',42,82,56,84,71,81,65,85,51,86);
 line(c,'#ad6546',1.6,50,94,62,94);
 const dark=['#342022','#211920','#431e18','#19151b'][i];
 poly(c,dark,0,0,112,0,112,44,98,56,88,24,76,19,82,31,58,17,46,14,32,25,23,21,11,60,0,49);
 if(i===2||i===3)poly(c,dark,12,5,94,4,35,31,41,24,15,40);
 noise(c,10,seed(1992+i));c.restore()
}
export function characterArt(){
 tile('cast',64,96,c=>{
  poly(c,'#190f1df0',23,4,40,4,55,23,56,43,43,60,51,92,38,94,30,60,18,88,9,83,18,56,11,30);
  circle(c,'#190f1de6',30,12,11)
 });
 tile('fringeMask',64,52,c=>{
  poly(c,'#ffebcd',1,40,5,10,21,2,45,6,60,12,63,43,52,27,40,37,44,31,25,33,16,28,6,49);
  poly(c,'#bc9578',1,40,5,10,21,2,14,23,6,49);
  poly(c,'#8d7168',45,6,60,12,63,43,52,27,40,37,44,31,25,33)
 })
}
