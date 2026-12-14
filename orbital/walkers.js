import { block, localZone, hasHomes } from './life.js';
export const communities = {
  local: 'Local mix',
  east: 'East Asian',
  south: 'South Asian',
  west: 'Western',
  clan: 'Barbarian clan',
};
const fabric = [
  '#394654',
  '#8b5543',
  '#d5d1c4',
  '#657376',
  '#734242',
  '#334256',
  '#eee9df',
  '#343331',
  '#b58b5a',
  '#66675d',
  '#957c80',
  '#325b65',
];
const styles = ['east', 'south', 'west'];
const colors = ['#efba8c', '#b06f53', '#e0a479', '#814f3b', '#f2cb9e', '#be8562'];
export function walkers(v, land, time, traffic) {
  const detailed = v.street,
    people = [],
    c = land.country;
  function walker(x, z, id, style, orientation, phase) {
    let sx = v.sx(x, z),
      sy = v.sy(x, z);
    if (
      sx < -v.scale ||
      sy < -v.scale ||
      sx > v.W + v.scale ||
      sy > v.H + 2 * v.scale ||
      !Number.isFinite(x + z)
    )
      return;
    if (people.length >= 65) return;
    const plot = land.plots.get(block(x, z));
    const base =
      plot?.buildings.some(
        (s) => land.damaged.has(s.id) && Math.abs(s.x - x) < s.w * 0.5 && Math.abs(s.z - z) < s.d * 0.5,
      ) && !c.settlements.some((s) => s.id === plot.id && s.frontier)
        ? 0.45
        : 0;
    let t = time * 6.2 + phase,
      bob = 0.035 * Math.abs(Math.sin(t));
    const alien = style === 'aliens',
      monster = style === 'radiation',
      clan = style === 'clan';
    if (style === 'local') {
      const region = ['in', 'np', 'pk', 'bd', 'lk'].includes(c.id)
        ? 'south'
        : ['my', 'sg', 'tw', 'th', 'cn', 'hk', 'mo', 'jp', 'kr', 'vn', 'id', 'ph'].includes(c.id)
          ? 'east'
          : 'west';
      style = id % 4 ? region : styles[id % 3];
    }
    const skin = monster ? '#8d9b63' : alien ? '#879f95' : colors[id % colors.length];
    const shirt = monster
      ? '#4c443e'
      : alien
        ? '#3a4750'
        : clan
          ? '#855c3c'
          : fabric[(id * 7 + 3) % fabric.length];
    const jacket = clan ? '#654a31' : shirt;
    const hair = alien ? '#859889' : monster ? '#524a38' : id % 5 ? '#282421' : '#6b5140';
    const pants = monster
      ? '#463c31'
      : clan
        ? '#43342d'
        : ['#26282d', '#424847', '#303946', '#514d43', '#2c343d'][id % 5];
    const k = (monster ? 1.3 : alien ? 0.68 : 0.715) * (0.94 + (id % 7) * 0.018);
    people.push({ id, x, z, style });
    const dir = orientation > 0 ? 1 : -1,
      along = Math.abs(orientation) === 1;
    function point(side, forward, height) {
      return [
        x + (along ? forward : -side) * dir * k,
        base + height * k,
        z + (along ? side : forward) * dir * k,
      ];
    }
    function part(start, end, w, depth, color) {
      const a = point(...start),
        b = point(...end),
        vec = b.map((q, i) => q - a[i]);
      const h = Math.hypot(...vec) + 0.042 * k;
      traffic.push({
        kind: 'limb',
        x: (a[0] + b[0]) / 2,
        z: (a[2] + b[2]) / 2,
        y: (a[1] + b[1] - h) / 2,
        w: w * k,
        d: depth * k,
        h,
        color,
        vector: vec,
        person: id,
      });
    }
    function mass(side, forward, y, w, d, h, color) {
      const a = point(side, forward, y);
      traffic.push({
        kind: 'limb',
        x: a[0],
        z: a[2],
        y: a[1] - (h * k) / 2,
        w: (along ? d : w) * k,
        d: (along ? w : d) * k,
        h: h * k,
        color,
        person: id,
      });
    }
    traffic.push({
      kind: 'shadow',
      x: x + 0.106 * k,
      z: z - 0.055 * k,
      w: 0.64 * k,
      d: 0.25 * k,
      y: base + 0.013,
      h: 0.001,
      color: '#e3ded9',
    });
    if (!detailed) {
      mass(0, 0, 0.265, 0.17, 0.16, 0.53, pants);
      mass(0, 0, 0.68, 0.236, 0.17, 0.41, shirt);
      mass(0, 0, 0.93, 0.119, 0.14, 0.15, hair);
      return;
    }
    const feminine = id % 3 === 1,
      broad = monster ? 1.46 : feminine ? 0.88 : 1,
      lean = monster ? 0.072 : 0.013;
    const shoulders = [0, lean, 0.808 + bob * 0.55],
      hip = [0, 0, 0.518 + bob * 0.41];
    part(hip, shoulders, 0.24 * broad, 0.169, jacket);
    mass(0, lean, 0.774 + bob * 0.55, 0.278 * broad, 0.157, 0.132, jacket);
    mass(0, 0, 0.538 + bob * 0.41, 0.206 * broad, 0.152, 0.17, pants);
    part([0, lean, 0.805], [0, lean + 0.012, 0.899 + bob * 0.55], 0.078, 0.083, skin);
    const head = 0.93 + bob * 0.55;
    mass(0, lean + 0.017, head, alien ? 0.177 : 0.106, alien ? 0.16 : 0.125, alien ? 0.195 : 0.141, skin);
    if (!alien) {
      mass(0, lean + 0.002, head + 0.042, 0.113, 0.132, 0.09, hair);
      mass(0, lean - 0.03, head + 0.01, 0.112, 0.071, feminine ? 0.2 : 0.087, hair);
      if (feminine) mass(0, lean - 0.07, head - 0.067, 0.076, 0.062, 0.164, hair);
      if (!clan && id % 7 === 0) mass(0, lean + 0.034, head + 0.056, 0.122, 0.173, 0.049, shirt);
    } else for (const side of [-1, 1]) mass(0.05 * side, lean + 0.081, head, 0.065, 0.034, 0.052, '#1a2422');
    if (clan || monster)
      for (let side of [-1, 1])
        part([0.045 * side, 0, head + 0.031], [0.092 * side, -0.038, head + 0.124], 0.04, 0.03, '#ccc09c');
    if (style === 'south' || (feminine && id % 2))
      mass(
        0,
        0.005,
        0.482 + bob * 0.5,
        0.244,
        0.183,
        style === 'south' ? 0.31 : 0.227,
        style === 'south' ? shirt : '#373235',
      );
    if (id % 4 === 0 || (style === 'east' && id % 2 === 1))
      mass(0, -0.093, 0.696 + bob * 0.53, 0.188, 0.121, 0.242, '#373532');
    if (style === 'west' && id % 4 === 1) part([0, 0.095, 0.834], [0, 0.087, 0.585], 0.025, 0.022, '#763c35');
    for (const sign of [-1, 1]) {
      const a = sign * Math.sin(t),
        lift = Math.max(0, -sign * Math.cos(t)),
        stride = a * 0.173;
      const s = 0.055 * sign,
        thigh = [s, 0, 0.52 + bob * 0.43],
        knee = [s, stride * 0.51 + 0.074 * lift, 0.298 + lift * 0.025],
        ankle = [s, stride, 0.065 + lift * 0.062];
      part(thigh, knee, 0.107, 0.104, pants);
      part(knee, ankle, 0.076, 0.088, pants);
      part(
        [s, stride - 0.009, 0.035 + lift * 0.064],
        [s, stride + 0.088, 0.028 + lift * 0.05],
        0.061,
        0.057,
        '#221f20',
      );
      const elbow = [sign * 0.146 * broad, -stride * 0.45 - 0.021, 0.615 + bob * 0.5];
      const hand = [sign * 0.133 * broad, 0.028 - stride * 0.76, 0.459 + 0.047 * Math.abs(a)];
      part([sign * 0.11 * broad, lean, 0.796 + bob * 0.54], elbow, 0.079, 0.078, jacket);
      part(elbow, hand, 0.061, 0.061, id % 3 === 0 ? skin : jacket);
      mass(...hand, 0.046, 0.05, 0.071, skin);
    }
  }
  // Stable paths per block let walkers continue their trips after leaving the frustum.
  const range = detailed ? 48 : 95;
  for (let p of land.plots.values()) {
    const dx = p.x - v.X,
      dz = p.z - v.Z;
    if (Math.abs(dx) > range || Math.abs(dz) > range || p.wild || p.hill) continue;
    if (p.buildings.length && p.buildings.every((a) => land.damaged.has(a.id))) continue;
    let id = (p.i + 12) * 59 + (p.j + 12) * 19 + land.seed;
    for (let i = 0; i < (detailed ? 18 : 3); i++) {
      const side = i % 4,
        sign = i % 3 ? 1 : -1,
        t = (((time * (0.47 + ((id + i) % 4) * 0.085) + i * 8.43 + id * 1.68) % 22) - 11) * sign;
      const edge = (side % 2 === 0 ? 1 : -1) * (9.62 + (i % 3) * 0.167);
      let x = p.x + (side < 2 ? t : edge),
        z = p.z + (side < 2 ? edge : t);
      if (localZone(c, { x, z })) continue;
      walker(x, z, id + i, 'local', (side < 2 ? 1 : 2) * sign, i * 3 + id);
    }
  }
  for (let s of c.settlements) {
    if (localZone(c, s)) continue;
    const wild = hasHomes(s, land.plots.get(s.id), land.damaged);
    for (let i = 0; i < Math.min(14, s.pop); i++) {
      let z = s.z + Math.sin(i * 5.91 + time * 0.19) * 7.8,
        x = s.x + Math.cos(i * 9.3) * 0.57;
      if (!wild) {
        x = s.x + Math.sin(i * 3.11 + time * 0.15) * 9;
        z = s.z + 10;
      }
      walker(
        x,
        z,
        17 + i,
        s.style,
        (wild ? 2 : 1) * (Math.cos(i * 5.91 + time * 0.19) > 0 ? 1 : -1),
        i * 1.2,
      );
    }
  }
  for (let area of c.zones) {
    let n = area.kind === 'aliens' ? 17 : Math.min(22, 3 + (area.total - area.days) * 2);
    for (let i = 0; i < n; i++) {
      let a = time * 0.24 + i * 2.4,
        r = i < 4 ? 1.8 + i * 0.88 : Math.sqrt(i / n) * area.r * 0.64;
      let x = area.x + Math.cos(a) * r,
        z = area.z + Math.sin(a) * r;
      if (land.plots.has(block(x, z))) walker(x, z, i + 672, area.kind, Math.sin(a) > 0 ? -1 : 1, i * 1.6);
    }
  }
  return people;
}
