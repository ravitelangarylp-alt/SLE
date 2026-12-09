const AUDIO_DIR = './assets/audio';
const synth = window.speechSynthesis;
let ctx;

function ensureCtx() {
  if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return ctx;
}

function tone(freq, type, dur, vol) {
  const c = ensureCtx();
  if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(freq * 0.5, t + dur);
  g.gain.setValueAtTime(vol || 0.06, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + dur);
}

export async function play(id) {
  const url = `${AUDIO_DIR}/${id}.mp3`;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (res.ok) {
      new Audio(url).play();
      return;
    }
  } catch (e) {
    // fall through to Web Speech fallback
  }
  say(id);
}

function say(text) {
  if (!synth) return;
  const u = new SpeechSynthesisUtterance(String(text));
  u.lang = 'hi-IN';
  u.rate = 0.85;
  u.pitch = 1;
  synth.speak(u);
}

export function playDing() {
  tone(880, 'sine', 0.18);
  setTimeout(() => tone(1320, 'sine', 0.18), 120);
}

export function playBump() {
  tone(220, 'sawtooth', 0.25, 0.09);
}
