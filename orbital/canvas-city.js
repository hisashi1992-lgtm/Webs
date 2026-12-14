import { vents, rockSurface } from './terrain.js';
// Orthographic software path. All silhouettes, UVs, actors and material selections
// are projections of the same world used by the WebGL renderer.
import { surfaces as tex, wallIndex, treeType } from './surfaces.js';
import { clamp } from './world.js';
const tones = new Map();
function tone(hex, k) {
  k = Math.round(k * 50) / 50;
  const key = hex + k;
  if (tones.has(key)) return tones.get(key);
  const v = parseInt(hex.slice(1), 16);
  const result =
    'rgb(' + [v >> 16, (v >> 8) & 255, v & 255].map((c) => Math.min(255, Math.round(c * k))).join(',') + ')';
  tones.set(key, result);
  return result;
}
export function paintCity() {
  const layer = document.createElement('canvas'),
    ctx = layer.getContext('2d');
  let key = '',
    drawOrder = [];
  const crater = rockSurface(),
    ridge = rockSurface(true);
  function poly(color, ...points) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
    ctx.closePath();
    ctx.fill();
  }
  function surface(p, dist, dx, h, light, v) {
    const k = wallIndex(p),
      a = (k % 4) * 384,
      b = Math.floor(k / 4) * 384;
    const nx = Math.max(1, Math.round(dist * 2.1)),
      ny = Math.max(1, Math.round(p.h * 1.31));
    const front = k >= 12 && k <= 14;
    const fac = front ? 3 : 12;
    // Downsample complete material patches at a distance instead of drawing every mullion.
    const repX = nx / 24,
      repY = ny / fac;
    if (tex.walls) {
      for (let i = 0; i < repX; i++)
        for (let j = 0; j < repY; j++) {
          const rw = Math.min(1, repX - i),
            rh = Math.min(1, repY - j);
          ctx.drawImage(
            tex.walls,
            a,
            b + 384 * (1 - rh),
            384 * rw,
            384 * rh,
            i / repX,
            1 - (j + rh) / repY,
            rw / repX + 0.0005,
            rh / repY + 0.0005,
          );
        }
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(0, 0, 1, 1);
    }
    if (p.tag === 'bank') {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, 1, 1);
      ctx.clip();
      ctx.scale(1 / Math.abs(dx), 1 / h);
      ctx.lineWidth = clamp(v.scale * 0.136, 0.95, 16);
      ctx.strokeStyle = '#cdd0ce';
      ctx.beginPath();
      for (let i = 0; i <= p.h / 9 + 1; i++) {
        ctx.lineTo((i % 2) * Math.abs(dx), h - (i * 9 * h) / p.h);
      }
      ctx.stroke();
      ctx.restore();
    }
    const tint = ctx.createLinearGradient(0, 0, 0.15, 1);
    const glass = [0, 4, 6, 9, 15].includes(k);
    tint.addColorStop(
      0,
      glass ? (light > 0.9 ? '#e5f4ff66' : '#c5d4e853') : light > 0.9 ? '#ffecd02d' : '#243b551c',
    );
    tint.addColorStop(0.54, light > 0.9 ? '#e2f1fd04' : '#12233342');
    tint.addColorStop(1, front ? '#0c1a2629' : light > 0.9 ? '#10182542' : '#0f192d89');
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, 1, 1);
    if (glass && dx > 8) {
      const t = ctx.createLinearGradient(0, 0, 1, 0);
      t.addColorStop(0, '#e0f7ff12');
      t.addColorStop(0.41, '#09142513');
      t.addColorStop(0.52, '#b9e3f114');
      t.addColorStop(1, '#e4faff00');
      ctx.fillStyle = t;
      ctx.fillRect(0, 0, 1, 1);
    }
  }
  function tower(p, v, x, y) {
    const { scale, cos, sin, sp, cp } = v,
      c = p.color;
    const wx = (p.w * scale) / 2,
      dy = (p.d * scale) / 2,
      h = p.h * cp * scale;
    const a = Math.sign(cos) || 1,
      b = Math.sign(sin) || 1;
    const ax = wx * cos * b,
      ay = wx * Math.abs(sin) * sp,
      bx = -dy * sin * a,
      by = dy * Math.abs(cos) * sp;
    const u = x + ax + bx,
      t = y + ay + by;
    const taper = p.kind === 'flare' ? 0.81 : 1;
    const top = [
      [u, t - h],
      [u - 2 * ax, t - h - 2 * ay],
      [x - ax - bx, y - ay - by - h],
      [u - 2 * bx, t - h - 2 * by],
    ];
    if (p.tag === 'rib') {
      if (p.zSide !== (Math.sign(cos) || 1)) return;
      wall(u - 2 * ax, t - 2 * ay, p.w, a > 0 ? 0.97 : 0.68);
      return;
    }
    if (p.tag === 'band') {
      wall(u - 2 * ax, t - 2 * ay, p.w, a > 0 ? 0.97 : 0.68);
      wall(u - 2 * bx, t - 2 * by, p.d, b > 0 ? 0.66 : 1.07);
      return;
    }
    if (p.kind === 'slope') {
      const k = p.tag === 'east' ? b : -b;
      for (const j of k === 1 ? [1, 2] : [0, 3]) top[j][1] += h;
      poly(tone(c, 0.7), top[0], top[1], [u - 2 * ax, t - 2 * ay], [u, t]);
      poly(tone(c, 0.57), top[0], top[3], [u - 2 * bx, t - 2 * by], [u, t]);
      poly(tone(c, 1.1), ...top);
      return;
    }
    if (p.kind === 'pyramid') {
      const roof = [x, y - h],
        c1 = [u, t],
        c2 = [u - 2 * ax, t - 2 * ay],
        c3 = [u - 2 * bx, t - 2 * by];
      poly(tone(c, a === 1 ? 1.1 : 0.71), c1, c2, roof);
      poly(tone(c, b === 1 ? 0.63 : 1.17), c1, c3, roof);
      return;
    }
    function wall(px, py, dist, light) {
      const dx = u - px,
        dy = t - py;
      if (Math.abs(dx) < 0.08) return;
      ctx.save();
      if (taper !== 1) {
        ctx.beginPath();
        ctx.moveTo(px, py - h);
        ctx.lineTo(u, t - h);
        ctx.lineTo(x + (u - x) * taper, y + (t - y) * taper);
        ctx.lineTo(x + (px - x) * taper, y + (py - y) * taper);
        ctx.closePath();
        ctx.clip();
      }
      ctx.transform(dx, dy, 0, h, px, py - h);
      if ((p.kind === 'glass' || p.kind === 'flare') && h > 2 && Math.abs(dx) > 1.1)
        surface(p, dist, Math.abs(dx), h, light, v);
      else {
        ctx.fillStyle = tone(c, p.kind === 'neon' ? 1 : light);
        ctx.fillRect(0, 0, 1, 1);
        if (h > 18 && p.h > 2 && p.kind !== 'neon') {
          const g = ctx.createLinearGradient(0, 0, 0, 1);
          g.addColorStop(0, '#fff8e709');
          g.addColorStop(1, '#1721333a');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 1, 1);
        }
      }
      ctx.restore();
    }
    wall(u - 2 * ax, t - 2 * ay, p.w, a > 0 ? 0.97 : 0.68);
    wall(u - 2 * bx, t - 2 * by, p.d, b > 0 ? 0.66 : 1.07);
    if ((p.kind === 'neon' && p.d > 2 && p.w > 2) || (p.unit && p.h < 0.2 && p.d > 2)) return;
    if ((p.kind === 'roof' || p.kind === 'rubble') && tex.mechanical) {
      ctx.save();
      ctx.transform(2 * ax, 2 * ay, 2 * bx, 2 * by, top[2][0], top[2][1]);
      if (p.kind === 'rubble') {
        ctx.drawImage(tex.rubble, 0, 0, 1, 1);
        ctx.restore();
        return;
      }
      if (Math.abs(p.x * 17 + p.z * 11) % 3 < 1.44) {
        ctx.translate(1, 0);
        ctx.rotate(Math.PI / 2);
      }
      ctx.drawImage(tex.mechanical, 0, 0, 1, 1);
      ctx.lineWidth = 0.024;
      ctx.strokeStyle = '#d4d2c9';
      ctx.strokeRect(0.012, 0.012, 0.976, 0.976);
      ctx.restore();
    } else poly(tone(c, p.kind === 'glass' ? 1.15 : 1.06), ...top);
  }
  function paint(p, v) {
    const { scale, sp, cp } = v;
    let x = v.sx(p.x, p.z),
      y = v.sy(p.x, p.z, p.y),
      w = p.w * scale * 0.5,
      d = p.d * scale * 0.5,
      h = p.h * cp * scale;
    if (x + w + d < 0 || x - w - d > v.W || y + w + d < 0 || y - h - w - d > v.H) return;
    const c = p.color;
    if (p.kind === 'wheel') w = p.h * scale * 0.5 * (p.yaw ? Math.abs(v.cos) : Math.abs(v.sin)) + 0.12 * w;
    switch (p.kind) {
      case 'crater':
        crater(ctx, v, x, y, tex.crater);
        return;
      case 'shadow':
        return;
      case 'limb': {
        const vec = p.vector;
        if (vec) {
          const a = v.sx(p.x - vec[0] * 0.5, p.z - vec[2] * 0.5),
            b = v.sy(p.x - vec[0] * 0.5, p.z - vec[2] * 0.5, p.y + (p.h - vec[1]) * 0.5);
          const dx = x - a,
            dy = y - h * 0.5 - b;
          ctx.beginPath();
          ctx.moveTo(a + dx * 0.16, b + dy * 0.16);
          ctx.lineTo(a + dx * 1.84, b + dy * 1.84);
          ctx.lineWidth = Math.max(0.6, w * 1.82);
          ctx.lineCap = 'round';
          ctx.strokeStyle = c;
          ctx.stroke();
          return;
        }
        ctx.beginPath();
        ctx.ellipse(x, y - h * 0.5, w, Math.hypot(d * sp, h * 0.5), 0, 0, Math.PI * 2);
        ctx.fillStyle = c;
        ctx.fill();
        return;
      }
      case 'tree': {
        const sy = 2 * w * sp * 0.53;
        if (tex.canopy) {
          ctx.drawImage(tex.canopy, treeType(p) * 256, 0, 256, 256, x - w, y - h - sy, 2 * w, h + sy * 1.28);
        }
        return;
      }
      case 'wheel':
      case 'rock':
      case 'shell':
      case 'dome': {
        let dome = p.kind === 'shell' || p.kind === 'dome',
          hh = dome ? h : Math.max(0.1, h / 2 + sp * d * 0.28);
        const cy = dome ? y : y - h * 0.5;
        const grad = ctx.createRadialGradient(
          x - w * 0.34,
          cy - hh * 0.67,
          w * 0.015,
          x,
          cy,
          Math.max(0.1, hh, w),
        );
        grad.addColorStop(0, tone(c, 1.27));
        grad.addColorStop(0.46, tone(c, 0.88));
        grad.addColorStop(1, tone(c, 0.46));
        ctx.beginPath();
        ctx.ellipse(x, cy, w, hh, 0, Math.PI, 2 * Math.PI);
        ctx.ellipse(x, cy, w, dome ? d * sp : hh, 0, 0, Math.PI);
        ctx.fillStyle = grad;
        ctx.fill();
        if (p.kind === 'dome') {
          ctx.save();
          ctx.clip();
          ctx.strokeStyle = '#f2f2eccb';
          ctx.lineWidth = Math.max(0.44, w * 0.009);
          for (let i = -9; i <= 9; i++) {
            ctx.beginPath();
            ctx.ellipse(x, cy, Math.max(0.04, w * Math.abs(i / 9)), hh, 0, Math.PI, 2 * Math.PI);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(x, cy + i * hh * 0.126, w, w * sp, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        }
        return;
      }
      case 'peak':
        ridge(ctx, v, x, y, tex.ridge, p);
        return;
      case 'cone': {
        const g = ctx.createLinearGradient(x - w, 0, x + w, 0);
        g.addColorStop(0, tone(c, 1.13));
        g.addColorStop(0.49, tone(c, 0.93));
        g.addColorStop(0.87, tone(c, 0.5));
        g.addColorStop(1, tone(c, 0.66));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(x, y, w, w * sp, 0, 0, Math.PI);
        ctx.lineTo(x, y - h);
        ctx.fill();
        return;
      }
      case 'cap':
      case 'round': {
        if (p.kind === 'cap' && p.h < 0.31 && p.w > 1.1) {
          ctx.beginPath();
          ctx.ellipse(x, y - h, w, d * sp, 0, 0, Math.PI);
          ctx.lineWidth = Math.max(0.5, h);
          ctx.strokeStyle = tone(c, 1.02);
          ctx.stroke();
          return;
        }

        const g = ctx.createLinearGradient(x - w, 0, x + w, 0);
        for (const [u, k] of [
          [0, 0.83],
          [0.18, 1.13],
          [0.36, 1.28],
          [0.63, 0.8],
          [0.82, 0.54],
          [1, 0.73],
        ])
          g.addColorStop(u, tone(c, k));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(x, y, w, d * sp, 0, 0, Math.PI);
        ctx.lineTo(x - w, y - h);
        ctx.ellipse(x, y - h, w, d * sp, 0, Math.PI, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
        if (p.kind === 'round' && h > 5) {
          ctx.save();
          ctx.clip();
          ctx.strokeStyle = '#12202e6a';
          ctx.lineWidth = Math.max(0.5, v.scale * 0.061);
          for (let j = 0; j < 26; j++) {
            let xx = x + Math.cos(j * 0.124) * w;
            ctx.beginPath();
            ctx.moveTo(xx, y - h);
            ctx.lineTo(xx, y + w);
            ctx.stroke();
          }
          ctx.restore();
        }
        ctx.beginPath();
        ctx.ellipse(x, y - h, w, d * sp, 0, 0, Math.PI * 2);
        ctx.fillStyle = tone(c, 1.09);
        ctx.fill();
        return;
      }
      default:
        tower(p, v, x, y);
    }
  }
  // Repaint only the ground pass and moving models each frame in city view.
  function ground(c, v, map, chunks, traffic) {
    const { W, H, cos, sin, sp, scale } = v;
    c.fillStyle = map.water;
    c.fillRect(0, 0, W, H);
    c.save();
    c.transform(cos * scale, sin * scale * sp, -sin * scale, cos * scale * sp, v.sx(0, 0), v.sy(0, 0));
    c.drawImage(map.ground, -276, -276, 552, 552);
    if (scale > 19 && tex.streets)
      for (const p of map.plots.values()) {
        if (p.hill || p.wild || Math.abs(p.x - v.X) > 55 || Math.abs(p.z - v.Z) > 55) continue;
        c.drawImage(p.garden ? tex.park : tex.streets, p.x - 12.03, p.z - 12.03, 24.06, 24.06);
        for (const t of p.trees) {
          let r = t.h * 0.54;
          const g = c.createRadialGradient(t.x + 0.85, t.z - 0.62, 0, t.x + 0.85, t.z - 0.62, r);
          g.addColorStop(0, '#181e2577');
          g.addColorStop(0.65, '#252b325d');
          g.addColorStop(1, '#21253000');
          c.fillStyle = g;
          c.fillRect(t.x + 0.85 - r, t.z - 0.62 - r, r * 2, r * 2);
        }
      }
    for (const ch of chunks.values())
      for (const p of ch.platforms) {
        c.fillStyle = p.color;
        c.fillRect(p.x - p.w / 2, p.z - p.d / 2, p.w, p.d);
      }
    c.beginPath();
    for (const ch of chunks.values())
      for (const p of map.buckets.get(ch.key).plots) {
        if (Math.hypot(p.x - v.X, p.z - v.Z) > Math.hypot(W, H) / scale + 52) continue;
        for (const a of p.buildings) {
          if (map.damaged.has(a.id)) continue;
          const { x, z } = a,
            w = a.w * 0.49,
            d = a.d * 0.49,
            s = a.h * 0.61;
          c.moveTo(x - w, z - d);
          c.lineTo(x - w + s, z - d - s * 0.65);
          c.lineTo(x + w + s, z - d - s * 0.65);
          c.lineTo(x + w + s, z + d - s * 0.65);
          c.lineTo(x + w, z + d);
          c.lineTo(x - w, z + d);
          c.closePath();
        }
      }
    c.fillStyle = '#1a243369';
    c.fill();
    if (v.street) {
      for (const p of traffic)
        if (p.kind === 'shadow') {
          c.fillStyle = '#12172266';
          c.beginPath();
          c.ellipse(p.x, p.z, p.w * 0.5, p.d * 0.5, -0.37, 0, Math.PI * 2);
          c.fill();
        }
    } else
      for (const p of traffic)
        if (p.kind !== 'shadow') {
          c.fillStyle = p.color;
          c.fillRect(p.x - p.w / 2, p.z - p.d / 2, p.w, p.d);
        }
    c.restore();
  }
  return function draw(renderer, v, map, chunks, revision, traffic) {
    const { W, H, cos, sin, X, Z, sp, scale, focus } = v,
      c = renderer.ctx,
      dpi = renderer.getPixelRatio();
    const next = [W, H, X, Z, focus, scale, sin, cos, sp, revision, dpi].join();
    if (next !== key || v.street) {
      if (layer.width !== Math.floor(W * dpi) || layer.height !== Math.floor(H * dpi)) {
        layer.width = W * dpi;
        layer.height = H * dpi;
      } else ctx.clearRect(0, 0, W, H);
      ctx.setTransform(dpi, 0, 0, dpi, 0, 0);
      if (next !== key) {
        key = next;
        drawOrder = [];
        for (const ch of chunks.values())
          for (const p of ch.parts) {
            if (p.tag === 'ground' || p.kind === 'shadow') continue;
            if (map.country.cones?.some((c) => Math.hypot(p.x - c.x, p.z - c.z) < 16.5) && p.h < 5) continue;
            const a = p.unit || (p.id && map.sites.get(p.id)) || p;
            // Keep roof furniture in its parent building's depth group.
            const depth = (a.x - X) * sin + (a.z - Z) * cos;
            const local = (p.x - a.x) * sin + (p.z - a.z) * cos;
            if (p.tag === 'rib') p.zSide = Math.sign(p.z - a.z);
            p.sortKey = depth + 0.003 * (p.y + (p.tag === 'rib' ? 1.1 : 0) + 0.041 * local);
            drawOrder.push(p);
          }
        for (const p of vents(map.country)) {
          p.sortKey = (p.x - X) * sin + (p.z - Z) * cos;
          drawOrder.push(p);
        }
        drawOrder.sort((a, b) => a.sortKey - b.sortKey);
      }
      let queue = drawOrder;
      if (v.street) {
        for (const p of traffic) {
          const a = p.body || p;
          const local = (p.x - a.x) * sin + (p.z - a.z) * cos;
          p.sortKey =
            (a.x - X) * sin + (a.z - Z) * cos + (p.body ? 0.025 * (local + p.y * 1.8) : p.y * 0.018);
        }
        queue = drawOrder.concat(traffic).sort((a, b) => a.sortKey - b.sortKey);
      }
      for (const p of queue) {
        paint(p, v);
      }
      ctx.globalAlpha = 1;
    }
    ground(c, v, map, chunks, traffic);
    c.drawImage(layer, 0, 0, W, H);
  };
}
