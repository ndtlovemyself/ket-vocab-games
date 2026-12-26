/*
 * CEFR Listening A1–C2 — Dual Audio Engine
 * 1) Plays native <audio> if part.audioUrl or test.audioUrl is provided (custom MP3s).
 * 2) Synthesizes multi-speaker dialogues using Web Speech API (en-GB / en-US / en-AU).
 * Safe on headless browsers where speechSynthesis is unavailable.
 */
(function () {
  "use strict";

  var VOICE_PROFILES = {
    female_uk: { lang: "en-GB", gender: "female", pitch: 1.08, rateMul: 0.98 },
    male_uk:   { lang: "en-GB", gender: "male",   pitch: 0.88, rateMul: 0.96 },
    female_us: { lang: "en-US", gender: "female", pitch: 1.06, rateMul: 1.00 },
    male_us:   { lang: "en-US", gender: "male",   pitch: 0.90, rateMul: 0.98 },
    female_au: { lang: "en-AU", gender: "female", pitch: 1.12, rateMul: 0.97 },
    male_au:   { lang: "en-AU", gender: "male",   pitch: 0.86, rateMul: 0.95 }
  };

  var _rate = 1.0;
  var _audioEl = null;
  var _playing = false;
  var _paused = false;
  var _token = 0;
  var _pauseTimer = null;
  var _lines = [];
  var _lineIdx = 0;
  var _callbacks = {};
  var _mode = "tts"; // "tts" | "mp3"
  var _voicesCache = [];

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
      if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
        window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
      }
    } catch (_e) {}
  }

  function pickVoice(profileKey) {
    var prof = VOICE_PROFILES[profileKey] || VOICE_PROFILES.female_uk;
    var voices = _voicesCache.length ? _voicesCache : refreshVoices();
    if (!voices.length) return { voice: null, prof: prof };

    var targetLang = prof.lang.toLowerCase();
    var femaleHints = /female|samantha|victoria|karen|serena|martha|libby|sonia|hazel|susan|zira|aria|jenny|natasha|moira|tessa|kate|amy|emma|olivia/i;
    var maleHints = /male|daniel|oliver|george|ryan|arthur|thomas|david|mark|guy|james|william|rishi|lee|gordon|brian|eric|andrew/i;

    var langMatches = voices.filter(function (v) {
      return String(v.lang || "").toLowerCase().indexOf(targetLang) === 0;
    });
    if (!langMatches.length) {
      langMatches = voices.filter(function (v) {
        return String(v.lang || "").toLowerCase().indexOf("en") === 0;
      });
    }
    if (!langMatches.length) return { voice: null, prof: prof };

    var preferred = langMatches.filter(function (v) {
      var nm = String(v.name || "");
      return prof.gender === "female" ? femaleHints.test(nm) : maleHints.test(nm);
    });
    if (preferred.length) return { voice: preferred[0], prof: prof };

    // Fallback: alternate voice index by gender if multiple voices exist
    var idx = prof.gender === "male" && langMatches.length > 1 ? 1 : 0;
    return { voice: langMatches[idx], prof: prof };
  }

  function clearTimer() {
    if (_pauseTimer) {
      clearTimeout(_pauseTimer);
      _pauseTimer = null;
    }
  }

  function stop() {
    _token += 1;
    clearTimer();
    _playing = false;
    _paused = false;
    if (_audioEl) {
      try {
        _audioEl.pause();
        _audioEl.currentTime = 0;
      } catch (_e) {}
    }
    if (hasTTS()) {
      try { window.speechSynthesis.cancel(); } catch (_e) {}
    }
    if (typeof _callbacks.onState === "function") {
      _callbacks.onState({ playing: false, paused: false, lineIdx: -1, total: _lines.length, mode: _mode });
    }
  }

  function notifyProgress(idx, line) {
    if (typeof _callbacks.onLine === "function") {
      _callbacks.onLine({ idx: idx, total: _lines.length, line: line || null });
    }
    if (typeof _callbacks.onState === "function") {
      _callbacks.onState({ playing: _playing, paused: _paused, lineIdx: idx, total: _lines.length, mode: _mode, line: line || null });
    }
  }

  function speakCurrentLine(myToken) {
    if (myToken !== _token) return;
    if (_lineIdx >= _lines.length) {
      _playing = false;
      _paused = false;
      if (typeof _callbacks.onState === "function") {
        _callbacks.onState({ playing: false, paused: false, lineIdx: -1, total: _lines.length, mode: "tts", ended: true });
      }
      if (typeof _callbacks.onEnd === "function") _callbacks.onEnd();
      return;
    }

    var line = _lines[_lineIdx];
    notifyProgress(_lineIdx, line);

    if (!hasTTS()) {
      // Headless fallback: simulate quick line progress without throwing
      _pauseTimer = setTimeout(function () {
        if (myToken !== _token) return;
        _lineIdx += 1;
        speakCurrentLine(myToken);
      }, 250);
      return;
    }

    var picked = pickVoice(line.voice || "female_uk");
    var utt = new window.SpeechSynthesisUtterance(String(line.text || ""));
    utt.lang = picked.prof.lang;
    if (picked.voice) utt.voice = picked.voice;
    utt.pitch = picked.prof.pitch;
    utt.rate = Math.max(0.65, Math.min(1.4, _rate * picked.prof.rateMul));

    var finished = false;
    function next() {
      if (finished || myToken !== _token) return;
      finished = true;
      _lineIdx += 1;
      _pauseTimer = setTimeout(function () {
        if (myToken !== _token || _paused) return;
        speakCurrentLine(myToken);
      }, 320);
    }

    utt.onend = next;
    utt.onerror = next;
    try {
      window.speechSynthesis.speak(utt);
    } catch (_e) {
      next();
    }
  }

  function playLines(lines, opts) {
    stop();
    _lines = Array.isArray(lines) ? lines.filter(Boolean) : [];
    _callbacks = opts || {};
    _mode = "tts";
    if (!_lines.length) {
      if (typeof _callbacks.onEnd === "function") _callbacks.onEnd();
      return;
    }
    _lineIdx = 0;
    _playing = true;
    _paused = false;
    speakCurrentLine(_token);
  }

  function playMp3(url, opts) {
    stop();
    _callbacks = opts || {};
    _mode = "mp3";
    _lines = [];
    if (!_audioEl) _audioEl = new Audio();
    _audioEl.src = url;
    _audioEl.playbackRate = _rate;
    _audioEl.ontimeupdate = function () {
      if (typeof _callbacks.onTime === "function") {
        _callbacks.onTime({
          currentTime: _audioEl.currentTime || 0,
          duration: isFinite(_audioEl.duration) ? _audioEl.duration : 0
        });
      }
    };
    _audioEl.onended = function () {
      _playing = false;
      _paused = false;
      if (typeof _callbacks.onState === "function") {
        _callbacks.onState({ playing: false, paused: false, lineIdx: -1, total: 0, mode: "mp3", ended: true });
      }
      if (typeof _callbacks.onEnd === "function") _callbacks.onEnd();
    };
    _audioEl.onerror = function () {
      _playing = false;
      _paused = false;
      if (typeof _callbacks.onError === "function") _callbacks.onError("Không phát được file MP3 này.");
    };

    _playing = true;
    _paused = false;
    if (typeof _callbacks.onState === "function") {
      _callbacks.onState({ playing: true, paused: false, lineIdx: 0, total: 0, mode: "mp3" });
    }
    var p = _audioEl.play();
    if (p && typeof p.catch === "function") {
      p.catch(function () {
        _playing = false;
        if (typeof _callbacks.onError === "function") {
          _callbacks.onError("Trình duyệt chặn tự phát âm thanh. Hãy bấm lại nút Phát.");
        }
      });
    }
  }

  function playPart(part, opts) {
    opts = opts || {};
    var mp3 = (part && part.audioUrl) || opts.testAudioUrl || "";
    if (mp3) {
      playMp3(mp3, opts);
      return;
    }
    playLines((part && part.script) || [], opts);
  }

  function playQuestionClip(part, qId, opts) {
    if (!part || !Array.isArray(part.script)) return;
    var clip = part.script.filter(function (ln) { return ln.qId === qId; });
    if (!clip.length) {
      playPart(part, opts);
      return;
    }
    playLines(clip, opts);
  }

  function playLine(line, opts) {
    if (!line) return;
    playLines([line], opts);
  }

  function pause() {
    if (!_playing || _paused) return;
    _paused = true;
    clearTimer();
    if (_mode === "mp3" && _audioEl) {
      try { _audioEl.pause(); } catch (_e) {}
    } else if (hasTTS()) {
      try { window.speechSynthesis.pause(); } catch (_e) {}
    }
    if (typeof _callbacks.onState === "function") {
      _callbacks.onState({ playing: true, paused: true, lineIdx: _lineIdx, total: _lines.length, mode: _mode });
    }
  }

  function resume() {
    if (!_playing || !_paused) return;
    _paused = false;
    if (_mode === "mp3" && _audioEl) {
      var p = _audioEl.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    } else if (hasTTS()) {
      try {
        window.speechSynthesis.resume();
        if (!window.speechSynthesis.speaking) {
          speakCurrentLine(_token);
        }
      } catch (_e) {
        speakCurrentLine(_token);
      }
    } else {
      speakCurrentLine(_token);
    }
    if (typeof _callbacks.onState === "function") {
      _callbacks.onState({ playing: true, paused: false, lineIdx: _lineIdx, total: _lines.length, mode: _mode });
    }
  }

  function setRate(rate) {
    var r = Number(rate);
    if (!isFinite(r) || r < 0.5 || r > 1.8) r = 1.0;
    _rate = r;
    if (_audioEl) {
      try { _audioEl.playbackRate = _rate; } catch (_e) {}
    }
  }

  function seek(seconds) {
    if (_mode === "mp3" && _audioEl && isFinite(seconds)) {
      try { _audioEl.currentTime = Math.max(0, seconds); } catch (_e) {}
    }
  }

  function getState() {
    return { playing: _playing, paused: _paused, lineIdx: _lineIdx, total: _lines.length, rate: _rate, mode: _mode };
  }

  window.LTAudio = {
    hasTTS: hasTTS,
    playPart: playPart,
    playQuestionClip: playQuestionClip,
    playLine: playLine,
    pause: pause,
    resume: resume,
    stop: stop,
    setRate: setRate,
    getRate: function () { return _rate; },
    seek: seek,
    getState: getState
  };
})();
