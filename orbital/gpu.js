import { caldera } from './terrain.js';
import * as T from './lib/three.module.min.js';
import { extent } from './districts.js';
import { surfaces, wallIndex, treeType } from './surfaces.js';

// Shared geometry. Sloped roofs and tapered towers use the same unit cube UVs.
function taper(slope) {
  const g = new T.BoxGeometry(),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    if (slope && p.getY(i) > 0) p.setY(i, -p.getX(i) + 0.001);
    if (!slope && p.getY(i) < 0) {
      p.setX(i, p.getX(i) * 0.81);
      p.setZ(i, p.getZ(i) * 0.81);
    }
  }
  g.computeVertexNormals();
  return g;
}
function grove() {
  // Crossed alpha-tested branches plus a horizontal crown for the aerial view.
  const g = new T.BufferGeometry(),
    pos = [],
    uv = [],
    idx = [];
  for (let k = 0; k < 3; k++) {
    const a = k * Math.PI * 0.5;
    for (const [x, y] of [
      [-0.5, 0],
      [0.5, 0],
      [0.5, 1],
      [-0.5, 1],
    ]) {
      pos.push(
        k === 2 ? x : x * Math.cos(a),
        k === 2 ? 0.14 : y - 0.5,
        k === 2 ? (y - 0.5) * 0.89 : x * Math.sin(a),
      );
      uv.push(x + 0.5, y);
    }
    let j = k * 4;
    idx.push(j, j + 1, j + 2, j, j + 2, j + 3);
  }
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function lavaRock(ridge = false) {
  const { vertices, uv, faces } = ridge ? caldera(32, 8, true) : caldera(),
    g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(vertices.flat(), 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv.flat(), 2));
  g.setIndex(faces.flat());
  g.computeVertexNormals();
  return g;
}
export function gpuCity(land) {
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 1300);
  scene.background = new T.Color(land.water);
  scene.fog = new T.Fog(0xc6cdd0, 430, 715);
  const sky = new T.HemisphereLight(0xe1ecff, 0xc6bdaf, 1.76);
  const sun = new T.DirectionalLight(0xffefd9, 2.26);
  const shadow = sun.shadow;
  shadow.mapSize.set(1536, 1536);
  shadow.camera.near = 3;
  shadow.camera.far = 480;
  shadow.bias = -0.00024;
  shadow.normalBias = 0.052;
  shadow.radius = 2;
  shadow.autoUpdate = false;
  scene.add(sky, sun, sun.target);
  const mats = [],
    textures = [];
  const material = (Class, o) => {
    const m = new Class(o);
    mats.push(m);
    return m;
  };
  function tex(source) {
    const m = new T.CanvasTexture(source || land.ground);
    m.colorSpace = T.SRGBColorSpace;
    m.anisotropy = 4;
    textures.push(m);
    return m;
  }
  const groundMap = tex(land.ground),
    atlas = tex(surfaces.walls);
  const plane = new T.Mesh(
    new T.PlaneGeometry(extent * 2, extent * 2),
    material(T.MeshLambertMaterial, { map: groundMap }),
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = -0.028;
  plane.receiveShadow = true;
  scene.add(plane);
  const base = material(T.MeshLambertMaterial),
    windows = material(T.MeshPhongMaterial, { specular: 0x53616a, shininess: 26 });
  // One facade material, including per-instance elevation style, floor spacing,
  // diagonal bracing and sky gradients. Explicit gradients avoid mip seams.
  windows.onBeforeCompile = (shader) => {
    shader.uniforms ??= {};
    shader.uniforms.elevations = { value: atlas };
    shader.vertexShader =
      'varying vec2 facade;varying vec4 faceInfo;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
    #include <begin_vertex>
    vec3 dims=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    float faceW=abs(normal.x)>.8?dims.z:dims.x;
    float style=floor(instanceColor.r*32.);
    float band=style>11.5&&style<14.5?4.:1.;
    facade=uv*vec2(max(1.,floor(faceW*instanceColor.g*2.1+.5))/24.,max(1.,floor(dims.y*1.31+.5))*band/12.);
    faceInfo=vec4(1.-abs(normal.y),style,uv.y,instanceColor.b);
  `,
      );
    shader.fragmentShader =
      'uniform sampler2D elevations; varying vec2 facade;varying vec4 faceInfo;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
   #include <color_fragment>
   float k=faceInfo.y;
   float tag=k>15.5?9.:k;
   vec2 offset=vec2(mod(tag,4.),3.-floor(tag*.25));
   vec2 coords=(offset+.004+.992*fract(facade))*.25;
   vec3 panels=textureGrad(elevations,coords,dFdx(facade)*.248,dFdy(facade)*.248).rgb;
   panels*=mix(.65,1.18,pow(faceInfo.z,.7))*faceInfo.w;
   if(tag<1.||tag==4.||tag==9.||tag==6.)panels+=vec3(.11,.137,.15)*pow(faceInfo.z,2.);
   if(k>15.5){
     vec2 cell=vec2(facade.x*24./10.,facade.y*12./12.);
     float line=abs(abs(fract(cell.y*.5)*2.-1.)-cell.x);
     float fw=fwidth(line);
     panels=mix(panels,vec3(.71,.73,.74),1.-smoothstep(.012,.025+fw*.48,line));
   }
   diffuseColor.rgb=mix(vec3(.36,.385,.395),panels,smoothstep(.01,.35,faceInfo.x));
  `,
      );
  };
  const mesh = {
    crater: lavaRock(),
    box: new T.BoxGeometry(),
    glass: new T.BoxGeometry(),
    roof: new T.BoxGeometry(),
    flare: taper(false),
    slope: taper(true),
    round: new T.CylinderGeometry(0.5, 0.5, 1, 24),
    cap: new T.CylinderGeometry(0.5, 0.5, 1, 24),
    cone: new T.ConeGeometry(0.5, 1, 16),
    rock: new T.DodecahedronGeometry(0.5, 0),
    tree: grove(),
    peak: lavaRock(true),
    pyramid: new T.ConeGeometry(0.71, 1, 4).rotateY(Math.PI / 4),
    dome: new T.SphereGeometry(0.5, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2)
      .scale(1, 2, 1)
      .translate(0, -0.5, 0),
    limb: new T.SphereGeometry(0.5, 8, 6),
    wheel: new T.CylinderGeometry(0.5, 0.5, 1, 12).rotateZ(Math.PI / 2),
    shadow: new T.CircleGeometry(0.5, 14).rotateX(-Math.PI / 2),
  };
  mesh.rubble = mesh.box;
  mesh.shell = mesh.dome;
  mesh.neon = mesh.box;
  const highlands = material(T.MeshLambertMaterial, { map: tex(surfaces.ridge) });
  const broken = material(T.MeshLambertMaterial, { map: tex(surfaces.rubble) });
  const basalt = material(T.MeshBasicMaterial, { map: tex(surfaces.crater) });
  const neon = material(T.MeshBasicMaterial);
  const wire = material(T.MeshBasicMaterial, {
    color: 0xeef1eb,
    wireframe: true,
    transparent: true,
    opacity: 0.54,
  });
  const roofs = material(T.MeshLambertMaterial, { map: tex(surfaces.mechanical) });
  const leaves = material(T.MeshBasicMaterial, {
    map: tex(surfaces.canopy),
    side: T.DoubleSide,
    alphaTest: 0.42,
  });
  leaves.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace(
      '#include <uv_vertex>',
      '#include <uv_vertex>\n vMapUv.x=(vMapUv.x*.98+.01+floor(instanceColor.r*5.))*.25;',
    );
    s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb *= .94;');
  };
  const dummy = new T.Object3D(),
    color = new T.Color(),
    up = new T.Vector3(0, 1, 0),
    dir = new T.Vector3();
  function set(obj, i, p) {
    dummy.position.set(p.x, p.y + p.h / 2, p.z);
    if (p.kind === 'wheel' && p.yaw) dummy.scale.set(p.d, p.h, p.w);
    else dummy.scale.set(p.w, p.h, p.d);
    dummy.quaternion.identity();
    if (p.vector) dummy.quaternion.setFromUnitVectors(up, dir.set(...p.vector).normalize());
    else if (p.tag === 'east') dummy.rotation.y = Math.PI;
    else if (p.yaw) dummy.rotation.y = p.yaw;
    dummy.updateMatrix();
    obj.setMatrixAt(i, dummy.matrix);
    if (obj.material === windows)
      color.setRGB(
        ((p.tag === 'bank' ? 16 : wallIndex(p)) + 0.25) / 32,
        p.kind === 'round' ? Math.PI : 1,
        0.9 + 0.19 * Math.abs(Math.sin(p.x * 11 + p.z * 26)),
      );
    else if (obj.material === leaves) color.setRGB((treeType(p) + 0.2) / 5, 1, 1);
    else if (p.kind === 'roof') color.setRGB(0.9, 0.91, 0.92);
    else color.set(p.color);
    obj.setColorAt(i, color);
  }
  function add(parts) {
    const group = new T.Group();
    scene.add(group);
    const groups = {};
    for (const p of parts) (groups[p.kind] ??= []).push(p);
    for (const [name, all] of Object.entries(groups)) {
      let mat =
        {
          shadow: contact,
          peak: highlands,
          rubble: broken,
          crater: basalt,
          tree: leaves,
          roof: roofs,
          glass: windows,
          round: windows,
          flare: windows,
          neon,
        }[name] || base;
      const obj = new T.InstancedMesh(mesh[name], mat, all.length);
      for (let i = 0; i < all.length; i++) set(obj, i, all[i]);
      obj.computeBoundingSphere();
      obj.castShadow = obj.receiveShadow = mat !== neon && mat !== leaves && mat !== contact;
      group.add(obj);
      if (name === 'dome')
        for (let p of all) {
          const m = new T.Mesh(mesh.dome, wire);
          m.position.set(p.x, p.y + p.h / 2, p.z);
          m.scale.set(p.w * 1.006, p.h * 1.006, p.d * 1.006);
          group.add(m);
        }
    }
    return group;
  }
  function drop(group) {
    scene.remove(group);
    for (const m of group.children) if (m.isInstancedMesh) m.dispose();
  }
  const contact = material(T.MeshBasicMaterial, {
    transparent: true,
    color: 0x22212a,
    opacity: 0.33,
    depthWrite: false,
  });
  const dynamic = {};
  for (let [kind, limit] of [
    ['limb', 1700],
    ['box', 960],
    ['wheel', 240],
    ['shadow', 180],
  ]) {
    const obj = (dynamic[kind] = new T.InstancedMesh(mesh[kind], kind === 'shadow' ? contact : base, limit));
    if (kind === 'limb') obj.name = 'traffic-and-pedestrians';
    obj.frustumCulled = false;
    obj.receiveShadow = kind !== 'shadow';
    obj.instanceMatrix.setUsage(T.DynamicDrawUsage);
    obj.count = 0;
    scene.add(obj);
  }
  const tiles = new T.InstancedMesh(
    new T.PlaneGeometry(24.06, 24.06),
    material(T.MeshLambertMaterial, { map: tex(surfaces.streets) }),
    49,
  );
  const parks = new T.InstancedMesh(
    tiles.geometry,
    material(T.MeshLambertMaterial, { map: tex(surfaces.park) }),
    49,
  );
  for (const patch of [tiles, parks]) {
    patch.receiveShadow = true;
    patch.frustumCulled = false;
    scene.add(patch);
  }
  let lastLight = '',
    lastStreet = '';
  function draw(renderer, v, traffic, revision = 0) {
    const { W, H, scale, sin, cos, sp, cp, X, Z, focus } = v;
    cam.left = -W / scale / 2;
    cam.right = -cam.left;
    cam.top = H / scale / 2;
    cam.bottom = -cam.top;
    cam.position.set(X + 450 * cp * sin, focus + 450 * sp, Z + 450 * cp * cos);
    cam.lookAt(X, focus, Z);
    cam.updateProjectionMatrix();
    const x0 = Math.round(X / 24),
      z0 = Math.round(Z / 24);
    parks.visible = tiles.visible = scale > 19 && !!surfaces.streets;
    if (tiles.visible && lastStreet !== x0 + ',' + z0) {
      lastStreet = x0 + ',' + z0;
      tiles.count = parks.count = 0;
      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.scale.setScalar(1);
      for (let i = x0 - 3; i <= x0 + 3; i++)
        for (let j = z0 - 3; j <= z0 + 3; j++) {
          const p = land.plots.get(i + ',' + j);
          if (!p || p.wild || p.hill) continue;
          const patch = p.garden ? parks : tiles;
          dummy.position.set(p.x, -0.013, p.z);
          dummy.updateMatrix();
          patch.setMatrixAt(patch.count++, dummy.matrix);
        }
      parks.instanceMatrix.needsUpdate = tiles.instanceMatrix.needsUpdate = true;
    }
    if (!lastLight && renderer.shadowMap) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = T.PCFShadowMap;
    }
    const radius = v.street ? 34 : Math.min(180, Math.ceil(((Math.max(W, H) / scale) * 0.85) / 20) * 20);
    const key = [revision, radius, x0, z0, scale > 2.55].join();
    if (lastLight !== key) {
      sun.castShadow = scale > 2.55;
      sun.position.set(x0 * 24 - 126, 181, z0 * 24 + 82);
      sun.target.position.set(x0 * 24, 0, z0 * 24);
      Object.assign(shadow.camera, { left: -radius, right: radius, top: radius, bottom: -radius });
      shadow.camera.updateProjectionMatrix();
      shadow.needsUpdate = true;
      lastLight = key;
    }
    for (const m of Object.values(dynamic)) m.count = 0;
    for (const p of traffic) {
      const m = dynamic[p.kind] || dynamic.box;
      if (m.count < m.instanceMatrix.count) set(m, m.count++, p);
    }
    for (const m of Object.values(dynamic))
      if (m.count) {
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
      }
    renderer.render(scene, cam);
  }
  function dispose() {
    scene.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
    });
    plane.geometry.dispose();
    tiles.geometry.dispose();
    shadow.dispose();
    for (const m of new Set([...Object.values(mesh), ...mats, ...textures])) m.dispose();
  }
  return { draw, add, drop, dispose };
}
