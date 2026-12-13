// Original downhill stages. Each entry gives straight metres, arc metres and
// signed change in bearing. Positive angles turn right, matching the steering.
const peak={
 name:'Genting Peak',slug:'genting',time:'Mist',rank:'Hard',seed:7107,pace:1.014,
 grade:.114,area:'peak',from:'Genting Highlands',to:'Chin Swee',
 bends:[
  [118,91,-63],[48,96,76],[36,81,-92],[52,114,154],[46,87,-74],
  [47,105,-101],[54,115,157],[38,86,-89],[52,106,-80],[82,89,69],
  [30,90,78],[61,105,-155],[56,99,82],[42,81,-74],[40,112,153],
  [62,90,-87],[31,99,-62],[78,124,160],[37,87,-72],[27,86,60],
  [61,116,-139],[62,92,62],[54,97,-52]
 ]
}
const awana={
 name:'Awana Skyway',slug:'awana',time:'Daylight',rank:'Easy',seed:6207,pace:.969,
 grade:.076,area:'awana',from:'Chin Swee',to:'Awana',
 bends:[
  [165,115,51],[114,120,-76],[78,106,56],[65,114,-83],[55,137,114],
  [105,93,-68],[53,86,39],[143,149,-126],[91,119,91],[69,104,61],
  [88,115,-86],[52,99,42],[58,122,-86],[104,131,105],[104,112,-63]
 ]
}
const town={
 name:'Gohtong Jaya',slug:'gohtong',time:'Night',rank:'Medium',seed:3317,pace:.982,
 grade:.063,area:'town',from:'Gohtong Jaya',to:'Genting Sempah',
 bends:[
  [142,92,77],[60,98,-74],[33,75,48],[52,104,-119],[96,95,61],
  [185,103,72],[42,79,-53],[27,84,51],[61,118,-146],[66,82,71],
  [39,90,60],[80,101,-88],[48,111,-69],[176,138,142],[47,98,-71],
  [62,81,54],[50,110,-122],[69,93,75],[56,94,59],[58,101,-61]
 ]
}
const stages=[peak,awana,town]
const distance=stage=>stage.bends.reduce((n,[run,arc])=>n+run+arc,120)
let offset=0
const sections=stages.map(stage=>{
 const start=offset
 offset+=distance(stage)
 return {name:stage.name,area:stage.area,grade:stage.grade,start,end:offset}
})
// Leave the original 120 m run-out of each stage in place on the long course.
const full={
 name:'Genting XL',slug:'genting-xl',time:'Sunset',rank:'Hard',seed:8628,pace:1.005,
 grade:peak.grade,area:'full',from:peak.from,to:town.to,sections,
 bends:stages.flatMap((stage,i)=>stage.bends.map(([r,a,b],j)=>[r+(i&&j===0?120:0),a,b]))
}
export const highlandRoutes=[...stages.map((stage,i)=>({...stage,sections:[{...sections[i],start:0,end:distance(stage)}]})),full]
export function descent(data,metres){
 let slope=data.grade
 for(let i=1;i<data.sections.length;i++){
  const next=data.sections[i],t=Math.max(0,Math.min(1,(metres-next.start+58)/116))
  slope+=(next.grade-slope)*t*t*(3-2*t)
 }
 return slope+.016*Math.sin(metres/163)+.012*Math.cos(metres/66)
}
