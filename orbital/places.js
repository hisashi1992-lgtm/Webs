// Miniature interpretations. Dimensions are chosen for the game board.
export const places = {
  my: [
    ['Petronas Twin Towers', 'twin', 50],
    ['KLCC Park', 'dome', 6],
  ],
  in: [
    ['Taj Mahal Palace', 'palace', 16],
    ['Gateway of India', 'arch', 9],
  ],
  jp: [
    ['Tokyo Tower', 'lattice', 52],
    ['Sensō-ji', 'pagoda', 14],
  ],
  cn: [
    ['Oriental Pearl Tower', 'pearl', 55],
    ['The Bund', 'clock', 14],
  ],
  au: [
    ['Sydney Opera House', 'sails', 16],
    ['Sydney Tower Eye', 'needle', 33],
  ],
  id: [
    ['National Monument', 'obelisk', 30],
    ['Istiqlal Mosque', 'mosque', 12],
  ],
  ae: [
    ['Burj Khalifa', 'khalifa', 70],
    ['Museum of the Future', 'ring', 12],
  ],
  us: [
    ['Empire State Building', 'empire', 53],
    ['Statue of Liberty', 'liberty', 17],
  ],
  br: [
    ['Christ the Redeemer', 'statue', 25],
    ['Maracanã Stadium', 'stadium', 6],
  ],
  gb: [
    ['Elizabeth Tower', 'clock', 31],
    ['London Eye', 'wheel', 19],
  ],
  za: [
    ['Cape Town Stadium', 'stadium', 9],
    ['Table Mountain', 'mesa', 16],
  ],
  eg: [
    ['Great Pyramid of Giza', 'pyramid', 15],
    ['Cairo Tower', 'needle', 27],
  ],
  ke: [
    ['Kenyatta Conference Centre', 'drum', 27],
    ['Uhuru Park', 'park', 5],
  ],
  ar: [
    ['Obelisco', 'obelisk', 25],
    ['Casa Rosada', 'palazzo', 8],
  ],
  ca: [
    ['Canada Place', 'sails', 13],
    ['Vancouver Lookout', 'needle', 25],
  ],
  mx: [
    ['Torre Latinoamericana', 'setback', 47],
    ['Palacio de Bellas Artes', 'palace', 12],
  ],
  ru: [
    ['Saint Basil’s Cathedral', 'onion', 22],
    ['Spasskaya Tower', 'clock', 17],
  ],
  ng: [
    ['National Theatre', 'stadium', 10],
    ['Freedom Park', 'park', 5],
  ],
  fr: [
    ['Eiffel Tower', 'lattice', 54],
    ['Louvre Pyramid', 'pyramid', 8],
  ],
  nz: [
    ['Sky Tower', 'needle', 51],
    ['Auckland War Memorial Museum', 'columns', 9],
  ],
  pe: [
    ['Lima Cathedral', 'basilica', 17],
    ['Plaza Mayor', 'park', 5],
  ],
  tr: [
    ['Hagia Sophia', 'mosque', 19],
    ['Galata Tower', 'drum', 19],
  ],
  ph: [
    ['Manila Cathedral', 'basilica', 18],
    ['Rizal Monument', 'obelisk', 11],
  ],
  kr: [
    ['Lotte World Tower', 'taper', 58],
    ['Gyeongbokgung', 'temple', 10],
  ],
  de: [
    ['Berlin TV Tower', 'sphere', 49],
    ['Brandenburg Gate', 'columns', 9],
  ],
  es: [
    ['Sagrada Família', 'spires', 32],
    ['Park Güell', 'park', 5],
  ],
  th: [
    ['Wat Arun', 'wat', 27],
    ['Grand Palace', 'temple', 12],
  ],
  hk: [
    ['Bank of China Tower', 'bank', 52],
    ['Tsim Sha Tsui Clock Tower', 'clock', 16],
  ],
  tw: [
    ['Taipei 101', 'bamboo', 56],
    ['Chiang Kai-shek Memorial Hall', 'temple', 12],
  ],
  sg: [
    ['Marina Bay Sands', 'sands', 34],
    ['Gardens by the Bay', 'grove', 13],
  ],
  vn: [
    ['Bitexco Financial Tower', 'fin', 45],
    ['Ben Thanh Market', 'clock', 9],
  ],
  mo: [
    ['Grand Lisboa', 'lotus', 39],
    ['Ruins of St Paul’s', 'facade', 11],
  ],
  kh: [
    ['Angkor Wat', 'angkor', 19],
    ['Royal Gardens', 'park', 5],
  ],
  la: [
    ['Pha That Luang', 'stupa', 21],
    ['Patuxai', 'arch', 12],
  ],
  bd: [
    ['National Parliament House', 'assembly', 14],
    ['Lalbagh Fort', 'palazzo', 8],
  ],
  pk: [
    ['Faisal Mosque', 'tent', 18],
    ['Pakistan Monument', 'sails', 9],
  ],
  lk: [
    ['Lotus Tower', 'lotus', 50],
    ['Independence Memorial Hall', 'columns', 8],
  ],
  np: [
    ['Boudhanath Stupa', 'stupa', 17],
    ['Durbar Square', 'pagoda', 12],
  ],
  mm: [
    ['Shwedagon Pagoda', 'stupa', 30],
    ['Sule Pagoda', 'wat', 12],
  ],
  mn: [
    ['Blue Sky Tower', 'fin', 35],
    ['Sükhbaatar Square', 'statue', 13],
  ],
};
export const frontier = { x: -96, z: 24 };
export function preparePlaces(country, plots, sites) {
  // Retain legacy ids and random streams so existing damage stays on the same blocks.
  for (const p of plots.values()) {
    if (p.i >= -5 && p.i <= -3 && p.j >= 0 && p.j <= 2) {
      p.wild = true;
      p.hill = false;
      p.mountain = null;
      p.buildings.forEach((a) => sites.delete(a.id));
      p.buildings.length = 0;
      p.trees = p.trees.filter((t) => Math.abs(t.x - p.x) > 8 || Math.abs(t.z - p.z) > 8);
    }
    if (p.i !== 0 || (p.j !== 0 && p.j !== 1)) continue;
    const [label, kind, h] = places[country.id][p.j];
    for (const a of p.buildings) {
      a.label = label;
      a.type = kind;
      a.h = h;
      if (kind !== 'twin') {
        a.w = ['needle', 'sphere', 'pearl', 'lotus', 'clock', 'obelisk'].includes(kind)
          ? 5
          : kind === 'bank'
            ? 10
            : kind === 'bamboo'
              ? 9
              : 14;
        a.d = kind === 'wheel' ? 4 : a.w * 0.85;
      }
    }
  }
}
const ivory = '#ded4c3',
  brick = '#995641',
  stone = '#c9b79e',
  gold = '#bb9150',
  blue = '#627682',
  teal = '#627f80',
  pale = '#bec4c3';
export function shape(a, f, country, level) {
  const h = a.h,
    k = a.type,
    id = country.id;
  const box = (w, d, dy, c, y = 0, x = 0, z = 0) => f('box', w, d, dy, c, y, x, z);
  const disk = (w, dy, c, y = 0, x = 0, z = 0) => f('cap', w, w, dy, c, y, x, z);
  const point = (w, dy, c, y = 0, x = 0, z = 0) => f('cone', w, w, dy, c, y, x, z);
  const orb = (w, dy, c, y = 0, x = 0, z = 0) => f('rock', w, w, dy, c, y, x, z);
  const body = (w, d, dy, c, y = 0, x = 0, z = 0) => f('glass', w, d, dy, c, y, x, z);
  const roof = (w, d, dy, c, y = 0, x = 0, z = 0) => f('pyramid', w, d, dy, c, y, x, z);
  const dome = (w, dy, c, y = 0, x = 0, z = 0) => f('shell', w, w, dy, c, y, x, z);
  const grad = (i, n) => i / n;
  if (k === 'bank') {
    // Four interlocked shafts. The facade carries the continuous diagonal trusses.
    for (let i = 0; i < 4; i++) {
      const x = i % 2 ? 2.46 : -2.46,
        z = i < 2 ? 2.46 : -2.46,
        H = [27, 18, 42, 36][i];
      f('glass', 4.92, 4.92, H, '#4b6274', 0, x, z, 'bank');
      f('slope', 4.92, 4.92, 3.6, '#8393a0', H, x, z, i % 2 ? 'west' : 'east');
      for (let side of [-1, 1]) {
        box(0.102, 0.102, H, '#d2d2cb', 0, x + side * 2.45, z + (i < 2 ? 2.45 : -2.45));
      }
    }
    for (let x of [-4.72, -0.22]) {
      disk(0.14, 8.7, '#aeaead', 42.6, x, -2);
      disk(0.06, 0.7, '#d6d4cd', 51.3, x, -2);
    }
    box(12, 11, 0.46, '#858480');
    f('glass', 11, 10, 1.85, blue, 0.46, 0, 0, 'wall13');
  } else if (k === 'bamboo') {
    f('glass', 9.6, 9.6, 9, '#638682', 0, 0, 0, 'wall6');
    for (let i = 0; i < 8; i++) {
      const y = 9 + 5 * i;
      f('flare', 7.93, 7.93, 4.94, '#477877', y, 0, 0, 'wall6');
      box(8.04, 8.04, 0.12, '#b3c5bd', y + 4.91);
      if (!level) for (const side of [-1, 1]) box(0.44, 8, 0.43, '#647a71', y + 4.25, side * 3.51);
    }
    body(3.18, 3.18, 2.51, teal, 49);
    disk(0.94, 1.24, pale, 51.5);
    point(0.39, 3.7, pale, 52.7);
  } else if (k === 'sands') {
    for (let i = -1; i <= 1; i++) {
      body(4, 7, 29, '#47749a', 0, i * 6);
      for (let s of [-1, 1]) box(0.45, 7.4, 29, ivory, 0, i * 6 + s * 1.96);
    }
    box(19, 8, 2, ivory, 29);
    box(17, 7, 0.32, '#608e97', 31);
    for (let i = -3; i <= 3; i++) orb(1.7, 1.6, '#639648', 31, i * 2, -2);
  } else if (['pearl', 'sphere', 'needle', 'lotus', 'drum'].includes(k)) {
    let hue = id === 'mo' ? gold : k === 'pearl' ? '#c54467' : k === 'lotus' ? '#cb5c94' : pale;
    let drum = k === 'drum';
    f('round', drum ? 9 : 2.6, drum ? 9 : 2.6, h * 0.76, drum ? stone : pale);
    if (k === 'pearl') {
      for (let i of [-1, 1]) disk(1.35, h * 0.62, ivory, 0, i * 2.18);
      orb(12, 12, hue, h * 0.17);
      disk(11, 0.95, pale, h * 0.27);
    }
    if (k === 'lotus')
      for (let i = 0; i < 10; i++)
        orb(
          id === 'mo' ? 7 : 3.7,
          h * 0.27,
          i % 2 ? hue : '#f4bd61',
          h * 0.55,
          Math.cos(i * 0.628) * 4,
          Math.sin(i * 0.628) * 4,
        );
    if (k === 'needle' || drum) {
      disk(11, h * 0.11, blue, h * 0.65);
      disk(11.7, 1, ivory, h * 0.72);
    } else {
      orb(8.6, h * 0.17, hue, h * 0.61);
      disk(8.8, 0.62, teal, h * 0.69);
    }
    point(drum ? 9.5 : 1.4, h * 0.24, drum ? teal : ivory, h * 0.76);
  } else if (k === 'fin' || k === 'taper' || k === 'khalifa' || k === 'setback') {
    let steps = k === 'taper' ? 15 : k === 'khalifa' ? 9 : 7;
    for (let i = 0; i < steps; i++) {
      let t = grad(i, steps),
        w = k === 'fin' ? 8.8 - 3 * t : 12 - 9 * t,
        y = (h * 0.9) / steps;
      body(
        w,
        w,
        y + 0.02,
        k === 'fin' ? '#488cbc' : '#7da4b5',
        i * y,
        k === 'fin' ? 2 * Math.sin(t * 3) - 1 : 0,
      );
      if (k !== 'taper') box(w + 0.2, w + 0.2, 0.28, ivory, (i + 1) * y);
      if (k === 'khalifa' && i < 5) disk(5, 6.8, '#a2c7d6', i * y, i % 2 ? 4 : -4, 2);
    }
    if (k === 'fin') disk(7, 0.85, pale, h * 0.63, 5, 1);
    point(1.2, h * 0.1, ivory, h * 0.9);
  } else if (k === 'clock') {
    const c = id === 'hk' ? brick : id === 'gb' ? '#cc9d60' : ivory;
    body(4.8, 4.8, h * 0.55, c);
    box(5, 5, h * 0.2, c, h * 0.55);
    box(5.5, 5.5, 0.44, gold, h * 0.75);
    roof(5.4, 5.4, h * 0.24, teal, h * 0.76);
    for (let s of [-1, 1]) {
      f('rock', 2.2, 0.34, 2.2, ivory, h * 0.65 - 1, s * 0.02, s * 2.55);
      box(0.15, 0.24, 0.83, '#423e38', h * 0.65, 0, 2.72 * s);
      box(0.75, 0.22, 0.14, '#423e38', h * 0.65, 0.32, 2.72 * s);
    }
    if (id === 'vn' || id === 'cn') for (let i of [-1, 1]) body(5, 5, h * 0.4, ivory, 0, 5 * i);
  } else if (k === 'lattice') {
    const c = id === 'jp' ? '#ee482c' : '#936745';
    for (let i = 0; i < 18; i++) {
      let t = i / 18,
        d = 5.7 * (1 - t) ** 2 + 0.34;
      for (let x of [-1, 1])
        for (let z of [-1, 1])
          box(1.5 - t, 1.5 - t, h * 0.046, id === 'jp' && i % 5 > 2 ? ivory : c, h * 0.045 * i, d * x, d * z);
      if ([4, 9, 15].includes(i)) box(d * 2 + 2.8, d * 2 + 2.8, 1.1, stone, h * 0.045 * i);
    }
    point(1, h * 0.2, pale, h * 0.8);
  } else if (
    k === 'stupa' ||
    k === 'wat' ||
    k === 'angkor' ||
    k === 'spires' ||
    k === 'pagoda' ||
    k === 'temple'
  ) {
    const c = k === 'angkor' ? stone : k === 'wat' ? ivory : k === 'spires' ? '#ccaa79' : gold;
    box(15, 12, h * 0.13, stone);
    if (k === 'pagoda' || k === 'temple') {
      let n = k === 'temple' ? 2 : 4;
      for (let i = 0; i < n; i++) {
        const w = 14 - i * 2,
          y = h * 0.13 + (i * h * 0.78) / n;
        body(w * 0.72, w * 0.62, (h * 0.48) / n, id === 'tw' ? ivory : brick, y);
        roof(
          w,
          w * 0.85,
          (h * 0.3) / n,
          id === 'tw' ? '#344964' : id === 'th' ? gold : '#314d51',
          y + (h * 0.48) / n,
        );
      }
      point(0.82, h * 0.1, gold, h * 0.9);
    } else {
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++) {
          if (Math.abs(i) + Math.abs(j) === 1) continue;
          let H = h * (i ? (k === 'spires' ? 0.74 : 0.46) : 0.87),
            x = i * 4.8,
            z = j * 3.8;
          if (!i && k === 'stupa') {
            dome(11, H * 0.43, id === 'np' ? ivory : gold, h * 0.13);
          } else disk(i ? 3 : 6, H * 0.31, c, h * 0.13, x, z);
          point(i ? 3.3 : 6.3, H * 0.69, c, h * 0.13 + H * 0.31, x, z);
          for (let n = 1; n <= 3; n++)
            disk((i ? 3.2 : 6) * (1 - n * 0.18), 0.38, gold, h * 0.13 + H * (0.32 + 0.13 * n), x, z);
        }
    }
  } else if (k === 'grove') {
    for (let i = -1; i <= 1; i++) {
      let H = h - (i ? 3 : 0);
      disk(1.2, H - 3, '#984476', 0, 5 * i);
      for (let q = 0; q < 5; q++) disk(2 + q, 0.59, q % 2 ? '#b76091' : '#65904e', H - 3 + q * 0.56, 5 * i);
    }
  } else if (k === 'wheel' || k === 'ring') {
    for (let i = 0; i < 36; i++) {
      let x = Math.cos((i * Math.PI) / 18),
        y = Math.sin((i * Math.PI) / 18);
      orb(
        k === 'wheel' ? 1.35 : 4,
        k === 'wheel' ? 1.35 : 3.5,
        i % 3 ? ivory : blue,
        h * 0.46 + y * h * 0.41,
        x * 7,
      );
      if (i % 3 === 0 && k === 'wheel')
        for (let j = 1; j < 7; j++) box(0.26, 0.26, 0.28, ivory, h * 0.5 + (y * h * 0.41 * j) / 7, x * j);
    }
    for (let i of [-1, 1]) box(0.73, 1, h * 0.5, stone, 0, i);
  } else if (k === 'stadium') {
    for (let i = 0; i < 26; i++) {
      let t = (i * Math.PI) / 13;
      box(
        2.75,
        2.4,
        h * (0.84 + 0.16 * Math.cos(t * 2)),
        i % 3 ? ivory : pale,
        0,
        7 * Math.cos(t),
        5.3 * Math.sin(t),
      );
    }
    box(10, 7, 0.6, '#6aab60');
  } else if (k === 'sails' || k === 'tent') {
    box(17, 12, 2, stone);
    for (let n = 0; n < 5; n++) {
      let t = n / 4;
      roof(
        k === 'tent' ? 12 : 6.8,
        9,
        (h - 2) * (0.63 + 0.37 * Math.sin(t * 3)),
        n % 2 ? pale : ivory,
        2,
        (n - 2) * 2.65,
        Math.sin(n) * 1.4,
      );
    }
    if (k === 'tent') for (let x of [-1, 1]) for (let z of [-1, 1]) point(1.2, h, ivory, 0, x * 7, z * 5);
  } else if (k === 'statue' || k === 'liberty') {
    const c = k === 'liberty' ? '#60a991' : '#efe9d8';
    box(7, 6, h * 0.25, stone);
    point(5, h * 0.63, c, h * 0.22);
    box(2.8, 2, h * 0.23, c, h * 0.55);
    orb(2.65, 2.66, c, h * 0.74);
    if (k === 'liberty') {
      box(1, 1, h * 0.34, c, h * 0.58, 1.57);
      orb(1.55, 1.55, gold, h * 0.92, 1.57);
    } else box(13, 1.55, 1.45, c, h * 0.65);
  } else if (k === 'park' || k === 'mesa') {
    if (k === 'park') {
      disk(8, 1, pale);
      disk(7, 0.32, '#42aacc', 1);
      point(1.45, 4, '#acf7ff', 1);
    } else {
      orb(19, 17, '#80816a', -3);
      box(13, 10, 2, '#879765', 11);
    }
  } else if (k === 'obelisk') {
    box(7, 7, 2, stone);
    box(2.6, 2.6, h * 0.75, ivory, 2);
    point(2.9, h * 0.17, id === 'id' ? gold : ivory, 2 + h * 0.74);
  } else if (['basilica', 'mosque', 'onion'].includes(k)) {
    body(12, 10, h * 0.39, ivory);
    dome(8, h * 0.34, id === 'ru' ? '#37ad79' : '#7fa49f', h * 0.38);
    for (let i of [-1, 1])
      for (let j of [-1, 1]) {
        let col = id === 'ru' ? (j * i < 0 ? gold : teal) : id === 'ph' ? stone : ivory;
        disk(k === 'mosque' ? 1.1 : 3, h * 0.72, id === 'ru' ? brick : stone, 0, i * 5.5, j * 4.3);
        if (k === 'mosque') point(1.3, h * 0.28, teal, h * 0.72, i * 5.5, j * 4.3);
        else {
          orb(3.8, h * 0.2, col, h * 0.7, i * 5.5, j * 4.3);
          point(0.85, h * 0.1, gold, h * 0.9, i * 5.5, j * 4.3);
        }
      }
  } else if (['arch', 'columns', 'facade', 'assembly', 'palazzo'].includes(k)) {
    const col = id === 'ar' ? '#edac99' : k === 'assembly' ? '#c7cbc4' : stone;
    if (k === 'facade') {
      for (let j = 0; j < 4; j++) body(14 - j * 2, 1, h * 0.23, col, j * h * 0.23);
    } else {
      if (k === 'assembly' || k === 'palazzo') body(13, 9, h * 0.68, col);
      for (let i of [-1, 1])
        for (let j = 0; j < 3; j++) box(k === 'arch' ? 1.62 : 1, 5, h * 0.73, col, 0, i * (2.5 + j * 2), 2);
      box(15, 7, h * 0.17, col, h * 0.73);
      roof(12, 7, h * 0.13, teal, h * 0.9);
    }
  } else return false;
  return true;
}
