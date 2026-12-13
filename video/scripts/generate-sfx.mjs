import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SR = 48000;
const OUT_DIR = path.resolve(__dirname, '../public/sfx');
fs.mkdirSync(OUT_DIR, { recursive: true });

function writeStereoWav(filePath, left, right) {
  const numSamples = left.length;
  const dataSize = numSamples * 4;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(2, 22); // Stereo
  buffer.writeUInt32LE(SR, 24);
  buffer.writeUInt32LE(SR * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-0.98, Math.min(0.98, left[i]));
    const r = Math.max(-0.98, Math.min(0.98, right[i]));
    buffer.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buffer.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  fs.writeFileSync(filePath, buffer);
}

function encodeWithFfmpeg(wavPath, mp3Path, filterChain) {
  const args = ['-y', '-i', wavPath];
  if (filterChain) {
    args.push('-af', filterChain);
  }
  args.push('-c:a', 'libmp3lame', '-b:a', '192k', mp3Path);
  execFileSync('ffmpeg', args, { stdio: 'ignore' });
  fs.unlinkSync(wavPath);
}

// Simple deterministic PRNG for clean organic noise/grain
function createRng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s / 4294967296) * 2 - 1;
  };
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// 1. Cinematic Ambient Score Generator (used for both 15.5s opening and 32.5s full film)
function generateScore(filename, durationSec, isFullFilm) {
  const n = Math.floor(durationSec * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rng = createRng(isFullFilm ? 4242 : 2026);

  // D Dorian warm chord voicings: D2, A2, F3, A3, C4, E4, G4
  const freqs = [73.42, 110.0, 174.61, 220.0, 261.63, 329.63, 392.0];
  let lpNoise = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const fadeIn = smoothstep(0.0, 1.4, t);
    const fadeOut = 1 - smoothstep(durationSec - 2.2, durationSec, t);
    const env = fadeIn * fadeOut;

    // Slow boreal breathing LFO
    const breath = 0.72 + 0.28 * Math.sin(2 * Math.PI * 0.14 * t);
    const shimmer = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.08 * t + 1.1);

    // Sub bass + fifth drone
    const sub =
      Math.sin(2 * Math.PI * freqs[0] * t) * 0.26 +
      Math.sin(2 * Math.PI * (freqs[0] * 2) * t) * 0.08 +
      Math.sin(2 * Math.PI * freqs[1] * t) * 0.14;

    // Warm detuned cinematic strings / pad
    let padL = 0;
    let padR = 0;
    for (let k = 2; k < freqs.length; k++) {
      const f = freqs[k];
      const detune = (k % 2 === 0 ? 1 : -1) * 0.35;
      const weight = (k === 5 || k === 6 ? shimmer * 0.065 : 0.085);
      // Add harmonic progression shift halfway through full film
      const shift = isFullFilm && t > 11.5 && t < 25.5 ? (k === 2 ? 1.12246 : 1.0) : 1.0;
      padL += Math.sin(2 * Math.PI * (f * shift + detune) * t + k * 0.7) * weight;
      padR += Math.sin(2 * Math.PI * (f * shift - detune) * t + k * 1.1) * weight;
    }

    // Subtle soft pulse in middle sections
    let pulse = 0;
    const pulseActive = isFullFilm
      ? smoothstep(5.0, 7.0, t) * (1 - smoothstep(25.5, 27.5, t))
      : smoothstep(2.5, 4.0, t) * (1 - smoothstep(12.0, 14.0, t));
    const beatPhase = (t * 1.5) % 1; // 90 BPM gentle heartbeat
    const beatEnv = Math.exp(-beatPhase * 7.5) * pulseActive;
    pulse = Math.sin(2 * Math.PI * 55 * t) * beatEnv * 0.16;

    // Warm tape air / analog noise floor
    lpNoise = lpNoise * 0.94 + rng() * 0.06;
    const air = lpNoise * 0.018;

    L[i] = (sub + padL * breath + pulse + air) * env * 0.85;
    R[i] = (sub + padR * breath + pulse + air) * env * 0.85;
  }

  const wav = path.join(OUT_DIR, `${filename}.wav`);
  const mp3 = path.join(OUT_DIR, `${filename}.mp3`);
  writeStereoWav(wav, L, R);
  encodeWithFfmpeg(
    wav,
    mp3,
    'lowpass=f=3600,aecho=0.8:0.88:45|75:0.28|0.22,volume=1.1'
  );
}

// 2. 35mm Film Reel Leader Ticks
function generateFilmReel() {
  const durationSec = 2.2;
  const n = Math.floor(durationSec * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rng = createRng(701);

  const clickTimes = [0.06, 0.22, 0.38, 0.54, 0.70, 0.86, 1.02, 1.18, 1.34, 1.50];
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = smoothstep(0, 0.1, t) * (1 - smoothstep(1.6, 2.2, t));
    lp = lp * 0.86 + rng() * 0.14;
    let sample = lp * 0.05 * env;

    for (const ct of clickTimes) {
      const dt = t - ct;
      if (dt >= 0 && dt < 0.032) {
        const cEnv = Math.exp(-dt * 180);
        sample += (Math.sin(2 * Math.PI * 1450 * dt) * 0.35 + rng() * 0.45) * cEnv * 0.65;
      }
    }
    L[i] = sample * 0.9;
    R[i] = sample * 0.85;
  }

  const wav = path.join(OUT_DIR, 'sfx-film-reel.wav');
  const mp3 = path.join(OUT_DIR, 'sfx-film-reel.mp3');
  writeStereoWav(wav, L, R);
  encodeWithFfmpeg(wav, mp3, 'highpass=f=180,lowpass=f=6500');
}

// 3. Deep Sub-Bass Cinema Boom / Drop
function generateBoomDrop() {
  const durationSec = 2.6;
  const n = Math.floor(durationSec * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rng = createRng(991);
  let phase = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = 34 + 115 * Math.exp(-t * 14);
    phase += (2 * Math.PI * freq) / SR;
    const subEnv = smoothstep(0, 0.018, t) * Math.exp(-t * 1.85);
    const punch = Math.sin(phase) * subEnv * 0.92;
    const crunch = Math.tanh(rng() * 1.4) * Math.exp(-t * 28) * 0.32;
    const tail = Math.sin(2 * Math.PI * 68 * t) * Math.exp(-t * 2.4) * 0.18;

    L[i] = punch + crunch + tail;
    R[i] = punch + crunch * 0.9 + tail;
  }

  const wav = path.join(OUT_DIR, 'sfx-boom-drop.wav');
  const mp3 = path.join(OUT_DIR, 'sfx-boom-drop.mp3');
  writeStereoWav(wav, L, R);
  encodeWithFfmpeg(wav, mp3, 'lowpass=f=2400,aecho=0.8:0.85:35:0.25');
}

// 4. Cinematic Airy Stereo Whoosh
function generateWhoosh() {
  const durationSec = 1.1;
  const n = Math.floor(durationSec * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rng = createRng(303);
  let lpL = 0;
  let lpR = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const peak = 0.42;
    const env = t < peak ? smoothstep(0, peak, t) : Math.exp(-(t - peak) * 5.4);
    // Sweep filter coefficient over time
    const alpha = 0.03 + 0.25 * Math.sin(Math.min(Math.PI, (t / durationSec) * Math.PI));
    lpL = lpL * (1 - alpha) + rng() * alpha;
    lpR = lpR * (1 - alpha) + rng() * alpha;
    const tone = Math.sin(2 * Math.PI * (140 + 260 * (t / durationSec)) * t) * 0.08;
    const pan = 0.5 + 0.4 * Math.sin(Math.PI * (t / durationSec) - Math.PI / 2);

    L[i] = (lpL * 1.4 + tone) * env * (1.15 - pan * 0.3);
    R[i] = (lpR * 1.4 + tone) * env * (0.85 + pan * 0.3);
  }

  const wav = path.join(OUT_DIR, 'sfx-whoosh-cinematic.wav');
  const mp3 = path.join(OUT_DIR, 'sfx-whoosh-cinematic.mp3');
  writeStereoWav(wav, L, R);
  encodeWithFfmpeg(wav, mp3, 'bandpass=f=900:width_type=h:w=1400,aecho=0.8:0.85:28:0.2');
}

// 5. Glassy UI / Digital Chime
function generateUiChime() {
  const durationSec = 0.95;
  const n = Math.floor(durationSec * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env1 = smoothstep(0, 0.006, t) * Math.exp(-t * 5.2);
    const env2 = smoothstep(0.05, 0.06, t) * Math.exp(-Math.max(0, t - 0.05) * 4.5);
    const bell1 = Math.sin(2 * Math.PI * 880 * t) * 0.36 + Math.sin(2 * Math.PI * 1760 * t) * 0.12;
    const bell2 = Math.sin(2 * Math.PI * 1318.5 * t) * 0.32 + Math.sin(2 * Math.PI * 2637 * t) * 0.08;

    L[i] = bell1 * env1 + bell2 * env2 * 0.8;
    R[i] = bell1 * env1 * 0.8 + bell2 * env2;
  }

  const wav = path.join(OUT_DIR, 'sfx-ui-chime.wav');
  const mp3 = path.join(OUT_DIR, 'sfx-ui-chime.mp3');
  writeStereoWav(wav, L, R);
  encodeWithFfmpeg(wav, mp3, 'aecho=0.8:0.85:30|55:0.25|0.18');
}

// 6. Crisp Cinema Camera Shutter
function generateShutter() {
  const durationSec = 0.45;
  const n = Math.floor(durationSec * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const rng = createRng(808);

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const snap1 = (t < 0.025 ? Math.exp(-t * 170) : 0) * (rng() * 0.65 + Math.sin(2 * Math.PI * 2200 * t) * 0.35);
    const snap2 = (t > 0.055 && t < 0.095 ? Math.exp(-(t - 0.055) * 160) : 0) * (rng() * 0.55 + Math.sin(2 * Math.PI * 1650 * t) * 0.35);
    const s = (snap1 + snap2) * 0.9;
    L[i] = s;
    R[i] = s * 0.95;
  }

  const wav = path.join(OUT_DIR, 'sfx-camera-shutter.wav');
  const mp3 = path.join(OUT_DIR, 'sfx-camera-shutter.mp3');
  writeStereoWav(wav, L, R);
  encodeWithFfmpeg(wav, mp3, 'highpass=f=350,aecho=0.8:0.8:18:0.15');
}

// 7. Warm Resonant Final Resolve Chord
function generateFinalResolve() {
  const durationSec = 3.2;
  const n = Math.floor(durationSec * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  // D major / add9 warm resolve: D3, A3, E4, F#4, A4
  const chord = [146.83, 220.0, 329.63, 369.99, 440.0];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = smoothstep(0, 0.04, t) * Math.exp(-t * 1.15);
    let sL = 0;
    let sR = 0;
    for (let k = 0; k < chord.length; k++) {
      const f = chord[k];
      sL += Math.sin(2 * Math.PI * (f + 0.25) * t) * 0.16;
      sR += Math.sin(2 * Math.PI * (f - 0.25) * t) * 0.16;
    }
    const sub = Math.sin(2 * Math.PI * 73.42 * t) * Math.exp(-t * 1.4) * 0.34;
    L[i] = (sL + sub) * env;
    R[i] = (sR + sub) * env;
  }

  const wav = path.join(OUT_DIR, 'sfx-final-resolve.wav');
  const mp3 = path.join(OUT_DIR, 'sfx-final-resolve.mp3');
  writeStereoWav(wav, L, R);
  encodeWithFfmpeg(wav, mp3, 'lowpass=f=4500,aecho=0.8:0.9:50|90:0.35|0.25');
}

generateScore('cinema-drone-opening', 15.5, false);
generateScore('cinema-score-film', 32.5, true);
generateFilmReel();
generateBoomDrop();
generateWhoosh();
generateUiChime();
generateShutter();
generateFinalResolve();

console.log('Generated all cinematic SFX & score assets in public/sfx');
