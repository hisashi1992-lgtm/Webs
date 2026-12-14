// Eroded caldera in local coordinates. All eruptions share the same mesh.
// X and Z run from -1/2 to +1/2. The axis is vertical, with a recessed vent.
export function caldera(N = 104, M = 15, ridge = false) {
  const vertices = [],
    uv = [],
    faces = [],
    s = Math.sin;
  for (let j = 0; j <= M; j++) {
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2,
        r = j / M;
      const g =
        s(a * 9 + r * 4) * 0.054 +
        s(a * 6 - r * 6) * 0.056 +
        s(a * 19 + r * 6) * 0.034 +
        s(a * 32 - r * 7) * 0.013;
      const d = (r * (1 + g + 0.045 * s(3 * a))) / 2.4;
      const y = ridge
        ? (1 - r) * (1 + 0.6 * g + 0.077 * s(a * 5 + r * 15) * r)
        : r < 0.2
          ? 0.75 + r * 1.2 + g * 0.33 * r * 5
          : ((1 - r) / 0.8) ** 1.47 * (1 + g * 0.67 + 0.045 * s(a * 3));
      const x = Math.cos(a) * d + (ridge ? 0.056 * (1 - r) : 0),
        z = Math.sin(a) * d;
      vertices.push([x, y - 0.5, z]);
      uv.push([x + 0.5, 0.5 - z]);
      if (j) {
        const u = (j - 1) * N + i,
          v = (j - 1) * N + ((i + 1) % N);
        faces.push([u, v + N, u + N]);
        if (j > 1) faces.push([u, v, v + N]);
      }
    }
  }
  return { vertices, uv, faces };
}
export function vents(country) {
  return (country.cones || []).map((c) => ({
    x: c.x,
    z: c.z,
    w: 47,
    d: 47,
    h: 17,
    y: 0,
    color: '#ffffff',
    kind: 'crater',
  }));
}

// Project the rock texture once per software camera direction. Packed triangles
// are re-used by all active cones, even when zooming or panning.
export function rockSurface(ridge = false) {
  const { vertices, faces } = ridge ? caldera(24, 6, true) : caldera(56, 10);
  const stamp = document.createElement('canvas'),
    c = stamp.getContext('2d');
  const S = ridge ? 272 : 592;
  stamp.width = stamp.height = S;
  let previous = '';
  return function draw(ctx, v, x, y, tex, p) {
    if (!tex) return;
    const key = [v.cos, v.sin, v.sp].join();
    if (previous !== key) {
      previous = key;
      c.clearRect(0, 0, S, S);
      const points = vertices.map(([u, h, w]) => {
        const d = u * v.sin + w * v.cos;
        return {
          x: S * (0.5 + u * v.cos - w * v.sin),
          y: S * (0.5 + d * v.sp - (h + 0.5) * (ridge ? 0.486 : 17 / 47) * v.cp),
          d,
          u: tex.width * (u + 0.5),
          v: tex.height * (w + 0.5),
        };
      });
      const depth = (t) => points[t[0]].d + points[t[1]].d + points[t[2]].d;
      faces.sort((a, b) => depth(a) - depth(b));
      for (const tri of faces) {
        const [p, b, q] = tri.map((i) => points[i]);
        const du = b.u - p.u,
          dv = b.v - p.v,
          fu = q.u - p.u,
          fv = q.v - p.v;
        const det = du * fv - dv * fu;
        if (Math.abs(det) < 0.001) continue;
        const X = ((b.x - p.x) * fv - (q.x - p.x) * dv) / det,
          Y = ((b.y - p.y) * fv - (q.y - p.y) * dv) / det;
        const Z = ((q.x - p.x) * du - (b.x - p.x) * fu) / det,
          W = ((q.y - p.y) * du - (b.y - p.y) * fu) / det;
        if (X * W - Y * Z <= 0) continue;
        c.save();
        c.beginPath();
        c.moveTo(p.x, p.y);
        c.lineTo(b.x, b.y);
        c.lineTo(q.x, q.y);
        c.closePath();
        c.strokeStyle = '#584e47';
        c.lineWidth = 1.3;
        c.stroke();
        c.clip();
        c.transform(X, Y, Z, W, p.x - X * p.u - Z * p.v, p.y - Y * p.u - W * p.v);
        c.drawImage(tex, 0, 0);
        c.restore();
      }
    }
    let d = (ridge ? p.w : 47) * v.scale;
    const h = ridge ? d * (v.sp + (p.h / p.w / 0.486) * (1 - v.sp)) : d;
    ctx.drawImage(stamp, x - d / 2, y - h / 2, d, h);
  };
}
