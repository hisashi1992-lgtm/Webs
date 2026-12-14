import { globePainter } from './software.js';
import * as T from './lib/three.module.min.js';
import { nations, findCountry, world, rand, clamp } from './world.js';
const rad = Math.PI / 180;
function vec({ lat, lon }) {
  return new T.Vector3(
    Math.sin(lon * rad) * Math.cos(lat * rad),
    Math.sin(lat * rad),
    Math.cos(lon * rad) * Math.cos(lat * rad),
  );
}
export function sky() {
  const canvas = document.getElementById('stars'),
    ctx = canvas.getContext('2d'),
    rng = rand(7116);
  const w = (canvas.width = innerWidth),
    h = (canvas.height = innerHeight);
  for (let i = 0; i < 250; i++) {
    let x = rng() * w,
      y = h * (0.9 - (0.9 * x) / w) + (rng() - 0.5) * h * 0.37,
      r = rng() * w * 0.14 + 20;
    const a = ctx.createRadialGradient(x, y, 0, x, y, r);
    a.addColorStop(0, i % 3 ? 'rgba(36,81,149,.036)' : 'rgba(79,76,145,.042)');
    a.addColorStop(1, 'rgba(10,45,100,0)');
    ctx.fillStyle = a;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < Math.max(850, (w * h) / 410); i++) {
    const x = w * rng(),
      y = h * rng(),
      m = rng() ** 4;
    ctx.fillStyle = 'rgba(' + (i % 4 ? '195,218,255' : '255,244,226') + ',' + (0.16 + 0.69 * rng()) + ')';
    ctx.beginPath();
    ctx.arc(x, y, 0.22 + m * 0.78, 0, Math.PI * 2);
    ctx.fill();
    if (m > 0.964) {
      const a = ctx.createRadialGradient(x, y, 0, x, y, 6);
      a.addColorStop(0, '#caebffcc');
      a.addColorStop(0.31, '#6daeff52');
      a.addColorStop(1, '#368aff00');
      ctx.fillStyle = a;
      ctx.fillRect(x - 6, y - 6, 12, 12);
    }
  }
}
export function buildPlanet(choose) {
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(33, 1, 0.01, 30),
    g = new T.Group();
  scene.add(g);
  const holder = document.querySelector('#markers'),
    halo = document.querySelector('#halo');
  const tl = new T.TextureLoader(),
    uniforms = { time: { value: 0 } },
    maps = {};
  const ready = Promise.all(
    ['earth', 'clouds', 'lights', 'lines'].map(async (k) => {
      let s = await tl.loadAsync('./maps/' + k + '.webp');
      s.wrapS = T.RepeatWrapping;
      s.anisotropy = 2;
      maps[k] = s;
      uniforms[k].value = s;
    }),
  );
  for (let key of ['earth', 'clouds', 'lights', 'lines']) uniforms[key] = { value: null };
  const surface = new T.Mesh(
    new T.SphereGeometry(1, 144, 100).rotateY(-Math.PI / 2),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: `varying vec2 uv0;varying vec3 N,P;
 void main(){uv0=uv;N=normalMatrix*normal;vec4 pos=modelViewMatrix*vec4(position,1.);P=-pos.xyz;gl_Position=projectionMatrix*pos;}`,
      fragmentShader: `uniform sampler2D earth,clouds,lights,lines;uniform float time;varying vec2 uv0;varying vec3 N,P;
 void main(){
  vec3 n=normalize(N),v=normalize(P),sun=normalize(vec3(-.82,.73,.37));
  float inc=dot(n,sun),day=smoothstep(-.23,.38,inc),limb=1.-max(dot(n,v),0.);
  vec3 s=texture2D(earth,uv0).rgb;
  float sea=1.-smoothstep(-.03,.12,s.g-s.b+.096);
  vec3 water=s*vec3(.46,.82,1.04)+vec3(.018,.123,.21);
  vec3 land=(s-vec3(.22)) * 1.17+vec3(.22,.275,.254);
  vec3 base=mix(land,water,sea);
  float spec=pow(max(dot(reflect(-sun,n),v),0.),13.);
  base+=sea*spec*vec3(.11,.21,.24);
  vec2 q=uv0+vec2(time*.00014,0.);
  float cl=texture2D(clouds,q).r;
  float shadow=texture2D(clouds,q+vec2(-.0014,.001)).r;
  float city=texture2D(lights,uv0).r;
  float line=texture2D(lines,uv0).r;
  vec3 c=base*mix(.20,1.16,day)*(.88+.16*max(0.,inc));
  c+=vec3(.006,.027,.071)*(1.-day);
  c+=vec3(1.,.63,.20)*(2.0-day*1.98)*pow(city,.74);
  c=c*(1.-shadow*.28*day);
  c=mix(c,vec3(.90,.965,1.)*(.16+.92*day),cl*.76);
  c+=vec3(.54,.76,.92)*line*.39;
  c+=(1.-.68*day)*vec3(.032,.19,.38)*pow(limb,1.5)+vec3(.12,.44,.69)*pow(limb,4.)*.63;
  c=mix(c,vec3(.56,.89,1.),pow(limb,14.)*.76);
  gl_FragColor=vec4(c,1.);
 }`,
    }),
  );
  g.add(surface);
  const labels = nations.map((c) => {
    let b = document.createElement('button');
    b.className = 'marker';
    b.innerHTML = '<i></i><span>' + c.name + '</span>';
    b.onclick = () => choose(c);
    holder.appendChild(b);
    return { b, c, p: vec(c), size: Math.max(52, c.name.length * 7 + 12) };
  });
  const ray = new T.Raycaster(),
    tmp = new T.Vector3();
  let cpu;
  let flightKey = '',
    arcs = [];
  function flights(time) {
    let key = world.wars.map((w) => w.from + w.to).join();
    if (key !== flightKey) {
      flightKey = key;
      for (let a of arcs) {
        for (let m of [a.l, a.d]) {
          g.remove(m);
          m.geometry.dispose();
          m.material.dispose();
        }
      }
      arcs = world.wars.map((w) => {
        let s = vec(findCountry(w.from)),
          e = vec(findCountry(w.to)),
          m = s
            .clone()
            .lerp(e, 0.5)
            .normalize()
            .multiplyScalar(1.08 + s.distanceTo(e) * 0.25);
        let path = new T.QuadraticBezierCurve3(s, m, e);
        let pts = path
          .getPoints(48)
          .map((p, i) => p.normalize().multiplyScalar(1.004 + 0.135 * Math.sin((i * Math.PI) / 48)));
        const l = new T.Line(
          new T.BufferGeometry().setFromPoints(pts),
          new T.LineDashedMaterial({ color: 0xff955a, dashSize: 0.021, gapSize: 0.014 }),
        );
        l.computeLineDistances();
        const d = new T.Mesh(new T.SphereGeometry(0.009, 8, 6), new T.MeshBasicMaterial({ color: 0xffbb79 }));
        g.add(l, d);
        return { l, d, pts };
      });
    }
    for (let a of arcs) a.d.position.copy(a.pts[Math.floor(time * 17) % 49]);
  }
  function draw(renderer, state, time) {
    let { lat, lon, z, current } = state;
    const w = innerWidth,
      h = innerHeight,
      portrait = (w <= 820 || w / h <= 1.1) && !(h <= 580 && w > h),
      compact = h <= 580 && w > h;
    const cy = h * (portrait ? 0.521 : compact ? 0.466 : 0.462),
      cx = w * (portrait ? 0.5 : compact ? 0.553 : w / h < 1.52 ? 0.551 : 0.515);
    let radius = Math.min(
      h * (portrait ? 0.346 : compact ? 0.342 : 0.381),
      w * (portrait ? 0.488 : compact ? 0.31 : 0.32),
    );
    radius *= Math.exp(z * 4.85);
    cam.aspect = w / h;
    cam.position.z = Math.sqrt(1 + ((h * 0.5) / Math.tan((cam.fov * rad) / 2) / radius) ** 2);
    cam.setViewOffset(w, h, w * 0.5 - cx, h * 0.5 - cy, w, h);
    cam.updateMatrixWorld();
    g.rotation.set(rad * lat, -rad * lon, 0);
    g.updateMatrixWorld();
    const size = radius * 2.28;
    halo.style.cssText =
      'left:' +
      (cx - size / 2) +
      'px;top:' +
      (cy - size / 2) +
      'px;width:' +
      size +
      'px;height:' +
      size +
      'px;';
    holder.style.opacity = clamp(1 - (z - 0.19) * 5);
    let occupied = [],
      visible = [];
    const pad = portrait ? 24 : 12;
    for (let lab of labels) {
      let { b, c, p } = lab;
      tmp.copy(p).applyQuaternion(g.quaternion);
      let dz = tmp.z - 1 / cam.position.z;
      if (dz < 0.013 || z > 0.394) {
        b.hidden = true;
        continue;
      }
      tmp.project(cam);
      let x = (tmp.x + 1) * w * 0.5,
        y = (1 - tmp.y) * h * 0.5;
      if (x < 9 || x > w - 9 || y < 30 || y > h - 35) {
        b.hidden = true;
        continue;
      }
      lab.x = x;
      lab.y = y;
      visible.push(lab);
    }
    visible.sort((a, b) => (a.c === current ? -1 : b.c === current ? 1 : 0));
    for (let lab of visible) {
      const { b, c, x, y, size } = lab,
        active = c === current;
      let left = x - size * 0.5,
        right = x + size * 0.5,
        top = y - (active ? 67 : 40),
        bottom = y + 8;
      if (
        !active &&
        ((!portrait && right > w - 88 && Math.abs(y - cy) < 150) ||
          left < pad ||
          right > w - pad ||
          top < (portrait ? 145 : compact ? 45 : 60) ||
          bottom > h - (portrait ? 100 : compact ? 70 : 110) ||
          (portrait && right > w - 64 && bottom > h - 325))
      ) {
        b.hidden = true;
        continue;
      }
      if (occupied.some((r) => r.left < right && r.right > left && r.top < bottom && r.bottom > top)) {
        b.hidden = true;
        continue;
      }
      occupied.push({ left, right, top, bottom });
      b.hidden = false;
      let cls = 'marker' + (active ? ' current' : '') + (c.enemy ? ' attacked' : '');
      if (b.className !== cls) b.className = cls;
      b.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
    }
    uniforms.time.value = time;
    flights(time);
    if (renderer.ctx) {
      cpu ??= globePainter(maps);
      cpu(renderer, cam, g, arcs, cx, cy, radius, state);
    } else renderer.render(scene, cam);
  }
  function point(x, y) {
    ray.setFromCamera(new T.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), cam);
    const hit = ray.ray.intersectSphere(new T.Sphere(new T.Vector3(), 1), tmp);
    if (!hit) return;
    let p = g.worldToLocal(hit);
    return { lat: Math.asin(clamp(p.y, -1, 1)) / rad, lon: Math.atan2(p.x, p.z) / rad };
  }
  return { ready, draw, point };
}
