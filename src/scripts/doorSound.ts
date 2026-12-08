// Music and sound effects for The Door, made in code with the Web Audio API.
// No audio files: square, triangle and noise channels, pushed through a crusher
// and a narrow filter so it sounds like a small handheld speaker.

type Wave = OscillatorType;
let ctx: AudioContext | null = null;
let out: GainNode;
let musicBus: GainNode;
let noiseBuf: AudioBuffer;
let muted = localStorage.getItem('door-sound') === '0';
let timer = 0;
let nextStep = 0;
let stepAt = 0;

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

const build = () => {
  try {
    ctx = new AudioContext({ sampleRate: 22050 });
  } catch {
    ctx = new AudioContext();
  }
  // 5-bit crusher, then the "tiny speaker" band.
  const crush = ctx.createWaveShaper();
  const curve = new Float32Array(1024);
  for (let i = 0; i < curve.length; i++) curve[i] = Math.round(((i / 511.5) - 1) * 14) / 14;
  crush.curve = curve;
  const hi = ctx.createBiquadFilter();
  hi.type = 'highpass';
  hi.frequency.value = 130;
  const lo = ctx.createBiquadFilter();
  lo.type = 'lowpass';
  lo.frequency.value = 5200;
  out = ctx.createGain();
  out.gain.value = muted ? 0 : 0.85;
  musicBus = ctx.createGain();
  musicBus.gain.value = 0.55;
  musicBus.connect(crush);
  crush.connect(hi).connect(lo).connect(out).connect(ctx.destination);
  (out as GainNode & { crush?: AudioNode }).crush = crush;
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  // Held samples make the noise gritty, like an old sound chip.
  for (let i = 0; i < d.length; i++) d[i] = i % 3 ? d[i - 1] : Math.random() * 2 - 1;
};

const sfxBus = () => (out as GainNode & { crush: AudioNode }).crush;

const tone = (wave: Wave, from: number, to: number, at: number, dur: number, vol: number, dest: AudioNode = sfxBus()) => {
  const c = ctx!;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = wave;
  o.frequency.setValueAtTime(from, at);
  if (to !== from) o.frequency.exponentialRampToValueAtTime(to, at + dur);
  g.gain.setValueAtTime(vol, at);
  g.gain.setValueAtTime(vol, at + dur * 0.7);
  g.gain.linearRampToValueAtTime(0, at + dur);
  o.connect(g).connect(dest);
  o.start(at);
  o.stop(at + dur + 0.02);
};

const noise = (at: number, dur: number, vol: number, rate = 1, dest: AudioNode = sfxBus()) => {
  const c = ctx!;
  const s = c.createBufferSource();
  const g = c.createGain();
  s.buffer = noiseBuf;
  s.loop = true;
  s.playbackRate.value = rate;
  g.gain.setValueAtTime(vol, at);
  g.gain.exponentialRampToValueAtTime(0.001, at + dur);
  s.connect(g).connect(dest);
  s.start(at, Math.random() * 0.5);
  s.stop(at + dur + 0.02);
};

// ---- music: an eight-bar loop in A minor, sixteen steps to the bar ----
const BPM = 112;
const STEP = 60 / BPM / 4;
type Note = [step: number, midi: number, len: number];
const lead: Note[][] = [
  [[0, 69, 2], [3, 72, 1], [4, 76, 3], [8, 74, 2], [10, 72, 2], [12, 69, 3]],
  [[0, 67, 2], [2, 69, 4], [8, 72, 2], [10, 74, 2], [12, 76, 4]],
  [[0, 77, 3], [3, 76, 1], [4, 72, 4], [8, 69, 2], [10, 72, 2], [12, 77, 2], [14, 76, 2]],
  [[0, 74, 4], [4, 71, 2], [6, 74, 2], [8, 79, 4], [12, 74, 4]],
  [[0, 81, 2], [3, 79, 1], [4, 76, 3], [8, 72, 2], [10, 76, 2], [12, 79, 3]],
  [[0, 76, 2], [2, 74, 2], [4, 72, 4], [8, 69, 6]],
  [[0, 74, 2], [2, 77, 2], [4, 81, 4], [8, 77, 2], [10, 74, 2], [12, 77, 4]],
  [[0, 76, 4], [4, 80, 4], [8, 83, 3], [11, 80, 1], [12, 76, 4]],
];
const roots = [45, 45, 41, 43, 45, 45, 38, 40];
const chords = [[57, 60, 64], [57, 60, 64], [53, 57, 60], [55, 59, 62], [57, 60, 64], [57, 60, 64], [50, 53, 57], [52, 56, 59]];
const bassLine: [number, number][] = [[0, 0], [3, 0], [6, 12], [8, 0], [10, 7], [12, 12], [14, 7]];

const playStep = (i: number, at: number) => {
  const bar = Math.floor(i / 16) % 8;
  const s = i % 16;
  for (const [st, midi, len] of lead[bar]) if (st === s) tone('square', hz(midi), hz(midi), at, len * STEP * 0.92, 0.11, musicBus);
  for (const [st, up] of bassLine) if (st === s) tone('triangle', hz(roots[bar] + up), hz(roots[bar] + up), at, STEP * 1.6, 0.34, musicBus);
  if (s % 4 === 2) {
    const ch = chords[bar];
    const m = ch[(s >> 2) % 3] + 12;
    tone('square', hz(m), hz(m), at, STEP * 0.9, 0.045, musicBus);
  }
  if (s === 0 || s === 8 || (s === 7 && bar % 2)) tone('triangle', 150, 45, at, 0.11, 0.5, musicBus);
  if (s === 4 || s === 12) noise(at, 0.11, 0.2, 1, musicBus);
  if (s % 2 === 0) noise(at, 0.03, 0.07, 2, musicBus);
};

const tick = () => {
  if (!ctx || ctx.state !== 'running') return;
  // If the page stalled, carry on from now instead of playing the missed notes in a burst.
  if (stepAt < ctx.currentTime - 0.05) stepAt = ctx.currentTime + 0.05;
  while (stepAt < ctx.currentTime + 0.25) {
    playStep(nextStep++, stepAt);
    stepAt += STEP;
  }
};

const startMusic = () => {
  if (timer || !ctx) return;
  const w = window as Window & { __doorMusic?: number };
  if (w.__doorMusic) clearInterval(w.__doorMusic);
  stepAt = ctx.currentTime + 0.08;
  timer = window.setInterval(tick, 60);
  w.__doorMusic = timer;
  chan?.postMessage('playing');
  tick();
};
// Only one tab plays at a time: the tab that started most recently wins.
const chan = 'BroadcastChannel' in window ? new BroadcastChannel('door-music') : null;
if (chan) chan.onmessage = () => stopMusic();
const stopMusic = () => {
  clearInterval(timer);
  timer = 0;
};

// ---- sound effects ----
const effects: Record<string, (t: number) => void> = {
  click: (t) => tone('square', 1100, 1100, t, 0.03, 0.2),
  send: (t) => {
    tone('square', 660, 660, t, 0.06, 0.25);
    tone('square', 990, 990, t + 0.07, 0.09, 0.25);
  },
  walk: (t) => {
    for (let i = 0; i < 4; i++) tone('square', i % 2 ? 196 : 262, 130, t + i * 0.24, 0.05, 0.22);
  },
  reveal: (t) => {
    tone('square', 880, 880, t, 0.05, 0.22);
    tone('square', 1320, 1320, t + 0.05, 0.08, 0.22);
  },
  door: (t) => tone('sawtooth', 90, 190, t, 0.22, 0.18),
  in: (t) => [523, 659, 784, 1047].forEach((f, i) => tone('square', f, f, t + i * 0.075, i === 3 ? 0.22 : 0.07, 0.24)),
  out: (t) => {
    noise(t + 0.17, 0.16, 0.6, 0.6);
    tone('triangle', 200, 40, t + 0.17, 0.18, 0.7);
    tone('square', 1200, 180, t + 0.3, 0.55, 0.16);
  },
  clip: (t) => [392, 523, 659].forEach((f, i) => tone('square', f, f, t + i * 0.09, 0.09, 0.22)),
  fail: (t) => [392, 330, 262, 196].forEach((f, i) => tone('square', f, f * 0.97, t + i * 0.17, i === 3 ? 0.4 : 0.15, 0.24)),
  buzz: (t) => tone('sawtooth', 110, 100, t, 0.25, 0.25),
  win: (t) => {
    const n: [number, number, number][] = [[523, 0, 0.1], [523, 0.12, 0.1], [523, 0.24, 0.1], [659, 0.36, 0.2], [784, 0.6, 0.2], [659, 0.84, 0.1], [784, 0.96, 0.14], [1047, 1.14, 0.6]];
    for (const [f, at, d] of n) {
      tone('square', f, f, t + at, d, 0.24);
      tone('triangle', f / 2, f / 2, t + at, d, 0.3);
    }
    musicBus.gain.setValueAtTime(0.12, t);
    musicBus.gain.linearRampToValueAtTime(0.55, t + 2.4);
  },
};

/** Call from a tap or key press: browsers only allow sound after one. */
export const unlock = () => {
  if (muted) return;
  if (!ctx) build();
  ctx!.resume();
  startMusic();
};

export const sfx = (name: keyof typeof effects | string) => {
  if (muted || !ctx || ctx.state !== 'running') return;
  effects[name]?.(ctx.currentTime + 0.01);
};

export const isMuted = () => muted;

export const setMuted = (m: boolean) => {
  muted = m;
  localStorage.setItem('door-sound', m ? '0' : '1');
  if (m) {
    stopMusic();
    if (ctx) out.gain.value = 0;
  } else {
    if (!ctx) build();
    out.gain.value = 0.85;
    ctx!.resume();
    startMusic();
  }
};

document.addEventListener('visibilitychange', () => {
  if (!ctx || muted) return;
  if (document.hidden) {
    stopMusic();
    ctx.suspend();
  } else {
    ctx.resume();
    startMusic();
  }
});
