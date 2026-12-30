/*
 * LMS Của NDT — Lộ trình TOEIC 0–300+ Mất gốc (40 Chủ đề · 1.034 Từ)
 * Interactive Roadmap Builder + 40-Topic Study Hub + Flashcard + Quiz + Listening Drill + Smart Review
 */
(function () {
  "use strict";

  var STORAGE_KEY = "lms_toeic300_v1";
  var DATA = window.TOEIC300_DATA || { phases: [], topics: [] };

  function todayIso() {
    var d = new Date(Date.now() + 7 * 3600000);
    return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0");
  }

  function addDaysIso(baseIso, offset) {
    var parts = String(baseIso || todayIso()).split("-");
    var dt = new Date(Date.UTC(Number(parts[0]) || 2026, (Number(parts[1]) || 1) - 1, (Number(parts[2]) || 1) + offset));
    return dt.getUTCFullYear() + "-" + String(dt.getUTCMonth() + 1).padStart(2, "0") + "-" + String(dt.getUTCDate()).padStart(2, "0");
  }

  function formatShortDate(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return iso;
    return p[2] + "/" + p[1];
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadProgress() {
    var base = {
      plan: {
        preset: "20d",
        topicsPerDay: 2,
        startDate: todayIso(),
        selectedPhases: [1, 2, 3, 4],
        createdAt: 0
      },
      masteredWords: [],
      reviewWords: [],
      completedTopics: [],
      quizBest: {},
      history: [],
      examBest: {},
      examHistory: [],
      accent: "en-US"
    };
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!raw || typeof raw !== "object") return base;
      if (raw.plan && typeof raw.plan === "object") {
        base.plan.preset = String(raw.plan.preset || "20d");
        base.plan.topicsPerDay = Math.min(5, Math.max(1, Number(raw.plan.topicsPerDay) || 2));
        base.plan.startDate = /^\d{4}-\d{2}-\d{2}$/.test(String(raw.plan.startDate || "")) ? raw.plan.startDate : todayIso();
        base.plan.selectedPhases = Array.isArray(raw.plan.selectedPhases) && raw.plan.selectedPhases.length
          ? raw.plan.selectedPhases.map(Number).filter(function (n) { return n >= 1 && n <= 4; })
          : [1, 2, 3, 4];
        base.plan.createdAt = Number(raw.plan.createdAt) || 0;
      }
      if (Array.isArray(raw.masteredWords)) base.masteredWords = raw.masteredWords;
      if (Array.isArray(raw.reviewWords)) base.reviewWords = raw.reviewWords;
      if (Array.isArray(raw.completedTopics)) base.completedTopics = raw.completedTopics;
      if (raw.quizBest && typeof raw.quizBest === "object") base.quizBest = raw.quizBest;
      if (Array.isArray(raw.history)) base.history = raw.history;
      if (raw.examBest && typeof raw.examBest === "object") base.examBest = raw.examBest;
      if (Array.isArray(raw.examHistory)) base.examHistory = raw.examHistory;
      if (raw.accent === "en-GB" || raw.accent === "en-US") base.accent = raw.accent;
    } catch (_e) {}
    return base;
  }

  var prog = loadProgress();
  var ui = {
    tab: "roadmap",        // "roadmap" | "topics" | "review" | "overview"
    phaseFilter: 0,        // 0 = all, 1..4
    search: "",
    activeTopicId: "",     // when studying a topic
    studyMode: "list",     // "list" | "flashcard" | "quiz" | "listen"
    fcIndex: 0,
    fcFlipped: false,
    quiz: null,            // { mode, items, idx, score, answered, selectedIdx, wrongKeys, done, sourceTitle }
    bannerMsg: ""
  };

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch (_e) {}
  }

  function isTopicUnlocked(t) {
    if (!t) return false;
    if (window.TOEICPaywall && typeof window.TOEICPaywall.isTopicUnlocked === "function") {
      return window.TOEICPaywall.isTopicUnlocked(t.num);
    }
    return Number(t.num) <= 2;
  }

  function isFullVip() {
    return Boolean(window.TOEICPaywall && window.TOEICPaywall.isUnlocked && window.TOEICPaywall.isUnlocked());
  }

  function wordKey(topicId, idx) {
    return topicId + ":" + idx;
  }

  function getTopicById(id) {
    return (DATA.topics || []).find(function (t) { return t.id === id; }) || null;
  }

  function getTotalWordCount() {
    return (DATA.topics || []).reduce(function (s, t) { return s + (Array.isArray(t.words) ? t.words.length : 0); }, 0);
  }

  function getTopicMasteredCount(t) {
    if (!t || !Array.isArray(t.words)) return 0;
    var prefix = t.id + ":";
    var cnt = 0;
    for (var i = 0; i < prog.masteredWords.length; i++) {
      if (String(prog.masteredWords[i]).indexOf(prefix) === 0) cnt++;
    }
    return Math.min(cnt, t.words.length);
  }

  function isTopicDone(t) {
    if (!t) return false;
    if (prog.completedTopics.indexOf(t.id) >= 0) return true;
    return t.words.length > 0 && getTopicMasteredCount(t) >= t.words.length;
  }

  function toggleMastered(key, forceVal) {
    var has = prog.masteredWords.indexOf(key) >= 0;
    var next = typeof forceVal === "boolean" ? forceVal : !has;
    if (next && !has) prog.masteredWords.push(key);
    if (!next && has) prog.masteredWords = prog.masteredWords.filter(function (k) { return k !== key; });
    if (next) prog.reviewWords = prog.reviewWords.filter(function (k) { return k !== key; });
    var tid = key.split(":")[0];
    var t = getTopicById(tid);
    if (t && getTopicMasteredCount(t) >= t.words.length && prog.completedTopics.indexOf(tid) < 0) {
      prog.completedTopics.push(tid);
    }
    saveProgress();
  }

  function toggleReview(key, forceVal) {
    var has = prog.reviewWords.indexOf(key) >= 0;
    var next = typeof forceVal === "boolean" ? forceVal : !has;
    if (next && !has) prog.reviewWords.push(key);
    if (!next && has) prog.reviewWords = prog.reviewWords.filter(function (k) { return k !== key; });
    if (next) prog.masteredWords = prog.masteredWords.filter(function (k) { return k !== key; });
    saveProgress();
  }

  function speakText(text, isWord) {
    if (!text) return;
    if (window.KETVoice && typeof window.KETVoice.speak === "function") {
      try {
        window.KETVoice.speak(text, {
          accent: prog.accent,
          word: isWord ? text : "",
          rate: isWord ? 0.94 : 0.96
        });
        return;
      } catch (_e) {}
    }
    if (window.speechSynthesis && typeof SpeechSynthesisUtterance === "function") {
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = prog.accent || "en-US";
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
      } catch (_e2) {}
    }
  }

  function buildScheduleDays() {
    var phases = prog.plan.selectedPhases && prog.plan.selectedPhases.length ? prog.plan.selectedPhases : [1, 2, 3, 4];
    var picked = (DATA.topics || []).filter(function (t) { return phases.indexOf(t.phase) >= 0; });
    var perDay = Math.min(5, Math.max(1, Number(prog.plan.topicsPerDay) || 2));
    var days = [];
    var today = todayIso();
    for (var i = 0; i < picked.length; i += perDay) {
      var slice = picked.slice(i, i + perDay);
      var dayNum = days.length + 1;
      var iso = addDaysIso(prog.plan.startDate, dayNum - 1);
      var wordsTotal = slice.reduce(function (s, t) { return s + t.words.length; }, 0);
      var allDone = slice.length > 0 && slice.every(isTopicDone);
      days.push({
        dayNum: dayNum,
        iso: iso,
        dateLabel: formatShortDate(iso),
        isToday: iso === today,
        isPast: iso < today,
        allDone: allDone,
        wordsTotal: wordsTotal,
        topics: slice
      });
    }
    return days;
  }

  function getUnlockedReviewItems() {
    var items = [];
    prog.reviewWords.forEach(function (k) {
      var parts = String(k).split(":");
      var t = getTopicById(parts[0]);
      var idx = Number(parts[1]);
      if (!t || !isTopicUnlocked(t)) return;
      var w = t.words[idx];
      if (!w) return;
      items.push({ key: k, topic: t, idx: idx, word: w });
    });
    return items;
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
    }
    return copy;
  }

  function buildQuizSession(sourceItems, mode, title, topicId) {
    var pool = [];
    (DATA.topics || []).forEach(function (t) {
      if (isTopicUnlocked(t) || t.id === topicId) {
        t.words.forEach(function (w) { pool.push(w); });
      }
    });
    var picked = shuffle(sourceItems).slice(0, Math.min(12, sourceItems.length));
    var items = picked.map(function (it) {
      var w = it.word;
      var distractors = shuffle(pool.filter(function (p) { return p.w !== w.w && p.vi !== w.vi; })).slice(0, 3);
      var opts = shuffle([
        { label: w.vi, correct: true }
      ].concat(distractors.map(function (d) { return { label: d.vi, correct: false }; })));
      return {
        key: it.key,
        word: w,
        options: opts
      };
    });
    ui.quiz = {
      mode: mode, // "quiz" | "listen"
      topicId: topicId || "",
      sourceTitle: title || "Trắc nghiệm",
      items: items,
      idx: 0,
      score: 0,
      answered: false,
      selectedIdx: -1,
      wrongKeys: [],
      done: false
    };
  }

  function openTopic(topicId, mode) {
    var t = getTopicById(topicId);
    if (!t) return;
    if (!isTopicUnlocked(t)) {
      if (window.TOEICPaywall) {
        window.TOEICPaywall.openUpgradeModal({ topicNum: t.num, topicTitle: t.title });
      }
      return;
    }
    ui.activeTopicId = t.id;
    ui.studyMode = mode || "list";
    ui.fcIndex = 0;
    ui.fcFlipped = false;
    if (ui.studyMode === "quiz" || ui.studyMode === "listen") {
      var src = t.words.map(function (w, i) { return { key: wordKey(t.id, i), word: w }; });
      buildQuizSession(src, ui.studyMode, "Chủ đề #" + String(t.num).padStart(2, "0") + " · " + t.title, t.id);
    } else {
      ui.quiz = null;
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (ui.studyMode === "listen" && ui.quiz && ui.quiz.items[0]) {
      var firstWord = ui.quiz.items[0].word.w;
      setTimeout(function () {
        if (ui.studyMode === "listen" && ui.quiz) speakText(firstWord, true);
      }, 250);
    }
  }

  function toeicPriceVnd() { return window.TOEICPaywall ? window.TOEICPaywall.formatVnd(window.TOEICPaywall.getPrice ? window.TOEICPaywall.getPrice() : 60000) : "60.000đ"; }
  function toeicPriceShort() { return (window.TOEICPaywall && window.TOEICPaywall.formatShort) ? window.TOEICPaywall.formatShort(window.TOEICPaywall.getPrice ? window.TOEICPaywall.getPrice() : 60000) : "60k"; }

  function renderTopbar() {
    var unlocked = isFullVip();
    var reason = window.TOEICPaywall ? window.TOEICPaywall.getUnlockReason() : "locked";
    var statusBtn = unlocked
      ? '<span class="tr-badge vip" id="tr-vip-status">👑 ' + (reason === "ctv" ? "CTV · VIP Full" : reason === "admin" ? "Admin · VIP Full" : "Đã mở Full 40 chủ đề") + '</span>'
      : '<button type="button" class="tr-btn amber sm" id="btn-tr-upgrade">🔓 Mở Full 40 chủ đề (' + esc(toeicPriceShort()) + ')</button>';

    var adminSimBtn = (window.TOEICPaywall && (window.TOEICPaywall.isAdminReal() || window.TOEICPaywall.isCtvReal()))
      ? '<button type="button" class="tr-btn xs" id="btn-tr-sim-free">' + (window.TOEICPaywall.isSimulateFree() ? "👁 Đang thử Free" : "👁 Xem thử Free") + '</button>'
      : '';

    var examManifest = window.TOEICExamEngine ? window.TOEICExamEngine.getManifest() : { exams: [], targetTotal: 100 };
    return (
      '<header class="tr-topbar">' +
        '<div class="tr-brand">' +
          '<div class="tr-brand-ico" aria-hidden="true">🎯</div>' +
          '<div>' +
            '<h1>Lộ Trình TOEIC 0–300+ &amp; Đề IIG</h1>' +
            '<div class="tr-brand-sub">40 Chủ đề (' + getTotalWordCount().toLocaleString("vi-VN") + ' từ) · ' + examManifest.exams.length + '/' + examManifest.targetTotal + ' Đề thi chuẩn IIG · Free 2 bài &amp; 2 đề đầu</div>' +
          '</div>' +
        '</div>' +
        '<div class="tr-actions">' +
          '<a class="tr-btn sm" href="../index.html">← LMS Của NDT</a>' +
          statusBtn +
          adminSimBtn +
          '<button type="button" class="tr-btn xs" id="btn-tr-accent" title="Đổi giọng Anh-Mỹ / Anh-Anh">' + (prog.accent === "en-GB" ? "🇬🇧 UK" : "🇺🇸 US") + '</button>' +
          '<button type="button" class="tr-btn xs" id="btn-voice-studio">🎙 Giọng AI</button>' +
          '<button type="button" class="lms-theme-btn" data-lms-theme-toggle data-compact>🌙 Tối</button>' +
        '</div>' +
      '</header>'
    );
  }

  function renderKpis() {
    var totalWords = getTotalWordCount();
    var mastered = prog.masteredWords.length;
    var pct = totalWords ? Math.round((mastered / totalWords) * 100) : 0;
    var doneTopics = (DATA.topics || []).filter(isTopicDone).length;
    var reviewCnt = getUnlockedReviewItems().length;
    var days = buildScheduleDays();
    var doneDays = days.filter(function (d) { return d.allDone; }).length;
    return (
      '<section class="tr-kpi-grid" aria-label="Tiến độ TOEIC 0–300+">' +
        '<article class="tr-kpi"><div class="tr-kpi-lbl">Lộ trình của bạn</div><div class="tr-kpi-val">' + doneDays + '/' + days.length + ' ngày</div><div class="tr-kpi-sub">' + prog.plan.topicsPerDay + ' chủ đề/ngày · Bắt đầu ' + formatShortDate(prog.plan.startDate) + '</div></article>' +
        '<article class="tr-kpi"><div class="tr-kpi-lbl">Từ vựng đã thuộc</div><div class="tr-kpi-val">' + mastered.toLocaleString("vi-VN") + '/' + totalWords.toLocaleString("vi-VN") + '</div><div class="tr-kpi-sub">Đạt ' + pct + '% mục tiêu 300+</div></article>' +
        '<article class="tr-kpi"><div class="tr-kpi-lbl">Chủ đề hoàn thành</div><div class="tr-kpi-val">' + doneTopics + '/40</div><div class="tr-kpi-sub">' + (isFullVip() ? "Đã mở khóa đủ 40/40 bài" : "Miễn phí Chủ đề 1 & 2 · Full " + esc(toeicPriceShort())) + '</div></article>' +
        '<article class="tr-kpi"><div class="tr-kpi-lbl">Từ cần ôn lại</div><div class="tr-kpi-val">' + reviewCnt + '</div><div class="tr-kpi-sub">Tự gom từ sai &amp; đánh dấu</div></article>' +
      '</section>'
    );
  }

  function renderRoadmapTab() {
    var days = buildScheduleDays();
    var focusDay = days.find(function (d) { return d.isToday && !d.allDone; }) ||
      days.find(function (d) { return !d.allDone; }) ||
      days[0];
    var pChecks = (DATA.phases || []).map(function (ph) {
      var checked = prog.plan.selectedPhases.indexOf(ph.id) >= 0;
      return '<label><input type="checkbox" data-plan-phase="' + ph.id + '" ' + (checked ? "checked" : "") + ' /> GĐ ' + ph.id + ': ' + esc(ph.shortTitle) + ' (' + ph.range + ')</label>';
    }).join("");

    var todayHtml = "";
    if (focusDay) {
      var firstTopic = focusDay.topics.find(function (t) { return !isTopicDone(t); }) || focusDay.topics[0];
      todayHtml = (
        '<div class="tr-today-box">' +
          '<div>' +
            '<h3>' + (focusDay.isToday ? "🔥 Mục tiêu hôm nay — Ngày " + focusDay.dayNum : "📌 Bài học kế tiếp — Ngày " + focusDay.dayNum) + ' (' + esc(focusDay.dateLabel) + ')</h3>' +
            '<div class="tr-today-meta">' + focusDay.topics.map(function (t) { return "#" + String(t.num).padStart(2, "0") + " " + esc(t.title); }).join(" + ") + ' · <strong>' + focusDay.wordsTotal + ' từ</strong></div>' +
          '</div>' +
          (firstTopic ? '<button type="button" class="tr-btn primary" data-open-topic="' + esc(firstTopic.id) + '">' + (isTopicUnlocked(firstTopic) ? "▶ Học ngay Chủ đề #" + String(firstTopic.num).padStart(2, "0") : "🔓 Mở khóa Full (" + esc(toeicPriceShort()) + ")") + '</button>' : '') +
        '</div>'
      );
    }

    var daysHtml = days.map(function (d) {
      var statusBadge = d.allDone
        ? '<span class="tr-badge done">✓ Xong</span>'
        : d.isToday
          ? '<span class="tr-badge info">🔥 Hôm nay</span>'
          : '<span class="tr-day-date">' + esc(d.dateLabel) + '</span>';
      var tBtns = d.topics.map(function (t) {
        var unl = isTopicUnlocked(t);
        var mCnt = getTopicMasteredCount(t);
        var done = isTopicDone(t);
        var rightBadge = done
          ? '<span class="tr-badge done">✓ ' + mCnt + '/' + t.words.length + '</span>'
          : unl
            ? (t.num <= 2 && !isFullVip()
              ? '<span class="tr-badge free">🎁 FREE · ' + t.words.length + 't</span>'
              : '<span class="tr-badge info">' + mCnt + '/' + t.words.length + ' từ</span>')
            : '<span class="tr-badge lock">🔒 ' + esc(toeicPriceShort()) + '</span>';
        return (
          '<button type="button" class="tr-day-topic-btn ' + (unl ? "" : "locked") + '" data-open-topic="' + esc(t.id) + '">' +
            '<span class="tr-day-topic-name">#' + String(t.num).padStart(2, "0") + ' ' + esc(t.title) + '</span>' +
            '<span class="tr-day-topic-right">' + rightBadge + '</span>' +
          '</button>'
        );
      }).join("");
      return (
        '<article class="tr-day-card ' + (d.isToday ? "today " : "") + (d.allDone ? "done" : "") + '">' +
          '<div class="tr-day-head">' +
            '<span class="tr-day-title">Ngày ' + d.dayNum + ' · ' + d.wordsTotal + ' từ</span>' +
            statusBadge +
          '</div>' +
          '<div class="tr-day-topics">' + tBtns + '</div>' +
        '</article>'
      );
    }).join("");

    return (
      '<section class="tr-panel" id="tr-roadmap-builder">' +
        '<div class="tr-sec-head">' +
          '<h2>🗺 Tự Tạo Lộ Trình Học TOEIC 0–300+ Theo Ngày</h2>' +
          '<small style="color:var(--tr-muted);font-size:0.78rem;">Tự động chia ' + days.length + ' ngày học · Lưu đồng bộ Google</small>' +
        '</div>' +
        (ui.bannerMsg ? '<div class="tr-banner ok">' + esc(ui.bannerMsg) + '</div>' : '') +
        '<div class="tr-presets">' +
          '<button type="button" class="tr-btn sm ' + (prog.plan.preset === "14d" ? "active" : "") + '" data-plan-preset="14d">⚡ Cấp tốc ~14 ngày (3 bài/ngày)</button>' +
          '<button type="button" class="tr-btn sm ' + (prog.plan.preset === "20d" ? "active" : "") + '" data-plan-preset="20d">🎯 Tiêu chuẩn 20 ngày (2 bài/ngày)</button>' +
          '<button type="button" class="tr-btn sm ' + (prog.plan.preset === "40d" ? "active" : "") + '" data-plan-preset="40d">🌿 Nhẹ nhàng 40 ngày (1 bài/ngày)</button>' +
        '</div>' +
        '<div class="tr-builder-grid">' +
          '<div class="tr-field">' +
            '<label for="tr-plan-per-day">Số chủ đề mỗi ngày (1–5)</label>' +
            '<input type="number" id="tr-plan-per-day" class="tr-input" min="1" max="5" value="' + prog.plan.topicsPerDay + '" />' +
          '</div>' +
          '<div class="tr-field">' +
            '<label for="tr-plan-start">Ngày bắt đầu lộ trình</label>' +
            '<input type="date" id="tr-plan-start" class="tr-input" value="' + esc(prog.plan.startDate) + '" />' +
          '</div>' +
          '<div class="tr-field" style="justify-content:flex-end;">' +
            '<button type="button" class="tr-btn primary" id="btn-tr-apply-plan">✨ Tạo / Cập nhật lộ trình</button>' +
          '</div>' +
        '</div>' +
        '<div class="tr-phase-checks">' +
          '<strong>Chọn giai đoạn:</strong>' + pChecks +
        '</div>' +
        todayHtml +
        '<div class="tr-day-list" id="tr-day-list">' + daysHtml + '</div>' +
      '</section>'
    );
  }

  function renderTopicsTab() {
    var q = ui.search.trim().toLowerCase();
    var filtered = (DATA.topics || []).filter(function (t) {
      if (ui.phaseFilter && t.phase !== ui.phaseFilter) return false;
      if (!q) return true;
      if (t.title.toLowerCase().indexOf(q) >= 0) return true;
      if (isTopicUnlocked(t)) {
        return t.words.some(function (w) {
          return w.w.toLowerCase().indexOf(q) >= 0 || w.vi.toLowerCase().indexOf(q) >= 0;
        });
      }
      return false;
    });

    var phaseBtns = '<button type="button" class="tr-btn xs ' + (ui.phaseFilter === 0 ? "active" : "") + '" data-phase-filter="0">Tất cả (40)</button>' +
      (DATA.phases || []).map(function (ph) {
        return '<button type="button" class="tr-btn xs ' + (ui.phaseFilter === ph.id ? "active" : "") + '" data-phase-filter="' + ph.id + '">GĐ ' + ph.id + ' · ' + esc(ph.shortTitle) + '</button>';
      }).join("");

    var cards = filtered.map(function (t) {
      var unl = isTopicUnlocked(t);
      var mCnt = getTopicMasteredCount(t);
      var pct = t.words.length ? Math.round((mCnt / t.words.length) * 100) : 0;
      var best = prog.quizBest[t.id];
      var badge = unl
        ? (t.num <= 2 && !isFullVip() ? '<span class="tr-badge free">🎁 Học thử FREE</span>' : (isTopicDone(t) ? '<span class="tr-badge done">✓ Hoàn thành</span>' : '<span class="tr-badge info">Đã mở</span>'))
        : '<span class="tr-badge lock">🔒 Mở Full ' + esc(toeicPriceShort()) + '</span>';
      var btns = unl
        ? '<button type="button" class="tr-btn xs primary" data-open-topic="' + esc(t.id) + '" data-open-mode="list">📖 Học ' + t.words.length + ' từ</button>' +
          '<button type="button" class="tr-btn xs" data-open-topic="' + esc(t.id) + '" data-open-mode="flashcard">🃏 Flashcard</button>' +
          '<button type="button" class="tr-btn xs" data-open-topic="' + esc(t.id) + '" data-open-mode="quiz">✅ Quiz</button>' +
          '<button type="button" class="tr-btn xs" data-open-topic="' + esc(t.id) + '" data-open-mode="listen">🎧 Nghe</button>'
        : '<button type="button" class="tr-btn xs amber" data-open-topic="' + esc(t.id) + '">🔓 Mở khóa trọn bộ 40 chủ đề (' + esc(toeicPriceShort()) + ')</button>';
      return (
        '<article class="tr-topic-card ' + (unl ? "" : "locked") + '" data-topic-id="' + esc(t.id) + '">' +
          '<div class="tr-topic-top">' +
            '<div>' +
              '<span class="tr-topic-num">CHỦ ĐỀ #' + String(t.num).padStart(2, "0") + ' · GĐ ' + t.phase + '</span>' +
              '<h3 class="tr-topic-title">' + esc(t.title) + '</h3>' +
            '</div>' +
            badge +
          '</div>' +
          '<div class="tr-topic-meta">' + t.words.length + ' từ vựng · Đã thuộc ' + mCnt + '/' + t.words.length + ' (' + pct + '%)' + (best ? ' · Quiz cao nhất: <strong>' + best.pct + '%</strong>' : '') + '</div>' +
          '<div class="tr-prog"><div class="tr-prog-fill" style="width:' + pct + '%;"></div></div>' +
          '<div class="tr-topic-btns">' + btns + '</div>' +
        '</article>'
      );
    }).join("");

    return (
      '<section class="tr-panel">' +
        '<div class="tr-sec-head">' +
          '<h2>📚 Danh Sách 40 Chủ Đề TOEIC 0–300+ (' + filtered.length + ' chủ đề)</h2>' +
          (!isFullVip() ? '<button type="button" class="tr-btn amber sm" id="btn-tr-upgrade-2">🔓 Mở Full 40 chủ đề (' + esc(toeicPriceShort()) + ')</button>' : '') +
        '</div>' +
        '<div class="tr-tools">' +
          phaseBtns +
          '<input type="search" id="tr-topic-search" class="tr-input" value="' + esc(ui.search) + '" placeholder="Tìm tên chủ đề hoặc từ vựng..." />' +
        '</div>' +
        '<div class="tr-topic-grid">' + (cards || '<p style="color:var(--tr-muted);">Không tìm thấy chủ đề phù hợp.</p>') + '</div>' +
      '</section>'
    );
  }

  function renderReviewTab() {
    var items = getUnlockedReviewItems();
    if (!items.length) {
      return (
        '<section class="tr-panel" style="text-align:center;padding:2rem 1.2rem;">' +
          '<h2 style="font-family:var(--ff-display);margin-bottom:0.4rem;">✨ Kho từ cần ôn đang trống</h2>' +
          '<p style="color:var(--tr-muted);font-size:0.86rem;margin-bottom:1rem;">Khi học từ vựng hoặc làm Quiz, các từ bạn bấm <strong>Cần ôn</strong> hoặc trả lời sai sẽ tự động gom vào đây để ôn lại dứt điểm.</p>' +
          '<button type="button" class="tr-btn primary" data-open-topic="t01">▶ Vào học Chủ đề #01 (Miễn phí)</button>' +
        '</section>'
      );
    }
    var cards = items.map(function (it) {
      var w = it.word;
      return (
        '<article class="tr-word-card review">' +
          '<div class="tr-word-head">' +
            '<div><span class="tr-word-en">' + esc(w.w) + '</span><span class="tr-word-ipa">' + esc(w.ipa) + '</span></div>' +
            '<span class="tr-badge pos">' + esc(w.pos) + '</span>' +
          '</div>' +
          '<div class="tr-word-vi">' + esc(w.vi) + '</div>' +
          '<div class="tr-word-ex">' + esc(w.ex) + '<small>' + esc(w.exVi) + '</small></div>' +
          '<div class="tr-word-foot">' +
            '<small style="color:var(--tr-muted);">#' + String(it.topic.num).padStart(2, "0") + ' ' + esc(it.topic.title) + '</small>' +
            '<div style="display:flex;gap:0.35rem;">' +
              '<button type="button" class="tr-btn xs" data-speak-word="' + esc(w.w) + '">🔊 Nghe</button>' +
              '<button type="button" class="tr-btn xs green" data-mark-mastered="' + esc(it.key) + '">✓ Đã thuộc</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
    return (
      '<section class="tr-panel">' +
        '<div class="tr-sec-head">' +
          '<h2>🔁 Kho Ôn Tập Từ Chưa Thuộc (' + items.length + ' từ)</h2>' +
          '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;">' +
            '<button type="button" class="tr-btn primary sm" id="btn-review-quiz">✅ Làm Quiz sửa lỗi</button>' +
            '<button type="button" class="tr-btn sm" id="btn-review-listen">🎧 Luyện nghe từ yếu</button>' +
          '</div>' +
        '</div>' +
        '<div class="tr-word-grid">' + cards + '</div>' +
      '</section>'
    );
  }

  function renderOverviewTab() {
    var phaseCards = (DATA.phases || []).map(function (ph) {
      var pTopics = (DATA.topics || []).filter(function (t) { return t.phase === ph.id; });
      var wTotal = pTopics.reduce(function (s, t) { return s + t.words.length; }, 0);
      var wMastered = pTopics.reduce(function (s, t) { return s + getTopicMasteredCount(t); }, 0);
      var tDone = pTopics.filter(isTopicDone).length;
      var pct = wTotal ? Math.round((wMastered / wTotal) * 100) : 0;
      return (
        '<article class="tr-phase-card">' +
          '<div style="display:flex;justify-content:space-between;gap:0.5rem;align-items:center;margin-bottom:0.35rem;">' +
            '<span class="tr-badge info">Giai đoạn ' + ph.id + ' · ' + esc(ph.range) + '</span>' +
            '<strong>' + pct + '%</strong>' +
          '</div>' +
          '<h3>' + esc(ph.title) + '</h3>' +
          '<p style="font-size:0.8rem;color:var(--tr-muted);margin-bottom:0.6rem;">' + esc(ph.desc) + '</p>' +
          '<div class="tr-prog" style="margin-bottom:0.5rem;"><div class="tr-prog-fill" style="width:' + pct + '%;"></div></div>' +
          '<div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--tr-ink-soft);">' +
            '<span>' + tDone + '/' + pTopics.length + ' chủ đề xong</span>' +
            '<span>' + wMastered + '/' + wTotal + ' từ đã thuộc</span>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var upgradeCard = !isFullVip()
      ? '<div class="tr-banner warn" style="margin-top:1rem;"><span>🔒 Bạn đang học thử miễn phí <strong>Chủ đề 1 &amp; 2 (62 từ)</strong>. Mở khóa trọn bộ <strong>40 chủ đề (1.034 từ TOEIC 0–300+)</strong> chỉ <strong>' + esc(toeicPriceVnd()) + ' trọn đời</strong> qua VietQR.</span><button type="button" class="tr-btn amber sm" id="btn-tr-upgrade-3">🔓 Mở khóa ngay (' + esc(toeicPriceShort()) + ')</button></div>'
      : '';

    return (
      '<section class="tr-panel">' +
        '<div class="tr-sec-head"><h2>🏆 Tổng Quan 4 Giai Đoạn Chinh Phục TOEIC 0–300+</h2></div>' +
        '<div class="tr-phase-grid">' + phaseCards + '</div>' +
        upgradeCard +
      '</section>'
    );
  }

  function renderStudyView() {
    var t = getTopicById(ui.activeTopicId);
    if (!t) {
      ui.activeTopicId = "";
      return renderRoadmapTab();
    }
    var mCnt = getTopicMasteredCount(t);
    var pct = t.words.length ? Math.round((mCnt / t.words.length) * 100) : 0;
    var prevT = (DATA.topics || []).find(function (x) { return x.num === t.num - 1; });
    var nextT = (DATA.topics || []).find(function (x) { return x.num === t.num + 1; });

    var bodyHtml = "";
    if (ui.studyMode === "list") {
      bodyHtml = '<div class="tr-word-grid">' + t.words.map(function (w, idx) {
        var key = wordKey(t.id, idx);
        var isM = prog.masteredWords.indexOf(key) >= 0;
        var isR = prog.reviewWords.indexOf(key) >= 0;
        return (
          '<article class="tr-word-card ' + (isM ? "mastered" : isR ? "review" : "") + '">' +
            '<div class="tr-word-head">' +
              '<div><span class="tr-word-en">' + esc(w.w) + '</span><span class="tr-word-ipa">' + esc(w.ipa) + '</span></div>' +
              '<span class="tr-badge pos">' + esc(w.pos) + '</span>' +
            '</div>' +
            '<div class="tr-word-vi">' + esc(w.vi) + '</div>' +
            '<div class="tr-word-ex">' + esc(w.ex) + '<small>' + esc(w.exVi) + '</small></div>' +
            (w.tip ? '<div class="tr-word-tip">💡 ' + esc(w.tip) + '</div>' : '') +
            '<div class="tr-word-foot">' +
              '<div style="display:flex;gap:0.35rem;">' +
                '<button type="button" class="tr-btn xs" data-speak-word="' + esc(w.w) + '">🔊 Từ</button>' +
                '<button type="button" class="tr-btn xs" data-speak-ex="' + esc(w.ex) + '">🔉 Câu</button>' +
              '</div>' +
              '<div style="display:flex;gap:0.35rem;">' +
                '<button type="button" class="tr-btn xs ' + (isM ? "green" : "") + '" data-toggle-m="' + esc(key) + '">' + (isM ? "✓ Đã thuộc" : "Đã thuộc") + '</button>' +
                '<button type="button" class="tr-btn xs ' + (isR ? "amber" : "") + '" data-toggle-r="' + esc(key) + '">' + (isR ? "🔁 Đang ôn" : "Cần ôn") + '</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join("") + '</div>';
    } else if (ui.studyMode === "flashcard") {
      var idx = Math.max(0, Math.min(t.words.length - 1, ui.fcIndex));
      ui.fcIndex = idx;
      var w = t.words[idx];
      var fkey = wordKey(t.id, idx);
      var isMaster = prog.masteredWords.indexOf(fkey) >= 0;
      bodyHtml = (
        '<div class="tr-fc-wrap">' +
          '<div style="font-size:0.82rem;color:var(--tr-muted);font-weight:700;">Thẻ ' + (idx + 1) + ' / ' + t.words.length + (isMaster ? ' · <span style="color:var(--tr-green);">✓ Đã thuộc</span>' : '') + '</div>' +
          '<div class="tr-fc-card" id="tr-fc-card" role="button" tabindex="0" aria-label="Bấm để lật thẻ Flashcard">' +
            (!ui.fcFlipped
              ? '<span class="tr-badge pos">' + esc(w.pos) + '</span>' +
                '<div class="tr-fc-word">' + esc(w.w) + '</div>' +
                '<div class="tr-fc-ipa">' + esc(w.ipa) + '</div>' +
                '<small style="color:var(--tr-muted);margin-top:0.4rem;">Bấm vào thẻ (hoặc phím Space) để xem nghĩa tiếng Việt</small>'
              : '<div class="tr-fc-meaning">' + esc(w.vi) + '</div>' +
                '<div style="font-weight:700;color:var(--tr-accent);">' + esc(w.w) + ' <span class="tr-word-ipa">' + esc(w.ipa) + '</span></div>' +
                '<div class="tr-word-ex" style="width:100%;max-width:480px;text-align:left;">' + esc(w.ex) + '<small>' + esc(w.exVi) + '</small></div>' +
                (w.tip ? '<div class="tr-word-tip">💡 ' + esc(w.tip) + '</div>' : '')) +
          '</div>' +
          '<div class="tr-fc-controls">' +
            '<button type="button" class="tr-btn sm" id="btn-fc-prev">← Trước</button>' +
            '<button type="button" class="tr-btn sm" id="btn-fc-speak">🔊 Nghe (P)</button>' +
            '<button type="button" class="tr-btn sm amber" id="btn-fc-review">🔁 Cần ôn (1)</button>' +
            '<button type="button" class="tr-btn sm green" id="btn-fc-known">✓ Đã thuộc (2)</button>' +
            '<button type="button" class="tr-btn sm primary" id="btn-fc-next">Tiếp →</button>' +
          '</div>' +
          '<div class="tr-fc-hint">Phím tắt: <code>Space</code> lật thẻ · <code>← / →</code> chuyển thẻ · <code>P</code> phát âm · <code>1</code> Cần ôn · <code>2</code> Đã thuộc</div>' +
        '</div>'
      );
    } else if ((ui.studyMode === "quiz" || ui.studyMode === "listen") && ui.quiz) {
      var qz = ui.quiz;
      if (qz.done) {
        var scorePct = qz.items.length ? Math.round((qz.score / qz.items.length) * 100) : 0;
        bodyHtml = (
          '<div class="tr-quiz-box" style="text-align:center;padding:1.2rem 0;">' +
            '<h3 style="font-family:var(--ff-display);font-size:1.45rem;margin-bottom:0.4rem;">' + (scorePct >= 80 ? "🎉 Xuất sắc!" : "💪 Cố lên nào!") + ' ' + qz.score + '/' + qz.items.length + ' (' + scorePct + '%)</h3>' +
            '<p style="color:var(--tr-muted);font-size:0.86rem;margin-bottom:1rem;">' + (scorePct >= 80 ? "Bạn đã đạt chuẩn hoàn thành bài này. Các câu sai (nếu có) đã tự động lưu vào mục Ôn từ yếu." : "Các từ làm sai đã được lưu vào Kho Ôn từ yếu để bạn ôn lại ngay.") + '</p>' +
            '<div style="display:flex;gap:0.55rem;justify-content:center;flex-wrap:wrap;">' +
              '<button type="button" class="tr-btn primary" id="btn-qz-retry">↻ Làm lại bài này</button>' +
              '<button type="button" class="tr-btn" data-study-mode="list">📖 Xem lại bảng từ</button>' +
              '<button type="button" class="tr-btn amber" id="btn-qz-back">← Quay lại lộ trình</button>' +
            '</div>' +
          '</div>'
        );
      } else {
        var cur = qz.items[qz.idx];
        var isListen = qz.mode === "listen";
        var optsHtml = cur.options.map(function (opt, oi) {
          var cls = "";
          if (qz.answered) {
            if (opt.correct) cls = "correct";
            else if (oi === qz.selectedIdx) cls = "wrong";
          }
          return '<button type="button" class="tr-qopt ' + cls + '" data-qopt="' + oi + '" ' + (qz.answered ? "disabled" : "") + '>' + (oi + 1) + '. ' + esc(opt.label) + '</button>';
        }).join("");
        var fbHtml = qz.answered
          ? '<div class="tr-banner ' + (cur.options[qz.selectedIdx] && cur.options[qz.selectedIdx].correct ? "ok" : "err") + '">' +
              '<span><strong>' + esc(cur.word.w) + '</strong> (' + esc(cur.word.ipa) + ') = <strong>' + esc(cur.word.vi) + '</strong><br>' + esc(cur.word.ex) + ' — <em>' + esc(cur.word.exVi) + '</em></span>' +
              '<button type="button" class="tr-btn primary sm" id="btn-qz-next">' + (qz.idx + 1 < qz.items.length ? "Câu tiếp →" : "Xem kết quả ✓") + '</button>' +
            '</div>'
          : '';
        bodyHtml = (
          '<div class="tr-quiz-box">' +
            '<div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--tr-muted);font-weight:700;margin-bottom:0.5rem;">' +
              '<span>Câu ' + (qz.idx + 1) + ' / ' + qz.items.length + ' · ' + esc(qz.sourceTitle) + '</span>' +
              '<span>Đúng: ' + qz.score + '</span>' +
            '</div>' +
            '<div class="tr-quiz-prompt">' +
              (isListen
                ? '<div style="margin-bottom:0.5rem;font-size:0.84rem;color:var(--tr-muted);">Nghe phát âm và chọn nghĩa tiếng Việt đúng:</div>' +
                  '<button type="button" class="tr-btn primary" id="btn-qz-listen-play">🔊 Nghe lại từ này</button>' +
                  (qz.answered ? '<div class="tr-quiz-word" style="margin-top:0.55rem;">' + esc(cur.word.w) + ' <span class="tr-word-ipa">' + esc(cur.word.ipa) + '</span></div>' : '')
                : '<span class="tr-badge pos">' + esc(cur.word.pos) + '</span>' +
                  '<div class="tr-quiz-word" style="margin:0.35rem 0;">' + esc(cur.word.w) + '</div>' +
                  '<div class="tr-word-ipa">' + esc(cur.word.ipa) + '</div>' +
                  '<button type="button" class="tr-btn xs" id="btn-qz-listen-play" style="margin-top:0.45rem;">🔊 Nghe phát âm</button>') +
            '</div>' +
            '<div class="tr-quiz-opts">' + optsHtml + '</div>' +
            fbHtml +
          '</div>'
        );
      }
    }

    return (
      '<section class="tr-panel" id="tr-study-panel">' +
        '<div class="tr-study-head">' +
          '<div>' +
            '<button type="button" class="tr-btn xs" id="btn-study-back" style="margin-bottom:0.45rem;">← Quay lại lộ trình</button>' +
            '<h2 style="font-family:var(--ff-display);font-size:1.22rem;">Chủ đề #' + String(t.num).padStart(2, "0") + ' · ' + esc(t.title) + '</h2>' +
            '<div style="font-size:0.78rem;color:var(--tr-muted);">Giai đoạn ' + t.phase + ' · ' + t.words.length + ' từ · Đã thuộc ' + mCnt + '/' + t.words.length + ' (' + pct + '%)</div>' +
          '</div>' +
          '<button type="button" class="tr-btn sm ' + (isTopicDone(t) ? "green" : "") + '" id="btn-mark-topic-done">' + (isTopicDone(t) ? "✓ Đã hoàn thành bài này" : "☑ Đánh dấu hoàn thành bài") + '</button>' +
        '</div>' +
        '<div class="tr-prog" style="margin-bottom:0.85rem;"><div class="tr-prog-fill" style="width:' + pct + '%;"></div></div>' +
        '<div class="tr-mode-bar">' +
          '<button type="button" class="tr-btn sm ' + (ui.studyMode === "list" ? "active" : "") + '" data-study-mode="list">📖 Bảng từ (' + t.words.length + ')</button>' +
          '<button type="button" class="tr-btn sm ' + (ui.studyMode === "flashcard" ? "active" : "") + '" data-study-mode="flashcard">🃏 Flashcard</button>' +
          '<button type="button" class="tr-btn sm ' + (ui.studyMode === "quiz" ? "active" : "") + '" data-study-mode="quiz">✅ Trắc nghiệm</button>' +
          '<button type="button" class="tr-btn sm ' + (ui.studyMode === "listen" ? "active" : "") + '" data-study-mode="listen">🎧 Nghe chọn nghĩa</button>' +
        '</div>' +
        bodyHtml +
        '<div class="tr-foot-nav">' +
          (prevT ? '<button type="button" class="tr-btn sm" data-open-topic="' + esc(prevT.id) + '">← #' + String(prevT.num).padStart(2, "0") + ' ' + esc(prevT.title) + '</button>' : '<span></span>') +
          (nextT ? '<button type="button" class="tr-btn sm primary" data-open-topic="' + esc(nextT.id) + '">' + (isTopicUnlocked(nextT) ? '#' + String(nextT.num).padStart(2, "0") + ' ' + esc(nextT.title) + ' →' : '🔒 Mở khóa #' + String(nextT.num).padStart(2, "0") + ' (' + esc(toeicPriceShort()) + ')') + '</button>' : '') +
        '</div>' +
      '</section>'
    );
  }

  function render() {
    var root = document.getElementById("toeic-root");
    if (!root) return;
    var examEngine = window.TOEICExamEngine || null;
    var inExam = Boolean(examEngine && examEngine.isSessionActive());
    var examManifest = examEngine ? examEngine.getManifest() : { exams: [], targetTotal: 100 };

    var mainContent = inExam
      ? examEngine.renderRunner()
      : ui.activeTopicId
        ? renderStudyView()
        : (ui.tab === "exams" && examEngine
          ? examEngine.renderCatalog(prog)
          : ui.tab === "topics" ? renderTopicsTab()
          : ui.tab === "review" ? renderReviewTab()
          : ui.tab === "overview" ? renderOverviewTab()
          : renderRoadmapTab());

    var reviewCount = getUnlockedReviewItems().length;
    var tabsHtml = (!ui.activeTopicId && !inExam)
      ? '<nav class="tr-tabs" role="tablist" aria-label="Điều hướng Lộ trình TOEIC">' +
          '<button type="button" class="tr-tab ' + (ui.tab === "roadmap" ? "active" : "") + '" data-tab="roadmap" role="tab" aria-selected="' + (ui.tab === "roadmap") + '">🗺 Lộ trình của tôi</button>' +
          '<button type="button" class="tr-tab ' + (ui.tab === "exams" ? "active" : "") + '" data-tab="exams" role="tab" aria-selected="' + (ui.tab === "exams") + '">📝 Đề thi mẫu IIG (' + examManifest.exams.length + '/' + examManifest.targetTotal + ')</button>' +
          '<button type="button" class="tr-tab ' + (ui.tab === "topics" ? "active" : "") + '" data-tab="topics" role="tab" aria-selected="' + (ui.tab === "topics") + '">📚 40 Chủ đề</button>' +
          '<button type="button" class="tr-tab ' + (ui.tab === "review" ? "active" : "") + '" data-tab="review" role="tab" aria-selected="' + (ui.tab === "review") + '">🔁 Ôn từ yếu' + (reviewCount ? ' (' + reviewCount + ')' : '') + '</button>' +
          '<button type="button" class="tr-tab ' + (ui.tab === "overview" ? "active" : "") + '" data-tab="overview" role="tab" aria-selected="' + (ui.tab === "overview") + '">🏆 4 Giai đoạn</button>' +
        '</nav>'
      : '';

    root.innerHTML =
      renderTopbar() +
      '<main id="toeic-main">' +
        (inExam ? '' : renderKpis()) +
        tabsHtml +
        mainContent +
      '</main>';

    bindEvents(root);
    if (examEngine) examEngine.bindEvents(root);
    if (window.LMSTheme && typeof window.LMSTheme.syncButtons === "function") {
      window.LMSTheme.syncButtons();
    }
    if (window.KETVoice && typeof window.KETVoice.bindTriggerButton === "function") {
      window.KETVoice.bindTriggerButton();
    }
  }

  function answerQuiz(optIdx) {
    var qz = ui.quiz;
    if (!qz || qz.done || qz.answered) return;
    var cur = qz.items[qz.idx];
    if (!cur || !cur.options[optIdx]) return;
    qz.answered = true;
    qz.selectedIdx = optIdx;
    if (cur.options[optIdx].correct) {
      qz.score += 1;
      toggleMastered(cur.key, true);
    } else {
      qz.wrongKeys.push(cur.key);
      toggleReview(cur.key, true);
    }
    render();
  }

  function nextQuizStep() {
    var qz = ui.quiz;
    if (!qz || qz.done) return;
    if (qz.idx + 1 < qz.items.length) {
      qz.idx += 1;
      qz.answered = false;
      qz.selectedIdx = -1;
      render();
      if (qz.mode === "listen" && qz.items[qz.idx]) {
        var nextWord = qz.items[qz.idx].word.w;
        setTimeout(function () {
          if (ui.quiz && ui.quiz === qz && !qz.done) speakText(nextWord, true);
        }, 200);
      }
      return;
    }
    qz.done = true;
    var pct = qz.items.length ? Math.round((qz.score / qz.items.length) * 100) : 0;
    if (qz.topicId) {
      var prev = prog.quizBest[qz.topicId];
      if (!prev || pct >= (Number(prev.pct) || 0)) {
        prog.quizBest[qz.topicId] = { pct: pct, ok: qz.score, total: qz.items.length, ts: Date.now() };
      }
      if (pct >= 80 && prog.completedTopics.indexOf(qz.topicId) < 0) {
        prog.completedTopics.push(qz.topicId);
      }
    }
    prog.history.push({ topicId: qz.topicId || "review", mode: qz.mode, pct: pct, ok: qz.score, total: qz.items.length, ts: Date.now() });
    if (prog.history.length > 60) prog.history = prog.history.slice(-60);
    saveProgress();
    render();
  }

  function bindEvents(root) {
    ["btn-tr-upgrade", "btn-tr-upgrade-2", "btn-tr-upgrade-3"].forEach(function (id) {
      var el = root.querySelector("#" + id);
      if (el) el.addEventListener("click", function () {
        if (window.TOEICPaywall) window.TOEICPaywall.openUpgradeModal({});
      });
    });

    var simBtn = root.querySelector("#btn-tr-sim-free");
    if (simBtn) {
      simBtn.addEventListener("click", function () {
        if (window.TOEICPaywall) window.TOEICPaywall.setSimulateFree(!window.TOEICPaywall.isSimulateFree());
      });
    }

    var accBtn = root.querySelector("#btn-tr-accent");
    if (accBtn) {
      accBtn.addEventListener("click", function () {
        prog.accent = prog.accent === "en-GB" ? "en-US" : "en-GB";
        if (window.KETVoice && typeof window.KETVoice.setAccent === "function") {
          window.KETVoice.setAccent(prog.accent);
        }
        saveProgress();
        render();
      });
    }

    root.querySelectorAll("[data-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        ui.tab = b.getAttribute("data-tab");
        ui.activeTopicId = "";
        ui.bannerMsg = "";
        render();
      });
    });

    root.querySelectorAll("[data-plan-preset]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = b.getAttribute("data-plan-preset");
        prog.plan.preset = p;
        prog.plan.topicsPerDay = p === "14d" ? 3 : p === "40d" ? 1 : 2;
        prog.plan.createdAt = Date.now();
        ui.bannerMsg = "✓ Đã cập nhật lộ trình " + (p === "14d" ? "Cấp tốc 14 ngày (3 chủ đề/ngày)" : p === "40d" ? "Nhẹ nhàng 40 ngày (1 chủ đề/ngày)" : "Tiêu chuẩn 20 ngày (2 chủ đề/ngày)") + "!";
        saveProgress();
        render();
      });
    });

    var applyPlanBtn = root.querySelector("#btn-tr-apply-plan");
    if (applyPlanBtn) {
      applyPlanBtn.addEventListener("click", function () {
        var perDayEl = root.querySelector("#tr-plan-per-day");
        var startEl = root.querySelector("#tr-plan-start");
        var phases = Array.from(root.querySelectorAll("[data-plan-phase]:checked")).map(function (c) { return Number(c.getAttribute("data-plan-phase")); });
        if (!phases.length) phases = [1, 2, 3, 4];
        var perDay = Math.min(5, Math.max(1, Number(perDayEl && perDayEl.value) || 2));
        var startDate = (startEl && /^\d{4}-\d{2}-\d{2}$/.test(startEl.value)) ? startEl.value : todayIso();
        prog.plan = {
          preset: perDay === 3 ? "14d" : perDay === 2 ? "20d" : perDay === 1 ? "40d" : "custom",
          topicsPerDay: perDay,
          startDate: startDate,
          selectedPhases: phases,
          createdAt: Date.now()
        };
        ui.bannerMsg = "✓ Đã tạo xong lộ trình mới (" + perDay + " chủ đề/ngày, bắt đầu " + formatShortDate(startDate) + ")!";
        saveProgress();
        render();
      });
    }

    root.querySelectorAll("[data-phase-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        ui.phaseFilter = Number(b.getAttribute("data-phase-filter")) || 0;
        render();
      });
    });

    var searchInp = root.querySelector("#tr-topic-search");
    if (searchInp) {
      searchInp.addEventListener("input", function () {
        ui.search = searchInp.value;
        render();
        var nextInp = document.getElementById("tr-topic-search");
        if (nextInp) {
          nextInp.focus();
          nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length);
        }
      });
    }

    root.querySelectorAll("[data-open-topic]").forEach(function (b) {
      b.addEventListener("click", function () {
        openTopic(b.getAttribute("data-open-topic"), b.getAttribute("data-open-mode") || "list");
      });
    });

    var backBtn = root.querySelector("#btn-study-back");
    if (backBtn) backBtn.addEventListener("click", function () { ui.activeTopicId = ""; ui.quiz = null; render(); });

    var markDoneBtn = root.querySelector("#btn-mark-topic-done");
    if (markDoneBtn && ui.activeTopicId) {
      markDoneBtn.addEventListener("click", function () {
        var tid = ui.activeTopicId;
        var idx = prog.completedTopics.indexOf(tid);
        if (idx >= 0) prog.completedTopics.splice(idx, 1);
        else prog.completedTopics.push(tid);
        saveProgress();
        render();
      });
    }

    root.querySelectorAll("[data-study-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        openTopic(ui.activeTopicId, b.getAttribute("data-study-mode"));
      });
    });

    root.querySelectorAll("[data-speak-word]").forEach(function (b) {
      b.addEventListener("click", function () { speakText(b.getAttribute("data-speak-word"), true); });
    });
    root.querySelectorAll("[data-speak-ex]").forEach(function (b) {
      b.addEventListener("click", function () { speakText(b.getAttribute("data-speak-ex"), false); });
    });
    root.querySelectorAll("[data-toggle-m]").forEach(function (b) {
      b.addEventListener("click", function () { toggleMastered(b.getAttribute("data-toggle-m")); render(); });
    });
    root.querySelectorAll("[data-toggle-r]").forEach(function (b) {
      b.addEventListener("click", function () { toggleReview(b.getAttribute("data-toggle-r")); render(); });
    });
    root.querySelectorAll("[data-mark-mastered]").forEach(function (b) {
      b.addEventListener("click", function () { toggleMastered(b.getAttribute("data-mark-mastered"), true); render(); });
    });

    var revQuiz = root.querySelector("#btn-review-quiz");
    if (revQuiz) {
      revQuiz.addEventListener("click", function () {
        var items = getUnlockedReviewItems();
        if (!items.length) return;
        ui.activeTopicId = items[0].topic.id;
        ui.studyMode = "quiz";
        buildQuizSession(items, "quiz", "Ôn từ yếu (" + items.length + " từ)", "");
        render();
      });
    }
    var revListen = root.querySelector("#btn-review-listen");
    if (revListen) {
      revListen.addEventListener("click", function () {
        var items = getUnlockedReviewItems();
        if (!items.length) return;
        ui.activeTopicId = items[0].topic.id;
        ui.studyMode = "listen";
        buildQuizSession(items, "listen", "Nghe ôn từ yếu", "");
        render();
        if (ui.quiz && ui.quiz.items[0]) {
          var revWord = ui.quiz.items[0].word.w;
          setTimeout(function () {
            if (ui.studyMode === "listen" && ui.quiz) speakText(revWord, true);
          }, 220);
        }
      });
    }

    var fcCard = root.querySelector("#tr-fc-card");
    if (fcCard) {
      var flip = function () { ui.fcFlipped = !ui.fcFlipped; render(); };
      fcCard.addEventListener("click", flip);
      fcCard.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
      });
    }
    var fcPrev = root.querySelector("#btn-fc-prev");
    if (fcPrev) fcPrev.addEventListener("click", function () { ui.fcIndex = Math.max(0, ui.fcIndex - 1); ui.fcFlipped = false; render(); });
    var fcNext = root.querySelector("#btn-fc-next");
    if (fcNext) fcNext.addEventListener("click", function () {
      var t = getTopicById(ui.activeTopicId);
      if (!t) return;
      ui.fcIndex = (ui.fcIndex + 1) % t.words.length;
      ui.fcFlipped = false;
      render();
    });
    var fcSpeak = root.querySelector("#btn-fc-speak");
    if (fcSpeak) fcSpeak.addEventListener("click", function () {
      var t = getTopicById(ui.activeTopicId);
      if (t && t.words[ui.fcIndex]) speakText(t.words[ui.fcIndex].w, true);
    });
    var fcKnown = root.querySelector("#btn-fc-known");
    if (fcKnown) fcKnown.addEventListener("click", function () {
      var t = getTopicById(ui.activeTopicId);
      if (!t) return;
      toggleMastered(wordKey(t.id, ui.fcIndex), true);
      ui.fcIndex = (ui.fcIndex + 1) % t.words.length;
      ui.fcFlipped = false;
      render();
    });
    var fcRev = root.querySelector("#btn-fc-review");
    if (fcRev) fcRev.addEventListener("click", function () {
      var t = getTopicById(ui.activeTopicId);
      if (!t) return;
      toggleReview(wordKey(t.id, ui.fcIndex), true);
      ui.fcIndex = (ui.fcIndex + 1) % t.words.length;
      ui.fcFlipped = false;
      render();
    });

    root.querySelectorAll("[data-qopt]").forEach(function (b) {
      b.addEventListener("click", function () { answerQuiz(Number(b.getAttribute("data-qopt"))); });
    });
    var qzNext = root.querySelector("#btn-qz-next");
    if (qzNext) qzNext.addEventListener("click", nextQuizStep);
    var qzRetry = root.querySelector("#btn-qz-retry");
    if (qzRetry) qzRetry.addEventListener("click", function () { openTopic(ui.activeTopicId, ui.studyMode); });
    var qzBack = root.querySelector("#btn-qz-back");
    if (qzBack) qzBack.addEventListener("click", function () { ui.activeTopicId = ""; ui.quiz = null; render(); });
    var qzListen = root.querySelector("#btn-qz-listen-play");
    if (qzListen) qzListen.addEventListener("click", function () {
      if (ui.quiz && ui.quiz.items[ui.quiz.idx]) speakText(ui.quiz.items[ui.quiz.idx].word.w, true);
    });
  }

  document.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (document.getElementById("toeic-paywall-modal")) return;
    if (ui.activeTopicId && ui.studyMode === "flashcard") {
      var t = getTopicById(ui.activeTopicId);
      if (!t) return;
      if (e.key === " ") { e.preventDefault(); ui.fcFlipped = !ui.fcFlipped; render(); }
      else if (e.key === "ArrowRight") { ui.fcIndex = (ui.fcIndex + 1) % t.words.length; ui.fcFlipped = false; render(); }
      else if (e.key === "ArrowLeft") { ui.fcIndex = Math.max(0, ui.fcIndex - 1); ui.fcFlipped = false; render(); }
      else if (e.key.toLowerCase() === "p") { if (t.words[ui.fcIndex]) speakText(t.words[ui.fcIndex].w, true); }
      else if (e.key === "1") { toggleReview(wordKey(t.id, ui.fcIndex), true); ui.fcIndex = (ui.fcIndex + 1) % t.words.length; ui.fcFlipped = false; render(); }
      else if (e.key === "2") { toggleMastered(wordKey(t.id, ui.fcIndex), true); ui.fcIndex = (ui.fcIndex + 1) % t.words.length; ui.fcFlipped = false; render(); }
    } else if (ui.activeTopicId && (ui.studyMode === "quiz" || ui.studyMode === "listen") && ui.quiz && !ui.quiz.done) {
      if (!ui.quiz.answered && ["1", "2", "3", "4"].indexOf(e.key) >= 0) {
        answerQuiz(Number(e.key) - 1);
      } else if (ui.quiz.answered && e.key === "Enter") {
        nextQuizStep();
      }
    }
  });

  if (window.TOEICExamEngine && typeof window.TOEICExamEngine.configure === "function") {
    window.TOEICExamEngine.configure({
      render: render,
      save: saveProgress,
      openTopic: function (tid) { openTopic(tid, "list"); },
      getProg: function () { return prog; }
    });
  }

  if (window.TOEICPaywall && typeof window.TOEICPaywall.onChange === "function") {
    window.TOEICPaywall.onChange(render);
  }
  document.addEventListener("ket-auth-synced", function () {
    prog = loadProgress();
    render();
  });

  window.TOEICApp = {
    getData: function () { return DATA; },
    getProgress: function () { return prog; },
    openTopic: openTopic,
    render: render
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
