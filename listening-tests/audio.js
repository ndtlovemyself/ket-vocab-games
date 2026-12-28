/*
 * CEFR Listening A1–C2 — Studio Multi-Speaker Audio Engine
 * Priority:
 *  1) Custom teacher/admin MP3 (part.audioUrl or test.audioUrl)
 *  2) Pre-rendered Studio Neural MP3 + synced line/question cue JSON (./audio/<testId>-p<num>.mp3)
 *  3) Unified KETVoice multi-speaker fallback (OmniVoice Bridge -> Ranked Browser Neural TTS)
 * Safe on headless browsers where speechSynthesis / Audio playback is unavailable.
 */
(function () {
  "use strict";

  var AUDIO_VER = "202612hd1";
  var _rate = 1.0;
  var _audioEl = null;
  var _playing = false;
  var _paused = false;
  var _token = 0;
  var _pauseTimer = null;
  var _clipEndTimer = null;
  var _lines = [];
  var _lineIdx = 0;
  var _callbacks = {};
  var _mode = "tts"; // "tts" | "mp3" | "studio"
  var _activeTestId = "";
  var _activePartNum = 0;
  var _activeMultiExtract = false;
  var _activeCues = null; // part cue object
  var _clipRange = null; // [startSec, endSec]
  var _lastEmittedLine = -1;
  var _cueCache = {}; // testId -> Promise<cueMap>

  function lineMatchesQId(ln, qId) {
    if (!ln || !qId) return false;
    if (ln.qId === qId) return true;
    return Array.isArray(ln.qIds) && ln.qIds.indexOf(qId) >= 0;
  }

  function extractKeyOf(ln) {
    if (!ln) return "";
    return String(ln.extractGroup || ln.qId || "");
  }

  function hasTTS() {
    return typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      typeof window.SpeechSynthesisUtterance === "function";
  }

  function hasStudioAudio(testId, partNum) {
    if (!testId || !window.LT_STUDIO_AUDIO || !window.LT_STUDIO_AUDIO.tests) return false;
    var parts = window.LT_STUDIO_AUDIO.tests[testId];
    if (!Array.isArray(parts)) return false;
    return parts.indexOf(Number(partNum)) >= 0;
  }

  function studioModeAllowed() {
    return !(window.KETVoice && typeof window.KETVoice.getMode === "function" && window.KETVoice.getMode() === "browser");
  }

  function loadCues(testId) {
    if (!testId) return Promise.resolve(null);
    if (_cueCache[testId]) return _cueCache[testId];
    if (typeof fetch !== "function" || location.protocol === "file:") {
      return Promise.resolve(null);
    }
    var ver = (window.LT_STUDIO_AUDIO && window.LT_STUDIO_AUDIO.version) || AUDIO_VER;
    var p = fetch("./audio/cues/" + encodeURIComponent(testId) + ".json?v=" + ver)
      .then(function (r) {
        if (!r.ok) throw new Error("Cue HTTP " + r.status);
        return r.json();
      })
      .catch(function () {
        delete _cueCache[testId];
        return null;
      });
    _cueCache[testId] = p;
    return p;
  }

  function setPreservesPitch(el) {
    try {
      el.preservesPitch = true;
      el.mozPreservesPitch = true;
      el.webkitPreservesPitch = true;
    } catch (_e) {}
  }

  function clearTimers() {
    if (_pauseTimer) { clearTimeout(_pauseTimer); _pauseTimer = null; }
    if (_clipEndTimer) { clearTimeout(_clipEndTimer); _clipEndTimer = null; }
  }

  function stop() {
    _token += 1;
    clearTimers();
    _playing = false;
    _paused = false;
    _clipRange = null;
    _lastEmittedLine = -1;
    if (_audioEl) {
      try {
        _audioEl.pause();
        _audioEl.ontimeupdate = null;
        _audioEl.onended = null;
        _audioEl.onerror = null;
        if (!_clipRange) _audioEl.currentTime = 0;
      } catch (_e) {}
    }
    if (window.KETVoice && typeof window.KETVoice.stop === "function") {
      try { window.KETVoice.stop(); } catch (_e) {}
    } else if (hasTTS()) {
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
    var prevLine = _lineIdx > 0 ? _lines[_lineIdx - 1] : null;
    notifyProgress(_lineIdx, line);

    if (!window.KETVoice && !hasTTS()) {
      _pauseTimer = setTimeout(function () {
        if (myToken !== _token) return;
        _lineIdx += 1;
        speakCurrentLine(myToken);
      }, 250);
      return;
    }

    var curExt = extractKeyOf(line);
    var prevExt = extractKeyOf(prevLine);
    var needChime = Boolean(
      window.KETVoice &&
      typeof window.KETVoice.playChime === "function" &&
      window.KETVoice.isChimeEnabled &&
      window.KETVoice.isChimeEnabled() &&
      _activeMultiExtract &&
      (_lineIdx === 0 || (prevExt && curExt && prevExt !== curExt))
    );

    var finished = false;
    function next() {
      if (finished || myToken !== _token) return;
      finished = true;
      _lineIdx += 1;
      var nextLine = _lines[_lineIdx];
      var nextExt = extractKeyOf(nextLine);
      var waitMs = (_activeMultiExtract && curExt && nextExt && curExt !== nextExt) ? 580 : 280;
      _pauseTimer = setTimeout(function () {
        if (myToken !== _token || _paused) return;
        speakCurrentLine(myToken);
      }, waitMs);
    }

    function launchSpeech() {
      if (myToken !== _token) return;
      var txt = String(line.text || "");
      var prof = line.voice || "female_uk";
      if (window.KETVoice && typeof window.KETVoice.speak === "function") {
        window.KETVoice.speak(txt, {
          profile: prof,
          rate: _rate,
          skipSprite: true,
          onEnd: next
        });
        return;
      }
      var utt = new window.SpeechSynthesisUtterance(txt);
      utt.lang = prof.indexOf("us") >= 0 ? "en-US" : (prof.indexOf("au") >= 0 ? "en-AU" : "en-GB");
      utt.rate = Math.max(0.65, Math.min(1.4, _rate));
      utt.onend = next;
      utt.onerror = next;
      try { window.speechSynthesis.speak(utt); } catch (_e) { next(); }
    }

    if (needChime) {
      try { window.KETVoice.playChime(); } catch (_e) {}
      _pauseTimer = setTimeout(launchSpeech, 360);
    } else {
      launchSpeech();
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

  function effectiveRate() {
    if (window.KETVoice && typeof window.KETVoice.getEffectiveRate === "function") {
      return window.KETVoice.getEffectiveRate(_rate);
    }
    return _rate;
  }

  function attachMp3Element(url, opts, isStudio, fallbackFn) {
    var myToken = _token;
    if (!_audioEl) _audioEl = new Audio();
    setPreservesPitch(_audioEl);
    if (window.KETVoice && typeof window.KETVoice.attachMediaElement === "function") {
      window.KETVoice.attachMediaElement(_audioEl);
    }

    var sameSrc = _audioEl.getAttribute("data-src-key") === url;
    if (!sameSrc) {
      _audioEl.setAttribute("data-src-key", url);
      _audioEl.src = url;
    }
    _audioEl.playbackRate = effectiveRate();

    function finishPlayback(endedNaturally) {
      if (myToken !== _token) return;
      clearTimers();
      _playing = false;
      _paused = false;
      _clipRange = null;
      _lastEmittedLine = -1;
      try { _audioEl.pause(); } catch (_e) {}
      _audioEl.ontimeupdate = null;
      _audioEl.onended = null;
      _audioEl.onerror = null;
      if (typeof _callbacks.onState === "function") {
        _callbacks.onState({ playing: false, paused: false, lineIdx: -1, total: _lines.length, mode: _mode, ended: endedNaturally });
      }
      if (endedNaturally && typeof _callbacks.onEnd === "function") _callbacks.onEnd();
    }

    function syncLineFromTime(t) {
      if (!isStudio || !_activeCues || !Array.isArray(_activeCues.lines)) return;
      var cLines = _activeCues.lines;
      for (var i = 0; i < cLines.length; i++) {
        var c = cLines[i];
        if (t >= c.s - 0.05 && t <= c.e + 0.14) {
          if (_lastEmittedLine !== c.i) {
            _lastEmittedLine = c.i;
            _lineIdx = c.i;
            notifyProgress(c.i, _lines[c.i] || null);
          }
          break;
        }
      }
    }

    _audioEl.ontimeupdate = function () {
      if (myToken !== _token) return;
      var cur = _audioEl.currentTime || 0;
      var dur = isFinite(_audioEl.duration) ? _audioEl.duration : ((_activeCues && _activeCues.dur) || 0);
      if (typeof _callbacks.onTime === "function") {
        _callbacks.onTime({ currentTime: cur, duration: dur });
      }
      syncLineFromTime(cur);
      if (_clipRange && cur >= _clipRange[1] - 0.01) {
        finishPlayback(true);
      }
    };

    _audioEl.onended = function () {
      finishPlayback(true);
    };

    _audioEl.onerror = function () {
      if (myToken !== _token) return;
      clearTimers();
      if (typeof fallbackFn === "function") {
        fallbackFn();
        return;
      }
      _playing = false;
      _paused = false;
      if (typeof _callbacks.onError === "function") _callbacks.onError("Không phát được file MP3 này.");
    };

    function startAtTarget() {
      if (myToken !== _token) return;
      var playRate = effectiveRate();
      if (_clipRange) {
        try { _audioEl.currentTime = Math.max(0, _clipRange[0]); } catch (_e) {}
        var sliceDur = Math.max(0.2, (_clipRange[1] - _clipRange[0]) / playRate);
        _clipEndTimer = setTimeout(function () {
          finishPlayback(true);
        }, Math.ceil(sliceDur * 1000) + 450);
      } else {
        try { _audioEl.currentTime = 0; } catch (_e) {}
      }
      _audioEl.playbackRate = playRate;
      _playing = true;
      _paused = false;
      if (typeof _callbacks.onState === "function") {
        _callbacks.onState({ playing: true, paused: false, lineIdx: 0, total: _lines.length, mode: _mode });
      }
      var p = _audioEl.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          if (myToken !== _token) return;
          if (typeof fallbackFn === "function") {
            fallbackFn();
            return;
          }
          _playing = false;
          if (typeof _callbacks.onError === "function") {
            _callbacks.onError("Trình duyệt chặn tự phát âm thanh. Hãy bấm lại nút Phát.");
          }
        });
      }
    }

    if (sameSrc && _audioEl.readyState >= 1) {
      startAtTarget();
    } else {
      _audioEl.onloadedmetadata = function () {
        _audioEl.onloadedmetadata = null;
        startAtTarget();
      };
      _audioEl.load();
    }
  }

  function playMp3(url, opts, isStudio, fallbackFn) {
    stop();
    _callbacks = opts || {};
    _mode = isStudio ? "studio" : "mp3";
    _lines = isStudio && Array.isArray(opts.scriptLines) ? opts.scriptLines : [];
    _clipRange = opts.clipRange || null;
    attachMp3Element(url, opts, isStudio, fallbackFn);
  }

  function playStudioPart(testId, part, opts, clipRange) {
    var ver = (window.LT_STUDIO_AUDIO && window.LT_STUDIO_AUDIO.version) || AUDIO_VER;
    var url = "./audio/" + encodeURIComponent(testId) + "-p" + Number(part.num) + ".mp3?v=" + ver;
    _activeTestId = testId;
    _activePartNum = Number(part.num);

    stop();
    var myToken = _token;
    _callbacks = opts || {};
    _mode = "studio";
    _lines = Array.isArray(part.script) ? part.script : [];
    _clipRange = clipRange || null;
    _playing = true;
    _paused = false;

    function fallback() {
      if (myToken !== _token) return;
      var lines = opts.fallbackLines || part.script || [];
      playLines(lines, opts);
    }

    loadCues(testId).then(function (allCues) {
      if (myToken !== _token) return;
      _activeCues = (allCues && allCues[String(part.num)]) || null;
      if (opts.needCue && !_activeCues) {
        fallback();
        return;
      }
      if (typeof opts.resolveRange === "function") {
        var r = opts.resolveRange(_activeCues);
        if (!r) {
          fallback();
          return;
        }
        _clipRange = r;
      }
      attachMp3Element(url, opts, true, fallback);
    });
  }

  function playPart(part, opts) {
    opts = opts || {};
    var tid = opts.testId || _activeTestId || "";
    if (tid) _activeTestId = tid;
    if (part && part.num) _activePartNum = Number(part.num);
    _activeMultiExtract = Boolean(part && ("multiExtract" in part ? part.multiExtract : (part.num === 1 || part.num === 3)));

    var customMp3 = (part && part.audioUrl) || opts.testAudioUrl || "";
    if (customMp3 && /^(https:\/\/|\.\/audio\/|audio\/)/i.test(String(customMp3).trim())) {
      playMp3(customMp3, opts, false, null);
      return;
    }
    if (tid && part && hasStudioAudio(tid, part.num) && studioModeAllowed()) {
      playStudioPart(tid, part, Object.assign({}, opts, {
        fallbackLines: (part && part.script) || []
      }), null);
      return;
    }
    playLines((part && part.script) || [], opts);
  }

  function playQuestionClip(part, qId, opts) {
    opts = opts || {};
    if (!part || !Array.isArray(part.script)) return;
    var tid = opts.testId || _activeTestId || "";
    if (tid) _activeTestId = tid;
    _activePartNum = Number(part.num || 0);
    _activeMultiExtract = false;

    var clip = part.script.filter(function (ln) { return lineMatchesQId(ln, qId); });
    if (!clip.length) {
      playPart(part, opts);
      return;
    }
    if (tid && hasStudioAudio(tid, part.num) && studioModeAllowed()) {
      playStudioPart(tid, part, Object.assign({}, opts, {
        needCue: true,
        fallbackLines: clip,
        resolveRange: function (cue) {
          if (!cue || !cue.qRanges || !cue.qRanges[qId]) return null;
          var r = cue.qRanges[qId];
          return [Math.max(0, Number(r[0]) - 0.08), Number(r[1]) + 0.14];
        }
      }), null);
      return;
    }
    playLines(clip, opts);
  }

  function playLine(line, opts) {
    opts = opts || {};
    if (!line) return;
    var tid = opts.testId || _activeTestId || "";
    var pnum = Number(opts.partNum || _activePartNum || 0);
    var lidx = typeof opts.lineIdx === "number" ? opts.lineIdx : -1;
    _activeMultiExtract = false;

    if (tid && pnum > 0 && lidx >= 0 && hasStudioAudio(tid, pnum) && studioModeAllowed()) {
      var fakePart = { num: pnum, script: [line] };
      playStudioPart(tid, fakePart, Object.assign({}, opts, {
        needCue: true,
        fallbackLines: [line],
        resolveRange: function (cue) {
          if (!cue || !Array.isArray(cue.lines)) return null;
          var hit = cue.lines.find(function (c) { return c.i === lidx; });
          if (!hit) return null;
          return [Math.max(0, Number(hit.s) - 0.05), Number(hit.e) + 0.12];
        }
      }), null);
      return;
    }
    playLines([line], opts);
  }

  function pause() {
    if (!_playing || _paused) return;
    _paused = true;
    clearTimers();
    if ((_mode === "mp3" || _mode === "studio") && _audioEl) {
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
    if ((_mode === "mp3" || _mode === "studio") && _audioEl) {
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
      try {
        setPreservesPitch(_audioEl);
        _audioEl.playbackRate = effectiveRate();
      } catch (_e) {}
    }
  }

  document.addEventListener("ket-voice-settings-changed", function () {
    if (_audioEl) {
      try {
        setPreservesPitch(_audioEl);
        _audioEl.playbackRate = effectiveRate();
      } catch (_e) {}
    }
  });

  function seek(seconds) {
    if ((_mode === "mp3" || _mode === "studio") && _audioEl && isFinite(seconds)) {
      try { _audioEl.currentTime = Math.max(0, seconds); } catch (_e) {}
    }
  }

  function setContext(testId) {
    _activeTestId = testId || "";
    if (_activeTestId) loadCues(_activeTestId);
  }

  function getState() {
    return { playing: _playing, paused: _paused, lineIdx: _lineIdx, total: _lines.length, rate: _rate, mode: _mode };
  }

  window.LTAudio = {
    hasTTS: hasTTS,
    hasStudioAudio: hasStudioAudio,
    setContext: setContext,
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
