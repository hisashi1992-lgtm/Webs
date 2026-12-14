// Local u points inland, d west. All dimensions are in metres on the game's straightened coast.
export const CX=28, Z0=-554, H=3.84, TOP=8.64;
export const stairEnd=9.6,gate=15,roofStair=79,roofStart=91,roofEnd=134;
export const deckFurniture=[[-25,104],[-25,124],[-5,104],[-5,124],[12,104],[12,124]];
export const pots=[[-14,-8],[18,-8],[-9,30],[9,30],[-9,62],[9,62]];
export const hcStops=[
 ['海港城','海運大廈 · 正門大樓梯',CX,Z0+17.6,0,.26],
 ['海港城中庭','海運大廈 · 購物長廊',CX,Z0-23,.018,.105],
 ['海運觀景台','天台花園 · 維港全景',CX-36.65,Z0-112.8,-1.26,-.036,true]
];
export function onRoof(x,z,roof){
 const d=Z0-z;
 return d>=roofStart&&d<=roofEnd&&x>=CX-48&&x<=CX+21&&(x>=10||roof===true)
}
export function oceanHeight(x,z,roof){
 const d=Z0-z;
 if(d<0||d>roofEnd)return 0;
 if(d>=roofStart)return onRoof(x,z,roof)?TOP:0;
 if(x<10||x>64)return 0;
 if(d<stairEnd)return climb(d,24);
 if(d>=roofStair)return H+climb(d-roofStair,30);
 return H
}
function climb(d,n){
 const v=Math.min(n,d/.4),s=Math.floor(v),k=Math.min(1,(v-s)*1.35);
 return (s+k*k*(3-2*k))*.16
}
export function oceanBlocked(x,z,roof=false){
 const u=x-CX,d=Z0-z,a=Math.abs(u);
 if(roof){
  if(d<roofStart)return !(d>roofStair&&a<7.55);
  if(d>roofEnd-.45||u< -47.55||u>20.55)return true;
  if(d<roofStart+.45&&a>=7.55)return true;
  return deckFurniture.some(([v,w])=>Math.abs(u-v)<1.57&&Math.abs(d-w)<.98)
 }
 if(d< -12||d>roofEnd+.34)return false;
 if(pots.some(([v,w])=>(u-v)**2+(d-w)**2<1.32))return true;
 if(d<-.33)return false;
 if(x<9.67||x>64.33)return false;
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
 const d=Z0-z;
 if(roof)return '海運觀景台';
 if(d< -26||d>=roofStart||x<10||x>64)return '';
 if(d<0)return '海運大廈 · 前地';
 if(d<gate)return '海港城 · 大樓梯';
 if(d<roofStair)return '海港城 · 海運大廈';
 return '海運觀景台 · 天台梯級'
}

export function beltMotion(x,z){
 const u=x-CX,d=Z0-z;
 if(d<0||d>stairEnd)return 0;
 if(Math.abs(u-13)<.69)return -.63;
 if(Math.abs(u-15)<.69)return .63;
 return 0
}
