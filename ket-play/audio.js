(function () {
  let audioCtx = null;
  let cachedVoices = [];

  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickEnglishVoice() {
    if (!cachedVoices.length) loadVoices();
    const prefs = [
      (v) => /en-GB/i.test(v.lang) && /Google|Natural|Libby|Ryan|Sonia|Daniel/i.test(v.name),
      (v) => /en-GB/i.test(v.lang),
      (v) => /en-US/i.test(v.lang) && /Google|Natural|Aria|Jenny|Guy/i.test(v.name),
      (v) => /^en/i.test(v.lang)
    ];
    for (const fn of prefs) {
      const hit = cachedVoices.find(fn);
      if (hit) return hit;
    }
    return null;
  }

  function stripMarkdown(s) {
    return String(s || '').replace(/\*\*/g, '');
  }

  function speak(text, opts = {}) {
    const clean = stripMarkdown(text).trim();
    if (!clean) {
      if (opts.onEnd) opts.onEnd();
      return;
    }
    const baseRate = (window.KETStore && window.KETStore.state.speed) || 1.0;
    const mergedOpts = {
      rate: opts.rate || baseRate,
      onStart: opts.onStart,
      onEnd: opts.onEnd
    };
    if (window.KETVoice && typeof window.KETVoice.speak === 'function') {
      window.KETVoice.speak(clean, mergedOpts);
      return;
    }
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      const voice = pickEnglishVoice();
      if (voice) u.voice = voice;
      u.lang = voice ? voice.lang : 'en-GB';
      u.rate = mergedOpts.rate;
      u.pitch = 1.0;
      if (mergedOpts.onStart) u.onstart = mergedOpts.onStart;
      if (mergedOpts.onEnd) u.onend = mergedOpts.onEnd;
      if (mergedOpts.onEnd) u.onerror = mergedOpts.onEnd;
      window.speechSynthesis.speak(u);
    } catch (_) {
      if (mergedOpts.onEnd) mergedOpts.onEnd();
    }
  }

  function getCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(freq, dur, type = 'sine', vol = 0.14, delay = 0) {
    if (window.KETStore && !window.KETStore.state.sfx) return;
    const ctx = getCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  window.KETAudio = {
    speak,
    stopSpeak() {
      if (window.KETVoice && typeof window.KETVoice.stop === 'function') {
        window.KETVoice.stop();
        return;
      }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    },
    playClick() {
      tone(520, 0.055, 'triangle', 0.08);
    },
    playCorrect(combo = 1) {
      const boost = Math.min(combo - 1, 6) * 35;
      tone(523 + boost, 0.11, 'triangle', 0.14, 0);
      tone(659 + boost, 0.16, 'triangle', 0.15, 0.075);
    },
    playWrong() {
      tone(220, 0.13, 'sawtooth', 0.09, 0);
      tone(175, 0.18, 'sawtooth', 0.09, 0.09);
    },
    playWin() {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, 'triangle', 0.14, i * 0.085));
    },
    playLevelUp() {
      [440, 554, 659, 880].forEach((f, i) => tone(f, 0.14, 'sine', 0.13, i * 0.07));
    }
  };
})();
