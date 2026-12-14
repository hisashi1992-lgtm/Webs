import { stage } from './life.js';
export function community(p, s, push) {
  const era = stage(s),
    x = p.x,
    z = p.z;
  let unit = null;
  const part = (kind, X, Z, w, d, h, c, y = 0, tag = '') =>
    push(kind, x + X, z + Z, w, d, h, c, y, tag, unit);
  const wood = '#876047',
    cream = '#cbc2af',
    slate = '#535a5e';
  if (era < 3) part('box', 0, 0, 17, 17, 0.014, era ? '#7c815e' : '#98896b', 0, 'ground');
  part('box', 0, 0, 1.6, 18, 0.022, era >= 3 ? slate : '#d7bb85', 0, 'ground');
  if (!era) {
    for (let i of [-1, 1]) {
      unit = { x: x + i * 3, z, w: 4.6, d: 4.6, h: 3, p };
      part('pyramid', i * 3, 0, 4.6, 4.6, 3, i > 0 ? '#b39e79' : '#956249', 0.021);
      part('box', i * 3, 1.46, 0.88, 0.22, 1.2, wood, 0.15);
    }
    unit = null;
    part('rock', 0, 3, 1.3, 1.3, 0.95, '#ff9343', 0.17);
    return;
  }
  let n = era === 1 ? Math.min(6, 2 + Math.floor(s.pop / 4)) : 6;
  for (let i = 0; i < n; i++) {
    const X = i % 2 ? 4.7 : -4.7,
      Z = Math.floor(i / 2) * 5.45 - 5.45;
    unit = { x: x + X, z: z + Z, p, w: 4.55, d: 3.85 };
    if (era <= 2) {
      const h = era === 1 ? 2.6 : 4.8 + (i % 3);
      unit.h = h + 1.8;
      part(era === 1 ? 'box' : 'glass', X, Z, 4.5, 3.8, h, era === 1 ? wood : cream, 0.021);
      if (era === 1)
        for (let l = 0; l < 5; l++) part('box', X, Z, 4.6, 3.89, 0.12, '#874925', 0.35 + l * 0.46);
      part('pyramid', X, Z, 5.45, 4.9, 1.8, era === 1 ? '#544137' : i % 2 ? '#875745' : slate, h + 0.021);
      part('box', X + 1.18, Z - 0.44, 0.39, 0.47, 1.55, '#7c7367', h - 0.02);
      part('box', X + 1.18, Z - 0.44, 0.48, 0.54, 0.11, '#524f49', h + 1.53);
      part('box', X, Z + 1.95, 0.97, 0.28, 1.52, '#5b3d31', 0.021);
      for (let m of [-1, 1]) part('box', X + m * 1.36, Z + 1.98, 0.7, 0.16, 0.78, '#66726c', 1.23);
    } else {
      let h = (i % 3 === 0 ? 21 : 12) + (i % 4) * 2.4 + (era === 4 ? 8 : 0);
      unit.h = h + 0.57;
      unit.w = 5.46;
      unit.d = 4.25;
      part('glass', X, Z, 5.46, 4.25, h, '#808e94', 0, 'wall' + [4, 9, 0, 3, 1, 8][i]);
      part('roof', X, Z, 5.59, 4.36, 0.2, '#a1aaa8', h);
      part('box', X - 0.9, Z - 0.4, 1.85, 1.6, 0.7, '#8b8c87', h + 0.2);
      part('box', X - 0.9, Z - 0.4, 2, 1.72, 0.1, '#b8b6b0', h + 0.9);
      if (era === 4)
        for (let j = 0; j < 4; j++)
          part('neon', X, Z, 5.54, 4.34, 0.09, i % 2 ? '#db8cae' : '#80ced1', 3 + j * 5);
    }
  }
}
