/*
 * KET Voice Studio — Unified Multi-Tier AI Speech Engine (OmniVoice + Studio Neural MP3 + Browser Neural TTS)
 * Shared across: ket-play, ket-fire, ket-krunker, listening-tests.
 * Safe on headless browsers where AudioContext / speechSynthesis may be unavailable.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "ket_voice_settings_v1";
  var AUDIO_VER = "202606v1";

  var DEFAULT_SETTINGS = {
    mode: "auto", // "auto" | "bridge" | "browser"
    accent: "en-GB", // "en-GB" | "en-US" | "en-AU"
    browserVoiceName: "",
    bridgeUrl: "http://127.0.0.1:8765",
    omniInstruct: "female, young adult, moderate pitch, british accent",
    warmEq: true,
    chime: true
  };

  var OMNI_PRESETS = [
    { id: "female_uk", label: "British Examiner (Female)", instruct: "female, young adult, moderate pitch, british accent" },
    { id: "male_uk", label: "British Examiner (Male)", instruct: "male, middle-aged, moderate pitch, british accent" },
    { id: "female_us", label: "American Tutor (Female)", instruct: "female, young adult, moderate pitch, american accent" },
    { id: "male_us", label: "American Tutor (Male)", instruct: "male, young adult, moderate pitch, american accent" },
    { id: "female_au", label: "Australian Host (Female)", instruct: "female, young adult, moderate pitch, australian accent" },
    { id: "male_au", label: "Australian Host (Male)", instruct: "male, middle-aged, low pitch, australian accent" },
    { id: "whisper_story", label: "Whisper Storytelling (UK)", instruct: "female, young adult, low pitch, whisper, british accent" }
  ];

  var VOICE_PROFILES = {
    female_uk: { lang: "en-GB", gender: "female", pitch: 1.03, rateMul: 0.97 },
    male_uk:   { lang: "en-GB", gender: "male",   pitch: 0.90, rateMul: 0.96 },
    female_us: { lang: "en-US", gender: "female", pitch: 1.02, rateMul: 0.99 },
    male_us:   { lang: "en-US", gender: "male",   pitch: 0.92, rateMul: 0.98 },
    female_au: { lang: "en-AU", gender: "female", pitch: 1.05, rateMul: 0.97 },
    male_au:   { lang: "en-AU", gender: "male",   pitch: 0.89, rateMul: 0.96 }
  };

  // Detect ../shared/ base path reliably across sub-apps and file://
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
  var _bufferCache = new Map(); // topicId -> Promise<AudioBuffer>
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
          if (typeof parsed.browserVoiceName === "string") out.browserVoiceName = parsed.browserVoiceName;
          if (typeof parsed.bridgeUrl === "string" && isSafeBridgeUrl(parsed.bridgeUrl.trim().replace(/\/+$/, ""))) {
            out.bridgeUrl = parsed.bridgeUrl.trim().replace(/\/+$/, "");
          }
          if (typeof parsed.omniInstruct === "string" && parsed.omniInstruct.trim()) out.omniInstruct = parsed.omniInstruct.trim();
          if (typeof parsed.warmEq === "boolean") out.warmEq = parsed.warmEq;
          if (typeof parsed.chime === "boolean") out.chime = parsed.chime;
        }
      }
    } catch (_e) {}
    return out;
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (_e) {}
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

  function stripMarkdown(s) {
    return String(s || "").replace(/\*\*/g, "").trim();
  }

  function scoreVoice(v, targetLang, gender) {
    var name = String((v && v.name) || "");
    var lang = String((v && v.lang) || "").toLowerCase();
    var target = String(targetLang || settings.accent || "en-GB").toLowerCase();
    if (lang.indexOf("en") !== 0) return -999;

    var s = 10;
    if (/online\s*\(natural\)/i.test(name)) s += 120;
    else if (/google\s+(uk|us)\s+english|natural|neural/i.test(name)) s += 90;
    else if (/siri|enhanced|premium|daniel|samantha|karen|serena|martha|oliver|libby|sonia|ryan|ava|andrew|natasha|william/i.test(name)) s += 80;
    else if (/microsoft\s+(david|zira|mark)|espeak/i.test(name)) s -= 60;

    if (lang.indexOf(target) === 0) s += 40;
    else if (lang.indexOf("en-gb") === 0) s += 16;
    else if (lang.indexOf("en-us") === 0) s += 12;

    if (gender) {
      var fHints = /female|samantha|victoria|karen|serena|martha|libby|sonia|hazel|susan|zira|aria|jenny|ava|natasha|moira|tessa|kate|amy|emma|olivia|maisie/i;
      var mHints = /\bmale\b|daniel|oliver|george|ryan|arthur|thomas|david|mark|guy|james|william|rishi|lee|gordon|brian|eric|andrew/i;
      if (gender === "female" && fHints.test(name)) s += 20;
      if (gender === "male" && mHints.test(name)) s += 20;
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
    var prof = VOICE_PROFILES[profileKey] || { lang: settings.accent, gender: "", pitch: 1.0, rateMul: 0.98 };
    var targetLang = targetLangOverride || (profileKey ? prof.lang : settings.accent);
    var voices = refreshVoices();
    if (!voices.length) return { voice: null, prof: Object.assign({}, prof, { lang: targetLang }) };

    // Respect explicit user voice pick when not differentiating multi-speaker dialogue
    if (!profileKey && settings.browserVoiceName) {
      var pickedExact = voices.find(function (v) { return v.name === settings.browserVoiceName; });
      if (pickedExact) {
        return { voice: pickedExact, prof: Object.assign({}, prof, { lang: pickedExact.lang || targetLang }) };
      }
    }

    var ranked = getRankedEnglishVoices(targetLang, prof.gender);
    if (!ranked.length) return { voice: null, prof: Object.assign({}, prof, { lang: targetLang }) };

    // When picking for multi-speaker male/female with only low-ranked voices, try not to collide
    var chosen = ranked[0].voice;
    if (profileKey && prof.gender === "male" && ranked.length > 1) {
      var mMatch = ranked.find(function (r) {
        return /\bmale\b|daniel|oliver|george|ryan|arthur|thomas|david|mark|guy|james|william|rishi|lee|gordon|brian|eric|andrew/i.test(r.voice.name);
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

  function vocabMap() {
    return (window.KET_VOCAB_AUDIO && window.KET_VOCAB_AUDIO.map) || null;
  }

  function lookupVocabSprite(word) {
    var map = vocabMap();
    if (!map) return null;
    var key = stripMarkdown(word).toLowerCase().replace(/[.!?,;:]+$/g, "").trim();
    if (!key) return null;
    return map[key] || null;
  }

  function topicUrl(tid) {
    var pad = tid < 10 ? "0" + tid : String(tid);
    return sharedBase + "audio/vocab/t" + pad + ".mp3?v=" + AUDIO_VER;
  }

  function fetchTopicBuffer(tid) {
    if (_bufferCache.has(tid)) return _bufferCache.get(tid);
    var ctx = getAudioCtx();
    if (!ctx) return Promise.reject(new Error("No AudioContext"));
    var p = fetch(topicUrl(tid))
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.arrayBuffer();
      })
      .then(function (ab) { return ctx.decodeAudioData(ab); });
    p.catch(function () { _bufferCache.delete(tid); });
    _bufferCache.set(tid, p);
    return p;
  }

  function attachWarmChain(ctx, src, dest) {
    if (!settings.warmEq) {
      src.connect(dest);
      return;
    }
    try {
      var low = ctx.createBiquadFilter();
      low.type = "lowshelf";
      low.frequency.value = 220;
      low.gain.value = 1.6;
      var presence = ctx.createBiquadFilter();
      presence.type = "peaking";
      presence.frequency.value = 3200;
      presence.Q.value = 1.1;
      presence.gain.value = 1.4;
      src.connect(low);
      low.connect(presence);
      presence.connect(dest);
    } catch (_e) {
      src.connect(dest);
    }
  }

  function playVocabSprite(word, opts, myToken) {
    var hit = lookupVocabSprite(word);
    if (!hit) return false;
    var tid = hit[0], startSec = Number(hit[1]), endSec = Number(hit[2]);
    var dur = Math.max(0.08, endSec - startSec);
    var rate = Math.max(0.55, Math.min(1.8, Number(opts.rate || 1.0)));

    if (opts.onStart) try { opts.onStart(); } catch (_e) {}

    // Use AudioContext buffer slicing for near-1.0x speed (0ms gap, click-free fade)
    if (rate >= 0.94 && rate <= 1.06 && getAudioCtx() && typeof fetch === "function" && location.protocol !== "file:") {
      fetchTopicBuffer(tid).then(function (buf) {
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
        gain.gain.linearRampToValueAtTime(0.0001, now + realDur + 0.01);
        attachWarmChain(ctx, src, gain);
        gain.connect(ctx.destination);
        _activeSource = src;
        src.onended = function () {
          if (_activeSource === src) _activeSource = null;
          if (myToken === _token && opts.onEnd) opts.onEnd();
        };
        src.start(now, Math.max(0, startSec), Math.min(buf.duration - Math.max(0, startSec), dur + 0.02));
      }).catch(function () {
        if (myToken !== _token) return;
        speakBrowser(word, opts, myToken);
      });
      return true;
    }

    // Fallback or pitch-preserving slow/fast playback using <audio>
    try {
      if (!_spriteAudioEl) _spriteAudioEl = new Audio();
      var el = _spriteAudioEl;
      var targetSrc = topicUrl(tid);
      setPreservesPitch(el);

      function startSlice() {
        if (myToken !== _token) return;
        el.playbackRate = rate;
        try { el.currentTime = Math.max(0, startSec); } catch (_e) {}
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
          if (el.currentTime >= endSec - 0.01) finish();
        };
        el.onended = finish;
        var p = el.play();
        _spriteEndTimer = setTimeout(finish, Math.max(250, Math.ceil((dur / rate) * 1000) + 320));
        if (p && typeof p.catch === "function") {
          p.catch(function () {
            finish();
            if (myToken === _token) speakBrowser(word, opts, myToken);
          });
        }
      }

      var curAttr = el.getAttribute("data-tid");
      if (curAttr === String(tid) && el.readyState >= 1) {
        startSlice();
      } else {
        el.setAttribute("data-tid", String(tid));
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
    var rate = Math.max(0.6, Math.min(1.5, Number(opts.rate || 1.0)));
    var prof = opts.profile || "";
    var instruct = opts.instruct || settings.omniInstruct;
    var key = [prof, instruct, rate.toFixed(2), text].join("|");

    function playUrl(url) {
      if (myToken !== _token) return;
      if (!_bridgeAudioEl) _bridgeAudioEl = new Audio();
      _bridgeAudioEl.src = url;
      setPreservesPitch(_bridgeAudioEl);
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
        voice: prof || "female_uk",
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
    var clean = stripMarkdown(text);
    if (clean.length <= 145) return [clean];
    var parts = clean.match(/[^.!?;:]+[.!?;:]*\s*/g) || [clean];
    var chunks = [];
    var cur = "";
    parts.forEach(function (part) {
      var trimmed = part.trim();
      if (!trimmed) return;
      if ((cur + " " + trimmed).trim().length <= 145) {
        cur = (cur + " " + trimmed).trim();
      } else {
        if (cur) chunks.push(cur);
        if (trimmed.length <= 145) {
          cur = trimmed;
        } else {
          // Split overly long sentence at commas
          trimmed.split(/,\s*/).forEach(function (sub) {
            if (!sub) return;
            if ((cur + ", " + sub).length <= 145 && cur) cur += ", " + sub;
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
    var baseRate = Number(opts.rate || 1.0);

    try { window.speechSynthesis.cancel(); } catch (_e) {}

    // Watchdog to prevent Chrome 15-second synthesis freeze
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
      u.rate = Math.max(0.62, Math.min(1.5, baseRate * (picked.prof.rateMul || 0.98)));
      var done = false;
      function finish() {
        if (done || myToken !== _token) return;
        done = true;
        _pauseTimer = setTimeout(nextChunk, 95);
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
        if (tail && lookupVocabSprite(head)) {
          playVocabSprite(head, {
            rate: opts.rate,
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

    // Tier 1: Pre-rendered Studio Vocab Sprite (0ms latency, studio British voice)
    if (settings.mode !== "browser" && !opts.skipSprite && !opts.profile && lookupVocabSprite(clean)) {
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
      g.gain.linearRampToValueAtTime(0.08, now + pair[1] + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + pair[1] + 0.25);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now + pair[1]);
      o.stop(now + pair[1] + 0.28);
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
    _bridgeAudioEl.onerror = function () {
      if (myToken === _token) {
        speakBrowser(
          filename.indexOf("uk") >= 0
            ? "Welcome to KET Vocab Studio! Every word and Cambridge listening test now sounds clear and natural."
            : "Great job! Keep practicing every day and you will master English listening faster than ever.",
          { profile: filename.indexOf("uk") >= 0 ? "female_uk" : "male_us" },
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
            '<h2 id="kv-modal-title">🎙 Giọng AI Studio (OmniVoice &amp; Neural HD)</h2>' +
            '<p>Chọn nguồn giọng cho 3.698 từ vựng A1–C2, ví dụ và toàn bộ đề luyện nghe.</p>' +
          '</div>' +
          '<button type="button" class="kv-close" id="kv-close-btn" aria-label="Đóng">✕</button>' +
        '</div>' +
        '<div class="kv-status-bar" id="kv-status-bar"></div>' +

        '<div class="kv-section">' +
          '<span class="kv-label">Chế độ phát giọng</span>' +
          '<div class="kv-seg" id="kv-mode-seg">' +
            '<button type="button" data-kv-mode="auto">✨ Tự động (Studio HD)</button>' +
            '<button type="button" data-kv-mode="bridge">🧬 OmniVoice Bridge</button>' +
            '<button type="button" data-kv-mode="browser">🌐 Giọng trình duyệt</button>' +
          '</div>' +
        '</div>' +

        '<div class="kv-section">' +
          '<span class="kv-label">Vùng giọng ưu tiên (câu ví dụ / dự phòng)</span>' +
          '<div class="kv-seg" id="kv-accent-seg">' +
            '<button type="button" data-kv-accent="en-GB">🇬🇧 Anh–Anh (UK)</button>' +
            '<button type="button" data-kv-accent="en-US">🇺🇸 Anh–Mỹ (US)</button>' +
            '<button type="button" data-kv-accent="en-AU">🇦🇺 Anh–Úc (AU)</button>' +
          '</div>' +
        '</div>' +

        '<div class="kv-section">' +
          '<label class="kv-label" for="kv-browser-voice">Giọng trình duyệt (xếp hạng tự động ⭐ Neural lên đầu)</label>' +
          '<select id="kv-browser-voice" class="kv-select"></select>' +
          '<p class="kv-hint" id="kv-browser-hint"></p>' +
          '<div class="kv-toggles">' +
            '<label class="kv-check"><input type="checkbox" id="kv-warm-eq" /> Làm ấm giọng (Studio EQ)</label>' +
            '<label class="kv-check"><input type="checkbox" id="kv-chime" /> Chuông báo giữa các đoạn đề nghe</label>' +
          '</div>' +
        '</div>' +

        '<details class="kv-details">' +
          '<summary>🧬 OmniVoice Voice Design &amp; Local Bridge (tùy chọn nâng cao)</summary>' +
          '<div class="kv-details-body">' +
            '<label class="kv-label" for="kv-preset-sel">Preset Voice Design</label>' +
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

        '<div class="kv-section" style="margin-bottom:0;">' +
          '<span class="kv-label">Nghe thử chất lượng</span>' +
          '<div class="kv-preview-grid">' +
            '<button type="button" class="kv-btn primary" id="kv-test-word">🔊 Thử từ (Studio HD)</button>' +
            '<button type="button" class="kv-btn" id="kv-test-sent">📖 Thử câu ví dụ</button>' +
            '<button type="button" class="kv-btn amber" id="kv-demo-uk">🧬 Mẫu OmniVoice UK</button>' +
            '<button type="button" class="kv-btn amber" id="kv-demo-us">🧬 Mẫu OmniVoice US</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);
    _modalEl = wrap;

    wrap.addEventListener("click", function (ev) {
      if (ev.target === wrap) closeStudioModal();
    });
    wrap.querySelector("#kv-close-btn").addEventListener("click", closeStudioModal);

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
        saveSettings();
        syncModalUI();
      });
    });

    wrap.querySelector("#kv-browser-voice").addEventListener("change", function () {
      settings.browserVoiceName = this.value || "";
      saveSettings();
    });

    wrap.querySelector("#kv-warm-eq").addEventListener("change", function () {
      settings.warmEq = Boolean(this.checked);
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
          msg.textContent = "Chưa bật cầu nối cục bộ (" + res.error + "). Web vẫn dùng Studio MP3 HD bình thường.";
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
    var vCount = vocabMap() ? Object.keys(vocabMap()).length : 0;
    var ltCount = (window.LT_STUDIO_AUDIO && window.LT_STUDIO_AUDIO.tests) ? Object.keys(window.LT_STUDIO_AUDIO.tests).length : 0;

    var bar = wrap.querySelector("#kv-status-bar");
    if (_bridgeOnline) {
      bar.className = "kv-status-bar bridge-on";
      bar.textContent = "";
      var s1 = document.createElement("span");
      s1.textContent = "🧬 OmniVoice Bridge Online (" + String(_bridgeEngine || "ready").slice(0, 48) + ")";
      var s2 = document.createElement("span");
      s2.textContent = "HD + Live";
      bar.appendChild(s1);
      bar.appendChild(s2);
    } else if (vCount > 0 || ltCount > 0) {
      bar.className = "kv-status-bar";
      var label = vCount > 0 ? (vCount.toLocaleString("vi-VN") + " từ Studio HD") : (ltCount + " đề nghe Studio HD");
      bar.innerHTML = "<span>✨ Studio Neural HD sẵn sàng</span><span>" + label + "</span>";
    } else {
      bar.className = "kv-status-bar";
      bar.innerHTML = "<span>🌐 Đang dùng Browser Neural TTS</span><span>Không cần server</span>";
    }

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
      if (item.score >= 85) hasNeuralBrowser = true;
      var o = document.createElement("option");
      o.value = item.voice.name;
      var badge = item.score >= 110 ? "⭐ Neural · " : (item.score >= 85 ? "✨ " : "");
      o.textContent = badge + item.voice.name + " (" + item.voice.lang + ")";
      sel.appendChild(o);
    });
    sel.value = settings.browserVoiceName || "";

    var hint = wrap.querySelector("#kv-browser-hint");
    if (!hasNeuralBrowser && ranked.length) {
      hint.className = "kv-hint warn";
      hint.textContent = "Mẹo: Mở trên Microsoft Edge để có thêm giọng Online (Natural) cho câu ví dụ ngoài bộ MP3 Studio.";
    } else {
      hint.className = "kv-hint";
      hint.textContent = "Mọi từ vựng và đề nghe có sẵn MP3 Studio sẽ phát trực tiếp với độ nét phòng thu.";
    }

    wrap.querySelector("#kv-warm-eq").checked = settings.warmEq;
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
    speak: speak,
    stop: stop,
    playChime: playChime,
    openStudioModal: openStudioModal,
    closeStudioModal: closeStudioModal,
    pingBridge: pingBridge,
    getMode: function () { return settings.mode; },
    getSettings: function () { return Object.assign({}, settings); },
    isBridgeOnline: function () { return _bridgeOnline; },
    hasVocabSprite: function (w) { return Boolean(lookupVocabSprite(w)); },
    pickBrowserVoice: pickBrowserVoice,
    getRankedEnglishVoices: getRankedEnglishVoices,
    isChimeEnabled: function () { return Boolean(settings.chime); },
    VOICE_PROFILES: VOICE_PROFILES,
    OMNI_PRESETS: OMNI_PRESETS
  };
})();
