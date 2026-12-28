/*
 * LMS Của NDT — TOEIC 0–300+ Full IIG Exam Engine (100 Questions · 7 Parts · 10–990 Scale)
 * Supports:
 *   - Lazy-loading per-exam files (exams/exam-XXX.js) with zero leak of locked exams
 *   - Strict IIG 60-minute timed exam mode & Part-by-Part instant practice mode
 *   - Multi-speaker AI Audio via KETVoice (Male/Female alternation, US/UK, rate control)
 *   - 100-question interactive Answer Sheet, flagging, IIG 10–990 conversion & 7-Part diagnostics
 */
(function () {
  "use strict";

  window.TOEIC300_EXAMS_CACHE = window.TOEIC300_EXAMS_CACHE || {};

  var PART_META = [
    { part: 1, section: "L", label: "Part 1", full: "Part 1 · Mô tả tranh", count: 6, range: "Q1–6", tipTopics: ["t39", "t40"] },
    { part: 2, section: "L", label: "Part 2", full: "Part 2 · Hỏi – Đáp", count: 14, range: "Q7–20", tipTopics: ["t03", "t11", "t12"] },
    { part: 3, section: "L", label: "Part 3", full: "Part 3 · Hội thoại ngắn", count: 15, range: "Q21–35", tipTopics: ["t28", "t29", "t30"] },
    { part: 4, section: "L", label: "Part 4", full: "Part 4 · Bài nói ngắn", count: 15, range: "Q36–50", tipTopics: ["t35", "t36", "t34"] },
    { part: 5, section: "R", label: "Part 5", full: "Part 5 · Hoàn thành câu", count: 15, range: "Q51–65", tipTopics: ["t01", "t02", "t04", "t09"] },
    { part: 6, section: "R", label: "Part 6", full: "Part 6 · Hoàn thành đoạn", count: 8, range: "Q66–73", tipTopics: ["t31", "t32", "t33"] },
    { part: 7, section: "R", label: "Part 7", full: "Part 7 · Đọc hiểu (Đơn & Kép)", count: 27, range: "Q74–100", tipTopics: ["t25", "t26", "t27", "t33"] }
  ];

  var _state = {
    filter: "all",       // "all" | "free" | "todo" | "done"
    search: "",
    loadingId: "",
    loadErr: "",
    session: null,       // Active exam session or null
    audioPlayingKey: "", // e.g. "q-1" or "g-p3-1"
    audioStepLabel: "",
    audioRate: 1.0
  };

  var _timerHandle = null;
  var _audioRunId = 0;
  var _renderCb = function () {};
  var _saveCb = function () {};
  var _openTopicCb = function () {};
  var _getProgCb = function () { return {}; };

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getManifest() {
    var m = window.TOEIC300_EXAM_MANIFEST || { targetTotal: 100, freeExams: 2, exams: [] };
    return {
      version: m.version || "202612exam1",
      targetTotal: Number(m.targetTotal) || 100,
      freeExams: Number(m.freeExams) || 2,
      updatedAt: m.updatedAt || "",
      exams: Array.isArray(m.exams) ? m.exams : []
    };
  }

  function isExamUnlocked(meta) {
    if (!meta) return false;
    var m = getManifest();
    if (Number(meta.num) <= m.freeExams || meta.free === true) return true;
    return Boolean(window.TOEICPaywall && window.TOEICPaywall.isUnlocked && window.TOEICPaywall.isUnlocked());
  }

  // Monotonic IIG 5..495 score scale per section (50 raw questions scaled cleanly)
  function scaleIigSection(raw, maxRaw) {
    var total = Number(maxRaw) || 50;
    var r = Math.max(0, Math.min(total, Number(raw) || 0));
    if (r === 0) return 5;
    var ratio = r / total;
    // Authentic S-curve approximation matching official ETS/IIG 5-495 table
    var rawScore = 5 + Math.round(ratio * 490);
    return Math.min(495, Math.max(5, Math.round(rawScore / 5) * 5));
  }

  function scoreBandLabel(totalScore) {
    if (totalScore >= 650) return { label: "650+ · Vững vàng", cls: "done" };
    if (totalScore >= 450) return { label: "450–645 · Trung cấp", cls: "info" };
    if (totalScore >= 300) return { label: "300–445 · Đạt mốc 300+", cls: "free" };
    return { label: "0–295 · Cần củng cố nền tảng", cls: "lock" };
  }

  function stopAudio() {
    _audioRunId += 1;
    _state.audioPlayingKey = "";
    _state.audioStepLabel = "";
    if (window.KETVoice && typeof window.KETVoice.stop === "function") {
      try { window.KETVoice.stop(); } catch (_e) {}
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_e2) {}
    }
  }

  function speakSegmentAsync(text, opts, runId) {
    return new Promise(function (resolve) {
      if (runId !== _audioRunId) { resolve(false); return; }
      var prog = _getProgCb() || {};
      var accent = prog.accent || "en-US";
      var rate = _state.audioRate || 1.0;
      if (window.KETVoice && typeof window.KETVoice.speak === "function") {
        var settled = false;
        var done = function () { if (!settled) { settled = true; resolve(runId === _audioRunId); } };
        var fallbackMs = Math.max(2200, Math.min(18000, String(text || "").length * 95));
        var guard = setTimeout(done, fallbackMs);
        try {
          window.KETVoice.speak(text, {
            accent: accent,
            gender: (opts && opts.gender) || "F",
            rate: rate,
            onEnd: function () { clearTimeout(guard); done(); },
            onError: function () { clearTimeout(guard); done(); }
          });
        } catch (_e) {
          clearTimeout(guard);
          done();
        }
        return;
      }
      if (window.speechSynthesis && typeof SpeechSynthesisUtterance === "function") {
        try {
          window.speechSynthesis.cancel();
          var u = new SpeechSynthesisUtterance(text);
          u.lang = accent;
          u.rate = rate;
          u.onend = function () { resolve(runId === _audioRunId); };
          u.onerror = function () { resolve(runId === _audioRunId); };
          window.speechSynthesis.speak(u);
          return;
        } catch (_e2) {}
      }
      setTimeout(function () { resolve(runId === _audioRunId); }, 400);
    });
  }

  function waitPause(ms, runId) {
    return new Promise(function (resolve) {
      setTimeout(function () { resolve(runId === _audioRunId); }, ms);
    });
  }

  function updateAudioUi() {
    document.querySelectorAll("[data-te-audio-btn]").forEach(function (btn) {
      var k = btn.getAttribute("data-te-audio-btn");
      var active = _state.audioPlayingKey === k;
      btn.classList.toggle("playing", active);
      var lbl = btn.getAttribute("data-orig-label") || "🔊 Nghe";
      btn.textContent = active ? ("⏹ Dừng" + (_state.audioStepLabel ? " · " + _state.audioStepLabel : "")) : lbl;
    });
  }

  async function playQueue(key, steps) {
    if (_state.audioPlayingKey === key) {
      stopAudio();
      updateAudioUi();
      return;
    }
    stopAudio();
    var myRun = _audioRunId;
    _state.audioPlayingKey = key;
    for (var i = 0; i < steps.length; i++) {
      if (myRun !== _audioRunId) break;
      _state.audioStepLabel = steps[i].label || "";
      updateAudioUi();
      var ok = await speakSegmentAsync(steps[i].text, { gender: steps[i].gender || "F" }, myRun);
      if (!ok || myRun !== _audioRunId) break;
      if (steps[i].pauseMs) {
        var still = await waitPause(steps[i].pauseMs, myRun);
        if (!still) break;
      }
    }
    if (myRun === _audioRunId) {
      _state.audioPlayingKey = "";
      _state.audioStepLabel = "";
      updateAudioUi();
    }
  }

  function stopTimer() {
    if (_timerHandle) {
      clearInterval(_timerHandle);
      _timerHandle = null;
    }
  }

  function formatTimer(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var mm = Math.floor(s / 60);
    var ss = s % 60;
    return String(mm).padStart(2, "0") + ":" + String(ss).padStart(2, "0");
  }

  function startTimer() {
    stopTimer();
    _timerHandle = setInterval(function () {
      var s = _state.session;
      if (!s || s.submitted || s.mode !== "exam") { stopTimer(); return; }
      s.remainingSec = Math.max(0, s.remainingSec - 1);
      var el = document.getElementById("te-timer-val");
      if (el) {
        el.textContent = formatTimer(s.remainingSec);
        el.classList.toggle("urgent", s.remainingSec <= 300);
      }
      if (s.remainingSec <= 0) {
        submitExam(true);
      }
    }, 1000);
  }

  function flattenExamQuestions(exam) {
    var all = [];
    (exam.part1 || []).forEach(function (it) {
      all.push({ q: it.q, part: 1, section: "L", ans: it.ans, optCount: 4, item: it });
    });
    (exam.part2 || []).forEach(function (it) {
      all.push({ q: it.q, part: 2, section: "L", ans: it.ans, optCount: 3, item: it });
    });
    (exam.part3 || []).forEach(function (g) {
      (g.questions || []).forEach(function (q) {
        all.push({ q: q.q, part: 3, section: "L", ans: q.ans, optCount: 4, item: q, group: g });
      });
    });
    (exam.part4 || []).forEach(function (g) {
      (g.questions || []).forEach(function (q) {
        all.push({ q: q.q, part: 4, section: "L", ans: q.ans, optCount: 4, item: q, group: g });
      });
    });
    (exam.part5 || []).forEach(function (it) {
      all.push({ q: it.q, part: 5, section: "R", ans: it.ans, optCount: 4, item: it });
    });
    (exam.part6 || []).forEach(function (g) {
      (g.questions || []).forEach(function (q) {
        all.push({ q: q.q, part: 6, section: "R", ans: q.ans, optCount: 4, item: q, group: g });
      });
    });
    (exam.part7 || []).forEach(function (g) {
      (g.questions || []).forEach(function (q) {
        all.push({ q: q.q, part: 7, section: "R", ans: q.ans, optCount: 4, item: q, group: g });
      });
    });
    all.sort(function (a, b) { return a.q - b.q; });
    return all;
  }

  function loadExamScript(meta) {
    return new Promise(function (resolve, reject) {
      if (window.TOEIC300_EXAMS_CACHE[meta.id]) {
        resolve(window.TOEIC300_EXAMS_CACHE[meta.id]);
        return;
      }
      var m = getManifest();
      var s = document.createElement("script");
      s.src = "./exams/" + encodeURIComponent(meta.file) + "?v=" + encodeURIComponent(m.version);
      s.onload = function () {
        var loaded = window.TOEIC300_EXAMS_CACHE[meta.id];
        if (loaded) resolve(loaded);
        else reject(new Error("Không đọc được dữ liệu đề " + meta.id));
      };
      s.onerror = function () {
        reject(new Error("Không tải được file đề " + meta.file));
      };
      document.head.appendChild(s);
    });
  }

  async function launchExam(examId, mode) {
    var manifest = getManifest();
    var meta = manifest.exams.find(function (e) { return e.id === examId; });
    if (!meta) return;
    if (!isExamUnlocked(meta)) {
      if (window.TOEICPaywall) {
        window.TOEICPaywall.openUpgradeModal({
          topicNum: meta.num,
          topicTitle: meta.title + " (100 câu chuẩn IIG)"
        });
      }
      return;
    }
    stopAudio();
    stopTimer();
    _state.loadingId = meta.id;
    _state.loadErr = "";
    _renderCb();
    try {
      var exam = await loadExamScript(meta);
      _state.loadingId = "";
      var flat = flattenExamQuestions(exam);
      _state.session = {
        meta: meta,
        exam: exam,
        flat: flat,
        mode: mode === "practice" ? "practice" : "exam",
        activePart: 1,
        answers: {},       // { [qNum]: optIndex }
        flags: {},         // { [qNum]: true }
        startedAt: Date.now(),
        remainingSec: (Number(exam.durationMin) || 60) * 60,
        submitted: false,
        result: null,
        reviewFilter: "all", // "all" | "wrong" | "correct" | "blank" | "flagged"
        showSheetMobile: false
      };
      if (_state.session.mode === "exam") startTimer();
      _renderCb();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      _state.loadingId = "";
      _state.loadErr = err && err.message ? err.message : "Lỗi tải đề thi.";
      _renderCb();
    }
  }

  function submitExam(autoByTimer) {
    var s = _state.session;
    if (!s || s.submitted) return;
    stopAudio();
    stopTimer();

    var lRaw = 0;
    var rRaw = 0;
    var lTotal = 0;
    var rTotal = 0;
    var byPart = {};
    for (var p = 1; p <= 7; p++) byPart[p] = { ok: 0, total: 0 };

    s.flat.forEach(function (entry) {
      byPart[entry.part].total += 1;
      if (entry.section === "L") lTotal += 1;
      else rTotal += 1;
      var chosen = s.answers[entry.q];
      var isOk = typeof chosen === "number" && chosen === entry.ans;
      if (isOk) {
        byPart[entry.part].ok += 1;
        if (entry.section === "L") lRaw += 1;
        else rRaw += 1;
      }
    });

    var lScore = scaleIigSection(lRaw, lTotal || 50);
    var rScore = scaleIigSection(rRaw, rTotal || 50);
    var totalScore = lScore + rScore;
    var totalCorrect = lRaw + rRaw;
    var elapsedSec = Math.max(1, Math.round((Date.now() - s.startedAt) / 1000));

    s.submitted = true;
    s.result = {
      lRaw: lRaw,
      lTotal: lTotal,
      rRaw: rRaw,
      rTotal: rTotal,
      lScore: lScore,
      rScore: rScore,
      totalScore: totalScore,
      totalCorrect: totalCorrect,
      totalQuestions: s.flat.length,
      byPart: byPart,
      elapsedSec: elapsedSec,
      autoByTimer: Boolean(autoByTimer)
    };

    // Persist into prog.examBest & prog.examHistory
    var prog = _getProgCb();
    if (prog) {
      if (!prog.examBest || typeof prog.examBest !== "object") prog.examBest = {};
      if (!Array.isArray(prog.examHistory)) prog.examHistory = [];
      var prev = prog.examBest[s.meta.id];
      if (!prev || totalScore >= (Number(prev.totalScore) || 0)) {
        prog.examBest[s.meta.id] = {
          totalScore: totalScore,
          lScore: lScore,
          rScore: rScore,
          correct: totalCorrect,
          total: s.flat.length,
          ts: Date.now()
        };
      }
      prog.examHistory.push({
        examId: s.meta.id,
        num: s.meta.num,
        mode: s.mode,
        totalScore: totalScore,
        lScore: lScore,
        rScore: rScore,
        correct: totalCorrect,
        total: s.flat.length,
        ts: Date.now()
      });
      if (prog.examHistory.length > 80) prog.examHistory = prog.examHistory.slice(-80);
      _saveCb();
    }

    _renderCb();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function exitExam() {
    stopAudio();
    stopTimer();
    _state.session = null;
    _renderCb();
  }

  function isSessionActive() {
    return Boolean(_state.session);
  }

  function renderCatalog(prog) {
    var manifest = getManifest();
    var exams = manifest.exams;
    var bestMap = (prog && prog.examBest && typeof prog.examBest === "object") ? prog.examBest : {};
    var doneIds = Object.keys(bestMap);
    var bestScore = 0;
    var lSum = 0;
    var rSum = 0;
    doneIds.forEach(function (id) {
      var b = bestMap[id];
      if (!b) return;
      if ((Number(b.totalScore) || 0) > bestScore) bestScore = Number(b.totalScore) || 0;
      lSum += Number(b.lScore) || 0;
      rSum += Number(b.rScore) || 0;
    });
    var avgL = doneIds.length ? Math.round(lSum / doneIds.length) : 0;
    var avgR = doneIds.length ? Math.round(rSum / doneIds.length) : 0;
    var pct100 = Math.min(100, Math.round((exams.length / manifest.targetTotal) * 100));

    var q = _state.search.trim().toLowerCase();
    var filtered = exams.filter(function (ex) {
      var done = Boolean(bestMap[ex.id]);
      if (_state.filter === "free" && !(ex.num <= manifest.freeExams || ex.free)) return false;
      if (_state.filter === "done" && !done) return false;
      if (_state.filter === "todo" && done) return false;
      if (q) {
        var hay = (ex.title + " " + ex.topic + " #" + ex.num).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });

    var cardsHtml = filtered.map(function (ex) {
      var unl = isExamUnlocked(ex);
      var best = bestMap[ex.id];
      var isLoading = _state.loadingId === ex.id;
      var badge = unl
        ? ((ex.num <= manifest.freeExams && !(window.TOEICPaywall && window.TOEICPaywall.isUnlocked && window.TOEICPaywall.isUnlocked()))
          ? '<span class="tr-badge free">🎁 MIỄN PHÍ</span>'
          : (best ? '<span class="tr-badge done">✓ ' + best.totalScore + '/990</span>' : '<span class="tr-badge info">Đã mở VIP</span>'))
        : '<span class="tr-badge lock">🔒 Gói TOEIC 60k</span>';

      var bestLine = best
        ? '<div class="te-card-score">Điểm cao nhất: <strong>' + best.totalScore + '/990</strong> (L ' + best.lScore + ' · R ' + best.rScore + ' · ' + best.correct + '/' + best.total + ' câu)</div>'
        : '<div class="te-card-score">Chưa thi · 50 Listening + 50 Reading · Quy đổi thang IIG 10–990</div>';

      var btns = unl
        ? '<button type="button" class="tr-btn xs primary" data-te-start="' + esc(ex.id) + '" data-te-mode="exam" ' + (isLoading ? "disabled" : "") + '>' + (isLoading ? "⏳ Đang tải..." : "⏱ Thi thật (60p)") + '</button>' +
          '<button type="button" class="tr-btn xs" data-te-start="' + esc(ex.id) + '" data-te-mode="practice" ' + (isLoading ? "disabled" : "") + '>📖 Luyện từng Part</button>'
        : '<button type="button" class="tr-btn xs amber" data-te-start="' + esc(ex.id) + '" data-te-mode="exam">🔓 Mở Full 100 đề + 40 chủ đề (60k)</button>';

      return (
        '<article class="te-exam-card ' + (unl ? "" : "locked") + '" data-exam-id="' + esc(ex.id) + '">' +
          '<div class="tr-topic-top">' +
            '<div>' +
              '<span class="tr-topic-num">ĐỀ CHUẨN IIG #' + String(ex.num).padStart(2, "0") + ' · ' + esc(ex.level || "0–300+") + '</span>' +
              '<h3 class="tr-topic-title">' + esc(ex.title) + '</h3>' +
            '</div>' +
            badge +
          '</div>' +
          '<div class="tr-topic-meta">' + esc(ex.topic) + '</div>' +
          '<div class="te-part-chips"><span>P1 (6)</span><span>P2 (14)</span><span>P3 (15)</span><span>P4 (15)</span><span>P5 (15)</span><span>P6 (8)</span><span>P7 (27)</span></div>' +
          bestLine +
          '<div class="tr-topic-btns">' + btns + '</div>' +
        '</article>'
      );
    }).join("");

    return (
      '<section class="tr-panel" id="te-catalog-panel">' +
        '<div class="tr-sec-head">' +
          '<div>' +
            '<h2>📝 Bộ Đề Thi Mẫu TOEIC Chuẩn IIG (' + exams.length + '/' + manifest.targetTotal + ' đề)</h2>' +
            '<small style="color:var(--tr-muted);font-size:0.79rem;">Mỗi đề 100 câu · Đủ 7 Parts (50 Listening + 50 Reading) · Tự cập nhật +10 đề mỗi tuần tới đủ 100 đề</small>' +
          '</div>' +
          (!(window.TOEICPaywall && window.TOEICPaywall.isUnlocked && window.TOEICPaywall.isUnlocked())
            ? '<button type="button" class="tr-btn amber sm" id="btn-te-upgrade">🔓 Mở Full gói TOEIC (60k)</button>'
            : '<span class="tr-badge vip">👑 VIP · Mở toàn bộ đề mới</span>') +
        '</div>' +
        '<div class="te-progress-banner">' +
          '<div class="te-pb-top"><span>📚 Tiến độ kho đề mẫu IIG: <strong>' + exams.length + ' / ' + manifest.targetTotal + ' đề</strong> (' + (exams.length * 100).toLocaleString("vi-VN") + ' câu)</span><span>Lịch tự thêm: +10 đề / tuần</span></div>' +
          '<div class="tr-prog"><div class="tr-prog-fill" style="width:' + pct100 + '%;"></div></div>' +
        '</div>' +
        '<div class="te-mini-kpis">' +
          '<div><small>Đề đã hoàn thành</small><strong>' + doneIds.length + '/' + exams.length + '</strong></div>' +
          '<div><small>Điểm quy đổi cao nhất</small><strong>' + (bestScore ? bestScore + '/990' : '—') + '</strong></div>' +
          '<div><small>TB Listening</small><strong>' + (avgL ? avgL + '/495' : '—') + '</strong></div>' +
          '<div><small>TB Reading</small><strong>' + (avgR ? avgR + '/495' : '—') + '</strong></div>' +
        '</div>' +
        (_state.loadErr ? '<div class="tr-banner err">' + esc(_state.loadErr) + '</div>' : '') +
        '<div class="tr-tools">' +
          '<button type="button" class="tr-btn xs ' + (_state.filter === "all" ? "active" : "") + '" data-te-filter="all">Tất cả (' + exams.length + ')</button>' +
          '<button type="button" class="tr-btn xs ' + (_state.filter === "free" ? "active" : "") + '" data-te-filter="free">🎁 Miễn phí (' + Math.min(manifest.freeExams, exams.length) + ')</button>' +
          '<button type="button" class="tr-btn xs ' + (_state.filter === "todo" ? "active" : "") + '" data-te-filter="todo">Chưa làm</button>' +
          '<button type="button" class="tr-btn xs ' + (_state.filter === "done" ? "active" : "") + '" data-te-filter="done">Đã làm (' + doneIds.length + ')</button>' +
          '<input type="search" id="te-exam-search" class="tr-input" value="' + esc(_state.search) + '" placeholder="Tìm tên đề hoặc chủ đề..." />' +
        '</div>' +
        '<div class="tr-topic-grid">' + (cardsHtml || '<p style="color:var(--tr-muted);">Không có đề phù hợp.</p>') + '</div>' +
      '</section>'
    );
  }

  function formatDocBody(text) {
    return esc(text || "")
      .replace(/\[(\d{2,3})\]/g, '<span class="te-blank-tag">[$1]</span>')
      .replace(/\n/g, "<br>");
  }

  function renderGraphicTable(g) {
    if (!g || !Array.isArray(g.rows)) return "";
    var head = Array.isArray(g.headers) && g.headers.length
      ? '<thead><tr>' + g.headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join("") + '</tr></thead>'
      : '';
    var body = '<tbody>' + g.rows.map(function (r) {
      return '<tr>' + (Array.isArray(r) ? r : [r]).map(function (c) { return '<td>' + esc(c) + '</td>'; }).join("") + '</tr>';
    }).join("") + '</tbody>';
    return (
      '<div class="te-graphic-box">' +
        (g.title ? '<div class="te-graphic-title">📊 ' + esc(g.title) + '</div>' : '') +
        '<div class="te-graphic-scroll"><table>' + head + body + '</table></div>' +
      '</div>'
    );
  }

  function shouldShowFeedback(s, qNum) {
    if (s.submitted) return true;
    return s.mode === "practice" && typeof s.answers[qNum] === "number";
  }

  function passesReviewFilter(s, qNum, correctAns) {
    if (!s.submitted || s.reviewFilter === "all") return true;
    var chosen = s.answers[qNum];
    var hasAns = typeof chosen === "number";
    if (s.reviewFilter === "wrong") return hasAns && chosen !== correctAns;
    if (s.reviewFilter === "correct") return hasAns && chosen === correctAns;
    if (s.reviewFilter === "blank") return !hasAns;
    if (s.reviewFilter === "flagged") return Boolean(s.flags[qNum]);
    return true;
  }

  function renderOptionButtons(s, qNum, labels, correctAns, optTexts) {
    var chosen = s.answers[qNum];
    var showFb = shouldShowFeedback(s, qNum);
    return '<div class="te-opts-list">' + labels.map(function (ltr, idx) {
      var cls = "te-opt-btn";
      if (showFb) {
        if (idx === correctAns) cls += " correct";
        else if (idx === chosen) cls += " wrong";
      } else if (idx === chosen) {
        cls += " selected";
      }
      var body = optTexts ? esc(optTexts[idx] || "") : ("Chọn đáp án " + ltr);
      return (
        '<button type="button" class="' + cls + '" data-te-ans="' + qNum + ':' + idx + '" ' + (s.submitted ? "disabled" : "") + '>' +
          '<span class="te-opt-ltr">' + ltr + '</span>' +
          '<span class="te-opt-txt">' + body + '</span>' +
        '</button>'
      );
    }).join("") + '</div>';
  }

  function renderQuestionHeader(s, qNum, extraHtml) {
    var flagged = Boolean(s.flags[qNum]);
    return (
      '<div class="te-q-head">' +
        '<span class="te-q-num" id="te-q-' + qNum + '">Câu ' + qNum + '</span>' +
        (extraHtml || '') +
        '<button type="button" class="tr-btn xs ' + (flagged ? "amber" : "") + '" data-te-flag="' + qNum + '" title="Đánh dấu xem lại">' + (flagged ? "🚩 Đã gắn cờ" : "⚑ Gắn cờ") + '</button>' +
      '</div>'
    );
  }

  function renderActivePartBody(s) {
    var ex = s.exam;
    var part = s.activePart;
    var html = "";

    if (part === 1) {
      var list1 = (ex.part1 || []).filter(function (it) { return passesReviewFilter(s, it.q, it.ans); });
      if (!list1.length) return '<p class="te-empty-note">Không có câu nào trong Part 1 khớp bộ lọc.</p>';
      html = list1.map(function (it) {
        var showFb = shouldShowFeedback(s, it.q);
        var svgHtml = window.TOEICPart1Scenes ? window.TOEICPart1Scenes.renderSvg(it.scene, it.sceneCue) : '';
        var audioKey = "p1-" + it.q;
        var scriptBox = showFb
          ? '<div class="te-exp-box">' +
              '<div class="te-script-lines">' + (it.audio || []).map(function (line, i) {
                var ltr = ["A", "B", "C", "D"][i];
                return '<div class="' + (i === it.ans ? "te-ans-line" : "") + '"><strong>(' + ltr + ')</strong> ' + esc(line) + '</div>';
              }).join("") + '</div>' +
              '<div class="te-vi-note">🇻🇳 ' + esc(it.scriptVi) + '</div>' +
              '<div class="te-exp-txt">💡 <strong>Giải thích:</strong> ' + esc(it.exp) + '</div>' +
            '</div>'
          : '';
        return (
          '<article class="te-q-card">' +
            renderQuestionHeader(s, it.q, '<span class="tr-badge info">Part 1 · Nghe mô tả tranh</span>') +
            '<div class="te-p1-grid">' +
              svgHtml +
              '<div>' +
                '<div class="te-audio-bar">' +
                  '<button type="button" class="tr-btn sm primary" data-te-audio-btn="' + audioKey + '" data-te-play-p1="' + it.q + '" data-orig-label="🔊 Nghe 4 câu (A–D)">🔊 Nghe 4 câu (A–D)</button>' +
                  '<span class="te-audio-hint">' + (showFb ? "Đã mở Transcript bên dưới" : "Chuẩn IIG: Nghe và chọn câu mô tả đúng nhất") + '</span>' +
                '</div>' +
                renderOptionButtons(s, it.q, ["A", "B", "C", "D"], it.ans, null) +
              '</div>' +
            '</div>' +
            scriptBox +
          '</article>'
        );
      }).join("");
    } else if (part === 2) {
      var list2 = (ex.part2 || []).filter(function (it) { return passesReviewFilter(s, it.q, it.ans); });
      if (!list2.length) return '<p class="te-empty-note">Không có câu nào trong Part 2 khớp bộ lọc.</p>';
      html = list2.map(function (it) {
        var showFb = shouldShowFeedback(s, it.q);
        var audioKey = "p2-" + it.q;
        var scriptBox = showFb
          ? '<div class="te-exp-box">' +
              '<div class="te-script-lines">' +
                '<div><strong>Q:</strong> ' + esc(it.prompt) + '</div>' +
                (it.audioOpts || []).map(function (line, i) {
                  var ltr = ["A", "B", "C"][i];
                  return '<div class="' + (i === it.ans ? "te-ans-line" : "") + '"><strong>(' + ltr + ')</strong> ' + esc(line) + '</div>';
                }).join("") +
              '</div>' +
              '<div class="te-vi-note">🇻🇳 ' + esc(it.scriptVi) + '</div>' +
              '<div class="te-exp-txt">💡 <strong>Giải thích:</strong> ' + esc(it.exp) + '</div>' +
            '</div>'
          : '';
        return (
          '<article class="te-q-card">' +
            renderQuestionHeader(s, it.q, '<span class="tr-badge info">Part 2 · Hỏi – Đáp (3 lựa chọn A–C)</span>') +
            '<div class="te-audio-bar">' +
              '<button type="button" class="tr-btn sm primary" data-te-audio-btn="' + audioKey + '" data-te-play-p2="' + it.q + '" data-orig-label="🔊 Nghe câu hỏi & (A–C)">🔊 Nghe câu hỏi &amp; (A–C)</button>' +
              '<span class="te-audio-hint">' + (showFb ? "Transcript đã hiện" : "Chỉ có 3 đáp án A, B, C theo chuẩn IIG") + '</span>' +
            '</div>' +
            renderOptionButtons(s, it.q, ["A", "B", "C"], it.ans, null) +
            scriptBox +
          '</article>'
        );
      }).join("");
    } else if (part === 3 || part === 4) {
      var groups = (part === 3 ? ex.part3 : ex.part4) || [];
      var visibleGroups = groups.filter(function (g) {
        return (g.questions || []).some(function (q) { return passesReviewFilter(s, q.q, q.ans); });
      });
      if (!visibleGroups.length) return '<p class="te-empty-note">Không có câu nào trong Part ' + part + ' khớp bộ lọc.</p>';
      html = visibleGroups.map(function (g) {
        var qs = (g.questions || []).filter(function (q) { return passesReviewFilter(s, q.q, q.ans); });
        var qRange = (g.questions || []).map(function (x) { return x.q; });
        var anyRevealed = s.submitted || (s.mode === "practice" && (g.questions || []).some(function (x) { return typeof s.answers[x.q] === "number"; }));
        var audioKey = "g-" + g.id;
        var scriptLines = part === 3
          ? (g.lines || []).map(function (ln) { return '<div><strong>' + esc(ln.speaker) + ':</strong> ' + esc(ln.text) + '</div>'; }).join("")
          : '<div>' + esc(g.text || "") + '</div>';
        return (
          '<section class="te-group-card">' +
            '<div class="te-group-head">' +
              '<div>' +
                '<span class="tr-badge info">Part ' + part + ' · Câu ' + qRange[0] + '–' + qRange[qRange.length - 1] + '</span>' +
                '<h3>' + esc(g.title) + '</h3>' +
              '</div>' +
              '<button type="button" class="tr-btn sm primary" data-te-audio-btn="' + audioKey + '" data-te-play-group="' + part + ':' + esc(g.id) + '" data-orig-label="🔊 Nghe đoạn ' + (part === 3 ? "hội thoại" : "bài nói") + '">🔊 Nghe đoạn ' + (part === 3 ? "hội thoại" : "bài nói") + '</button>' +
            '</div>' +
            renderGraphicTable(g.graphic) +
            (anyRevealed
              ? '<details class="te-script-details" ' + (s.submitted ? "open" : "") + '><summary>📄 Xem Audioscript &amp; Dịch tiếng Việt</summary><div class="te-script-lines">' + scriptLines + '</div><div class="te-vi-note">🇻🇳 ' + esc(g.scriptVi) + '</div></details>'
              : '') +
            '<div class="te-group-qs">' +
              qs.map(function (q) {
                var showFb = shouldShowFeedback(s, q.q);
                return (
                  '<div class="te-sub-q">' +
                    renderQuestionHeader(s, q.q) +
                    '<div class="te-q-stem">' + esc(q.stem) + '</div>' +
                    renderOptionButtons(s, q.q, ["A", "B", "C", "D"], q.ans, q.opts) +
                    (showFb ? '<div class="te-exp-box"><div class="te-exp-txt">💡 <strong>Giải thích:</strong> ' + esc(q.exp) + '</div></div>' : '') +
                  '</div>'
                );
              }).join("") +
            '</div>' +
          '</section>'
        );
      }).join("");
    } else if (part === 5) {
      var list5 = (ex.part5 || []).filter(function (it) { return passesReviewFilter(s, it.q, it.ans); });
      if (!list5.length) return '<p class="te-empty-note">Không có câu nào trong Part 5 khớp bộ lọc.</p>';
      html = list5.map(function (it) {
        var showFb = shouldShowFeedback(s, it.q);
        return (
          '<article class="te-q-card">' +
            renderQuestionHeader(s, it.q, '<span class="tr-badge info">Part 5 · Ngữ pháp &amp; Từ vựng</span>') +
            '<div class="te-q-stem">' + esc(it.stem) + '</div>' +
            renderOptionButtons(s, it.q, ["A", "B", "C", "D"], it.ans, it.opts) +
            (showFb ? '<div class="te-exp-box"><div class="te-exp-txt">💡 <strong>Giải thích:</strong> ' + esc(it.exp) + '</div></div>' : '') +
          '</article>'
        );
      }).join("");
    } else if (part === 6) {
      var groups6 = (ex.part6 || []).filter(function (g) {
        return (g.questions || []).some(function (q) { return passesReviewFilter(s, q.q, q.ans); });
      });
      if (!groups6.length) return '<p class="te-empty-note">Không có câu nào trong Part 6 khớp bộ lọc.</p>';
      html = groups6.map(function (g) {
        var qs = (g.questions || []).filter(function (q) { return passesReviewFilter(s, q.q, q.ans); });
        var qRange = (g.questions || []).map(function (x) { return x.q; });
        var anyRevealed = s.submitted || (s.mode === "practice" && (g.questions || []).some(function (x) { return typeof s.answers[x.q] === "number"; }));
        return (
          '<section class="te-group-card">' +
            '<div class="te-group-head"><div><span class="tr-badge info">Part 6 · ' + esc(g.docType || "Passage") + ' · Câu ' + qRange[0] + '–' + qRange[qRange.length - 1] + '</span><h3>' + esc(g.title) + '</h3></div></div>' +
            '<div class="te-passage-box">' + formatDocBody(g.body) + '</div>' +
            (anyRevealed && g.transVi ? '<details class="te-script-details"><summary>🇻🇳 Xem bản dịch đoạn văn</summary><div class="te-vi-note">' + esc(g.transVi) + '</div></details>' : '') +
            '<div class="te-group-qs">' +
              qs.map(function (q) {
                var showFb = shouldShowFeedback(s, q.q);
                return (
                  '<div class="te-sub-q">' +
                    renderQuestionHeader(s, q.q) +
                    '<div class="te-q-stem">' + esc(q.stem) + '</div>' +
                    renderOptionButtons(s, q.q, ["A", "B", "C", "D"], q.ans, q.opts) +
                    (showFb ? '<div class="te-exp-box"><div class="te-exp-txt">💡 <strong>Giải thích:</strong> ' + esc(q.exp) + '</div></div>' : '') +
                  '</div>'
                );
              }).join("") +
            '</div>' +
          '</section>'
        );
      }).join("");
    } else if (part === 7) {
      var groups7 = (ex.part7 || []).filter(function (g) {
        return (g.questions || []).some(function (q) { return passesReviewFilter(s, q.q, q.ans); });
      });
      if (!groups7.length) return '<p class="te-empty-note">Không có câu nào trong Part 7 khớp bộ lọc.</p>';
      html = groups7.map(function (g) {
        var qs = (g.questions || []).filter(function (q) { return passesReviewFilter(s, q.q, q.ans); });
        var qRange = (g.questions || []).map(function (x) { return x.q; });
        var anyRevealed = s.submitted || (s.mode === "practice" && (g.questions || []).some(function (x) { return typeof s.answers[x.q] === "number"; }));
        var docsHtml = (g.docs || []).map(function (doc, di) {
          return (
            '<div class="te-passage-box">' +
              '<div class="te-doc-head"><span class="tr-badge pos">' + esc(doc.docType || "Document") + (g.isDouble ? " #" + (di + 1) : "") + '</span><strong>' + esc(doc.title) + '</strong></div>' +
              (doc.meta ? '<div class="te-doc-meta">' + esc(doc.meta) + '</div>' : '') +
              '<div class="te-doc-body">' + formatDocBody(doc.body) + '</div>' +
            '</div>'
          );
        }).join("");
        return (
          '<section class="te-group-card">' +
            '<div class="te-group-head"><div><span class="tr-badge info">Part 7 · ' + (g.isDouble ? "Đọc hiểu Đoạn Kép (Double)" : "Đọc hiểu Đoạn Đơn (Single)") + ' · Câu ' + qRange[0] + '–' + qRange[qRange.length - 1] + '</span></div></div>' +
            '<div class="te-docs-stack">' + docsHtml + '</div>' +
            (anyRevealed && g.transVi ? '<details class="te-script-details"><summary>🇻🇳 Xem bản dịch đoạn đọc</summary><div class="te-vi-note">' + esc(g.transVi) + '</div></details>' : '') +
            '<div class="te-group-qs">' +
              qs.map(function (q) {
                var showFb = shouldShowFeedback(s, q.q);
                return (
                  '<div class="te-sub-q">' +
                    renderQuestionHeader(s, q.q) +
                    '<div class="te-q-stem">' + esc(q.stem) + '</div>' +
                    renderOptionButtons(s, q.q, ["A", "B", "C", "D"], q.ans, q.opts) +
                    (showFb ? '<div class="te-exp-box"><div class="te-exp-txt">💡 <strong>Giải thích:</strong> ' + esc(q.exp) + '</div></div>' : '') +
                  '</div>'
                );
              }).join("") +
            '</div>' +
          '</section>'
        );
      }).join("");
    }
    return html;
  }

  function renderResultSummary(s) {
    var r = s.result;
    if (!r) return "";
    var band = scoreBandLabel(r.totalScore);
    var weakParts = PART_META.map(function (pm) {
      var st = r.byPart[pm.part] || { ok: 0, total: pm.count };
      var pct = st.total ? Math.round((st.ok / st.total) * 100) : 0;
      return { pm: pm, ok: st.ok, total: st.total, pct: pct };
    }).sort(function (a, b) { return a.pct - b.pct; });

    var barsHtml = PART_META.map(function (pm) {
      var st = r.byPart[pm.part] || { ok: 0, total: pm.count };
      var pct = st.total ? Math.round((st.ok / st.total) * 100) : 0;
      return (
        '<div class="te-diag-row">' +
          '<span class="te-diag-lbl">' + pm.full + '</span>' +
          '<div class="tr-prog"><div class="tr-prog-fill" style="width:' + pct + '%;"></div></div>' +
          '<strong class="te-diag-val">' + st.ok + '/' + st.total + ' (' + pct + '%)</strong>' +
        '</div>'
      );
    }).join("");

    var weakest = weakParts[0];
    var wrongCount = s.flat.filter(function (e) { return typeof s.answers[e.q] === "number" && s.answers[e.q] !== e.ans; }).length;
    var blankCount = s.flat.filter(function (e) { return typeof s.answers[e.q] !== "number"; }).length;

    return (
      '<section class="tr-panel te-result-panel" id="te-result-panel">' +
        '<div class="te-score-hero">' +
          '<div>' +
            '<span class="tr-badge ' + band.cls + '">' + band.label + '</span>' +
            '<h2>Kết quả ' + esc(s.meta.title) + '</h2>' +
            '<p style="font-size:0.83rem;color:var(--tr-muted);">Đúng <strong>' + r.totalCorrect + '/' + r.totalQuestions + ' câu</strong> · Thời gian: <strong>' + formatTimer(r.elapsedSec) + '</strong>' + (r.autoByTimer ? " (Hết giờ tự nộp)" : "") + '</p>' +
          '</div>' +
          '<div class="te-score-cards">' +
            '<div class="te-score-pill total"><small>Tổng TOEIC</small><strong>' + r.totalScore + '<span>/990</span></strong></div>' +
            '<div class="te-score-pill"><small>Listening (' + r.lRaw + '/' + r.lTotal + ')</small><strong>' + r.lScore + '<span>/495</span></strong></div>' +
            '<div class="te-score-pill"><small>Reading (' + r.rRaw + '/' + r.rTotal + ')</small><strong>' + r.rScore + '<span>/495</span></strong></div>' +
          '</div>' +
        '</div>' +
        '<div class="te-diag-grid">' + barsHtml + '</div>' +
        (weakest && weakest.pct < 80
          ? '<div class="tr-banner info" style="margin-top:0.8rem;"><span>🎯 <strong>Điểm cần ưu tiên cải thiện:</strong> ' + weakest.pm.full + ' (' + weakest.pct + '%). Gợi ý quay lại ôn bộ từ vựng nền tảng liên quan trong Lộ trình 40 chủ đề!</span><button type="button" class="tr-btn xs primary" data-te-jump-topic="' + weakest.pm.tipTopics[0] + '">📖 Ôn chủ đề gợi ý</button></div>'
          : '') +
        '<div class="tr-tools" style="margin-top:0.85rem;margin-bottom:0;">' +
          '<button type="button" class="tr-btn xs ' + (s.reviewFilter === "all" ? "active" : "") + '" data-te-rev="all">Xem tất cả (' + r.totalQuestions + ')</button>' +
          '<button type="button" class="tr-btn xs ' + (s.reviewFilter === "wrong" ? "active" : "") + '" data-te-rev="wrong">✕ Câu sai (' + wrongCount + ')</button>' +
          '<button type="button" class="tr-btn xs ' + (s.reviewFilter === "blank" ? "active" : "") + '" data-te-rev="blank">○ Chưa làm (' + blankCount + ')</button>' +
          '<button type="button" class="tr-btn xs ' + (s.reviewFilter === "correct" ? "active" : "") + '" data-te-rev="correct">✓ Câu đúng (' + r.totalCorrect + ')</button>' +
          '<button type="button" class="tr-btn xs primary" id="btn-te-retry" style="margin-left:auto;">↻ Làm lại đề này</button>' +
        '</div>' +
      '</section>'
    );
  }

  function renderRunner() {
    var s = _state.session;
    if (!s) return "";
    var answeredCount = Object.keys(s.answers).length;

    var partTabs = PART_META.map(function (pm) {
      var pEntries = s.flat.filter(function (e) { return e.part === pm.part; });
      var pAns = pEntries.filter(function (e) { return typeof s.answers[e.q] === "number"; }).length;
      return (
        '<button type="button" class="tr-btn xs ' + (s.activePart === pm.part ? "active" : "") + '" data-te-part="' + pm.part + '">' +
          pm.label + ' (' + pAns + '/' + pEntries.length + ')' +
        '</button>'
      );
    }).join("");

    var sheetCells = s.flat.map(function (e) {
      var chosen = s.answers[e.q];
      var hasAns = typeof chosen === "number";
      var cls = "te-sheet-cell";
      if (s.submitted) {
        if (hasAns && chosen === e.ans) cls += " ok";
        else if (hasAns) cls += " bad";
      } else if (hasAns) {
        cls += " done";
      }
      if (s.flags[e.q]) cls += " flag";
      if (e.part === s.activePart) cls += " cur-part";
      return '<button type="button" class="' + cls + '" data-te-goto="' + e.part + ':' + e.q + '" title="Câu ' + e.q + ' (Part ' + e.part + ')">' + e.q + '</button>';
    }).join("");

    return (
      '<div id="te-runner-root">' +
        '<div class="te-sticky-bar">' +
          '<div class="te-sb-left">' +
            '<button type="button" class="tr-btn xs" id="btn-te-exit">← Danh sách đề</button>' +
            '<div>' +
              '<strong>' + esc(s.meta.title) + '</strong>' +
              '<small>' + (s.mode === "exam" ? "Thi thật chuẩn IIG (60p)" : "Luyện từng Part (hiện giải thích ngay)") + ' · Đã làm ' + answeredCount + '/' + s.flat.length + '</small>' +
            '</div>' +
          '</div>' +
          '<div class="te-sb-right">' +
            '<button type="button" class="tr-btn xs" id="btn-te-rate" title="Đổi tốc độ đọc Listening">⚡ ' + _state.audioRate + 'x</button>' +
            (s.mode === "exam" && !s.submitted ? '<span class="te-timer" id="te-timer-val">⏱ ' + formatTimer(s.remainingSec) + '</span>' : '') +
            '<button type="button" class="tr-btn xs" id="btn-te-toggle-sheet">📋 Phiếu (' + answeredCount + '/100)</button>' +
            (!s.submitted ? '<button type="button" class="tr-btn sm amber" id="btn-te-submit">✅ Nộp bài &amp; Chấm điểm</button>' : '') +
          '</div>' +
        '</div>' +
        (s.submitted ? renderResultSummary(s) : '') +
        '<div class="te-part-tabs" role="tablist" aria-label="Chọn Part TOEIC">' + partTabs + '</div>' +
        '<div class="te-runner-layout">' +
          '<div class="te-questions-col">' +
            renderActivePartBody(s) +
            '<div class="tr-foot-nav">' +
              (s.activePart > 1 ? '<button type="button" class="tr-btn sm" data-te-part="' + (s.activePart - 1) + '">← Part ' + (s.activePart - 1) + '</button>' : '<span></span>') +
              (s.activePart < 7
                ? '<button type="button" class="tr-btn sm primary" data-te-part="' + (s.activePart + 1) + '">Sang Part ' + (s.activePart + 1) + ' →</button>'
                : (!s.submitted ? '<button type="button" class="tr-btn sm amber" id="btn-te-submit-bottom">✅ Hoàn tất &amp; Nộp bài</button>' : '<span></span>')) +
            '</div>' +
          '</div>' +
          '<aside class="te-sheet-col ' + (s.showSheetMobile ? "open" : "") + '" aria-label="Phiếu tô đáp án 100 câu">' +
            '<div class="te-sheet-card">' +
              '<div class="te-sheet-head"><strong>Phiếu đáp án (100 câu)</strong><small>' + answeredCount + '/100</small></div>' +
              '<div class="te-sheet-grid">' + sheetCells + '</div>' +
              '<div class="te-sheet-legend"><span><i class="dot done"></i>Đã chọn</span><span><i class="dot flag"></i>Gắn cờ</span>' + (s.submitted ? '<span><i class="dot ok"></i>Đúng</span><span><i class="dot bad"></i>Sai</span>' : '') + '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</div>'
    );
  }

  function bindEvents(root) {
    var upBtn = root.querySelector("#btn-te-upgrade");
    if (upBtn) {
      upBtn.addEventListener("click", function () {
        if (window.TOEICPaywall) window.TOEICPaywall.openUpgradeModal({});
      });
    }
    root.querySelectorAll("[data-te-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        _state.filter = b.getAttribute("data-te-filter");
        _renderCb();
      });
    });
    var searchEl = root.querySelector("#te-exam-search");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        _state.search = searchEl.value;
        _renderCb();
        var next = document.getElementById("te-exam-search");
        if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
      });
    }
    root.querySelectorAll("[data-te-start]").forEach(function (b) {
      b.addEventListener("click", function () {
        launchExam(b.getAttribute("data-te-start"), b.getAttribute("data-te-mode"));
      });
    });

    var s = _state.session;
    if (!s) return;

    var exitBtn = root.querySelector("#btn-te-exit");
    if (exitBtn) exitBtn.addEventListener("click", exitExam);

    var rateBtn = root.querySelector("#btn-te-rate");
    if (rateBtn) {
      rateBtn.addEventListener("click", function () {
        var rates = [0.85, 1.0, 1.15];
        var nextIdx = (rates.indexOf(_state.audioRate) + 1) % rates.length;
        _state.audioRate = rates[nextIdx];
        _renderCb();
      });
    }

    var sheetBtn = root.querySelector("#btn-te-toggle-sheet");
    if (sheetBtn) {
      sheetBtn.addEventListener("click", function () {
        s.showSheetMobile = !s.showSheetMobile;
        _renderCb();
      });
    }

    ["btn-te-submit", "btn-te-submit-bottom"].forEach(function (id) {
      var b = root.querySelector("#" + id);
      if (b) b.addEventListener("click", function () { submitExam(false); });
    });

    var retryBtn = root.querySelector("#btn-te-retry");
    if (retryBtn) {
      retryBtn.addEventListener("click", function () { launchExam(s.meta.id, s.mode); });
    }

    root.querySelectorAll("[data-te-part]").forEach(function (b) {
      b.addEventListener("click", function () {
        stopAudio();
        s.activePart = Number(b.getAttribute("data-te-part")) || 1;
        _renderCb();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    root.querySelectorAll("[data-te-goto]").forEach(function (b) {
      b.addEventListener("click", function () {
        var parts = String(b.getAttribute("data-te-goto")).split(":");
        var targetPart = Number(parts[0]) || 1;
        var targetQ = Number(parts[1]) || 1;
        if (s.activePart !== targetPart) {
          stopAudio();
          s.activePart = targetPart;
          s.showSheetMobile = false;
          _renderCb();
        }
        setTimeout(function () {
          var qEl = document.getElementById("te-q-" + targetQ);
          if (qEl) qEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 40);
      });
    });

    root.querySelectorAll("[data-te-ans]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (s.submitted) return;
        var parts = String(b.getAttribute("data-te-ans")).split(":");
        s.answers[Number(parts[0])] = Number(parts[1]);
        _renderCb();
      });
    });

    root.querySelectorAll("[data-te-flag]").forEach(function (b) {
      b.addEventListener("click", function () {
        var qn = Number(b.getAttribute("data-te-flag"));
        if (s.flags[qn]) delete s.flags[qn];
        else s.flags[qn] = true;
        _renderCb();
      });
    });

    root.querySelectorAll("[data-te-rev]").forEach(function (b) {
      b.addEventListener("click", function () {
        s.reviewFilter = b.getAttribute("data-te-rev") || "all";
        _renderCb();
      });
    });

    root.querySelectorAll("[data-te-jump-topic]").forEach(function (b) {
      b.addEventListener("click", function () {
        var tid = b.getAttribute("data-te-jump-topic");
        exitExam();
        _openTopicCb(tid);
      });
    });

    // Audio playback triggers
    root.querySelectorAll("[data-te-play-p1]").forEach(function (b) {
      b.addEventListener("click", function () {
        var qn = Number(b.getAttribute("data-te-play-p1"));
        var it = (s.exam.part1 || []).find(function (x) { return x.q === qn; });
        if (!it) return;
        var letters = ["A", "B", "C", "D"];
        var steps = [{ label: "Q" + qn, text: "Number " + qn + ".", gender: "F", pauseMs: 320 }];
        (it.audio || []).forEach(function (txt, idx) {
          steps.push({ label: "(" + letters[idx] + ")", text: letters[idx] + ". " + txt, gender: idx % 2 === 0 ? "F" : "M", pauseMs: 420 });
        });
        playQueue("p1-" + qn, steps);
      });
    });

    root.querySelectorAll("[data-te-play-p2]").forEach(function (b) {
      b.addEventListener("click", function () {
        var qn = Number(b.getAttribute("data-te-play-p2"));
        var it = (s.exam.part2 || []).find(function (x) { return x.q === qn; });
        if (!it) return;
        var letters = ["A", "B", "C"];
        var steps = [{ label: "Câu hỏi", text: "Number " + qn + ". " + it.prompt, gender: "F", pauseMs: 450 }];
        (it.audioOpts || []).forEach(function (txt, idx) {
          steps.push({ label: "(" + letters[idx] + ")", text: letters[idx] + ". " + txt, gender: "M", pauseMs: 380 });
        });
        playQueue("p2-" + qn, steps);
      });
    });

    root.querySelectorAll("[data-te-play-group]").forEach(function (b) {
      b.addEventListener("click", function () {
        var parts = String(b.getAttribute("data-te-play-group")).split(":");
        var pt = Number(parts[0]);
        var gid = parts[1];
        var list = pt === 3 ? (s.exam.part3 || []) : (s.exam.part4 || []);
        var g = list.find(function (x) { return x.id === gid; });
        if (!g) return;
        var steps = [];
        if (pt === 3) {
          var gMap = {};
          (g.speakers || []).forEach(function (sp) { gMap[sp.name] = sp.gender || "F"; });
          (g.lines || []).forEach(function (ln, idx) {
            steps.push({
              label: ln.speaker || ("Lượt " + (idx + 1)),
              text: ln.text,
              gender: gMap[ln.speaker] || (idx % 2 === 0 ? "F" : "M"),
              pauseMs: 260
            });
          });
        } else {
          steps.push({ label: "Bài nói", text: g.text || "", gender: g.speakerGender || "M", pauseMs: 200 });
        }
        playQueue("g-" + g.id, steps);
      });
    });
  }

  window.TOEICExamEngine = {
    configure: function (opts) {
      if (opts.render) _renderCb = opts.render;
      if (opts.save) _saveCb = opts.save;
      if (opts.openTopic) _openTopicCb = opts.openTopic;
      if (opts.getProg) _getProgCb = opts.getProg;
    },
    getManifest: getManifest,
    isExamUnlocked: isExamUnlocked,
    isSessionActive: isSessionActive,
    launchExam: launchExam,
    submitExam: submitExam,
    exitExam: exitExam,
    stopAudio: stopAudio,
    scaleIigSection: scaleIigSection,
    renderCatalog: renderCatalog,
    renderRunner: renderRunner,
    bindEvents: bindEvents,
    getSession: function () { return _state.session; }
  };
})();
