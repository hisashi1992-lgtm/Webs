import { vents } from './terrain.js';
import { walkers, communities } from './walkers.js';
import {
  thresholds,
  hasHomes,
  stage,
  eras,
  block,
  localZone,
  localCommunity,
  plant,
  affect,
  districtEra,
} from './life.js';
import { clamp, radii, rand } from './world.js';
import { landscape, describeChunk, chunkSize, tile } from './districts.js';
import { gpuCity } from './gpu.js';
import { paintCity } from './canvas-city.js';
import { createFX } from './effects.js';
export function buildCity(country, toast) {
  const land = landscape(country),
    chunks = new Map(),
    effects = createFX(country);
  const start = 0.53,
    v = { X: 0, Z: 0, focus: 9, angle: start, pitch: 0.495 };
  v.sx = (x, z) => v.W / 2 + ((x - v.X) * v.cos - (z - v.Z) * v.sin) * v.scale;
  v.sy = (x, z, y = 0) =>
    v.H / 2 + ((x - v.X) * v.sin * v.sp + (z - v.Z) * v.cos * v.sp + (v.focus - y) * v.cp) * v.scale;
  let gpu,
    cpu,
    revision = 0,
    simTime = 0,
    marker,
    markedUntil = 0,
    preview,
    first = true;
  let crowd = [],
    to = null,
    modelDay = '',
    streetKey = '';
  function fly(x, z, level = 0) {
    to = { x: clamp(x, -194, 194), z: clamp(z, -194, 194) };
    if (level) {
      v.pitch = 0.394;
      v.angle = 0.32;
    }
    preview = null;
  }
  function street(p) {
    const pt = p || { x: v.X, z: v.Z };
    let plot = pt.site?.p || land.plots.get(block(pt.x, pt.z)) || land.plots.get('0,0');
    const town = localCommunity(country, pt),
      goal = localZone(country, pt) || town;
    if (goal) fly(goal.x, goal.z + (goal === town && !hasHomes(town, plot, land.damaged) ? 10.4 : 0), 1);
    else if (plot.wild || plot.hill) fly(plot.x, plot.z, 1);
    else fly(plot.x + clamp(pt.x - plot.x, -9, 9), plot.z + 10.65, 1);
  }
  function stale(key) {
    const ch = chunks.get(key);
    if (ch) ch.stale = true;
  }
  const models = new Map();
  function onDay() {
    const era = districtEra(country);
    if (modelDay !== era) {
      for (let ch of chunks.values()) ch.stale = true;
      modelDay = era;
    }
    const damage = new Set(country.damage);
    for (let id of land.damaged) if (!damage.has(id)) stale(land.sites.get(id)?.key);
    for (let id of damage) if (!land.damaged.has(id)) stale(land.sites.get(id)?.key);
    land.damaged = damage;
    for (const s of country.settlements) {
      const model = stage(s) + '-' + (stage(s) === 1 ? Math.min(4, Math.floor(s.pop / 4)) : 0);
      if (models.get(s.id) !== model) {
        stale(land.plots.get(s.id)?.key);
        models.set(s.id, model);
      }
    }
  }
  onDay();
  function addPeople(p, style) {
    const plot = p.site?.p || land.plots.get(block(p.x, p.z));
    if (!plot || plot.hill) {
      toast('Choose level ground or a damaged block');
      return;
    }
    if (country.cones.some((cone) => Math.hypot(cone.x - plot.x, cone.z - plot.z) < 11)) {
      toast('Use Restore to clear the volcano first');
      return;
    }
    const s = plant(country, plot, style);
    stale(plot.key);
    effects.trigger('people', s, []);
    return s;
  }
  const rng = rand(land.seed + 27),
    traffic = [],
    travellers = [];
  for (let i = 0; i < 225; i++) {
    travellers.push({
      k: Math.round(rng() * 10) - 5,
      dir: i % 2 ? 1 : -1,
      axis: rng() > 0.5,
      offset: rng() * 310,
      speed: 4 + rng() * 6,
      color: [
        '#d9dbd8',
        '#313941',
        '#9b3431',
        '#38526a',
        '#a7a8a5',
        '#45474a',
        '#e0dfdb',
        '#bd9947',
        '#e4e3de',
        '#747a7f',
      ][i % 10],
    });
  }
  function moveTraffic() {
    traffic.length = 0;
    for (let c of travellers) {
      let t = (((simTime * c.speed + c.offset) % 310) - 155) * c.dir;
      let road = c.k * 24 + 12 + c.dir * 0.8;
      let x = c.axis ? t : road,
        z = c.axis ? road : t;
      if (
        !land.isLand(Math.round(x / tile), Math.round(z / tile)) &&
        !(c.axis && land.bridges.some((b) => Math.abs(z - b.z) < 2 && x >= b.start && x <= b.end))
      )
        continue;
      const plot = land.plots.get(block(x, z));
      if (plot?.wild || plot?.hill || localZone(country, { x, z })) continue;
      if (Math.abs(v.sx(x, z) - v.W / 2) > v.W / 2 + 8 || Math.abs(v.sy(x, z) - v.H / 2) > v.H / 2 + 8)
        continue;
      if (country.cones.some((c) => Math.hypot(x - c.x, z - c.z) < 18)) continue;
      const along = c.axis;
      const body = { x, z };
      function part(u, l, y, w, d, h, color, kind = 'box') {
        traffic.push({
          body,
          x: x + (along ? u : l) * c.dir,
          z: z + (along ? l : u) * c.dir,
          w: along ? w : d,
          d: along ? d : w,
          y,
          h,
          color,
          kind,
          yaw: kind === 'wheel' && along ? Math.PI / 2 : 0,
        });
      }
      part(0, 0, 0.007, 1.94, 0.95, 0.001, '#eeeae6', 'shadow');
      part(0, 0, 0.106, 1.68, 0.704, 0.232, c.color);
      part(-0.061, 0, 0.33, 1.03, 0.622, 0.194, '#34424c');
      if (!v.street) continue;
      part(-0.064, 0, 0.524, 0.768, 0.621, 0.042, c.color);
      part(-0.076, 0, 0.397, 0.918, 0.633, 0.096, '#3b4c54');
      part(0, 0, 0.108, 1.76, 0.684, 0.087, '#303438');
      part(0.835, 0, 0.182, 0.03, 0.32, 0.089, '#252829');
      for (let side of [-1, 1]) {
        part(0.84, 0.245 * side, 0.235, 0.026, 0.148, 0.069, '#eeeedd');
        part(-0.835, 0.238 * side, 0.24, 0.029, 0.176, 0.085, '#bc392c');
        part(0.28, side * 0.369, 0.366, 0.104, 0.067, 0.053, c.color);
        part(-0.1, side * 0.318, 0.33, 0.048, 0.032, 0.18, '#1e2227');
        for (let u of [-0.539, 0.539]) {
          part(u, 0.335 * side, 0.013, 0.271, 0.103, 0.271, '#202225', 'wheel');
          part(u, 0.391 * side, 0.066, 0.167, 0.015, 0.167, '#979b99', 'wheel');
        }
      }
    }
    crowd = walkers(v, land, simTime, traffic);
  }
  function drop(chunk) {
    if (chunk.group) gpu.drop(chunk.group);
    chunks.delete(chunk.key);
    revision++;
  }
  function stream() {
    const needed = [],
      active = new Set(),
      range = chunkSize * v.scale * 0.74;
    for (let bucket of land.buckets.values()) {
      let dx = v.sx(bucket.x, bucket.z) - v.W * 0.5,
        dz = v.sy(bucket.x, bucket.z) - v.H * 0.5;
      if (v.street && Math.hypot(bucket.x - v.X, bucket.z - v.Z) > 94) continue;
      if (Math.abs(dx) > v.W / 2 + range || dz > v.H / 2 + range + 55 * v.scale || dz < -v.H / 2 - range)
        continue;
      const dist = Math.hypot(bucket.x - v.X, bucket.z - v.Z);
      let level = dist > 165 || v.scale < 2.3 ? 2 : dist > 86 || v.scale < 3.6 ? 1 : 0;
      if (!bucket.x && !bucket.z) level = Math.min(1, level);
      active.add(bucket.key);
      let chunk = chunks.get(bucket.key);
      if (!chunk || chunk.stale || level !== chunk.level || chunk.view !== streetKey)
        needed.push({ bucket, level, dist, chunk });
    }
    for (let chunk of chunks.values()) if (!active.has(chunk.key)) drop(chunk);
    needed.sort((a, b) => a.dist - b.dist);
    let budget = first ? 9 : 4;
    for (let { bucket, level, chunk } of needed) {
      if (budget-- <= 0) break;
      // Reuse the source geometry while moving the street cutaway. Only rebuild GPU
      // batches when the visible subset actually changes.
      const reuse = chunk && !chunk.stale && level === chunk.level;
      const source = reuse ? chunk.source : describeChunk(bucket, level, land);
      let parts = source;
      if (v.street) {
        parts = parts.filter((p) => {
          let a = p.unit || (p.id && land.sites.get(p.id));
          let x = (a || p).x - v.X,
            z = (a || p).z - v.Z;
          return (
            (x * v.sin + z * v.cos < 4.4 || (!a && p.h < 3 && p.tag !== 'tree' && p.kind !== 'tree')) &&
            Math.hypot(x, z) < 50
          );
        });
      }
      if (reuse && parts.length === chunk.parts.length && parts.every((p, i) => p === chunk.parts[i])) {
        chunk.view = streetKey;
        continue;
      }
      if (chunk) drop(chunk);
      const homes = [...new Set(parts.filter((p) => p.unit).map((p) => p.unit))];
      const platforms = parts.filter((p) => p.tag === 'ground');
      chunks.set(bucket.key, {
        parts,
        level,
        source,
        homes,
        platforms,
        view: streetKey,
        key: bucket.key,
        group: gpu?.add(parts),
      });
      revision++;
    }
    first = false;
  }
  let ventKey = '',
    ventGroup;
  function draw(renderer, state, dt, real) {
    const signature = country.cones.map((p) => p.x + ',' + p.z).join('|');
    const dirty = ventKey !== signature;
    ventKey = signature;
    if (!cpu && !gpu) {
      if (renderer.ctx) cpu = paintCity();
      else gpu = gpuCity(land);
    }
    const W = (v.W = innerWidth),
      H = (v.H = innerHeight);
    simTime += dt;
    let zoom = state.z;
    if (to) {
      const k = 1 - Math.exp(-real * 7);
      v.X += (to.x - v.X) * k;
      v.Z += (to.z - v.Z) * k;
      if (Math.abs(v.X - to.x) + Math.abs(v.Z - to.z) < 0.035) {
        v.X = to.x;
        v.Z = to.z;
        to = null;
      }
    }
    v.street = zoom > 1.205;
    const key = v.street
      ? [Math.round(v.angle * 18), Math.round(v.X * 1.6), Math.round(v.Z * 1.6)].join()
      : 'wide';
    streetKey = key;
    v.scale = Math.min(H / 109, W / 78) * Math.exp((zoom - 0.825) * 4.24);
    v.focus = clamp(13.3 + (zoom - 0.825) * -30, 2, 15);
    // Leave headroom under the two compact camera toolbars.
    const overhead = H < 490 ? 91 : W < 690 ? 217 : 135;
    const framed = Math.max(0, (overhead - H * 0.5) / Math.min(H / 109, W / 78) + 39);
    v.focus += Math.min(12, framed) * clamp((1.055 - zoom) / 0.23);
    if (zoom > 1.13) {
      let f = clamp((zoom - 1.13) / 0.245);
      v.scale *= 1 + (0.125 + 0.35 * clamp(1 - W / H)) * f;
      v.focus += (0.44 - v.focus) * f;
    }
    let angle = clamp(v.pitch + Math.max(0, 0.825 - zoom) * 2.22, 0.32, 1.39);
    v.cos = Math.cos(v.angle);
    v.sin = Math.sin(v.angle);
    v.sp = Math.sin(angle);
    v.cp = Math.cos(angle);
    if (dirty) {
      if (ventGroup) gpu.drop(ventGroup);
      ventGroup = gpu && signature ? gpu.add(vents(country)) : null;
      revision++;
    }
    stream();
    moveTraffic();
    if (gpu) gpu.draw(renderer, v, traffic, revision);
    else cpu(renderer, v, land, chunks, revision, traffic);
    effects.draw(
      v,
      dt,
      state.power === preview?.power ? preview : null,
      markedUntil > simTime ? marker : null,
    );
  }
  function recenter() {
    to = null;
    v.X = v.Z = 0;
    v.angle = start;
    v.pitch = 0.495;
    preview = null;
  }
  function pan(dx, dy) {
    to = null;
    v.X = clamp(v.X - (dx * v.cos + (dy * v.sin) / v.sp) / v.scale, -191, 191);
    v.Z = clamp(v.Z - (-dx * v.sin + (dy * v.cos) / v.sp) / v.scale, -191, 191);
    preview = null;
  }
  function rotate(dx, dy) {
    v.angle += dx;
    v.pitch = clamp(v.pitch + dy, 0.34, 1.36);
    preview = null;
  }
  function pick(x, y, groundOnly = false) {
    let dx = (x - v.W / 2) / v.scale,
      dz = ((y - v.H / 2) / v.scale - v.focus * v.cp) / v.sp;
    let px = v.X + v.cos * dx + v.sin * dz,
      pz = v.Z - v.sin * dx + v.cos * dz;
    if (Math.abs(px) > 258 || Math.abs(pz) > 258) return;
    // Find the closest visible roof or wall along the orthographic picking ray.
    let best = 0,
      site;
    const rx = (v.sin * v.cp) / v.sp,
      rz = (v.cos * v.cp) / v.sp;
    if (v.street && !groundOnly) {
      let who = crowd.find((a) => Math.hypot(v.sx(a.x, a.z) - x, v.sy(a.x, a.z, 0.365) - y) < v.scale * 0.42);
      if (who) return { ...who, walker: who };
    }
    if (!groundOnly) {
      for (const ch of chunks.values()) {
        for (const house of ch.homes) testHit(house);
        for (const plot of land.buckets.get(ch.key).plots) {
          if (hasHomes(localCommunity(country, plot), plot, land.damaged)) continue;
          for (const a of plot.buildings) if (!land.damaged.has(a.id)) testHit(a);
        }
      }
    }
    function testHit(a) {
      if (
        v.street &&
        ((a.x - v.X) * v.sin + (a.z - v.Z) * v.cos > 4.4 || Math.hypot(a.x - v.X, a.z - v.Z) >= 50)
      )
        return;
      let tx1 = (a.x - a.w / 2 - px) / (rx || 1e-8),
        tx2 = (a.x + a.w / 2 - px) / (rx || 1e-8),
        tz1 = (a.z - a.d / 2 - pz) / (rz || 1e-8),
        tz2 = (a.z + a.d / 2 - pz) / (rz || 1e-8);
      let start = Math.max(0, Math.min(tx1, tx2), Math.min(tz1, tz2)),
        end = Math.min(a.h, Math.max(tx1, tx2), Math.max(tz1, tz2));
      if (end >= start && end > best) {
        best = end;
        site = a;
      }
    }
    if (site) return { x: site.x, z: site.z, site };
    return { x: px, z: pz };
  }
  function hover(power, x, y) {
    let p = pick(x, y, power === 'restore' || power === 'people');
    preview = p ? { ...p, power } : null;
  }
  function mark(p) {
    marker = p;
    markedUntil = simTime + 3.5;
  }
  function inspect(p) {
    let plot = p.site?.p || land.plots.get(Math.round(p.x / tile) + ',' + Math.round(p.z / tile));
    if (!plot) return { name: 'Waterfront', desc: 'Open water · 0 residents' };
    let area = localZone(country, p),
      town = localCommunity(country, p);
    if (p.walker)
      return {
        name: communities[p.style] || { aliens: 'Alien visitor', radiation: 'Mutant' }[p.style] || 'Resident',
        desc:
          'Walking in ' +
          country.city +
          ' · ' +
          (area ? area.days + ' days of exposure left' : town ? eras[stage(town)] : 'Resident'),
      };
    if (town) {
      const era = stage(town);
      const next = era < 4 ? ' · ' + eras[era + 1] + ' at ' + thresholds[era] : '';
      const progress = area
        ? ' · Growth slowed'
        : town.queue.length
          ? ' · Repairs left ' + town.queue.length
          : next;
      return {
        name: eras[era] + ' · ' + communities[town.style],
        desc: town.pop + ' residents · Day ' + town.age + progress,
      };
    }
    if (plot.wild) return { name: 'Wildlands', desc: 'Empty land · Choose People to settle here' };
    let pop = plot.buildings.reduce((n, b) => n + (land.damaged.has(b.id) ? 0 : b.people), 0);
    let type =
      {
        twin: 'Petronas Twin Towers',
        palace: 'Harbour Palace',
        empire: 'Central Tower',
        dome: 'Garden dome',
        pyramid: 'Pyramid',
        needle: 'Observation tower',
        spire: 'City landmark',
        tower: 'Business district',
        house: 'Residential quarter',
      }[p.site?.type] || (plot.garden ? 'City gardens' : plot.hill ? 'Mountain park' : 'City block');
    return {
      name: p.site?.label || type,
      desc:
        Math.round((pop * country.pop) / country.base).toLocaleString('en-US') +
        ' people in this block · ' +
        plot.buildings.filter((b) => !land.damaged.has(b.id)).length +
        ' buildings',
    };
  }
  function act(power, p) {
    const { changed, hit, altered } = affect(country, land, power, p, radii[power]);
    if (
      power === 'restore' &&
      !hit.length &&
      !altered &&
      !country.owner &&
      !country.enemy &&
      !country.cones.some((c) => Math.hypot(c.x - p.x, c.z - p.z) <= radii.restore)
    ) {
      toast('No damaged sites here');
      return -1;
    }
    for (const key of changed) stale(key);
    if (changed.size) first = true;
    if (
      power === 'restore' &&
      v.street &&
      hit.some((a) => Math.abs(a.x - v.X) < a.w / 2 + 1 && Math.abs(a.z - v.Z) < a.d / 2 + 1)
    )
      street(p);
    country.damage = [...land.damaged];
    preview = null;
    effects.trigger(power, p, hit);
    return hit.length;
  }
  function raid() {
    let p = { x: rng() * 62 - 31, z: rng() * 44 - 22 };
    act('invasion', p);
  }
  function dispose() {
    effects.dispose();
    gpu?.dispose();
    chunks.clear();
    land.ground.width = land.ground.height = 0;
  }
  return {
    draw,
    fly,
    street,
    addPeople,
    onDay,
    position: () => ({ x: v.X, z: v.Z }),
    heading: () => v.angle,
    recenter,
    pan,
    rotate,
    pick,
    hover,
    mark,
    inspect,
    act,
    raid,
    dispose,
    unmark() {
      marker = null;
      preview = null;
    },
  };
}
