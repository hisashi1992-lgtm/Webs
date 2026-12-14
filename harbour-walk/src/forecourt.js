// The shop alignment follows the south face of Star House. The bus stands
// have their own diagonal. Transform all geometry, paths and hit tests alike.
function frame(x,z,degrees,scale=1,ox=0,oz=0){
 const radians=degrees*Math.PI/180,c=Math.cos(radians)*scale,s=Math.sin(radians)*scale;
 const point=(u,v)=>[x+c*(u-ox)-s*(v-oz),z+s*(u-ox)+c*(v-oz)];
 function inverse(a,b){
  return [ox+((a-x)*c+(b-z)*s)/(scale*scale),oz+((b-z)*c-(a-x)*s)/(scale*scale)]
 }
 function place(batch,start){
  for(let i=start;i<batch.len;i++){
   const f=batch.faces[i];
   [f[0],f[2]]=point(f[0],f[2]);
   for(const j of [3,6]){
    const a=f[j],b=f[j+2];f[j]=a*c-b*s;f[j+2]=a*s+b*c
   }
  }
 }
 function map(ctx,playerZ){
  ctx.translate(x,z-playerZ);ctx.rotate(radians);ctx.scale(scale,scale);ctx.translate(-ox,-oz)
 }
 return {point,inverse,place,map,radians}
}
export const house=frame(108.4,-540,-11.4),stands=frame(71,-493,-43,1.04,28,-496);
export const bayX=i=>12.6+i*5.9;
export const parked=[[0,-500],[1,-488],[3,-505],[4,-491],[5,-511]];
// SW corner, looking almost north. The linked panorama's bearing and tilt
// use north = 0, pitch = 0 on the horizon. In the game, yaw 0 faces west.
export const corner=['星光行','麥當勞 · 屈臣氏',...house.point(-18.6,1.9),71.9*Math.PI/180,14.82*Math.PI/180];
export const busView=['碼頭巴士總站','天星碼頭 · 候車月台',...stands.point(25,-459),stands.radians+.09,.085];
export const houseWidth=64.8,depth=48;
export const posts=[-23,-17,-11,-5,1,7,13];
export const trees=[[-5.7,17.3],[-6.3,47.6],[-6.3,59.2]];
export function stationHeight(x,z){
 const [a,b]=stands.inverse(x,z);
 if(Math.abs(b+496)<24.5){
  for(let i=0;i<6;i++)if(Math.abs(a-bayX(i))<1.18)return .123
 }
 return 0
}
export function stationBlocked(x,z){
 const [u,v]=house.inverse(x,z);
 if(v>-.33&&v<houseWidth+.33&&u>-.32&&u<depth+.32)return true;
 if(u> -1.65&&u<=-.32&&v>2.95&&v<17.38)return true;
 if(u>13.64&&u<18.5&&v> -36.4&&v<.33)return true;
 if(trees.some(([a,b])=>(u-a)**2+(v-b)**2<1.2))return true;
 if(Math.abs(u+.83)<.46&&Math.abs(v+1.69)<.46)return true;
 if(Math.abs(v+8.32)<.49&&posts.some(a=>Math.abs(u-a)<.48))return true;
 if(Math.abs(v+11.28)<.37&&u> -16.3&&u<9.3)return true;
 const [a,b]=stands.inverse(x,z);
 if(Math.abs(b+496)>25)return false;
 for(let i=0;i<6;i++){
  let delta=a-bayX(i);
  if(Math.abs(delta)<.47&&Math.abs(b+476)<.47)return true;
  if(Math.abs(delta+.75)<.49&&b>=-518.5&&b<=-477.5&&Math.abs(b-Math.round((b+478)/8)*8+478)<.5)return true;
  if(Math.abs(delta+.35)<.69&&Math.abs(b+497)<1.92)return true
 }
 return parked.some(([i,v])=>Math.abs(a-bayX(i)-2.94)<1.66&&Math.abs(b-v)<6.43)
}
export function stationName(x,z){
 const [u,v]=house.inverse(x,z);
 if(v>=-12&&v<houseWidth+2&&u>=(v<30?-24:-6.7)&&u<depth+3.2)return '星光行';
 if(v< -12&&u> -24&&v> -36)return '海運大廈 · 前地';
 const [a,b]=stands.inverse(x,z);
 if(a>2&&a<53&&b> -532&&b< -454)return '尖沙咀碼頭巴士總站';
 return ''
}
