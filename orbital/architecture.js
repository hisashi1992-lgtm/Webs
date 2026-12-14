// Individual constructions retain the original plot IDs and picking volumes.
// The outer envelope can be iron, curtain wall, masonry or a residential tower.
import { rand } from './world.js';
export function building(a, f, city, lod) {
  const r = rand(Math.round(a.roof * 2147483647)),
    tall = a.type === 'tower',
    h = a.h;
  const urban = city.tech >= 17,
    neon = city.tech >= 34 && (tall || a.roof > 0.6);
  const east = ['hk', 'mo', 'tw', 'cn', 'sg', 'jp', 'my', 'kr'].includes(city.id);
  const old = city.style === 'old';
  const pool = tall
    ? old
      ? [2, 5, 7, 1, 4, 10, 7]
      : east
        ? [0, 4, 9, 1, 6, 8, 3, 9, 0, 11, 8, 4]
        : [1, 3, 2, 4, 6, 9, 0, 10, 5, 4, 0]
    : old
      ? [2, 7, 5, 7, 10]
      : [2, 3, 5, 7, 8, 10, 11];
  const wall = pool[Math.floor(r() * pool.length)];
  const stone = [2, 5, 7, 10, 11].includes(wall);
  const cap = stone ? '#b5afa3' : r() > 0.46 ? '#a7adae' : '#838b8d',
    metal = stone ? '#d3cbbd' : '#c1c7c8';
  const frame = wall === 4 || wall === 9 ? '#556068' : '#acada9';
  const glazing = stone ? '#948d7f' : '#647984';
  const box = (w, d, h, c, y = 0, x = 0, z = 0) => f('box', w, d, h, c, y, x, z);
  const clad = (w, d, h, y, idx, x = 0, z = 0) => f('glass', w, d, h, glazing, y, x, z, 'wall' + idx);
  let w = a.w,
    d = a.d;
  const oldRoof = !tall && old && a.roof < 0.58;
  const profile = r(),
    crown = tall && h > 16 && profile < 0.45,
    ledge = tall && h > 10 && profile > 0.83;
  const lobby = !lod && h > 4 ? Math.min(1.58, h * 0.29) : 0;
  const base = tall && h > 9 ? 1.78 + r() * 1.8 : 0;
  if (lobby) {
    clad(w * 0.967, d * 0.967, lobby, 0, 12 + Math.floor(r() * 3));
    box(w + 0.18, d + 0.18, 0.09, frame, lobby - 0.07);
    const storefront = r() > 0.4;
    if (storefront) {
      box(w * 0.57, 0.54, 0.08, '#899195', lobby - 0.31, 0, d / 2 + 0.13);
      for (const u of [-1, 1]) box(0.082, 0.092, lobby - 0.35, '#646669', 0, u * w * 0.26, d / 2 + 0.32);
    }
  }
  if (base > 0) {
    clad(w, d, base - lobby, lobby, stone ? 5 : 1);
    box(w + 0.04, d + 0.04, 0.13, metal, base - 0.04);
    w *= 0.74 + r() * 0.18;
    d *= 0.74 + r() * 0.18;
  }
  const y0 = Math.max(base, lobby);
  const cut = crown ? Math.min(5, h * 0.22) : 0;
  clad(w, d, h - y0 - cut, y0, wall);
  if (!lod && h > 9) {
    const rib = (width, c, x) => {
      for (const side of [-1, 1]) f('box', width, 0.112, h - y0 - cut, c, y0, x, side * d * 0.5, 'rib');
    };
    if (profile < 0.25 || profile > 0.73) {
      for (const side of [-1, 1]) rib(Math.max(0.115, w * 0.031), metal, (w / 2 - 0.09) * side);
    } else if (profile < 0.54) {
      const layers = Math.min(6, Math.floor(w * 0.97));
      for (let n = 1; n < layers; n++) rib(0.082, frame, w * (n / layers - 0.5));
    } else if (!stone) {
      rib(w * 0.09, frame, w * 0.25);
    }
    if (ledge)
      for (let n = 1; n <= 3; n++)
        f('box', w + 0.1, d + 0.1, 0.152, frame, y0 + ((h - y0) * n) / 4, 0, 0, 'band');
  }
  if (crown) {
    box(w + 0.06, d + 0.06, 0.13, cap, h - cut);
    w *= 0.78;
    d *= 0.77;
    clad(w, d, cut, h - cut, wall);
    if (!lod) f('box', w + 0.055, d + 0.055, 0.085, metal, h - 0.65, 0, 0, 'band');
  }
  if (neon && lod !== 2) {
    // Thin LED accents on selected mullions retain the underlying structure.
    const c = ['#69dbe9', '#8fe4db', '#f5a388', '#c1b7fc', '#fc90bf'][Math.floor(r() * 5)];
    if (a.roof > 0.34) f('neon', w + 0.08, d + 0.08, 0.092, c, h - 0.19);
    if (tall && a.roof < 0.62) {
      f('neon', 0.087, 0.097, h * 0.7, c, h * 0.23, w * 0.493, d * 0.5);
      if (!lod) f('neon', w * 0.32, 0.07, 0.14, c, h * 0.65, w * 0.28, d * 0.503);
    }
  }
  if (lod === 2) return;
  if (oldRoof) {
    f('pyramid', w + 0.11, d + 0.11, 0.9, a.roof > 0.25 ? '#765748' : '#636563', h);
    return;
  }
  f('roof', w + 0.084, d + 0.084, 0.14, cap, h);
  if (lod) return;
  const core = w * (0.26 + r() * 0.25),
    coreD = d * (0.28 + r() * 0.17),
    coreH = 0.39 + r() * 0.88;
  const x0 = -0.15 * w,
    z0 = -0.17 * d;
  box(core, coreD, coreH, cap, h + 0.145, x0, z0);
  box(core + 0.04, coreD + 0.04, 0.055, metal, h + coreH + 0.145, x0, z0);
  if (tall) {
    const plantH = 0.26 + r() * 0.53;
    for (let j = 0; j < 3; j++)
      box(w * 0.14, d * 0.18, plantH, '#898e8b', h + 0.15, w * (j * 0.159 - 0.26), d * 0.25);
    if (h > 17 && a.roof < 0.33) {
      box(0.09, 0.09, 2.95, '#707578', h + 0.2, x0, z0);
      box(0.036, 0.036, 1.1, '#d4ccc4', h + 3, x0, z0);
    }
  }
  if (urban && a.roof > 0.6) box(w * 0.155, d * 0.4, 0.27, '#43545b', h + 0.16, w * 0.33, -d * 0.18);
}
