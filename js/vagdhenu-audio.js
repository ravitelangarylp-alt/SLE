/* ==========================================================================
   स्वयं-शिक्षकः — Shared Audio Engine (Vāgdhenu + Web Audio SFX + Fallback)
   ========================================================================== */
window.AudioEngine = (() => {
  let ctx = null;
  let currentAudio = null;

  function getCtx() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (C) ctx = new C();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freqs, type, dur) {
    try {
      const c = getCtx();
      if (!c) return;
      const now = c.currentTime;
      freqs.forEach((f, i) => {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f, now + i * 0.09);
        g.gain.setValueAtTime(0.16, now + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + dur);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + dur + 0.02);
      });
    } catch (e) {}
  }

  function getAudioMap() {
    if (window.VAGDHENU_AUDIO_MAP) return window.VAGDHENU_AUDIO_MAP;
    if (window.AUDIO_MAP) return window.AUDIO_MAP;
    try {
      if (typeof AUDIO_MAP !== 'undefined') return AUDIO_MAP;
    } catch (e) {}
    return null;
  }

  function findVagdhenuClip(text) {
    const map = getAudioMap();
    if (!map || !text) return null;
    const clean = text.trim();
    if (map[clean]) return map[clean];
    const noDanda = clean.replace(/।$/, '').trim();
    if (map[noDanda]) return map[noDanda];
    if (map[noDanda + '।']) return map[noDanda + '।'];
    return null;
  }

  function stopCurrent() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function notifyStart(text) {
    if (window.RamaHost && typeof window.RamaHost.startTalking === 'function') {
      window.RamaHost.startTalking(text);
    }
  }

  function notifyStop() {
    if (window.RamaHost && typeof window.RamaHost.stopTalking === 'function') {
      window.RamaHost.stopTalking();
    }
  }

  function fallbackSpeak(text) {
    notifyStart(text);
    try {
      if (!('speechSynthesis' in window)) return;
      const u = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find(v => v.lang && v.lang.toLowerCase().startsWith('sa')) ||
        voices.find(v => v.lang && v.lang.toLowerCase().startsWith('hi'));
      if (preferred) u.voice = preferred;
      u.lang = preferred ? preferred.lang : 'hi-IN';
      u.rate = 0.85;
      u.onend = notifyStop;
      u.onerror = notifyStop;
      window.speechSynthesis.speak(u);
    } catch (e) {
      notifyStop();
    }
  }

  function speak(text) {
    if (!text) return;
    stopCurrent();

    const clipUrl = findVagdhenuClip(text);
    if (clipUrl) {
      const audio = new Audio(clipUrl);
      currentAudio = audio;
      audio.onplay = () => notifyStart(text);
      audio.onended = () => {
        if (currentAudio === audio) currentAudio = null;
        notifyStop();
      };
      audio.onerror = () => {
        if (currentAudio === audio) currentAudio = null;
        fallbackSpeak(text);
      };
      audio.play().catch(() => fallbackSpeak(text));
    } else {
      fallbackSpeak(text);
    }
  }

  const pop = () => tone([560], 'sine', 0.07);
  const ok  = () => tone([587.33, 880], 'triangle', 0.25);
  const err = () => tone([190, 140], 'sawtooth', 0.18);
  const win = () => tone([523.25, 659.25, 783.99, 1046.5], 'triangle', 0.35);

  return {
    pop, ok, err, win, speak,
    playPop: pop,
    playCorrect: ok,
    playWrong: err,
    playVictory: win
  };
})();
