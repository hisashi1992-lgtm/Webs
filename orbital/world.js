import { evolve } from './life.js';
// Country values belong to the sandbox, including its changing political attitudes.
export const records = [
  ['my', 'Malaysia', 'Kuala Lumpur', 3.14, 101.69, 34752160, 24, 0, 'tropical'],
  ['in', 'India', 'Mumbai', 19.08, 72.88, 1428733000, 54, 1, 'tropical'],
  ['jp', 'Japan', 'Tokyo', 35.68, 139.69, 123294510, 21, 1, 'island'],
  ['cn', 'China', 'Shanghai', 31.23, 121.47, 1412400000, 48, 2, 'delta'],
  ['au', 'Australia', 'Sydney', -33.87, 151.21, 26761300, 17, 0, 'island'],
  ['id', 'Indonesia', 'Jakarta', -6.2, 106.85, 277530000, 39, 1, 'tropical'],
  ['ae', 'UAE', 'Dubai', 25.2, 55.27, 10240000, 33, 2, 'desert'],
  ['us', 'United States', 'New York', 40.71, -74.01, 339621417, 28, 1, 'grid'],
  ['br', 'Brazil', 'Rio de Janeiro', -22.91, -43.17, 216428000, 27, 0, 'tropical'],
  ['gb', 'United Kingdom', 'London', 51.51, -0.13, 67981000, 26, 1, 'old'],
  ['za', 'South Africa', 'Cape Town', -33.92, 18.42, 60620000, 37, 1, 'island'],
  ['eg', 'Egypt', 'Cairo', 30.04, 31.24, 112716000, 46, 1, 'desert'],
  ['ke', 'Kenya', 'Nairobi', -1.29, 36.82, 55100000, 19, 0, 'delta'],
  ['ar', 'Argentina', 'Buenos Aires', -34.6, -58.38, 45770000, 22, 1, 'old'],
  ['ca', 'Canada', 'Vancouver', 49.28, -123.12, 39900000, 15, 0, 'island'],
  ['mx', 'Mexico', 'Mexico City', 19.43, -99.13, 128450000, 49, 2, 'delta'],
  ['ru', 'Russia', 'Moscow', 55.75, 37.62, 144216000, 32, 1, 'old'],
  ['ng', 'Nigeria', 'Lagos', 6.53, 3.38, 223805000, 41, 2, 'tropical'],
  ['fr', 'France', 'Paris', 48.86, 2.35, 68170000, 23, 0, 'old'],
  ['nz', 'New Zealand', 'Auckland', -36.85, 174.76, 5225000, 11, 0, 'island'],
  ['pe', 'Peru', 'Lima', -12.05, -77.04, 34352000, 35, 1, 'desert'],
  ['tr', 'Türkiye', 'Istanbul', 41, 28.98, 85816000, 31, 2, 'old'],
  ['ph', 'Philippines', 'Manila', 14.6, 120.98, 117337000, 36, 0, 'tropical'],
  ['kr', 'South Korea', 'Seoul', 37.57, 126.98, 51720000, 29, 1, 'grid'],
  ['de', 'Germany', 'Berlin', 52.52, 13.4, 83642000, 22, 2, 'old'],
  ['es', 'Spain', 'Barcelona', 41.39, 2.17, 48345000, 18, 0, 'old'],
  ['th', 'Thailand', 'Bangkok', 13.76, 100.5, 71810000, 42, 0, 'tropical'],
  ['hk', 'Hong Kong', 'Hong Kong', 22.28, 114.16, 7500000, 30, 1, 'island'],
  ['tw', 'Taiwan', 'Taipei', 25.03, 121.56, 23500000, 29, 0, 'island'],
  ['sg', 'Singapore', 'Singapore', 1.29, 103.86, 5950000, 17, 0, 'island'],
  ['vn', 'Vietnam', 'Ho Chi Minh City', 10.78, 106.7, 99120000, 38, 1, 'tropical'],
  ['mo', 'Macao', 'Macao', 22.19, 113.54, 701000, 21, 0, 'island'],
  ['kh', 'Cambodia', 'Siem Reap', 13.36, 103.86, 16950000, 28, 0, 'tropical'],
  ['la', 'Laos', 'Vientiane', 17.97, 102.61, 7700000, 18, 0, 'tropical'],
  ['bd', 'Bangladesh', 'Dhaka', 23.81, 90.41, 172000000, 53, 1, 'delta'],
  ['pk', 'Pakistan', 'Islamabad', 33.69, 73.04, 245000000, 41, 1, 'grid'],
  ['lk', 'Sri Lanka', 'Colombo', 6.93, 79.86, 22100000, 27, 0, 'tropical'],
  ['np', 'Nepal', 'Kathmandu', 27.72, 85.32, 30600000, 33, 0, 'old'],
  ['mm', 'Myanmar', 'Yangon', 16.84, 96.17, 54600000, 31, 1, 'tropical'],
  ['mn', 'Mongolia', 'Ulaanbaatar', 47.92, 106.92, 3500000, 20, 1, 'old'],
];
export const cultures = ['Peaceful', 'Defensive', 'Aggressive'];
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const rand = (seed) => () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
export const circleDist = (a, b) =>
  Math.acos(
    clamp(
      Math.sin((a.lat * Math.PI) / 180) * Math.sin((b.lat * Math.PI) / 180) +
        Math.cos((a.lat * Math.PI) / 180) *
          Math.cos((b.lat * Math.PI) / 180) *
          Math.cos(((a.lon - b.lon) * Math.PI) / 180),
      -1,
      1,
    ),
  );
export const nations = records.map(([id, name, city, lat, lon, base, smog, temper, style], index) => ({
  id,
  name,
  city,
  lat,
  lon,
  base,
  pop: base,
  smog,
  temper,
  style,
  index,
  control: 100,
  owner: null,
  enemy: null,
  damage: [],
  recovery: 0,
  rebuilding: [],
  settlements: [],
  zones: [],
  arrivals: [],
  cones: [],
  tech: ['hk', 'tw', 'sg', 'jp', 'kr', 'cn'].includes(id) ? 14 : 0,
}));
export const findCountry = (id) => nations.find((c) => c.id === id);
export const world = { day: 1, events: [], wars: [] };
export const powers = {
  inspect: 'Inspect',
  people: 'People',
  twister: 'Tornado',
  volcano: 'Volcano',
  meteor: 'Meteor',
  restore: 'Restore',
  tsunami: 'Tsunami',
  quake: 'Earthquake',
  storm: 'Lightning',
  atom: 'Atom Boom',
  nuke: 'Nuke',
  aliens: 'Aliens',
  invasion: 'Invasion',
};
export const radii = {
  people: 6,
  twister: 18,
  volcano: 27,
  meteor: 25,
  storm: 14,
  invasion: 20,
  restore: 34,
  quake: 37,
  tsunami: 43,
  atom: 29,
  nuke: 52,
  aliens: 28,
};
const saveKey = 'orbital.world.v1';
export function save(current) {
  try {
    localStorage.setItem(saveKey, JSON.stringify({ world, nations, current: current.id }));
  } catch {}
}
export function load() {
  try {
    const data = JSON.parse(localStorage.getItem(saveKey));
    if (Array.isArray(data?.nations)) {
      Object.assign(world, data.world);
      for (const c of nations) {
        const previous = data.nations.find((n) => n.id === c.id);
        if (!previous) continue;
        for (const k of [
          'pop',
          'smog',
          'temper',
          'control',
          'owner',
          'enemy',
          'damage',
          'cones',
          'rebuilding',
          'zones',
          'arrivals',
          'tech',
        ])
          if (previous[k] !== undefined) c[k] = previous[k];
        // The earlier village format stored a plot key and foundation day. Keep its
        // visual stage on upgrade without counting existing citizens twice.
        c.settlements = (previous.settlements || []).flatMap((s) => {
          const id = s.id ?? s.plot;
          if (!id || !/^[-]?\d+,[-]?\d+$/.test(id)) return [];
          if (s.id) return [s];
          let [x, z] = id.split(',').map((q) => Number(q) * 24);
          const age = Math.max(0, world.day - s.day);
          return [
            {
              id,
              x,
              z,
              age,
              pop: age >= 10 ? 105 : age >= 4 ? 53 : 9,
              frontier: true,
              style: 'local',
              queue: [],
            },
          ];
        });
        // The nine new plots set aside for the wildlands have no original buildings.
        c.damage = c.damage.filter((id) => !/^-(3|4|5),[0-2]_/.test(id));
      }
      return findCountry(data.current) || nations[0];
    }
  } catch {}
  return nations[0];
}
export function reset() {
  try {
    localStorage.removeItem(saveKey);
  } catch {}
  location.reload();
}
export function log(msg, place) {
  world.events.unshift({ msg, day: world.day, id: place.id });
  world.events.length = Math.min(world.events.length, 36);
}
export function strike(c, power, weight) {
  const healed = power === 'restore',
    scale = clamp(weight / 12, 0.15, 2.5);
  let pop = Math.floor(c.pop * (0.0006 + 0.0007 * scale) * (power === 'volcano' ? 1.7 : 1));
  if (healed)
    pop = -Math.min(c.base + Math.floor(c.base * 0.01) - c.pop, Math.floor(c.base * 0.0025 * scale));
  if (healed) pop = Math.min(pop, 0);
  if (!weight) pop = 0;
  if (power === 'nuke' || power === 'atom') c.smog = Math.min(100, c.smog + (power === 'nuke' ? 22 : 12));
  c.pop = Math.max(0, c.pop - pop);
  c.smog = clamp(c.smog + (healed ? -6 : power === 'volcano' ? 10 : weight ? 3 : 0) * scale, 0, 100);
  if (healed) {
    c.control = clamp(c.control + 32, 0, 100);
    if (c.owner && c.control >= 100) {
      log(c.name + ' regained independence', c);
      c.owner = null;
    }
  }
  log((healed ? 'Restoration' : powers[power]) + ' · ' + c.city, c);
  return pop;
}
export function beginWar(a, b) {
  if (a === b || b.enemy || b.owner === a.id || a.owner === b.id) return false;
  b.enemy = a.id;
  world.wars.push({ from: a.id, to: b.id, duration: 0 });
  log(a.name + ' launched an invasion of ' + b.name, b);
  return true;
}
export function nearest(c, filter) {
  return nations.filter((t) => t !== c && filter(t)).sort((a, b) => circleDist(a, c) - circleDist(b, c))[0];
}
export function attackerFor(b) {
  return (
    nearest(b, (t) => !t.owner && t.temper === 2 && t.id !== b.owner) || nearest(b, (t) => t.id !== b.owner)
  );
}
export function nextDay(onEvent) {
  let day = ++world.day;
  for (let c of nations) {
    evolve(c, day, log);
    c.pop = Math.round(c.pop * (1 + 0.000045 * (1 - c.smog / 75)));
    c.smog = clamp(c.smog + (c.enemy ? 0.25 : c.temper === 0 ? -0.028 : 0.023), 4, 100);
    if (!c.enemy) c.control = clamp(c.control + (c.owner ? 1.6 : 3), 0, 100);
    if (c.owner && c.control >= 100) {
      c.owner = null;
      log(c.name + ' regained independence', c);
    }
    if (day % 21 === 0 && c.index === Math.floor(day / 21) % nations.length) c.temper = (c.temper + 1) % 3;
  }
  world.wars = world.wars.filter((w) => {
    const a = findCountry(w.from),
      b = findCountry(w.to);
    w.duration++;
    b.control -= b.temper === 1 ? 9 : 15;
    b.pop = Math.round(b.pop * 0.9997);
    if (b.control <= 0) {
      b.control = 0;
      b.enemy = null;
      b.owner = a.id;
      log(a.name + ' conquered ' + b.name, b);
      onEvent(b, 'conquered');
      return false;
    }
    if (w.duration >= 10) {
      b.enemy = null;
      log(b.name + ' repelled ' + a.name, b);
      onEvent(b, 'repelled');
      return false;
    }
    if (w.duration % 4 === 0) onEvent(b, 'raid');
    return true;
  });
  if (day % 7 === 4 && world.wars.length < 4) {
    const candidates = nations.filter(
      (c) => c.temper === 2 && !c.owner && !c.enemy && !world.wars.some((w) => w.from === c.id),
    );
    const a = candidates[(Math.floor(day / 7) * 5 + 1) % candidates.length];
    if (!a) return;
    const b = nearest(
      a,
      (t) => !t.owner && !t.enemy && !world.wars.some((w) => w.from === t.id) && t.control > 85,
    );
    if (b && beginWar(a, b)) onEvent(b, 'invasion');
  }
}
