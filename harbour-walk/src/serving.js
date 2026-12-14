// First-person snack animation. Work in camera space in metres, then transform
// every face into the same live batch as the other foreground objects.
import {clamp,TAU} from './art.js';
export function serving(b,cam,age,step){
 const start=b.len,show=clamp(Math.min(age,6-age)*2.7);
 const drop=.33*(1-show)**2+.005*Math.sin(step);
 const time=(age-.45)/2.53,phase=clamp(time%1);
 const raise=Math.sin(Math.PI*clamp((phase-.11)*1.41))**2;
 const left=-.024,cy=-.148-drop+.005*Math.sin(4*age),cz=-.418;
 const skin=0xbb7145,edge=0x995132,cuff=0xede0bd;
 function link(a,d,w,depth,c){
  const dx=d[0]-a[0],dy=d[1]-a[1],dz=d[2]-a[2],l=Math.hypot(dx,dy,dz);
  const k=Math.hypot(dx,dz)||1;
  const u=[-dz/k,0,dx/k],v=[-dx*dy/(k*l),k/l,-dz*dy/(k*l)];
  const x=a[0]+dx/2,y=a[1]+dy/2,z=a[2]+dz/2;
  for(let i=0;i<6;i++){
   const angle=(i+.5)*TAU/6,cos=Math.cos(angle),sin=Math.sin(angle);
   const offset=j=>.433*(w*cos*u[j]+depth*sin*v[j]);
   const span=j=>.5*(-w*sin*u[j]+depth*cos*v[j]);
   b.q(x+offset(0),y+offset(1),z+offset(2),span(0),span(1),span(2),dx,dy,dz,'white',c)
  }
 }
 function ball(x,y,z){
  b.q(x,y,z,.043,0,0,0,-.041,.012,'orb',0xffc862);
  for(let j=0;j<4;j++)b.front(x+.011*Math.cos(j*1.8),y+.008*Math.sin(j*2.3),z+.008,.004,.0016,'white',j%2?0xffedab:0x8b5431)
 }
 // Paper tray, rim, sauce and individual fish balls.
 b.box(left,cy-.014,cz,.156,.013,.105,0xeab875,0xc28c60,0xbd6222);
 for(const k of [-1,1]){
  b.q(left,cy,cz+k*.056,.168,0,0,0,.032,k*.012,'white',0xf7d498);
  b.front(left,cy+.013,cz+k*.063,.17,.005,'white',0xffedca);
  b.q(left+k*.079,cy,cz,k*.01,.032,0,0,0,.122,'white',0xd4a36a)
 }
 for(let i=0;i<7-Math.max(0,Math.floor(time+.45));i++){
  ball(left+(i%3-1)*.046+(i===6?.042:0),cy+(i===6?.029:.01),cz+(i%2?.024:-.024)+(i===6?.024:0))
 }
 // Fingers wrap under the tray, with the thumb over the left edge.
 link([-.206,cy-.15,-.19],[-.111,cy-.044,-.343],.088,.077,cuff);
 link([-.118,cy-.049,-.334],[-.084,cy-.027,-.419],.081,.059,skin);
 for(let j=0;j<4;j++)link([-.102,cy-.021,cz+.041-j*.02],[-.054,cy-.028,cz+.031-j*.02],.018,.023,edge);
 link([-.119,cy-.019,-.365],[-.095,cy+.017,-.387],.027,.022,skin);
 const tip=[.032-.035*raise,cy+.067-.021*raise,-.432+.32*raise],hand=[.103-.025*raise,cy+.013-.005*raise,-.361+.268*raise];
 const wrist=[hand[0]+.036,hand[1]-.054,hand[2]+.035];
 link([.205,cy-.14,-.171],wrist,.077,.074,cuff);
 link(wrist,[hand[0]+.012,hand[1]-.023,hand[2]+.021],.065,.059,skin);
 link([hand[0]+.025,hand[1]-.032,hand[2]+.035],hand,.073,.064,skin);
 for(let j=0;j<4;j++){
  const h=hand[1]+.009-j*.014;
  link([hand[0]+.027,h,hand[2]+.017],[hand[0]-.017,h+.01,hand[2]-.006],.019,.018,j===0?skin:edge)
 }
 link([hand[0]+.021,hand[1]-.012,hand[2]+.01],tip,.004,.004,0xffd28d);
 link([hand[0]-.015,hand[1]-.006,hand[2]+.024],[hand[0]-.007,hand[1]+.028,hand[2]],.026,.024,skin);
 if(phase<.47||phase>.9)ball(...tip);
 const m=cam.matrixWorld.elements;
 for(let i=start;i<b.len;i++){
  const q=b.faces[i];
  for(let j=0;j<9;j+=3){
   const x=q[j],y=q[j+1],z=q[j+2];
   for(let k=0;k<3;k++)q[j+k]=x*m[k]+y*m[k+4]+z*m[k+8]+(j?0:m[k+12])
  }
 }
}
