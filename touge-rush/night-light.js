// One forward pair of headlights and two reflected tail lights per car.
// Evaluate on the road and roadside surfaces, so beams follow the grade and
// the car's slip angle. No shadow maps, extra render targets or ray marches.
import * as T from './lib/three.module.min.js'
const beamGLSL=`
uniform vec4 cars[COUNT];
uniform vec2 lights[COUNT];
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
export function nightLight(road,metal,signs,count=2){
 const cars=Array.from({length:count},()=>new T.Vector4())
 const lights=cars.map(()=>new T.Vector2())
 function install(material,asphalt){
  material.customProgramCacheKey=()=>(asphalt?'night-asphalt-':'night-roadside-')+count
  material.onBeforeCompile=shader=>{
   for(const [name,value] of Object.entries({cars,lights}))shader.uniforms[name]={value}
   shader.vertexShader='varying vec3 vRoad;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n vRoad = position;')
   shader.fragmentShader=beamGLSL.replaceAll('COUNT',String(count))+shader.fragmentShader
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 light=vec3(0.);
    for(int i=0;i<${count};i++)light+=lamps(cars[i],lights[i].x,lights[i].y);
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
 return (...models)=>{
  for(let i=0;i<count;i++){
   const model=models[i]
   place(cars[i],model.root)
   lights[i].set(model.glow.opacity*.55,model.root.position.y)
   if(!model.root.visible)cars[i].x+=1000
  }
 }
}
