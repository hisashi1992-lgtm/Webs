// Closed-street sprint. Chainage follows the landmarks, with room to pass
// on the approaches and shortened blocks between the main junctions.
export const pudu={
 name:'Pudu → Pavilion',slug:'pudu',via:'LaLaport · Bukit Bintang',
 time:'Night',rank:'Medium',city:true,field:4,from:'Pudu',to:'Pavilion KL',
 seed:45139,pace:.978,
 sections:[
  {start:0,name:'Jalan Pudu'},
  {start:696,name:'LaLaport BBCC'},
  {start:1038,name:'Jalan Imbi'},
  {start:1494,name:'Sultan Ismail'},
  {start:1812,name:'Bukit Bintang'},
  {start:2394,name:'Pavilion KL'}
 ],
 bends:[
  [132,96,40],[48,90,-54],[96,90,25],[84,84,-32],
  [264,108,102],
  [96,96,19],[156,108,-91],
  [84,84,-18],[120,96,88],
  [72,96,-25],[96,96,29],[60,96,-21]
 ],
 // Clear the forecourt after the timing stripe. This bend is only for
 // coasting cars, so it doesn't create a final turn warning or map segment.
 runoff:[92,68],
 slope(s){
  if(s<0||s>=2400)return 0
  return -.011*Math.sin(Math.PI*s/240)-.006*Math.sin(Math.PI*s/120)
 }
}
