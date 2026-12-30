/*
 * Speaking Topics Shared Reader, Web Speech TTS & Lightweight Flashcards Engine
 * Works for speaking-ta-12/ (48 topics + 7 followups + 10x3 conversations)
 * and speaking-ta-34/ (50 tests incl. Test 10 Part 3).
 *
 * Strict paywall rule: locked items NEVER render cue/sentences/vi/qa/part3 into DOM or flashcards.
 */
(function () {
  "use strict";

  var DATA = window.SPEAKING_TOPICS_DATA;
  var PW = window.SPPaywall;
  var root = document.getElementById("sp-root");
  if (!DATA || !root) return;

  var STOPWORDS = Object.create(null);
  (
    "i my me is am are was were a an the and or but in on at to for of with it its that this they we you he she very so too also " +
    "be have has had do does did can could will would there because when where what who how about from into than then some any many much more most all not no"
  ).split(" ").forEach(function (w) { STOPWORDS[w] = true; });

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadStore() {
    var base = { learnedIds: [], bookmarkedIds: [] };
    try {
      var raw = JSON.parse(localStorage.getItem(DATA.storageKey) || "null");
      if (!raw || typeof raw !== "object") return base;
      if (Array.isArray(raw.learnedIds)) base.learnedIds = raw.learnedIds;
      if (Array.isArray(raw.bookmarkedIds)) base.bookmarkedIds = raw.bookmarkedIds;
    } catch (_e) {}
    return base;
  }

  var store = loadStore();
  function saveStore() {
    try { localStorage.setItem(DATA.storageKey, JSON.stringify(store)); } catch (_e) {}
  }

  function hasSections() {
    return (DATA.followups && DATA.followups.length > 0) || (DATA.conversations && DATA.conversations.length > 0);
  }

  function getTabItems(tab) {
    if (tab === "followups") return DATA.followups || [];
    if (tab === "conversations") return DATA.conversations || [];
    return DATA.topics || [];
  }

  function totalLearnableCount() {
    return (DATA.topics || []).length + (DATA.followups || []).length + (DATA.conversations || []).length;
  }

  var state = {
    view: "reader",        // "reader" | "flashcards"
    tab: "topics",         // "topics" | "followups" | "conversations"
    filter: "all",         // "all" | "free" | "learned" | "unlearned"
    search: "",
    selectedId: (DATA.topics && DATA.topics[0] ? DATA.topics[0].id : ""),
    maskMode: "full",      // "full" | "hide-en" | "keywords" | "hide-vi"
    revealedMap: {},       // { [key]: true }
    ttsRate: 0.95,
    ttsAccent: (window.KETVoice && window.KETVoice.getSettings && window.KETVoice.getSettings().accent === "en-GB") ? "en-GB" : "en-US",
    speakingKey: "",
    audioPlaying: false,
    audioPaused: false,
    audioCur: 0,
    audioDur: 0,
    ttsToken: 0,
    fcIdx: 0,
    fcFlipped: false,
    fcOrderIds: []
  };

  function showToast(msg) {
    var old = document.querySelector(".sp-toast");
    if (old) old.remove();
    var el = document.createElement("div");
    el.className = "sp-toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 2500);
  }

  function isUnlocked() { return PW.isSubjectUnlocked(DATA.subjectKey); }
  function isItemOpen(item) { return PW.isItemUnlocked(DATA.subjectKey, item); }
  function isLearned(id) { return store.learnedIds.indexOf(id) >= 0; }
  function isBookmarked(id) { return store.bookmarkedIds.indexOf(id) >= 0; }

  function toggleLearned(id) {
    var idx = store.learnedIds.indexOf(id);
    if (idx >= 0) store.learnedIds.splice(idx, 1);
    else store.learnedIds.push(id);
    saveStore();
  }

  function toggleBookmark(id) {
    var idx = store.bookmarkedIds.indexOf(id);
    if (idx >= 0) store.bookmarkedIds.splice(idx, 1);
    else store.bookmarkedIds.push(id);
    saveStore();
  }

  /* ==================== STUDIO HD AUDIO & NEURAL TTS ==================== */
  var _audioEl = null;
  var _clipEndTimer = null;
  var _clipRange = null; // [startSec, endSec]
  var _activeCues = null;

  function studioAccentKey() {
    return state.ttsAccent === "en-GB" ? "uk" : "us";
  }

  function studioModeAllowed() {
    return !(window.KETVoice && typeof window.KETVoice.getMode === "function" && window.KETVoice.getMode() === "browser");
  }

  function getStudioEntry(itemId) {
    if (!itemId || !window.SP_STUDIO_AUDIO || !window.SP_STUDIO_AUDIO.items) return null;
    var row = window.SP_STUDIO_AUDIO.items[itemId];
    if (!row) return null;
    var acc = studioAccentKey();
    if (row[acc]) return { acc: acc, data: row[acc], ver: window.SP_STUDIO_AUDIO.version || "202612hd1" };
    if (row.us) return { acc: "us", data: row.us, ver: window.SP_STUDIO_AUDIO.version || "202612hd1" };
    if (row.uk) return { acc: "uk", data: row.uk, ver: window.SP_STUDIO_AUDIO.version || "202612hd1" };
    return null;
  }

  function formatSec(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ":" + (r < 10 ? "0" + r : String(r));
  }

  function effectiveSpeakRate() {
    if (window.KETVoice && typeof window.KETVoice.getEffectiveRate === "function") {
      return window.KETVoice.getEffectiveRate(state.ttsRate);
    }
    return state.ttsRate;
  }

  function setPreservesPitch(el) {
    try {
      el.preservesPitch = true;
      el.mozPreservesPitch = true;
      el.webkitPreservesPitch = true;
    } catch (_e) {}
  }

  function updateAudioUi() {
    var seek = root.querySelector("#sp-audio-seek");
    var timeEl = root.querySelector("#sp-audio-time");
    var pauseBtn = root.querySelector("#sp-tts-pause");
    if (seek) {
      seek.max = String(Math.max(1, Math.round(state.audioDur || 1)));
      seek.value = String(Math.round(state.audioCur || 0));
    }
    if (timeEl) {
      timeEl.textContent = formatSec(state.audioCur) + " / " + formatSec(state.audioDur);
    }
    if (pauseBtn) {
      pauseBtn.disabled = !state.audioPlaying;
      pauseBtn.textContent = state.audioPaused ? "▶ Tiếp tục" : "⏸ Tạm dừng";
    }
  }

  function stopSpeech() {
    state.ttsToken += 1;
    state.speakingKey = "";
    state.audioPlaying = false;
    state.audioPaused = false;
    _clipRange = null;
    _activeCues = null;
    if (_clipEndTimer) { clearTimeout(_clipEndTimer); _clipEndTimer = null; }
    if (_audioEl) {
      try {
        _audioEl.pause();
        _audioEl.ontimeupdate = null;
        _audioEl.onended = null;
        _audioEl.onerror = null;
      } catch (_e) {}
    }
    if (window.KETVoice && typeof window.KETVoice.stop === "function") {
      try { window.KETVoice.stop(); } catch (_e) {}
    } else if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_e) {}
    }
    updateSpeakingHighlight();
    updateAudioUi();
  }

  function togglePauseSpeech() {
    if (!state.audioPlaying || !_audioEl) return;
    if (state.audioPaused) {
      state.audioPaused = false;
      var p = _audioEl.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    } else {
      state.audioPaused = true;
      try { _audioEl.pause(); } catch (_e) {}
    }
    updateAudioUi();
  }

  function updateSpeakingHighlight() {
    root.querySelectorAll("[data-spk-key]").forEach(function (el) {
      el.classList.toggle("speaking-now", Boolean(state.speakingKey && el.getAttribute("data-spk-key") === state.speakingKey));
    });
  }

  function speakFallbackQueue(entries) {
    if (!entries || !entries.length) return;
    var myToken = state.ttsToken;
    var idx = 0;

    function next() {
      if (myToken !== state.ttsToken) return;
      if (idx >= entries.length) {
        state.speakingKey = "";
        state.audioPlaying = false;
        state.audioPaused = false;
        updateSpeakingHighlight();
        updateAudioUi();
        return;
      }
      var cur = entries[idx++];
      state.speakingKey = cur.key || "";
      state.audioPlaying = true;
      state.audioPaused = false;
      updateSpeakingHighlight();
      updateAudioUi();

      if (window.KETVoice && typeof window.KETVoice.speak === "function") {
        window.KETVoice.speak(cur.text, {
          lang: state.ttsAccent,
          rate: state.ttsRate,
          skipSprite: true,
          onEnd: function () { setTimeout(next, 140); }
        });
        return;
      }
      if (!window.speechSynthesis) {
        showToast("Trình duyệt này chưa hỗ trợ đọc AI.");
        stopSpeech();
        return;
      }
      var u = new SpeechSynthesisUtterance(cur.text);
      u.lang = state.ttsAccent;
      u.rate = effectiveSpeakRate();
      u.onend = function () { setTimeout(next, 140); };
      u.onerror = function () {
        if (myToken === state.ttsToken) stopSpeech();
      };
      window.speechSynthesis.speak(u);
    }
    next();
  }

  function playStudioItem(item, opts) {
    opts = opts || {};
    if (!item || !isItemOpen(item)) return;
    var fallbackEntries = opts.fallbackEntries || [];
    stopSpeech();

    var entry = studioModeAllowed() ? getStudioEntry(item.id) : null;
    if (!entry || !entry.data || !Array.isArray(entry.data.cues) || !entry.data.cues.length) {
      speakFallbackQueue(fallbackEntries);
      return;
    }

    var cues = entry.data.cues;
    var range = null;
    if (opts.onlyKey) {
      var hit = cues.find(function (c) { return c[0] === opts.onlyKey; });
      if (!hit) {
        speakFallbackQueue(fallbackEntries);
        return;
      }
      range = [Math.max(0, Number(hit[1]) - 0.03), Number(hit[2]) + 0.08];
    } else if (opts.excludePart3) {
      var mainCues = cues.filter(function (c) { return String(c[0]).slice(-3) !== "-p3"; });
      if (mainCues.length && mainCues.length < cues.length) {
        range = [0, Number(mainCues[mainCues.length - 1][2]) + 0.12];
      }
    }

    var myToken = state.ttsToken;
    var url = "./audio/" + entry.acc + "/" + encodeURIComponent(item.id) + ".mp3?v=" + entry.ver;
    if (!_audioEl) _audioEl = new Audio();
    setPreservesPitch(_audioEl);
    if (window.KETVoice && typeof window.KETVoice.attachMediaElement === "function") {
      window.KETVoice.attachMediaElement(_audioEl);
    }

    _activeCues = cues;
    _clipRange = range;
    state.audioDur = Number(entry.data.dur) || 0;
    state.audioCur = range ? range[0] : 0;

    function finish() {
      if (myToken !== state.ttsToken) return;
      if (_clipEndTimer) { clearTimeout(_clipEndTimer); _clipEndTimer = null; }
      state.speakingKey = "";
      state.audioPlaying = false;
      state.audioPaused = false;
      _clipRange = null;
      try { _audioEl.pause(); } catch (_e) {}
      _audioEl.ontimeupdate = null;
      _audioEl.onended = null;
      _audioEl.onerror = null;
      updateSpeakingHighlight();
      updateAudioUi();
    }

    _audioEl.ontimeupdate = function () {
      if (myToken !== state.ttsToken) return;
      var cur = _audioEl.currentTime || 0;
      state.audioCur = cur;
      if (isFinite(_audioEl.duration) && _audioEl.duration > 0) state.audioDur = _audioEl.duration;
      if (_activeCues) {
        var foundKey = "";
        for (var i = 0; i < _activeCues.length; i++) {
          var c = _activeCues[i];
          if (cur >= Number(c[1]) - 0.05 && cur <= Number(c[2]) + 0.14) {
            foundKey = c[0];
            break;
          }
        }
        if (foundKey !== state.speakingKey) {
          state.speakingKey = foundKey;
          updateSpeakingHighlight();
        }
      }
      updateAudioUi();
      if (_clipRange && cur >= _clipRange[1] - 0.01) {
        finish();
      }
    };

    _audioEl.onended = finish;
    _audioEl.onerror = function () {
      if (myToken !== state.ttsToken) return;
      if (_clipEndTimer) { clearTimeout(_clipEndTimer); _clipEndTimer = null; }
      speakFallbackQueue(fallbackEntries);
    };

    function startPlay() {
      if (myToken !== state.ttsToken) return;
      var rate = effectiveSpeakRate();
      _audioEl.playbackRate = rate;
      var startAt = _clipRange ? _clipRange[0] : 0;
      try { _audioEl.currentTime = Math.max(0, startAt); } catch (_e) {}
      state.audioPlaying = true;
      state.audioPaused = false;
      if (opts.onlyKey) state.speakingKey = opts.onlyKey;
      else if (_activeCues && _activeCues[0]) state.speakingKey = _activeCues[0][0];
      updateSpeakingHighlight();
      updateAudioUi();

      if (_clipRange) {
        var sliceDur = Math.max(0.25, (_clipRange[1] - _clipRange[0]) / rate);
        _clipEndTimer = setTimeout(finish, Math.ceil(sliceDur * 1000) + 500);
      }
      var p = _audioEl.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          if (myToken !== state.ttsToken) return;
          speakFallbackQueue(fallbackEntries);
        });
      }
    }

    var sameSrc = _audioEl.getAttribute("data-sp-src") === url;
    if (sameSrc && _audioEl.readyState >= 1) {
      startPlay();
    } else {
      _audioEl.setAttribute("data-sp-src", url);
      _audioEl.src = url;
      _audioEl.onloadedmetadata = function () {
        _audioEl.onloadedmetadata = null;
        startPlay();
      };
      _audioEl.load();
    }
  }

  function speakQueue(entries) {
    stopSpeech();
    speakFallbackQueue(entries);
  }

  /* ==================== KEYWORD MASKING ==================== */
  function formatKeywordsHtml(sentence) {
    var tokens = String(sentence || "").split(/(\s+)/);
    var kept = 0;
    var contentCount = 0;
    tokens.forEach(function (tk) {
      var clean = tk.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (clean.length >= 3 && !STOPWORDS[clean]) contentCount += 1;
    });
    var keepTarget = Math.min(4, Math.max(2, Math.round(contentCount * 0.4)));
    // Spread kept keywords evenly across the sentence
    var stride = contentCount > keepTarget ? contentCount / keepTarget : 1;
    var nextSlot = 0;
    var seen = 0;

    return tokens.map(function (tk) {
      if (/^\s+$/.test(tk)) return tk;
      var clean = tk.toLowerCase().replace(/[^a-z0-9]/g, "");
      var isContent = clean.length >= 3 && !STOPWORDS[clean];
      if (isContent) {
        var shouldKeep = kept < keepTarget && seen >= Math.floor(nextSlot);
        seen += 1;
        if (shouldKeep) {
          kept += 1;
          nextSlot = kept * stride;
          return '<span class="kw-keep">' + esc(tk) + '</span>';
        }
      }
      return '<span class="kw-blur">' + esc(tk) + '</span>';
    }).join("");
  }

  function renderEnText(text, revealKey, forceFull) {
    var revealed = forceFull || state.maskMode === "full" || state.maskMode === "hide-vi" || Boolean(state.revealedMap[revealKey]);
    if (revealed) return esc(text);
    if (state.maskMode === "hide-en") {
      return '<span class="sp-sent-txt blur-full" data-rev="' + esc(revealKey) + '" title="Bấm để hiện câu">' + esc(text) + '</span>';
    }
    if (state.maskMode === "keywords") {
      return '<span class="sp-sent-txt masked" data-rev="' + esc(revealKey) + '" title="Bấm để hiện cả câu">' + formatKeywordsHtml(text) + '</span>';
    }
    return esc(text);
  }

  /* ==================== ITEM LABEL HELPERS ==================== */
  function itemBadgeText(item, tab) {
    if (tab === "followups") return "Follow-up #" + item.order;
    if (tab === "conversations") return "Nhóm " + item.order + " (3 câu)";
    if (DATA.subjectKey === "ta34") return "Test " + item.order;
    return "Bài " + item.order + (item.origNum && item.origNum !== item.order ? " · Topic " + item.origNum : " · Topic " + item.order);
  }

  function filteredItems() {
    var kw = state.search.trim().toLowerCase();
    return getTabItems(state.tab).filter(function (it) {
      if (state.filter === "free" && !it.free) return false;
      if (state.filter === "learned" && !isLearned(it.id)) return false;
      if (state.filter === "unlearned" && isLearned(it.id)) return false;
      if (!kw) return true;
      return (it.title + " " + (it.origNum ? "topic " + it.origNum : "test " + it.order)).toLowerCase().indexOf(kw) >= 0;
    });
  }

  function buildFlashcardDeck() {
    var deck = [];
    var items = getTabItems(state.tab).filter(isItemOpen);
    if (state.tab === "conversations") {
      items.forEach(function (g) {
        (g.qa || []).forEach(function (q) {
          deck.push({
            id: q.id,
            parentId: g.id,
            badge: "Nhóm " + g.order + " · Câu " + q.num,
            title: q.question,
            sub: g.title,
            sentences: [q.en],
            vi: q.vi
          });
        });
      });
    } else {
      items.forEach(function (it) {
        deck.push({
          id: it.id,
          parentId: it.id,
          badge: itemBadgeText(it, state.tab),
          title: it.title,
          sub: it.cue || it.hintVi || "",
          sentences: it.sentences || [],
          vi: it.vi || ""
        });
      });
    }
    return deck;
  }

  function singleVnd() { return PW.formatVnd(PW.getSinglePrice ? PW.getSinglePrice(DATA) : 10000); }
  function singleShort() { return PW.formatShort ? PW.formatShort(PW.getSinglePrice ? PW.getSinglePrice(DATA) : 10000) : "10k"; }
  function comboVnd() { return PW.formatVnd(PW.getComboPrice ? PW.getComboPrice(DATA) : 15000); }
  function comboShort() { return PW.formatShort ? PW.formatShort(PW.getComboPrice ? PW.getComboPrice(DATA) : 15000) : "15k"; }
  function comboSaveNote() {
    var sAmt = PW.getSinglePrice ? PW.getSinglePrice(DATA) : 10000;
    var otherPid = DATA.otherSubjectKey === "ta34" ? "speaking_ta34" : "speaking_ta12";
    var oAmt = window.LMSCoursePrices ? window.LMSCoursePrices.get(otherPid, 10000) : 10000;
    var cAmt = PW.getComboPrice ? PW.getComboPrice(DATA) : 15000;
    var save = (sAmt + oAmt) - cAmt;
    return save > 0 ? (" (tiết kiệm " + (PW.formatShort ? PW.formatShort(save) : PW.formatVnd(save)) + ")") : "";
  }

  /* ==================== RENDER TOPBAR & BANNER ==================== */
  function renderTopbar() {
    var unlocked = isUnlocked();
    var total = totalLearnableCount();
    var simBtn = PW.isAdminReal()
      ? '<button type="button" class="sp-btn sm" id="sp-sim-free">' + (PW.isSimulateFree() ? "👑 Về Admin" : "👁 Thử Free 1/3") + '</button>'
      : '';
    var upBtn = !unlocked
      ? '<button type="button" class="sp-btn sm amber" id="sp-up-top">🔓 Mở Full ' + esc(singleShort()) + '</button>'
      : '';
    return '<header class="sp-topbar">' +
      '<div class="sp-brand">' +
        '<div class="sp-logo-ico" aria-hidden="true">' + esc(DATA.icon) + '</div>' +
        '<div>' +
          '<div class="sp-logo-txt">' + esc(DATA.title) + '</div>' +
          '<div class="sp-brand-sub">LMS Của NDT · ' + esc(DATA.subtitle) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="sp-stats-row">' +
        '<span class="sp-chip">Đã thuộc: <strong>' + store.learnedIds.length + '/' + total + '</strong></span>' +
        '<span class="sp-chip ' + (unlocked ? "vip" : "free") + '">' + (unlocked ? ((PW.isCtvReal && PW.isCtvReal() && !PW.isAdminReal() && !PW.isSimulateFree()) ? "🤝 CTV · FULL VIP" : "👑 FULL ĐÃ MỞ") : "🆓 Free 1/3") + '</span>' +
      '</div>' +
      '<div class="sp-actions">' +
        '<a class="sp-btn sm" href="../index.html">← LMS Của NDT</a>' +
        '<button type="button" class="lms-theme-btn" data-lms-theme-toggle data-compact>🌙 Tối</button>' +
        '<button type="button" class="sp-btn sm" id="btn-voice-studio" title="Phòng thu giọng AI Multilingual HD">🎙 Giọng AI</button>' +
        '<a class="sp-btn sm" href="' + esc(DATA.otherSubjectUrl) + '">' + esc(DATA.otherSubjectLabel) + '</a>' +
        simBtn +
        upBtn +
      '</div>' +
    '</header>';
  }

  function renderBanner() {
    var unlocked = isUnlocked();
    var otherUnlocked = PW.isSubjectUnlocked(DATA.otherSubjectKey);
    if (unlocked) {
      return '<div class="sp-banner ok"><span>👑 <strong>Đã mở khóa trọn bộ ' + esc(DATA.title) + '!</strong> Học đầy đủ bài mẫu, nghe AI đọc và Flashcard không giới hạn.</span></div>';
    }
    return '<div class="sp-banner warn">' +
      '<span>🎁 <strong>Miễn phí 1/3 đầu:</strong> ' + esc(DATA.freeSummary) + '. Mở khóa 2/3 còn lại chỉ <strong>' + esc(singleVnd()) + '</strong>' + (!otherUnlocked ? (' hoặc <strong>Combo TA 1–4 chỉ ' + esc(comboVnd()) + esc(comboSaveNote()) + '</strong>.') : '.') + '</span>' +
      '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;">' +
        '<button type="button" class="sp-btn sm amber" id="sp-bn-single">🔓 Mở Full ' + esc(singleShort()) + '</button>' +
        (!otherUnlocked ? '<button type="button" class="sp-btn sm red" id="sp-bn-combo">🔥 Combo 2 bộ ' + esc(comboShort()) + '</button>' : '') +
      '</div>' +
    '</div>';
  }

  function renderModeBar() {
    var tabsHtml = "";
    if (hasSections()) {
      tabsHtml = '<div class="sp-tab-row">' +
        '<button type="button" class="sp-btn sm ' + (state.tab === "topics" ? "primary" : "") + '" data-tab="topics">📝 Chủ đề (' + DATA.topics.length + ')</button>' +
        '<button type="button" class="sp-btn sm ' + (state.tab === "followups" ? "primary" : "") + '" data-tab="followups">❓ Follow-up (' + DATA.followups.length + ')</button>' +
        '<button type="button" class="sp-btn sm ' + (state.tab === "conversations" ? "primary" : "") + '" data-tab="conversations">💬 Giao tiếp (' + DATA.conversations.length + ' nhóm)</button>' +
      '</div>';
    } else {
      tabsHtml = '<div class="sp-tab-row"><span class="sp-chip">📚 ' + DATA.topics.length + ' đề thi A2 (Free Test 1–17 · Khóa Test 18–50)</span></div>';
    }

    return '<div class="sp-mode-bar">' +
      tabsHtml +
      '<div class="sp-tab-row">' +
        '<button type="button" class="sp-btn sm ' + (state.view === "reader" ? "active" : "") + '" data-view="reader">📖 Đọc bài mẫu</button>' +
        '<button type="button" class="sp-btn sm ' + (state.view === "flashcards" ? "active" : "") + '" data-view="flashcards">🃏 Flashcard che/hiện</button>' +
      '</div>' +
    '</div>';
  }

  /* ==================== READER VIEW ==================== */
  function renderReaderControls(item) {
    var stEntry = item && studioModeAllowed() ? getStudioEntry(item.id) : null;
    var studioLabel = stEntry
      ? (stEntry.acc === "uk" ? "✨ Studio HD · Hollie & Oliver (UK)" : "✨ Studio HD · Ava & Andrew (US)")
      : "🌐 Browser Neural TTS";
    var durInit = stEntry && stEntry.data ? Number(stEntry.data.dur) || 0 : 0;
    return '<div class="sp-ctrl-box">' +
      '<div class="sp-ctrl-row">' +
        '<span class="sp-ctrl-lbl">🎙 Nghe AI:</span>' +
        '<button type="button" class="sp-btn xs primary" id="sp-tts-all">' + (state.tab === "conversations" ? "▶ Nghe cả nhóm (3 câu)" : "▶ Nghe cả bài") + '</button>' +
        '<button type="button" class="sp-btn xs" id="sp-tts-pause" ' + (!state.audioPlaying ? "disabled" : "") + '>' + (state.audioPaused ? "▶ Tiếp tục" : "⏸ Tạm dừng") + '</button>' +
        '<button type="button" class="sp-btn xs red" id="sp-tts-stop">⏹ Dừng</button>' +
        '<select id="sp-tts-rate" class="sp-select" aria-label="Tốc độ đọc">' +
          '<option value="0.75" ' + (state.ttsRate === 0.75 ? "selected" : "") + '>0.75x</option>' +
          '<option value="0.85" ' + (state.ttsRate === 0.85 ? "selected" : "") + '>0.85x</option>' +
          '<option value="0.95" ' + (state.ttsRate === 0.95 ? "selected" : "") + '>0.95x</option>' +
          '<option value="1" ' + (state.ttsRate === 1 ? "selected" : "") + '>1.0x</option>' +
          '<option value="1.1" ' + (state.ttsRate === 1.1 ? "selected" : "") + '>1.1x</option>' +
        '</select>' +
        '<button type="button" class="sp-btn xs ' + (state.ttsAccent === "en-US" ? "active" : "") + '" data-accent="en-US">🇺🇸 Anh–Mỹ HD</button>' +
        '<button type="button" class="sp-btn xs ' + (state.ttsAccent === "en-GB" ? "active" : "") + '" data-accent="en-GB">🇬🇧 Anh–Anh HD</button>' +
      '</div>' +
      (stEntry
        ? '<div class="sp-audio-meta">' +
            '<span class="sp-studio-pill">' + studioLabel + '</span>' +
            '<input type="range" id="sp-audio-seek" class="sp-audio-seek" min="0" max="' + Math.max(1, Math.round(state.audioDur || durInit || 1)) + '" value="' + Math.round(state.audioCur || 0) + '" aria-label="Tua đoạn nghe mẫu" />' +
            '<span class="sp-audio-time" id="sp-audio-time">' + formatSec(state.audioCur) + ' / ' + formatSec(state.audioDur || durInit) + '</span>' +
          '</div>'
        : '') +
      '<div class="sp-ctrl-row">' +
        '<span class="sp-ctrl-lbl">👁 Chế độ xem:</span>' +
        '<button type="button" class="sp-btn xs ' + (state.maskMode === "full" ? "active" : "") + '" data-mask="full">Hiện đủ</button>' +
        '<button type="button" class="sp-btn xs ' + (state.maskMode === "hide-en" ? "active" : "") + '" data-mask="hide-en">Che EN</button>' +
        '<button type="button" class="sp-btn xs ' + (state.maskMode === "keywords" ? "active" : "") + '" data-mask="keywords">Chỉ từ khóa</button>' +
        '<button type="button" class="sp-btn xs ' + (state.maskMode === "hide-vi" ? "active" : "") + '" data-mask="hide-vi">Che Dịch VI</button>' +
      '</div>' +
    '</div>';
  }

  function renderReaderDetail(item) {
    if (!item) return '<section class="sp-reader"><p style="color:#94A3B8;">Không tìm thấy mục phù hợp bộ lọc.</p></section>';
    var open = isItemOpen(item);
    var tabList = getTabItems(state.tab);
    var curPos = tabList.findIndex(function (x) { return x.id === item.id; });
    var learned = isLearned(item.id);
    var bm = isBookmarked(item.id);

    // STRICT PAYWALL: Do NOT render cue, sentences, vi, qa, or part3 for locked items!
    if (!open) {
      return '<section class="sp-reader">' +
        '<div class="sp-r-head">' +
          '<div class="sp-badge-row">' +
            '<span class="sp-badge num">' + esc(itemBadgeText(item, state.tab)) + '</span>' +
            '<span class="sp-badge vip">🔒 GÓI FULL ' + esc(singleShort().toUpperCase()) + '</span>' +
          '</div>' +
          '<h1 class="sp-r-title">' + esc(item.title) + '</h1>' +
        '</div>' +
        '<div class="sp-locked-panel">' +
          '<div class="sp-locked-ico" aria-hidden="true">🔒</div>' +
          '<h2 style="font-size:1.15rem;">Nội dung này thuộc 2/3 khóa VIP</h2>' +
          '<p>Bạn đang xem miễn phí 1/3 đầu (' + esc(DATA.freeSummary) + '). Nạp <strong>' + esc(singleVnd()) + '</strong> để mở trọn bộ ' + esc(DATA.shortTitle) + ' hoặc <strong>' + esc(comboVnd()) + ' Combo cả TA 1–2 &amp; TA 3–4</strong>.</p>' +
          '<div style="display:flex;gap:0.55rem;flex-wrap:wrap;justify-content:center;">' +
            '<button type="button" class="sp-btn amber" id="sp-lock-single">🔓 Mở Full ' + esc(singleVnd()) + '</button>' +
            (!PW.isSubjectUnlocked(DATA.otherSubjectKey) ? '<button type="button" class="sp-btn red" id="sp-lock-combo">🔥 Combo 2 bộ ' + esc(comboVnd()) + '</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="sp-foot-row">' +
          '<button type="button" class="sp-btn sm" id="sp-nav-prev" ' + (curPos <= 0 ? "disabled" : "") + '>← Trước</button>' +
          '<button type="button" class="sp-btn sm" id="sp-nav-next" ' + (curPos >= tabList.length - 1 ? "disabled" : "") + '>Tiếp →</button>' +
        '</div>' +
      '</section>';
    }

    var bodyHtml = "";
    if (state.tab === "conversations") {
      bodyHtml = (item.qa || []).map(function (q, qi) {
        var rKey = item.id + "-q" + qi;
        var viKey = rKey + "-vi";
        var viBlur = state.maskMode === "hide-vi" && !state.revealedMap[viKey];
        return '<div class="sp-qa-card" data-spk-key="' + esc(rKey) + '">' +
          '<div class="sp-qa-q"><span>' + q.num + '. ' + esc(q.question) + '</span>' +
            '<button type="button" class="sp-btn xs primary" data-spk-one="' + qi + '" title="Nghe câu trả lời">🔊 Nghe</button>' +
          '</div>' +
          '<div class="sp-sent-txt">' + renderEnText(q.en, rKey, false) + '</div>' +
          '<div class="sp-vi-box"><strong>Dịch nghĩa</strong>' +
            '<div class="sp-vi-body ' + (viBlur ? "blur-full" : "") + '" data-rev="' + esc(viKey) + '">' + esc(q.vi) + '</div>' +
          '</div>' +
        '</div>';
      }).join("");
    } else {
      var cueHtml = item.cue
        ? '<div class="sp-cue-box"><strong>Gợi ý đề:</strong>' + esc(item.cue) + '</div>'
        : (item.hintVi ? '<div class="sp-cue-box"><strong>Nghĩa câu hỏi:</strong>' + esc(item.hintVi) + '</div>' : '');

      var sentsHtml = (item.sentences || []).map(function (sent, si) {
        var rKey = item.id + "-s" + si;
        return '<div class="sp-sent" data-spk-key="' + esc(rKey) + '">' +
          '<span class="sp-sent-num">' + (si + 1) + '</span>' +
          '<div class="sp-sent-txt">' + renderEnText(sent, rKey, false) + '</div>' +
          '<button type="button" class="sp-btn xs" data-spk-one="' + si + '" aria-label="Nghe câu ' + (si + 1) + '">🔊</button>' +
        '</div>';
      }).join("");

      var maskNote = (state.maskMode === "hide-en" || state.maskMode === "keywords")
        ? '<div class="sp-mask-hint">💡 Bấm trực tiếp vào câu bị che để hiện đáp án gốc khi luyện nói.</div>'
        : (state.maskMode === "hide-vi" ? '<div class="sp-mask-hint">💡 Bấm vào khung Dịch nghĩa để xem nghĩa tiếng Việt.</div>' : '');

      var viKey = item.id + "-vi";
      var viBlur = state.maskMode === "hide-vi" && !state.revealedMap[viKey];
      var viHtml = '<div class="sp-vi-box"><strong>Dịch nghĩa tham khảo</strong>' +
        '<div class="sp-vi-body ' + (viBlur ? "blur-full" : "") + '" data-rev="' + esc(viKey) + '">' + esc(item.vi) + '</div>' +
      '</div>';

      var p3Html = "";
      if (item.part3 && item.part3.question) {
        var p3Key = item.id + "-p3";
        var p3ViKey = p3Key + "-vi";
        var p3ViBlur = state.maskMode === "hide-vi" && !state.revealedMap[p3ViKey];
        p3Html = '<div class="sp-p3-box" data-spk-key="' + esc(p3Key) + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;flex-wrap:wrap;">' +
            '<h3>💬 Part 3 (Two-way discussion)</h3>' +
            '<button type="button" class="sp-btn xs primary" id="sp-spk-p3">🔊 Nghe Part 3</button>' +
          '</div>' +
          '<div style="font-weight:700;font-size:0.9rem;color:#F8FAFC;">' + esc(item.part3.question) + '</div>' +
          '<div class="sp-sent-txt">' + renderEnText(item.part3.en, p3Key, false) + '</div>' +
          '<div class="sp-vi-box"><strong>Dịch Part 3</strong>' +
            '<div class="sp-vi-body ' + (p3ViBlur ? "blur-full" : "") + '" data-rev="' + esc(p3ViKey) + '">' + esc(item.part3.vi) + '</div>' +
          '</div>' +
        '</div>';
      }

      bodyHtml = cueHtml + maskNote + '<div class="sp-sents">' + sentsHtml + '</div>' + viHtml + p3Html;
    }

    return '<section class="sp-reader">' +
      '<div class="sp-r-head">' +
        '<div class="sp-badge-row">' +
          '<span class="sp-badge num">' + esc(itemBadgeText(item, state.tab)) + '</span>' +
          '<span class="sp-badge ' + (item.free ? "free" : "vip") + '">' + (item.free ? "🆓 MIỄN PHÍ" : "👑 FULL ĐÃ MỞ") + '</span>' +
          (learned ? '<span class="sp-badge done">✓ Đã thuộc</span>' : '') +
        '</div>' +
        '<h1 class="sp-r-title">' + esc(item.title) + '</h1>' +
      '</div>' +
      renderReaderControls(item) +
      bodyHtml +
      '<div class="sp-foot-row">' +
        '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;">' +
          '<button type="button" class="sp-btn sm ' + (learned ? "green" : "") + '" id="sp-toggle-learned">' + (learned ? "✓ Đã thuộc" : "○ Đánh dấu đã thuộc") + '</button>' +
          '<button type="button" class="sp-btn sm ' + (bm ? "active" : "") + '" id="sp-toggle-bm">' + (bm ? "★ Đã lưu" : "☆ Lưu lại") + '</button>' +
        '</div>' +
        '<div style="display:flex;gap:0.45rem;">' +
          '<button type="button" class="sp-btn sm" id="sp-nav-prev" ' + (curPos <= 0 ? "disabled" : "") + '>← Trước</button>' +
          '<button type="button" class="sp-btn sm primary" id="sp-nav-next" ' + (curPos >= tabList.length - 1 ? "disabled" : "") + '>Tiếp →</button>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function renderReaderView() {
    var list = filteredItems();
    var allTab = getTabItems(state.tab);
    var activeItem = allTab.find(function (x) { return x.id === state.selectedId; }) || list[0] || allTab[0];
    if (activeItem) state.selectedId = activeItem.id;

    var listHtml = list.length
      ? list.map(function (it) {
        var open = isItemOpen(it);
        var l = isLearned(it.id);
        var ico = !open ? "🔒" : (l ? "✓" : "🆓");
        var lbl = state.tab === "conversations"
          ? ("Nhóm " + it.order)
          : (state.tab === "followups" ? ("Follow-up " + it.order) : (DATA.subjectKey === "ta34" ? ("Test " + it.order) : ("Bài " + it.order + " · Topic " + it.origNum)));
        return '<button type="button" class="sp-item ' + (activeItem && it.id === activeItem.id ? "active" : "") + (!open ? " locked" : "") + '" data-pick="' + esc(it.id) + '">' +
          '<span class="sp-item-ico" aria-hidden="true">' + ico + '</span>' +
          '<span class="sp-item-body"><span class="sp-item-num">' + esc(lbl) + '</span><span class="sp-item-title">' + esc(it.title) + '</span></span>' +
        '</button>';
      }).join("")
      : '<div style="font-size:0.8rem;color:#94A3B8;padding:0.8rem;text-align:center;">Không có mục khớp bộ lọc.</div>';

    return '<div class="sp-layout">' +
      '<aside class="sp-sidebar" aria-label="Danh sách bài học">' +
        '<input type="search" id="sp-search" class="sp-input" value="' + esc(state.search) + '" placeholder="Tìm tên chủ đề hoặc số bài..." />' +
        '<div class="sp-filter-row">' +
          '<button type="button" class="sp-fpill ' + (state.filter === "all" ? "active" : "") + '" data-flt="all">Tất cả (' + allTab.length + ')</button>' +
          '<button type="button" class="sp-fpill ' + (state.filter === "free" ? "active" : "") + '" data-flt="free">Miễn phí</button>' +
          '<button type="button" class="sp-fpill ' + (state.filter === "learned" ? "active" : "") + '" data-flt="learned">Đã thuộc</button>' +
          '<button type="button" class="sp-fpill ' + (state.filter === "unlearned" ? "active" : "") + '" data-flt="unlearned">Chưa thuộc</button>' +
        '</div>' +
        '<div class="sp-list">' + listHtml + '</div>' +
      '</aside>' +
      renderReaderDetail(activeItem) +
    '</div>';
  }

  /* ==================== FLASHCARD VIEW ==================== */
  function syncFlashcardOrder() {
    var deck = buildFlashcardDeck();
    var valid = Object.create(null);
    deck.forEach(function (d) { valid[d.id] = true; });
    state.fcOrderIds = state.fcOrderIds.filter(function (id) { return valid[id]; });
    if (state.fcOrderIds.length !== deck.length) {
      state.fcOrderIds = deck.map(function (d) { return d.id; });
      state.fcIdx = 0;
    }
    if (state.fcIdx >= deck.length) state.fcIdx = 0;
    return deck;
  }

  function renderFlashcardView() {
    var deck = syncFlashcardOrder();
    if (!deck.length) {
      return '<div class="sp-fc-wrap"><div class="sp-banner warn">Chưa có thẻ mở khóa trong mục này.</div></div>';
    }
    var byId = Object.create(null);
    deck.forEach(function (d) { byId[d.id] = d; });
    var card = byId[state.fcOrderIds[state.fcIdx]] || deck[0];
    var learned = isLearned(card.parentId);

    var backHtml = state.fcFlipped
      ? '<div class="sp-fc-back-list">' +
          card.sentences.map(function (s, i) { return '<div><strong>' + (i + 1) + '.</strong> ' + esc(s) + '</div>'; }).join("") +
        '</div>' +
        '<div class="sp-vi-box"><strong>Dịch nghĩa</strong><div>' + esc(card.vi) + '</div></div>'
      : '<div style="color:#94A3B8;font-size:0.9rem;padding:1.2rem 0;text-align:center;">Tự nói thử trước, sau đó bấm <strong>Lật xem đáp án</strong> (hoặc phím <strong>Space</strong>).</div>';

    return '<div class="sp-fc-wrap">' +
      '<div class="sp-fc-top">' +
        '<span class="sp-chip">Thẻ <strong>' + (state.fcIdx + 1) + '/' + deck.length + '</strong> (chỉ gồm bài đã mở khóa)</span>' +
        '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;">' +
          '<button type="button" class="sp-btn sm" id="fc-shuffle">🔀 Xáo trộn</button>' +
          '<button type="button" class="sp-btn sm primary" id="fc-speak">🔊 Nghe mẫu</button>' +
          '<button type="button" class="sp-btn sm red" id="fc-stop">⏹ Dừng</button>' +
        '</div>' +
      '</div>' +
      '<article class="sp-fc-card ' + (state.fcFlipped ? "flipped" : "") + '" id="sp-fc-card">' +
        '<div>' +
          '<div class="sp-badge-row">' +
            '<span class="sp-badge num">' + esc(card.badge) + '</span>' +
            (learned ? '<span class="sp-badge done">✓ Đã thuộc</span>' : '') +
          '</div>' +
          '<h2 class="sp-fc-front-title">' + esc(card.title) + '</h2>' +
          (card.sub ? '<div class="sp-cue-box" style="margin-top:0.65rem;">' + esc(card.sub) + '</div>' : '') +
        '</div>' +
        backHtml +
        '<button type="button" class="sp-btn amber" id="fc-flip">' + (state.fcFlipped ? "↺ Ẩn đáp án (Úp thẻ)" : "👁 Lật xem bài mẫu & dịch") + '</button>' +
      '</article>' +
      '<div class="sp-fc-controls">' +
        '<button type="button" class="sp-btn sm" id="fc-prev" ' + (state.fcIdx <= 0 ? "disabled" : "") + '>← Thẻ trước</button>' +
        '<button type="button" class="sp-btn sm ' + (learned ? "green" : "") + '" id="fc-learned">' + (learned ? "✓ Đã thuộc" : "○ Đánh dấu đã thuộc") + '</button>' +
        '<button type="button" class="sp-btn sm primary" id="fc-next" ' + (state.fcIdx >= deck.length - 1 ? "disabled" : "") + '>Thẻ tiếp →</button>' +
      '</div>' +
      '<div class="sp-fc-hint">Phím tắt: <strong>Space</strong> lật thẻ · <strong>← / →</strong> chuyển thẻ · <strong>P</strong> nghe AI đọc</div>' +
      (!isUnlocked() ? '<div class="sp-banner warn"><span>🔒 Đang ôn ' + deck.length + ' thẻ miễn phí (1/3 đầu). Nạp <strong>' + esc(singleVnd()) + '</strong> để mở toàn bộ thẻ.</span><button type="button" class="sp-btn sm amber" id="fc-up">🔓 Mở Full ' + esc(singleShort()) + '</button></div>' : '') +
    '</div>';
  }

  /* ==================== MAIN RENDER & BIND ==================== */
  function render() {
    root.innerHTML =
      renderTopbar() +
      renderBanner() +
      renderModeBar() +
      (state.view === "flashcards" ? renderFlashcardView() : renderReaderView()) +
      '<p style="text-align:center;font-size:0.75rem;color:#64748B;margin-top:1.25rem;">' + esc(DATA.sourceNote) + '</p>';

    bindEvents();
    updateSpeakingHighlight();
  }

  function openLockModalFor(item, defaultPlan) {
    PW.openUpgradeModal(DATA, {
      defaultPlan: defaultPlan || "single",
      reason: item
        ? ("Bài \"" + item.title + "\" thuộc 2/3 khóa VIP. Chuyển khoản " + singleVnd() + " để mở trọn bộ " + DATA.shortTitle + " hoặc " + comboVnd() + " Combo cả 2 bộ TA 1–4!")
        : ""
    });
  }

  function bindEvents() {
    var thBtn = root.querySelector("[data-lms-theme-toggle]");
    if (thBtn && window.LMSTheme) {
      window.LMSTheme.sync();
      thBtn.addEventListener("click", function () { window.LMSTheme.toggle(); });
    }
    if (window.KETVoice && typeof window.KETVoice.bindTriggerButton === "function") {
      window.KETVoice.bindTriggerButton();
    }
    var sim = root.querySelector("#sp-sim-free");
    if (sim) sim.addEventListener("click", function () { stopSpeech(); PW.setSimulateFree(!PW.isSimulateFree()); });
    var upTop = root.querySelector("#sp-up-top");
    if (upTop) upTop.addEventListener("click", function () { openLockModalFor(null, "single"); });
    var bnS = root.querySelector("#sp-bn-single");
    if (bnS) bnS.addEventListener("click", function () { openLockModalFor(null, "single"); });
    var bnC = root.querySelector("#sp-bn-combo");
    if (bnC) bnC.addEventListener("click", function () { openLockModalFor(null, "combo"); });

    root.querySelectorAll("[data-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        stopSpeech();
        state.tab = b.getAttribute("data-tab");
        var first = getTabItems(state.tab)[0];
        state.selectedId = first ? first.id : "";
        state.fcOrderIds = [];
        state.fcIdx = 0;
        state.fcFlipped = false;
        state.revealedMap = {};
        render();
      });
    });

    root.querySelectorAll("[data-view]").forEach(function (b) {
      b.addEventListener("click", function () {
        stopSpeech();
        state.view = b.getAttribute("data-view");
        state.fcFlipped = false;
        render();
      });
    });

    if (state.view === "flashcards") {
      var deck = buildFlashcardDeck();
      var byId = Object.create(null);
      deck.forEach(function (d) { byId[d.id] = d; });
      var curCard = byId[state.fcOrderIds[state.fcIdx]] || deck[0];

      var flipBtn = root.querySelector("#fc-flip");
      if (flipBtn) flipBtn.addEventListener("click", function () { state.fcFlipped = !state.fcFlipped; render(); });
      var prevBtn = root.querySelector("#fc-prev");
      if (prevBtn) prevBtn.addEventListener("click", function () { if (state.fcIdx > 0) { stopSpeech(); state.fcIdx -= 1; state.fcFlipped = false; render(); } });
      var nextBtn = root.querySelector("#fc-next");
      if (nextBtn) nextBtn.addEventListener("click", function () { if (state.fcIdx < state.fcOrderIds.length - 1) { stopSpeech(); state.fcIdx += 1; state.fcFlipped = false; render(); } });
      var shufBtn = root.querySelector("#fc-shuffle");
      if (shufBtn) shufBtn.addEventListener("click", function () {
        stopSpeech();
        for (var i = state.fcOrderIds.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = state.fcOrderIds[i];
          state.fcOrderIds[i] = state.fcOrderIds[j];
          state.fcOrderIds[j] = tmp;
        }
        state.fcIdx = 0;
        state.fcFlipped = false;
        render();
      });
      var spkBtn = root.querySelector("#fc-speak");
      if (spkBtn && curCard) spkBtn.addEventListener("click", function () {
        var parentItem = getTabItems(state.tab).find(function (x) { return x.id === curCard.parentId; });
        var fb = curCard.sentences.map(function (t, i) { return { key: "fc-" + i, text: t }; });
        if (parentItem && state.tab === "conversations") {
          var qIdx = (parentItem.qa || []).findIndex(function (q) { return q.id === curCard.id; });
          playStudioItem(parentItem, { onlyKey: qIdx >= 0 ? (parentItem.id + "-q" + qIdx) : "", fallbackEntries: fb });
        } else if (parentItem) {
          playStudioItem(parentItem, { excludePart3: true, fallbackEntries: fb });
        } else {
          speakQueue(fb);
        }
      });
      var stopBtn = root.querySelector("#fc-stop");
      if (stopBtn) stopBtn.addEventListener("click", stopSpeech);
      var lrnBtn = root.querySelector("#fc-learned");
      if (lrnBtn && curCard) lrnBtn.addEventListener("click", function () { toggleLearned(curCard.parentId); render(); });
      var fcUp = root.querySelector("#fc-up");
      if (fcUp) fcUp.addEventListener("click", function () { openLockModalFor(null, "single"); });
      return;
    }

    // Reader bindings
    var searchEl = root.querySelector("#sp-search");
    if (searchEl) searchEl.addEventListener("input", function () {
      state.search = this.value;
      clearTimeout(state._sDeb);
      state._sDeb = setTimeout(function () {
        var pos = searchEl.selectionStart || 0;
        render();
        var nextEl = root.querySelector("#sp-search");
        if (nextEl) { nextEl.focus(); try { nextEl.setSelectionRange(pos, pos); } catch (_e) {} }
      }, 150);
    });

    root.querySelectorAll("[data-flt]").forEach(function (b) {
      b.addEventListener("click", function () { state.filter = b.getAttribute("data-flt"); render(); });
    });

    root.querySelectorAll("[data-pick]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-pick");
        var item = getTabItems(state.tab).find(function (x) { return x.id === id; });
        if (!item) return;
        stopSpeech();
        if (!isItemOpen(item)) {
          openLockModalFor(item, "single");
          return;
        }
        state.selectedId = id;
        state.revealedMap = {};
        render();
      });
    });

    var tabList = getTabItems(state.tab);
    var curIdx = tabList.findIndex(function (x) { return x.id === state.selectedId; });
    var curItem = tabList[curIdx];

    var lSingle = root.querySelector("#sp-lock-single");
    if (lSingle) lSingle.addEventListener("click", function () { openLockModalFor(curItem, "single"); });
    var lCombo = root.querySelector("#sp-lock-combo");
    if (lCombo) lCombo.addEventListener("click", function () { openLockModalFor(curItem, "combo"); });

    var prevNav = root.querySelector("#sp-nav-prev");
    if (prevNav) prevNav.addEventListener("click", function () {
      if (curIdx > 0) { stopSpeech(); state.selectedId = tabList[curIdx - 1].id; state.revealedMap = {}; render(); }
    });
    var nextNav = root.querySelector("#sp-nav-next");
    if (nextNav) nextNav.addEventListener("click", function () {
      if (curIdx < tabList.length - 1) { stopSpeech(); state.selectedId = tabList[curIdx + 1].id; state.revealedMap = {}; render(); }
    });

    if (!curItem || !isItemOpen(curItem)) return;

    var lrn = root.querySelector("#sp-toggle-learned");
    if (lrn) lrn.addEventListener("click", function () { toggleLearned(curItem.id); render(); });
    var bm = root.querySelector("#sp-toggle-bm");
    if (bm) bm.addEventListener("click", function () { toggleBookmark(curItem.id); render(); });

    var ttsAll = root.querySelector("#sp-tts-all");
    if (ttsAll) ttsAll.addEventListener("click", function () {
      var q = state.tab === "conversations"
        ? (curItem.qa || []).map(function (qa, i) { return { key: curItem.id + "-q" + i, text: qa.en }; })
        : (curItem.sentences || []).map(function (s, i) { return { key: curItem.id + "-s" + i, text: s }; });
      playStudioItem(curItem, { excludePart3: state.tab !== "conversations", fallbackEntries: q });
    });
    var ttsPause = root.querySelector("#sp-tts-pause");
    if (ttsPause) ttsPause.addEventListener("click", togglePauseSpeech);
    var ttsStop = root.querySelector("#sp-tts-stop");
    if (ttsStop) ttsStop.addEventListener("click", stopSpeech);
    var rateEl = root.querySelector("#sp-tts-rate");
    if (rateEl) rateEl.addEventListener("change", function () {
      state.ttsRate = Number(this.value) || 0.95;
      if (_audioEl) {
        try { _audioEl.playbackRate = effectiveSpeakRate(); } catch (_e) {}
      }
    });
    var seekEl = root.querySelector("#sp-audio-seek");
    if (seekEl) seekEl.addEventListener("input", function () {
      var sec = Number(this.value);
      if (_audioEl && isFinite(sec)) {
        try { _audioEl.currentTime = Math.max(0, sec); state.audioCur = sec; updateAudioUi(); } catch (_e) {}
      }
    });

    root.querySelectorAll("[data-accent]").forEach(function (b) {
      b.addEventListener("click", function () {
        stopSpeech();
        state.ttsAccent = b.getAttribute("data-accent");
        if (window.KETVoice && typeof window.KETVoice.setAccent === "function") {
          window.KETVoice.setAccent(state.ttsAccent);
        }
        render();
      });
    });
    root.querySelectorAll("[data-mask]").forEach(function (b) {
      b.addEventListener("click", function () { state.maskMode = b.getAttribute("data-mask"); state.revealedMap = {}; render(); });
    });
    root.querySelectorAll("[data-spk-one]").forEach(function (b) {
      b.addEventListener("click", function () {
        var i = Number(b.getAttribute("data-spk-one"));
        if (state.tab === "conversations") {
          var qa = (curItem.qa || [])[i];
          if (qa) playStudioItem(curItem, { onlyKey: curItem.id + "-q" + i, fallbackEntries: [{ key: curItem.id + "-q" + i, text: qa.en }] });
        } else {
          var s = (curItem.sentences || [])[i];
          if (s) playStudioItem(curItem, { onlyKey: curItem.id + "-s" + i, fallbackEntries: [{ key: curItem.id + "-s" + i, text: s }] });
        }
      });
    });
    var spkP3 = root.querySelector("#sp-spk-p3");
    if (spkP3 && curItem.part3) spkP3.addEventListener("click", function () {
      playStudioItem(curItem, { onlyKey: curItem.id + "-p3", fallbackEntries: [{ key: curItem.id + "-p3", text: curItem.part3.en }] });
    });

    root.querySelectorAll("[data-rev]").forEach(function (el) {
      el.addEventListener("click", function () {
        var k = el.getAttribute("data-rev");
        state.revealedMap[k] = !state.revealedMap[k];
        render();
      });
    });
  }

  /* ==================== KEYBOARD SHORTCUTS ==================== */
  window.addEventListener("keydown", function (e) {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName)) return;
    if (document.getElementById("sp-paywall-modal")) return;
    if (state.view === "flashcards") {
      if (e.key === " ") {
        e.preventDefault();
        state.fcFlipped = !state.fcFlipped;
        render();
      } else if (e.key === "ArrowRight") {
        if (state.fcIdx < state.fcOrderIds.length - 1) { stopSpeech(); state.fcIdx += 1; state.fcFlipped = false; render(); }
      } else if (e.key === "ArrowLeft") {
        if (state.fcIdx > 0) { stopSpeech(); state.fcIdx -= 1; state.fcFlipped = false; render(); }
      } else if (e.key === "p" || e.key === "P") {
        var spk = root.querySelector("#fc-speak");
        if (spk) spk.click();
      }
    }
  });

  PW.onChange(function () { render(); });
  document.addEventListener("ket-auth-user", function () {
    store = loadStore();
    PW.refresh();
  });
  document.addEventListener("ket-auth-ready", function () { PW.refresh(); });
  document.addEventListener("ket-voice-settings-changed", function (ev) {
    var d = ev && ev.detail;
    if (!d) return;
    if (d.accent === "en-GB" || d.accent === "en-US") {
      if (state.ttsAccent !== d.accent) {
        stopSpeech();
        state.ttsAccent = d.accent;
        render();
        return;
      }
    }
    if (_audioEl) {
      try { _audioEl.playbackRate = effectiveSpeakRate(); } catch (_e) {}
    }
  });

  window.SPApp = {
    getState: function () { return state; },
    getData: function () { return DATA; },
    selectItem: function (id) {
      var item = getTabItems(state.tab).find(function (x) { return x.id === id; });
      if (!item) return false;
      stopSpeech();
      if (!isItemOpen(item)) { openLockModalFor(item, "single"); return false; }
      state.selectedId = id;
      state.revealedMap = {};
      render();
      return true;
    },
    openView: function (v) { stopSpeech(); state.view = v === "flashcards" ? "flashcards" : "reader"; render(); },
    stopSpeech: stopSpeech
  };

  render();
  PW.refresh();
})();
