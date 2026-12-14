import { surfaces } from './surfaces.js';
import { rand, clamp, radii } from './world.js';
const tau = Math.PI * 2;
export function createFX(country) {
  const screen = document.createElement('canvas');
  screen.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  document.getElementById('view').after(screen);
  const ctx = screen.getContext('2d'),
    events = [],
    r = rand(93231);
  const length = {
    people: 2,
    quake: 4.7,
    tsunami: 3.15,
    atom: 7,
    nuke: 8,
    aliens: 9,
    twister: 9,
    volcano: 13,
    meteor: 6,
    storm: 3.8,
    restore: 3.2,
    invasion: 7,
  };
  country.cones ??= [];
  function trigger(power, p, hit) {
    let { x, z } = p,
      e = { power, x, z, t: 0, landed: !!p.delay, hit, life: length[power], seed: r() * 8000 };
    events.push(e);
    if (events.length > 7) events.shift();
    if (power === 'volcano') {
      country.cones.push({ x, z });
      if (country.cones.length > 12) country.cones.shift();
    }
    if (power === 'restore') {
      const far = (a) => Math.hypot(a.x - x, a.z - z) > radii.restore;
      country.cones = country.cones.filter(far);
      for (let i = events.length - 2; i >= 0; i--) if (!far(events[i])) events.splice(i, 1);
    }
  }
  const dot = (x, y, r, c) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(r, 0.04), 0, tau);
    ctx.fill();
  };
  const glow = (x, y, r, c) => {
    if (r < 0.1) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, c);
    g.addColorStop(1, c.slice(0, 7) + '00');
    dot(x, y, r, g);
  };
  const ellipse = (x, y, w, h, color, stroke = 0) => {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0, w), Math.max(0, h), 0, 0, tau);
    if (stroke) {
      ctx.strokeStyle = color;
      ctx.lineWidth = stroke;
      ctx.stroke();
    } else {
      ctx.fillStyle = color;
      ctx.fill();
    }
  };
  const poly = (c, ...p) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
    ctx.closePath();
    ctx.fill();
  };
  function line(c, w, ...p) {
    ctx.beginPath();
    ctx.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
    ctx.lineWidth = w;
    ctx.strokeStyle = c;
    ctx.stroke();
  }
  function vapour(x, y, r, turn, opacity = 1) {
    if (!surfaces.vapour || r < 0.01) return;
    ctx.save();
    ctx.globalAlpha *= opacity;
    ctx.translate(x, y);
    ctx.rotate(turn);
    ctx.drawImage(surfaces.vapour, -r, -r, r * 2, r * 2);
    ctx.restore();
  }
  function plume(t, offset, hot, amount = 32) {
    for (let i = 0; i < amount; i++) {
      let f = (i * 0.618 + t * 0.31) % 1,
        x = Math.sin(i * 65 + f * 3) * (3 + f * 7) + f * f * 14,
        y = offset - f * 42;
      ctx.globalAlpha = (1 - f) * 0.62;
      let c = hot && f < 0.2 ? (i % 2 ? '#ff9028' : '#e93c1e') : i % 3 ? '#47414a' : '#666470';
      if (hot && f < 0.17) glow(x, y, 4 + 4 * f, c + 'db');
      vapour(x, y, 5 + f * 11, Math.sin(i) + f * 2);
    }
    ctx.globalAlpha = 1;
  }
  function eruption(e, v) {
    let t = e.t,
      power = e.power,
      damp = clamp((e.life - t) / 1.2);
    ctx.save();
    ctx.translate(v.sx(e.x, e.z), v.sy(e.x, e.z));
    ctx.scale(v.scale, v.scale);
    const rng = rand(e.seed);
    if (power === 'twister') {
      const f = clamp(t * 2) * damp;
      ctx.scale(f, f);
      ctx.translate(Math.sin(t * 2) * 3, 0);
      ellipse(0, 0, 16, 9, '#1b293657');
      for (let i = 0; i < 88; i++) {
        const a = i / 88,
          u = a * a * 15 + 2.2,
          bend = 7 * a * Math.sin(t * 1.65 + a * 4) + a * 7;
        let x = bend + Math.sin(t * 10 + i * 0.9) * u * 0.16,
          y = -a * 59,
          gg = ctx.createLinearGradient(x - u, 0, x + u, 0);
        gg.addColorStop(0, '#b9c4ccab');
        gg.addColorStop(0.38, '#768899c4');
        gg.addColorStop(1, '#2b3749bc');
        ellipse(x, y, u * 0.78, 2 + u * 0.26, gg);
        vapour(x + Math.sin(a * 23 + t * 6) * u * 0.41, y, 2 + u * 1.06, a * 2 + t, 0.67);
        if (i % 3 === 0) {
          ctx.beginPath();
          ctx.ellipse(x, y, u * 1.19, u * 0.24, -0.16, t * 9 + a * 23, t * 9 + a * 23 + 3.6);
          ctx.strokeStyle = '#d6dee338';
          ctx.lineWidth = 0.36 + a * 0.42;
          ctx.stroke();
        }
      }
      for (let i = 0; i < 78; i++) {
        let y = (rng() * 58 + t * 8) % 58,
          a = rng() * tau + t * 5,
          rad = 5 + y * 0.27 + rng() * 5;
        ctx.save();
        ctx.translate(Math.cos(a) * rad + y * 0.14, -y + Math.sin(a) * rad * 0.38);
        ctx.rotate(a);
        ctx.fillStyle = ['#614736', '#364049', '#bfbcb2'][i % 3];
        ctx.fillRect(-0.7, -0.35, 1.45, 0.68);
        ctx.restore();
      }
    } else if (power === 'volcano') {
      if (t > 0.46) {
        const rim = -16.25 * v.cp;
        plume(t, rim, true, 54);
        glow(0, rim, 10, '#ff6823b2');
        for (let i = 0; i < 58; i++) {
          const a = (rng() + t * 0.69) % 1,
            x = (rng() - 0.5) * 48 * a,
            y = rim - (17 + rng() * 24) * 4 * a * (1 - a) + a * 21;
          dot(x, y, 0.093 + rng() * 0.23, i % 2 ? '#ff5816' : '#ffdf72');
        }
      }
    } else if (power === 'storm') {
      if (t < 1.35) {
        const seed = rand(Math.floor(t * 10) + e.seed);
        let x = 0,
          y = -118;
        ctx.shadowColor = '#978aff';
        ctx.shadowBlur = 14;
        for (let i = 1; i <= 23; i++) {
          let a = i / 23,
            u = (1 - a) * (seed() - 0.5) * 27,
            b = -118 + 118 * a;
          line('#9f94ff', 1.3, x, y, u, b);
          line('#ffffff', 0.61, x, y, u, b);
          if (i % 5 === 0) line('#ded4ff', 0.42, u, b, u + 7, b + 4, u + 3, b + 9, u + 10, b + 14);
          x = u;
          y = b;
        }
        glow(0, 0, 23, '#d6e7ffff');
        ctx.shadowBlur = 0;
      } else plume(t, -1, true, 14);
    } else if (power === 'restore') {
      let a = clamp(t / 2);
      glow(0, 0, 27, '#59ffa49b');
      for (let i = 0; i < 49; i++) {
        let f = (rng() + t * 0.56) % 1,
          x = (rng() - 0.5) * 50,
          y = (rng() - 0.5) * 25 - f * 18;
        ctx.globalAlpha = (1 - f) * damp;
        line('#c2ffe0', 0.54, x - 1, y, x + 1, y);
        line('#c2ffe0', 0.54, x, y - 1, x, y + 1);
      }
      ctx.globalAlpha = damp;
    } else {
      if (power === 'meteor' && !e.landed && t < 0.58) {
        let q = 1 - t / 0.58;
        for (let i = 15; i >= 0; i--) {
          let a = q + i * 0.018;
          dot(a * 60, -a * 105, 6 - i * 0.26, i < 4 ? '#ffbe41' : '#ff5c2185');
        }
        glow(q * 60, -q * 105, 15, '#ffe046f3');
        dot(q * 60, -q * 105, 4, '#803527');
      } else {
        if (t < 1.46) glow(0, -3, 29, '#ffac38ef');
        plume(t, 0, true, 25);
      }
      if (power === 'invasion') {
        for (let i = 0; i < 3; i++) {
          let x = (t * 0.4 - 1) * 125 - Math.abs(i - 1) * 15,
            y = -31 + (i - 1) * 13;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(0.15);
          poly('#45566c', 8, 0, -5, -3, -3, 0, -5, 3);
          poly('#d1d8d9', 7, 0, -2, -2, -5, -8, -4, 0, -5, 8, 1, 2);
          line('#f38455', 1, -4, 0, -8, 0);
          ctx.restore();
        }
      }
    }
    if (t < 2.2) {
      let f = t / 2.2;
      ellipse(
        0,
        0,
        f * radii[power] * 1.35,
        f * radii[power] * 1.35 * v.sp,
        power === 'restore' ? '#afffd5bc' : '#ffe8cc94',
        0.19 + 0.72 * (1 - f),
      );
      if (power !== 'restore' && power !== 'twister')
        for (let i = 0; i < 66; i++) {
          let a = i * 3.8,
            rad = (8 + rng() * 23) * f;
          let x = rad * Math.cos(a),
            y = Math.sin(a) * rad * v.sp - 4 * f * (1 - f) * (6 + rng() * 21);
          dot(x, y, (1 - f) * 0.94, i % 3 ? '#544539' : '#ffba5d');
        }
    }
    ctx.restore();
  }
  let clock = 0;
  function ufo(x, y, s, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    glow(0, 0, 23, '#9573ff70');
    ellipse(0, 0, 11, 4, '#463972');
    ellipse(0, -2, 6, 5, '#70fff3');
    ellipse(-1, -3, 4.5, 3.6, '#5275c2');
    ellipse(0, 1, 12, 3, '#9270dd');
    ellipse(0, 2, 10, 2.4, '#302c62');
    for (let i = 0; i < 7; i++)
      dot(
        -9 + 3 * i,
        2.6 - Math.pow(i - 3, 2) * 0.15,
        0.72,
        (i + Math.floor(t * 6)) % 3 ? '#9afcf0' : '#ff75df',
      );
    ctx.restore();
  }
  function wave(t, sp) {
    let x = 49 - 26 * t,
      fade = clamp((5 - t) / 2);
    ctx.save();
    ctx.globalAlpha = fade;
    for (let j = 0; j < 16; j++) {
      let u = x + j * 2.3;
      poly(j < 3 ? '#1e7fcbd9' : '#419dbd59', u, -32 * sp, u + 2.7, -32 * sp, u + 2.7, 32 * sp, u, 32 * sp);
    }
    for (let i = 0; i < 68; i++) {
      let y = (i - 34) * sp,
        x1 = x + Math.sin(y * 0.32 + t) * 2;
      ellipse(x1 + 6, y, 9 + Math.cos(y) * 2, 1.55, '#41a7df');
      ellipse(x1 + 2, y, 5, 1.16, '#87e1f3');
      dot(x1 - 1.6 + Math.sin(i + t * 8), y, 1.14 + Math.sin(i + 2 * t) * 0.57, '#e2ffff');
      dot(x1 + 6 + Math.cos(i * 31) * 5, y, 0.53, '#e4fffe');
    }
    ctx.restore();
  }
  function approach(a, v) {
    const { x, z, t, power } = a,
      f = t / a.delay;
    ctx.save();
    ctx.translate(v.sx(x, z), v.sy(x, z));
    const scale = Math.min(v.scale, Math.max(5, v.H / 94));
    const origin = v.sy(x, z);
    const inset = v.H < 580 ? 105 : v.W < v.H * 1.1 ? 239 : 155;
    const y = Math.min(0, Math.max(-(a.y || 0) * v.scale * v.cp, inset + v.H * 0.12 - origin));
    if (power === 'meteor') {
      ctx.translate((1 - f) * v.W * 0.48, y - (1 - f ** 2) * v.H * 0.74);
      ctx.scale(scale, scale);
      for (let i = 19; i >= 0; i--) dot(i * 1.8, -i * 2.6, 5.6 - i * 0.24, i < 5 ? '#ffdf51' : '#ff6c2479');
      glow(0, 0, 13, '#ffe06bd7');
      dot(0, 0, 4.8, '#853f2a');
    } else if (power === 'tsunami') {
      ctx.scale(v.scale, v.scale);
      wave(t, v.sp);
    } else if (power === 'aliens') {
      ctx.scale(scale, scale);
      const h = -65 + 32 * f;
      poly('#7fffd974', -2, h, 2, h, 16 * f, 2, -16 * f, 2);
      for (let i = -1; i <= 1; i++)
        ufo(24 * i, h + Math.sin(i + t * 3) * 2 + Math.abs(i) * 7, i ? 0.65 : 1, t);
    } else {
      let x1 = (f - 0.54) * v.W * 1.75;
      const h = Math.min(y - v.H * 0.075, Math.max(inset - origin, y - v.H * 0.22));
      ellipse(x1, 0, scale * 8, scale * 1.7, '#16233755');
      ctx.save();
      ctx.translate(x1, h);
      ctx.scale(scale * 0.95, scale * 0.95);
      line('#e0f2ff85', 0.48, -45, -1, -7, -1);
      line('#e0f2ff85', 0.48, -45, 1, -7, 1);
      poly('#aec1cd', -10, -1, 10, -1.2, 13, 0.25, 9, 1.6, -11, 1);
      poly('#526578', -11, 1, -14, -4, -11, -4, -6, 0, 5, 0, 9, 1.5, -8, 2);
      poly('#f6f8f0', 4, 0.4, -4, -7, -7, -7, -2, 0, -8, 6, -4, 6, 5, 0.4);
      poly('#325c80', 6, -1.45, 9, -1.6, 10, -0.2, 6, -0.4);
      ctx.restore();
      if (f >= 0.54) {
        const q = (f - 0.54) / 0.46,
          b = h + (y - h) * q * q;
        line('#ffffec91', 1.6, 0, b - 20, 0, b);
        dot(0, b, scale * 0.98, '#fce89a');
        dot(0, b, scale * 0.66, '#444153');
      }
    }
    ctx.restore();
  }
  function fallout(z, v) {
    const x = v.sx(z.x, z.z),
      y = v.sy(z.x, z.z),
      r = z.r * v.scale,
      radio = z.kind === 'radiation';
    const tint = radio ? '#bdff55' : '#93a1ff';
    if (x + r < 0 || x - r > v.W || y + r < 0 || y - r > v.H) return;
    ctx.save();
    ctx.globalAlpha = 0.32 + (0.65 * z.days) / z.total;
    ellipse(x, y, r, r * v.sp, tint + '25');
    ctx.setLineDash([6, 7]);
    ellipse(x, y, r, r * v.sp, tint + 'c8', 1.75);
    ctx.setLineDash([]);
    for (let i = 0; i < 32; i++) {
      let u = i * 4.91 + clock * 0.045,
        f = (clock * 0.36 + i * 0.72) % 1;
      dot(
        x + (Math.sin(u) * r * (i % 9)) / 10,
        y + ((Math.cos(u) * r * (i % 9)) / 10) * v.sp - f * 34,
        2 - f,
        tint,
      );
    }
    if (!v.street) {
      const label = (radio ? 'Radiation' : 'Alien colony') + ' · ' + z.days + 'd';
      ctx.fillStyle = '#0b1723e0';
      ctx.beginPath();
      ctx.roundRect(x - 58, y + 12, 116, 24, 8);
      ctx.fill();
      ctx.fillStyle = tint;
      ctx.textAlign = 'center';
      ctx.font = '600 12px Inter, sans-serif';
      ctx.fillText(label, x, y + 28);
    }
    ctx.restore();
  }
  function special(e, v) {
    const { power, t } = e;
    ctx.save();
    ctx.translate(v.sx(e.x, e.z), v.sy(e.x, e.z));
    const scale = Math.min(v.scale, v.H / 71);
    ctx.scale(scale, scale);
    const rng = rand(e.seed);
    if (power === 'people') {
      const q = clamp(t / 1.55);
      ellipse(0, 0, 4 + 9 * q, (4 + 9 * q) * v.sp, '#92ffcb', 0.27);
      for (let i = 0; i < 5; i++) {
        let x = (i - 2) * 2.2,
          y = -18 * (1 - clamp(t * 0.92 + i * 0.038)) ** 2;
        dot(x, y - 1.55, 0.63, '#ffdb9b');
        line('#57faca', 0.78, x, y - 1, x, y);
      }
    } else if (power === 'quake') {
      for (let k = 0; k < 9; k++) {
        let x = 0,
          y = 0;
        for (let j = 0; j < 12; j++) {
          let a = k * 0.698 + rng() * 0.83 - 0.4,
            nx = x + Math.cos(a) * 3.6,
            ny = y + Math.sin(a) * 3.6 * v.sp;
          if (j < t * 13) {
            line('#352935', 1.65 - j * 0.12, x, y, nx, ny);
            line('#f99458', 0.38 - j * 0.025, x, y, nx, ny);
          }
          x = nx;
          y = ny;
        }
      }
      for (let i = 0; i < 45; i++)
        dot((rng() - 0.5) * 72, (rng() - 0.5) * 38 - t * 3, rng() * 4 + 1, '#cca88a69');
    } else if (power === 'tsunami') wave(t + 1.95, v.sp);
    else if (power === 'aliens') {
      for (let i = -1; i <= 1; i++) {
        const x = 22 * i + Math.sin(t * 2 + i) * 7,
          h = -30 + Math.abs(i) * 6 + Math.cos(t * 2) * 3;
        poly('#80fadd5b', x - 2, h, x + 2, h, x + 7, 4, x - 7, 4);
        ufo(x, h, i ? 0.6 : 1, t);
      }
    } else {
      const r = power === 'nuke' ? 1.12 : 0.8;
      ctx.scale(r, r);
      let rise = clamp(t * 0.58),
        cool = clamp((t - 2) / 3);
      if (t < 1.9) {
        glow(0, -4, 28 + 16 * t, '#ffce66fc');
        ellipse(0, 0, 31 * t, 31 * t * v.sp, '#fff1adab', 1.08);
      }
      for (let i = 0; i < 52; i++) {
        let dy = (i / 51) * rise * 36,
          hue = t < 1.35 ? '#ffac3c' : i % 2 ? '#91574b' : '#684847';
        const x = (rng() - 0.5) * 9,
          sz = 4 + rng() * 4;
        if (t < 1.12) glow(x, -dy, sz * 1.34, hue + 'c9');
        vapour(x, -dy, sz, i + t * 0.8, 0.62);
      }
      for (let i = 0; i < 61; i++) {
        let a = i * 2.4,
          rad = rise * Math.sqrt(i / 60),
          x = rad * Math.cos(a) * 23,
          y = -35 * rise + rad * Math.sin(a) * 10 - cool * 9;
        const col = cool > 0.33 ? (i % 3 ? '#766569' : '#a07766') : i % 3 ? '#e47434' : '#ffbd51';
        const sz = (7 + rng() * 6) * rise;
        if (t < 1.56) glow(x, y, sz, col + 'a6');
        vapour(x, y, sz, i + t * 0.38, 0.84);
      }
      if (cool < 0.86) glow(0, -36 * rise, 23, '#ffb858cf');
    }
    ctx.restore();
  }

  let shaking = false;
  function draw(v, dt, preview, marker) {
    let ratio = Math.min(1.5, devicePixelRatio);
    if (screen.width !== Math.floor(v.W * ratio) || screen.height !== Math.floor(v.H * ratio)) {
      screen.width = v.W * ratio;
      screen.height = v.H * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    ctx.clearRect(0, 0, v.W, v.H);
    clock += dt;
    const quake = events.find((e) => e.power === 'quake' && e.t < 1.8);
    if (quake || shaking) {
      const k = quake ? 6 * (1 - quake.t / 1.8) : 0;
      document.getElementById('view').style.transform = quake
        ? 'translate(' + Math.sin(clock * 42) * k + 'px,' + Math.cos(clock * 55) * k + 'px) scale(1.04)'
        : '';
      shaking = !!quake;
    }
    for (let z of country.zones) fallout(z, v);
    for (let i = events.length - 1; i >= 0; i--) {
      let e = events[i];
      e.t += dt;
      if (e.t > e.life) {
        events.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = clamp(e.life - e.t);
      if (['nuke', 'atom', 'people', 'tsunami', 'aliens', 'quake'].includes(e.power)) special(e, v);
      else eruption(e, v);
      ctx.restore();
    }
    for (let a of country.arrivals) approach(a, v);
    let p = preview || marker;
    if (p) {
      let x = v.sx(p.x, p.z),
        y = v.sy(p.x, p.z, marker === p ? p.site?.h || 0 : 0),
        r = preview ? v.scale * radii[p.power] : 15;
      const green = !preview || p.power === 'restore' || p.power === 'people';
      ellipse(x, y, r, r * v.sp, green ? '#52ffcf2c' : '#ff7a492c');
      ellipse(x, y, r, r * v.sp, green ? '#69ffcf' : '#ffb088', 2);
      dot(x, y, 3, '#ffffff');
    }
  }
  return {
    trigger,
    draw,
    dispose() {
      screen.remove();
      document.getElementById('view').style.transform = '';
    },
  };
}
