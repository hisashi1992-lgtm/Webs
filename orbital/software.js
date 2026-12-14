// Software mode shares the sphere, camera and world coordinates with the GPU path.
import * as T from './lib/three.module.min.js';
import { clamp } from './world.js';
export function software(canvas) {
  const ctx = canvas.getContext('2d');
  let ratio = 1;
  return {
    ctx,
    setPixelRatio: (r) => (ratio = r),
    setSize(w, h) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    },
    getPixelRatio: () => ratio,
  };
}
function pixels(img, w, h) {
  let surface = document.createElement('canvas');
  surface.width = w;
  surface.height = h;
  let ctx = surface.getContext('2d');
  ctx.drawImage(img, 0, 0, w, h);
  return ctx.getImageData(0, 0, w, h).data;
}
export function globePainter(maps) {
  const w = 3072,
    h = w / 2;
  const earth = pixels(maps.earth.image, w, h);
  const aux = (key) => {
    let raw = pixels(maps[key].image, w, h),
      out = new Uint8Array(w * h);
    for (let i = 0; i < out.length; i++) out[i] = raw[i * 4];
    return out;
  };
  const cloud = aux('clouds'),
    night = aux('lights'),
    line = aux('lines');
  for (const map of Object.values(maps)) {
    map.dispose();
    map.image = null;
  }
  const surface = document.createElement('canvas'),
    paint = surface.getContext('2d');
  let lastKey = '',
    lastChange = 0,
    fine = false,
    lastArcs = 0;
  const tmp = new T.Vector3();
  return function render(renderer, cam, globe, arcs, cx, cy, radius, state) {
    const { ctx } = renderer,
      W = innerWidth,
      H = innerHeight;
    const key = [
      state.lat.toFixed(3),
      state.lon.toFixed(3),
      radius.toFixed(1),
      W,
      H,
      renderer.getPixelRatio(),
    ].join('|');
    const changed = key !== lastKey;
    if (!changed && fine && !arcs.length && !lastArcs) return;
    lastArcs = arcs.length;
    const first = lastKey === '';
    if (changed) {
      lastChange = performance.now();
      lastKey = key;
      fine = false;
    }
    const settled = performance.now() - lastChange > 120 || first;
    const left = Math.max(0, Math.floor(cx - radius) - 1),
      top = Math.max(0, Math.floor(cy - radius) - 1),
      width = Math.min(W, Math.ceil(cx + radius) + 1) - left,
      height = Math.min(H, Math.ceil(cy + radius) + 1) - top;
    if (changed || (!fine && settled)) {
      fine = settled;
      const scale = settled
        ? Math.min(1.65, Math.max(1.12, renderer.getPixelRatio()), Math.sqrt(1600000 / (width * height)))
        : Math.min(0.86, Math.sqrt(126000 / (width * height)));
      const dw = (surface.width = Math.max(1, Math.floor(width * scale))),
        dh = (surface.height = Math.max(1, Math.floor(height * scale)));
      const out = paint.createImageData(dw, dh),
        buf = out.data,
        D = cam.position.z,
        focal = H / 2 / Math.tan((cam.fov * Math.PI) / 360);
      const sl = Math.sin(globe.rotation.x),
        cl = Math.cos(globe.rotation.x),
        lon = state.lon / 360;
      for (let y = 0; y < dh; y++) {
        let vy = (cy - top - ((y + 0.5) * height) / dh) / focal;
        for (let x = 0; x < dw; x++) {
          let vx = (left - cx + ((x + 0.5) * width) / dw) / focal;
          let v2 = vx * vx + vy * vy,
            d = 1 - v2 * (D * D - 1);
          if (d < 0) continue;
          let t = (D - Math.sqrt(d)) / (1 + v2),
            nx = t * vx,
            ny = t * vy,
            nz = D - t;
          let u = (Math.atan2(nx, nz * cl - ny * sl) / (2 * Math.PI) + lon + 0.5) % 1;
          if (u < 0) u++;
          let v = 0.5 - Math.asin(clamp(ny * cl + nz * sl, -1, 1)) / Math.PI;
          let i = (Math.min((h * v) | 0, h - 1) * w + ((w * u) | 0)) * 4,
            j = (y * dw + x) * 4;
          let r = earth[i],
            g = earth[i + 1],
            b = earth[i + 2];
          let sea = clamp((b - g + 6) / 34);
          r = (r * 1.18 + 3) * (1 - sea) + (r * 0.48 + 4) * sea;
          g = (g * 1.19 + 10) * (1 - sea) + (g * 0.92 + 27) * sea;
          b = (b * 1.12 + 4) * (1 - sea) + (b * 1.05 + 48) * sea;
          let inc = (-0.82 * nx + 0.73 * ny + 0.37 * nz) / 1.16;
          let day = clamp((inc + 0.23) / 0.61);
          day *= day * (3 - 2 * day);
          const limb = 1 - Math.sqrt(d / (1 + v2)),
            l4 = limb * limb * limb * limb,
            glow = l4 * l4 * l4 * limb;
          let shine = clamp(-0.41 * nx + 0.36 * ny + 0.83 * nz);
          shine = shine ** 14 * sea;
          const lights = night[i >> 2] * (1 - day) * 2.55,
            edge = line[i >> 2] * 0.33,
            c = cloud[i >> 2] * 0.00305;
          const mul = (0.2 + 0.96 * day) * (0.88 + 0.155 * Math.max(0, inc)) * (1 - c) * (1 - c * 0.15);
          const mist = c * (42 + 222 * day),
            lim = limb * Math.sqrt(limb) * 72 * (1 - 0.68 * day) + l4 * 76;
          buf[j] = r * mul + mist * 0.92 + edge * 0.53 + lights + lim * 0.14 + shine * 36 + glow * 112;
          buf[j + 1] =
            g * mul +
            mist +
            edge * 0.76 +
            lights * 0.63 +
            lim * 0.64 +
            shine * 57 +
            glow * 86 +
            (1 - day) * 6;
          buf[j + 2] =
            b * mul + mist + edge + lights * 0.23 + lim * 1.15 + shine * 71 + glow * 82 + (1 - day) * 18;
          buf[j + 3] = 255;
        }
      }
      paint.putImageData(out, 0, 0);
    }
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(surface, left, top, width, height);
    ctx.strokeStyle = '#ffab62';
    ctx.fillStyle = '#ffba76';
    ctx.lineWidth = 1.5;
    for (let arc of arcs) {
      ctx.beginPath();
      ctx.setLineDash([5, 4]);
      let prev = false;
      for (let p of arc.pts) {
        tmp.copy(p).applyQuaternion(globe.quaternion);
        if (tmp.z < 1 / cam.position.z - 0.02) {
          prev = false;
          continue;
        }
        tmp.project(cam);
        const x = ((tmp.x + 1) * W) / 2,
          y = ((1 - tmp.y) * H) / 2;
        if (prev) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
        prev = true;
      }
      ctx.stroke();
      ctx.setLineDash([]);
      tmp.copy(arc.d.position).applyQuaternion(globe.quaternion);
      if (tmp.z > 1 / cam.position.z) {
        tmp.project(cam);
        ctx.beginPath();
        ctx.arc(((tmp.x + 1) * W) / 2, ((1 - tmp.y) * H) / 2, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };
}
