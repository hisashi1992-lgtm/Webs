// One batch of local materials, shared by every city and both rendering paths.
export const surfaces = {};
let pending;
export function preloadSurfaces() {
  if (typeof Image === 'undefined') return Promise.resolve();
  return (pending ??= Promise.all(
    [
      'canopy',
      'crater',
      'park',
      'ridge',
      'rubble',
      'field',
      'mechanical',
      'sea',
      'streets',
      'vapour',
      'walls',
    ].map(
      (name) =>
        new Promise((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            surfaces[name] = img;
            resolve();
          };
          img.onerror = () => resolve();
          img.src = './surfaces/' + name + '.webp';
        }),
    ),
  ));
}
export function wallIndex(p) {
  if (p.tag?.startsWith('wall')) return Number(p.tag.slice(4));
  if (p.unit) return p.h > 10 ? 4 : 5;
  if (p.kind === 'round') return 1;
  return 0;
}
export function treeType(p) {
  return Math.floor(Math.abs(p.x * 7 + p.z * 17)) % 4;
}
