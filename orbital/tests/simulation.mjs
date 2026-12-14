import { nations, world, beginWar, nextDay, strike } from '../world.js';
import { landscape, describeChunk } from '../districts.js';
import { gpuCity } from '../gpu.js';
import { buildCity } from '../city.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const grad = { addColorStop() {} };
const context = new Proxy({}, { get: (o, k) => o[k] || (() => grad) });
const elem = () => ({ style: {}, after() {}, getContext: () => context, remove() {} });
globalThis.document = { createElement: elem, getElementById: elem };
globalThis.innerWidth = 1365;
globalThis.innerHeight = 930;
globalThis.devicePixelRatio = 1;
let low = 0,
  high = 0,
  lots = 0;
for (let c of nations) {
  let land = landscape(c);
  assert(land.sites.size > 300);
  assert(land.plots.get('0,0').buildings.length > 0);
  lots += land.sites.size;
  let b = land.buckets.get('0,0');
  let p = describeChunk(b, 0, land);
  for (let a of [...land.buckets.values()].flatMap((o) => describeChunk(o, 0, land))) {
    assert(Number.isFinite(a.w + a.h + a.x + a.y + a.z + a.d));
    assert(a.color);
  }
  high += p.length;
  low += describeChunk(b, 2, land).length;
  let gpu = gpuCity(land),
    group = gpu.add(p);
  assert(group.children.some((c) => c.isInstancedMesh));
  gpu.drop(group);
  gpu.dispose();
  assert(fs.existsSync('flags/' + c.id + '.svg'));
}
console.log({ cities: nations.length, lots, high, low });
assert(low < high);
let city = buildCity(nations[0], console.log),
  n,
  instancing = [],
  state = { z: 0.825, power: 'inspect' };
let renderer = {
  render(sc, cam) {
    let draws = 0,
      total = 0;
    sc.traverse((m) => {
      if (m.isInstancedMesh) {
        total += m.count;
        draws++;
        assert(m.count <= m.instanceMatrix.count);
        let shader = { vertexShader: '#include <begin_vertex>', fragmentShader: '#include <color_fragment>' };
        m.material.onBeforeCompile(shader);
        if (shader.vertexShader.includes('facade')) assert(shader.fragmentShader.includes('facade'));
      }
    });
    instancing.push({ draws, total });
  },
};
for (let i = 0; i < 6; i++) city.draw(renderer, state, 0.03, 0.03);
let p = city.pick(654, 392);
console.log(city.inspect(p));
assert(p.site.type === 'twin');
n = city.act('twister', p);
assert(n >= 2);
assert(city.act('restore', p) === n);
for (let power of ['volcano', 'meteor', 'storm', 'invasion', 'restore']) {
  city.act(power, p);
  city.draw(renderer, state, 0.12, 0.12);
}
city.pan(620, 190);
city.rotate(0.83, 0.12);
state.z = 1.11;
city.draw(renderer, state, 0.12, 0.12);
city.dispose();
console.log('instancing near / zoomed', instancing[5], instancing.at(-1));
assert.equal(strike(nations[0], 'twister', 0), 0);
assert(beginWar(nations[2], nations[0]));
for (let i = 0; i < 8; i++) nextDay(() => {});
assert.equal(nations[0].owner, 'jp');
let conquests = 0;
for (let i = 0; i < 720; i++) {
  nextDay((a, k) => {
    if (k === 'conquered') conquests++;
  });
  for (let c of nations) {
    assert(c.pop > 0 && c.control >= 0 && c.control <= 100 && c.smog >= 0 && c.smog <= 100);
  }
}
console.log('days', world.day, 'conquests', conquests);
assert(conquests > 0);

// Exercise the same gesture recognizer and projection used by the game canvas.
const { cityDoubleTap } = await import('../gestures.js');
const { load, save } = await import('../world.js');
const place = nations[0],
  savedStorage = new Map();
globalThis.localStorage = {
  getItem: (key) => savedStorage.get(key),
  setItem: (key, value) => savedStorage.set(key, value),
};
savedStorage.set(
  'orbital.world.v1',
  JSON.stringify({
    world: { day: 50, events: [], wars: [] },
    nations: nations.slice(0, 27).map(({ settlements, rebuilding, ...old }) => old),
    current: 'my',
  }),
);
assert.equal(load().id, 'my');
assert.equal(world.day, 50);
let cameraPosition, trafficSnapshot;
const observer = {
  render(scene, camera) {
    cameraPosition = camera.position.clone();
    trafficSnapshot = scene.children.find((m) => m.isInstancedMesh && m.name === 'traffic-and-pedestrians');
  },
};
const blockMap = landscape(place);
const empty = [...blockMap.plots.values()].find((p) => !p.hill && !p.buildings.length);
const damaged = [...blockMap.plots.values()].find((p) => p.buildings.length === 4);
place.damage = damaged.buildings.map((b) => b.id);
city = buildCity(place, console.log);
state.z = 0.825;
const draw = () => city.draw(observer, state, 0.12, 0.12);
draw();
const initial = cameraPosition.clone();
for (let i = 0; i < 4; i++) {
  city.rotate(Math.PI / 2, 0);
  draw();
  if (i < 3) assert(cameraPosition.distanceTo(initial) > 100);
}
assert(cameraPosition.distanceTo(initial) < 1e-8);
for (const pointerType of ['mouse', 'touch']) {
  city.recenter();
  state.z = 0.825;
  draw();
  const gesture = cityDoubleTap();
  const event = { pointerType, clientX: 654, clientY: 392 };
  assert.equal(gesture(city, event, 100), false);
  assert.equal(gesture(city, event, 320), true);
  city.street(city.pick(event.clientX, event.clientY));
  state.z = 1.375;
  for (let j = 0; j < 12; j++) draw();
  assert(trafficSnapshot.count >= 28);
  const matrices = trafficSnapshot.instanceMatrix.array.slice(0, trafficSnapshot.count * 16);
  draw();
  assert(matrices.some((v, i) => v !== trafficSnapshot.instanceMatrix.array[i]));
}

assert.equal(city.addPeople(empty, 'local').pop, 5);
assert.match(city.inspect(empty).name, /Camp/);
assert.equal(city.addPeople(empty, 'local').pop, 10);
assert.match(city.inspect(empty).name, /Timber/);
assert.equal(city.addPeople(damaged, 'local').pop, 5);
assert.equal(place.damage.length, 4);
for (let day = 1; day <= 20; day++) {
  nextDay(() => {});
  city.onDay();
  draw();
  if (day === 6) assert.match(city.inspect(empty).name, /Market/);
}
assert.equal(place.damage.length, 0);
assert.match(city.inspect(empty).name, /Cyberpunk/);
save(place);
place.settlements = [];
load();
assert.equal(place.settlements[0].id, empty.id);
city.dispose();
console.log(
  'PASS: 360° orbit, mouse/touch street zoom, moving instances, village growth, multi-day recovery, V1 migration and reload',
);
