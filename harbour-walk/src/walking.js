// Walking tracks are in world metres. Local +Z is the figure's nose.
// Travel and facing come from the same segment, including on the return trip.
const pivot=.86, tau=2*Math.PI;
export function track(points,speed){
 let duration=0;
 const legs=points.map(([x,z,belt],i)=>{
  const [u,v]=points[(i+1)%points.length],dx=u-x,dz=v-z;
  const length=Math.hypot(dx,dz),time=length/(belt||speed);
  const leg={x,z,dx,dz,belt,length,time,start:duration,angle:Math.atan2(dx,dz)};
  duration+=time+pivot;
  return leg
 });
 return {legs,duration}
}
export function walk(a,t){
 const {legs,duration}=a.path;
 let elapsed=(t+a.offset)%duration;
 for(let i=0;i<legs.length;i++){
  const leg=legs[i],s=elapsed-leg.start;
  if(s>=leg.time+pivot&&i<legs.length-1)continue;
  const progress=Math.min(1,s/leg.time);
  a.x=leg.x+progress*leg.dx;a.z=leg.z+progress*leg.dz;
  a.angle=leg.angle;
  a.pose=leg.belt?'ride':null;
  if(s>=leg.time){
   const turn=legs[(i+1)%legs.length].angle-leg.angle,u=(s-leg.time)/pivot;
   a.angle+=Math.atan2(Math.sin(turn),Math.cos(turn))*u*u*(3-2*u);
   a.pose='turn'
  }
  // Complete the last step at the end of a segment, before pivoting.
  const cycles=Math.max(1,Math.round(leg.length/(1.16*a.s)));
  a.phase=progress*cycles*tau;
  a.reach=leg.length/(4*cycles*a.s);
  return
 }
}
