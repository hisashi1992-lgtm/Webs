// Generate audio locally. Excited glottal tones through moving formants make a crowd cry.
let ac,
  master,
  noise,
  enabled = true;
try {
  enabled = localStorage.orbitalSound !== 'off';
} catch {}
const rand = Math.random;
function unlock() {
  if (!enabled) return;
  if (!ac) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    ac = new Audio();
    master = ac.createGain();
    master.gain.value = 0.33;
    const compressor = ac.createDynamicsCompressor();
    master.connect(compressor);
    compressor.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate);
    let data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = 2 * rand() - 1;
  }
  if (ac.state === 'suspended') ac.resume().catch(() => {});
}
function tone(freq, end, duration, volume, delay = 0, wave = 'sine') {
  let start = ac.currentTime + delay,
    o = ac.createOscillator(),
    g = ac.createGain();
  o.type = wave;
  o.frequency.setValueAtTime(freq, start);
  o.frequency.exponentialRampToValueAtTime(end, start + duration);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.linearRampToValueAtTime(volume, start + 0.018);
  g.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  o.connect(g);
  g.connect(master);
  o.start(start);
  o.stop(start + duration);
}
function roar(freq, duration, volume, delay = 0, end = 55) {
  let o = ac.createBufferSource(),
    f = ac.createBiquadFilter(),
    g = ac.createGain(),
    t = ac.currentTime + delay;
  o.buffer = noise;
  o.loop = true;
  f.type = 'lowpass';
  f.Q.value = 2;
  f.frequency.setValueAtTime(freq, t);
  f.frequency.exponentialRampToValueAtTime(end, t + duration);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(volume, t + 0.09);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  o.connect(f);
  f.connect(g);
  g.connect(master);
  o.start(t, rand());
  o.stop(t + duration);
}
function cry(delay) {
  const o = ac.createOscillator(),
    g = ac.createGain(),
    p = ac.createStereoPanner(),
    t = ac.currentTime + delay,
    f = 330 + rand() * 330,
    d = 1 + rand() * 1.6;
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(f * 0.57, t);
  o.frequency.exponentialRampToValueAtTime(f, t + 0.2);
  for (let k = 1; k < 21; k++)
    o.frequency.linearRampToValueAtTime(
      f * (1 + 0.06 * Math.sin(k * 2.5) + rand() * 0.08 - (0.36 * k) / 20),
      t + 0.2 + ((d - 0.2) * k) / 20,
    );
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.14, t + 0.12);
  g.gain.linearRampToValueAtTime(0.08, t + d * 0.57);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  p.pan.value = rand() * 1.5 - 0.75;
  for (let hz of [840, 1280, 2750]) {
    const formant = ac.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.value = hz * (0.94 + rand() * 0.15);
    formant.Q.value = 6;
    o.connect(formant);
    formant.connect(g);
  }
  g.connect(p);
  p.connect(master);
  o.start(t);
  o.stop(t + d);
}
function tap() {
  if (enabled && ac) tone(690, 440, 0.1, 0.14);
}
function effect(k, inhabited) {
  if (!enabled || !ac) return;
  if (k === 'restore') {
    [392, 523, 659, 784].forEach((n, i) => tone(n, n * 1.001, 1.1, 0.2, i * 0.13));
    return;
  }
  if (k === 'people') {
    [392, 494, 586].forEach((n, i) => tone(n, n, 0.42, 0.18, 0.08 * i));
    return;
  }
  if (k === 'fly') {
    roar(790, 3.2, 0.34, 0, 240);
    tone(190, 83, 2, 0.08, 0, 'triangle');
    return;
  }
  if (k === 'aliens') for (let i = 0; i < 6; i++) tone(374, 953, 0.51, 0.19, i * 0.23, 'triangle');
  if (k === 'tsunami') roar(3700, 4, 0.62, 0.05, 150);
  const t = 0;
  if (k === 'twister') {
    roar(1480, 9, 1, 0, 250);
    tone(180, 75, 5, 0.34, 0, 'triangle');
  } else if (k === 'invasion') {
    roar(710, 5, 0.76, 0, 140);
    tone(410, 90, 3, 0.1, 0.1, 'triangle');
  } else if (k === 'meteor') {
    tone(1420, 110, 0.68, 0.24);
    roar(780, 1, 0.42);
  } else if (k === 'storm') roar(7400, 0.64, 0.45);
  else {
    roar(690, 8, 1);
    for (let i = 0; i < 7; i++) roar(480, 1.4, 0.73, 0.7 * i);
  }
  tone(123, 31, 1.6, 0.88, t);
  roar(440, 3.8, 1.18, t);
  if (inhabited) for (let i = 0; i < 6; i++) cry(t + 0.1 + rand() * 1.36);
}
function toggle() {
  enabled = !enabled;
  if (enabled) unlock();
  if (master) master.gain.value = enabled ? 0.33 : 0;
  try {
    localStorage.orbitalSound = enabled ? 'on' : 'off';
  } catch {}
  tap();
}
export const sound = {
  get enabled() {
    return enabled;
  },
  unlock,
  toggle,
  tap,
  effect,
};
