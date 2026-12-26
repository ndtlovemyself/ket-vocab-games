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

  function on() { return !window.KStore || window.KStore.state.sfx; }

  function noise(dur, freq, q, vol, delay = 0) {
    if (!on()) return;
    try {
      const c = getCtx();
      if (!c) return;
      const t0 = c.currentTime + delay;
      const n = Math.floor(c.sampleRate * dur);
      const buf = c.createBuffer(1, n, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (n * 0.32));
      const src = c.createBufferSource();
      src.buffer = buf;
      const f = c.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(freq, t0);
      f.Q.setValueAtTime(q, t0);
      const g = c.createGain();
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      src.connect(f).connect(g).connect(c.destination);
      src.start(t0);
    } catch (_) {}
  }

  function osc(f1, f2, dur, type, vol, delay = 0) {
    if (!on()) return;
    try {
      const c = getCtx();
      if (!c) return;
      const t0 = c.currentTime + delay;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, t0);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      o.connect(g).connect(c.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.02);
    } catch (_) {}
  }

  window.KAudio = {
    speak(text, rate) {
      const clean = String(text || '').replace(/\*\*/g, '').trim();
      if (!clean) return;
      const finalRate = rate || (window.KStore ? window.KStore.state.speed : 1.0);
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
    click() { osc(680, 500, 0.04, 'triangle', 0.08); },
    magLoad() {
      // Crisp metallic bullet click!
      osc(820, 1180, 0.06, 'triangle', 0.14, 0);
      osc(1350, 1650, 0.08, 'sine', 0.12, 0.055);
    },
    wrong() {
      osc(200, 130, 0.16, 'sawtooth', 0.11, 0);
    },
    unlock() {
      [523, 659, 784, 1046].forEach((f, i) => osc(f, f * 1.02, 0.2, 'triangle', 0.15, i * 0.075));
    },
    shoot(weaponOrCls) {
      const cat = typeof weaponOrCls === 'object' && weaponOrCls ? weaponOrCls.cat : weaponOrCls;
      const p = (typeof weaponOrCls === 'object' && weaponOrCls && weaponOrCls.pitch) ? weaponOrCls.pitch : 1.0;
      const sil = Boolean(typeof weaponOrCls === 'object' && weaponOrCls && weaponOrCls.silenced);
      const vMul = sil ? 0.56 : 1.0;
      if (cat === 'hunter' || cat === 'sniper') {
        noise(sil ? 0.14 : 0.22, (sil ? 1450 : 850) * p, sil ? 1.4 : 0.65, 0.36 * vMul, 0);
        osc(155 * p, 38 * p, 0.22, 'sawtooth', 0.22 * vMul, 0);
      } else if (cat === 'vince' || cat === 'shotgun') {
        noise(0.18, 620 * p, 0.5, 0.38 * vMul, 0);
        osc(120 * p, 42 * p, 0.18, 'square', 0.18 * vMul, 0);
      } else if (cat === 'smg') {
        noise(0.06, (sil ? 2400 : 1750) * p, sil ? 2.0 : 1.3, 0.2 * vMul, 0);
        osc(260 * p, 110 * p, 0.055, 'square', 0.09 * vMul, 0);
      } else if (cat === 'lmg') {
        noise(0.095, 980 * p, 0.85, 0.28 * vMul, 0);
        osc(185 * p, 62 * p, 0.085, 'sawtooth', 0.14 * vMul, 0);
      } else if (cat === 'dmr') {
        noise(sil ? 0.1 : 0.14, (sil ? 1650 : 1120) * p, sil ? 1.8 : 0.9, 0.28 * vMul, 0);
        osc(190 * p, 58 * p, 0.13, 'triangle', 0.17 * vMul, 0);
      } else if (cat === 'pistol') {
        noise(sil ? 0.055 : 0.08, (sil ? 2600 : 1600) * p, sil ? 2.2 : 1.1, 0.22 * vMul, 0);
        osc(280 * p, 95 * p, 0.07, 'triangle', 0.14 * vMul, 0);
      } else if (cat === 'special') {
        osc(820 * p, 190 * p, 0.14, 'sawtooth', 0.16 * vMul, 0);
        osc(1240 * p, 320 * p, 0.1, 'sine', 0.14 * vMul, 0.02);
      } else {
        noise(sil ? 0.065 : 0.085, (sil ? 2100 : 1320) * p, sil ? 1.8 : 1.0, 0.24 * vMul, 0);
        osc(210 * p, 75 * p, 0.075, 'square', 0.12 * vMul, 0);
      }
    },
    weaponSwap() {
      osc(520, 780, 0.045, 'triangle', 0.11, 0);
      osc(960, 640, 0.04, 'sine', 0.09, 0.04);
    },
    hitmarker() { osc(1500, 900, 0.04, 'triangle', 0.16, 0); },
    headshot() {
      osc(1320, 1860, 0.08, 'triangle', 0.22, 0.02);
      osc(1980, 2320, 0.18, 'sine', 0.2, 0.07);
    },
    reload() {
      noise(0.08, 2200, 1.8, 0.12, 0);
      osc(420, 620, 0.09, 'triangle', 0.1, 0.22);
      osc(680, 920, 0.09, 'triangle', 0.11, 0.45);
    },
    jump() { osc(220, 420, 0.08, 'sine', 0.07, 0); },
    hurt() { osc(160, 80, 0.14, 'sawtooth', 0.14, 0); }
  };
})();
