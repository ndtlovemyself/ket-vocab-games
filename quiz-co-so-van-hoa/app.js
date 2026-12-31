/*
 * LMS Của NDT — Cơ Sở Văn Hóa Việt Nam (3 TC - 2026) Interactive Engine
 * Tabs:
 *   1. exam2026  — Thi thử chuẩn đề 2026 (10đ: 15 câu TN 3,0đ + Câu 1 TL 3,0đ + Câu 2 TL 4,0đ)
 *   2. roadmap4h — Lộ trình 4 tiếng chinh phục CSVH (4 Chặng × 60p = 12 bước có bấm giờ)
 *   3. mindmaps  — 9 Mind Map minh họa (1 bản Tổng hợp + 8 Chủ đề cốt lõi, zoom Lightbox)
 *   4. bank      — Ngân hàng toàn bộ câu hỏi trắc nghiệm (4 Chương + 10 Bộ đề gốc + Ôn sai + Tìm kiếm)
 *   5. study     — Tài liệu ôn tập chi tiết 5 chương (18 hình + 11 bảng + Active Recall + Bẫy TN + Đề cương 2026)
 *   6. essays    — 8 Dàn ý Tự luận trọng tâm (Chế độ che/hiện tự nhớ)
 */
(function () {
  "use strict";

  var STUDY = window.CSVH_STUDY_DATA;
  var BANK = window.CSVH_QUIZ_DATA;
  var MINDMAPS = Array.isArray(window.CSVH_MINDMAPS) ? window.CSVH_MINDMAPS : [];
  var ROADMAP = window.CSVH_ROADMAP_4H || null;
  var PROVERBS = window.CSVH_PROVERBS_DATA || null;
  var DEEP_TOPICS = window.CSVH_DEEP_TOPICS_DATA || null;
  var PW = window.CSVHPaywall || null;
  var root = document.getElementById("csvh-root");
  if (!STUDY || !BANK || !root) return;

  var VALID_TABS = ["exam2026", "roadmap4h", "mindmaps", "bank", "study", "essays"];
  var VALID_STUDY_CH = ["study-ch1", "study-ch2", "study-ch3", "study-ch4", "study-ch5", "deep", "proverbs", "traps", "syllabus2026"];
  var initialTab = "exam2026";
  var initialStudyCh = "study-ch1";
  try {
    var qs = new URLSearchParams(window.location.search);
    var qsTab = qs.get("tab");
    var qsCh = qs.get("ch");
    if (qsTab && VALID_TABS.indexOf(qsTab) >= 0) initialTab = qsTab;
    if (qsCh && VALID_STUDY_CH.indexOf(qsCh) >= 0) initialStudyCh = qsCh;
  } catch (_e) {}

  function isCsvhUnlocked() {
    return PW ? PW.isUnlocked() : true;
  }

  var STORAGE_KEY = "lms_csvh_2026_v1";
  var ZALO_GROUP = "https://zalo.me/g/nk7upmyfxtf8oxzushj1";
  var LETTERS = ["A", "B", "C", "D"];

  var CHAPTER_INFO = [
    { num: 1, title: "Chương 1. Văn hóa và Văn hóa Việt Nam", desc: "Định nghĩa, 4 đặc trưng–chức năng, Văn vật/Văn hiến/Văn minh, loại hình nông nghiệp, 3 lớp – 6 giai đoạn." },
    { num: 2, title: "Chương 2. Văn hóa nhận thức", desc: "Triết lý Âm Dương, Tam tài, Ngũ hành (tương sinh–tương khắc), Lịch âm dương, Can Chi, nhận thức con người." },
    { num: 3, title: "Chương 3. Văn hóa tổ chức đời sống tập thể & cá nhân", desc: "5 nguyên tắc nông thôn, Cộng đồng & Tự trị, Quốc gia, Đô thị, Tín ngưỡng (Phồn thực, Tứ bất tử), Hôn nhân, Tang ma, Nghệ thuật." },
    { num: 4, title: "Chương 4. Văn hóa ứng xử với MTTN & MTXH", desc: "Ăn – Mặc – Ở – Đi lại; Văn hóa Chăm; Phật giáo, Nho giáo, Đạo giáo; Phương Tây & tôn giáo Nam Bộ." }
  ];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderRuns(runs) {
    if (!Array.isArray(runs)) return esc(runs || "");
    return runs.map(function (r) {
      var html = esc(r.t);
      if (r.b) html = "<strong>" + html + "</strong>";
      if (r.i) html = "<em>" + html + "</em>";
      return html;
    }).join("");
  }

  function loadStore() {
    var base = {
      masteredIds: [],
      wrongIds: [],
      attempts: 0,
      correctAttempts: 0,
      examHistory: [],
      recallDone: {},
      roadmap4hDone: {},
      proverbDone: {},
      deepRecallDone: {}
    };
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!raw || typeof raw !== "object") return base;
      if (Array.isArray(raw.masteredIds)) base.masteredIds = raw.masteredIds;
      if (Array.isArray(raw.wrongIds)) base.wrongIds = raw.wrongIds;
      base.attempts = Number(raw.attempts) || 0;
      base.correctAttempts = Number(raw.correctAttempts) || 0;
      if (Array.isArray(raw.examHistory)) base.examHistory = raw.examHistory.slice(-30);
      if (raw.recallDone && typeof raw.recallDone === "object") base.recallDone = raw.recallDone;
      if (raw.roadmap4hDone && typeof raw.roadmap4hDone === "object") base.roadmap4hDone = raw.roadmap4hDone;
      if (raw.proverbDone && typeof raw.proverbDone === "object") base.proverbDone = raw.proverbDone;
      if (raw.deepRecallDone && typeof raw.deepRecallDone === "object") base.deepRecallDone = raw.deepRecallDone;
    } catch (_e) {}
    return base;
  }

  var store = loadStore();
  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (_e) {}
  }

  function recordOutcome(qid, ok) {
    store.attempts++;
    if (ok) {
      store.correctAttempts++;
      if (store.masteredIds.indexOf(qid) < 0) store.masteredIds.push(qid);
      store.wrongIds = store.wrongIds.filter(function (x) { return x !== qid; });
    } else {
      if (store.wrongIds.indexOf(qid) < 0) store.wrongIds.push(qid);
    }
    saveStore();
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function isMultiQuestion(q) {
    return Array.isArray(q.answer);
  }

  function getCorrectSet(item) {
    if (Array.isArray(item.correctDisplay)) return item.correctDisplay.slice().sort();
    return [item.correctDisplay];
  }

  function isAnswerCorrect(item, chosen) {
    if (chosen == null) return false;
    var cor = getCorrectSet(item);
    if (Array.isArray(chosen)) {
      var s = chosen.slice().sort();
      if (s.length !== cor.length) return false;
      for (var i = 0; i < s.length; i++) if (s[i] !== cor[i]) return false;
      return true;
    }
    return cor.length === 1 && Number(chosen) === Number(cor[0]);
  }

  function buildSessionItem(q, doShuffle) {
    var indices = q.options.map(function (_v, idx) { return idx; });
    if (doShuffle && !q.options.some(function (o) { return /cả\s*(2|3|hai|ba|4|bốn|tất cả)|đáp án (trên|khác)/i.test(o); })) {
      indices = shuffle(indices);
    }
    var corDisp = Array.isArray(q.answer)
      ? q.answer.map(function (a) { return indices.indexOf(Number(a)); }).sort()
      : indices.indexOf(Number(q.answer));
    return {
      q: q,
      displayOpts: indices.map(function (origIdx) { return q.options[origIdx]; }),
      correctDisplay: corDisp,
      multi: Array.isArray(q.answer)
    };
  }

  var state = {
    tab: initialTab,     // "exam2026" | "mindmaps" | "bank" | "study" | "essays"
    shuffleOpts: true,
    // Mind Maps
    mmFilter: "all",     // "all" | "overview" | "ch12" | "ch34"
    mmLightboxIdx: -1,   // -1 closed, else index in MINDMAPS
    mmZoom: 100,         // 100..200
    dtLightbox: null,    // { topicNum, heading, src, alt, caption } | null
    // 2026 Official Exam Simulator
    exam2026: null,      // { items, curIdx, answers, essay1, essay2, essay1Text, essay2Text, rubric1, rubric2, submitted, remainSec }
    selEssay1: 0,        // 0 = random
    selEssay2: 0,        // 0 = random
    // Bank Drill / Search
    bankSub: "overview", // "overview" | "session" | "summary" | "search"
    bankViewMode: "chapters", // "chapters" | "sets"
    session: null,       // { title, mode: "practice"|"exam", items, curIdx, answers, checked, startedAt, finishedAt }
    searchKw: "",
    searchChapter: "all",
    searchShowAns: true,
    searchPage: 1,
    // Study Reader
    studyCh: initialStudyCh, // "study-ch1".."study-ch5" | "proverbs" | "traps" | "syllabus2026"
    studySearch: "",
    sylSearch: "",
    proverbGroup: "all",
    proverbSearch: "",
    proverbOnlyMcq: false,
    proverbQuizMode: false,
    deepSel: "all",
    deepMaskMode: false,
    // Essays
    essayFilter: "all",
    essayMaskMode: false,
    essayDrillMode: "outline",
    essayDrillFocusId: null,
    // Roadmap 4h timer
    rmTimer: { stepId: null, label: "Sẵn sàng bấm giờ chặng học", remainSec: 600, totalSec: 600, running: false },
    rmTimerId: null,
    timerId: null
  };

  function stopRmTimer() {
    if (state.rmTimerId) {
      clearInterval(state.rmTimerId);
      state.rmTimerId = null;
    }
    state.rmTimer.running = false;
  }

  function updateRmClockDom() {
    var clk = document.getElementById("csvh-rm-clock");
    if (clk) {
      clk.textContent = fmtSec(state.rmTimer.remainSec);
      clk.classList.toggle("running", Boolean(state.rmTimer.running));
    }
    var lbl = document.getElementById("csvh-rm-timer-label");
    if (lbl) lbl.textContent = state.rmTimer.label;
    var btn = document.getElementById("btn-rm-timer-toggle");
    if (btn) btn.textContent = state.rmTimer.running ? "⏸ Tạm dừng" : "▶ Chạy giờ";
  }

  function startRmCountdown(minutes, label, stepId) {
    stopRmTimer();
    var sec = Math.max(60, Math.round((Number(minutes) || 10) * 60));
    state.rmTimer.stepId = stepId || null;
    state.rmTimer.label = label || ("Đang đếm " + minutes + " phút");
    state.rmTimer.totalSec = sec;
    state.rmTimer.remainSec = sec;
    state.rmTimer.running = true;
    updateRmClockDom();
    state.rmTimerId = setInterval(function () {
      if (!state.rmTimer.running) { stopRmTimer(); return; }
      state.rmTimer.remainSec--;
      if (state.rmTimer.remainSec <= 0) {
        state.rmTimer.remainSec = 0;
        stopRmTimer();
        state.rmTimer.label = "⏰ Hết giờ bước này! Nghỉ mắt ngắn rồi sang bước tiếp.";
      }
      updateRmClockDom();
    }, 1000);
  }

  function toggleRmTimer() {
    if (state.rmTimer.running) {
      stopRmTimer();
      updateRmClockDom();
      return;
    }
    if (state.rmTimer.remainSec <= 0) state.rmTimer.remainSec = state.rmTimer.totalSec || 600;
    state.rmTimer.running = true;
    updateRmClockDom();
    state.rmTimerId = setInterval(function () {
      if (!state.rmTimer.running) { stopRmTimer(); return; }
      state.rmTimer.remainSec--;
      if (state.rmTimer.remainSec <= 0) {
        state.rmTimer.remainSec = 0;
        stopRmTimer();
        state.rmTimer.label = "⏰ Hết giờ bước này! Nghỉ mắt ngắn rồi sang bước tiếp.";
      }
      updateRmClockDom();
    }, 1000);
  }

  function resetRmTimer() {
    stopRmTimer();
    state.rmTimer.remainSec = state.rmTimer.totalSec || 600;
    updateRmClockDom();
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function fmtSec(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  function fmtPts(n) {
    return (Math.round(Number(n || 0) * 100) / 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1").replace(".", ",");
  }

  function csvhPriceVnd() { return PW ? PW.formatVnd(PW.getPrice ? PW.getPrice() : 35000) : "35.000đ"; }
  function csvhPriceShort() { return (PW && PW.formatShort) ? PW.formatShort(PW.getPrice ? PW.getPrice() : 35000) : "35k"; }

  function renderTopbar() {
    var unlocked = isCsvhUnlocked();
    var reason = PW ? PW.getUnlockReason() : "purchased";
    var pVnd = csvhPriceVnd();
    var pShort = csvhPriceShort();
    var pct = store.attempts ? Math.round((store.correctAttempts / store.attempts) * 100) : 0;
    var planChip = unlocked
      ? (reason === "admin" || reason === "ctv"
          ? '<span class="csvh-chip gold">👑 ' + (reason === "admin" ? "Admin" : "CTV") + ' · Mở Full</span>'
          : '<span class="csvh-chip teal">👑 Đã mở Full · ' + esc(pShort) + '</span>')
      : '<button type="button" class="csvh-btn sm amber" id="btn-csvh-open-paywall-top">🔒 Mở khóa ' + esc(pVnd) + '</button>';
    var adminSimBtn = (PW && PW.isAdminReal())
      ? '<button type="button" class="csvh-btn sm" id="btn-csvh-sim-lock">' + (PW.isSimulateFree() ? "🔓 Thoát xem thử khóa" : "👁 Xem thử khóa " + esc(pShort)) + '</button>'
      : '';
    return '<header class="csvh-topbar">' +
      '<div class="csvh-brand">' +
        '<div class="csvh-logo-ico" aria-hidden="true">🏛️</div>' +
        '<div>' +
          '<div class="csvh-logo-txt">Cơ Sở Văn Hóa Việt Nam</div>' +
          '<div class="csvh-brand-sub">LMS Của NDT · 3 Tín chỉ (2026) · ' + BANK.totalQuestions.toLocaleString("vi-VN") + ' câu TN + 8 Tự luận + 9 Mind Map + Tài liệu chi tiết</div>' +
        '</div>' +
      '</div>' +
      '<div class="csvh-top-actions">' +
        (unlocked ? '<span class="csvh-chip teal">Đã thuộc: <strong>' + store.masteredIds.length + '/' + BANK.totalQuestions + '</strong></span>' : '') +
        (unlocked && store.attempts ? '<span class="csvh-chip">Đúng: <strong>' + pct + '%</strong></span>' : '') +
        planChip +
        adminSimBtn +
        '<a class="csvh-btn sm" href="../index.html">← LMS Của NDT</a>' +
        '<a class="csvh-btn sm zalo" href="' + ZALO_GROUP + '" target="_blank" rel="noopener noreferrer">💬 Nhóm Zalo</a>' +
        '<button type="button" class="lms-theme-btn" data-lms-theme-toggle data-compact>🌙 Tối</button>' +
      '</div>' +
    '</header>';
  }

  function renderLockedGate() {
    var pVnd = csvhPriceVnd();
    var pShort = csvhPriceShort();
    var pending = PW ? PW.getPendingRequest() : null;
    var pendingHtml = pending
      ? '<div class="csvh-pw-banner info" style="background:rgba(14,165,233,0.12);color:inherit;margin-bottom:1rem;">⏳ <strong>Đơn mở khóa ' + esc(pVnd) + ' của bạn đang chờ duyệt!</strong> Mã CK: <code>' + esc(pending.txCode) + '</code>. Bấm <strong>Kiểm tra mở khóa</strong> sau khi Admin/CTV duyệt.</div>'
      : '';
    return '<section class="csvh-lock-wall" aria-label="Mở khóa học phần Cơ Sở Văn Hóa Việt Nam">' +
      '<div class="csvh-lock-top">' +
        '<div style="flex:1;min-width:250px;">' +
          '<span class="csvh-lock-kicker">🔒 Học phần trả phí · Mở khóa trọn đời</span>' +
          '<h1>Cơ sở văn hóa Việt Nam (3 TC · 2026)</h1>' +
          '<p class="csvh-card-sub">Muốn xem tài liệu ôn tập, ngân hàng câu hỏi và làm đề thi thử Cơ sở văn hóa Việt Nam, bạn cần mở khóa gói trọn đời <strong>' + esc(pVnd) + '</strong> (hoặc có VIP Full theo tháng / tài khoản CTV).</p>' +
        '</div>' +
        '<div class="csvh-lock-price-box">' +
          '<small>Mở khóa trọn đời</small>' +
          '<strong>' + esc(pVnd) + '</strong>' +
          '<span>Thanh toán 1 lần · Học không giới hạn</span>' +
        '</div>' +
      '</div>' +

      '<div class="csvh-lock-reason" id="csvh-lock-reason">' +
        '<strong>📌 Lý do mức phí ' + esc(pVnd) + ':</strong> Học phần Cơ sở văn hóa Việt Nam tổng hợp khối lượng học liệu cực lớn gồm <strong>rất nhiều câu trắc nghiệm và tự luận</strong>: cụ thể <strong>1.180 câu trắc nghiệm</strong> đã giải &amp; giải thích chi tiết (từ 10 bộ đề gốc), <strong>8 dàn ý tự luận trọng tâm</strong> chuẩn 3 phần kèm bảng điểm tự chấm, <strong>5 chuyên đề phân tích sâu (Làng xã, Tín ngưỡng, Dương tính Chăm, Loại hình &amp; Ẩm thực)</strong>, <strong>50 câu Tục ngữ – Ca dao dẫn chứng kèm ví dụ thực tiễn</strong>, <strong>đề thi thử chuẩn cấu trúc 2026 (15 TN 3đ + 2 TL 7đ)</strong>, <strong>Lộ trình 4 tiếng chinh phục CSVH (4 chặng · 12 bước có bấm giờ)</strong>, <strong>Đề cương chi tiết 2026–2027</strong>, <strong>tài liệu ôn tập 5 chương kèm 18 hình minh họa</strong> và <strong>9 Mind Map minh họa sắc nét (1 bản tổng hợp + 8 chủ đề cốt lõi)</strong>.' +
      '</div>' +

      pendingHtml +

      '<div class="csvh-lock-grid">' +
        '<button type="button" class="csvh-lock-card" data-open-csvh-pw>' +
          '<span class="csvh-lock-badge">🔒 Cần nạp ' + esc(pShort) + '</span>' +
          '<strong>⚡ Lộ trình 4 tiếng + Thi thử chuẩn 2026 (10đ)</strong>' +
          '<p>4 chặng × 60 phút có bấm giờ, checklist tự lưu và đề trộn chuẩn 15 câu TN (3,0đ) + 2 câu TL (7,0đ) kèm đáp án &amp; bảng điểm tự chấm.</p>' +
        '</button>' +
        '<button type="button" class="csvh-lock-card" data-open-csvh-pw>' +
          '<span class="csvh-lock-badge">🔒 Cần nạp ' + esc(pShort) + '</span>' +
          '<strong>🎯 Ngân hàng 1.180 câu Trắc nghiệm đầy đủ</strong>' +
          '<p>Lọc sạch từ 1.495 câu gốc (10 bộ đề), đủ đáp án &amp; giải thích chuẩn giáo trình Trần Ngọc Thêm &amp; Trần Quốc Vượng; luyện theo 4 chương, 10 đề gốc, ôn câu sai và tìm kiếm.</p>' +
        '</button>' +
        '<button type="button" class="csvh-lock-card" data-open-csvh-pw>' +
          '<span class="csvh-lock-badge">🔒 Cần nạp ' + esc(pShort) + '</span>' +
          '<strong>✍️ 8 Dàn ý Tự luận + 9 Mind Map minh họa</strong>' +
          '<p>Đủ 4 chủ đề Chương 1–2 (3,0đ) &amp; 4 chủ đề Chương 3–4 (4,0đ) chuẩn Mở – Thân – Kết, kèm 9 sơ đồ tư duy minh họa vẽ tay màu nước phóng to sắc nét.</p>' +
        '</button>' +
        '<button type="button" class="csvh-lock-card" data-open-csvh-pw>' +
          '<span class="csvh-lock-badge">🔒 Cần nạp ' + esc(pShort) + '</span>' +
          '<strong>📖 Tài liệu ôn tập chi tiết 5 chương + 50 Tục ngữ–Ca dao</strong>' +
          '<p>Đầy đủ 11 bảng so sánh, 18 hình minh họa sắc nét, 50 câu Tục ngữ – Ca dao dẫn chứng kèm ví dụ thực tiễn, 35 phiếu Active Recall, 8 bẫy trắc nghiệm thường gặp và đề cương 3 TC năm 2026.</p>' +
        '</button>' +
      '</div>' +

      '<div class="csvh-lock-actions">' +
        '<button type="button" class="csvh-btn amber" id="btn-csvh-unlock-35k">🔓 Nạp ' + esc(pVnd) + ' mở khóa trọn bộ CSVH</button>' +
        '<button type="button" class="csvh-btn primary" id="btn-csvh-recheck-lock">↻ Tôi đã nạp, kiểm tra mở khóa</button>' +
      '</div>' +
      '<div id="csvh-lock-fb" style="margin-top:0.65rem;font-size:0.84rem;font-weight:600;"></div>' +
      '<p class="csvh-lock-note">💡 Học viên đã có <strong>VIP Full theo tháng</strong> hoặc <strong>Cộng tác viên đang hoạt động</strong> sẽ tự động được mở khóa sau khi đăng nhập Google. Có mã giảm giá CTV có thể nhập trực tiếp trong khung thanh toán.</p>' +
    '</section>';
  }

  function renderNavTabs() {
    var tabs = [
      { id: "exam2026", title: "📝 Thi thử chuẩn đề 2026", sub: "15 câu TN (3đ) + 2 câu TL (7đ)" },
      { id: "roadmap4h", title: "⚡ Lộ trình 4 tiếng", sub: "4 giờ · 12 bước · Chinh phục 8,5–10đ" },
      { id: "mindmaps", title: "🗺️ Mind Map (" + MINDMAPS.length + " sơ đồ)", sub: "1 tổng hợp + 8 chủ đề cốt lõi" },
      { id: "bank", title: "🎯 Ngân hàng " + BANK.totalQuestions.toLocaleString("vi-VN") + " câu", sub: "4 chương · 10 bộ đề · Ôn câu sai" },
      { id: "study", title: "📖 Tài liệu ôn tập chi tiết", sub: "5 chương · 18 hình · 50 Tục ngữ–Ca dao" },
      { id: "essays", title: "✍️ 8 dàn ý tự luận", sub: "Câu 1 (3đ) · Câu 2 (4đ) · Che tự nhớ" }
    ];
    return '<nav class="csvh-nav-tabs" role="tablist" aria-label="Chế độ học Cơ sở văn hóa Việt Nam">' +
      tabs.map(function (t) {
        var active = state.tab === t.id;
        return '<button type="button" class="csvh-nav-tab ' + (active ? "active" : "") + '" data-tab="' + t.id + '" role="tab" aria-selected="' + active + '">' +
          '<strong>' + esc(t.title) + '</strong><span>' + esc(t.sub) + '</span>' +
        '</button>';
      }).join("") +
    '</nav>';
  }

  /* ==================== TAB 1: THI THỬ CHUẨN ĐỀ 2026 (10 ĐIỂM) ==================== */
  function startOfficialExam2026() {
    stopTimer();
    // Draw 15 balanced single-choice questions across Ch1..Ch4 (4 + 4 + 4 + 3 = 15)
    var quotas = [
      { ch: 1, n: 4 },
      { ch: 2, n: 4 },
      { ch: 3, n: 4 },
      { ch: 4, n: 3 }
    ];
    var picked = [];
    var usedIds = {};
    quotas.forEach(function (qSpec) {
      var pool = shuffle(BANK.questions.filter(function (x) { return x.chapter === qSpec.ch && !isMultiQuestion(x); }));
      for (var i = 0; i < Math.min(qSpec.n, pool.length); i++) {
        picked.push(pool[i]);
        usedIds[pool[i].id] = true;
      }
    });
    if (picked.length < 15) {
      var rest = shuffle(BANK.questions.filter(function (x) { return !usedIds[x.id] && !isMultiQuestion(x); }));
      while (picked.length < 15 && rest.length) picked.push(rest.shift());
    }
    var items = shuffle(picked).map(function (q) { return buildSessionItem(q, state.shuffleOpts); });

    var ch12Pool = STUDY.essayTopics.filter(function (e) { return e.group === "ch12"; });
    var ch34Pool = STUDY.essayTopics.filter(function (e) { return e.group === "ch34"; });
    var essay1 = state.selEssay1
      ? (ch12Pool.find(function (e) { return e.num === state.selEssay1; }) || ch12Pool[0])
      : ch12Pool[Math.floor(Math.random() * ch12Pool.length)];
    var essay2 = state.selEssay2
      ? (ch34Pool.find(function (e) { return e.num === state.selEssay2; }) || ch34Pool[0])
      : ch34Pool[Math.floor(Math.random() * ch34Pool.length)];

    state.exam2026 = {
      items: items,
      curIdx: 0,
      answers: {},
      essay1: essay1,
      essay2: essay2,
      essay1Text: "",
      essay2Text: "",
      rubric1: {},
      rubric2: {},
      submitted: false,
      remainSec: STUDY.examFormat2026.durationMin * 60
    };

    state.timerId = setInterval(function () {
      if (!state.exam2026 || state.exam2026.submitted) { stopTimer(); return; }
      state.exam2026.remainSec--;
      var el = document.getElementById("csvh-exam-timer");
      if (el) {
        el.textContent = "⏱ " + fmtSec(state.exam2026.remainSec);
        if (state.exam2026.remainSec <= 300) el.classList.add("low");
      }
      if (state.exam2026.remainSec <= 0) {
        submitOfficialExam2026();
      }
    }, 1000);
    render();
  }

  function submitOfficialExam2026() {
    if (!state.exam2026 || state.exam2026.submitted) return;
    stopTimer();
    var ex = state.exam2026;
    ex.submitted = true;
    var okCount = 0;
    ex.items.forEach(function (it, idx) {
      var ok = isAnswerCorrect(it, ex.answers[idx]);
      if (ok) okCount++;
      recordOutcome(it.q.id, ok);
    });
    ex.mcqOk = okCount;
    ex.mcqScore = Math.round(okCount * 0.2 * 100) / 100;
    store.examHistory.push({
      ts: Date.now(),
      type: "Đề chuẩn 2026",
      mcqOk: okCount,
      mcqScore: ex.mcqScore,
      essay1Title: ex.essay1.title,
      essay2Title: ex.essay2.title
    });
    saveStore();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function calcEssayScore(essay, rubricState) {
    var sum = 0;
    essay.rubric.forEach(function (r, idx) {
      if (rubricState[idx]) sum += Number(r.max) || 0;
    });
    return Math.round(sum * 100) / 100;
  }

  function renderExam2026Tab() {
    var fmt = STUDY.examFormat2026;
    var ch12 = STUDY.essayTopics.filter(function (e) { return e.group === "ch12"; });
    var ch34 = STUDY.essayTopics.filter(function (e) { return e.group === "ch34"; });

    if (!state.exam2026) {
      var histHtml = "";
      if (store.examHistory.length) {
        var recent = store.examHistory.slice(-5).reverse();
        histHtml = '<div class="csvh-panel">' +
          '<div class="csvh-sec-title">📊 Lịch sử thi thử gần đây</div>' +
          '<div class="csvh-table-wrap"><table class="csvh-table"><thead><tr><th>Thời gian</th><th>Phần Trắc nghiệm (3,0đ)</th><th>Câu 1 (3đ)</th><th>Câu 2 (4đ)</th></tr></thead><tbody>' +
          recent.map(function (h) {
            var d = new Date(h.ts);
            var ds = d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) + " " + d.toLocaleDateString("vi-VN");
            return '<tr><td>' + esc(ds) + '</td><td><strong>' + h.mcqOk + '/15 câu (' + fmtPts(h.mcqScore) + 'đ)</strong></td><td>' + esc(h.essay1Title) + '</td><td>' + esc(h.essay2Title) + '</td></tr>';
          }).join("") +
          '</tbody></table></div></div>';
      }

      return '<section class="csvh-hero-banner">' +
        '<div>' +
          '<span class="csvh-kicker">CẤU TRÚC ĐỀ THI CHÍNH THỨC · 3 TÍN CHỈ (2026)</span>' +
          '<h1>Thi Thử Chuẩn Đề CSVHVN (Thang 10 Điểm)</h1>' +
          '<p>Đề thi tự động rút cân bằng từ ngân hàng <strong>' + BANK.totalQuestions.toLocaleString("vi-VN") + ' câu trắc nghiệm</strong> + <strong>2 câu Tự luận đúng phạm vi Chương 1–2 &amp; Chương 3–4</strong>, kèm bảng tiêu chí tự chấm điểm chi tiết theo giáo trình GS.TSKH. Trần Ngọc Thêm (2024).</p>' +
        '</div>' +
        '<div class="csvh-blueprint-box">' +
          '<div class="csvh-bp-row"><span>(1) Trắc nghiệm (15 câu × 0,2đ)</span><strong>3,0 điểm</strong></div>' +
          '<div class="csvh-bp-row"><span>(2) Tự luận Câu 1 (Chương 1 &amp; 2)</span><strong>3,0 điểm</strong></div>' +
          '<div class="csvh-bp-row"><span>(2) Tự luận Câu 2 (Chương 3 &amp; 4)</span><strong>4,0 điểm</strong></div>' +
          '<div class="csvh-bp-row"><span>Tổng thời gian &amp; thang điểm</span><strong>60 phút · 10,0đ</strong></div>' +
        '</div>' +
      '</section>' +
      '<div class="csvh-panel">' +
        '<div class="csvh-sec-title">⚙️ Tùy chọn đề thi thử 2026</div>' +
        '<div class="csvh-card-grid">' +
          '<div class="csvh-card">' +
            '<h3>Câu 1 Tự luận (3,0đ · Chương 1–2)</h3>' +
            '<select id="sel-essay-1" class="csvh-select">' +
              '<option value="0"' + (state.selEssay1 === 0 ? " selected" : "") + '>🎲 Rút ngẫu nhiên trong 4 chủ đề Chương 1–2</option>' +
              ch12.map(function (e) {
                return '<option value="' + e.num + '"' + (state.selEssay1 === e.num ? " selected" : "") + '>Chủ đề ' + e.num + ': ' + esc(e.title) + '</option>';
              }).join("") +
            '</select>' +
          '</div>' +
          '<div class="csvh-card">' +
            '<h3>Câu 2 Tự luận (4,0đ · Chương 3–4)</h3>' +
            '<select id="sel-essay-2" class="csvh-select">' +
              '<option value="0"' + (state.selEssay2 === 0 ? " selected" : "") + '>🎲 Rút ngẫu nhiên trong 4 chủ đề Chương 3–4</option>' +
              ch34.map(function (e) {
                return '<option value="' + e.num + '"' + (state.selEssay2 === e.num ? " selected" : "") + '>Chủ đề ' + e.num + ': ' + esc(e.title) + '</option>';
              }).join("") +
            '</select>' +
          '</div>' +
        '</div>' +
        '<div class="csvh-toolbar" style="margin-bottom:0;">' +
          '<button type="button" class="csvh-btn primary" id="btn-start-exam2026">🚀 Bắt đầu làm Đề thi chuẩn 2026 (60 phút)</button>' +
          '<button type="button" class="csvh-btn amber" id="btn-go-roadmap4h">⚡ Lộ trình 4 tiếng chinh phục CSVH</button>' +
          '<button type="button" class="csvh-btn" id="btn-go-mindmaps">🗺️ Xem ' + MINDMAPS.length + ' Mind Map cốt lõi</button>' +
          '<button type="button" class="csvh-btn" id="btn-go-deep">⭐ 5 Chuyên đề phân tích sâu</button>' +
          '<button type="button" class="csvh-btn" id="btn-go-proverbs">📜 Kho 50 Tục ngữ – Ca dao</button>' +
          '<button type="button" class="csvh-btn" id="btn-go-syllabus2026">📑 Đề cương 2026–2027 (Mới)</button>' +
          '<button type="button" class="csvh-btn" id="btn-go-bank">🎯 Vào luyện toàn bộ ' + BANK.totalQuestions.toLocaleString("vi-VN") + ' câu</button>' +
          '<button type="button" class="csvh-btn" id="btn-go-study">📖 Đọc tài liệu ôn tập trước</button>' +
        '</div>' +
      '</div>' +
      histHtml;
    }

    var ex = state.exam2026;
    if (!ex.submitted) {
      var ansCount = Object.keys(ex.answers).length;
      var cur = ex.items[ex.curIdx];
      var chosen = ex.answers[ex.curIdx];

      return '<div class="csvh-panel">' +
        '<div class="csvh-quiz-head">' +
          '<div>' +
            '<strong>📝 ĐỀ THI THỬ CHUẨN 2026 — CƠ SỞ VĂN HÓA VIỆT NAM</strong>' +
            '<div class="csvh-brand-sub">Trắc nghiệm đã chọn: ' + ansCount + '/15 câu · Tự luận: 2 câu (Chương 1–2 &amp; 3–4)</div>' +
          '</div>' +
          '<div class="csvh-top-actions">' +
            '<span class="csvh-timer ' + (ex.remainSec <= 300 ? "low" : "") + '" id="csvh-exam-timer">⏱ ' + fmtSec(ex.remainSec) + '</span>' +
            '<button type="button" class="csvh-btn sm primary" id="btn-submit-exam2026">✓ Nộp bài &amp; Chấm điểm</button>' +
            '<button type="button" class="csvh-btn sm" id="btn-exit-exam2026">✕ Thoát đề</button>' +
          '</div>' +
        '</div>' +

        '<div class="csvh-sec-title"><span>PHẦN I. TRẮC NGHIỆM (3,0 điểm · 15 câu × 0,2đ)</span><span class="csvh-chip">Câu ' + (ex.curIdx + 1) + ' / 15</span></div>' +
        '<div class="csvh-jump-strip">' +
          ex.items.map(function (_it, i) {
            var cls = "csvh-jump-btn";
            if (i === ex.curIdx) cls += " cur";
            if (ex.answers[i] !== undefined) cls += " ans";
            return '<button type="button" class="' + cls + '" data-ex-jump="' + i + '">' + (i + 1) + '</button>';
          }).join("") +
        '</div>' +

        '<div class="csvh-q-box">' +
          '<div class="csvh-q-meta">' +
            '<span class="csvh-chip teal">Câu ' + (ex.curIdx + 1) + '/15 · 0,2đ</span>' +
            '<span class="csvh-chip">Chương ' + cur.q.chapter + '</span>' +
            '<span class="csvh-chip">Mã ngân hàng #' + cur.q.id + '</span>' +
          '</div>' +
          '<div class="csvh-q-stem">' + esc(cur.q.q) + '</div>' +
          '<div class="csvh-opts">' +
            cur.displayOpts.map(function (opt, oi) {
              var sel = chosen === oi;
              return '<button type="button" class="csvh-opt ' + (sel ? "selected" : "") + '" data-ex-opt="' + oi + '">' +
                '<span class="csvh-opt-ltr">' + LETTERS[oi] + '</span><span>' + esc(opt) + '</span>' +
              '</button>';
            }).join("") +
          '</div>' +
        '</div>' +
        '<div class="csvh-toolbar">' +
          '<button type="button" class="csvh-btn sm" id="ex-prev"' + (ex.curIdx === 0 ? " disabled" : "") + '>← Câu trước</button>' +
          '<button type="button" class="csvh-btn sm primary" id="ex-next"' + (ex.curIdx === 14 ? " disabled" : "") + '>Câu tiếp →</button>' +
        '</div>' +

        '<div class="csvh-sec-title" style="margin-top:1.2rem;"><span>PHẦN II. TỰ LUẬN (7,0 điểm · Gõ dàn ý / bài làm để đối chiếu đáp án khi nộp)</span></div>' +
        '<div class="csvh-essay-block">' +
          '<span class="csvh-chip gold">Câu 1 · 3,0 điểm · Nội dung Chương 1 và Chương 2</span>' +
          '<h3>Chủ đề: ' + esc(ex.essay1.title) + '</h3>' +
          '<p class="csvh-card-sub" style="margin-bottom:0.65rem;"><strong>Yêu cầu:</strong> ' + esc(ex.essay1.requirement || "Trình bày đầy đủ Mở đầu – Nội dung kèm dẫn chứng – Kết luận.") + '</p>' +
          '<textarea id="ex-essay1-txt" class="csvh-textarea" placeholder="Gõ dàn ý hoặc bài làm Câu 1 (Mở đầu, các luận điểm chính, ví dụ/ca dao, Kết luận)...">' + esc(ex.essay1Text) + '</textarea>' +
        '</div>' +

        '<div class="csvh-essay-block">' +
          '<span class="csvh-chip gold">Câu 2 · 4,0 điểm · Nội dung Chương 3 và Chương 4</span>' +
          '<h3>Chủ đề: ' + esc(ex.essay2.title) + '</h3>' +
          '<p class="csvh-card-sub" style="margin-bottom:0.65rem;"><strong>Yêu cầu:</strong> ' + esc(ex.essay2.requirement || "Trình bày đầy đủ Mở đầu – Nội dung kèm dẫn chứng – Kết luận.") + '</p>' +
          '<textarea id="ex-essay2-txt" class="csvh-textarea" placeholder="Gõ dàn ý hoặc bài làm Câu 2 (Mở đầu, các luận điểm chính, ví dụ/ca dao, Kết luận)...">' + esc(ex.essay2Text) + '</textarea>' +
        '</div>' +

        '<div class="csvh-toolbar" style="justify-content:flex-end;margin-bottom:0;">' +
          '<button type="button" class="csvh-btn primary" id="btn-submit-exam2026-bottom">✓ Nộp toàn bộ đề thi &amp; Mở đáp án chấm điểm</button>' +
        '</div>' +
      '</div>';
    }

    // Submitted view: auto-graded MCQ + rubric self-graded Essay 1 & Essay 2
    var e1Score = calcEssayScore(ex.essay1, ex.rubric1);
    var e2Score = calcEssayScore(ex.essay2, ex.rubric2);
    var totalScore = Math.round((ex.mcqScore + e1Score + e2Score) * 100) / 100;
    var rank = totalScore >= 8.5 ? "Xuất sắc (A)" : totalScore >= 8.0 ? "Giỏi (B+)" : totalScore >= 7.0 ? "Khá (B)" : totalScore >= 5.0 ? "Trung bình (C)" : "Cần ôn thêm";

    function renderEssayGradeBox(label, essay, userText, rubricObj, keyPrefix) {
      return '<div class="csvh-essay-block">' +
        '<div class="csvh-card-head">' +
          '<span class="csvh-chip gold">' + esc(label) + '</span>' +
          '<strong style="color:#0D9488;">Điểm tự chấm: ' + fmtPts(calcEssayScore(essay, rubricObj)) + ' / ' + fmtPts(essay.points) + 'đ</strong>' +
        '</div>' +
        '<h3>' + esc(essay.title) + '</h3>' +
        (userText.trim()
          ? '<div class="csvh-essay-part" style="margin-bottom:0.65rem;"><strong>Bài làm của bạn:</strong><br>' + esc(userText).replace(/\n/g, "<br>") + '</div>'
          : '<div class="csvh-card-sub" style="margin-bottom:0.55rem;"><em>(Bạn chưa gõ bài làm — hãy nhẩm các ý rồi tick tiêu chí mình nhớ được ở dưới.)</em></div>') +
        '<div class="csvh-essay-part">' +
          '<strong>Đáp án dàn ý chuẩn 3 phần:</strong><br>' +
          '<strong>• Mở đầu:</strong> ' + esc(essay.intro) + '<br>' +
          essay.bodyItems.map(function (b) { return '• ' + renderRuns(b.runs); }).join("<br>") + '<br>' +
          '<strong>• Kết luận:</strong> ' + esc(essay.conclusion) +
        '</div>' +
        '<div class="csvh-rubric-list">' +
          essay.rubric.map(function (r, idx) {
            var chk = Boolean(rubricObj[idx]);
            return '<div class="csvh-rubric-item">' +
              '<label><input type="checkbox" data-rubric="' + keyPrefix + '" data-ridx="' + idx + '"' + (chk ? " checked" : "") + ' /><span>' + esc(r.criterion) + '</span></label>' +
              '<span class="csvh-rubric-pts">+' + fmtPts(r.max) + 'đ</span>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</div>';
    }

    return '<div class="csvh-panel">' +
      '<div class="csvh-quiz-head">' +
        '<div><strong>🎓 KẾT QUẢ ĐỀ THI CHUẨN 2026</strong><div class="csvh-brand-sub">Tick vào các ý tự luận bạn làm đúng để tính tổng thang 10 điểm.</div></div>' +
        '<div class="csvh-top-actions">' +
          '<button type="button" class="csvh-btn sm primary" id="btn-new-exam2026">🔄 Làm đề mới</button>' +
          '<button type="button" class="csvh-btn sm" id="btn-exit-exam2026">← Về tùy chọn đề</button>' +
        '</div>' +
      '</div>' +
      '<div class="csvh-score-hero">' +
        '<div class="csvh-score-card"><strong>' + fmtPts(ex.mcqScore) + ' / 3đ</strong><span>Trắc nghiệm (' + ex.mcqOk + '/15 câu)</span></div>' +
        '<div class="csvh-score-card"><strong>' + fmtPts(e1Score) + ' / 3đ</strong><span>Tự luận Câu 1 (Ch.1–2)</span></div>' +
        '<div class="csvh-score-card"><strong>' + fmtPts(e2Score) + ' / 4đ</strong><span>Tự luận Câu 2 (Ch.3–4)</span></div>' +
        '<div class="csvh-score-card total"><strong>' + fmtPts(totalScore) + ' / 10đ</strong><span>' + esc(rank) + '</span></div>' +
      '</div>' +

      renderEssayGradeBox("Tự luận Câu 1 · 3,0đ (Chương 1–2)", ex.essay1, ex.essay1Text, ex.rubric1, "r1") +
      renderEssayGradeBox("Tự luận Câu 2 · 4,0đ (Chương 3–4)", ex.essay2, ex.essay2Text, ex.rubric2, "r2") +

      '<div class="csvh-sec-title" style="margin-top:1.1rem;">📋 Chi tiết 15 câu Trắc nghiệm (0,2đ/câu)</div>' +
      ex.items.map(function (it, idx) {
        var ch = ex.answers[idx];
        var ok = isAnswerCorrect(it, ch);
        return '<div class="csvh-bank-item">' +
          '<div class="csvh-q-meta">' +
            '<span class="csvh-chip ' + (ok ? "teal" : "gold") + '">' + (ok ? "✓ Đúng (+0,2đ)" : "✗ Sai (0đ)") + '</span>' +
            '<span class="csvh-chip">Câu ' + (idx + 1) + ' · Chương ' + it.q.chapter + '</span>' +
          '</div>' +
          '<strong>' + esc(it.q.q) + '</strong>' +
          '<div class="csvh-bank-opts">' +
            it.displayOpts.map(function (opt, oi) {
              var isRight = oi === it.correctDisplay;
              var isUser = ch === oi;
              var cls = "csvh-bank-opt" + (isRight ? " right" : "");
              var tag = isRight ? " ✓ Đáp án đúng" : (isUser ? " ✗ Bạn chọn" : "");
              return '<div class="' + cls + '">' + LETTERS[oi] + '. ' + esc(opt) + (tag ? ' <em>' + tag + '</em>' : '') + '</div>';
            }).join("") +
          '</div>' +
          '<div class="csvh-explain ' + (ok ? "" : "bad") + '"><strong>Giải thích:</strong> ' + esc(it.q.explanation) + '</div>' +
        '</div>';
      }).join("") +
    '</div>';
  }

  /* ==================== TAB 2: NGÂN HÀNG 1.180 CÂU HỎI ==================== */
  function startBankSession(title, questions, mode) {
    stopTimer();
    if (!questions.length) return;
    state.tab = "bank";
    state.bankSub = "session";
    state.session = {
      title: title,
      mode: mode, // "practice" | "exam"
      items: questions.map(function (q) { return buildSessionItem(q, state.shuffleOpts); }),
      curIdx: 0,
      answers: {},
      checked: {},
      startedAt: Date.now(),
      finishedAt: null
    };
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderBankTab() {
    if (state.bankSub === "session" && state.session) return renderBankSession();
    if (state.bankSub === "summary" && state.session) return renderBankSummary();
    if (state.bankSub === "search") return renderBankSearch();

    var pct = store.attempts ? Math.round((store.correctAttempts / store.attempts) * 100) : 0;

    var chCards = CHAPTER_INFO.map(function (ch) {
      var qs = BANK.questions.filter(function (q) { return q.chapter === ch.num; });
      var m = qs.filter(function (q) { return store.masteredIds.indexOf(q.id) >= 0; }).length;
      var p = qs.length ? Math.round((m / qs.length) * 100) : 0;
      return '<article class="csvh-card">' +
        '<div class="csvh-card-head">' +
          '<span class="csvh-chip teal">Chương ' + ch.num + '</span>' +
          '<span class="csvh-chip">' + qs.length + ' câu</span>' +
        '</div>' +
        '<h3>' + esc(ch.title) + '</h3>' +
        '<p class="csvh-card-sub">' + esc(ch.desc) + '</p>' +
        '<div class="csvh-bar"><div class="csvh-bar-fill" style="width:' + p + '%"></div></div>' +
        '<div class="csvh-card-sub">Đã thuộc: <strong>' + m + '/' + qs.length + '</strong> (' + p + '%)</div>' +
        '<div class="csvh-btn-row">' +
          '<button type="button" class="csvh-btn sm primary" data-drill-ch="' + ch.num + '" data-drill-n="all">▶ Luyện tất cả (' + qs.length + ')</button>' +
          '<button type="button" class="csvh-btn sm" data-drill-ch="' + ch.num + '" data-drill-n="25">🎲 Trộn 25 câu</button>' +
          '<button type="button" class="csvh-btn sm" data-exam-ch="' + ch.num + '">⏱ Thi 15 câu</button>' +
        '</div>' +
      '</article>';
    }).join("");

    var setCards = BANK.examSets.map(function (st) {
      var qs = BANK.questions.filter(function (q) { return q.deNums && q.deNums.indexOf(st.num) >= 0; });
      var m = qs.filter(function (q) { return store.masteredIds.indexOf(q.id) >= 0; }).length;
      var p = qs.length ? Math.round((m / qs.length) * 100) : 0;
      return '<article class="csvh-card">' +
        '<div class="csvh-card-head">' +
          '<span class="csvh-chip gold">Đề ' + st.num + '</span>' +
          '<span class="csvh-chip">' + qs.length + ' câu</span>' +
        '</div>' +
        '<h3>' + esc(st.title) + '</h3>' +
        '<div class="csvh-bar"><div class="csvh-bar-fill" style="width:' + p + '%"></div></div>' +
        '<div class="csvh-card-sub">Đã thuộc: <strong>' + m + '/' + qs.length + '</strong> (' + p + '%)</div>' +
        '<div class="csvh-btn-row">' +
          '<button type="button" class="csvh-btn sm primary" data-drill-set="' + st.num + '" data-set-mode="practice">▶ Luyện bộ đề này</button>' +
          '<button type="button" class="csvh-btn sm" data-drill-set="' + st.num + '" data-set-mode="exam">⏱ Thi thử 25 câu</button>' +
        '</div>' +
      '</article>';
    }).join("");

    return '<div class="csvh-kpi-grid">' +
      '<div class="csvh-kpi"><strong>' + BANK.totalQuestions.toLocaleString("vi-VN") + '</strong><span>Tổng câu duy nhất (từ 1.495 câu gốc)</span></div>' +
      '<div class="csvh-kpi"><strong>' + store.masteredIds.length + '</strong><span>Câu đã nắm vững</span></div>' +
      '<div class="csvh-kpi"><strong>' + store.wrongIds.length + '</strong><span>Câu làm sai cần ôn</span></div>' +
      '<div class="csvh-kpi"><strong>' + pct + '%</strong><span>Độ chính xác (' + store.attempts + ' lượt)</span></div>' +
    '</div>' +

    '<div class="csvh-panel">' +
      '<div class="csvh-sec-title"><span>⚡ Luyện nhanh toàn ngân hàng</span></div>' +
      '<div class="csvh-toolbar" style="margin-bottom:0;">' +
        '<button type="button" class="csvh-btn primary" data-quick-exam="15">🎲 Thi nhanh 15 câu (3đ)</button>' +
        '<button type="button" class="csvh-btn" data-quick-exam="30">⚡ Thi thử 30 câu</button>' +
        '<button type="button" class="csvh-btn" data-quick-exam="50">🔥 Marathon 50 câu</button>' +
        '<button type="button" class="csvh-btn amber" id="btn-drill-wrong"' + (store.wrongIds.length ? "" : " disabled") + '>🩺 Ôn câu sai (' + store.wrongIds.length + ')</button>' +
        '<button type="button" class="csvh-btn" id="btn-open-search">🔍 Tra cứu toàn bộ ' + BANK.totalQuestions.toLocaleString("vi-VN") + ' câu</button>' +
        '<label style="display:inline-flex;align-items:center;gap:6px;font-size:0.82rem;font-weight:700;cursor:pointer;margin-left:auto;">' +
          '<input type="checkbox" id="chk-shuffle"' + (state.shuffleOpts ? " checked" : "") + ' /> Trộn đáp án A–D' +
        '</label>' +
      '</div>' +
    '</div>' +

    '<div class="csvh-pill-row">' +
      '<button type="button" class="csvh-pill-btn ' + (state.bankViewMode === "chapters" ? "active" : "") + '" data-bvm="chapters">📚 Chia theo 4 Chương (Đề cương 2026)</button>' +
      '<button type="button" class="csvh-pill-btn ' + (state.bankViewMode === "sets" ? "active" : "") + '" data-bvm="sets">🗂 Chia theo 10 Bộ đề gốc (Đề 1–10)</button>' +
    '</div>' +
    (state.bankViewMode === "chapters"
      ? '<div class="csvh-card-grid">' + chCards + '</div>'
      : '<div class="csvh-card-grid">' + setCards + '</div>');
  }

  function renderBankSession() {
    var s = state.session;
    var cur = s.items[s.curIdx];
    var isPrac = s.mode === "practice";
    var chosen = s.answers[s.curIdx];
    var isChecked = Boolean(s.checked[s.curIdx]);
    var ok = isChecked ? isAnswerCorrect(cur, chosen) : false;

    // Show window of jump buttons (up to 40 around curIdx so 300-q sessions stay clean)
    var total = s.items.length;
    var startJ = Math.max(0, s.curIdx - 14);
    var endJ = Math.min(total, startJ + 30);
    if (endJ - startJ < 30) startJ = Math.max(0, endJ - 30);

    var jumps = [];
    for (var i = startJ; i < endJ; i++) {
      var cls = "csvh-jump-btn";
      if (i === s.curIdx) cls += " cur";
      if (s.checked[i]) {
        cls += isAnswerCorrect(s.items[i], s.answers[i]) ? " ok" : " bad";
      } else if (s.answers[i] !== undefined) {
        cls += " ans";
      }
      jumps.push('<button type="button" class="' + cls + '" data-sess-jump="' + i + '">' + (i + 1) + '</button>');
    }

    var corSet = getCorrectSet(cur);
    return '<div class="csvh-panel">' +
      '<div class="csvh-quiz-head">' +
        '<div><strong>' + esc(s.title) + '</strong><div class="csvh-brand-sub">' + (isPrac ? "Chế độ Luyện tập (xem đáp án & giải thích ngay)" : "Chế độ Thi thử (chấm điểm khi nộp bài)") + ' · Phím tắt: 1–4, ← →, Enter</div></div>' +
        '<div class="csvh-top-actions">' +
          '<span class="csvh-chip teal">Câu ' + (s.curIdx + 1) + ' / ' + total + '</span>' +
          '<button type="button" class="csvh-btn sm primary" id="btn-finish-sess">✓ Kết thúc &amp; Xem tổng kết</button>' +
          '<button type="button" class="csvh-btn sm" id="btn-back-bank">← Ngân hàng</button>' +
        '</div>' +
      '</div>' +

      '<div class="csvh-jump-strip">' +
        (startJ > 0 ? '<span class="csvh-chip">…</span>' : '') +
        jumps.join("") +
        (endJ < total ? '<span class="csvh-chip">… (' + total + ')</span>' : '') +
      '</div>' +

      '<div class="csvh-q-box">' +
        '<div class="csvh-q-meta">' +
          '<span class="csvh-chip teal">Chương ' + cur.q.chapter + '</span>' +
          '<span class="csvh-chip">Đề gốc ' + cur.q.deNum + ' · #' + cur.q.id + '</span>' +
          (cur.multi ? '<span class="csvh-chip gold">☑ Chọn nhiều đáp án</span>' : '') +
        '</div>' +
        '<div class="csvh-q-stem">' + esc(cur.q.q) + '</div>' +
        '<div class="csvh-opts">' +
          cur.displayOpts.map(function (opt, oi) {
            var isSel = Array.isArray(chosen) ? chosen.indexOf(oi) >= 0 : chosen === oi;
            var cls = "csvh-opt";
            if (isChecked) {
              if (corSet.indexOf(oi) >= 0) cls += " correct";
              else if (isSel) cls += " wrong";
            } else if (isSel) {
              cls += " selected";
            }
            return '<button type="button" class="' + cls + '" data-sess-opt="' + oi + '"' + (isChecked ? " disabled" : "") + '>' +
              '<span class="csvh-opt-ltr">' + LETTERS[oi] + '</span><span>' + esc(opt) + '</span>' +
            '</button>';
          }).join("") +
        '</div>' +
        (cur.multi && isPrac && !isChecked
          ? '<div style="margin-top:0.75rem;"><button type="button" class="csvh-btn sm primary" id="btn-check-multi">✓ Kiểm tra đáp án</button></div>'
          : '') +
        (isChecked
          ? '<div class="csvh-explain ' + (ok ? "" : "bad") + '"><strong>' + (ok ? "✓ Chính xác!" : "✗ Chưa đúng — Đáp án đúng: " + corSet.map(function (x) { return LETTERS[x]; }).join(", ")) + '</strong><br>' + esc(cur.q.explanation) + '</div>'
          : '') +
      '</div>' +

      '<div class="csvh-toolbar" style="margin-bottom:0;justify-content:space-between;">' +
        '<button type="button" class="csvh-btn sm" id="sess-prev"' + (s.curIdx === 0 ? " disabled" : "") + '>← Câu trước</button>' +
        '<button type="button" class="csvh-btn sm primary" id="sess-next">' + (s.curIdx + 1 < total ? "Câu tiếp →" : "✓ Xem kết quả") + '</button>' +
      '</div>' +
    '</div>';
  }

  function finishBankSession() {
    if (!state.session) return;
    var s = state.session;
    s.finishedAt = Date.now();
    s.items.forEach(function (it, idx) {
      if (!s.checked[idx] && s.answers[idx] !== undefined) {
        s.checked[idx] = true;
        recordOutcome(it.q.id, isAnswerCorrect(it, s.answers[idx]));
      }
    });
    state.bankSub = "summary";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderBankSummary() {
    var s = state.session;
    var okCount = 0;
    var wrongList = [];
    s.items.forEach(function (it, idx) {
      var ok = isAnswerCorrect(it, s.answers[idx]);
      if (ok) okCount++;
      else wrongList.push({ idx: idx, it: it, chosen: s.answers[idx] });
    });
    var pct = s.items.length ? Math.round((okCount / s.items.length) * 100) : 0;
    var pts3 = Math.round((okCount / Math.max(1, s.items.length)) * 3 * 100) / 100;

    return '<div class="csvh-panel">' +
      '<div class="csvh-quiz-head">' +
        '<div><strong>📊 TỔNG KẾT: ' + esc(s.title) + '</strong></div>' +
        '<div class="csvh-top-actions">' +
          (wrongList.length ? '<button type="button" class="csvh-btn sm amber" id="btn-retry-wrong-sess">🩺 Làm lại ' + wrongList.length + ' câu sai</button>' : '') +
          '<button type="button" class="csvh-btn sm primary" id="btn-back-bank">← Về Ngân hàng câu hỏi</button>' +
        '</div>' +
      '</div>' +
      '<div class="csvh-score-hero">' +
        '<div class="csvh-score-card total"><strong>' + okCount + '/' + s.items.length + '</strong><span>Số câu đúng (' + pct + '%)</span></div>' +
        '<div class="csvh-score-card"><strong>' + fmtPts(pts3) + ' / 3đ</strong><span>Quy đổi thang TN 3,0đ</span></div>' +
        '<div class="csvh-score-card"><strong>' + wrongList.length + '</strong><span>Câu sai / bỏ trống</span></div>' +
        '<div class="csvh-score-card"><strong>' + fmtSec(((s.finishedAt || Date.now()) - s.startedAt) / 1000) + '</strong><span>Thời gian làm bài</span></div>' +
      '</div>' +
      (wrongList.length
        ? '<div class="csvh-sec-title">🔍 Xem lại các câu sai / chưa làm (' + wrongList.length + ' câu)</div>' +
          wrongList.map(function (w) {
            var corSet = getCorrectSet(w.it);
            return '<div class="csvh-bank-item">' +
              '<div class="csvh-q-meta"><span class="csvh-chip gold">Câu ' + (w.idx + 1) + ' · Chương ' + w.it.q.chapter + '</span></div>' +
              '<strong>' + esc(w.it.q.q) + '</strong>' +
              '<div class="csvh-bank-opts">' +
                w.it.displayOpts.map(function (opt, oi) {
                  var isR = corSet.indexOf(oi) >= 0;
                  return '<div class="csvh-bank-opt' + (isR ? " right" : "") + '">' + LETTERS[oi] + '. ' + esc(opt) + (isR ? " ✓" : "") + '</div>';
                }).join("") +
              '</div>' +
              '<div class="csvh-explain bad"><strong>Giải thích:</strong> ' + esc(w.it.q.explanation) + '</div>' +
            '</div>';
          }).join("")
        : '<div class="csvh-explain">🎉 Tuyệt vời! Bạn đã trả lời đúng 100% toàn bộ phiên luyện tập này.</div>') +
    '</div>';
  }

  function renderBankSearch() {
    var kw = state.searchKw.trim().toLowerCase();
    var filtered = BANK.questions.filter(function (q) {
      if (state.searchChapter !== "all" && String(q.chapter) !== String(state.searchChapter)) return false;
      if (!kw) return true;
      var hay = (q.q + " " + q.options.join(" ") + " " + q.explanation).toLowerCase();
      return hay.indexOf(kw) >= 0;
    });
    var perPage = 25;
    var maxPage = Math.max(1, Math.ceil(filtered.length / perPage));
    if (state.searchPage > maxPage) state.searchPage = maxPage;
    var slice = filtered.slice((state.searchPage - 1) * perPage, state.searchPage * perPage);

    return '<div class="csvh-panel">' +
      '<div class="csvh-quiz-head">' +
        '<div><strong>🔍 Tra cứu toàn bộ ' + BANK.totalQuestions.toLocaleString("vi-VN") + ' câu hỏi &amp; đáp án</strong><div class="csvh-brand-sub">Tìm thấy ' + filtered.length.toLocaleString("vi-VN") + ' câu phù hợp</div></div>' +
        '<button type="button" class="csvh-btn sm" id="btn-back-bank">← Quay lại Ngân hàng</button>' +
      '</div>' +
      '<div class="csvh-toolbar">' +
        '<input type="search" id="inp-search-kw" class="csvh-input" style="flex:1;min-width:220px;" value="' + esc(state.searchKw) + '" placeholder="Nhập từ khóa (vd: ngũ hành, Luy Lâu, lũy tre, khăn tang, Chăm...)" />' +
        '<select id="sel-search-ch" class="csvh-select">' +
          '<option value="all"' + (state.searchChapter === "all" ? " selected" : "") + '>Tất cả 4 Chương</option>' +
          '<option value="1"' + (state.searchChapter === "1" ? " selected" : "") + '>Chương 1</option>' +
          '<option value="2"' + (state.searchChapter === "2" ? " selected" : "") + '>Chương 2</option>' +
          '<option value="3"' + (state.searchChapter === "3" ? " selected" : "") + '>Chương 3</option>' +
          '<option value="4"' + (state.searchChapter === "4" ? " selected" : "") + '>Chương 4</option>' +
        '</select>' +
        '<label style="display:inline-flex;align-items:center;gap:6px;font-size:0.82rem;font-weight:700;cursor:pointer;">' +
          '<input type="checkbox" id="chk-search-ans"' + (state.searchShowAns ? " checked" : "") + ' /> Hiện đáp án' +
        '</label>' +
      '</div>' +
      slice.map(function (q) {
        var cor = Array.isArray(q.answer) ? q.answer : [q.answer];
        return '<div class="csvh-bank-item">' +
          '<div class="csvh-q-meta"><span class="csvh-chip teal">#' + q.id + ' · Chương ' + q.chapter + '</span><span class="csvh-chip">Đề gốc ' + q.deNum + '</span></div>' +
          '<strong>' + esc(q.q) + '</strong>' +
          '<div class="csvh-bank-opts">' +
            q.options.map(function (o, oi) {
              var isR = state.searchShowAns && cor.indexOf(oi) >= 0;
              return '<div class="csvh-bank-opt' + (isR ? " right" : "") + '">' + LETTERS[oi] + '. ' + esc(o) + (isR ? " ✓" : "") + '</div>';
            }).join("") +
          '</div>' +
          (state.searchShowAns ? '<div class="csvh-explain"><strong>Giải thích:</strong> ' + esc(q.explanation) + '</div>' : '') +
        '</div>';
      }).join("") +
      '<div class="csvh-toolbar" style="justify-content:center;margin-bottom:0;margin-top:0.8rem;">' +
        '<button type="button" class="csvh-btn sm" id="sp-prev"' + (state.searchPage <= 1 ? " disabled" : "") + '>← Trang trước</button>' +
        '<span class="csvh-chip">Trang ' + state.searchPage + ' / ' + maxPage + '</span>' +
        '<button type="button" class="csvh-btn sm" id="sp-next"' + (state.searchPage >= maxPage ? " disabled" : "") + '>Trang sau →</button>' +
      '</div>' +
    '</div>';
  }

  /* ==================== TAB 3: TÀI LIỆU ÔN TẬP CHI TIẾT ==================== */
  function renderProverbsView() {
    if (!PROVERBS || !Array.isArray(PROVERBS.items)) {
      return '<p class="csvh-card-sub">Chưa tải được dữ liệu Tục ngữ – Ca dao.</p>';
    }
    var groups = Array.isArray(PROVERBS.groups) ? PROVERBS.groups : [];
    var allItems = PROVERBS.items;
    var doneMap = store.proverbDone || {};
    var doneCount = allItems.filter(function (it) { return Boolean(doneMap[it.id]); }).length;
    var allMcqCount = (function () {
      var seen = {};
      allItems.forEach(function (it) {
        (it.mcqIds || []).forEach(function (id) { seen[id] = true; });
      });
      return Object.keys(seen).length;
    })();
    var kw = state.proverbSearch.trim().toLowerCase();
    var filtered = allItems.filter(function (it) {
      if (state.proverbGroup !== "all" && it.group !== state.proverbGroup) return false;
      if (state.proverbOnlyMcq && !(Array.isArray(it.mcqIds) && it.mcqIds.length > 0)) return false;
      if (kw) {
        var hay = [it.quote, it.concept, it.example, it.essayLine, it.trap, it.kind].join(" ").toLowerCase();
        if (hay.indexOf(kw) < 0) return false;
      }
      return true;
    });

    var groupPills = '<button type="button" class="csvh-pill-btn ' + (state.proverbGroup === "all" ? "active" : "") + '" data-pv-group="all">Tất cả (' + allItems.length + ')</button>' +
      groups.map(function (g) {
        var cnt = allItems.filter(function (it) { return it.group === g.id; }).length;
        return '<button type="button" class="csvh-pill-btn ' + (state.proverbGroup === g.id ? "active" : "") + '" data-pv-group="' + esc(g.id) + '">' + esc(g.short) + ' · ' + esc(g.title) + ' (' + cnt + ')</button>';
      }).join("");

    var cardsHtml = filtered.length
      ? '<div class="csvh-pv-grid">' + filtered.map(function (it) {
          var isDone = Boolean(doneMap[it.id]);
          var mcqCount = Array.isArray(it.mcqIds) ? it.mcqIds.length : 0;
          var maskCls = state.proverbQuizMode ? " masked" : "";
          return '<article class="csvh-pv-card' + (isDone ? " done" : "") + '" data-pv-id="' + esc(it.id) + '">' +
            '<div class="csvh-pv-head">' +
              '<div class="csvh-pv-badges">' +
                '<span class="csvh-chip teal">CĐ ' + it.topicNum + '</span>' +
                '<span class="csvh-pv-kind">' + esc(it.kind) + '</span>' +
                (mcqCount ? '<span class="csvh-chip gold">🔥 ' + mcqCount + ' câu TN</span>' : '') +
              '</div>' +
              '<label class="csvh-pv-done-lbl"><input type="checkbox" data-pv-done="' + esc(it.id) + '"' + (isDone ? " checked" : "") + ' /><span>Đã thuộc</span></label>' +
            '</div>' +
            '<blockquote class="csvh-pv-quote">“' + esc(it.quote) + '”</blockquote>' +
            '<div class="csvh-pv-body' + maskCls + '" data-reveal-part>' +
              '<div class="csvh-pv-row"><strong>Khái niệm CSVH:</strong> ' + esc(it.concept) + '</div>' +
              '<div class="csvh-pv-row"><strong>Ví dụ thực tiễn:</strong> ' + esc(it.example) + '</div>' +
              '<div class="csvh-pv-essay-box"><strong>Mẫu câu Tự luận:</strong> ' + esc(it.essayLine) + '</div>' +
              (it.trap ? '<div class="csvh-pv-trap">⚠️ <strong>Bẫy thi:</strong> ' + esc(it.trap) + '</div>' : '') +
            '</div>' +
            '<div class="csvh-pv-foot">' +
              '<button type="button" class="csvh-btn sm" data-pv-essay="' + it.topicNum + '">✍️ Dàn ý CĐ ' + it.topicNum + '</button>' +
              (mcqCount ? '<button type="button" class="csvh-btn sm primary" data-pv-drill="' + esc(it.id) + '">🎯 Luyện ' + mcqCount + ' câu TN</button>' : '') +
            '</div>' +
          '</article>';
        }).join("") + '</div>'
      : '<p class="csvh-card-sub" style="padding:1rem 0;">Không tìm thấy câu tục ngữ/ca dao nào khớp bộ lọc hiện tại.</p>';

    return '<section class="csvh-pv-hero">' +
        '<div class="csvh-pv-hero-text">' +
          '<span class="csvh-kicker">📜 DẪN CHỨNG THIẾT THỰC · TỰ LUẬN &amp; TRẮC NGHIỆM</span>' +
          '<h2>' + esc(PROVERBS.title) + '</h2>' +
          '<p>' + esc(PROVERBS.subtitle) + '</p>' +
        '</div>' +
        '<div class="csvh-pv-hero-side">' +
          '<span class="csvh-pv-prog-pill" id="csvh-pv-prog">✓ Đã thuộc ' + doneCount + '/' + allItems.length + ' câu</span>' +
          '<div class="csvh-pv-hero-actions">' +
            '<button type="button" class="csvh-btn sm amber" id="btn-pv-drill-all">⚡ Luyện nhanh TN (' + allMcqCount + ' câu)</button>' +
            '<button type="button" class="csvh-btn sm" id="btn-pv-reset-done">↻ Xóa tick</button>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<div class="csvh-pv-filters">' +
        '<input type="search" id="inp-pv-search" class="csvh-input" style="flex:1;min-width:220px;" value="' + esc(state.proverbSearch) + '" placeholder="Tìm câu tục ngữ, ví dụ hoặc khái niệm (vd: phép vua, rủi có may, ao ta, hướng Nam...)" />' +
        '<label class="csvh-pv-toggle-lbl"><input type="checkbox" id="chk-pv-only-mcq"' + (state.proverbOnlyMcq ? " checked" : "") + ' /><span>🔥 Chỉ câu có ra Trắc nghiệm</span></label>' +
        '<label class="csvh-pv-toggle-lbl"><input type="checkbox" id="chk-pv-quiz"' + (state.proverbQuizMode ? " checked" : "") + ' /><span>🧠 Tự kiểm tra (che phân tích)</span></label>' +
      '</div>' +
      '<div class="csvh-pv-group-pills">' + groupPills + '</div>' +
      '<div class="csvh-pv-count-bar"><span>Đang hiển thị <strong>' + filtered.length + '</strong> / ' + allItems.length + ' câu</span><span>Bấm vào thẻ bị mờ để mở đáp án khi bật Tự kiểm tra</span></div>' +
      cardsHtml;
  }

  function renderDeepTopicsView() {
    if (!DEEP_TOPICS || !Array.isArray(DEEP_TOPICS.topics)) {
      return '<p class="csvh-card-sub">Chưa tải được dữ liệu 5 Chuyên đề phân tích sâu.</p>';
    }
    var allTopics = DEEP_TOPICS.topics;
    var rMap = store.deepRecallDone || {};
    var totalChecks = 0;
    var doneChecks = 0;
    var seenMcq = {};
    allTopics.forEach(function (t) {
      (t.recallChecks || []).forEach(function (_c, idx) {
        totalChecks++;
        if (rMap[t.id + "_" + idx]) doneChecks++;
      });
      (t.mcqIds || []).forEach(function (id) { seenMcq[id] = true; });
    });
    var allMcqCount = Object.keys(seenMcq).length;

    var pills = '<button type="button" class="csvh-pill-btn ' + (state.deepSel === "all" ? "active" : "") + '" data-dt-sel="all">Tất cả 5 chuyên đề</button>' +
      allTopics.map(function (t) {
        return '<button type="button" class="csvh-pill-btn ' + (state.deepSel === t.id ? "active" : "") + '" data-dt-sel="' + esc(t.id) + '">' + esc(t.short) + '</button>';
      }).join("");

    var visible = state.deepSel === "all"
      ? allTopics
      : allTopics.filter(function (t) { return t.id === state.deepSel; });
    var maskCls = state.deepMaskMode ? " masked" : "";

    var cardsHtml = visible.map(function (t) {
      var mcqCount = Array.isArray(t.mcqIds) ? t.mcqIds.length : 0;
      var secsHtml = (t.sections || []).map(function (sec, sIdx) {
        var figHtml = (sec.figure && sec.figure.src)
          ? '<figure class="csvh-dt-fig">' +
              '<button type="button" class="csvh-dt-fig-btn" data-dt-img-open="' + esc(t.id) + ':' + sIdx + '" aria-label="Phóng to tranh minh họa: ' + esc(sec.figure.alt || sec.heading) + '">' +
                '<img src="' + esc(sec.figure.src) + '" alt="' + esc(sec.figure.alt || sec.heading) + '" width="960" height="540" loading="lazy" decoding="async" draggable="false" />' +
                '<span class="csvh-dt-fig-zoom" aria-hidden="true">🔍 Phóng to</span>' +
              '</button>' +
              '<figcaption>' + esc(sec.figure.caption || "") + '</figcaption>' +
            '</figure>'
          : "";
        return '<div class="csvh-dt-section csvh-dt-maskable' + maskCls + '" data-reveal-part>' +
          '<h4>' + esc(sec.heading) + '</h4>' +
          '<div class="csvh-dt-sec-body' + (figHtml ? "" : " no-fig") + '">' +
            '<ul class="csvh-dt-points">' +
              (sec.points || []).map(function (pt) {
                return '<li><strong>' + esc(pt.lead) + '</strong> ' + esc(pt.detail) + '</li>';
              }).join("") +
            '</ul>' +
            figHtml +
          '</div>' +
        '</div>';
      }).join("");

      var tblHtml = "";
      if (t.table && Array.isArray(t.table.headers) && Array.isArray(t.table.rows)) {
        tblHtml = '<div class="csvh-dt-table-box csvh-dt-maskable' + maskCls + '" data-reveal-part>' +
          '<h4>📊 ' + esc(t.table.title) + '</h4>' +
          '<div class="csvh-table-wrap"><table class="csvh-table"><thead><tr>' +
            t.table.headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join("") +
          '</tr></thead><tbody>' +
            t.table.rows.map(function (r) {
              return '<tr>' + r.map(function (c, ci) { return '<td>' + (ci === 0 ? '<strong>' + esc(c) + '</strong>' : esc(c)) + '</td>'; }).join("") + '</tr>';
            }).join("") +
          '</tbody></table></div>' +
        '</div>';
      }

      var pvHtml = (t.proverbs || []).length
        ? '<div class="csvh-dt-proverbs"><strong>📜 Tục ngữ – Ca dao / Dẫn chứng trọng tâm:</strong><ul>' +
            t.proverbs.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") +
          '</ul></div>'
        : "";

      var tipsHtml = (t.examTips || []).length
        ? '<div class="csvh-dt-tips"><strong>🎯 Bí quyết ăn điểm 9–10 &amp; tránh bẫy TN:</strong><ul>' +
            t.examTips.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") +
          '</ul></div>'
        : "";

      var recallHtml = (t.recallChecks || []).length
        ? '<div class="csvh-dt-recall"><strong>🧠 Tự kiểm tra nắm bài (Chuyên đề ' + t.num + '):</strong>' +
            '<div class="csvh-dt-recall-list">' +
              t.recallChecks.map(function (rc, idx) {
                var rk = t.id + "_" + idx;
                return '<label class="csvh-dt-recall-item"><input type="checkbox" data-dt-recall="' + esc(rk) + '"' + (rMap[rk] ? " checked" : "") + ' /><span>' + esc(rc) + '</span></label>';
              }).join("") +
            '</div>' +
          '</div>'
        : "";

      return '<article class="csvh-dt-card" id="csvh-dt-card-' + esc(t.id) + '" data-dt-id="' + esc(t.id) + '">' +
        '<div class="csvh-dt-head">' +
          '<div class="csvh-pv-badges">' +
            '<span class="csvh-chip gold">' + esc(t.examWeight) + '</span>' +
            '<span class="csvh-chip teal">Chương ' + t.chapter + ' · CĐ Tự luận ' + t.topicNum + '</span>' +
          '</div>' +
          '<div class="csvh-top-actions">' +
            (mcqCount ? '<button type="button" class="csvh-btn sm primary" data-dt-drill="' + esc(t.id) + '">🎯 Luyện ' + mcqCount + ' câu TN</button>' : '') +
            '<button type="button" class="csvh-btn sm" data-dt-proverbs="' + esc(t.proverbGroup) + '">📜 Tục ngữ liên quan</button>' +
            '<button type="button" class="csvh-btn sm" data-dt-essay="' + t.topicNum + '">✍️ Dàn ý CĐ ' + t.topicNum + '</button>' +
          '</div>' +
        '</div>' +
        '<h3 class="csvh-dt-title">Chuyên đề ' + t.num + ': ' + esc(t.title) + '</h3>' +
        '<p class="csvh-dt-sub">' + esc(t.subtitle) + '</p>' +
        '<p class="csvh-dt-intro">' + esc(t.intro) + '</p>' +
        secsHtml + tblHtml + pvHtml + tipsHtml + recallHtml +
      '</article>';
    }).join("");

    return '<section class="csvh-dt-hero">' +
        '<div class="csvh-dt-hero-text">' +
          '<span class="csvh-kicker">⭐ TRỌNG TÂM TỰ LUẬN &amp; TRẮC NGHIỆM 2026</span>' +
          '<h2>' + esc(DEEP_TOPICS.title) + '</h2>' +
          '<p>' + esc(DEEP_TOPICS.subtitle) + '</p>' +
        '</div>' +
        '<div class="csvh-dt-hero-side">' +
          '<span class="csvh-pv-prog-pill" id="csvh-dt-prog">✓ Đã nắm ' + doneChecks + '/' + totalChecks + ' ý cốt lõi</span>' +
          '<div class="csvh-pv-hero-actions">' +
            '<button type="button" class="csvh-btn sm amber" id="btn-dt-drill-all">⚡ Luyện nhanh TN (' + allMcqCount + ' câu)</button>' +
            '<button type="button" class="csvh-btn sm" id="btn-dt-reset">↻ Xóa tick</button>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<div class="csvh-pv-filters">' +
        '<label class="csvh-pv-toggle-lbl"><input type="checkbox" id="chk-dt-mask"' + (state.deepMaskMode ? " checked" : "") + ' /><span>🧠 Tự kiểm tra (che phân tích &amp; bảng, bấm từng khung để mở)</span></label>' +
      '</div>' +
      '<div class="csvh-dt-pills">' + pills + '</div>' +
      '<div class="csvh-dt-list">' + cardsHtml + '</div>';
  }

  function renderStudyTab() {
    var pills = STUDY.studyChapters.map(function (c) {
      return '<button type="button" class="csvh-pill-btn ' + (state.studyCh === c.id ? "active" : "") + '" data-study-ch="' + c.id + '">Phần ' + c.num + ': ' + esc(c.title.replace(/^\d+\.\s*/, "")) + '</button>';
    }).join("") +
      '<button type="button" class="csvh-pill-btn ' + (state.studyCh === "deep" ? "active" : "") + '" data-study-ch="deep">⭐ 5 Chuyên đề phân tích sâu</button>' +
      '<button type="button" class="csvh-pill-btn ' + (state.studyCh === "proverbs" ? "active" : "") + '" data-study-ch="proverbs">📜 Kho 50 Tục ngữ – Ca dao</button>' +
      '<button type="button" class="csvh-pill-btn ' + (state.studyCh === "traps" ? "active" : "") + '" data-study-ch="traps">⚠️ Bẫy trắc nghiệm &amp; Mẹo thi</button>' +
      '<button type="button" class="csvh-pill-btn ' + (state.studyCh === "syllabus2026" ? "active" : "") + '" data-study-ch="syllabus2026">📑 Đề cương 2026–2027 (Mới)</button>';

    var bodyHtml = "";
    if (state.studyCh === "deep") {
      bodyHtml = renderDeepTopicsView();
    } else if (state.studyCh === "proverbs") {
      bodyHtml = renderProverbsView();
    } else if (state.studyCh === "traps") {
      bodyHtml = '<article class="csvh-study-article">' +
        '<h2>⚠️ Bảng các "bẫy" dễ nhầm trong câu hỏi trắc nghiệm</h2>' +
        '<div class="csvh-table-wrap"><table class="csvh-table"><thead><tr><th>Nội dung dễ nhầm</th><th>Đáp án chính xác theo giáo trình</th></tr></thead><tbody>' +
        STUDY.examTraps.map(function (t) {
          return '<tr><td><strong>' + esc(t.trap) + '</strong></td><td>' + esc(t.answer) + '</td></tr>';
        }).join("") +
        '</tbody></table></div>' +
        '<h3>Nguyên tắc trình bày bài thi tự luận đạt điểm cao</h3>' +
        STUDY.essayPrinciples.map(function (p) { return '<p>• ' + renderRuns(p.runs) + '</p>'; }).join("") +
      '</article>';
    } else if (state.studyCh === "syllabus2026") {
      var meta = STUDY.syllabus2026Meta || {};
      var sylKw = state.sylSearch.trim().toLowerCase();
      var notesHtml = Array.isArray(meta.scopeNotes) && meta.scopeNotes.length
        ? '<ul class="csvh-syl-notes">' + meta.scopeNotes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join("") + '</ul>'
        : "";
      var chaptersHtml = STUDY.syllabus2026.map(function (sc) {
        var visibleItems = sc.items.filter(function (it) {
          if (!sylKw) return true;
          return it.toLowerCase().indexOf(sylKw) >= 0 || sc.title.toLowerCase().indexOf(sylKw) >= 0;
        });
        if (sylKw && !visibleItems.length) return "";
        var itemsHtml = visibleItems.map(function (it) {
          if (/^Nội dung/i.test(it)) return '<h4>' + esc(it) + '</h4>';
          if (/^\+\s*/.test(it)) return '<p class="csvh-syl-plus">' + esc(it) + '</p>';
          if (/^-\s*/.test(it)) return '<p class="csvh-syl-dash">' + esc(it) + '</p>';
          if (/^\d+(\.\d+)*\./.test(it)) return '<p class="csvh-syl-num">' + esc(it) + '</p>';
          return '<p style="margin-left:0.5rem;">' + esc(it) + '</p>';
        }).join("");
        return '<section class="csvh-syl-chapter">' +
          '<div class="csvh-syl-ch-head">' +
            '<h3>' + esc(sc.title) + '</h3>' +
            '<div class="csvh-top-actions">' +
              '<button type="button" class="csvh-btn sm" data-study-ch="' + esc(sc.studyChId || ("study-ch" + Math.min(5, sc.num))) + '">📖 Đọc bài giảng chi tiết</button>' +
              (sc.num === 4 ? '<button type="button" class="csvh-btn sm" data-study-ch="study-ch5">📖 Chăm · Phật giáo · Phương Tây</button>' : '') +
              '<button type="button" class="csvh-btn sm primary" data-drill-ch="' + Math.min(4, sc.num) + '" data-drill-n="25">🎯 Luyện TN Chương ' + sc.num + '</button>' +
            '</div>' +
          '</div>' +
          itemsHtml +
        '</section>';
      }).join("");
      var tablesHtml = Array.isArray(meta.tables)
        ? meta.tables.map(function (tb) {
            if (sylKw) {
              var tbText = (tb.title + " " + tb.rows.map(function (r) { return r.join(" "); }).join(" ")).toLowerCase();
              if (tbText.indexOf(sylKw) < 0) return "";
            }
            var head = tb.rows[0] || [];
            var rows = tb.rows.slice(1);
            return '<h3>' + esc(tb.title) + '</h3>' +
              '<div class="csvh-table-wrap"><table class="csvh-table"><thead><tr>' +
              head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join("") +
              '</tr></thead><tbody>' +
              rows.map(function (r) {
                return '<tr>' + r.map(function (c, ci) { return '<td>' + (ci === 0 ? '<strong>' + esc(c) + '</strong>' : esc(c)) + '</td>'; }).join("") + '</tr>';
              }).join("") +
              '</tbody></table></div>';
          }).join("")
        : "";
      bodyHtml = '<article class="csvh-study-article">' +
        '<div class="csvh-syl-banner">' +
          '<div class="csvh-syl-banner-head">' +
            '<span class="csvh-chip teal">' + esc(meta.year || "Năm học 2026 – 2027") + '</span>' +
            '<span class="csvh-chip gold">' + esc(meta.badge || "Mới cập nhật") + '</span>' +
          '</div>' +
          '<p style="margin-bottom:0.25rem;"><strong>Cấu trúc đề thi (3 TC):</strong> (1) Trắc nghiệm <strong>3,0 điểm</strong> (15 câu × 0,2đ); (2) Tự luận: <strong>Câu 1 (3,0đ)</strong> nội dung Chương 1 &amp; 2, <strong>Câu 2 (4,0đ)</strong> nội dung Chương 3 &amp; 4.</p>' +
          notesHtml +
        '</div>' +
        '<div class="csvh-toolbar">' +
          '<input type="search" id="inp-syl-search" class="csvh-input" style="flex:1;min-width:220px;" value="' + esc(state.sylSearch) + '" placeholder="Tìm nhanh trong đề cương 2026–2027 (vd: 365,25, Luy Lâu, I-nê-khu, Can Chi, 9 ngày lễ...)" />' +
        '</div>' +
        '<h2>📑 Đề cương ôn tập Học phần Cơ Sở Văn Hóa Việt Nam (' + esc(meta.year || "2026 – 2027") + ')</h2>' +
        (chaptersHtml || '<p class="csvh-card-sub">Không tìm thấy mục đề cương khớp từ khóa.</p>') +
        tablesHtml +
        '<h3>Tài liệu học tập chính thức</h3>' +
        STUDY.examFormat2026.textbooks.map(function (tb) { return '<p>• ' + esc(tb) + '</p>'; }).join("") +
      '</article>';
    } else {
      var ch = STUDY.studyChapters.find(function (c) { return c.id === state.studyCh; }) || STUDY.studyChapters[0];
      var kw = state.studySearch.trim().toLowerCase();
      var blocksHtml = ch.blocks.map(function (b) {
        if (kw) {
          var rawTxt = b.text || (b.runs ? b.runs.map(function (r) { return r.t; }).join("") : "") || (b.caption || "") || (b.rows ? b.rows.map(function (r) { return r.join(" "); }).join(" ") : "");
          if (b.type !== "h3" && rawTxt.toLowerCase().indexOf(kw) < 0) return "";
        }
        if (b.type === "h3") return '<h3>' + esc(b.text) + '</h3>';
        if (b.type === "h4") return '<h4>' + esc(b.text) + '</h4>';
        if (b.type === "p") return '<p>' + renderRuns(b.runs) + '</p>';
        if (b.type === "table") {
          var head = b.rows[0] || [];
          var rows = b.rows.slice(1);
          return '<div class="csvh-table-wrap"><table class="csvh-table"><thead><tr>' +
            head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join("") +
            '</tr></thead><tbody>' +
            rows.map(function (r) {
              return '<tr>' + r.map(function (c, ci) { return '<td>' + (ci === 0 ? '<strong>' + esc(c) + '</strong>' : esc(c)) + '</td>'; }).join("") + '</tr>';
            }).join("") +
            '</tbody></table></div>';
        }
        if (b.type === "figure") {
          return '<figure class="csvh-figure"><img src="' + esc(b.src) + '" alt="' + esc(b.caption || "Minh họa CSVHVN") + '" loading="lazy" />' +
            (b.caption ? '<figcaption>' + esc(b.caption) + '</figcaption>' : '') +
          '</figure>';
        }
        return "";
      }).join("");

      var recallHtml = ch.recallPrompts.length
        ? '<div class="csvh-recall-box">' +
            '<h4>🧠 Phiếu Active Recall — Tự kiểm tra trí nhớ (' + esc(ch.title) + ')</h4>' +
            (ch.mindmapHints ? '<p class="csvh-card-sub"><strong>Nhánh sơ đồ tư duy:</strong> ' + esc(ch.mindmapHints) + '</p>' : '') +
            '<div class="csvh-recall-list">' +
              ch.recallPrompts.map(function (pr, idx) {
                var rkey = ch.id + "_" + idx;
                var done = Boolean(store.recallDone[rkey]);
                return '<label class="csvh-recall-item"><input type="checkbox" data-recall-key="' + rkey + '"' + (done ? " checked" : "") + ' /><span>' + esc(pr) + '</span></label>';
              }).join("") +
            '</div>' +
          '</div>'
        : "";

      bodyHtml = '<div class="csvh-toolbar">' +
          '<input type="search" id="inp-study-search" class="csvh-input" style="flex:1;min-width:220px;" value="' + esc(state.studySearch) + '" placeholder="Lọc nhanh kiến thức trong phần này (vd: ngũ hành, Luy Lâu, mộng chốt, Po Nagar...)" />' +
          '<button type="button" class="csvh-btn sm primary" data-drill-ch="' + Math.min(4, ch.num) + '" data-drill-n="25">🎯 Luyện 25 câu trắc nghiệm chương này</button>' +
        '</div>' +
        '<article class="csvh-study-article"><h2>' + esc(ch.title) + '</h2>' + blocksHtml + recallHtml + '</article>';
    }

    return '<div class="csvh-pill-row">' + pills + '</div><div class="csvh-panel">' + bodyHtml + '</div>';
  }

  /* ==================== TAB 5: BỘ 9 MIND MAP MINH HỌA ==================== */
  function openMindmapLightbox(idx) {
    if (idx < 0 || idx >= MINDMAPS.length) return;
    state.mmLightboxIdx = idx;
    state.mmZoom = 100;
    render();
  }

  function closeMindmapLightbox() {
    if (state.mmLightboxIdx < 0) return;
    state.mmLightboxIdx = -1;
    state.mmZoom = 100;
    render();
  }

  function setMindmapZoom(nextZoom) {
    state.mmZoom = Math.max(100, Math.min(200, nextZoom));
    render();
  }

  function renderMindmapCard(mm, mmIdx, featured) {
    var tagsHtml = (mm.keywords || []).map(function (kw) {
      return '<span class="csvh-mm-tag">' + esc(kw) + '</span>';
    }).join("");
    var actions = '<button type="button" class="csvh-btn sm primary" data-mm-open="' + mmIdx + '">🔍 Phóng to' + (featured ? " toàn màn hình" : "") + '</button>';
    if (mm.essayNum) {
      actions += '<button type="button" class="csvh-btn sm" data-mm-essay="' + mm.essayNum + '">✍️ Dàn ý Tự luận</button>';
    }
    if (mm.chapter > 0) {
      actions += '<button type="button" class="csvh-btn sm" data-drill-ch="' + mm.chapter + '" data-drill-n="25">🎯 Luyện TN Chương ' + mm.chapter + '</button>';
    }
    return '<article class="' + (featured ? "csvh-mm-featured" : "csvh-mm-card") + '" data-mm-id="' + esc(mm.id) + '">' +
      '<div class="csvh-card-head">' +
        '<span class="csvh-chip ' + (featured ? "teal" : "gold") + '">' + esc(mm.groupLabel) + '</span>' +
        '<span class="csvh-chip">' + (mm.num === 0 ? "Tổng quan" : "Chủ đề " + mm.num + "/8") + '</span>' +
      '</div>' +
      '<h3>' + esc(mm.title) + '</h3>' +
      '<p class="csvh-card-sub">' + esc(mm.subtitle) + '</p>' +
      '<button type="button" class="csvh-mm-thumb" data-mm-open="' + mmIdx + '" aria-label="Phóng to ' + esc(mm.title) + '">' +
        '<img class="csvh-mm-img" src="' + esc(mm.src) + '" alt="' + esc(mm.title) + '" draggable="false" loading="eager" />' +
        '<span class="csvh-mm-zoom-badge">🔍 Phóng to</span>' +
      '</button>' +
      '<div class="csvh-mm-req"><strong>Yêu cầu cần đạt:</strong> ' + esc(mm.requirement) + '</div>' +
      '<div class="csvh-mm-tags">' + tagsHtml + '</div>' +
      '<div class="csvh-btn-row">' + actions + '</div>' +
    '</article>';
  }

  function renderMindmapsTab() {
    var filter = state.mmFilter;
    var filtered = MINDMAPS.map(function (mm, idx) { return { mm: mm, idx: idx }; }).filter(function (item) {
      if (filter === "all") return true;
      return item.mm.group === filter;
    });
    var ovCount = MINDMAPS.filter(function (m) { return m.group === "overview"; }).length;
    var ch12Count = MINDMAPS.filter(function (m) { return m.group === "ch12"; }).length;
    var ch34Count = MINDMAPS.filter(function (m) { return m.group === "ch34"; }).length;
    var overviewItems = filtered.filter(function (it) { return it.mm.group === "overview"; });
    var topicItems = filtered.filter(function (it) { return it.mm.group !== "overview"; });

    return '<div class="csvh-panel">' +
      '<div class="csvh-mm-intro">' +
        '<div>' +
          '<h2>🗺️ Bộ Mind Map Cốt Lõi Cơ Sở Văn Hóa Việt Nam</h2>' +
          '<p class="csvh-card-sub">Bám sát bảng <strong>II. Nội dung ôn tập trọng tâm</strong> (8 chủ đề) &amp; giáo trình chuẩn — bấm vào từng sơ đồ để phóng to tới 200%, xem phím tắt ← / → / Esc.</p>' +
        '</div>' +
        '<span class="csvh-chip teal">🛡️ Nội dung học thuật có bảo vệ bản quyền</span>' +
      '</div>' +
      '<div class="csvh-toolbar" style="margin-bottom:0;">' +
        '<button type="button" class="csvh-pill-btn ' + (filter === "all" ? "active" : "") + '" data-mm-filter="all">Tất cả (' + MINDMAPS.length + ')</button>' +
        '<button type="button" class="csvh-pill-btn ' + (filter === "overview" ? "active" : "") + '" data-mm-filter="overview">🌟 Tổng hợp (' + ovCount + ')</button>' +
        '<button type="button" class="csvh-pill-btn ' + (filter === "ch12" ? "active" : "") + '" data-mm-filter="ch12">📘 Câu 1 · Ch.1–2 (' + ch12Count + ')</button>' +
        '<button type="button" class="csvh-pill-btn ' + (filter === "ch34" ? "active" : "") + '" data-mm-filter="ch34">📙 Câu 2 · Ch.3–4 (' + ch34Count + ')</button>' +
      '</div>' +
    '</div>' +
    overviewItems.map(function (it) { return renderMindmapCard(it.mm, it.idx, true); }).join("") +
    (topicItems.length ? '<div class="csvh-mm-grid">' + topicItems.map(function (it) { return renderMindmapCard(it.mm, it.idx, false); }).join("") + '</div>' : '');
  }

  function bindDtLightboxEvents() {
    var dtLb = root.querySelector("#csvh-dt-lightbox");
    if (dtLb) {
      dtLb.addEventListener("click", function (ev) { if (ev.target === dtLb) closeDtLightbox(); });
    }
    var dtClose = root.querySelector("#dt-lb-close");
    if (dtClose) dtClose.addEventListener("click", closeDtLightbox);
  }

  function openDtLightbox(topicId, secIdx) {
    if (!DEEP_TOPICS || !Array.isArray(DEEP_TOPICS.topics)) return;
    var topic = DEEP_TOPICS.topics.find(function (t) { return t.id === topicId; });
    if (!topic || !Array.isArray(topic.sections)) return;
    var sec = topic.sections[secIdx];
    if (!sec || !sec.figure || !sec.figure.src) return;
    state.dtLightbox = {
      topicNum: topic.num,
      heading: sec.heading,
      src: sec.figure.src,
      alt: sec.figure.alt || sec.heading,
      caption: sec.figure.caption || ""
    };
    var existing = root.querySelector("#csvh-dt-lightbox");
    if (existing) existing.remove();
    root.insertAdjacentHTML("beforeend", renderDtLightbox());
    document.body.style.overflow = "hidden";
    bindDtLightboxEvents();
  }

  function closeDtLightbox() {
    if (!state.dtLightbox) return;
    state.dtLightbox = null;
    var existing = root.querySelector("#csvh-dt-lightbox");
    if (existing) existing.remove();
    document.body.style.overflow = state.mmLightboxIdx >= 0 ? "hidden" : "";
  }

  function renderDtLightbox() {
    var item = state.dtLightbox;
    if (!item) return "";
    return '<div class="csvh-mm-lightbox" id="csvh-dt-lightbox" role="dialog" aria-modal="true" aria-label="' + esc(item.heading) + '">' +
      '<div class="csvh-mm-lb-dialog">' +
        '<div class="csvh-mm-lb-head">' +
          '<div class="csvh-mm-lb-title">' +
            '<strong>Chuyên đề ' + esc(String(item.topicNum)) + ' · ' + esc(item.heading) + '</strong>' +
            '<span>Tranh minh họa 16:9 · Bấm Esc hoặc nền tối để đóng</span>' +
          '</div>' +
          '<div class="csvh-mm-lb-controls">' +
            '<button type="button" class="csvh-mm-lb-btn" id="dt-lb-close">✕ Đóng</button>' +
          '</div>' +
        '</div>' +
        '<div class="csvh-mm-lb-stage">' +
          '<img class="csvh-dt-lb-img" src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" draggable="false" />' +
        '</div>' +
        '<div class="csvh-mm-lb-foot">' +
          '<span>' + esc(item.caption) + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderMindmapLightbox() {
    var idx = state.mmLightboxIdx;
    if (idx < 0 || idx >= MINDMAPS.length) return "";
    var mm = MINDMAPS[idx];
    var zoom = state.mmZoom;
    var zoomedCls = zoom > 100 ? " zoomed" : "";
    var imgStyle = zoom === 100 ? "" : "width:" + zoom + "%;min-width:" + (zoom * 11) + "px;";
    return '<div class="csvh-mm-lightbox" id="csvh-mm-lightbox" role="dialog" aria-modal="true" aria-label="' + esc(mm.title) + '">' +
      '<div class="csvh-mm-lb-dialog">' +
        '<div class="csvh-mm-lb-head">' +
          '<div class="csvh-mm-lb-title">' +
            '<strong>' + esc(mm.title) + '</strong>' +
            '<span>' + esc(mm.groupLabel) + ' · Sơ đồ ' + (idx + 1) + ' / ' + MINDMAPS.length + ' · Phóng to: ' + zoom + '%</span>' +
          '</div>' +
          '<div class="csvh-mm-lb-controls">' +
            '<button type="button" class="csvh-mm-lb-btn" id="mm-zoom-out"' + (zoom <= 100 ? " disabled" : "") + '>−</button>' +
            '<button type="button" class="csvh-mm-lb-btn ' + (zoom === 100 ? "active" : "") + '" data-mm-zoom="100">100%</button>' +
            '<button type="button" class="csvh-mm-lb-btn ' + (zoom === 150 ? "active" : "") + '" data-mm-zoom="150">150%</button>' +
            '<button type="button" class="csvh-mm-lb-btn ' + (zoom === 200 ? "active" : "") + '" data-mm-zoom="200">200%</button>' +
            '<button type="button" class="csvh-mm-lb-btn" id="mm-zoom-in"' + (zoom >= 200 ? " disabled" : "") + '>+</button>' +
            '<button type="button" class="csvh-mm-lb-btn" id="mm-prev"' + (idx === 0 ? " disabled" : "") + '>← Trước</button>' +
            '<button type="button" class="csvh-mm-lb-btn" id="mm-next"' + (idx >= MINDMAPS.length - 1 ? " disabled" : "") + '>Sau →</button>' +
            '<button type="button" class="csvh-mm-lb-btn" id="mm-close">✕ Đóng</button>' +
          '</div>' +
        '</div>' +
        '<div class="csvh-mm-lb-stage' + zoomedCls + '">' +
          '<img class="csvh-mm-lb-img" src="' + esc(mm.src) + '" alt="' + esc(mm.title) + '" draggable="false" style="' + imgStyle + '" />' +
        '</div>' +
        '<div class="csvh-mm-lb-foot">' +
          '<span><strong>Yêu cầu:</strong> ' + esc(mm.requirement) + '</span>' +
          '<span>Phím tắt: ← / → chuyển sơ đồ · + / − phóng to · Esc đóng</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ==================== TAB 4: 8 DÀN Ý TỰ LUẬN TRỌNG TÂM ==================== */
  function renderEssaysTab() {
    var ED = window.LMSEssayDrills || null;
    var toolbarHtml = ED
      ? ED.renderToolbarHtml(state.essayDrillMode, {
          outline: STUDY.essayTopics.length,
          mnemonics: STUDY.essayTopics.length,
          cloze: STUDY.essayTopics.length,
          order: STUDY.essayTopics.length,
          match: STUDY.essayTopics.length,
          write: STUDY.essayTopics.length
        })
      : "";
    if (ED && state.essayDrillMode !== "outline") {
      return toolbarHtml + '<div id="csvh-essay-drill-mount"></div>';
    }
    var list = STUDY.essayTopics.filter(function (e) {
      if (state.essayFilter === "all") return true;
      return e.group === state.essayFilter;
    });

    return toolbarHtml + '<div class="csvh-panel">' +
      '<div class="csvh-toolbar" style="margin-bottom:0.4rem;">' +
        '<button type="button" class="csvh-pill-btn ' + (state.essayFilter === "all" ? "active" : "") + '" data-ef="all">Tất cả 8 chủ đề</button>' +
        '<button type="button" class="csvh-pill-btn ' + (state.essayFilter === "ch12" ? "active" : "") + '" data-ef="ch12">Câu 1 · Chương 1–2 (3,0đ · 4 chủ đề)</button>' +
        '<button type="button" class="csvh-pill-btn ' + (state.essayFilter === "ch34" ? "active" : "") + '" data-ef="ch34">Câu 2 · Chương 3–4 (4,0đ · 4 chủ đề)</button>' +
        '<label style="display:inline-flex;align-items:center;gap:6px;font-size:0.82rem;font-weight:700;cursor:pointer;margin-left:auto;">' +
          '<input type="checkbox" id="chk-essay-mask"' + (state.essayMaskMode ? " checked" : "") + ' /> 👁 Chế độ Tự nhớ (Che nội dung, bấm để mở)' +
        '</label>' +
      '</div>' +
    '</div>' +
    list.map(function (e) {
      var mCls = state.essayMaskMode ? " masked" : "";
      var hasMm = MINDMAPS.some(function (m) { return m.essayNum === e.num; });
      var pvList = (PROVERBS && Array.isArray(PROVERBS.items))
        ? PROVERBS.items.filter(function (it) { return it.topicNum === e.num; })
        : [];
      var pvBoxHtml = pvList.length
        ? '<div class="csvh-essay-proverbs' + mCls + '" data-reveal-part>' +
            '<div class="csvh-essay-proverbs-head">' +
              '<strong>📜 Dẫn chứng Tục ngữ – Ca dao ăn điểm (Chủ đề ' + e.num + ' · ' + pvList.length + ' câu)</strong>' +
              '<button type="button" class="csvh-btn sm" data-open-proverbs-group="cd' + e.num + '">Mở đủ ví dụ &amp; luyện TN →</button>' +
            '</div>' +
            '<ul>' + pvList.map(function (it) {
              return '<li><em>“' + esc(it.quote) + '”</em> — <strong>' + esc(it.concept) + ':</strong> ' + esc(it.essayLine) + '</li>';
            }).join("") + '</ul>' +
          '</div>'
        : "";
      return '<article class="csvh-essay-card" id="csvh-essay-card-' + e.num + '">' +
        '<div class="csvh-card-head">' +
          '<span class="csvh-chip gold">' + esc(e.groupLabel) + '</span>' +
          '<div class="csvh-top-actions">' +
            (hasMm ? '<button type="button" class="csvh-btn sm primary" data-open-mm-topic="' + e.num + '">🗺️ Xem Mind Map</button>' : '') +
            '<button type="button" class="csvh-btn sm" data-practice-essay="' + e.num + '" data-essay-group="' + e.group + '">📝 Thi thử với câu này</button>' +
          '</div>' +
        '</div>' +
        '<h3 style="margin-top:0.45rem;font-size:1.06rem;">Chủ đề ' + e.num + ': ' + esc(e.title) + '</h3>' +
        (e.requirement ? '<p class="csvh-card-sub" style="margin-top:0.25rem;"><strong>Yêu cầu cần đạt:</strong> ' + esc(e.requirement) + '</p>' : '') +
        '<div class="csvh-essay-part' + mCls + '" data-reveal-part><strong>1. Mở đầu:</strong> ' + esc(e.intro) + '</div>' +
        '<div class="csvh-essay-part' + mCls + '" data-reveal-part><strong>2. Nội dung chính &amp; Dẫn chứng:</strong><br>' +
          e.bodyItems.map(function (b) { return '• ' + renderRuns(b.runs); }).join("<br>") +
        '</div>' +
        '<div class="csvh-essay-part' + mCls + '" data-reveal-part><strong>3. Kết luận:</strong> ' + esc(e.conclusion) + '</div>' +
        (ED ? ED.renderMemoryCardHtml(e) : '') +
        pvBoxHtml +
      '</article>';
    }).join("");
  }

  /* ==================== TAB: LỘ TRÌNH 4 TIẾNG CHINH PHỤC CSVH ==================== */
  function renderRoadmap4hTab() {
    if (!ROADMAP || !Array.isArray(ROADMAP.stages)) {
      return '<div class="csvh-panel"><p>Chưa tải được dữ liệu Lộ trình 4 tiếng.</p></div>';
    }
    var doneMap = store.roadmap4hDone || {};
    var totalSteps = 0;
    var doneSteps = 0;
    var totalMins = 0;
    var doneMins = 0;
    ROADMAP.stages.forEach(function (st) {
      st.steps.forEach(function (sp) {
        totalSteps++;
        totalMins += Number(sp.minutes) || 0;
        if (doneMap[sp.id]) {
          doneSteps++;
          doneMins += Number(sp.minutes) || 0;
        }
      });
    });
    var pct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;

    var paretoHtml = (ROADMAP.paretoChips || []).map(function (c) {
      return '<span>' + esc(c) + '</span>';
    }).join("");

    var heroHtml = '<section class="csvh-rm-hero">' +
      '<div class="csvh-rm-hero-grid">' +
        '<div>' +
          '<span class="csvh-kicker">⚡ KẾ HOẠCH ÔN NƯỚC RÚT · 240 PHÚT · 4 CHẶNG</span>' +
          '<h1>' + esc(ROADMAP.title) + '</h1>' +
          '<p>' + esc(ROADMAP.subtitle) + '</p>' +
          '<div class="csvh-rm-pareto">' + paretoHtml + '</div>' +
        '</div>' +
        '<div class="csvh-rm-prog-card">' +
          '<div class="csvh-rm-prog-top">' +
            '<span class="csvh-rm-prog-pct">' + pct + '%</span>' +
            '<span class="csvh-rm-prog-meta">' + doneSteps + '/' + totalSteps + ' bước · ' + doneMins + '/' + totalMins + ' phút</span>' +
          '</div>' +
          '<div class="csvh-rm-track"><div class="csvh-rm-fill" style="width:' + pct + '%"></div></div>' +
          '<div class="csvh-rm-timer-box">' +
            '<div class="csvh-rm-timer-head">' +
              '<span class="csvh-rm-clock' + (state.rmTimer.running ? " running" : "") + '" id="csvh-rm-clock">' + fmtSec(state.rmTimer.remainSec) + '</span>' +
              '<div class="csvh-rm-timer-btns">' +
                '<button type="button" class="csvh-rm-mini-btn accent" id="btn-rm-timer-toggle">' + (state.rmTimer.running ? "⏸ Tạm dừng" : "▶ Chạy giờ") + '</button>' +
                '<button type="button" class="csvh-rm-mini-btn" id="btn-rm-timer-reset">↻ Đặt lại giờ</button>' +
              '</div>' +
            '</div>' +
            '<div class="csvh-rm-timer-label" id="csvh-rm-timer-label">' + esc(state.rmTimer.label) + '</div>' +
            '<div class="csvh-rm-timer-presets">' +
              [10, 15, 20, 25, 35].map(function (m) {
                return '<button type="button" class="csvh-rm-mini-btn" data-rm-preset="' + m + '">' + m + 'p</button>';
              }).join("") +
              '<button type="button" class="csvh-rm-mini-btn" id="btn-rm-reset-prog">↻ Xóa tick</button>' +
            '</div>' +
          '</div>' +
          '<div class="csvh-rm-eye-note">👀 Nhắc bảo vệ mắt: cứ 30 phút học đứng dậy đi lại và nhìn xa 20 giây–5 phút.</div>' +
        '</div>' +
      '</div>' +
    '</section>';

    var stagesHtml = ROADMAP.stages.map(function (st) {
      var stDone = st.steps.filter(function (sp) { return Boolean(doneMap[sp.id]); }).length;
      var stepsHtml = st.steps.map(function (sp) {
        var checked = Boolean(doneMap[sp.id]);
        var kws = (sp.keywords || []).map(function (kw) {
          return '<span class="csvh-rm-kw">' + esc(kw) + '</span>';
        }).join("");
        var acts = (sp.actions || []).map(function (a) {
          var arg1 = a.arg1 !== undefined ? ' data-rm-arg1="' + esc(String(a.arg1)) + '"' : "";
          var arg2 = a.arg2 !== undefined ? ' data-rm-arg2="' + esc(String(a.arg2)) + '"' : "";
          var primaryCls = (a.type === "exam2026" || a.type === "drill") ? " primary" : "";
          return '<button type="button" class="csvh-btn sm' + primaryCls + '" data-rm-action data-rm-type="' + esc(a.type) + '"' + arg1 + arg2 + '>' + esc(a.label) + '</button>';
        }).join("");
        return '<div class="csvh-rm-step' + (checked ? " done" : "") + '" data-rm-step="' + esc(sp.id) + '">' +
          '<div class="csvh-rm-step-top">' +
            '<label class="csvh-rm-check-label">' +
              '<input type="checkbox" data-rm-check="' + esc(sp.id) + '"' + (checked ? " checked" : "") + ' />' +
              '<span class="csvh-rm-step-title">' + esc(sp.title) + '</span>' +
            '</label>' +
            '<div class="csvh-top-actions">' +
              '<span class="csvh-chip">' + sp.minutes + ' phút</span>' +
              '<button type="button" class="csvh-btn sm" data-rm-start-timer="' + esc(sp.id) + '">⏱ Bấm giờ ' + sp.minutes + 'p</button>' +
            '</div>' +
          '</div>' +
          '<p class="csvh-rm-step-goal">' + esc(sp.goal) + '</p>' +
          '<div class="csvh-rm-kws">' + kws + '</div>' +
          '<div class="csvh-rm-actions">' + acts + '</div>' +
        '</div>';
      }).join("");

      return '<section class="csvh-rm-stage tone-' + esc(st.tone || "teal") + '" data-rm-stage="' + esc(st.id) + '">' +
        '<div class="csvh-rm-stage-head">' +
          '<div>' +
            '<span class="csvh-rm-stage-hour">' + esc(st.hourLabel) + '</span>' +
            '<h2>' + esc(st.title) + '</h2>' +
          '</div>' +
          '<div class="csvh-top-actions">' +
            '<span class="csvh-chip gold">' + esc(st.badge) + '</span>' +
            '<span class="csvh-chip teal">' + stDone + '/' + st.steps.length + ' bước</span>' +
          '</div>' +
        '</div>' +
        '<div class="csvh-rm-steps">' + stepsHtml + '</div>' +
        '<div class="csvh-rm-break">💡 ' + esc(st.breakNote) + '</div>' +
      '</section>';
    }).join("");

    var stratHtml = '<section class="csvh-panel">' +
      '<div class="csvh-sec-title">🕒 Chiến thuật phân bổ 60 phút trong phòng thi thật</div>' +
      '<div class="csvh-rm-strategy-grid">' +
        (ROADMAP.examRoomStrategy || []).map(function (item) {
          return '<article class="csvh-rm-strat-card">' +
            '<span class="csvh-rm-strat-win">' + esc(item.window) + '</span>' +
            '<h3>' + esc(item.label) + '</h3>' +
            '<p>' + esc(item.tip) + '</p>' +
          '</article>';
        }).join("") +
      '</div>' +
    '</section>';

    return heroHtml + stagesHtml + stratHtml;
  }

  /* ==================== RENDER & EVENT WIRING ==================== */
  function render() {
    if (!isCsvhUnlocked()) {
      stopTimer();
      stopRmTimer();
      state.mmLightboxIdx = -1;
      state.dtLightbox = null;
      document.body.style.overflow = "";
      root.innerHTML = renderTopbar() + renderLockedGate();
      bindEvents();
      return;
    }
    var content = "";
    if (state.tab === "exam2026") content = renderExam2026Tab();
    else if (state.tab === "roadmap4h") content = renderRoadmap4hTab();
    else if (state.tab === "mindmaps") content = renderMindmapsTab();
    else if (state.tab === "bank") content = renderBankTab();
    else if (state.tab === "study") content = renderStudyTab();
    else content = renderEssaysTab();

    var lbHtml = state.mmLightboxIdx >= 0 ? renderMindmapLightbox() : (state.dtLightbox ? renderDtLightbox() : "");
    document.body.style.overflow = (state.mmLightboxIdx >= 0 || state.dtLightbox) ? "hidden" : "";
    root.innerHTML = renderTopbar() + renderNavTabs() + content + lbHtml;
    bindEvents();
  }

  function bindEvents() {
    var thBtn = root.querySelector("[data-lms-theme-toggle]");
    if (thBtn && window.LMSTheme) {
      window.LMSTheme.sync();
      thBtn.addEventListener("click", function () { window.LMSTheme.toggle(); });
    }

    var simBtn = root.querySelector("#btn-csvh-sim-lock");
    if (simBtn && PW) {
      simBtn.addEventListener("click", function () { PW.setSimulateFree(!PW.isSimulateFree()); });
    }
    var topPwBtn = root.querySelector("#btn-csvh-open-paywall-top");
    if (topPwBtn && PW) {
      topPwBtn.addEventListener("click", function () { PW.openUpgradeModal(); });
    }
    var mainPwBtn = root.querySelector("#btn-csvh-unlock-35k");
    if (mainPwBtn && PW) {
      mainPwBtn.addEventListener("click", function () { PW.openUpgradeModal(); });
    }
    root.querySelectorAll("[data-open-csvh-pw]").forEach(function (el) {
      el.addEventListener("click", function () { if (PW) PW.openUpgradeModal(); });
    });
    var recheckLockBtn = root.querySelector("#btn-csvh-recheck-lock");
    if (recheckLockBtn && PW) {
      recheckLockBtn.addEventListener("click", async function () {
        recheckLockBtn.disabled = true;
        recheckLockBtn.textContent = "Đang kiểm tra...";
        await PW.refresh();
        if (!isCsvhUnlocked()) {
          var fb = document.getElementById("csvh-lock-fb");
          if (fb) fb.textContent = "Tài khoản chưa được mở khóa CSVH (" + csvhPriceVnd() + "). Nếu bạn vừa chuyển khoản, vui lòng chờ Admin/CTV duyệt.";
          var btnNow = document.getElementById("btn-csvh-recheck-lock");
          if (btnNow) { btnNow.disabled = false; btnNow.textContent = "↻ Tôi đã nạp — Kiểm tra mở khóa"; }
        }
      });
    }

    root.querySelectorAll("[data-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.tab = b.getAttribute("data-tab");
        render();
      });
    });

    // Exam 2026 events
    var s1 = root.querySelector("#sel-essay-1");
    if (s1) s1.addEventListener("change", function () { state.selEssay1 = Number(s1.value) || 0; });
    var s2 = root.querySelector("#sel-essay-2");
    if (s2) s2.addEventListener("change", function () { state.selEssay2 = Number(s2.value) || 0; });
    var btnStart26 = root.querySelector("#btn-start-exam2026");
    if (btnStart26) btnStart26.addEventListener("click", startOfficialExam2026);
    var btnNew26 = root.querySelector("#btn-new-exam2026");
    if (btnNew26) btnNew26.addEventListener("click", startOfficialExam2026);
    var btnGoRoadmap = root.querySelector("#btn-go-roadmap4h");
    if (btnGoRoadmap) btnGoRoadmap.addEventListener("click", function () { state.tab = "roadmap4h"; render(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    var btnGoMindmaps = root.querySelector("#btn-go-mindmaps");
    if (btnGoMindmaps) btnGoMindmaps.addEventListener("click", function () { state.tab = "mindmaps"; render(); });
    var btnGoProverbs = root.querySelector("#btn-go-proverbs");
    if (btnGoProverbs) btnGoProverbs.addEventListener("click", function () { state.tab = "study"; state.studyCh = "proverbs"; state.proverbSearch = ""; render(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    var btnGoDeep = root.querySelector("#btn-go-deep");
    if (btnGoDeep) btnGoDeep.addEventListener("click", function () { state.tab = "study"; state.studyCh = "deep"; state.deepSel = "all"; render(); window.scrollTo({ top: 0, behavior: "smooth" }); });

    // Roadmap 4h events
    root.querySelectorAll("[data-rm-check]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        if (!store.roadmap4hDone) store.roadmap4hDone = {};
        store.roadmap4hDone[cb.getAttribute("data-rm-check")] = cb.checked;
        saveStore();
        render();
      });
    });
    var rmToggle = root.querySelector("#btn-rm-timer-toggle");
    if (rmToggle) rmToggle.addEventListener("click", toggleRmTimer);
    var rmReset = root.querySelector("#btn-rm-timer-reset");
    if (rmReset) rmReset.addEventListener("click", resetRmTimer);
    var rmResetProg = root.querySelector("#btn-rm-reset-prog");
    if (rmResetProg) rmResetProg.addEventListener("click", function () {
      store.roadmap4hDone = {};
      saveStore();
      render();
    });
    root.querySelectorAll("[data-rm-preset]").forEach(function (b) {
      b.addEventListener("click", function () {
        var m = Number(b.getAttribute("data-rm-preset")) || 10;
        startRmCountdown(m, "Tự hẹn " + m + " phút tập trung", null);
      });
    });
    root.querySelectorAll("[data-rm-start-timer]").forEach(function (b) {
      b.addEventListener("click", function () {
        var sid = b.getAttribute("data-rm-start-timer");
        var found = null;
        if (ROADMAP && Array.isArray(ROADMAP.stages)) {
          ROADMAP.stages.forEach(function (st) {
            st.steps.forEach(function (sp) { if (sp.id === sid) found = sp; });
          });
        }
        if (found) startRmCountdown(found.minutes, "Bước: " + found.title, found.id);
      });
    });
    root.querySelectorAll("[data-rm-action]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-rm-type");
        var a1 = b.getAttribute("data-rm-arg1");
        var a2 = b.getAttribute("data-rm-arg2");
        if (t === "mm") {
          openMindmapLightbox(Number(a1) || 0);
        } else if (t === "study") {
          state.tab = "study";
          state.studyCh = a1 || "study-ch1";
          state.studySearch = "";
          state.sylSearch = "";
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (t === "essays") {
          state.tab = "essays";
          state.essayFilter = a1 || "all";
          state.essayMaskMode = a2 === "true";
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (t === "drill") {
          var ch = Number(a1) || 1;
          var cnt = Number(a2) || 25;
          var pool = shuffle(BANK.questions.filter(function (q) { return q.chapter === ch; })).slice(0, cnt);
          startBankSession("Lộ trình 4h · Chương " + ch + " (" + pool.length + " câu)", pool, "practice");
        } else if (t === "wrong") {
          var wPool = BANK.questions.filter(function (q) { return store.wrongIds.indexOf(q.id) >= 0; });
          if (wPool.length) {
            startBankSession("Lộ trình 4h · Ôn " + wPool.length + " câu làm sai", shuffle(wPool), "practice");
          } else {
            startBankSession("Chưa có câu sai · Thi nhanh 20 câu tổng hợp", shuffle(BANK.questions).slice(0, 20), "exam");
          }
        } else if (t === "quick30") {
          startBankSession("Lộ trình 4h · Thi nhanh 30 câu tổng hợp", shuffle(BANK.questions).slice(0, 30), "exam");
        } else if (t === "exam2026") {
          state.tab = "exam2026";
          startOfficialExam2026();
        }
      });
    });
    var btnGoSyl = root.querySelector("#btn-go-syllabus2026");
    if (btnGoSyl) btnGoSyl.addEventListener("click", function () { state.tab = "study"; state.studyCh = "syllabus2026"; state.sylSearch = ""; render(); });
    var btnGoBank = root.querySelector("#btn-go-bank");
    if (btnGoBank) btnGoBank.addEventListener("click", function () { state.tab = "bank"; render(); });
    var btnGoStudy = root.querySelector("#btn-go-study");
    if (btnGoStudy) btnGoStudy.addEventListener("click", function () { state.tab = "study"; render(); });
    var btnExit26 = root.querySelector("#btn-exit-exam2026");
    if (btnExit26) btnExit26.addEventListener("click", function () { stopTimer(); state.exam2026 = null; render(); });
    var btnSub26 = root.querySelector("#btn-submit-exam2026");
    if (btnSub26) btnSub26.addEventListener("click", submitOfficialExam2026);
    var btnSub26b = root.querySelector("#btn-submit-exam2026-bottom");
    if (btnSub26b) btnSub26b.addEventListener("click", submitOfficialExam2026);

    root.querySelectorAll("[data-ex-jump]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!state.exam2026) return;
        state.exam2026.curIdx = Number(b.getAttribute("data-ex-jump"));
        render();
      });
    });
    root.querySelectorAll("[data-ex-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!state.exam2026 || state.exam2026.submitted) return;
        state.exam2026.answers[state.exam2026.curIdx] = Number(b.getAttribute("data-ex-opt"));
        render();
      });
    });
    var exPrev = root.querySelector("#ex-prev");
    if (exPrev) exPrev.addEventListener("click", function () { if (state.exam2026 && state.exam2026.curIdx > 0) { state.exam2026.curIdx--; render(); } });
    var exNext = root.querySelector("#ex-next");
    if (exNext) exNext.addEventListener("click", function () { if (state.exam2026 && state.exam2026.curIdx < 14) { state.exam2026.curIdx++; render(); } });

    var t1 = root.querySelector("#ex-essay1-txt");
    if (t1) t1.addEventListener("input", function () { if (state.exam2026) state.exam2026.essay1Text = t1.value; });
    var t2 = root.querySelector("#ex-essay2-txt");
    if (t2) t2.addEventListener("input", function () { if (state.exam2026) state.exam2026.essay2Text = t2.value; });

    root.querySelectorAll("[data-rubric]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        if (!state.exam2026) return;
        var which = cb.getAttribute("data-rubric");
        var idx = Number(cb.getAttribute("data-ridx"));
        if (which === "r1") state.exam2026.rubric1[idx] = cb.checked;
        else state.exam2026.rubric2[idx] = cb.checked;
        render();
      });
    });

    // Bank overview events
    root.querySelectorAll("[data-bvm]").forEach(function (b) {
      b.addEventListener("click", function () { state.bankViewMode = b.getAttribute("data-bvm"); render(); });
    });
    var chkShuf = root.querySelector("#chk-shuffle");
    if (chkShuf) chkShuf.addEventListener("change", function () { state.shuffleOpts = chkShuf.checked; });

    root.querySelectorAll("[data-quick-exam]").forEach(function (b) {
      b.addEventListener("click", function () {
        var n = Number(b.getAttribute("data-quick-exam")) || 15;
        var pool = shuffle(BANK.questions).slice(0, n);
        startBankSession("Thi thử nhanh " + n + " câu tổng hợp", pool, "exam");
      });
    });
    var btnWrong = root.querySelector("#btn-drill-wrong");
    if (btnWrong) btnWrong.addEventListener("click", function () {
      var pool = BANK.questions.filter(function (q) { return store.wrongIds.indexOf(q.id) >= 0; });
      startBankSession("Ôn lại " + pool.length + " câu làm sai", shuffle(pool), "practice");
    });
    var btnSearch = root.querySelector("#btn-open-search");
    if (btnSearch) btnSearch.addEventListener("click", function () { state.bankSub = "search"; state.searchPage = 1; render(); });

    root.querySelectorAll("[data-drill-ch]").forEach(function (b) {
      b.addEventListener("click", function () {
        var ch = Number(b.getAttribute("data-drill-ch"));
        var nAttr = b.getAttribute("data-drill-n");
        var pool = BANK.questions.filter(function (q) { return q.chapter === ch; });
        if (nAttr !== "all") pool = shuffle(pool).slice(0, Number(nAttr) || 25);
        startBankSession("Luyện Chương " + ch + " (" + pool.length + " câu)", pool, "practice");
      });
    });
    root.querySelectorAll("[data-exam-ch]").forEach(function (b) {
      b.addEventListener("click", function () {
        var ch = Number(b.getAttribute("data-exam-ch"));
        var pool = shuffle(BANK.questions.filter(function (q) { return q.chapter === ch; })).slice(0, 15);
        startBankSession("Thi thử Chương " + ch + " (15 câu)", pool, "exam");
      });
    });
    root.querySelectorAll("[data-drill-set]").forEach(function (b) {
      b.addEventListener("click", function () {
        var sn = Number(b.getAttribute("data-drill-set"));
        var mode = b.getAttribute("data-set-mode") || "practice";
        var st = BANK.examSets.find(function (x) { return x.num === sn; });
        var pool = BANK.questions.filter(function (q) { return q.deNums && q.deNums.indexOf(sn) >= 0; });
        if (mode === "exam") pool = shuffle(pool).slice(0, Math.min(25, pool.length));
        startBankSession("Đề " + sn + ": " + (st ? st.title : ""), pool, mode);
      });
    });

    // Session events
    var btnBackBank = root.querySelector("#btn-back-bank");
    if (btnBackBank) btnBackBank.addEventListener("click", function () { state.bankSub = "overview"; state.session = null; render(); });
    var btnFinSess = root.querySelector("#btn-finish-sess");
    if (btnFinSess) btnFinSess.addEventListener("click", finishBankSession);
    root.querySelectorAll("[data-sess-jump]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!state.session) return;
        state.session.curIdx = Number(b.getAttribute("data-sess-jump"));
        render();
      });
    });
    root.querySelectorAll("[data-sess-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!state.session) return;
        var s = state.session;
        var cur = s.items[s.curIdx];
        if (s.checked[s.curIdx]) return;
        var oi = Number(b.getAttribute("data-sess-opt"));
        if (cur.multi) {
          var arr = Array.isArray(s.answers[s.curIdx]) ? s.answers[s.curIdx].slice() : [];
          var pos = arr.indexOf(oi);
          if (pos >= 0) arr.splice(pos, 1); else arr.push(oi);
          s.answers[s.curIdx] = arr;
        } else {
          s.answers[s.curIdx] = oi;
          if (s.mode === "practice") {
            s.checked[s.curIdx] = true;
            recordOutcome(cur.q.id, isAnswerCorrect(cur, oi));
          }
        }
        render();
      });
    });
    var btnMulti = root.querySelector("#btn-check-multi");
    if (btnMulti) btnMulti.addEventListener("click", function () {
      if (!state.session) return;
      var s = state.session;
      var cur = s.items[s.curIdx];
      s.checked[s.curIdx] = true;
      recordOutcome(cur.q.id, isAnswerCorrect(cur, s.answers[s.curIdx] || []));
      render();
    });
    var sp = root.querySelector("#sess-prev");
    if (sp) sp.addEventListener("click", function () { if (state.session && state.session.curIdx > 0) { state.session.curIdx--; render(); } });
    var sn = root.querySelector("#sess-next");
    if (sn) sn.addEventListener("click", function () {
      if (!state.session) return;
      if (state.session.curIdx + 1 < state.session.items.length) { state.session.curIdx++; render(); }
      else finishBankSession();
    });
    var btnRetryWrong = root.querySelector("#btn-retry-wrong-sess");
    if (btnRetryWrong) btnRetryWrong.addEventListener("click", function () {
      if (!state.session) return;
      var qs = state.session.items.filter(function (it, idx) { return !isAnswerCorrect(it, state.session.answers[idx]); }).map(function (it) { return it.q; });
      startBankSession("Làm lại " + qs.length + " câu sai", qs, "practice");
    });

    // Search events
    var inpKw = root.querySelector("#inp-search-kw");
    if (inpKw) inpKw.addEventListener("input", function () { state.searchKw = inpKw.value; state.searchPage = 1; render(); var n = document.getElementById("inp-search-kw"); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } });
    var selCh = root.querySelector("#sel-search-ch");
    if (selCh) selCh.addEventListener("change", function () { state.searchChapter = selCh.value; state.searchPage = 1; render(); });
    var chkAns = root.querySelector("#chk-search-ans");
    if (chkAns) chkAns.addEventListener("change", function () { state.searchShowAns = chkAns.checked; render(); });
    var pPrev = root.querySelector("#sp-prev");
    if (pPrev) pPrev.addEventListener("click", function () { if (state.searchPage > 1) { state.searchPage--; render(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
    var pNext = root.querySelector("#sp-next");
    if (pNext) pNext.addEventListener("click", function () { state.searchPage++; render(); window.scrollTo({ top: 0, behavior: "smooth" }); });

    // Study reader events
    root.querySelectorAll("[data-study-ch]").forEach(function (b) {
      b.addEventListener("click", function () { state.studyCh = b.getAttribute("data-study-ch"); state.studySearch = ""; render(); });
    });
    var inpSt = root.querySelector("#inp-study-search");
    if (inpSt) inpSt.addEventListener("input", function () { state.studySearch = inpSt.value; render(); var n = document.getElementById("inp-study-search"); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } });
    var inpSyl = root.querySelector("#inp-syl-search");
    if (inpSyl) inpSyl.addEventListener("input", function () { state.sylSearch = inpSyl.value; render(); var n = document.getElementById("inp-syl-search"); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } });
    root.querySelectorAll("[data-recall-key]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        store.recallDone[cb.getAttribute("data-recall-key")] = cb.checked;
        saveStore();
      });
    });

    // Deep Analytical Topics events
    root.querySelectorAll("[data-dt-sel]").forEach(function (b) {
      b.addEventListener("click", function () { state.deepSel = b.getAttribute("data-dt-sel") || "all"; render(); });
    });
    var chkDtMask = root.querySelector("#chk-dt-mask");
    if (chkDtMask) chkDtMask.addEventListener("change", function () { state.deepMaskMode = chkDtMask.checked; render(); });
    root.querySelectorAll("[data-dt-recall]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        if (!store.deepRecallDone) store.deepRecallDone = {};
        store.deepRecallDone[cb.getAttribute("data-dt-recall")] = cb.checked;
        saveStore();
        var prog = document.getElementById("csvh-dt-prog");
        if (prog && DEEP_TOPICS && Array.isArray(DEEP_TOPICS.topics)) {
          var tc = 0, dc = 0;
          DEEP_TOPICS.topics.forEach(function (t) {
            (t.recallChecks || []).forEach(function (_c, idx) { tc++; if (store.deepRecallDone[t.id + "_" + idx]) dc++; });
          });
          prog.textContent = "✓ Đã nắm " + dc + "/" + tc + " ý cốt lõi";
        }
      });
    });
    var btnDtReset = root.querySelector("#btn-dt-reset");
    if (btnDtReset) btnDtReset.addEventListener("click", function () { store.deepRecallDone = {}; saveStore(); render(); });
    var btnDtDrillAll = root.querySelector("#btn-dt-drill-all");
    if (btnDtDrillAll) btnDtDrillAll.addEventListener("click", function () {
      if (!DEEP_TOPICS || !Array.isArray(DEEP_TOPICS.topics)) return;
      var idSet = {};
      DEEP_TOPICS.topics.forEach(function (t) { (t.mcqIds || []).forEach(function (id) { idSet[id] = true; }); });
      var pool = BANK.questions.filter(function (q) { return Boolean(idSet[q.id]); });
      if (pool.length) startBankSession("Luyện nhanh TN 5 Chuyên đề sâu (" + pool.length + " câu)", shuffle(pool), "practice");
    });
    root.querySelectorAll("[data-dt-drill]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!DEEP_TOPICS || !Array.isArray(DEEP_TOPICS.topics)) return;
        var tid = b.getAttribute("data-dt-drill");
        var topic = DEEP_TOPICS.topics.find(function (t) { return t.id === tid; });
        if (!topic || !Array.isArray(topic.mcqIds) || !topic.mcqIds.length) return;
        var pool = BANK.questions.filter(function (q) { return topic.mcqIds.indexOf(q.id) >= 0; });
        if (pool.length) startBankSession("TN Chuyên đề " + topic.num + ": " + topic.short, pool, "practice");
      });
    });
    root.querySelectorAll("[data-dt-proverbs]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.tab = "study";
        state.studyCh = "proverbs";
        state.proverbGroup = b.getAttribute("data-dt-proverbs") || "all";
        state.proverbSearch = "";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    root.querySelectorAll("[data-dt-essay]").forEach(function (b) {
      b.addEventListener("click", function () {
        var num = Number(b.getAttribute("data-dt-essay"));
        state.tab = "essays";
        state.essayFilter = "all";
        render();
        var card = document.getElementById("csvh-essay-card-" + num);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    root.querySelectorAll("[data-dt-img-open]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var parts = (btn.getAttribute("data-dt-img-open") || "").split(":");
        if (parts.length === 2) openDtLightbox(parts[0], Number(parts[1]));
      });
    });
    var dtLb = root.querySelector("#csvh-dt-lightbox");
    if (dtLb) {
      dtLb.addEventListener("click", function (ev) { if (ev.target === dtLb) closeDtLightbox(); });
    }
    var dtClose = root.querySelector("#dt-lb-close");
    if (dtClose) dtClose.addEventListener("click", closeDtLightbox);

    // Proverbs & Folk Songs events
    root.querySelectorAll("[data-pv-group]").forEach(function (b) {
      b.addEventListener("click", function () { state.proverbGroup = b.getAttribute("data-pv-group") || "all"; render(); });
    });
    var inpPv = root.querySelector("#inp-pv-search");
    if (inpPv) inpPv.addEventListener("input", function () {
      state.proverbSearch = inpPv.value;
      render();
      var n = document.getElementById("inp-pv-search");
      if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); }
    });
    var chkPvMcq = root.querySelector("#chk-pv-only-mcq");
    if (chkPvMcq) chkPvMcq.addEventListener("change", function () { state.proverbOnlyMcq = chkPvMcq.checked; render(); });
    var chkPvQuiz = root.querySelector("#chk-pv-quiz");
    if (chkPvQuiz) chkPvQuiz.addEventListener("change", function () { state.proverbQuizMode = chkPvQuiz.checked; render(); });
    root.querySelectorAll("[data-pv-done]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        if (!store.proverbDone) store.proverbDone = {};
        store.proverbDone[cb.getAttribute("data-pv-done")] = cb.checked;
        saveStore();
        var card = cb.closest(".csvh-pv-card");
        if (card) card.classList.toggle("done", cb.checked);
        var prog = document.getElementById("csvh-pv-prog");
        if (prog && PROVERBS && Array.isArray(PROVERBS.items)) {
          var dc = PROVERBS.items.filter(function (it) { return Boolean(store.proverbDone[it.id]); }).length;
          prog.textContent = "✓ Đã thuộc " + dc + "/" + PROVERBS.items.length + " câu";
        }
      });
    });
    var btnPvReset = root.querySelector("#btn-pv-reset-done");
    if (btnPvReset) btnPvReset.addEventListener("click", function () {
      store.proverbDone = {};
      saveStore();
      render();
    });
    var btnPvDrillAll = root.querySelector("#btn-pv-drill-all");
    if (btnPvDrillAll) btnPvDrillAll.addEventListener("click", function () {
      if (!PROVERBS || !Array.isArray(PROVERBS.items)) return;
      var idSet = {};
      PROVERBS.items.forEach(function (it) { (it.mcqIds || []).forEach(function (id) { idSet[id] = true; }); });
      var pool = BANK.questions.filter(function (q) { return Boolean(idSet[q.id]); });
      if (pool.length) startBankSession("Luyện nhanh Trắc nghiệm Tục ngữ – Ca dao (" + pool.length + " câu)", shuffle(pool), "practice");
    });
    root.querySelectorAll("[data-pv-drill]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!PROVERBS || !Array.isArray(PROVERBS.items)) return;
        var pid = b.getAttribute("data-pv-drill");
        var item = PROVERBS.items.find(function (it) { return it.id === pid; });
        if (!item || !Array.isArray(item.mcqIds) || !item.mcqIds.length) return;
        var pool = BANK.questions.filter(function (q) { return item.mcqIds.indexOf(q.id) >= 0; });
        if (pool.length) startBankSession("TN dẫn chứng: “" + item.quote.slice(0, 46) + (item.quote.length > 46 ? "…" : "") + "”", pool, "practice");
      });
    });
    root.querySelectorAll("[data-pv-essay]").forEach(function (b) {
      b.addEventListener("click", function () {
        var num = Number(b.getAttribute("data-pv-essay"));
        state.tab = "essays";
        state.essayFilter = "all";
        render();
        var card = document.getElementById("csvh-essay-card-" + num);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    root.querySelectorAll("[data-open-proverbs-group]").forEach(function (b) {
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        state.tab = "study";
        state.studyCh = "proverbs";
        state.proverbGroup = b.getAttribute("data-open-proverbs-group") || "all";
        state.proverbSearch = "";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Mind Map tab & Lightbox events
    root.querySelectorAll("[data-mm-filter]").forEach(function (b) {
      b.addEventListener("click", function () { state.mmFilter = b.getAttribute("data-mm-filter"); render(); });
    });
    root.querySelectorAll("[data-mm-open]").forEach(function (b) {
      b.addEventListener("click", function () { openMindmapLightbox(Number(b.getAttribute("data-mm-open"))); });
    });
    root.querySelectorAll("[data-mm-essay]").forEach(function (b) {
      b.addEventListener("click", function () {
        var num = Number(b.getAttribute("data-mm-essay"));
        state.tab = "essays";
        state.essayFilter = "all";
        render();
        var card = document.getElementById("csvh-essay-card-" + num);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    root.querySelectorAll("[data-open-mm-topic]").forEach(function (b) {
      b.addEventListener("click", function () {
        var topicNum = Number(b.getAttribute("data-open-mm-topic"));
        var idx = MINDMAPS.findIndex(function (m) { return m.essayNum === topicNum; });
        if (idx >= 0) openMindmapLightbox(idx);
      });
    });
    var mmLb = root.querySelector("#csvh-mm-lightbox");
    if (mmLb) {
      mmLb.addEventListener("click", function (ev) { if (ev.target === mmLb) closeMindmapLightbox(); });
    }
    var mmClose = root.querySelector("#mm-close");
    if (mmClose) mmClose.addEventListener("click", closeMindmapLightbox);
    var mmPrev = root.querySelector("#mm-prev");
    if (mmPrev) mmPrev.addEventListener("click", function () { if (state.mmLightboxIdx > 0) openMindmapLightbox(state.mmLightboxIdx - 1); });
    var mmNext = root.querySelector("#mm-next");
    if (mmNext) mmNext.addEventListener("click", function () { if (state.mmLightboxIdx < MINDMAPS.length - 1) openMindmapLightbox(state.mmLightboxIdx + 1); });
    var mmZoomIn = root.querySelector("#mm-zoom-in");
    if (mmZoomIn) mmZoomIn.addEventListener("click", function () { setMindmapZoom(state.mmZoom + 25); });
    var mmZoomOut = root.querySelector("#mm-zoom-out");
    if (mmZoomOut) mmZoomOut.addEventListener("click", function () { setMindmapZoom(state.mmZoom - 25); });
    root.querySelectorAll("[data-mm-zoom]").forEach(function (b) {
      b.addEventListener("click", function () { setMindmapZoom(Number(b.getAttribute("data-mm-zoom")) || 100); });
    });

    // Essay tab events
    root.querySelectorAll("[data-ed-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.essayDrillMode = b.getAttribute("data-ed-mode") || "outline";
        state.essayDrillFocusId = null;
        render();
      });
    });
    root.querySelectorAll("[data-ed-jump]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.essayDrillMode = b.getAttribute("data-ed-jump") || "cloze";
        state.essayDrillFocusId = b.getAttribute("data-ed-essay") || null;
        render();
      });
    });
    var csvhDrillMount = document.getElementById("csvh-essay-drill-mount");
    if (csvhDrillMount && window.LMSEssayDrills && state.essayDrillMode !== "outline") {
      window.LMSEssayDrills.mountPanel(csvhDrillMount, {
        mode: state.essayDrillMode,
        essays: STUDY.essayTopics,
        proverbs: (PROVERBS && Array.isArray(PROVERBS.items)) ? PROVERBS.items : [],
        focusId: state.essayDrillFocusId,
        storageKey: STORAGE_KEY + "_drills",
        onModeChange: function (nextMode, focusId) {
          state.essayDrillMode = nextMode;
          state.essayDrillFocusId = focusId || null;
          render();
        }
      });
    }
    root.querySelectorAll("[data-ef]").forEach(function (b) {
      b.addEventListener("click", function () { state.essayFilter = b.getAttribute("data-ef"); render(); });
    });
    var chkMask = root.querySelector("#chk-essay-mask");
    if (chkMask) chkMask.addEventListener("change", function () { state.essayMaskMode = chkMask.checked; render(); });
    root.querySelectorAll("[data-reveal-part]").forEach(function (el) {
      el.addEventListener("click", function () { el.classList.toggle("revealed"); });
    });
    root.querySelectorAll("[data-practice-essay]").forEach(function (b) {
      b.addEventListener("click", function () {
        var num = Number(b.getAttribute("data-practice-essay"));
        var grp = b.getAttribute("data-essay-group");
        if (grp === "ch12") state.selEssay1 = num; else state.selEssay2 = num;
        state.tab = "exam2026";
        startOfficialExam2026();
      });
    });
  }

  // Keyboard shortcuts for fast quiz & mindmap navigation (disabled while locked or typing inside input/textarea)
  document.addEventListener("keydown", function (e) {
    if (!isCsvhUnlocked()) return;
    var tag = (e.target && e.target.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (state.dtLightbox) {
      if (e.key === "Escape") { e.preventDefault(); closeDtLightbox(); }
      return;
    }
    if (state.mmLightboxIdx >= 0) {
      if (e.key === "Escape") { e.preventDefault(); closeMindmapLightbox(); }
      else if (e.key === "ArrowLeft" && state.mmLightboxIdx > 0) { e.preventDefault(); openMindmapLightbox(state.mmLightboxIdx - 1); }
      else if (e.key === "ArrowRight" && state.mmLightboxIdx < MINDMAPS.length - 1) { e.preventDefault(); openMindmapLightbox(state.mmLightboxIdx + 1); }
      else if (e.key === "+" || e.key === "=") { e.preventDefault(); setMindmapZoom(state.mmZoom + 25); }
      else if (e.key === "-") { e.preventDefault(); setMindmapZoom(state.mmZoom - 25); }
      else if (e.key === "0") { e.preventDefault(); setMindmapZoom(100); }
      return;
    }
    if (state.tab === "bank" && state.bankSub === "session" && state.session) {
      var s = state.session;
      var cur = s.items[s.curIdx];
      var idx = ["1", "2", "3", "4"].indexOf(e.key);
      if (idx >= 0 && idx < cur.displayOpts.length && !s.checked[s.curIdx]) {
        var btn = root.querySelector('[data-sess-opt="' + idx + '"]');
        if (btn) btn.click();
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        var nxt = root.querySelector("#sess-next");
        if (nxt) nxt.click();
      } else if (e.key === "ArrowLeft") {
        var prv = root.querySelector("#sess-prev");
        if (prv) prv.click();
      }
    }
  });

  if (PW && typeof PW.onChange === "function") {
    PW.onChange(render);
  }
  document.addEventListener("ket-auth-user", function () {
    if (PW) PW.refresh();
    else render();
  });
  if (PW) PW.refresh();
  render();
})();
