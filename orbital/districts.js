import { building } from './architecture.js';
import { surfaces as tex } from './surfaces.js';
import { preparePlaces, shape } from './places.js';
import { community } from './homes.js';
import { hasHomes } from './life.js';
import { rand, clamp } from './world.js';
export const tile = 24,
  extent = 276,
  chunkSize = 72;
const zone = (i, j) => i + ',' + j;
export function landscape(country, lightweight = false) {
  const seed = country.index * 27073 + 411,
    desert = country.style === 'desert',
    euro = country.style === 'old',
    lush = country.style === 'tropical';
  const land = new Set(),
    plots = new Map(),
    sites = new Map(),
    buckets = new Map();
  const water = '#546f78',
    park = desert ? '#a49b73' : '#758056';
  const coast = (j) =>
    2 + Math.floor(Math.sin(j * 0.69 + country.index * 0.46) * 1.44 + 0.45) - (j > 1 ? 1 : 0);
  const isLand = (i, j) => land.has(zone(i, j));
  const tall = ['#6a96ac', '#98bacc', '#6a8d9c', '#bfd3dc', '#548299', '#85acbf', '#92b2c2', '#5d889f'];
  const stone = desert
    ? ['#e8cb9e', '#e1d6bb', '#fce6c8', '#f2e8d7']
    : ['#eddfcf', '#e8ded6', '#bac9cc', '#dbd6c4', '#f1eddf', '#acbbc5', '#e6c5ac', '#e9e0d6'];
  for (let j = -11; j <= 11; j++)
    for (let i = -11; i <= 11; i++) {
      let shore = coast(j);
      if (i <= shore || i >= shore + (country.style === 'island' ? 6 : 4)) land.add(zone(i, j));
    }
  const r = rand(seed);
  for (let j = -11; j <= 11; j++)
    for (let i = -11; i <= 11; i++) {
      if (!isLand(i, j)) continue;
      let x = i * tile,
        z = j * tile,
        dist = Math.hypot(x, z),
        id = zone(i, j),
        key = zone(Math.floor((i + 1) / 3), Math.floor((j + 1) / 3));
      const garden = (i === 0 && j === 1) || (r() < 0.115 && dist > 25),
        hill = dist > 156 && r() < 0.68;
      let p = { i, j, x, z, key, garden, hill, buildings: [], trees: [], id };
      plots.set(id, p);
      if (!buckets.has(key))
        buckets.set(key, {
          x: Math.floor((i + 1) / 3) * 72,
          z: Math.floor((j + 1) / 3) * 72,
          plots: [],
          key,
        });
      buckets.get(key).plots.push(p);
      function lot(x, z, w, d, h, type = 'tower', color = tall[Math.floor(r() * tall.length)]) {
        let a = {
          x,
          z,
          w,
          d,
          h,
          type,
          color,
          roof: r(),
          id: id + '_' + p.buildings.length,
          key,
          people: Math.round(h * w * d * (type === 'house' ? 0.7 : 1.05)),
          p,
        };
        sites.set(a.id, a);
        p.buildings.push(a);
      }
      function tree(x, z) {
        p.trees.push({
          x,
          z,
          h: 1.7 + r() * 2.5,
          color: (desert
            ? ['#608857', '#819046', '#718553']
            : ['#347452', '#508440', '#6b9f43', '#89ab4c', '#397752'])[Math.floor(r() * (desert ? 3 : 5))],
        });
      }
      if (hill) {
        p.mountain = { h: 12 + r() * 37, color: desert ? '#c7a576' : '#648865' };
      } else if (i === 0 && j === 0) {
        if (country.id === 'my') {
          lot(-5, 0, 7, 7, 50, 'twin', '#b6d6de');
          lot(5, 0, 7, 7, 50, 'twin', '#bedbe3');
        } else if (country.id === 'in') {
          lot(0, 0, 14, 13, 15, 'palace', '#ddad81');
        } else if (country.id === 'fr' || country.id === 'jp') {
          lot(0, 0, 13, 13, 52, 'spire', country.id === 'jp' ? '#f46045' : '#9d7761');
        } else if (country.id === 'eg') {
          lot(0, 0, 17, 17, 13, 'pyramid', '#ecc991');
        } else if (country.id === 'cn' || country.id === 'au') {
          lot(0, 0, 9, 9, 54, 'needle', '#c0d5de');
        } else
          lot(
            0,
            0,
            12,
            12,
            country.id === 'ae' ? 70 : 53,
            'empire',
            country.id === 'us' ? '#e5d9be' : '#b7ced5',
          );
        for (let q = 0; q < 12; q++) tree(r() * 18 - 9, q % 2 ? 8 : -8);
      } else if (garden) {
        if (!i && j === 1) lot(0, 24, 13, 13, 6, 'dome', '#92d3d8');
        for (let n = 0; n < 38; n++) {
          let dx = r() * 19 - 9.5,
            dz = r() * 19 - 9.5;
          if (Math.abs(dx) > 1 && Math.abs(dz) > 1 && (i || j !== 1 || Math.hypot(dx, dz) > 7))
            tree(x + dx, z + dz);
        }
      } else {
        let density = clamp(1 - dist / 132, 0, 1);
        const big = dist < 85 && r() < 0.17;
        for (let k = 0; k < (big ? 1 : 4); k++) {
          let bx = x + (big ? 0 : k % 2 ? 4.7 : -4.7),
            bz = z + (big ? 0 : k < 2 ? 4.7 : -4.7);
          let small = r() > (0.24 + 0.68 * density) * (euro ? 0.48 : 1);
          let w = big ? 13 : 5.1 + r() * 3.5,
            d = big ? 14 : 5.1 + r() * 3.5;
          let h = small ? 3 + r() * (euro ? 8 : 7) : 7 + (r() ** 1.35 * 29 + 6) * density;
          if (j > 0 && j < 4 && Math.abs(i) <= 2) h *= 0.62;
          if (country.id === 'my' && i === -2 && j === -1 && k === 0)
            lot(bx, bz, w, d, 57, 'empire', '#80b8cd');
          else
            lot(
              bx,
              bz,
              w,
              d,
              h,
              small ? 'house' : 'tower',
              small ? stone[Math.floor(r() * stone.length)] : tall[Math.floor(r() * tall.length)],
            );
        }
        for (let k = 0; k < (desert ? 2 : lush ? 9 : 5); k++)
          tree(x + (k % 2 ? 9.4 : -9.4), z + r() * 18 - 9);
      }
    }
  preparePlaces(country, plots, sites);
  if (lightweight) return { sites, plots, damaged: new Set(country.damage), country };
  const ground = document.createElement('canvas');
  ground.width = ground.height = 3072;
  const ctx = ground.getContext('2d'),
    fac = ground.width / (extent * 2);
  ctx.setTransform(fac, 0, 0, fac, ground.width / 2, ground.height / 2);
  const rect = (x, z, w, d, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(x - w / 2, z - d / 2, w, d);
  };
  const line = (x, z, tx, tz, w, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, z);
    ctx.lineTo(tx, tz);
    ctx.stroke();
  };

  function stamp(map, x, z, w, d = w) {
    if (map) ctx.drawImage(map, x - w / 2, z - d / 2, w, d);
  }
  rect(0, 0, 552, 552, water);
  for (let b = -4; b <= 4; b++) for (let a = -4; a <= 4; a++) stamp(tex.sea, a * 64, b * 64, 64.2);
  const bridges = [];
  for (let p of plots.values()) {
    const { i, j, x, z } = p;
    if (p.wild) {
      rect(x, z, 24.3, 24.3, desert ? '#baa87e' : '#838764');
      stamp(tex.field, x, z, 24.3);
      if (desert) rect(x, z, 24.3, 24.3, '#ddbd8880');
      continue;
    }
    rect(x, z, 24.15, 24.15, '#595b5d');
    stamp(tex.streets, x, z, 24.13);
    if (!isLand(i + 1, j) && i < 9) {
      rect(x + 11.4, z, 1.12, 24, '#a9a69f');
      rect(x + 11.95, z, 0.21, 24, '#c7c4bc');
      rect(x + 12.48, z, 0.84, 24, '#1d354967');
      if (j === 0 || j === -4 || j === 4 || j === 8) {
        let b = i + 1;
        while (b < 11 && !isLand(b, j)) b++;
        let start = x + 10,
          end = b * 24 - 10,
          bz = z + 12;
        rect((start + end) / 2, bz, end - start, 4.5, '#adb8b9');
        rect((start + end) / 2, bz + 0.77, end - start, 4.8, '#28363d88');
        rect((start + end) / 2, bz, end - start, 3.65, '#515557');
        for (let u = start; u < end; u += 2.3) rect(u, bz, 1.24, 0.12, '#d7c8a6');
        bridges.push({ start, end, z: bz });
      } else if (j % 2) {
        rect(x + 16, z, 10, 1.5, '#b9a78a');
        for (let a = -1; a <= 1; a += 2) {
          rect(x + 18, z + a * 1.6, 3.8, 1.2, '#e9efec');
          rect(x + 18, z + a * 1.6, 1.7, 0.92, '#497491');
        }
      }
    }
    if (!isLand(i - 1, j) && i > -10) rect(x - 12, z, 1.6, 24, '#aaa69b');
  }
  for (let p of plots.values()) {
    let { x, z, garden, hill } = p;
    if (p.wild) continue;
    if (garden || hill) {
      rect(x, z, 18.4, 18.4, park);
      stamp(tex.field, x, z, 18.5);
      if (garden) {
        rect(x, z, 19, 0.84, '#c3bdab');
        rect(x, z, 0.79, 19, '#c3bdab');
        line(x - 8, z - 8, x + 8, z + 8, 0.5, '#b9b4a5');
        line(x - 8, z + 8, x + 8, z - 8, 0.5, '#aca996');
      }
    } else {
      rect(x, z, 18, 0.62, '#91918c');
      rect(x, z, 0.62, 18, '#92918d');
    }
  }
  for (let a of sites.values()) {
    const { x, z, w, d } = a;
    rect(x, z, w + 0.55, d + 0.55, '#56554f48');
  }
  for (const p of plots.values())
    for (const t of p.trees) {
      const rad = t.h * 0.72;
      const shadow = ctx.createRadialGradient(t.x + 0.64, t.z - 0.33, 0, t.x + 0.64, t.z - 0.33, rad);
      shadow.addColorStop(0, '#1e231d8f');
      shadow.addColorStop(0.64, '#23241c61');
      shadow.addColorStop(1, '#21261f00');
      rect(t.x + 0.64, t.z - 0.33, rad * 2, rad * 2, shadow);
    }
  return {
    ground,
    sites,
    buckets,
    plots,
    bridges,
    isLand,
    water,
    park,
    seed,
    desert,
    damaged: new Set(country.damage),
    country,
  };
}
// Instances use the same metric 3D model for WebGL and software projection.
export function describeChunk(bucket, level, land) {
  const parts = [];
  for (let p of bucket.plots) {
    let list = [],
      a;
    function push(kind, x, z, w, d, h, color, y = 0, tag = '', unit = null) {
      list.push({ kind, x, z, w, d, h, color, y, tag, unit, id: a?.id });
    }
    function piece(kind, w, d, h, color, y = 0, dx = 0, dz = 0, tag = '') {
      push(kind, a.x + dx, a.z + dz, w, d, h, color, y, tag);
    }
    const city = land.country,
      group = city.settlements.find((t) => t.id === p.id),
      settled = hasHomes(group, p, land.damaged);
    if (settled) community(p, group, push);
    if (!p.wild && !p.hill && !level) {
      if (!land.isLand(p.i + 1, p.j) && p.i < 9) {
        push('box', p.x + 11.55, p.z, 1.1, 24, 0.2, '#9d9b92');
        push('box', p.x + 11.95, p.z, 0.13, 24, 0.42, '#bcbab1');
        if (p.j % 2) {
          push('box', p.x + 16, p.z, 10, 1.5, 0.24, '#9b8c77');
          for (let side of [-1, 1]) {
            const z = p.z + side * 1.68;
            push('box', p.x + 18, z, 3.92, 1.14, 0.33, '#d9d7ca');
            push('box', p.x + 18.1, z, 2.14, 0.85, 0.34, '#40525a', 0.33);
            push('box', p.x + 18.1, z, 2.35, 1, 0.11, '#e3dfd3', 0.67);
            push('box', p.x + 18.6, z, 0.057, 0.057, 1.54, '#b1b3a9', 0.76);
          }
        }
      }
      if (!land.isLand(p.i - 1, p.j) && p.i > -9) push('box', p.x - 11.5, p.z, 0.92, 24, 0.25, '#b9b6a8');
    }
    if (p.mountain) push('peak', p.x, p.z, 52, 52, p.mountain.h, land.desert ? '#ffdab4' : '#ffffff');
    for (a of p.buildings) {
      if (settled) continue;
      let { w, d, h, color, type, roof } = a;
      if (land.damaged.has(a.id)) {
        piece('rubble', w, d, 0.17, '#dfdcd6');
        let r = rand(130 + Math.round(h * 50));
        for (let i = 0; i < (level ? 4 : 11); i++)
          piece(
            i % 2 ? 'rock' : 'box',
            w * (0.08 + r() * 0.21),
            d * (0.06 + r() * 0.2),
            r() * 0.79 + 0.08,
            i % 2 ? '#75716c' : '#5a5553',
            0.16,
            (r() - 0.5) * w,
            (r() - 0.5) * d,
          );
        continue;
      }
      if (a.label && shape(a, piece, city, level)) continue;
      if (type === 'dome') {
        piece('dome', w, d, h, color);
        continue;
      }
      if (type === 'pyramid') {
        piece('pyramid', w, d, h, color);
        continue;
      }
      if (type === 'twin') {
        piece('glass', w * 1.17, d * 1.14, 3.72, '#9b9e9d', 0, 0, 0, 'wall1');
        let top = 3.72;
        for (const [s, l] of [
          [1, 18.25],
          [0.91, 8.12],
          [0.78, 5.14],
          [0.64, 3.6],
          [0.45, 2.2],
          [0.3, 1.3],
        ]) {
          const span = w * s;
          piece('round', span, span, l, '#71838c', top, 0, 0, 'wall4');
          if (!level && s > 0.6)
            for (let j = 0; j < 8; j++) {
              const rad = (j * Math.PI) / 4 + 0.3927;
              piece(
                'cap',
                0.14,
                0.14,
                l,
                '#b9baba',
                top,
                Math.cos(rad) * span * 0.492,
                Math.sin(rad) * span * 0.492,
              );
            }
          for (let q = 0.28; q <= l; q += level ? 1.04 : 0.52)
            piece('cap', span + 0.23, span + 0.23, 0.135, '#c9cac8', top + q - 0.12);
          piece('cap', span + 0.24, span + 0.24, 0.25, '#bcbab6', top + l - 0.2);
          top += l;
        }
        piece('cone', 1.48, 1.48, 3.02, '#c9c8c2', top);
        piece('cap', 0.27, 0.27, 5.6, '#bdbfbc', top);
        piece('cap', 0.088, 0.088, 1.97, '#e4dfd9', top + 5.6);
        if (a.x < 0 && !land.damaged.has(p.buildings[1].id)) {
          piece('glass', 10, 1.16, 1.14, '#a3b7be', 19.14, 5, 0, 'wall0');
          for (const y of [19, 19.64, 20.24]) piece('box', 10, 1.31, 0.108, '#d9d6ca', y, 5);
        }
        continue;
      }
      if (type === 'palace') {
        piece('glass', w, d, 7, '#edcca4');
        piece('cap', w * 0.6, d * 0.6, 2, '#d48561', 7);
        piece('dome', 8, 8, 5, '#dd8654', 9);
        for (let i of [-1, 1])
          for (let j of [-1, 1]) {
            piece('round', 2.3, 2.3, 9, '#f7dab1', 0, i * 6, j * 5.5);
            piece('dome', 2.6, 2.6, 1.8, '#d86e4a', 9, i * 6, j * 5.5);
          }
        continue;
      }
      if (type === 'spire' || type === 'needle') {
        piece('cone', w, d, h * 0.85, color);
        for (let y of [0.29, 0.58, 0.7])
          piece('cap', w * (1 - y) + 1, d * (1 - y) + 1, 1.55, '#fbf2dd', h * y);
        piece('box', 0.6, 0.6, h * 0.33, '#ecf2ee', h * 0.68);
        if (type === 'needle') piece('rock', 7, 7, 6, '#d74c66', h * 0.58);
        continue;
      }
      if (type === 'empire' && city.id === 'my') {
        piece('glass', w, d, 4.52, '#728692', 0, 0, 0, 'wall1');
        piece('glass', w * 0.87, d * 0.84, 37.5, '#728692', 4.52, 0, 0, 'wall0');
        piece('slope', w * 0.87, d * 0.84, 8.52, '#8396a0', 42.02, 0, 0, 'west');
        for (let edge of [-1, 1]) {
          piece('box', 0.17, 0.21, 45.77, '#b5bcbc', 4.52, -w * 0.429, edge * d * 0.42);
          piece('box', 0.17, 0.21, 37.54, '#b5bcbc', 4.52, w * 0.429, edge * d * 0.42);
        }
        piece('cap', 0.22, 0.22, 8.3, '#979e9d', 48.7, -w * 0.4, 0);
        continue;
      }
      if (type === 'empire') {
        let top = 0;
        for (let f of [1, 0.8, 0.57, 0.34]) {
          let dh = h * f * 0.315;
          piece('glass', w * f, d * f, dh, color, top);
          top += dh;
          piece('box', w * f + 0.2, d * f + 0.2, 0.46, '#f1efe6', top);
        }
        piece('cone', w * 0.23, d * 0.23, h - top, '#ece5dc', top);
        continue;
      }
      building(a, piece, city, level);
    }
    a = null;
    if (
      !level &&
      !p.hill &&
      !p.wild &&
      (!p.buildings.length || p.buildings.some((b) => !land.damaged.has(b.id)))
    ) {
      for (const k of [-1, 1]) {
        const x = p.x + k * 9.68,
          z = p.z + k * 8.31;
        push('box', x, z, 0.064, 0.064, 2.18, '#484b4b', 0, 'tree');
        push('box', x, z, 0.11, 0.11, 0.23, '#fff6d7', 2.13, 'tree');
        push('box', x, z, 0.22, 0.22, 0.054, '#494e4d', 2.36, 'tree');
      }
    }
    for (let i = 0; i < p.trees.length; i += level === 2 ? 4 : level ? 2 : 1) {
      let t = p.trees[i];
      if (settled && Math.abs(t.x - p.x) < 8.6 && Math.abs(t.z - p.z) < 8.6) continue;
      if (!level)
        push('shadow', t.x + t.h * 0.26, t.z - t.h * 0.18, t.h * 1.09, t.h * 0.84, 0.001, '#e4e2da', 0.009);
      push('tree', t.x, t.z, t.h * 0.94, t.h * 0.94, t.h * 1.17, '#f6f4ed');
    }
    parts.push(...list);
  }
  return parts;
}
