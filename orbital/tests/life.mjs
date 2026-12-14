import assert from 'node:assert/strict';
import { nations, world, load, save, radii, findCountry } from '../world.js';
import { places, frontier } from '../places.js';
import { landscape, describeChunk } from '../districts.js';
import {
  stage,
  eras,
  plant,
  evolve,
  districtEra,
  block,
  affect,
  advance,
  schedule,
  delay,
} from '../life.js';
import { walkers } from '../walkers.js';
import { buildCity } from '../city.js';

const labels = new Set();
for (const c of nations) {
  const land = landscape(c, true);
  const expected = places[c.id].map(([name]) => name);
  const actual = [...new Set([...land.sites.values()].map((s) => s.label).filter(Boolean))];
  assert.deepEqual(actual, expected, c.city);
  actual.forEach((n) => labels.add(n));
  const wild = [...land.plots.values()].filter((p) => p.wild);
  assert.equal(wild.length, 9);
  assert(wild.every((p) => !p.hill && !p.buildings.length));
}
assert.equal(labels.size, 80);
console.log('Destinations', nations.length, 'Landmarks', labels.size);
let stored = JSON.stringify({
  current: 'us',
  world: { day: 83, events: [], wars: [] },
  nations: nations
    .slice(0, 27)
    .map(({ id }) => ({ id, pop: 88123, damage: ['0,0_0'] }))
    .reverse(),
});
globalThis.localStorage = {
  setItem: (k, v) => {
    stored = v;
  },
  getItem: () => stored,
};
const old = load();
assert.equal(world.day, 83);
assert.equal(old.id, 'us');
assert.equal(old.pop, 88123);
assert.equal(old.zones.length, 0);
assert.equal(findCountry('tw').pop, findCountry('tw').base);
const v2 = JSON.parse(stored);
v2.nations.push({
  id: 'tw',
  pop: 56239,
  settlements: [
    { plot: '-2,0', day: 69 },
    { plot: '-3,0', day: 81 },
    { plot: '-4,1', day: 77 },
  ],
  rebuilding: ['1,0'],
  damage: ['1,0_1', '1,0_2'],
});
v2.current = 'tw';
stored = JSON.stringify(v2);
const migrated = load();
assert.equal(migrated.id, 'tw');
assert.equal(migrated.pop, 56239);
assert.deepEqual(migrated.settlements.map(stage), [4, 1, 3]);
assert.equal(migrated.settlements[1].x, -72);
evolve(migrated, 84, () => {});
assert.deepEqual(migrated.damage, ['1,0_2']);
evolve(migrated, 85, () => {});
assert.equal(migrated.damage.length, 0);
assert.equal(migrated.rebuilding.length, 0);
console.log('29-city save recovered with legacy homes and pending repairs');
const c = findCountry('hk');
const downtown = { x: 0, z: 0 },
  land = landscape(c, true);
const center = land.plots.get('0,0'),
  site = center.buildings[0];
assert(schedule(c, 'nuke', { ...downtown, site }));
let hits = 0;
function impact(c, k, p) {
  hits++;
  const result = affect(c, land, k, p, radii[k]);
  assert(result.hit.length > 0);
}
advance(c, 0, impact);
assert.equal(c.arrivals[0].t, 0);
advance(c, 3.24, impact);
assert(!c.damage.length && !c.zones.length && !hits);
save(c);
c.arrivals = [];
assert.equal(load(), c);
assert.equal(c.arrivals.length, 1);
assert.equal(c.arrivals[0].y, site.h);
advance(c, 0.02, impact);
advance(c, 2, impact);
assert.equal(hits, 1);
assert(c.damage.includes(site.id));
assert.equal(c.zones[0].days, 24);
console.log('Old city saves and mid-flight reload passed');
const noLog = () => {};
const town = plant(c, center, 'clan');
const outpost = plant(c, land.plots.get(block(frontier.x, frontier.z)), 'east');
assert.equal(town.pop, 5);
assert.equal(outpost.pop, 5);
assert(town.queue.includes(site.id));
const view = {
  X: 0,
  Z: 0,
  street: true,
  scale: 40,
  sin: 0,
  cos: 1,
  W: 900,
  H: 900,
  sx(x) {
    return 450 + (x - this.X) * 40;
  },
  sy(x, z) {
    return 450 + (z - this.Z) * 40;
  },
};
const people = (time = 2) => walkers(view, land, time, []);
assert(people().some((w) => w.style === 'radiation'));
const before = people()[0];
assert.notEqual(before.x, people(3)[0].x);
let stages = new Set();
for (let day = 1; day <= 75; day++) {
  stages.add(eras[stage(outpost)]);
  evolve(c, day, noLog);
  if (day === 9) {
    assert(town.pop < outpost.pop);
    assert(c.damage.includes(site.id));
  }
  if (day === 24) assert(!c.zones.length);
}
assert.equal(districtEra(c), 'Cyberpunk');
assert(!c.damage.includes(site.id));
assert.deepEqual([...stages], eras);
assert.equal(stage(town), 4);
assert.equal(stage(outpost), 4);
assert(!people().some((w) => w.style === 'radiation'));
view.X = frontier.x;
view.Z = frontier.z;
assert(people().some((w) => w.style === 'east'));
save(c);
c.settlements = [];
assert.equal(load().settlements[1].pop, outpost.pop);
console.log('Offscreen reconstruction', [...stages].join(' → '));
const alien = findCountry('tw'),
  overseas = landscape(alien, true);
affect(alien, overseas, 'aliens', frontier, radii.aliens);
assert(walkers(view, overseas, 0, []).some((w) => w.style === 'aliens'));
assert(affect(alien, overseas, 'restore', frontier, radii.restore).altered);
assert(!alien.zones.length);
let my = findCountry('sg');
let sg = landscape(my, true);
const wild = sg.plots.get(block(frontier.x, frontier.z));
const base = my.pop;
plant(my, wild, 'south');
assert.equal(my.pop, base + 5);
affect(my, sg, 'nuke', frontier, radii.nuke);
assert.equal(my.pop, base);
assert(!my.settlements.length);
assert(affect(my, sg, 'restore', frontier, radii.restore).altered);
assert(!my.zones.length);
const grad = { addColorStop() {} };
const ctx = new Proxy(
  {},
  {
    get: (o, k) =>
      o[k] ||
      ((...args) => {
        for (const n of args) if (typeof n === 'number') assert(Number.isFinite(n), k + ' got ' + n);
        return grad;
      }),
  },
);
const elem = () => ({ style: {}, after() {}, getContext: () => ctx, remove() {} });
globalThis.document = { createElement: elem, getElementById: elem };
globalThis.innerWidth = 390;
globalThis.innerHeight = 844;
globalThis.devicePixelRatio = 1;
const landWithMeshes = landscape(c);
const parts = describeChunk(landWithMeshes.buckets.get('0,0'), 0, landWithMeshes);
assert(parts.some((p) => p.id === site.id));
assert(!parts.some((p) => p.unit?.p.id === '0,0'));
const area = landWithMeshes.plots.get(block(frontier.x, frontier.z));
assert(
  describeChunk(landWithMeshes.buckets.get(area.key), 0, landWithMeshes).some(
    (p) => p.kind === 'neon' && p.unit,
  ),
);
const city = buildCity(my, () => {});
const renderer = { ctx, getPixelRatio: () => 1 },
  state = { z: 0.825, power: 'inspect' };
const draw = () => city.draw(renderer, state, 0.07, 0.14);
draw();
draw();
const heading = city.heading();
for (let i = 0; i < 16; i++) {
  city.rotate(Math.PI / 8, 0);
  draw();
}
assert(Math.abs(city.heading() - heading - 2 * Math.PI) < 1e-6);
city.addPeople(frontier, 'clan');
city.street(frontier);
state.z = 1.375;
for (let i = 0; i < 14; i++) draw();
assert(Math.abs(city.position().x - frontier.x) < 0.1);
assert(city.inspect(frontier).name.includes('Barbarian'));
for (let i = 1; i < 27; i++) {
  evolve(my, i, noLog);
  city.onDay();
  draw();
}
assert(city.inspect(frontier).name.includes('Cyberpunk'));
for (const power of [...Object.keys(delay), 'twister', 'volcano', 'storm', 'quake', 'restore']) {
  if (delay[power]) {
    schedule(my, power, frontier);
    for (let i = 0; i <= 10; i++) {
      advance(my, delay[power] / 10 + 0.00001, (c, k, p) => city.act(k, p));
      draw();
    }
    assert(!my.arrivals.length);
  } else city.act(power, frontier);
  draw();
}
city.dispose();
console.log('Street zoom, full orbit, moving crowds, zone cleanup and effects passed');
