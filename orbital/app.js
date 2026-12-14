import { preloadSurfaces } from './surfaces.js';
import { cityDoubleTap } from './gestures.js';
import { places, frontier } from './places.js';
import { communities } from './walkers.js';
import { districtEra, stage, eras, delay, schedule, advance, affect, localZone } from './life.js';
import { landscape } from './districts.js';
import { radii, log } from './world.js';
import { software } from './software.js';
import * as T from './lib/three.module.min.js';
import {
  nations,
  world,
  findCountry,
  clamp,
  load,
  save,
  reset,
  cultures,
  powers,
  nextDay,
  beginWar,
  attackerFor,
  circleDist,
  strike,
} from './world.js';
import { icon } from './icons.js';
import { illustration } from './powers.js';
import { buildPlanet, sky } from './planet.js';
import { buildCity } from './city.js';
import { sound } from './sound.js';
const $ = (id) => document.getElementById(id),
  canvas = $('view'),
  dialog = $('dialog');
const num = (n) => Math.round(n).toLocaleString('en-US');
const count = (n, word) => num(n) + ' ' + word + (n === 1 ? '' : 's');
const state = { current: load(), z: 0, goal: 0, lat: 14, lon: 105, power: 'inspect', city: false, time: 0 };
let s = state,
  country = s.current,
  city,
  planet,
  renderer;
if (country.index) {
  s.lat = country.lat;
  s.lon = country.lon;
}
let speed = 1,
  paused = false,
  auto = true,
  pixelRatio = 1,
  lastHud = '',
  dayTime = 0,
  aim = null,
  toastTimer;
let pendingPower = null;
function toast(msg) {
  clearTimeout(toastTimer);
  $('toast').textContent = msg;
  $('toast').classList.add('visible');
  toastTimer = setTimeout(() => $('toast').classList.remove('visible'), 3300);
}
function closePop() {
  $('pop').hidden = true;
  city?.unmark();
}
function panel(title, html) {
  dialog.innerHTML =
    '<div class="dialoghead"><h2>' +
    title +
    '</h2><button aria-label="Close" id="dismiss">' +
    icon('x') +
    '</button></div>' +
    html;
  $('dismiss').onclick = () => dialog.close();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.onclick = (e) => {
  if (e.target === dialog) {
    let r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  }
};
const detectDoubleTap = cityDoubleTap();
let dragRotate = true,
  style = 'local',
  moveAfterLoad = null,
  extra = 'meteor',
  toolbarKey = '';
const asia = 'my in cn jp id ae ph kr th hk tw sg vn mo kh la bd pk lk np mm mn'.split(' ');
function toolbar() {
  const fixed = ['inspect', 'people', 'twister', 'volcano', 'restore'];
  if (!fixed.includes(s.power)) extra = s.power;
  if (toolbarKey === extra) return;
  toolbarKey = extra;
  $('tools').replaceChildren();
  for (let k of ['inspect', 'people', 'twister', 'volcano', extra, 'restore', 'more']) {
    const b = document.createElement('button');
    b.id = k;
    b.className = 'power';
    b.innerHTML = illustration(k) + (powers[k] || 'More');
    b.onclick =
      k === 'more'
        ? allPowers
        : () => {
            if (k === 'people' && s.power === 'people') choosePeople();
            else selectPower(k);
          };
    $('tools').append(b);
  }
}
function allPowers() {
  const group = (title, ids) =>
    '<h3>' +
    title +
    '</h3><div class="powergrid">' +
    ids
      .map(
        (k) =>
          '<button class="power" aria-pressed="' +
          (k === s.power) +
          '" data-key="' +
          k +
          '">' +
          illustration(k) +
          powers[k] +
          '</button>',
      )
      .join('') +
    '</div>';
  panel(
    'Powers',
    group('Life & recovery', ['inspect', 'people', 'restore']) +
      group('Natural disasters', ['twister', 'volcano', 'meteor', 'quake', 'tsunami', 'storm']) +
      group('World events', ['atom', 'nuke', 'aliens', 'invasion']),
  );
  for (let b of dialog.querySelectorAll('[data-key]'))
    b.onclick = () => {
      dialog.close();
      const k = b.dataset.key;
      if (k !== s.power) selectPower(k);
      if (k === 'people') choosePeople();
    };
}
function choosePeople() {
  panel(
    'New residents',
    '<p>Drop five settlers on land. They build homes in the wildlands or repair nearby ruins. Choose a community style for the new arrivals.</p>' +
      Object.entries(communities)
        .map(
          ([id, name]) =>
            '<button class="row ' +
            (style === id ? 'on' : '') +
            '" data-people="' +
            id +
            '">' +
            icon('users-round', 18) +
            name +
            (style === id ? '<small>Selected</small>' : '') +
            '</button>',
        )
        .join('') +
      '<button id="goWild" class="primary">Find open land</button>',
  );
  $('goWild').onclick = () => {
    dialog.close();
    visit(frontier, 1.02);
    s.power = 'people';
    hud(true);
  };
  for (let b of dialog.querySelectorAll('[data-people]'))
    b.onclick = () => {
      style = b.dataset.people;
      dialog.close();
      s.power = 'people';
      hud(true);
      toast('Tap land to add five residents');
    };
}
function inspectStreet(p) {
  if (!s.city || !city) return;
  closePop();
  s.power = 'inspect';
  s.goal = 1.375;
  city.street(p);
  hud(true);
}
function visit(point, z = 0.936) {
  closePop();
  s.power = 'inspect';
  if (!s.city || !city) {
    moveAfterLoad = { point, z };
    center(country);
    s.goal = z;
  } else {
    s.goal = z;
    city.recenter();
    city.fly(point.x, point.z);
    city.mark(point);
  }
  hud(true);
}
function showPlaces() {
  const c = country,
    targets = [];
  function row(pt, label, sub, ic = 'map-pin', z = 0.936) {
    const i = targets.push({ pt, z }) - 1;
    return (
      '<button class="row" data-go="' +
      i +
      '">' +
      icon(ic, 18) +
      '<b>' +
      label +
      '</b><small>' +
      sub +
      '</small></button>'
    );
  }
  panel(
    c.city,
    '<p>' +
      districtEra(c) +
      ' · ' +
      count(c.settlements.length, 'settlement') +
      ' · ' +
      count(c.zones.length, 'active zone') +
      '</p><h3>Landmarks</h3>' +
      places[c.id]
        .map(([name, kind, h], i) =>
          row(
            { x: 0, z: i * 24 },
            name,
            c.damage.includes('0,' + i + '_0') ? 'Damaged' : i ? 'Attraction' : 'City icon',
            i ? 'map-pin' : 'building',
            i ? 1.045 : 0.87,
          ),
        )
        .join('') +
      '<h3>Frontier</h3>' +
      row(frontier, 'Wildlands', 'Settle here', 'leaf', 1.02) +
      (c.settlements.length
        ? '<h3>Settlements</h3>' +
          c.settlements
            .map((q) => row(q, eras[stage(q)], num(q.pop) + ' people · ' + q.age + 'd', 'users-round', 1.06))
            .join('')
        : '') +
      (c.zones.length
        ? '<h3>Active zones</h3>' +
          c.zones
            .map((q) =>
              row(
                q,
                q.kind === 'aliens' ? 'Alien colony' : 'Radiation',
                count(q.days, 'day') + ' left',
                'radio',
                0.91,
              ),
            )
            .join('')
        : '') +
      '<h3>Development</h3><p>Settlers build timber homes at 9 people, a market at 24, towers at 53 and a neon district at 105. Pollution, war and damage can slow development.</p>',
  );
  for (let b of dialog.querySelectorAll('[data-go]'))
    b.onclick = () => {
      const { pt, z } = targets[+b.dataset.go];
      dialog.close();
      visit(pt, z);
      if (pt === frontier) {
        s.power = 'people';
        hud(true);
      } else toast(b.querySelector('b').textContent);
    };
}
function cameraUI() {
  const street = s.goal > 1.205;
  $('places').innerHTML = icon('map-pin', 17) + 'Places';
  $('dragMode').innerHTML = icon(dragRotate ? 'rotate-ccw' : 'hand', 17) + (dragRotate ? 'Rotate' : 'Pan');
  $('dragMode').title = dragRotate ? 'Switch to pan' : 'Switch to rotate';
  $('street').innerHTML = icon(street ? 'building' : 'users-round', 17) + (street ? 'City' : 'Streets');
  $('street').classList.toggle('on', street);
  const focus = city?.position();
  const q =
    (s.power !== 'people' &&
      country.settlements.find((t) => focus && Math.hypot(t.x - focus.x, t.z - focus.z) < 12)) ||
    country.settlements.at(-1);
  const zone = (focus && localZone(country, focus)) || country.zones.at(-1);
  let info = $('statusLine');
  if (s.power === 'people') {
    info.innerHTML =
      icon('users-round') +
      communities[style] +
      (q ? ' · ' + eras[stage(q)] + ' · ' + q.pop : ' · 5 settlers') +
      icon('chevron-down');
    info.onclick = choosePeople;
  } else if (s.city && (q || zone)) {
    info.innerHTML = zone
      ? icon('radio') +
        '<span class="danger">' +
        (zone.kind === 'aliens' ? 'Alien colony' : 'Radiation') +
        ' · ' +
        zone.days +
        'd left</span>'
      : icon('users-round') + eras[stage(q)] + ' · ' + q.pop + ' people';
    info.onclick = showPlaces;
  } else info.innerHTML = '';
  if (s.city && s.power === 'inspect')
    $('prompt').textContent =
      country.city +
      ' · ' +
      (street
        ? 'Street view'
        : dragRotate
          ? 'Drag to rotate · Double-tap for streets'
          : 'Drag to pan · Double-tap for streets');
  if (s.power === 'people')
    $('prompt').textContent = s.city
      ? 'Tap land to settle · Places for wildlands'
      : 'Select a city to add people';
}
function impact(c, k, p) {
  const active = c === country && city && s.city;
  const before = c.pop;
  let n;
  if (active) n = city.act(k, p);
  else {
    let land = landscape(c, true);
    n = affect(c, land, k, p, radii[k]).hit.length;
  }
  if (n < 0) return;
  strike(c, k, n);
  const loss = before - c.pop;
  if (active) {
    sound.effect(k, n > 0 || loss > 0);
    const t =
      k === 'restore'
        ? n
          ? count(n, 'site') + ' restored'
          : 'Area restored'
        : k === 'invasion'
          ? findCountry(c.enemy).name + ' is invading'
          : n === 0
            ? loss
              ? 'Settlement hit'
              : 'No occupied sites hit'
            : count(n, 'site') + ' hit';
    toast(t + (loss ? ' · ' + (loss > 0 ? '−' : '+') + num(Math.abs(loss)) + ' people' : ''));
  }
  save(country);
  hud(true);
}

function hud(force = false) {
  const k = [
    country.id,
    world.day,
    s.city,
    country.pop,
    country.smog,
    country.control,
    country.enemy,
    speed,
    paused,
    s.power,
    dragRotate,
    style,
    s.goal > 1.205,
    sound.enabled,
  ].join();
  if (lastHud === k && !force) return;
  lastHud = k;
  $('flag').src = './flags/' + country.id + '.svg';
  $('name').textContent = country.name;
  $('population').textContent = num(country.pop);
  $('population').style.fontSize = country.pop >= 1e9 ? '12px' : '';
  $('pollution').textContent = Math.round(country.smog) + '%';
  $('pollution').style.color = country.smog > 45 ? '#ffac76' : '#f4ce7d';
  $('culture').textContent = cultures[country.temper];
  $('culture').style.color = ['var(--mint)', '#a2d4ff', '#ffa689'][country.temper];
  $('temperIcon').innerHTML = icon(['leaf', 'shield', 'swords'][country.temper]);
  $('war').textContent = country.enemy
    ? 'Invasion · ' + Math.round(country.control) + '% control'
    : country.owner
      ? 'Occupied by ' + findCountry(country.owner).name
      : '';
  $('enter').innerHTML = s.city ? icon('earth', 18) + 'Globe view' : icon('building', 18) + 'Enter city';
  $('days').title = 'World events · ' + world.wars.length + ' active conflicts';
  $('day').textContent = 'Day ' + world.day;
  $('pause').innerHTML = icon(paused ? 'play' : 'pause', 17);
  $('pause').title = paused ? 'Resume' : 'Pause';
  $('pause').ariaLabel = $('pause').title;
  $('speed').innerHTML = icon('fast-forward', 16) + speed + '×';
  $('volume').innerHTML = icon(sound.enabled ? 'volume-2' : 'volume-x');
  $('volume').title = sound.enabled ? 'Mute' : 'Enable sound';
  toolbar();
  for (let b of document.querySelectorAll('#tools .power'))
    b.setAttribute('aria-pressed', String(b.id === s.power));
  document.body.classList.toggle('armed', s.power !== 'inspect');
  document.body.classList.toggle('city', s.city);
  $('markers').hidden = $('halo').hidden = $('stars').hidden = s.city;
  $('prompt').textContent =
    s.power === 'inspect'
      ? s.city
        ? country.city +
          (innerWidth < 600 ? '  ·  Drag to pan, pinch to zoom' : '  ·  Drag to pan, pinch or scroll to zoom')
        : ''
      : powers[s.power] +
        '  ·  ' +
        (s.city
          ? 'Tap a location'
          : s.power === 'invasion'
            ? 'Choose a target country'
            : 'Choose a city to place it');
  cameraUI();
}
function selectPower(k) {
  detectDoubleTap(null);
  s.power = k === s.power ? 'inspect' : k;
  pendingPower = null;
  closePop();
  hud();
  sound.tap();
}
function center(c) {
  aim = { lat: c.lat, lon: c.lon };
}
function choose(c, into = false) {
  moveAfterLoad = null;
  detectDoubleTap(null);
  let same = c === country,
    previous = country;
  country = s.current = c;
  closePop();
  if (!s.city && s.power !== 'inspect' && !into) {
    if (s.power === 'invasion' && !same) pendingPower = previous;
    into = true;
  }
  if (s.city && !same) {
    city?.dispose();
    city = null;
    s.z = 0.533;
    s.goal = 0.825;
  }
  if (s.city && same) city?.recenter();
  center(c);
  if (into || s.city || (same && !s.city)) s.goal = 0.825;
  else s.goal = 0;
  hud();
  save(country);
}
function goEarth() {
  moveAfterLoad = null;
  s.goal = 0;
  center(country);
  pendingPower = null;
  closePop();
  s.power = 'inspect';
  hud();
}
function closest(p) {
  return nations.reduce((a, b) => (circleDist(p, a) < circleDist(p, b) ? a : b));
}
function zoom(d) {
  closePop();
  let before = s.goal;
  s.goal = clamp(s.goal + d, -0.087, 1.45);
  if (s.city && before <= 1.205 && s.goal > 1.205) city?.street();
  if (d > 0 && s.goal >= 0.29 && before < 0.29 && !s.city) {
    let near = closest(s);
    if (circleDist(country, s) > 0.21 && !aim) {
      s.current = country = near;
      hud();
    }
    center(country);
    s.goal = 0.77;
  }
  if (d < 0 && s.goal < 0.63 && before >= 0.63) s.goal = 0.115;
  if (s.goal > 0.29 && s.goal < 0.63) s.goal = d > 0 ? 0.76 : 0.12;
  hud();
}
function showList() {
  panel(
    'Explore Earth',
    '<input id="searchCity" type="search" placeholder="Search cities and regions" aria-label="Search cities and regions"><div class="tabs"><button id="all" class="on">All ' +
      nations.length +
      '</button><button id="asian">Asia</button></div><div id="destinations" class="cut"></div>',
  );
  let region = false;
  function populate() {
    const q = $('searchCity').value.trim().toLowerCase();
    const set = nations.filter(
      (c) =>
        (!region || asia.includes(c.id)) &&
        (c.name + ' ' + c.city + ' ' + places[c.id].map((p) => p[0]).join(' ') + ' ' + c.id)
          .toLowerCase()
          .includes(q),
    );
    const feature = ['my', 'hk', 'tw', 'cn', 'sg', 'jp', 'in', 'us'];
    const rank = (c) => (feature.includes(c.id) ? feature.indexOf(c.id) : 99);
    set.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
    $('destinations').innerHTML =
      set
        .map(
          (c) =>
            '<button class="row ' +
            (c === country ? 'on' : '') +
            '" data-country="' +
            c.id +
            '"><img class="flag" alt="" src="./flags/' +
            c.id +
            '.svg">' +
            c.name +
            '<small>' +
            (c.name === c.city ? places[c.id][0][0] : c.city) +
            '</small></button>',
        )
        .join('') || '<p>No matching destination</p>';
    $('destinations').scrollTop = 0;
    for (let b of dialog.querySelectorAll('[data-country]'))
      b.onclick = () => {
        dialog.close();
        choose(findCountry(b.dataset.country), s.city);
      };
  }
  $('all').onclick = $('asian').onclick = (e) => {
    region = e.target.id === 'asian';
    $('all').classList.toggle('on', !region);
    $('asian').classList.toggle('on', region);
    populate();
  };
  $('searchCity').oninput = populate;
  populate();
}
function details() {
  const c = country;
  panel(
    c.name,
    '<p>' +
      c.city +
      ' · ' +
      cultures[c.temper] +
      '</p>' +
      [
        ['Population', num(c.pop)],
        ['City era', districtEra(c)],
        ['Settlers', num(c.settlements.reduce((n, s) => n + s.pop, 0))],
        ['Active zones', c.zones.length],
        ['Pollution', Math.round(c.smog) + '%'],
        ['Local control', Math.round(c.control) + '%'],
        ['Government', c.owner ? 'Occupied by ' + findCountry(c.owner).name : 'Independent'],
        [
          'Conflict',
          c.enemy
            ? 'Under attack by ' + findCountry(c.enemy).name
            : world.wars.some((w) => w.from === c.id)
              ? 'On campaign'
              : 'At peace',
        ],
        ['Damaged sites', num(c.damage.length)],
      ]
        .map(([a, b]) => '<div class="row">' + a + '<small>' + b + '</small></div>')
        .join('') +
      '<p>All values and national attitudes are fictional simulation data. Restore damaged areas to reduce pollution and recover control.</p><button id="visit" class="primary">' +
      (s.city ? 'Center city' : 'Enter ' + c.city) +
      '</button>',
  );
  $('visit').onclick = () => {
    dialog.close();
    choose(c, true);
  };
}
function history() {
  $('alert').style.display = 'none';
  panel(
    'World events',
    '<p>Day ' +
      world.day +
      ' · ' +
      world.wars.length +
      ' active conflicts</p>' +
      world.wars
        .map(
          (w) =>
            '<button class="row" data-id="' +
            w.to +
            '">' +
            icon('swords', 19) +
            findCountry(w.from).name +
            ' vs ' +
            findCountry(w.to).name +
            '<small>' +
            Math.round(findCountry(w.to).control) +
            '% control</small></button>',
        )
        .join('') +
      '<h3>Recent events</h3>' +
      (world.events
        .map(
          (e) =>
            '<button class="row" data-id="' +
            e.id +
            '">' +
            e.msg +
            '<small>Day ' +
            e.day +
            '</small></button>',
        )
        .join('') || '<p>New invasions, disasters and rebuilding will appear here as the world evolves.</p>'),
  );
  for (let b of dialog.querySelectorAll('[data-id]'))
    b.onclick = () => {
      dialog.close();
      s.power = 'inspect';
      choose(findCountry(b.dataset.id), true);
    };
}
function menu() {
  panel(
    'Game menu',
    '<button id="events" class="row">' +
      icon('scroll-text') +
      'World events<small>Day ' +
      world.day +
      '</small></button><button id="guide" class="row">' +
      icon('book-open') +
      'How to play</button><button class="row" id="quality">' +
      icon('settings') +
      'Graphics<small>' +
      (auto ? 'Adaptive' : 'High') +
      '</small></button><button class="row" id="wipe">' +
      icon('rotate-ccw') +
      'Reset world</button><p>Progress saves on this device. Cities are stylized, and all population, politics and pollution values are simulated.</p><div style="color:#99adbf;font-size:12px">Earth imagery by NASA · Natural Earth boundaries</div>',
  );
  $('quality').onclick = () => {
    auto = !auto;
    resize();
    menu();
  };
  $('events').onclick = history;
  $('guide').onclick = () =>
    panel(
      'How to play',
      '<h3>Explore Earth</h3><p>Drag to rotate. Pinch or scroll to zoom. Select a marker or open the flag menu, then choose Enter city. Tap the country stats for more details.</p><h3>Walk the city</h3><p>Drag to rotate a full 360° and tilt up or down. Twist with two fingers or right-drag to orbit. Tap Rotate to switch to Pan. Double-tap in Inspect to visit street level. Tap City to pull back. Places takes you to landmarks, wildlands and settlements.</p><h3>Change the world</h3><p>Use People to settle land and rebuild ruins. Tap the community name for more styles. Tap More to see all disasters. During a flyover, the city changes only at impact. Restore clears radiation and alien zones. Pick a power and tap the ground. Select it again to return to Inspect. Restore rebuilds and cleans pollution. Tap the day to view wars and events.</p><h3>Conquest</h3><p>Choose an origin on the globe, select Invasion, then pick a rival and tap its city. A local invasion brings in a nearby rival. Falling to zero control results in occupation. Restore helps repel invasions.</p>',
    );
  $('wipe').onclick = () => {
    panel(
      'Reset this world?',
      '<p>This clears your saved cities, disasters and country history on this device.</p><button class="primary" id="confirm">Reset world</button>',
    );
    $('confirm').onclick = () => {
      doSave = false;
      reset();
    };
  };
}
function useTool(x, y) {
  if (s.city) {
    if (!city) return;
    let p = city.pick(x, y, s.power === 'restore' || s.power === 'people');
    if (!p) {
      toast('Choose a spot on the ground');
      return;
    }
    if (s.power === 'inspect') {
      const result = city.inspect(p);
      const area = localZone(country, p);
      if (area && !p.walker)
        result.desc +=
          ' · ' + (area.kind === 'radiation' ? 'Radiation' : 'Alien zone') + ' ' + area.days + 'd';
      $('pop').innerHTML =
        '<button id="popclose" aria-label="Close">' +
        icon('x', 17) +
        '</button><strong>' +
        result.name +
        '</strong><span>' +
        result.desc +
        '</span><button class="accent" id="visitStreet">View streets</button>';
      $('visitStreet').onclick = () => inspectStreet(p);
      $('pop').hidden = false;
      $('popclose').onclick = closePop;
      city.mark(p);
      return;
    }
    closePop();
    if (s.power === 'people') {
      const q = city.addPeople(p, style);
      if (!q) return;
      country.settlements.splice(country.settlements.indexOf(q), 1);
      country.settlements.push(q);
      paused = false;
      log('Five settlers joined ' + country.city, country);
      sound.effect('people', false);
      save(country);
      hud(true);
      toast('5 settlers arrived · ' + q.pop + ' residents');
      return;
    }
    if (s.power === 'invasion') {
      let a = pendingPower || attackerFor(country);
      pendingPower = null;
      if (!country.enemy && a && !beginWar(a, country)) {
        toast('An allied territory cannot invade');
        return;
      }
    }
    paused = false;
    if (delay[s.power]) {
      if (!schedule(country, s.power, p)) {
        toast('Wait for the current events to finish');
        return;
      }
      if (['nuke', 'atom'].includes(s.power)) sound.effect('fly', false);
      save(country);
      hud(true);
      return;
    }
    impact(country, s.power, p);
  } else {
    const p = planet.point(x, y);
    if (!p) return;
    let c = closest(p);
    choose(c);
  }
}
function setup() {
  for (let el of document.querySelectorAll('[data-i]')) {
    el.innerHTML = icon(el.dataset.i);
    if (el.title) el.ariaLabel = el.title;
  }
  $('places').onclick = showPlaces;
  $('dragMode').onclick = () => {
    dragRotate = !dragRotate;
    hud(true);
    toast(dragRotate ? 'Drag to rotate and tilt' : 'Drag to move across the city');
  };
  $('street').onclick = () => {
    if (s.goal > 1.205) {
      closePop();
      s.goal = 0.825;
      hud(true);
    } else inspectStreet();
  };
  $('volume').onclick = () => {
    sound.toggle();
    hud();
  };
  $('pause').onclick = () => {
    paused = !paused;
    hud();
  };
  $('speed').onclick = () => {
    paused = false;
    speed = speed === 1 ? 2 : speed === 2 ? 5 : 1;
    hud();
  };
  $('days').onclick = history;
  $('settings').onclick = menu;
  $('choose').onclick = showList;
  $('detail').onclick = details;
  $('enter').onclick = () => (s.city ? goEarth() : choose(country, true));
  $('earth').onclick = goEarth;
  $('focus').onclick = () => {
    if (s.city) {
      city?.recenter();
      s.goal = 0.825;
      hud(true);
    } else {
      center(country);
      s.goal = 0;
    }
  };
  $('closer').onclick = () => zoom(s.city ? 0.109 : 0.158);
  $('farther').onclick = () => zoom(s.city ? -0.109 : -0.158);
  $('full').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else throw 0;
    } catch {
      toast('Fullscreen is unavailable in this browser');
    }
  };
  document.onfullscreenchange = () => {
    $('full').innerHTML = icon(document.fullscreenElement ? 'minimize' : 'maximize');
    resize();
  };
  window.addEventListener('pointerdown', () => sound.unlock(), { passive: true });
  const fingers = new Map();
  let dragged = false,
    button = 0;
  function pair() {
    let [a, b] = [...fingers.values()];
    return [Math.hypot(a.x - b.x, a.y - b.y), Math.atan2(b.y - a.y, b.x - a.x)];
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    dragged = fingers.size > 1;
    button = e.button;
  };
  canvas.onpointermove = (e) => {
    const f = fingers.get(e.pointerId);
    if (!f) {
      if (s.city && city && s.power !== 'inspect' && e.pointerType === 'mouse')
        city.hover(s.power, e.clientX, e.clientY);
      return;
    }
    let old = fingers.size === 2 ? pair() : null,
      dx = e.clientX - f.x,
      dy = e.clientY - f.y;
    f.x = e.clientX;
    f.y = e.clientY;
    if (Math.hypot(f.x - f.x0, f.y - f.y0) > 4) dragged = true;
    if (!dragged) return;
    if (old) {
      let m = pair();
      zoom(Math.log(Math.max(1, m[0]) / Math.max(1, old[0])) * 0.36);
      if (s.city) city?.rotate(m[1] - old[1], 0);
      return;
    }
    closePop();
    if (s.city) {
      if (button === 2 || e.shiftKey || dragRotate) city?.rotate(dx * 0.009, dy * 0.004);
      else city?.pan(dx, dy);
    } else if (s.goal < 0.3) {
      aim = null;
      let f = (125 / Math.min(innerWidth, innerHeight)) * Math.exp(-4 * s.z);
      s.lon -= dx * f;
      s.lat = clamp(s.lat + dy * f, -85, 85);
    }
  };
  canvas.onpointerup = (e) => {
    fingers.delete(e.pointerId);
    if (!dragged && button === 0) {
      const x = e.clientX,
        y = e.clientY,
        t = performance.now();
      if (detectDoubleTap(s.city && s.power === 'inspect' ? city : null, e, t)) {
        if (s.goal > 1.205) {
          s.goal = 0.825;
          closePop();
          hud(true);
        } else inspectStreet(city.pick(x, y));
      } else useTool(x, y);
    } else detectDoubleTap(null);
    dragged = true;
  };
  canvas.onpointercancel = (e) => {
    detectDoubleTap(null);
    fingers.delete(e.pointerId);
    dragged = true;
  };
  canvas.oncontextmenu = (e) => e.preventDefault();
  canvas.onwheel = (e) => {
    e.preventDefault();
    zoom(clamp(-e.deltaY * (e.deltaMode === 1 ? 0.032 : 0.00098), -0.15, 0.15));
  };
  window.onkeydown = (e) => {
    if (dialog.open) return;
    if (s.city && city && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      city.rotate(
        e.key === 'ArrowLeft' ? -0.18 : e.key === 'ArrowRight' ? 0.18 : 0,
        e.key === 'ArrowUp' ? 0.09 : e.key === 'ArrowDown' ? -0.09 : 0,
      );
      return;
    }
    if (e.key === 'Escape') {
      if (!$('pop').hidden) closePop();
      else if (s.power !== 'inspect') selectPower('inspect');
      else goEarth();
    }
    if (e.key === '+' || e.key === '=') $('closer').click();
    if (e.key === '-') $('farther').click();
    if (e.key === ' ' && e.target === document.body) {
      e.preventDefault();
      $('pause').click();
    }
    if (+e.key >= 1 && +e.key <= 7) $('tools').children[+e.key - 1]?.click();
  };
  window.onresize = resize;
  hud();
}
function resize() {
  if (!renderer) return;
  sky();
  pixelRatio = Math.min(devicePixelRatio, auto ? (renderer.ctx ? 1.35 : 1.65) : 2.5);
  setSize();
}
function setSize() {
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(innerWidth, innerHeight, false);
}
function event(c, kind) {
  if (kind === 'raid' || kind === 'invasion') {
    if (s.city && c === country && city) {
      city.raid();
      sound.effect('invasion', true);
    }
  } else if (c === country) toast(world.events[0].msg);
  if (kind === 'invasion' && c === country) toast(world.events[0].msg);
  if (kind !== 'raid') $('alert').style.display = 'block';
}
let last = 0,
  doSave = true,
  frames = 0,
  frameTime = 0;
function update(now) {
  let real = (now - last) / 1000;
  last = now;
  let dt = clamp(real, 0, renderer.ctx ? 0.24 : 0.11);
  let step = paused || dialog.open ? 0 : clamp(real, 0, 0.42) * speed;
  s.time += step;
  dayTime += step;
  if (step) for (const c of nations) if (c.arrivals.length) advance(c, step, impact);
  if (dayTime >= 8) {
    dayTime -= 8;
    nextDay(event);
    city?.onDay();
    save(country);
    hud();
  }
  if (aim) {
    let f = 1 - Math.exp(-dt * 7),
      dl = ((((aim.lon - s.lon) % 360) + 540) % 360) - 180;
    s.lat += (aim.lat - s.lat) * f;
    s.lon += dl * f;
    if (Math.abs(dl) < 0.04 && Math.abs(s.lat - aim.lat) < 0.04) aim = null;
  }
  s.z += clamp((s.goal - s.z) * (1 - Math.exp(-dt * 4.8)), -1.05 * dt, 1.05 * dt);
  if (Math.abs(s.z - s.goal) < 0.00035) s.z = s.goal;
  let cc = s.z >= 0.53;
  $('cloudveil').style.opacity = clamp(1 - Math.abs(s.z - 0.53) * 8);
  if (cc !== s.city) {
    s.city = cc;
    closePop();
    if (!cc) {
      city?.dispose();
      city = null;
      pendingPower = null;
    }
    hud();
  }
  if (s.city) {
    if (!city) city = buildCity(country, toast);
    if (moveAfterLoad) {
      const { point, z } = moveAfterLoad;
      moveAfterLoad = null;
      city.fly(point.x, point.z);
      s.goal = z;
      city.mark(point);
    }
    city.draw(renderer, s, step, dt);
  } else planet.draw(renderer, s, s.time);
  if (auto && !renderer.ctx && real < 0.35 && real > 0) {
    frames++;
    frameTime += real;
    if (frameTime >= 2) {
      let fps = frames / frameTime;
      if (fps < 26 && pixelRatio > 0.8) {
        pixelRatio = Math.max(0.8, pixelRatio * 0.8);
        setSize();
      }
      if (fps > 51 && pixelRatio < Math.min(1.6, devicePixelRatio)) {
        pixelRatio = Math.min(1.6, devicePixelRatio, pixelRatio + 0.08);
        setSize();
      }
      frameTime = frames = 0;
    }
  }
  requestAnimationFrame(update);
}
window.addEventListener('pagehide', () => {
  if (doSave) save(country);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && doSave) save(country);
  last = performance.now();
});
async function start() {
  setup();
  try {
    renderer = canvas.getContext('webgl2', {
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
      ? new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
      : software(canvas);
    resize();
    planet = buildPlanet((c) => choose(c));
    await Promise.all([planet.ready, preloadSurfaces()]);
    last = performance.now();
    update(last);
    $('loading').hidden = true;
  } catch (e) {
    $('loading').querySelector('div').textContent = e.message;
    console.error(e);
  }
}
start();
