// Original arcade course. The road sequence follows the inbound Cheras corridor.
// Straights, bend radii and elevations are tuned for four cars on a closed road.
export const miharja={
 name:'Miharja × Loke Yew',slug:'miharja',time:'Night',rank:'Medium',city:true,field:4,
 from:'Taman Miharja',to:'Pusat Bandar',seed:19312,pace:.978,
 sections:[
  {start:0,name:'Taman Miharja'},
  {start:660,name:'Jln Loke Yew'},
  {start:1600,name:'Chan Sow Lin'},
  {start:2450,name:'Loke Yew Flyover'},
  {start:3210,name:'Pusat Bandar'}
 ],
 bends:[
  [136,90,69],[49,96,-84],[71,78,-47],[41,91,74],
  [93,134,-32],[179,155,26],[226,158,-33],
  [99,113,51],[76,123,-58],[95,144,43],[260,162,-30],
  [72,105,68],[48,99,-83],[88,112,57],[165,130,-27],[165,130,18]
 ]
}
// Smooth ramps up over the tracks and the ring road, with level landings.
export function citySlope(s){
 let grade=0
 for(const [a,b,height] of [[935,1145,8],[1270,1460,-8],[2190,2460,12],[2680,2860,-6],[3040,3240,-6],[3340,3570,8],[3680,3900,-8]]){
  if(s>a&&s<b)grade-=height*Math.PI/(2*(b-a))*Math.sin((s-a)*Math.PI/(b-a))
 }
 return grade
}

let skyline
export function loadSkyline(){
 if(!skyline){
  skyline=new Image()
  skyline.decoding='async'
  skyline.src=new URL('./kl-night.webp',import.meta.url).href
 }
 return skyline
}
