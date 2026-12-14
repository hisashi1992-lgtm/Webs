// Fast structural checks for the real Three.js city meshes. Does not need WebGL.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gpuCity } from '../gpu.js';
import { caldera, vents } from '../terrain.js';
import { preloadSurfaces, surfaces, wallIndex } from '../surfaces.js';
import { building } from '../architecture.js';
import { rand } from '../world.js';
globalThis.Image = class {
  set src(path) {
    const file = fs.readFileSync(new URL('../' + path, import.meta.url));
    assert.equal(file.toString('ascii', 8, 12), 'WEBP');
    this.onload();
  }
};
await preloadSurfaces();
assert.equal(Object.keys(surfaces).length, 11);
for (const args of [[], [24, 6, true], [56, 10]]) {
  const { vertices, faces, uv } = caldera(...args);
  assert(vertices.flat().every(Number.isFinite));
  assert.equal(vertices.length, uv.length);
  assert(uv.flat().every((n) => n >= 0 && n <= 1));
  for (const tri of faces) {
    assert(tri.every((n) => n >= 0 && n < vertices.length));
    const [a, b, c] = tri.map((i) => vertices[i]);
    const normalY = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
    assert(normalY > 0);
  }
}
const dice = rand(2016),
  styles = new Set();
const gpu = gpuCity({ water: '#999999', ground: {} });
let draws = 0;
for (let i = 0; i < 164; i++) {
  const site = { h: 5 + 35 * dice(), w: 6, d: 6, type: i % 5 ? 'tower' : 'house', roof: dice() };
  const parts = [];
  building(
    site,
    (kind, w, d, h, color, y = 0, x = 0, z = 0, tag = '') => {
      assert(w > 0 && h > 0 && d > 0);
      const p = { kind, w, h, d, color, x, y, z, tag };
      if (kind === 'glass') styles.add(wallIndex(p));
      parts.push(p);
    },
    { id: ['my', 'hk', 'uk'][i % 3], tech: 38 },
    0,
  );
  const group = gpu.add([...parts, ...vents({ cones: [{ x: 42, z: 3 }] })]);
  for (const mesh of group.children) {
    assert(mesh.instanceMatrix.array.every(Number.isFinite));
    assert(mesh.geometry.attributes.position.array.every(Number.isFinite));
    assert(mesh.instanceColor.array.every(Number.isFinite));
    draws++;
  }
  gpu.drop(group);
}
assert(styles.size >= 14 && Math.max(...styles) < 16);
gpu.dispose();
console.log('Surface files, orientation and finite geometry passed.', {
  styles: styles.size,
  batches: draws,
});
