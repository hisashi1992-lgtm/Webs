// Metres. Tangent plane at the former KCR Clock Tower, rotated 12° clockwise.
// This is an approximation to the sea wall, not a surveyed boundary.
export const RAD=Math.PI/180, R=534, CUT=-296, finish=427;
export function latlon(x,z){
 let c=Math.cos(12*RAD),s=Math.sin(12*RAD);
 return [22.29359+((x-36)*c-(z+432)*s)/110740,114.16954+((x-36)*s+(z+432)*c)/103040]
}
export function basis(x,z,a=0){
 const c=Math.cos(a),s=Math.sin(a);
 function point(u,v){return [x+u*c-v*s,z+u*s+v*c]}
 function inverse(X,Z){return [(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s]}
 function place(b,start=0){
   for(let i=start;i<b.len;i++){
     let f=b.faces[i];[f[0],f[2]]=point(f[0],f[2]);
     for(let j=3;j<7;j+=3){let X=f[j],Z=f[j+2];f[j]=c*X-s*Z;f[j+2]=s*X+c*Z}
   }
 }
 return {x,z,a,point,inverse,place}
}
// The grid is rotated relative to true north. From the Clock Tower use
// approximate north/east offsets for the forecourt and its diagonal pier.
const geographic=basis(36,-432,-12*RAD);
export const entrance=basis(...geographic.point(81,-131),geographic.a);
export const pier=basis(...entrance.point(-25.7,-4.2),entrance.a+49*RAD);
// u = transverse (+north), d = west from the bottom tread. The passage
// behind the lobby jogs north to meet the long quay and west deck.
export const offset=d=>Math.max(0,Math.min(34,(d-23)*34/80));
export const oceanPoint=(u,d)=>entrance.point(u+offset(d),-d);
export function oceanUV(x,z){
 const [n,e]=entrance.inverse(x,z);
 return [n-offset(-e),-e]
}
const quays=[[0,-450],pier.point(-10,100),pier.point(-10,0),oceanPoint(-27,23),oceanPoint(-27,103),oceanPoint(-27,344),[23,-960]];
export function waterfront(z){
 for(let i=1;i<quays.length;i++){
  const [a,b]=quays[i-1],[c,d]=quays[i];
  if(z>=d)return a+(z-b)*(c-a)/(d-b)
 }
 return 23
}
export function coast(s,u=0){
 const a=Math.max(0,(s-CUT)/R);
 if(s< -450)return basis(waterfront(s)+u,s);
 return basis(R-(R-u)*Math.cos(a),s<=CUT?s:CUT+(R-u)*Math.sin(a),-a)
}
export function shore(x,z){
 if(z<=CUT)return [x-coast(z).x,z];
 return [R-Math.hypot(R-x,z-CUT),CUT+R*Math.atan2(z-CUT,R-x)]
}
// Salisbury Road approaches from the west and turns past Victoria Dockside.
const turn=-165, bend=232;
export const end=turn+bend*1.568,begin=-463;
export function road(s,u=0){
 let a=Math.max(0,(s-turn)/bend);
 return basis(440-(bend-u)*Math.cos(a),s<=turn?s:turn+(bend-u)*Math.sin(a),-a)
}
export function lane(x,z){
 if(z<=turn)return [x-208,z];
 return [bend-Math.hypot(440-x,z-turn),turn+bend*Math.atan2(z-turn,440-x)]
}
export const dock=coast(184,18),statue=coast(404,5.4);
export const areas=[
 [57,149,-407,-337,'centre',31],[32,152,-334,-261,'centre',28],
 [45,115,-238,-123,'art',27],[128,186,-248,-230,'space',16],
 [148,183,-161,-130,'garden',7]
];
export const pond=[44,110,-439,-426];
export const bridge=[-404,-300],tower=[36,-432];
export function roadNear(s){return Math.round((s+415)/112)*112-415}
export function roadCross(s){return s>=begin&&s<end&&Math.abs(roadNear(s)-s)<2.35}
export function plazaHeight(x,z){
 // Viewing deck at the waterfront, with traversable flights on both ends.
 if(x<9.2||x>16.8||z<bridge[0]||z>bridge[1])return 0;
 const d=Math.min(z-bridge[0],bridge[1]-z);
 return Math.min(4.32,(d/.38)*.16)
}
export const sideRoads=[-447,-351,-255,-159];
// Both the planter geometry and the collision checks use these stations.
// Bit 0 is the waterfront side, bit 1 the inland side.
export function streetTrees(s){
 const n=(s-begin-14)/16;
 if(!Number.isInteger(n)||n<0||s>end+3||Math.abs(s-39)<=13)return 0;
 const outer=n%2===0||Math.abs(s-roadNear(s))>6;
 const inner=s> -189&&sideRoads.every(v=>Math.abs(s-v)>9);
 return +outer+2*inner
}
export const roadNames=['廣東道','九龍公園徑','漢口道','彌敦道'];
export const branches=sideRoads.map(s=>road(s));
export function sideStreet(x,z){
 for(let i=0;i<branches.length;i++){
  let [u,v]=branches[i].inverse(x,z);
  if(u>=8.22&&u<58&&Math.abs(v)<(u<15?6.7:6.27))return i
 }
 return -1
}
