/*
 * LMS Của NDT — Studio HD AI Speech Engine (Multilingual Neural HD + WebAudio Mastering Rack + OmniVoice)
 * Shared across: ket-play, ket-fire, ket-krunker, listening-tests, speaking-ta-12, speaking-ta-34.
 * Features:
 *  - Dual-accent 48 kbps Broadcast HD Vocab Sprites (3,698 CEFR A1–C2 words in BOTH US Multilingual & UK Cambridge)
 *  - Real-time WebAudio Studio Mastering Rack (4 Clarity Presets: Siêu rõ nét, Ấm áp Podcast, Chậm dễ nghe, Phòng thi)
 *  - MediaElement DSP attachment for Listening & Speaking Studio MP3s
 *  - Smart Neural-ranked Browser TTS fallback with natural phrasing & abbreviation expansion
 * Safe on headless browsers where AudioContext / speechSynthesis may be unavailable.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "ket_voice_settings_v2";
  var LEGACY_KEY = "ket_voice_settings_v1";
  var AUDIO_VER = "202612hd1";

  var DEFAULT_SETTINGS = {
    mode: "auto",          // "auto" | "bridge" | "browser"
    accent: "en-US",       // "en-US" (Emma & Ava Multilingual HD) | "en-GB" (Hollie & Oliver UK HD) | "en-AU"
    clarityPreset: "clarity", // "clarity" | "warm" | "slow" | "exam"
    browserVoiceName: "",
    bridgeUrl: "http://127.0.0.1:8765",
    omniInstruct: "female, young adult, moderate pitch, american accent",
    warmEq: true,
    chime: true
  };

  var CLARITY_PRESETS = {
    clarity: {
      label: "✨ Siêu rõ nét",
      desc: "Nổi rõ phụ âm, âm lượng đều, dễ nghe nhất cho người học",
      rateMul: 1.0,
      bypass: false,
      hp: 65,
      lowFreq: 185, lowGain: 1.4,
      mudFreq: 440, mudGain: -1.0,
      presFreq: 2950, presQ: 1.15, presGain: 2.0,
      deessFreq: 6800, deessQ: 1.2, deessGain: -1.5,
      compThresh: -18, compRatio: 2.3
    },
    warm: {
      label: "🎙 Ấm áp Podcast",
      desc: "Giọng dày ấm, giảm chói tai khi nghe học lâu",
      rateMul: 0.98,
      bypass: false,
      hp: 60,
      lowFreq: 175, lowGain: 2.4,
      mudFreq: 420, mudGain: -0.8,
      presFreq: 2600, presQ: 1.0, presGain: 1.1,
      deessFreq: 6200, deessQ: 1.0, deessGain: -2.2,
      compThresh: -19, compRatio: 2.1
    },
    slow: {
      label: "🐢 Chậm dễ nghe",
      desc: "Tự động chậm êm 0.85x (giữ nguyên cao độ) + tăng độ rõ từng từ",
      rateMul: 0.85,
      bypass: false,
      hp: 65,
      lowFreq: 190, lowGain: 1.2,
      mudFreq: 450, mudGain: -1.1,
      presFreq: 3150, presQ: 1.2, presGain: 2.4,
      deessFreq: 6800, deessQ: 1.2, deessGain: -1.6,
      compThresh: -18, compRatio: 2.5
    },
    exam: {
      label: "📝 Chuẩn phòng thi",
      desc: "Âm thanh nguyên bản không chỉnh EQ, đúng chuẩn thi thật",
      rateMul: 1.0,
      bypass: true,
      hp: 30,
      lowFreq: 185, lowGain: 0,
      mudFreq: 440, mudGain: 0,
      presFreq: 2950, presQ: 1.0, presGain: 0,
      deessFreq: 6800, deessQ: 1.0, deessGain: 0,
      compThresh: -6, compRatio: 1.0
    }
  };

  var OMNI_PRESETS = [
    { id: "female_us", label: "Ava Multilingual HD (Female US)", instruct: "female, young adult, moderate pitch, american accent" },
    { id: "male_us", label: "Andrew Multilingual HD (Male US)", instruct: "male, young adult, moderate pitch, american accent" },
    { id: "female_uk", label: "Hollie Cambridge HD (Female UK)", instruct: "female, young adult, moderate pitch, british accent" },
    { id: "male_uk", label: "Oliver Cambridge HD (Male UK)", instruct: "male, middle-aged, moderate pitch, british accent" },
    { id: "female_au", label: "Natasha Host (Female AU)", instruct: "female, young adult, moderate pitch, australian accent" },
    { id: "male_au", label: "William Multilingual (Male AU)", instruct: "male, middle-aged, low pitch, australian accent" },
    { id: "whisper_story", label: "Whisper Storytelling (UK)", instruct: "female, young adult, low pitch, whisper, british accent" }
  ];

  var VOICE_PROFILES = {
    female_us: { lang: "en-US", gender: "female", pitch: 1.00, rateMul: 0.96 },
    male_us:   { lang: "en-US", gender: "male",   pitch: 0.95, rateMul: 0.96 },
    female_uk: { lang: "en-GB", gender: "female", pitch: 1.01, rateMul: 0.95 },
    male_uk:   { lang: "en-GB", gender: "male",   pitch: 0.94, rateMul: 0.95 },
    female_au: { lang: "en-AU", gender: "female", pitch: 1.01, rateMul: 0.96 },
    male_au:   { lang: "en-AU", gender: "male",   pitch: 0.94, rateMul: 0.96 }
  };

  var sharedBase = "../shared/";
  try {
    var cs = document.currentScript;
    if (cs && cs.src) {
      sharedBase = cs.src.replace(/\/[^\/]*(\?.*)?$/, "/");
    }
  } catch (_e) {}

  var settings = loadSettings();
  var _token = 0;
  var _audioCtx = null;
  var _bufferCache = new Map(); // subdir:topicId -> Promise<AudioBuffer>
  var _activeSource = null;
  var _spriteAudioEl = null;
  var _bridgeAudioEl = null;
  var _bridgeCache = new Map(); // key -> objectUrl (LRU max 40)
  var _bridgeOnline = false;
  var _bridgeEngine = "";
  var _voicesCache = [];
  var _pauseTimer = null;
  var _watchdogTimer = null;
  var _spriteEndTimer = null;
  var _ukManifestLoading = false;
  var _mediaNodes = typeof WeakMap === "function" ? new WeakMap() : null;
  var _liveRacks = []; // Track attached MediaElement racks so preset changes apply live!

  function isSafeBridgeUrl(url) {
    var v = String(url || "").trim();
    if (!v) return false;
    return /^https?:\/\/(127\.0\.0\.1|localhost)(:\d{2,5})?$/i.test(v) ||
      /^https:\/\/[A-Za-z0-9.-]+(:\d{2,5})?$/i.test(v);
  }

  function loadSettings() {
    var out = Object.assign({}, DEFAULT_SETTINGS);
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (parsed.mode === "auto" || parsed.mode === "bridge" || parsed.mode === "browser") out.mode = parsed.mode;
          if (parsed.accent === "en-GB" || parsed.accent === "en-US" || parsed.accent === "en-AU") out.accent = parsed.accent;
          if (parsed.clarityPreset && CLARITY_PRESETS[parsed.clarityPreset]) out.clarityPreset = parsed.clarityPreset;
          if (typeof parsed.browserVoiceName === "string") out.browserVoiceName = parsed.browserVoiceName;
          if (typeof parsed.bridgeUrl === "string" && isSafeBridgeUrl(parsed.bridgeUrl.trim().replace(/\/+$/, ""))) {
            out.bridgeUrl = parsed.bridgeUrl.trim().replace(/\/+$/, "");
          }
          if (typeof parsed.omniInstruct === "string" && parsed.omniInstruct.trim()) out.omniInstruct = parsed.omniInstruct.trim();
          if (typeof parsed.chime === "boolean") out.chime = parsed.chime;
          out.warmEq = out.clarityPreset !== "exam";
        }
      } else {
        // Soft migration from v1: preserve bridgeUrl / chime / mode while upgrading accent & clarity to HD defaults
        var oldRaw = localStorage.getItem(LEGACY_KEY);
        if (oldRaw) {
          var old = JSON.parse(oldRaw);
          if (old && typeof old === "object") {
            if (old.mode === "auto" || old.mode === "bridge" || old.mode === "browser") out.mode = old.mode;
            if (typeof old.bridgeUrl === "string" && isSafeBridgeUrl(old.bridgeUrl.trim().replace(/\/+$/, ""))) {
              out.bridgeUrl = old.bridgeUrl.trim().replace(/\/+$/, "");
            }
            if (typeof old.chime === "boolean") out.chime = old.chime;
            if (old.warmEq === false) out.clarityPreset = "exam";
          }
        }
      }
    } catch (_e) {}
    return out;
  }

  function emitSettingsChanged() {
    updateLiveDspRacks();
    try {
      document.dispatchEvent(new CustomEvent("ket-voice-settings-changed", { detail: getSettings() }));
    } catch (_e) {}
  }

  function saveSettings() {
    settings.warmEq = settings.clarityPreset !== "exam";
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (_e) {}
    emitSettingsChanged();
  }

  function getSettings() {
    return Object.assign({}, settings);
  }

  function setAccent(acc) {
    if (acc !== "en-US" && acc !== "en-GB" && acc !== "en-AU") return;
    settings.accent = acc;
    if (acc === "en-GB") ensureUkManifestLoaded();
    saveSettings();
    if (_modalEl && !_modalEl.classList.contains("hidden")) syncModalUI();
  }

  function setClarityPreset(presetKey) {
    if (!CLARITY_PRESETS[presetKey]) return;
    settings.clarityPreset = presetKey;
    saveSettings();
    if (_modalEl && !_modalEl.classList.contains("hidden")) syncModalUI();
  }

  function getActivePreset() {
    return CLARITY_PRESETS[settings.clarityPreset] || CLARITY_PRESETS.clarity;
  }

  function getEffectiveRate(requestedRate) {
    var base = Number(requestedRate);
    if (!isFinite(base) || base <= 0) base = 1.0;
    var preset = getActivePreset();
    var mul = preset.rateMul || 1.0;
    if (settings.clarityPreset === "slow") {
      // Gently slow down without making already-slow speeds crawl
      return Math.max(0.65, Math.min(1.5, Math.min(base, base * mul)));
    }
    return Math.max(0.6, Math.min(1.6, base * mul));
  }

  function hasTTS() {
    return typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      typeof window.SpeechSynthesisUtterance === "function";
  }

  function refreshVoices() {
    if (!hasTTS()) return [];
    try {
      var list = window.speechSynthesis.getVoices();
      if (Array.isArray(list) && list.length) _voicesCache = list;
    } catch (_e) {}
    return _voicesCache;
  }

  if (hasTTS()) {
    refreshVoices();
    try {
      if (typeof window.speechSynthesis.addEventListener === "function") {
        window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
      } else if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
        window.speechSynthesis.onvoiceschanged = refreshVoices;
      }
    } catch (_e) {}
  }

  function getAudioCtx() {
    if (!_audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) _audioCtx = new AC();
    }
    if (_audioCtx && _audioCtx.state === "suspended") {
      try { _audioCtx.resume().catch(function () {}); } catch (_e) {}
    }
    return _audioCtx;
  }

  /* ==================== WEBAUDIO STUDIO MASTERING RACK ==================== */
  function createDspNodes(ctx) {
    var hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    var low = ctx.createBiquadFilter();
    low.type = "lowshelf";
    var mud = ctx.createBiquadFilter();
    mud.type = "peaking";
    mud.Q.value = 1.2;
    var pres = ctx.createBiquadFilter();
    pres.type = "peaking";
    var deess = ctx.createBiquadFilter();
    deess.type = "peaking";
    var comp = typeof ctx.createDynamicsCompressor === "function" ? ctx.createDynamicsCompressor() : null;

    hp.connect(low);
    low.connect(mud);
    mud.connect(pres);
    pres.connect(deess);
    if (comp) {
      comp.knee.value = 18;
      comp.attack.value = 0.008;
      comp.release.value = 0.14;
      deess.connect(comp);
    }
    var rack = { hp: hp, low: low, mud: mud, pres: pres, deess: deess, comp: comp, input: hp, output: comp || deess };
    applyPresetToRack(rack, getActivePreset());
    return rack;
  }

  function applyPresetToRack(rack, p) {
    try {
      rack.hp.frequency.value = p.hp;
      rack.low.frequency.value = p.lowFreq;
      rack.low.gain.value = p.bypass ? 0 : p.lowGain;
      rack.mud.frequency.value = p.mudFreq;
      rack.mud.gain.value = p.bypass ? 0 : p.mudGain;
      rack.pres.frequency.value = p.presFreq;
      rack.pres.Q.value = p.presQ;
      rack.pres.gain.value = p.bypass ? 0 : p.presGain;
      rack.deess.frequency.value = p.deessFreq;
      rack.deess.Q.value = p.deessQ;
      rack.deess.gain.value = p.bypass ? 0 : p.deessGain;
      if (rack.comp) {
        rack.comp.threshold.value = p.bypass ? -2 : p.compThresh;
        rack.comp.ratio.value = p.bypass ? 1.0 : p.compRatio;
      }
    } catch (_e) {}
  }

  function updateLiveDspRacks() {
    var p = getActivePreset();
    for (var i = 0; i < _liveRacks.length; i++) {
      applyPresetToRack(_liveRacks[i], p);
    }
  }

  function attachWarmChain(ctx, src, dest) {
    var p = getActivePreset();
    if (p.bypass || !settings.warmEq) {
      src.connect(dest);
      return;
    }
    try {
      var rack = createDspNodes(ctx);
      src.connect(rack.input);
      rack.output.connect(dest);
    } catch (_e) {
      src.connect(dest);
    }
  }

  function attachMediaElement(audioEl) {
    if (!audioEl || !_mediaNodes || location.protocol === "file:") return false;
    var ctx = getAudioCtx();
    if (!ctx || typeof ctx.createMediaElementSource !== "function") return false;
    if (_mediaNodes.has(audioEl)) {
      if (ctx.state === "suspended") {
        try { ctx.resume().catch(function () {}); } catch (_e) {}
      }
      return true;
    }
    try {
      var src = ctx.createMediaElementSource(audioEl);
      var rack = createDspNodes(ctx);
      src.connect(rack.input);
      rack.output.connect(ctx.destination);
      _mediaNodes.set(audioEl, rack);
      _liveRacks.push(rack);
      return true;
    } catch (_e) {
      return false;
    }
  }

  /* ==================== TEXT CLEANUP & BROWSER NEURAL RANKING ==================== */
  function stripMarkdown(s) {
    return String(s || "").replace(/\*\*/g, "").replace(/__/g, "").trim();
  }

  function cleanForBrowserSpeech(text) {
    var s = stripMarkdown(text);
    s = s
      .replace(/\be\.g\./gi, "for example")
      .replace(/\bi\.e\./gi, "that is")
      .replace(/\betc\./gi, "and so on")
      .replace(/\bvs\./gi, "versus")
      .replace(/\bapprox\./gi, "approximately")
      .replace(/\bDr\./g, "Doctor")
      .replace(/\bMr\./g, "Mister")
      .replace(/\bMrs\./g, "Missus")
      .replace(/\bMs\./g, "Miz")
      .replace(/\ba\.m\./gi, "A M")
      .replace(/\bp\.m\./gi, "P M")
      .replace(/\s*\/\s*/g, ", or ")
      .replace(/\s+/g, " ")
      .trim();
    return s;
  }

  function scoreVoice(v, targetLang, gender) {
    var name = String((v && v.name) || "");
    var lang = String((v && v.lang) || "").toLowerCase();
    var target = String(targetLang || settings.accent || "en-US").toLowerCase();
    if (lang.indexOf("en") !== 0) return -999;

    var s = 10;
    if (/multilingual.*natural|natural.*multilingual|ava|emma|andrew|brian/i.test(name) && /online|natural|neural|multilingual/i.test(name)) {
      s += 160;
    } else if (/online\s*\(natural\)/i.test(name)) {
      s += 135;
    } else if (/multilingual|neural/i.test(name)) {
      s += 115;
    } else if (/google\s+(uk|us)\s+english|natural/i.test(name)) {
      s += 100;
    } else if (/siri|enhanced|premium|daniel|samantha|karen|serena|martha|oliver|hollie|libby|sonia|ryan|ava|andrew|emma|brian|natasha|william/i.test(name)) {
      s += 88;
    } else if (/microsoft\s+(david|zira|mark|hazel|george|susan)|espeak|compact/i.test(name)) {
      s -= 90;
    }

    if (lang.indexOf(target) === 0) s += 42;
    else if (lang.indexOf("en-us") === 0) s += 18;
    else if (lang.indexOf("en-gb") === 0) s += 16;

    if (gender) {
      var fHints = /female|ava|emma|hollie|samantha|victoria|karen|serena|martha|libby|sonia|aria|jenny|natasha|moira|tessa|kate|amy|olivia|maisie|molly|clara/i;
      var mHints = /\bmale\b|andrew|brian|oliver|william|daniel|george|ryan|arthur|thomas|david|mark|guy|james|rishi|lee|gordon|eric|liam|mitchell/i;
      if (gender === "female" && fHints.test(name)) s += 22;
      if (gender === "male" && mHints.test(name)) s += 22;
    }
    return s;
  }

  function getRankedEnglishVoices(targetLang, gender) {
    var voices = refreshVoices();
    return voices
      .filter(function (v) { return String(v.lang || "").toLowerCase().indexOf("en") === 0; })
      .map(function (v) { return { voice: v, score: scoreVoice(v, targetLang, gender) }; })
      .sort(function (a, b) { return b.score - a.score; });
  }

  function pickBrowserVoice(profileKey, targetLangOverride) {
    var prof = VOICE_PROFILES[profileKey] || { lang: settings.accent, gender: "", pitch: 1.0, rateMul: 0.96 };
    var targetLang = targetLangOverride || (profileKey ? prof.lang : settings.accent);
    var voices = refreshVoices();
    if (!voices.length) return { voice: null, prof: Object.assign({}, prof, { lang: targetLang }) };

    if (!profileKey && settings.browserVoiceName) {
      var pickedExact = voices.find(function (v) { return v.name === settings.browserVoiceName; });
      if (pickedExact) {
        return { voice: pickedExact, prof: Object.assign({}, prof, { lang: pickedExact.lang || targetLang }) };
      }
    }

    var ranked = getRankedEnglishVoices(targetLang, prof.gender);
    if (!ranked.length) return { voice: null, prof: Object.assign({}, prof, { lang: targetLang }) };

    var chosen = ranked[0].voice;
    if (profileKey && prof.gender === "male" && ranked.length > 1) {
      var mMatch = ranked.find(function (r) {
        return /\bmale\b|andrew|brian|oliver|william|daniel|george|ryan|arthur|thomas|david|mark|guy|james|rishi|lee|gordon|eric|liam|mitchell/i.test(r.voice.name);
      });
      chosen = mMatch ? mMatch.voice : ranked[1].voice;
    }
    return { voice: chosen, prof: Object.assign({}, prof, { lang: targetLang }) };
  }

  function clearTimers() {
    if (_pauseTimer) { clearTimeout(_pauseTimer); _pauseTimer = null; }
    if (_watchdogTimer) { clearInterval(_watchdogTimer); _watchdogTimer = null; }
    if (_spriteEndTimer) { clearTimeout(_spriteEndTimer); _spriteEndTimer = null; }
  }

  function stop() {
    _token += 1;
    clearTimers();
    if (_activeSource) {
      try { _activeSource.onended = null; _activeSource.stop(); } catch (_e) {}
      _activeSource = null;
    }
    if (_spriteAudioEl) {
      try { _spriteAudioEl.pause(); _spriteAudioEl.onended = null; _spriteAudioEl.ontimeupdate = null; } catch (_e) {}
    }
    if (_bridgeAudioEl) {
      try { _bridgeAudioEl.pause(); _bridgeAudioEl.onended = null; } catch (_e) {}
    }
    if (hasTTS()) {
      try { window.speechSynthesis.cancel(); } catch (_e) {}
    }
  }

  function setPreservesPitch(el) {
    try {
      el.preservesPitch = true;
      el.mozPreservesPitch = true;
      el.webkitPreservesPitch = true;
    } catch (_e) {}
  }

  /* ==================== DUAL-ACCENT STUDIO VOCAB SPRITES (3,698 WORDS x 2) ==================== */
  function ensureUkManifestLoaded() {
    if (window.KET_VOCAB_AUDIO_UK || _ukManifestLoading || typeof document === "undefined") return;
    _ukManifestLoading = true;
    try {
      var sc = document.createElement("script");
      sc.src = sharedBase + "audio/vocab-uk/manifest.js?v=" + AUDIO_VER;
      sc.async = true;
      sc.onload = function () { _ukManifestLoading = false; };
      sc.onerror = function () { _ukManifestLoading = false; };
      document.head.appendChild(sc);
    } catch (_e) {
      _ukManifestLoading = false;
    }
  }

  function getActiveVocabPack(accentOverride) {
    var acc = accentOverride || settings.accent;
    if (acc === "en-GB" && window.KET_VOCAB_AUDIO_UK && window.KET_VOCAB_AUDIO_UK.map) {
      return { subdir: "vocab-uk", map: window.KET_VOCAB_AUDIO_UK.map, ver: window.KET_VOCAB_AUDIO_UK.ver || AUDIO_VER };
    }
    if (window.KET_VOCAB_AUDIO && window.KET_VOCAB_AUDIO.map) {
      return { subdir: "vocab", map: window.KET_VOCAB_AUDIO.map, ver: window.KET_VOCAB_AUDIO.ver || AUDIO_VER };
    }
    if (window.KET_VOCAB_AUDIO_UK && window.KET_VOCAB_AUDIO_UK.map) {
      return { subdir: "vocab-uk", map: window.KET_VOCAB_AUDIO_UK.map, ver: window.KET_VOCAB_AUDIO_UK.ver || AUDIO_VER };
    }
    return null;
  }

  function vocabMap() {
    var pack = getActiveVocabPack();
    return pack ? pack.map : null;
  }

  function lookupVocabSprite(word, accentOverride) {
    var pack = getActiveVocabPack(accentOverride);
    if (!pack) return null;
    var key = stripMarkdown(word).toLowerCase().replace(/[.!?,;:]+$/g, "").trim();
    if (!key) return null;
    var hit = pack.map[key];
    if (!hit) return null;
    return { subdir: pack.subdir, ver: pack.ver, tid: hit[0], startSec: Number(hit[1]), endSec: Number(hit[2]) };
  }

  function topicUrl(subdir, tid, ver) {
    var pad = tid < 10 ? "0" + tid : String(tid);
    return sharedBase + "audio/" + subdir + "/t" + pad + ".mp3?v=" + (ver || AUDIO_VER);
  }

  function fetchTopicBuffer(subdir, tid, ver) {
    var cacheKey = subdir + ":" + tid;
    if (_bufferCache.has(cacheKey)) return _bufferCache.get(cacheKey);
    var ctx = getAudioCtx();
    if (!ctx) return Promise.reject(new Error("No AudioContext"));
    var p = fetch(topicUrl(subdir, tid, ver))
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.arrayBuffer();
      })
      .then(function (ab) { return ctx.decodeAudioData(ab); });
    p.catch(function () { _bufferCache.delete(cacheKey); });
    _bufferCache.set(cacheKey, p);
    return p;
  }

  function playVocabSprite(word, opts, myToken) {
    var hit = lookupVocabSprite(word, opts.lang || "");
    if (!hit) return false;
    var dur = Math.max(0.08, hit.endSec - hit.startSec);
    var rate = getEffectiveRate(opts.rate || 1.0);

    if (opts.onStart) try { opts.onStart(); } catch (_e) {}

    // Use WebAudio buffer slicing for near-1.0x speed (0ms gap, click-free fade, Studio Mastering Rack)
    if (rate >= 0.94 && rate <= 1.06 && getAudioCtx() && typeof fetch === "function" && location.protocol !== "file:") {
      fetchTopicBuffer(hit.subdir, hit.tid, hit.ver).then(function (buf) {
        if (myToken !== _token) return;
        var ctx = getAudioCtx();
        var src = ctx.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = rate;
        var gain = ctx.createGain();
        var now = ctx.currentTime;
        var realDur = dur / rate;
        var fade = Math.min(0.012, realDur * 0.2);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(1.0, now + fade);
        gain.gain.setValueAtTime(1.0, Math.max(now + fade, now + realDur - fade));
        gain.gain.linearRampToValueAtTime(0.0001, now + realDur + 0.012);
        attachWarmChain(ctx, src, gain);
        gain.connect(ctx.destination);
        _activeSource = src;
        src.onended = function () {
          if (_activeSource === src) _activeSource = null;
          if (myToken === _token && opts.onEnd) opts.onEnd();
        };
        src.start(now, Math.max(0, hit.startSec), Math.min(buf.duration - Math.max(0, hit.startSec), dur + 0.025));
      }).catch(function () {
        if (myToken !== _token) return;
        speakBrowser(word, opts, myToken);
      });
      return true;
    }

    // Pitch-preserving slow/fast playback using <audio> + WebAudio Mastering Rack
    try {
      if (!_spriteAudioEl) _spriteAudioEl = new Audio();
      var el = _spriteAudioEl;
      var targetSrc = topicUrl(hit.subdir, hit.tid, hit.ver);
      var keyAttr = hit.subdir + ":" + hit.tid;
      setPreservesPitch(el);
      attachMediaElement(el);

      function startSlice() {
        if (myToken !== _token) return;
        el.playbackRate = rate;
        try { el.currentTime = Math.max(0, hit.startSec); } catch (_e) {}
        var ended = false;
        function finish() {
          if (ended) return;
          ended = true;
          clearTimers();
          try { el.pause(); } catch (_e) {}
          el.ontimeupdate = null;
          el.onended = null;
          if (myToken === _token && opts.onEnd) opts.onEnd();
        }
        el.ontimeupdate = function () {
          if (el.currentTime >= hit.endSec - 0.01) finish();
        };
        el.onended = finish;
        var p = el.play();
        _spriteEndTimer = setTimeout(finish, Math.max(250, Math.ceil((dur / rate) * 1000) + 340));
        if (p && typeof p.catch === "function") {
          p.catch(function () {
            finish();
            if (myToken === _token) speakBrowser(word, opts, myToken);
          });
        }
      }

      if (el.getAttribute("data-tid") === keyAttr && el.readyState >= 1) {
        startSlice();
      } else {
        el.setAttribute("data-tid", keyAttr);
        el.src = targetSrc;
        el.onloadedmetadata = startSlice;
        el.onerror = function () {
          if (myToken === _token) speakBrowser(word, opts, myToken);
        };
        el.load();
      }
      return true;
    } catch (_e) {
      return false;
    }
  }

  function cacheBridgeUrl(key, blobUrl) {
    if (_bridgeCache.size >= 40) {
      var oldest = _bridgeCache.keys().next().value;
      try { URL.revokeObjectURL(_bridgeCache.get(oldest)); } catch (_e) {}
      _bridgeCache.delete(oldest);
    }
    _bridgeCache.set(key, blobUrl);
  }

  function speakViaBridge(text, opts, myToken) {
    var rate = getEffectiveRate(opts.rate || 1.0);
    var prof = opts.profile || (settings.accent === "en-GB" ? "female_uk" : "female_us");
    var instruct = opts.instruct || settings.omniInstruct;
    var key = [prof, instruct, rate.toFixed(2), text].join("|");

    function playUrl(url) {
      if (myToken !== _token) return;
      if (!_bridgeAudioEl) _bridgeAudioEl = new Audio();
      _bridgeAudioEl.src = url;
      setPreservesPitch(_bridgeAudioEl);
      attachMediaElement(_bridgeAudioEl);
      _bridgeAudioEl.playbackRate = 1.0;
      if (opts.onStart) try { opts.onStart(); } catch (_e) {}
      _bridgeAudioEl.onended = function () {
        if (myToken === _token && opts.onEnd) opts.onEnd();
      };
      _bridgeAudioEl.onerror = function () {
        if (myToken === _token) speakBrowser(text, opts, myToken);
      };
      var p = _bridgeAudioEl.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          if (myToken === _token) speakBrowser(text, opts, myToken);
        });
      }
    }

    if (_bridgeCache.has(key)) {
      playUrl(_bridgeCache.get(key));
      return Promise.resolve(true);
    }

    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var tid = ctrl ? setTimeout(function () { ctrl.abort(); }, 6500) : null;

    return fetch(settings.bridgeUrl + "/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: text,
        voice: prof,
        instruct: instruct,
        speed: rate,
        language: "English"
      }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (resp) {
      if (tid) clearTimeout(tid);
      if (!resp.ok) throw new Error("Bridge HTTP " + resp.status);
      return resp.blob();
    }).then(function (blob) {
      if (myToken !== _token) return true;
      var url = URL.createObjectURL(blob);
      cacheBridgeUrl(key, url);
      _bridgeOnline = true;
      playUrl(url);
      return true;
    }).catch(function () {
      if (tid) clearTimeout(tid);
      return false;
    });
  }

  function splitNaturalChunks(text) {
    var clean = cleanForBrowserSpeech(text);
    if (clean.length <= 135) return [clean];
    var parts = clean.match(/[^.!?;:]+[.!?;:]*\s*/g) || [clean];
    var chunks = [];
    var cur = "";
    parts.forEach(function (part) {
      var trimmed = part.trim();
      if (!trimmed) return;
      if ((cur + " " + trimmed).trim().length <= 135) {
        cur = (cur + " " + trimmed).trim();
      } else {
        if (cur) chunks.push(cur);
        if (trimmed.length <= 135) {
          cur = trimmed;
        } else {
          trimmed.split(/,\s*/).forEach(function (sub) {
            if (!sub) return;
            if ((cur + ", " + sub).length <= 135 && cur) cur += ", " + sub;
            else {
              if (cur) chunks.push(cur);
              cur = sub;
            }
          });
        }
      }
    });
    if (cur) chunks.push(cur);
    return chunks.length ? chunks : [clean];
  }

  function speakBrowser(text, opts, myToken) {
    if (!hasTTS()) {
      if (opts.onEnd) opts.onEnd();
      return;
    }
    var chunks = splitNaturalChunks(text);
    var idx = 0;
    var picked = pickBrowserVoice(opts.profile || "", opts.lang || "");
    var baseRate = getEffectiveRate(opts.rate || 1.0);

    try { window.speechSynthesis.cancel(); } catch (_e) {}

    clearInterval(_watchdogTimer);
    _watchdogTimer = setInterval(function () {
      if (myToken !== _token || !hasTTS()) {
        clearInterval(_watchdogTimer);
        _watchdogTimer = null;
        return;
      }
      try {
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        }
      } catch (_e) {}
    }, 8000);

    if (opts.onStart) try { opts.onStart(); } catch (_e) {}

    function nextChunk() {
      if (myToken !== _token) return;
      if (idx >= chunks.length) {
        clearInterval(_watchdogTimer);
        _watchdogTimer = null;
        if (opts.onEnd) opts.onEnd();
        return;
      }
      var chunk = chunks[idx++];
      var u = new window.SpeechSynthesisUtterance(chunk);
      if (picked.voice) u.voice = picked.voice;
      u.lang = picked.prof.lang || settings.accent;
      u.pitch = Number(opts.pitch || picked.prof.pitch || 1.0);
      u.rate = Math.max(0.62, Math.min(1.45, baseRate * (picked.prof.rateMul || 0.96)));
      var done = false;
      function finish() {
        if (done || myToken !== _token) return;
        done = true;
        var pauseMs = /[.!?]$/.test(chunk) ? 135 : 85;
        _pauseTimer = setTimeout(nextChunk, pauseMs);
      }
      u.onend = finish;
      u.onerror = finish;
      try {
        window.speechSynthesis.speak(u);
      } catch (_e) {
        finish();
      }
    }
    nextChunk();
  }

  function speak(text, opts) {
    opts = typeof opts === "number" ? { rate: opts } : (opts || {});
    var clean = stripMarkdown(text);
    if (!clean) {
      if (opts.onEnd) opts.onEnd();
      return;
    }

    stop();
    var myToken = _token;

    // Smart compound pattern for AWM Sniper mode: "word. Example sentence"
    if (settings.mode !== "browser" && !opts.skipSprite && !opts.profile) {
      var dotIdx = clean.indexOf(". ");
      if (dotIdx > 0 && dotIdx < 28) {
        var head = clean.slice(0, dotIdx).trim();
        var tail = clean.slice(dotIdx + 2).trim();
        if (tail && lookupVocabSprite(head, opts.lang || "")) {
          playVocabSprite(head, {
            rate: opts.rate,
            lang: opts.lang,
            onStart: opts.onStart,
            onEnd: function () {
              if (myToken !== _token) return;
              _pauseTimer = setTimeout(function () {
                if (myToken !== _token) return;
                if (settings.mode === "bridge" || _bridgeOnline) {
                  speakViaBridge(tail, opts, myToken).then(function (ok) {
                    if (!ok && myToken === _token) speakBrowser(tail, opts, myToken);
                  });
                } else {
                  speakBrowser(tail, opts, myToken);
                }
              }, 240);
            }
          }, myToken);
          return;
        }
      }
    }

    // Tier 1: Pre-rendered Dual-Accent 48k Broadcast HD Vocab Sprite (3,698 words, 0ms latency)
    if (settings.mode !== "browser" && !opts.skipSprite && !opts.profile && lookupVocabSprite(clean, opts.lang || "")) {
      if (playVocabSprite(clean, opts, myToken)) return;
    }

    // Tier 2: OmniVoice Local/Space Bridge (if mode==="bridge" or already pinged online)
    if (settings.mode === "bridge" || (settings.mode === "auto" && _bridgeOnline)) {
      speakViaBridge(clean, opts, myToken).then(function (ok) {
        if (!ok && myToken === _token) speakBrowser(clean, opts, myToken);
      });
      return;
    }

    // Tier 3: Upgraded ranked Browser Neural TTS
    speakBrowser(clean, opts, myToken);
  }

  function playChime() {
    if (!settings.chime) return;
    var ctx = getAudioCtx();
    if (!ctx) return;
    var now = ctx.currentTime;
    [[523.25, 0], [659.25, 0.11]].forEach(function (pair) {
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(pair[0], now + pair[1]);
      g.gain.setValueAtTime(0.0001, now + pair[1]);
      g.gain.linearRampToValueAtTime(0.075, now + pair[1] + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + pair[1] + 0.26);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now + pair[1]);
      o.stop(now + pair[1] + 0.29);
    });
  }

  function pingBridge(urlOverride) {
    var base = (urlOverride || settings.bridgeUrl).replace(/\/+$/, "");
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var tid = ctrl ? setTimeout(function () { ctrl.abort(); }, 3500) : null;
    return fetch(base + "/health", { signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) {
        if (tid) clearTimeout(tid);
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (data) {
        _bridgeOnline = Boolean(data && data.ok);
        _bridgeEngine = (data && data.activeEngine) || "";
        return { ok: _bridgeOnline, data: data };
      })
      .catch(function (err) {
        if (tid) clearTimeout(tid);
        _bridgeOnline = false;
        _bridgeEngine = "";
        return { ok: false, error: err && err.message ? err.message : "Offline" };
      });
  }

  function playDemoMp3(filename) {
    stop();
    var myToken = _token;
    var url = sharedBase + "audio/" + filename + "?v=" + AUDIO_VER;
    if (!_bridgeAudioEl) _bridgeAudioEl = new Audio();
    _bridgeAudioEl.src = url;
    setPreservesPitch(_bridgeAudioEl);
    attachMediaElement(_bridgeAudioEl);
    _bridgeAudioEl.playbackRate = getEffectiveRate(1.0);
    _bridgeAudioEl.onerror = function () {
      if (myToken === _token) {
        speakBrowser(
          filename.indexOf("uk") >= 0
            ? "Welcome to LMS NDT Studio! Every word, speaking topic, and Cambridge listening test now sounds warm, clear, and effortlessly natural."
            : "Hey there! You are listening to our next-generation Multilingual HD studio voice. Clear, expressive, and genuinely human.",
          { profile: filename.indexOf("uk") >= 0 ? "female_uk" : "female_us" },
          myToken
        );
      }
    };
    var p = _bridgeAudioEl.play();
    if (p && typeof p.catch === "function") p.catch(function () {});
  }

  /* ==================== VOICE STUDIO MODAL UI ==================== */
  var _modalEl = null;

  function ensureModal() {
    if (_modalEl) return _modalEl;
    var wrap = document.createElement("div");
    wrap.id = "kv-voice-modal";
    wrap.className = "kv-backdrop hidden";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-labelledby", "kv-modal-title");
    wrap.innerHTML =
      '<div class="kv-modal">' +
        '<div class="kv-head">' +
          '<div>' +
            '<h2 id="kv-modal-title">🎙 Phòng Thu Giọng AI (Multilingual HD)</h2>' +
            '<p>Giọng người thật chuẩn phòng thu 48kbps cho 3.698 từ A1–C2, 115 bài Speaking và 40 đề Listening.</p>' +
          '</div>' +
          '<button type="button" class="kv-close" id="kv-close-btn" aria-label="Đóng">✕</button>' +
        '</div>' +
        '<div class="kv-status-bar" id="kv-status-bar"></div>' +

        '<div class="kv-section">' +
          '<span class="kv-label">Chất âm &amp; Độ dễ nghe (Xử lý phòng thu trực tiếp)</span>' +
          '<div class="kv-preset-grid" id="kv-clarity-grid">' +
            '<button type="button" data-kv-clarity="clarity"><strong>✨ Siêu rõ nét</strong><small>Mặc định · Rõ từng phụ âm</small></button>' +
            '<button type="button" data-kv-clarity="warm"><strong>🎙 Ấm áp Podcast</strong><small>Êm tai · Học lâu không mỏi</small></button>' +
            '<button type="button" data-kv-clarity="slow"><strong>🐢 Chậm dễ nghe</strong><small>Tự động 0.85x · Giữ cao độ</small></button>' +
            '<button type="button" data-kv-clarity="exam"><strong>📝 Chuẩn phòng thi</strong><small>Nguyên bản không chỉnh EQ</small></button>' +
          '</div>' +
        '</div>' +

        '<div class="kv-section">' +
          '<span class="kv-label">Giọng đọc Studio HD (Từ vựng 3.698 từ &amp; Speaking)</span>' +
          '<div class="kv-seg" id="kv-accent-seg">' +
            '<button type="button" data-kv-accent="en-US">🇺🇸 Anh–Mỹ HD<small>Emma &amp; Ava</small></button>' +
            '<button type="button" data-kv-accent="en-GB">🇬🇧 Anh–Anh HD<small>Hollie &amp; Oliver</small></button>' +
            '<button type="button" data-kv-accent="en-AU">🇦🇺 Anh–Úc<small>Natasha &amp; William</small></button>' +
          '</div>' +
        '</div>' +

        '<div class="kv-section">' +
          '<span class="kv-label">Nguồn phát giọng</span>' +
          '<div class="kv-seg" id="kv-mode-seg">' +
            '<button type="button" data-kv-mode="auto">✨ Tự động (Studio HD)</button>' +
            '<button type="button" data-kv-mode="bridge">🧬 OmniVoice Bridge</button>' +
            '<button type="button" data-kv-mode="browser">🌐 Giọng trình duyệt</button>' +
          '</div>' +
          '<div class="kv-toggles">' +
            '<label class="kv-check"><input type="checkbox" id="kv-chime" /> Chuông báo dịu giữa các đoạn đề nghe</label>' +
          '</div>' +
        '</div>' +

        '<div class="kv-section">' +
          '<span class="kv-label">Nghe thử chất lượng phòng thu</span>' +
          '<div class="kv-preview-grid">' +
            '<button type="button" class="kv-btn primary" id="kv-test-word">🔊 Thử từ (Studio HD)</button>' +
            '<button type="button" class="kv-btn" id="kv-test-sent">📖 Thử câu ví dụ</button>' +
            '<button type="button" class="kv-btn amber" id="kv-demo-us">🇺🇸 Mẫu Ava Multilingual HD</button>' +
            '<button type="button" class="kv-btn amber" id="kv-demo-uk">🇬🇧 Mẫu Hollie Cambridge HD</button>' +
          '</div>' +
        '</div>' +

        '<details class="kv-details">' +
          '<summary>⚙ Tùy chọn nâng cao (Giọng trình duyệt &amp; OmniVoice Bridge)</summary>' +
          '<div class="kv-details-body">' +
            '<label class="kv-label" for="kv-browser-voice">Giọng trình duyệt dự phòng (Xếp ⭐ Neural lên đầu)</label>' +
            '<select id="kv-browser-voice" class="kv-select"></select>' +
            '<p class="kv-hint" id="kv-browser-hint"></p>' +
            '<label class="kv-label" for="kv-preset-sel">Preset Voice Design (Bridge)</label>' +
            '<select id="kv-preset-sel" class="kv-select"></select>' +
            '<label class="kv-label" for="kv-bridge-url">URL cầu nối cục bộ</label>' +
            '<div class="kv-row">' +
              '<input type="url" id="kv-bridge-url" class="kv-input" placeholder="http://127.0.0.1:8765" />' +
              '<button type="button" class="kv-btn primary" id="kv-ping-btn">🔍 Kiểm tra</button>' +
            '</div>' +
            '<div class="kv-ping-msg" id="kv-ping-msg"></div>' +
            '<pre class="kv-code">python omnivoice_bridge.py --backend auto --port 8765</pre>' +
          '</div>' +
        '</details>' +
      '</div>';

    document.body.appendChild(wrap);
    _modalEl = wrap;

    wrap.addEventListener("click", function (ev) {
      if (ev.target === wrap) closeStudioModal();
    });
    wrap.querySelector("#kv-close-btn").addEventListener("click", closeStudioModal);

    wrap.querySelectorAll("[data-kv-clarity]").forEach(function (b) {
      b.addEventListener("click", function () {
        settings.clarityPreset = b.getAttribute("data-kv-clarity");
        saveSettings();
        syncModalUI();
      });
    });

    wrap.querySelectorAll("[data-kv-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        settings.mode = b.getAttribute("data-kv-mode");
        saveSettings();
        syncModalUI();
      });
    });

    wrap.querySelectorAll("[data-kv-accent]").forEach(function (b) {
      b.addEventListener("click", function () {
        settings.accent = b.getAttribute("data-kv-accent");
        if (settings.accent === "en-GB") ensureUkManifestLoaded();
        saveSettings();
        syncModalUI();
      });
    });

    wrap.querySelector("#kv-browser-voice").addEventListener("change", function () {
      settings.browserVoiceName = this.value || "";
      saveSettings();
    });

    wrap.querySelector("#kv-chime").addEventListener("change", function () {
      settings.chime = Boolean(this.checked);
      saveSettings();
    });

    var presetSel = wrap.querySelector("#kv-preset-sel");
    OMNI_PRESETS.forEach(function (p) {
      var opt = document.createElement("option");
      opt.value = p.instruct;
      opt.textContent = p.label + " — " + p.instruct;
      presetSel.appendChild(opt);
    });
    presetSel.addEventListener("change", function () {
      settings.omniInstruct = this.value;
      saveSettings();
    });

    wrap.querySelector("#kv-bridge-url").addEventListener("change", function () {
      var v = (this.value || "").trim().replace(/\/+$/, "");
      if (isSafeBridgeUrl(v)) {
        settings.bridgeUrl = v;
        saveSettings();
      } else {
        this.value = settings.bridgeUrl;
      }
    });

    wrap.querySelector("#kv-ping-btn").addEventListener("click", function () {
      var msg = wrap.querySelector("#kv-ping-msg");
      var urlVal = (wrap.querySelector("#kv-bridge-url").value || settings.bridgeUrl).trim().replace(/\/+$/, "");
      if (!isSafeBridgeUrl(urlVal)) {
        msg.className = "kv-ping-msg err";
        msg.textContent = "URL bridge không hợp lệ (chỉ cho phép http://127.0.0.1:PORT, http://localhost:PORT hoặc https://).";
        return;
      }
      settings.bridgeUrl = urlVal;
      saveSettings();
      msg.className = "kv-ping-msg";
      msg.textContent = "Đang kiểm tra kết nối " + urlVal + " ...";
      pingBridge(urlVal).then(function (res) {
        if (res.ok) {
          msg.className = "kv-ping-msg ok";
          msg.textContent = "✓ Kết nối thành công! Engine: " + (res.data.activeEngine || "ready");
        } else {
          msg.className = "kv-ping-msg err";
          msg.textContent = "Chưa bật cầu nối cục bộ (" + res.error + "). Web vẫn dùng Studio MP3 48kbps HD bình thường.";
        }
        syncModalUI();
      });
    });

    wrap.querySelector("#kv-test-word").addEventListener("click", function () {
      speak("wonderful", { rate: 1.0 });
    });
    wrap.querySelector("#kv-test-sent").addEventListener("click", function () {
      speak("Thanks so much for that wonderful meal! We really enjoyed talking with your family.", { rate: 1.0, skipSprite: true });
    });
    wrap.querySelector("#kv-demo-uk").addEventListener("click", function () { playDemoMp3("omnivoice-demo-uk.mp3"); });
    wrap.querySelector("#kv-demo-us").addEventListener("click", function () { playDemoMp3("omnivoice-demo-us.mp3"); });

    return wrap;
  }

  function syncModalUI() {
    var wrap = ensureModal();
    var vCountUs = (window.KET_VOCAB_AUDIO && window.KET_VOCAB_AUDIO.map) ? Object.keys(window.KET_VOCAB_AUDIO.map).length : 0;
    var vCountUk = (window.KET_VOCAB_AUDIO_UK && window.KET_VOCAB_AUDIO_UK.map) ? Object.keys(window.KET_VOCAB_AUDIO_UK.map).length : 0;
    var ltCount = (window.LT_STUDIO_AUDIO && window.LT_STUDIO_AUDIO.tests) ? Object.keys(window.LT_STUDIO_AUDIO.tests).length : 0;
    var spCount = (window.SP_STUDIO_AUDIO && window.SP_STUDIO_AUDIO.items) ? Object.keys(window.SP_STUDIO_AUDIO.items).length : 0;

    var bar = wrap.querySelector("#kv-status-bar");
    if (_bridgeOnline) {
      bar.className = "kv-status-bar bridge-on";
      bar.textContent = "";
      var s1 = document.createElement("span");
      s1.textContent = "🧬 OmniVoice Bridge Online (" + String(_bridgeEngine || "ready").slice(0, 48) + ")";
      var s2 = document.createElement("span");
      s2.textContent = "48kbps Broadcast HD";
      bar.appendChild(s1);
      bar.appendChild(s2);
    } else if (vCountUs > 0 || ltCount > 0 || spCount > 0) {
      bar.className = "kv-status-bar";
      var label = "";
      if (vCountUs > 0) {
        label = vCountUs.toLocaleString("vi-VN") + " từ Studio HD" + (vCountUk > 0 ? " (US + UK)" : "");
      } else if (spCount > 0) {
        label = spCount + " bài Speaking HD (US + UK)";
      } else {
        label = ltCount + " đề nghe Multilingual HD";
      }
      bar.innerHTML = "<span>✨ Multilingual Studio HD 48kbps sẵn sàng</span><span>" + label + "</span>";
    } else {
      bar.className = "kv-status-bar";
      bar.innerHTML = "<span>🌐 Đang dùng Browser Neural TTS</span><span>Không cần server</span>";
    }

    wrap.querySelectorAll("[data-kv-clarity]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-kv-clarity") === settings.clarityPreset);
    });
    wrap.querySelectorAll("[data-kv-mode]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-kv-mode") === settings.mode);
    });
    wrap.querySelectorAll("[data-kv-accent]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-kv-accent") === settings.accent);
    });

    var sel = wrap.querySelector("#kv-browser-voice");
    sel.innerHTML = "";
    var autoOpt = document.createElement("option");
    autoOpt.value = "";
    autoOpt.textContent = "⭐ Tự chọn giọng Neural hay nhất";
    sel.appendChild(autoOpt);

    var ranked = getRankedEnglishVoices(settings.accent, "");
    var hasNeuralBrowser = false;
    ranked.forEach(function (item) {
      if (item.score >= 90) hasNeuralBrowser = true;
      var o = document.createElement("option");
      o.value = item.voice.name;
      var badge = item.score >= 130 ? "⭐ Multilingual · " : (item.score >= 95 ? "✨ " : "");
      o.textContent = badge + item.voice.name + " (" + item.voice.lang + ")";
      sel.appendChild(o);
    });
    sel.value = settings.browserVoiceName || "";

    var hint = wrap.querySelector("#kv-browser-hint");
    if (!hasNeuralBrowser && ranked.length) {
      hint.className = "kv-hint warn";
      hint.textContent = "Mẹo: Mọi từ vựng, Speaking và Listening đều đã dùng MP3 phòng thu 48kbps HD. Nếu mở trên Microsoft Edge, cả câu ví dụ dự phòng cũng có thêm giọng Online (Natural).";
    } else {
      hint.className = "kv-hint";
      hint.textContent = "Toàn bộ từ vựng A1–C2, Speaking và Listening phát trực tiếp từ kho MP3 Multilingual HD 48kbps.";
    }

    wrap.querySelector("#kv-chime").checked = settings.chime;
    wrap.querySelector("#kv-preset-sel").value = settings.omniInstruct;
    wrap.querySelector("#kv-bridge-url").value = settings.bridgeUrl;
  }

  function openStudioModal() {
    var wrap = ensureModal();
    syncModalUI();
    wrap.classList.remove("hidden");
  }

  function closeStudioModal() {
    if (_modalEl) _modalEl.classList.add("hidden");
  }

  function bindTriggerButton() {
    var btn = document.getElementById("btn-voice-studio");
    if (btn && !btn.getAttribute("data-kv-bound")) {
      btn.setAttribute("data-kv-bound", "1");
      btn.addEventListener("click", openStudioModal);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindTriggerButton);
  } else {
    bindTriggerButton();
  }

  window.KETVoice = {
    AUDIO_VER: AUDIO_VER,
    speak: speak,
    stop: stop,
    playChime: playChime,
    attachMediaElement: attachMediaElement,
    getEffectiveRate: getEffectiveRate,
    setAccent: setAccent,
    setClarityPreset: setClarityPreset,
    bindTriggerButton: bindTriggerButton,
    openStudioModal: openStudioModal,
    closeStudioModal: closeStudioModal,
    pingBridge: pingBridge,
    getMode: function () { return settings.mode; },
    getSettings: getSettings,
    isBridgeOnline: function () { return _bridgeOnline; },
    hasVocabSprite: function (w) { return Boolean(lookupVocabSprite(w)); },
    pickBrowserVoice: pickBrowserVoice,
    getRankedEnglishVoices: getRankedEnglishVoices,
    isChimeEnabled: function () { return Boolean(settings.chime); },
    CLARITY_PRESETS: CLARITY_PRESETS,
    VOICE_PROFILES: VOICE_PROFILES,
    OMNI_PRESETS: OMNI_PRESETS
  };
})();
