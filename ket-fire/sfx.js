(function () {
  let ctx = null;
  let voices = [];

  function loadVoices() {
    if ('speechSynthesis' in window) voices = window.speechSynthesis.getVoices() || [];
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickVoice() {
    if (!voices.length) loadVoices();
    const rules = [
      (v) => /en-GB/i.test(v.lang) && /Google|Natural|Libby|Ryan|Sonia|Daniel/i.test(v.name),
      (v) => /en-GB/i.test(v.lang),
      (v) => /en-US/i.test(v.lang) && /Google|Natural|Aria|Jenny/i.test(v.name),
      (v) => /^en/i.test(v.lang)
    ];
    for (const r of rules) {
      const hit = voices.find(r);
      if (hit) return hit;
    }
    return null;
  }

  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function sfxOn() {
    return !window.FFStore || window.FFStore.state.sfx;
  }

  function noiseBurst(dur, freq, q, vol, delay = 0) {
    if (!sfxOn()) return;
    try {
      const c = getCtx();
      if (!c) return;
      const t0 = c.currentTime + delay;
      const bufSize = Math.floor(c.sampleRate * dur);
      const buf = c.createBuffer(1, bufSize, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
      const src = c.createBufferSource();
      src.buffer = buf;
      const filt = c.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(freq, t0);
      filt.Q.setValueAtTime(q, t0);
      const g = c.createGain();
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      src.connect(filt).connect(g).connect(c.destination);
      src.start(t0);
    } catch (_) {}
  }

  function oscTone(freq, freqEnd, dur, type, vol, delay = 0) {
    if (!sfxOn()) return;
    try {
      const c = getCtx();
      if (!c) return;
      const t0 = c.currentTime + delay;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t0);
      if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      o.connect(g).connect(c.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.02);
    } catch (_) {}
  }

  window.FFAudio = {
    speak(text, rate) {
      const clean = String(text || '').replace(/\*\*/g, '').trim();
      if (!clean) return;
      const finalRate = rate || (window.FFStore ? window.FFStore.state.speed : 1.0);
      if (window.KETVoice && typeof window.KETVoice.speak === 'function') {
        window.KETVoice.speak(clean, { rate: finalRate });
        return;
      }
      if (!('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(clean);
        const v = pickVoice();
        if (v) u.voice = v;
        u.lang = v ? v.lang : 'en-GB';
        u.rate = finalRate;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    },
    stopSpeak() {
      if (window.KETVoice && typeof window.KETVoice.stop === 'function') {
        window.KETVoice.stop();
        return;
      }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    },
    click() {
      oscTone(640, 480, 0.045, 'triangle', 0.09);
    },
    gunShot(weaponLevel = 1) {
      if (weaponLevel >= 4) {
        // AWM heavy sniper crack!
        noiseBurst(0.24, 900, 0.7, 0.36, 0);
        oscTone(170, 42, 0.22, 'sawtooth', 0.22, 0);
      } else {
        // 3-round tactical AR/SMG burst!
        [0, 0.075, 0.15].forEach((d) => {
          noiseBurst(0.08, 1300 + weaponLevel * 120, 1.1, 0.24, d);
          oscTone(210, 65, 0.07, 'square', 0.12, d);
        });
      }
    },
    headshot() {
      // Iconic Free Fire crisp metallic headshot DING!
      oscTone(1180, 1560, 0.09, 'triangle', 0.2, 0.05);
      oscTone(1760, 2100, 0.22, 'sine', 0.18, 0.1);
    },
    hitEnemy() {
      oscTone(190, 95, 0.18, 'sawtooth', 0.18, 0);
      noiseBurst(0.14, 520, 0.9, 0.2, 0.04);
    },
    heal() {
      [440, 554, 659, 880].forEach((f, i) => oscTone(f, f * 1.03, 0.14, 'sine', 0.12, i * 0.06));
    },
    gloo() {
      oscTone(320, 680, 0.14, 'triangle', 0.15, 0);
      noiseBurst(0.12, 2200, 1.8, 0.12, 0.03);
    },
    booyah() {
      [392, 523, 659, 784, 1046].forEach((f, i) => {
        oscTone(f, f, 0.32, 'sawtooth', 0.11, i * 0.09);
        oscTone(f * 0.5, f * 0.5, 0.34, 'triangle', 0.12, i * 0.09);
      });
    },
    eliminated() {
      [320, 260, 195].forEach((f, i) => oscTone(f, f * 0.85, 0.22, 'sawtooth', 0.12, i * 0.13));
    }
  };
})();
