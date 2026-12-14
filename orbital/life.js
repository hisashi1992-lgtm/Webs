// Only the small demographic records tick off-camera. Buildings are streamed by district.
export const eras = ['Camp', 'Timber village', 'Market town', 'Metropolis', 'Cyberpunk'];
export const stage = (s) => thresholds.reduce((n, min) => n + Number(s.pop >= min), 0);
export const thresholds = [9, 24, 53, 105];
export const block = (x, z) => Math.round(x / 24) + ',' + Math.round(z / 24);
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export function localZone(c, p) {
  let best;
  for (const z of c.zones) if ((!best || z.days > best.days) && distance(z, p) < z.r) best = z;
  return best;
}
export function localCommunity(c, p) {
  return c.settlements.find((s) => s.id === block(p.x, p.z));
}
export function hasHomes(group, plot, damaged) {
  if (!group?.frontier) return false;
  return !(stage(group) >= 3 && plot.buildings.some((b) => b.label && !damaged.has(b.id)));
}
export const districtEra = (c) => (c.tech >= 34 ? 'Cyberpunk' : c.tech >= 17 ? 'High tech' : 'Modern');
export function plant(c, plot, style) {
  let s = c.settlements.find((t) => t.id === plot.id);
  if (!s) {
    const ruins = plot.buildings.length && plot.buildings.every((b) => c.damage.includes(b.id));
    s = {
      id: plot.id,
      x: plot.x,
      z: plot.z,
      pop: 0,
      age: 0,
      style,
      frontier: !!(plot.wild || ruins || (!plot.buildings.length && !plot.hill)),
      queue: [],
    };
    c.settlements.push(s);
  }
  if (plot.buildings.length && plot.buildings.every((b) => c.damage.includes(b.id))) s.frontier = true;
  s.style = style;
  s.pop += 5;
  c.pop += 5;
  // Put the nearest ruins first. The queue still advances while visiting other cities.
  s.queue = c.damage
    .map((id) => {
      const [i, j] = id.split('_')[0].split(',').map(Number);
      return { id, d: Math.hypot(i * 24 - plot.x, j * 24 - plot.z) };
    })
    .filter((a) => a.d < 53)
    .sort((a, b) => a.d - b.d)
    .map((a) => a.id);
  return s;
}
export function evolve(c, day, report) {
  // Complete jobs that were already under way in older saves.
  if (c.rebuilding.length)
    c.rebuilding = c.rebuilding.filter((key) => {
      const match = (id) => id.startsWith(key + '_');
      const i = c.damage.findIndex(match);
      if (i < 0) return false;
      c.damage.splice(i, 1);
      return c.damage.some(match);
    });
  let before = districtEra(c);
  c.tech = Math.max(0, c.tech + (c.enemy ? -0.46 : c.smog > 75 ? 0.14 : c.damage.length > 50 ? 0.24 : 0.77));
  if (c.tech > 35) c.tech = 35;
  if (districtEra(c) !== before) report(c.city + ' entered the ' + districtEra(c) + ' era', c);
  for (let z of c.zones) {
    z.days--;
    if (z.kind === 'radiation') {
      c.smog = Math.min(100, c.smog + 0.13);
      c.pop = Math.max(0, c.pop - Math.floor((c.pop * 0.000018 * z.days) / z.total));
    }
  }
  c.zones = c.zones.filter((z) => z.days > 0);
  for (let s of c.settlements) {
    const danger = localZone(c, s),
      old = stage(s);
    s.age++;
    if (danger && day % 3 !== 0) continue;
    const birth = Math.min(350 - s.pop, Math.max(1, Math.ceil(s.pop * 0.185)));
    if (birth > 0) {
      s.pop += birth;
      c.pop += birth;
    }
    if (stage(s) !== old) report(c.city + ' · ' + eras[stage(s)] + ' established', c);
    if (!danger && s.pop >= 9 && s.queue.length) {
      let budget = stage(s);
      while (s.queue.length && budget > 0) {
        let id = s.queue.shift(),
          n = c.damage.indexOf(id);
        if (n < 0) continue;
        const [x, z] = id
          .split('_')[0]
          .split(',')
          .map((a) => Number(a) * 24);
        if (localZone(c, { x, z })) {
          s.queue.push(id);
          break;
        }
        c.damage.splice(n, 1);
        budget--;
      }
    }
  }
}
export const delay = { atom: 3.25, nuke: 3.25, meteor: 0.76, tsunami: 1.95, aliens: 2.35 };
export function schedule(c, power, p) {
  if (c.arrivals.length >= 6) return false;
  c.arrivals.push({ power, x: p.x, z: p.z, y: p.site?.h || 0, t: 0, delay: delay[power] });
  return true;
}
export function advance(c, dt, impact) {
  if (!dt || !c.arrivals.length) return;
  const ready = [];
  for (const a of c.arrivals) {
    a.t += dt;
    if (a.t >= a.delay) ready.push(a);
  }
  c.arrivals = c.arrivals.filter((a) => a.t < a.delay);
  for (const a of ready) impact(c, a.power, a);
}
export function affect(c, land, power, p, radius) {
  const restore = power === 'restore',
    changed = new Set(),
    hit = [];
  const inside = (a) =>
    power === 'tsunami'
      ? Math.abs(a.x - p.x) < radius && Math.abs(a.z - p.z) < radius * 0.75
      : distance(a, p) <= radius;
  for (let a of land.sites.values()) {
    if (land.damaged.has(a.id) !== restore || !inside(a)) continue;
    if (restore) land.damaged.delete(a.id);
    else land.damaged.add(a.id);
    changed.add(a.key);
    hit.push(a);
  }
  let altered = false;
  if (restore) {
    const prev = c.zones.length;
    c.zones = c.zones.filter((z) => distance(z, p) > radius + z.r * 0.6);
    altered = prev !== c.zones.length;
  } else {
    for (const s of c.settlements)
      if (inside(s)) {
        const before = s.pop;
        s.pop = Math.floor(s.pop * (power === 'nuke' ? 0 : 0.29));
        s.age = 0;
        altered = true;
        c.pop = Math.max(0, c.pop - (before - s.pop));
        const plot = land.plots.get(s.id);
        if (plot && plot.buildings.length && plot.buildings.every((b) => land.damaged.has(b.id)))
          s.frontier = true;
        if (s.pop > 0 && plot)
          for (const b of plot.buildings)
            if (land.damaged.has(b.id) && !s.queue.includes(b.id)) s.queue.push(b.id);
        const key = land.plots.get(s.id)?.key;
        if (key) changed.add(key);
      }
    c.settlements = c.settlements.filter((s) => s.pop > 0);
    c.tech = Math.max(0, c.tech - Math.min(13, hit.length * 0.18));
    const radio = power === 'atom' || power === 'nuke';
    if (radio || power === 'aliens') {
      const days = power === 'nuke' ? 24 : power === 'atom' ? 14 : 10;
      c.zones.push({ x: p.x, z: p.z, kind: radio ? 'radiation' : 'aliens', days, total: days, r: radius });
      if (c.zones.length > 14) c.zones.shift();
    }
  }
  c.damage = [...land.damaged];
  return { hit, changed, altered };
}
