// Procedural sound: soft paper-and-brass tones from WebAudio oscillators.
// No audio files, nothing fetched. The context wakes on the first gesture.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  return ctx;
}

function tone(freq, delay, length, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const start = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(amp).connect(ac.destination);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

/** A wax-seal stamp: low thump plus a bright chime that climbs with the chain. */
export function playFind(chain) {
  const step = Math.min(chain, 10);
  tone(150, 0, 0.18, 'triangle', 0.22);
  tone(523 * Math.pow(1.059, step), 0.02, 0.34, 'sine', 0.18);
  tone(784 * Math.pow(1.059, step), 0.09, 0.3, 'sine', 0.12);
}

export function playWrong() {
  tone(196, 0, 0.22, 'sawtooth', 0.06);
  tone(147, 0.07, 0.26, 'sawtooth', 0.06);
}

export function playHint() {
  tone(880, 0, 0.2, 'sine', 0.12);
  tone(1175, 0.12, 0.28, 'sine', 0.12);
}

export function playClear() {
  [523, 659, 784, 1047, 1319].forEach((freq, i) => tone(freq, i * 0.11, 0.5, 'triangle', 0.16));
}

export function playTick() {
  tone(1047, 0, 0.07, 'square', 0.045);
}

export function playPage() {
  tone(392, 0, 0.14, 'triangle', 0.1);
  tone(587, 0.06, 0.18, 'triangle', 0.1);
}
