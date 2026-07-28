/**
 * Synthesises the trailer bed to public/trailer-music.wav.
 *
 * Written against the same grid the video is cut on — 120 BPM at 30 fps, so a
 * beat is exactly 15 frames and a bar is 60. Generating it here instead of
 * licensing a track means every hit lands on a frame we chose, and re-running
 * reproduces the file byte for byte.
 *
 *   node scripts/make-music.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SR = 44100;
const BPM = 120;
const SPB = 60 / BPM;
const BEATS = 57;
const LENGTH = Math.ceil(BEATS * SPB * SR);

const idx = (beat) => Math.round(beat * SPB * SR);

/** Three buses: drums stay dry and up front, music ducks under the kick. */
const drums = [new Float64Array(LENGTH), new Float64Array(LENGTH)];
const music = [new Float64Array(LENGTH), new Float64Array(LENGTH)];
const fx = [new Float64Array(LENGTH), new Float64Array(LENGTH)];

let seed = 0x9e3779b9;
const rand = () => {
  seed ^= seed << 13;
  seed ^= seed >>> 17;
  seed ^= seed << 5;
  seed |= 0;
  return (seed >>> 0) / 4294967295 - 0.5;
};

const add = (bus, i, l, r) => {
  if (i < 0 || i >= LENGTH) return;
  bus[0][i] += l;
  bus[1][i] += r;
};

/** One-pole lowpass coefficient for a cutoff in Hz. */
const lp = (hz) => 1 - Math.exp((-2 * Math.PI * hz) / SR);

// ---------------------------------------------------------------- instruments

/** Punchy kick: fast pitch sweep, saturated body, short click. */
function kick(beat, gain = 1) {
  const start = idx(beat);
  const dur = Math.round(0.5 * SR);
  let phase = 0;
  for (let n = 0; n < dur; n++) {
    const p = n / SR;
    const freq = 44 + 130 * Math.exp(-p / 0.022);
    phase += (2 * Math.PI * freq) / SR;
    const body = Math.tanh(Math.sin(phase) * 1.9) * Math.exp(-p / 0.115);
    const click = rand() * 2 * Math.exp(-p / 0.004) * 0.4;
    const v = (body * 0.8 + click) * gain * 0.72;
    add(drums, start + n, v, v);
  }
}

/** Clap: three quick noise taps into a short tail. */
function clap(beat, gain = 1) {
  const start = idx(beat);
  const dur = Math.round(0.32 * SR);
  let hp = 0;
  let prev = 0;
  for (let n = 0; n < dur; n++) {
    const p = n / SR;
    const taps =
      Math.exp(-p / 0.004) +
      (p > 0.011 ? Math.exp(-(p - 0.011) / 0.004) : 0) +
      (p > 0.022 ? Math.exp(-(p - 0.022) / 0.005) : 0);
    const tail = p > 0.03 ? Math.exp(-(p - 0.03) / 0.075) * 0.55 : 0;
    const white = rand() * 2;
    hp = 0.86 * (hp + white - prev);
    prev = white;
    const v = hp * (taps * 0.6 + tail) * gain * 0.32;
    add(drums, start + n, v * 0.92, v);
  }
}

/** Closed hat. */
function hat(beat, gain = 1) {
  const start = idx(beat);
  const dur = Math.round(0.05 * SR);
  let hp = 0;
  let prev = 0;
  for (let n = 0; n < dur; n++) {
    const p = n / SR;
    const white = rand() * 2;
    hp = 0.9 * (hp + white - prev);
    prev = white;
    const v = hp * Math.exp(-p / 0.009) * gain * 0.15;
    add(drums, start + n, v * 0.8, v);
  }
}

/** Sub plus a filtered saw layer, so the low end reads on small speakers too. */
function bass(beat, beats, freq, gain = 1) {
  const start = idx(beat);
  const dur = Math.round(beats * SPB * SR);
  const a = lp(240);
  let filt = 0;
  for (let n = 0; n < dur; n++) {
    const p = n / SR;
    const attack = Math.min(1, p / 0.008);
    const rel = Math.min(1, (dur - n) / (0.05 * SR));
    let saw = 0;
    for (let h = 1; h <= 7; h++) saw += Math.sin(2 * Math.PI * freq * h * p) / h;
    filt += a * (saw - filt);
    const sub = Math.sin(2 * Math.PI * freq * p);
    const v = (sub * 0.9 + filt * 0.35) * attack * rel * gain * 0.3;
    add(music, start + n, v, v);
  }
}

/** Plucked voice with a filter envelope — the ostinato that carries the track. */
function pluck(beat, freq, gain = 1, pan = 0, decay = 0.14, bright = 3200) {
  const start = idx(beat);
  const dur = Math.round(0.8 * SR);
  let filt = 0;
  for (let n = 0; n < dur; n++) {
    const p = n / SR;
    const e = p < 0.003 ? p / 0.003 : Math.exp(-(p - 0.003) / decay);
    let saw = 0;
    for (let h = 1; h <= 8; h++) {
      if (freq * h > 16000) break;
      saw += Math.sin(2 * Math.PI * freq * h * p + h) / h;
    }
    const cut = 400 + (bright - 400) * Math.exp(-p / 0.06);
    filt += lp(cut) * (saw - filt);
    const v = filt * e * gain * 0.16;
    add(music, start + n, v * (1 - Math.max(0, pan)), v * (1 + Math.min(0, pan)));
  }
}

/** Wide detuned pad holding the harmony. */
function pad(beat, beats, freqs, gain = 1) {
  const start = idx(beat);
  const dur = Math.round(beats * SPB * SR);
  const attack = Math.min(dur * 0.35, 0.7 * SR);
  const release = Math.min(dur * 0.35, 0.9 * SR);
  for (let n = 0; n < dur; n++) {
    const p = n / SR;
    const a = Math.min(1, n / attack);
    const r = Math.min(1, (dur - n) / release);
    let l = 0;
    let rr = 0;
    for (const f of freqs) {
      l += Math.sin(2 * Math.PI * f * 0.9965 * p) + Math.sin(2 * Math.PI * f * 2 * p) * 0.12;
      rr += Math.sin(2 * Math.PI * f * 1.0035 * p + 0.7) + Math.sin(2 * Math.PI * f * 2 * p + 1.1) * 0.12;
    }
    const g = (a * r * gain * 0.075) / freqs.length;
    add(music, start + n, l * g, rr * g);
  }
}

/** Noise sweep rising into a section change. */
function riser(beat, beats, gain = 1) {
  const start = idx(beat);
  const dur = Math.round(beats * SPB * SR);
  let filt = 0;
  for (let n = 0; n < dur; n++) {
    const p = n / dur;
    filt += lp(300 + 7000 * p * p) * (rand() * 2 - filt);
    const v = filt * p * p * gain * 0.42;
    add(fx, start + n, v, v * 0.88);
  }
}

/** Low impact marking a landing. */
function impact(beat, gain = 1) {
  const start = idx(beat);
  const dur = Math.round(2 * SR);
  for (let n = 0; n < dur; n++) {
    const p = n / SR;
    const freq = 36 + 70 * Math.exp(-p / 0.07);
    const body = Math.sin(2 * Math.PI * freq * p) * Math.exp(-p / 0.55);
    const air = rand() * 2 * Math.exp(-p / 0.07) * 0.35;
    const v = (body + air) * gain * 0.6;
    add(fx, start + n, v, v);
  }
}

/** Bright bell marking a station on the payment rail. */
function ping(beat, freq, gain = 1) {
  const start = idx(beat);
  const dur = Math.round(1.6 * SR);
  for (let n = 0; n < dur; n++) {
    const p = n / SR;
    const e = p < 0.002 ? p / 0.002 : Math.exp(-(p - 0.002) / 0.3);
    const v =
      (Math.sin(2 * Math.PI * freq * p) +
        Math.sin(2 * Math.PI * freq * 2.01 * p) * 0.5 +
        Math.sin(2 * Math.PI * freq * 3.02 * p) * 0.2) *
      e *
      gain *
      0.15;
    add(music, start + n, v, v);
  }
}

// ------------------------------------------------------------------ arrangement

const CHORDS = [
  { root: 55.0, tones: [220.0, 261.63, 329.63] }, // Am
  { root: 43.65, tones: [174.61, 261.63, 349.23] }, // F
  { root: 65.41, tones: [261.63, 329.63, 392.0] }, // C
  { root: 49.0, tones: [196.0, 246.94, 293.66] }, // G
];
const chordAt = (bar) => CHORDS[bar % CHORDS.length];

const kicks = [];
const addKick = (b, g) => {
  kicks.push(b);
  kick(b, g);
};

/** Two beats of air before the 0% lands, so the drop has somewhere to fall from. */
const isGap = (b) => b >= 43 && b < 45;

for (let bar = 0; bar < 15; bar++) {
  const c = chordAt(bar);
  const b = bar * 4;
  pad(b, 4, [c.tones[0] / 2, ...c.tones], bar < 1 ? 0.5 : bar >= 12 ? 1.2 : 0.8);
}

// Bass: root on the beat with an offbeat push once the track is running.
for (let bar = 1; bar < 13; bar++) {
  const c = chordAt(bar);
  const b = bar * 4;
  for (let step = 0; step < 4; step++) {
    if (isGap(b + step)) continue;
    bass(b + step, 0.42, c.root, 1);
    if (bar >= 4 && step % 2 === 1) bass(b + step + 0.5, 0.28, c.root, 0.7);
  }
}

// Four on the floor from the first statement, dropping out for the close.
for (let b = 5; b < 48; b += 1) {
  if (isGap(b)) continue;
  addKick(b, b >= 45 ? 1.05 : b >= 19 ? 0.95 : 0.85);
}
for (let b = 6; b < 48; b += 2) if (!isGap(b)) clap(b, b >= 19 ? 1 : 0.75);

// Hats: eighths while the statements play, sixteenths once the website lands.
for (let b = 7; b < 19; b += 0.5) hat(b, b % 1 === 0 ? 0.55 : 0.8);
for (let b = 19; b < 48; b += 0.25) {
  if (isGap(b)) continue;
  hat(b, b % 1 === 0 ? 0.5 : b % 0.5 === 0 ? 0.85 : 0.6);
}

// The ostinato. Eighths early, sixteenths through the rail and the dashboard.
for (let bar = 1; bar < 14; bar++) {
  const c = chordAt(bar);
  const sixteenths = bar >= 4 && bar < 11;
  const step = sixteenths ? 0.25 : 0.5;
  const pattern = sixteenths
    ? [0, 2, 1, 2, 0, 2, 1, 2, 0, 2, 1, 2, 0, 2, 1, 2]
    : [0, 1, 2, 1, 2, 1, 0, 1];
  const level = bar < 2 ? 0.5 : bar >= 12 ? 0.65 : 1;
  for (let s = 0; s < pattern.length; s++) {
    const at = bar * 4 + s * step;
    if (isGap(at)) continue;
    const octave = s % 8 >= 4 ? 2 : 1;
    pluck(
      at,
      c.tones[pattern[s]] * octave,
      level * (s % 2 ? 0.8 : 1),
      s % 2 ? 0.4 : -0.4,
      sixteenths ? 0.1 : 0.15,
      bar >= 4 ? 4200 : 2600,
    );
  }
}

// Section landings, aligned to the video's cuts.
impact(0, 0.55); //  frame 0    open
impact(5, 0.95); //  frame 75   "Your shop."
impact(11, 0.95); // frame 165  the sale
impact(17, 0.85); // frame 255  "Instant."
impact(19, 0.95); // frame 285  the website
impact(25, 1.05); // frame 375  the rail
impact(36, 0.95); // frame 540  the dashboard
impact(42, 0.9); //  frame 630  the 5%
impact(45, 1.3); //  frame 675  the 0%
impact(48, 0.85); // frame 720  close

riser(3, 2, 0.5);
riser(17, 2, 0.6);
riser(23, 2, 0.6);
riser(34, 2, 0.55);
riser(43, 2, 0.9);

// One ping per station on the rail: frames 405, 435, 465, 495.
ping(27, 523.25, 1);
ping(29, 659.26, 1);
ping(31, 783.99, 1);
ping(33, 1046.5, 1.2);

// ---------------------------------------------------------------------- mixing

/** Sidechain envelope: the music bus ducks on every kick, then breathes back. */
const duck = new Float64Array(LENGTH).fill(1);
for (const b of kicks) {
  const start = idx(b);
  const dur = Math.round(0.42 * SR);
  for (let n = 0; n < dur; n++) {
    const i = start + n;
    if (i >= LENGTH) break;
    const p = n / SR;
    const g = 1 - 0.52 * Math.exp(-p / 0.085) * Math.min(1, p / 0.004 + 0.0);
    duck[i] = Math.min(duck[i], g);
  }
}

/** Schroeder reverb: four combs into two allpasses. */
function reverb(input, feedback = 0.8) {
  const combs = [1557, 1617, 1491, 1422].map((d) => ({ buf: new Float64Array(d), i: 0 }));
  const allpass = [225, 556].map((d) => ({ buf: new Float64Array(d), i: 0 }));
  const out = new Float64Array(input.length);
  for (let n = 0; n < input.length; n++) {
    let acc = 0;
    for (const c of combs) {
      const v = c.buf[c.i];
      acc += v;
      c.buf[c.i] = input[n] + v * feedback;
      c.i = (c.i + 1) % c.buf.length;
    }
    acc /= combs.length;
    for (const a of allpass) {
      const v = a.buf[a.i];
      const y = -acc + v;
      a.buf[a.i] = acc + v * 0.5;
      a.i = (a.i + 1) % a.buf.length;
      acc = y;
    }
    out[n] = acc;
  }
  return out;
}

const wet = [reverb(music[0]), reverb(music[1])];
const wetFx = [reverb(fx[0], 0.85), reverb(fx[1], 0.85)];

const mix = [new Float64Array(LENGTH), new Float64Array(LENGTH)];
for (let ch = 0; ch < 2; ch++) {
  for (let n = 0; n < LENGTH; n++) {
    mix[ch][n] =
      drums[ch][n] +
      (music[ch][n] + wet[ch][n] * 0.26) * duck[n] +
      fx[ch][n] +
      wetFx[ch][n] * 0.3;
  }
}

const fadeIn = Math.round(0.25 * SR);
const fadeOut = Math.round(2.6 * SR);
let peak = 0;
for (let n = 0; n < LENGTH; n++) {
  for (let ch = 0; ch < 2; ch++) {
    let v = Math.tanh(mix[ch][n] * 1.15);
    if (n < fadeIn) v *= n / fadeIn;
    if (n > LENGTH - fadeOut) {
      const g = (LENGTH - n) / fadeOut;
      v *= g * g;
    }
    mix[ch][n] = v;
    peak = Math.max(peak, Math.abs(v));
  }
}
const norm = peak > 0 ? 0.89 / peak : 1;

// -------------------------------------------------------------------- wav file

const bytes = LENGTH * 4;
const buf = Buffer.alloc(44 + bytes);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + bytes, 4);
buf.write("WAVE", 8);
buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(bytes, 40);

const clampI16 = (v) => Math.max(-32768, Math.min(32767, Math.round(v * norm * 32767)));
for (let n = 0; n < LENGTH; n++) {
  buf.writeInt16LE(clampI16(mix[0][n]), 44 + n * 4);
  buf.writeInt16LE(clampI16(mix[1][n]), 46 + n * 4);
}

const out = resolve(dirname(fileURLToPath(import.meta.url)), "../public/trailer-music.wav");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, buf);
console.log(`wrote ${out} — ${(LENGTH / SR).toFixed(2)}s, ${(buf.length / 1e6).toFixed(1)} MB`);
