// One forward pair of headlights and two reflected tail lights per car.
// Evaluate on the road and roadside surfaces, so beams follow the grade and
// the car's slip angle. No shadow maps, extra render targets or ray marches.
import * as T from './lib/three.module.min.js'
const beamGLSL=`
uniform vec4 lead, chase;
uniform vec2 brakes;
varying vec3 vRoad;
vec3 lamps(vec4 car, float power, float carHeight){
 vec2 delta = vRoad.xz-car.xy;
 float along = dot(delta,car.zw);
 float lateral = abs(dot(delta,vec2(-car.w,car.z)));
 float reach = clamp(along,0.,38.);
 float halfBeam = 0.46+reach*0.23;
 float cone = 1.0-smoothstep(halfBeam*.31,halfBeam,abs(lateral-.58));
 float ahead = smoothstep(1.75,4.8,along)*(1.-smoothstep(6.,37.,along));
 float cutoff = 1.-smoothstep(1.2,3.3,vRoad.y-carHeight+along*.087);
 float back = smoothstep(1.65,2.55,-along)*(1.-smoothstep(2.6,6.7,-along));
 float flare = 1.-smoothstep(.0,.56,abs(lateral-.55));
 return vec3(1.,.81,.49)*cone*ahead*cutoff*.44+
        vec3(1.,.03,.012)*back*flare*flare*power*cutoff;
}
`
export function nightLight(road,metal,signs){
 const lead=new T.Vector4(),chase=new T.Vector4(),brakes=new T.Vector2(),heights=new T.Vector2()
 function install(material,asphalt){
  material.customProgramCacheKey=()=>asphalt?'night-asphalt-1':'night-roadside-1'
  material.onBeforeCompile=shader=>{
   for(const [name,value] of Object.entries({lead,chase,brakes,heights}))shader.uniforms[name]={value}
   shader.vertexShader='varying vec3 vRoad;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n vRoad = position;')
   shader.fragmentShader='uniform vec2 heights;\n'+beamGLSL+shader.fragmentShader
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 light=lamps(lead,brakes.x,heights.x)+lamps(chase,brakes.y,heights.y);
    ${asphalt?`
    vec3 grain=sampledDiffuseColor.rgb;
    outgoingLight+=light*grain*.81;
    `:`
    outgoingLight+=light*(.17+outgoingLight*1.62);
    `}
    #include <opaque_fragment>`)
  }
 }
 install(road,true);install(metal,false);install(signs,false)
 function place(vec,car){
  const a=-car.rotation.y
  vec.set(car.position.x,car.position.z,Math.sin(a),-Math.cos(a))
 }
 return (player,rival)=>{
  place(lead,player.root);place(chase,rival.root)
  heights.set(player.root.position.y,rival.root.position.y)
  brakes.set(player.glow.opacity*.55,rival.glow.opacity*.55)
  if(!rival.root.visible)chase.x+=1000
 }
}
