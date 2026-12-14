import {entrance,offset,oceanPoint,oceanUV} from './geo.js';
export const H=3.84, TOP=8.64;
// Mesh authors use (u, y, -d). Transform every span, including rails,
// glazing and escalators. Longitudinal spans follow the gallery joins.
export function placeOcean(b,start=0){
 for(let i=start;i<b.len;i++){
  const f=b.faces[i],d=-f[2];
  f[0]+=offset(d);
  for(let j=3;j<=6;j+=3){
   const dz=f[j+2];if(!dz)continue;
   const a=offset(d-dz/2),c=offset(d+dz/2);
   f[j]+=a-c;
   f[0]+=(a+c)*.5-offset(d)
  }
 }
 entrance.place(b,start)
}
export const stairEnd=9.6,gate=15,roofStair=287,roofStart=299,roofEnd=342;
export const deckFurniture=[[-25,312],[-25,332],[-5,312],[-5,332],[12,312],[12,332]];
export const pots=[[-15.6,-1.66],[18,-8],[-9,30],[9,30],[-9,62],[9,62]];
export const hcStops=[
 ['海港城','海運大廈 · 正門大樓梯',...oceanPoint(0,-20.4),entrance.a,.255],
 ['海港城中庭','海運大廈 · 購物長廊',...oceanPoint(0,21),entrance.a+Math.atan(34/80),.105],
 ['海運觀景台','天台花園 · 維港全景',...oceanPoint(-36.65,320.8),entrance.a-1.26,-.036,true]
];
export function onRoof(x,z,roof){
 const [u,d]=oceanUV(x,z);
 return d>=roofStart&&d<=roofEnd&&u>=-48&&u<=21&&(u>=-18||roof===true)
}
export function oceanHeight(x,z,roof){
 const [u,d]=oceanUV(x,z);
 if(d<0||d>roofEnd)return 0;
 if(d>=roofStart)return onRoof(x,z,roof)?TOP:0;
 if(u< -18||u>36)return 0;
 if(d<stairEnd)return climb(d,24);
 if(d>=roofStair)return H+climb(d-roofStair,30);
 return H
}
function climb(d,n){
 const v=Math.min(n,d/.4),s=Math.floor(v),k=Math.min(1,(v-s)*1.35);
 return (s+k*k*(3-2*k))*.16
}
export function oceanBlocked(x,z,roof=false){
 const [u,d]=oceanUV(x,z),a=Math.abs(u);
 if(roof){
  if(d<roofStart)return !(d>roofStair&&a<7.55);
  if(d>roofEnd-.45||u< -47.55||u>20.55)return true;
  if(d<roofStart+.45&&a>=7.55)return true;
  return deckFurniture.some(([v,w])=>Math.abs(u-v)<1.57&&Math.abs(d-w)<.98)
 }
 if(d< -12||d>roofEnd+.34)return false;
 if(pots.some(([v,w])=>(u-v)**2+(d-w)**2<1.32))return true;
 if(d<-.33)return false;
 if(u< -18.33||u>36.33)return false;
 if(d>=roofStart)return u<21.35;
 if(d<gate){
  if(u<=-11.6||u>=15.62)return true;
  if(d<stairEnd+.3&&(Math.abs(a-6)<.34||Math.abs(u-12)<.36||Math.abs(u-14)<.34))return true;
  if(d>=stairEnd&&u>=11.6&&d>13)return true;
  if((a-10.2)**2+(d-10.85)**2<1.12)return true;
 }else if(a>=10.58)return true;
 if(Math.abs(d-gate)<.38&&a>3.32&&(a<5.04||a>8.3))return true;
 if(d>roofStair-.34&&a>=7.55)return true;
 return false
}
export function oceanPlace(x,z,roof){
 const [u,d]=oceanUV(x,z);
 if(roof)return '海運觀景台';
 if(d< -26||d>=roofStart||u< -18||u>36)return '';
 if(d<0)return '海運大廈 · 前地';
 if(d<gate)return '海港城 · 大樓梯';
 if(d<roofStair)return '海港城 · 海運大廈';
 return '海運觀景台 · 天台梯級'
}

export function beltMotion(x,z){
 const [u,d]=oceanUV(x,z);
 if(d<0||d>stairEnd)return 0;
 if(Math.abs(u-13)<.69)return -.63;
 if(Math.abs(u-15)<.69)return .63;
 return 0
}
