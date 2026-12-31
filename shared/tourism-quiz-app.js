/*
 * Tourism Quizzes Shared Engine (Kinh Tế Du Lịch 150q & Địa Lý Tài Nguyên Du Lịch VN 135q)
 * Modes: Chapter/Section Drill | Mixed Mock Exam (20/40q) | Wrong-Answer Review | Outline Flashcards
 * Extra: Searchable 34 Provinces (2025 Merger) lookup modal on Địa Lý Du Lịch VN.
 */
(function () {
  "use strict";

  var DATA = window.TOURISM_QUIZ_DATA;
  var PW = window.TQPaywall;
  var LETTERS = ["A", "B", "C", "D"];
  var appRoot = document.getElementById("tq-root");

  if (!DATA || !appRoot) return;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadStore() {
    var base = {
      masteredIds: [],   // ids answered correctly at least once
      wrongIds: [],      // ids currently wrong (cleared once answered correctly)
      bestScores: {},    // { [sectionId]: { ok, total, pct } }
      history: []        // [{ label, ok, total, pct, ts }]
    };
    try {
      var raw = JSON.parse(localStorage.getItem(DATA.storageKey) || "null");
      if (!raw || typeof raw !== "object") return base;
      if (Array.isArray(raw.masteredIds)) base.masteredIds = raw.masteredIds;
      if (Array.isArray(raw.wrongIds)) base.wrongIds = raw.wrongIds;
      if (raw.bestScores && typeof raw.bestScores === "object") base.bestScores = raw.bestScores;
      if (Array.isArray(raw.history)) base.history = raw.history.slice(-60);
    } catch (_e) {}
    return base;
  }

  var store = loadStore();

  function saveStore() {
    try {
      localStorage.setItem(DATA.storageKey, JSON.stringify(store));
    } catch (_e) {}
  }

  function markMastered(qid) {
    if (store.masteredIds.indexOf(qid) < 0) store.masteredIds.push(qid);
    store.wrongIds = store.wrongIds.filter(function (x) { return x !== qid; });
  }

  function markWrong(qid) {
    if (store.wrongIds.indexOf(qid) < 0) store.wrongIds.push(qid);
  }

  function shuffleArr(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function buildSessionItem(q, doShuffle) {
    var indices = [0, 1, 2, 3];
    if (doShuffle) indices = shuffleArr(indices);
    return {
      q: q,
      displayOpts: indices.map(function (origIdx) { return q.options[origIdx]; }),
      correctDisplayIdx: indices.indexOf(Number(q.answer))
    };
  }

  var state = {
    view: "overview",    // "overview" | "quiz" | "summary" | "flashcards"
    shuffleOpts: true,
    session: null,       // { title, key, mode: "practice"|"exam", items, curIdx, answers, checked, startedAt, finishedAt, durationSec }
    fcSection: "all",
    fcSearch: "",
    fcHideAns: true,
    timerId: null
  };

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

  function singleVnd() { return PW.formatVnd(PW.getSinglePrice ? PW.getSinglePrice(DATA) : 10000); }
  function singleShort() { return PW.formatShort ? PW.formatShort(PW.getSinglePrice ? PW.getSinglePrice(DATA) : 10000) : "10k"; }
  function comboVnd() { return PW.formatVnd(PW.getComboPrice ? PW.getComboPrice(DATA) : 15000); }
  function comboShort() { return PW.formatShort ? PW.formatShort(PW.getComboPrice ? PW.getComboPrice(DATA) : 15000) : "15k"; }
  function comboSaveNote() {
    var sAmt = PW.getSinglePrice ? PW.getSinglePrice(DATA) : 10000;
    var otherPid = DATA.otherSubjectKey === "dldl" ? "quiz_dldl" : "quiz_ktdl";
    var oAmt = window.LMSCoursePrices ? window.LMSCoursePrices.get(otherPid, 10000) : 10000;
    var cAmt = PW.getComboPrice ? PW.getComboPrice(DATA) : 15000;
    var save = (sAmt + oAmt) - cAmt;
    return save > 0 ? (" (tiết kiệm " + (PW.formatShort ? PW.formatShort(save) : PW.formatVnd(save)) + ")") : "";
  }

  function isUnlocked() {
    return PW.isSubjectUnlocked(DATA.subjectKey);
  }

  function availableQuestions() {
    if (isUnlocked()) return DATA.questions;
    return DATA.questions.filter(function (q) { return q.num <= DATA.freeLimit; });
  }

  function renderTopbar() {
    var unlocked = isUnlocked();
    var mCount = store.masteredIds.length;
    var showProvBtn = Boolean(DATA.provinces2025);
    var simBtn = PW.isAdminReal()
      ? '<button type="button" class="tq-btn sm" id="btn-sim-free">' + (PW.isSimulateFree() ? "👑 Về Admin" : "👁 Thử Free 50%") + '</button>'
      : '';
    var upBtn = !unlocked
      ? '<button type="button" class="tq-btn sm amber" id="btn-up-top">🔓 Mở Full ' + esc(singleShort()) + '</button>'
      : '';

    return '<header class="tq-topbar">' +
      '<div class="tq-brand">' +
        '<div class="tq-logo-ico" aria-hidden="true">' + esc(DATA.icon) + '</div>' +
        '<div>' +
          '<div class="tq-logo-txt">' + esc(DATA.title) + '</div>' +
          '<div class="tq-brand-sub">LMS Của NDT · ' + esc(DATA.subtitle) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tq-stats-row">' +
        '<span class="tq-chip">Đã thuộc: <strong>' + mCount + '/' + DATA.totalQuestions + '</strong></span>' +
        '<span class="tq-chip">Sai tồn: <strong>' + store.wrongIds.length + '</strong></span>' +
        '<span class="tq-chip ' + (unlocked ? "vip" : "free") + '">' + (unlocked ? ((PW.isCtvReal && PW.isCtvReal() && !PW.isAdminReal() && !PW.isSimulateFree()) ? "🤝 CTV · FULL VIP" : "👑 FULL ĐÃ MỞ") : "🆓 Free 50% (" + DATA.freeLimit + " câu)") + '</span>' +
      '</div>' +
      '<div class="tq-actions">' +
        '<a class="tq-btn sm" href="../index.html">← LMS Của NDT</a>' +
        '<button type="button" class="lms-theme-btn" data-lms-theme-toggle data-compact>🌙 Tối</button>' +
        '<a class="tq-btn sm" href="' + esc(DATA.otherSubjectUrl) + '">' + esc(DATA.otherSubjectLabel) + '</a>' +
        (showProvBtn ? '<button type="button" class="tq-btn sm primary" id="btn-prov-2025">🗺 Tra cứu 34 tỉnh 2025</button>' : '') +
        simBtn +
        upBtn +
      '</div>' +
    '</header>';
  }

  function bindTopbar() {
    var thBtn = appRoot.querySelector("[data-lms-theme-toggle]");
    if (thBtn && window.LMSTheme) {
      window.LMSTheme.sync();
      thBtn.addEventListener("click", function () { window.LMSTheme.toggle(); });
    }
    var sim = appRoot.querySelector("#btn-sim-free");
    if (sim) sim.addEventListener("click", function () { PW.setSimulateFree(!PW.isSimulateFree()); });
    var up = appRoot.querySelector("#btn-up-top");
    if (up) up.addEventListener("click", function () { PW.openUpgradeModal(DATA); });
    var prov = appRoot.querySelector("#btn-prov-2025");
    if (prov) prov.addEventListener("click", openProvincesModal);
  }

  /* ==================== PROVINCES 2025 MODAL ==================== */
  function openProvincesModal() {
    if (!DATA.provinces2025) return;
    var old = document.getElementById("tq-prov-modal");
    if (old) old.remove();

    var overlay = document.createElement("div");
    overlay.id = "tq-prov-modal";
    overlay.className = "tq-modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");

    var p = DATA.provinces2025;
    overlay.innerHTML =
      '<div class="tq-modal-card wide">' +
        '<div class="tq-modal-head">' +
          '<div>' +
            '<span class="pw-kicker">BẢNG TRA CỨU NHANH · HIỆU LỰC 12/06/2025</span>' +
            '<h2>🗺 34 Tỉnh / Thành Phố Sau Sáp Nhập 2025</h2>' +
          '</div>' +
          '<button type="button" class="tq-btn xs" id="prov-close" aria-label="Đóng">✕</button>' +
        '</div>' +
        '<p style="font-size:0.84rem;color:#CBD5E1;margin-bottom:0.7rem;">' + esc(p.summary) + '</p>' +
        '<input type="search" id="prov-search" class="tq-input" style="width:100%;" placeholder="Tìm tên tỉnh cũ hoặc mới (vd: Hà Giang, Bình Thuận, Quảng Bình, Kiên Giang...)" />' +
        '<div class="prov-scroll"><table class="prov-table"><thead><tr><th>Tỉnh / TP mới</th><th>Hợp nhất từ các tỉnh cũ</th><th>Trung tâm hành chính</th></tr></thead><tbody id="prov-tbody"></tbody></table></div>' +
        '<h3 style="font-size:0.86rem;margin-top:0.9rem;color:#86EFAC;">11 tỉnh / thành giữ nguyên (không sáp nhập):</h3>' +
        '<div class="prov-chips" id="prov-unchanged"></div>' +
      '</div>';

    document.body.appendChild(overlay);
    var tbody = overlay.querySelector("#prov-tbody");
    var unEl = overlay.querySelector("#prov-unchanged");
    unEl.innerHTML = p.unchanged.map(function (n) { return '<span class="prov-chip">' + esc(n) + '</span>'; }).join("");

    function renderRows(q) {
      var kw = String(q || "").trim().toLowerCase();
      var rows = p.merged.filter(function (m) {
        if (!kw) return true;
        return (m.newName + " " + m.oldNames + " " + m.center).toLowerCase().indexOf(kw) >= 0;
      });
      tbody.innerHTML = rows.length
        ? rows.map(function (m) {
          return '<tr><td><strong>' + esc(m.newName) + '</strong></td><td>' + esc(m.oldNames) + '</td><td>' + esc(m.center) + '</td></tr>';
        }).join("")
        : '<tr><td colspan="3" style="text-align:center;color:#94A3B8;padding:1rem;">Không tìm thấy tỉnh/thành phù hợp.</td></tr>';
    }
    renderRows("");
    overlay.querySelector("#prov-search").addEventListener("input", function () { renderRows(this.value); });
    overlay.querySelector("#prov-close").addEventListener("click", function () { overlay.remove(); });
    overlay.addEventListener("click", function (e) { if (e.target === overlay) overlay.remove(); });
  }

  /* ==================== VIEW 1: OVERVIEW ==================== */
  function renderOverview() {
    stopTimer();
    state.view = "overview";
    var unlocked = isUnlocked();
    var otherUnlocked = PW.isSubjectUnlocked(DATA.otherSubjectKey);
    var bannerHtml = unlocked
      ? '<div class="tq-banner ok"><span>👑 <strong>Đã mở khóa trọn bộ ' + DATA.totalQuestions + ' câu ' + esc(DATA.title) + '!</strong> Học và thi thử không giới hạn toàn bộ 6 phần.</span><button type="button" class="tq-btn sm primary" id="ov-fc">📖 Mở đề cương đầy đủ</button></div>'
      : '<div class="tq-banner warn"><span>🎁 <strong>Miễn phí 50% đầu (' + DATA.freeLimit + '/' + DATA.totalQuestions + ' câu).</strong> Để mở khóa nửa còn lại (câu ' + (DATA.freeLimit + 1) + '–' + DATA.totalQuestions + '), chỉ cần chuyển khoản <strong>' + esc(singleVnd()) + '</strong>' + (!otherUnlocked ? (' hoặc <strong>Combo cả 2 môn ' + esc(comboVnd()) + esc(comboSaveNote()) + '</strong>.') : '.') + '</span><div style="display:flex;gap:0.45rem;flex-wrap:wrap;"><button type="button" class="tq-btn sm amber" id="ov-up-single">🔓 Mở Full ' + esc(singleShort()) + '</button>' + (!otherUnlocked ? '<button type="button" class="tq-btn sm red" id="ov-up-combo">🔥 Combo 2 môn ' + esc(comboShort()) + '</button>' : '') + '</div></div>';

    var secCards = DATA.sections.map(function (sec) {
      var qs = DATA.questions.filter(function (q) { return q.sectionId === sec.id; });
      var secLocked = !sec.free && !unlocked;
      var mastered = qs.filter(function (q) { return store.masteredIds.indexOf(q.id) >= 0; }).length;
      var pct = qs.length ? Math.round((mastered / qs.length) * 100) : 0;
      var best = store.bestScores[sec.id];

      return '<article class="sec-card ' + (secLocked ? "locked" : "") + '">' +
        '<div class="sc-top">' +
          '<span class="sc-badge ' + (sec.free ? "free" : "vip") + '">' + (sec.free ? "🆓 MIỄN PHÍ" : (unlocked ? "👑 ĐÃ MỞ" : "🔒 VIP " + esc(singleShort().toUpperCase()))) + '</span>' +
          '<span class="sc-range">Câu ' + sec.start + '–' + sec.end + ' (' + qs.length + ' câu)</span>' +
        '</div>' +
        '<h3 class="sc-title">' + esc(sec.title) + '</h3>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="sc-meta"><span>Đã thuộc: ' + mastered + '/' + qs.length + ' (' + pct + '%)</span><span>' + (best ? ('Cao nhất: ' + best.pct + '%') : 'Chưa làm') + '</span></div>' +
        '<div style="display:flex;gap:0.45rem;margin-top:0.2rem;">' +
          '<button type="button" class="tq-btn sm ' + (secLocked ? "amber" : "primary") + '" style="flex:1;" data-start-sec="' + esc(sec.id) + '" data-sec-mode="practice">' +
            (secLocked ? "🔒 Mở khóa " + esc(singleShort()) : "▶ Luyện ngay") +
          '</button>' +
          '<button type="button" class="tq-btn sm" data-start-sec="' + esc(sec.id) + '" data-sec-mode="exam" title="Thi thử tính giờ">' +
            (secLocked ? "🔒" : "⏱ Thi") +
          '</button>' +
        '</div>' +
      '</article>';
    }).join("");

    var availCount = availableQuestions().length;
    appRoot.innerHTML =
      renderTopbar() +
      bannerHtml +
      '<div class="mode-grid">' +
        '<button type="button" class="mode-card" id="m-exam-20"><span class="mc-ico">⏱</span><strong>Thi thử 20 câu</strong><small>Trộn trong ' + availCount + ' câu đã mở</small></button>' +
        '<button type="button" class="mode-card" id="m-exam-40"><span class="mc-ico">🏆</span><strong>Thi thử 40 câu</strong><small>Giống đề thi thật (tính giờ)</small></button>' +
        '<button type="button" class="mode-card" id="m-wrong"><span class="mc-ico">❌</span><strong>Ôn câu làm sai (' + store.wrongIds.length + ')</strong><small>Làm lại đến khi thuộc hết</small></button>' +
        '<button type="button" class="mode-card" id="m-flash"><span class="mc-ico">📖</span><strong>Đề cương / Flashcard</strong><small>Che / Hiện đáp án ôn nhanh</small></button>' +
      '</div>' +
      '<section class="tq-panel">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.85rem;">' +
          '<h2 style="font-size:1.08rem;">📚 Danh sách 6 phần ôn tập (' + DATA.totalQuestions + ' câu)</h2>' +
          '<label style="font-size:0.78rem;color:#CBD5E1;display:flex;align-items:center;gap:6px;cursor:pointer;">' +
            '<input type="checkbox" id="chk-shuffle" ' + (state.shuffleOpts ? "checked" : "") + ' /> Trộn thứ tự đáp án A–D' +
          '</label>' +
        '</div>' +
        '<div class="sec-grid">' + secCards + '</div>' +
      '</section>' +
      '<p style="text-align:center;font-size:0.76rem;color:#64748B;">' + esc(DATA.sourceNote) + '</p>';

    bindTopbar();
    var ovFc = appRoot.querySelector("#ov-fc");
    if (ovFc) ovFc.addEventListener("click", renderFlashcards);
    var upS = appRoot.querySelector("#ov-up-single");
    if (upS) upS.addEventListener("click", function () { PW.openUpgradeModal(DATA, { defaultPlan: "single" }); });
    var upC = appRoot.querySelector("#ov-up-combo");
    if (upC) upC.addEventListener("click", function () { PW.openUpgradeModal(DATA, { defaultPlan: "combo" }); });
    var shuf = appRoot.querySelector("#chk-shuffle");
    if (shuf) shuf.addEventListener("change", function () { state.shuffleOpts = this.checked; });

    appRoot.querySelectorAll("[data-start-sec]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sid = btn.getAttribute("data-start-sec");
        var mode = btn.getAttribute("data-sec-mode");
        var sec = DATA.sections.find(function (s) { return s.id === sid; });
        if (!sec) return;
        if (!sec.free && !isUnlocked()) {
          PW.openUpgradeModal(DATA, {
            reason: "Phần \"" + sec.title + "\" (câu " + sec.start + "–" + sec.end + ") thuộc nửa khóa VIP. Chuyển khoản " + singleVnd() + " để mở trọn bộ môn này hoặc " + comboVnd() + " cho cả 2 môn!"
          });
          return;
        }
        var qs = DATA.questions.filter(function (q) { return q.sectionId === sid; });
        startQuiz(qs, sec.title, sid, mode);
      });
    });

    appRoot.querySelector("#m-exam-20").addEventListener("click", function () {
      startQuiz(shuffleArr(availableQuestions()).slice(0, 20), "Thi thử trộn 20 câu" + (isUnlocked() ? " (Full)" : " (50% Free)"), "mix20", "exam");
    });
    appRoot.querySelector("#m-exam-40").addEventListener("click", function () {
      startQuiz(shuffleArr(availableQuestions()).slice(0, 40), "Thi thử trộn 40 câu" + (isUnlocked() ? " (Full)" : " (50% Free)"), "mix40", "exam");
    });
    appRoot.querySelector("#m-wrong").addEventListener("click", function () {
      var list = DATA.questions.filter(function (q) {
        return store.wrongIds.indexOf(q.id) >= 0 && PW.isQuestionUnlocked(DATA.subjectKey, q.num, DATA.freeLimit);
      });
      if (!list.length) {
        window.alert("🎉 Chưa có câu nào sai trong phạm vi đã mở khóa!");
        return;
      }
      startQuiz(list, "Ôn lại " + list.length + " câu làm sai", "wrong", "practice");
    });
    appRoot.querySelector("#m-flash").addEventListener("click", renderFlashcards);
  }

  /* ==================== VIEW 2: QUIZ ROOM ==================== */
  function startQuiz(questions, title, key, mode) {
    stopTimer();
    var items = questions.map(function (q) { return buildSessionItem(q, state.shuffleOpts); });
    state.session = {
      title: title,
      key: key,
      mode: mode || "practice",
      items: items,
      curIdx: 0,
      answers: {},  // { [idx]: displayIdx }
      checked: {},  // { [idx]: true }
      startedAt: Date.now(),
      durationSec: mode === "exam" ? Math.max(300, items.length * 45) : 0,
      finishedAt: 0
    };
    if (mode === "exam") {
      state.timerId = setInterval(function () {
        if (!state.session || state.view !== "quiz") { stopTimer(); return; }
        var elapsed = Math.floor((Date.now() - state.session.startedAt) / 1000);
        var rem = Math.max(0, state.session.durationSec - elapsed);
        var el = appRoot.querySelector("#tq-timer");
        if (el) el.textContent = "⏱ " + fmtSec(rem);
        if (rem <= 0) finishSession();
      }, 1000);
    }
    renderQuiz();
  }

  function renderQuiz() {
    var s = state.session;
    if (!s || !s.items.length) return renderOverview();
    state.view = "quiz";

    var item = s.items[s.curIdx];
    var q = item.q;
    var picked = s.answers[s.curIdx];
    var isChecked = Boolean(s.checked[s.curIdx]);
    var isPractice = s.mode === "practice";
    var answeredCount = Object.keys(s.answers).length;
    var tagsHtml = (q.tags || []).map(function (tg) {
      var cls = tg.indexOf("UNESCO") >= 0 ? "unesco" : "merge";
      return '<span class="q-tag ' + cls + '">' + esc(tg) + '</span>';
    }).join("");

    var optsHtml = item.displayOpts.map(function (txt, oi) {
      var cls = "q-opt";
      if (isChecked && isPractice) {
        if (oi === item.correctDisplayIdx) cls += " correct";
        else if (oi === picked) cls += " wrong";
      } else if (oi === picked) {
        cls += " selected";
      }
      return '<button type="button" class="' + cls + '" data-opt="' + oi + '" ' + (isChecked && isPractice ? "disabled" : "") + '>' +
        '<span class="q-letter">' + LETTERS[oi] + '</span>' +
        '<span>' + esc(txt) + '</span>' +
      '</button>';
    }).join("");

    var explainHtml = "";
    if (isChecked && isPractice) {
      var ok = picked === item.correctDisplayIdx;
      explainHtml = '<div class="q-explain ' + (ok ? "ok" : "bad") + '">' +
        '<strong>' + (ok ? "✓ Chính xác!" : "✕ Chưa đúng — Đáp án đúng là " + LETTERS[item.correctDisplayIdx] + ".") + '</strong><br>' +
        esc(q.explain) +
      '</div>';
    }

    var dotsHtml = s.items.map(function (it, idx) {
      var cls = "q-dot";
      if (idx === s.curIdx) cls += " cur";
      if (isPractice && s.checked[idx]) cls += (s.answers[idx] === it.correctDisplayIdx ? " ok" : " bad");
      else if (s.answers[idx] !== undefined) cls += " done";
      return '<button type="button" class="' + cls + '" data-jump="' + idx + '">' + (idx + 1) + '</button>';
    }).join("");

    var elapsed = Math.floor((Date.now() - s.startedAt) / 1000);
    var timerHtml = s.mode === "exam"
      ? '<span class="timer-pill" id="tq-timer">⏱ ' + fmtSec(Math.max(0, s.durationSec - elapsed)) + '</span>'
      : '';

    appRoot.innerHTML =
      renderTopbar() +
      '<div class="qr-head">' +
        '<div><h1>' + esc(s.title) + '</h1><small>' + (isPractice ? "Chế độ Luyện tập · Chấm ngay từng câu" : "Chế độ Thi thử · Nộp bài mới chấm") + ' · Đã trả lời ' + answeredCount + '/' + s.items.length + '</small></div>' +
        '<div class="qr-controls">' + timerHtml + '<button type="button" class="tq-btn sm green" id="btn-finish-quiz">✅ Nộp bài</button><button type="button" class="tq-btn sm" id="btn-exit-quiz">← Thoát</button></div>' +
      '</div>' +
      '<article class="q-card">' +
        '<div class="q-meta"><span class="q-num">Câu ' + (s.curIdx + 1) + '/' + s.items.length + ' · Đề gốc #' + q.num + '</span>' + tagsHtml + '</div>' +
        '<div class="q-prompt">' + esc(q.prompt) + '</div>' +
        '<div class="q-opts">' + optsHtml + '</div>' +
        explainHtml +
        '<div class="q-nav-row">' +
          '<button type="button" class="tq-btn sm" id="btn-prev" ' + (s.curIdx === 0 ? "disabled" : "") + '>← Câu trước</button>' +
          '<small style="color:#94A3B8;">Phím tắt: 1–4 chọn A–D · Enter sang câu tiếp</small>' +
          (s.curIdx < s.items.length - 1
            ? '<button type="button" class="tq-btn sm primary" id="btn-next">Câu tiếp →</button>'
            : '<button type="button" class="tq-btn sm amber" id="btn-finish-2">✅ Hoàn thành &amp; Xem điểm</button>') +
        '</div>' +
        '<div class="q-dots">' + dotsHtml + '</div>' +
      '</article>';

    bindTopbar();
    appRoot.querySelector("#btn-exit-quiz").addEventListener("click", renderOverview);
    appRoot.querySelector("#btn-finish-quiz").addEventListener("click", finishSession);
    var f2 = appRoot.querySelector("#btn-finish-2");
    if (f2) f2.addEventListener("click", finishSession);
    appRoot.querySelector("#btn-prev").addEventListener("click", function () {
      if (s.curIdx > 0) { s.curIdx -= 1; renderQuiz(); }
    });
    var nxt = appRoot.querySelector("#btn-next");
    if (nxt) nxt.addEventListener("click", function () {
      if (s.curIdx < s.items.length - 1) { s.curIdx += 1; renderQuiz(); }
    });
    appRoot.querySelectorAll("[data-jump]").forEach(function (b) {
      b.addEventListener("click", function () { s.curIdx = Number(b.getAttribute("data-jump")); renderQuiz(); });
    });
    appRoot.querySelectorAll("[data-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        var oi = Number(b.getAttribute("data-opt"));
        s.answers[s.curIdx] = oi;
        if (isPractice) {
          s.checked[s.curIdx] = true;
          if (oi === item.correctDisplayIdx) markMastered(q.id);
          else markWrong(q.id);
          saveStore();
        }
        renderQuiz();
      });
    });
  }

  function finishSession() {
    var s = state.session;
    if (!s) return renderOverview();
    stopTimer();
    s.finishedAt = Date.now();

    var okCount = 0;
    s.items.forEach(function (it, idx) {
      var ans = s.answers[idx];
      var ok = ans === it.correctDisplayIdx;
      if (ok) {
        okCount += 1;
        markMastered(it.q.id);
      } else {
        markWrong(it.q.id);
      }
      s.checked[idx] = true;
    });
    var pct = s.items.length ? Math.round((okCount / s.items.length) * 100) : 0;
    if (DATA.sections.some(function (sec) { return sec.id === s.key; })) {
      var prev = store.bestScores[s.key];
      if (!prev || pct >= prev.pct) {
        store.bestScores[s.key] = { ok: okCount, total: s.items.length, pct: pct };
      }
    }
    store.history.push({ label: s.title, ok: okCount, total: s.items.length, pct: pct, ts: Date.now() });
    if (store.history.length > 60) store.history = store.history.slice(-60);
    saveStore();
    renderSummary(okCount, s.items.length, pct);
  }

  /* ==================== VIEW 3: SUMMARY ==================== */
  function renderSummary(okCount, total, pct) {
    state.view = "summary";
    var s = state.session;
    var elapsed = Math.floor(((s.finishedAt || Date.now()) - s.startedAt) / 1000);
    var wrongItems = [];
    s.items.forEach(function (it, idx) {
      if (s.answers[idx] !== it.correctDisplayIdx) wrongItems.push({ it: it, idx: idx });
    });

    var upsell = !isUnlocked()
      ? '<div class="tq-banner warn"><span>🔓 Bạn đã làm xong phần miễn phí! Mở khóa nửa sau (' + (DATA.totalQuestions - DATA.freeLimit) + ' câu còn lại) chỉ <strong>' + esc(singleVnd()) + '</strong> hoặc <strong>Combo 2 môn ' + esc(comboVnd()) + '</strong>.</span><button type="button" class="tq-btn sm amber" id="sum-up">🔓 Mở khóa ngay</button></div>'
      : '';

    var reviewHtml = wrongItems.length
      ? wrongItems.map(function (w) {
        var uAns = s.answers[w.idx];
        var uTxt = uAns !== undefined ? (LETTERS[uAns] + ". " + w.it.displayOpts[uAns]) : "(Bỏ trống)";
        var cTxt = LETTERS[w.it.correctDisplayIdx] + ". " + w.it.displayOpts[w.it.correctDisplayIdx];
        return '<article class="rev-card">' +
          '<div style="font-weight:800;font-size:0.9rem;margin-bottom:0.35rem;">Câu gốc #' + w.it.q.num + ': ' + esc(w.it.q.prompt) + '</div>' +
          '<div class="rev-grid">' +
            '<div class="rev-box bad"><strong>Bạn chọn:</strong> ' + esc(uTxt) + '</div>' +
            '<div class="rev-box ok"><strong>Đáp án đúng:</strong> ' + esc(cTxt) + '</div>' +
          '</div>' +
          '<div style="font-size:0.83rem;color:#CBD5E1;">' + esc(w.it.q.explain) + '</div>' +
        '</article>';
      }).join("")
      : '<div class="tq-banner ok"><span>🎉 Xuất sắc! Bạn trả lời đúng 100% phiên này.</span></div>';

    appRoot.innerHTML =
      renderTopbar() +
      upsell +
      '<div class="sum-hero">' +
        '<div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">' +
          '<div class="sum-score">' + okCount + '/' + total + '</div>' +
          '<div><strong style="font-size:1.15rem;">' + pct + '% · ' + esc(s.title) + '</strong><br><small style="color:#CBD5E1;">Thời gian: ' + fmtSec(elapsed) + ' · Sai: ' + wrongItems.length + ' câu</small></div>' +
        '</div>' +
        '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;">' +
          (wrongItems.length ? '<button type="button" class="tq-btn amber" id="sum-retry-wrong">⚡ Làm lại ' + wrongItems.length + ' câu sai</button>' : '') +
          '<button type="button" class="tq-btn primary" id="sum-home">← Về trang môn</button>' +
        '</div>' +
      '</div>' +
      '<h2 style="font-size:1rem;margin-bottom:0.65rem;">🔍 Chi tiết câu sai &amp; đáp án đề cương</h2>' +
      reviewHtml;

    bindTopbar();
    var up = appRoot.querySelector("#sum-up");
    if (up) up.addEventListener("click", function () { PW.openUpgradeModal(DATA); });
    appRoot.querySelector("#sum-home").addEventListener("click", renderOverview);
    var rw = appRoot.querySelector("#sum-retry-wrong");
    if (rw) rw.addEventListener("click", function () {
      startQuiz(wrongItems.map(function (w) { return w.it.q; }), "Sửa lỗi sai (" + wrongItems.length + " câu)", "wrong", "practice");
    });
  }

  /* ==================== VIEW 4: FLASHCARDS / OUTLINE ==================== */
  function renderFlashcards() {
    stopTimer();
    state.view = "flashcards";
    var unlocked = isUnlocked();
    var kw = state.fcSearch.trim().toLowerCase();
    var list = DATA.questions.filter(function (q) {
      if (state.fcSection !== "all" && q.sectionId !== state.fcSection) return false;
      if (!kw) return true;
      return (q.prompt + " " + q.explain).toLowerCase().indexOf(kw) >= 0;
    });

    var secOpts = '<option value="all">Tất cả (' + DATA.totalQuestions + ' câu)</option>' +
      DATA.sections.map(function (s) {
        return '<option value="' + esc(s.id) + '" ' + (state.fcSection === s.id ? "selected" : "") + '>' + esc(s.shortLabel) + ' (' + s.start + '–' + s.end + ')' + (!s.free && !unlocked ? " 🔒" : "") + '</option>';
      }).join("");

    var cardsHtml = list.map(function (q) {
      var locked = !PW.isQuestionUnlocked(DATA.subjectKey, q.num, DATA.freeLimit);
      var tags = (q.tags || []).map(function (tg) {
        return '<span class="q-tag ' + (tg.indexOf("UNESCO") >= 0 ? "unesco" : "merge") + '">' + esc(tg) + '</span>';
      }).join("");
      if (locked) {
        return '<div class="fc-item locked">' +
          '<div class="q-meta"><span class="q-num">Câu ' + q.num + '</span><span class="sc-badge vip">🔒 VIP ' + esc(singleShort()) + '</span>' + tags + '</div>' +
          '<div style="font-weight:700;font-size:0.9rem;">' + esc(q.prompt) + '</div>' +
          '<div class="fc-ans blurred">Nội dung đáp án được khóa cho gói ' + esc(singleVnd()) + '.</div>' +
          '<button type="button" class="tq-btn xs amber" data-fc-unlock="1" style="margin-top:0.45rem;">🔓 Mở khóa ' + esc(singleShort()) + ' để xem đáp án</button>' +
        '</div>';
      }
      return '<div class="fc-item">' +
        '<div class="q-meta"><span class="q-num">Câu ' + q.num + '</span>' + tags + '</div>' +
        '<div style="font-weight:700;font-size:0.92rem;">' + esc(q.prompt) + '</div>' +
        '<div class="fc-ans ' + (state.fcHideAns ? "blurred" : "") + '" data-fc-ans="' + esc(q.id) + '">' + esc(q.explain) + '</div>' +
        (state.fcHideAns ? '<button type="button" class="tq-btn xs primary" data-reveal="' + esc(q.id) + '" style="margin-top:0.45rem;">👁 Hiện đáp án</button>' : '') +
      '</div>';
    }).join("");

    appRoot.innerHTML =
      renderTopbar() +
      '<section class="tq-panel">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.8rem;">' +
          '<h1 style="font-size:1.15rem;">📖 Đề cương / Flashcard ' + esc(DATA.title) + '</h1>' +
          '<button type="button" class="tq-btn sm" id="fc-back">← Về trang môn</button>' +
        '</div>' +
        '<div class="fc-tools">' +
          '<select id="fc-sec" class="tq-input">' + secOpts + '</select>' +
          '<input type="search" id="fc-search" class="tq-input" style="flex:1;min-width:200px;" value="' + esc(state.fcSearch) + '" placeholder="Tìm từ khóa câu hỏi hoặc đáp án..." />' +
          '<button type="button" class="tq-btn sm ' + (state.fcHideAns ? "amber" : "primary") + '" id="fc-toggle-all">' + (state.fcHideAns ? "👁 Hiện tất cả đáp án" : "🙈 Che đáp án để dò bài") + '</button>' +
        '</div>' +
        '<div class="fc-list">' + cardsHtml + '</div>' +
      '</section>';

    bindTopbar();
    appRoot.querySelector("#fc-back").addEventListener("click", renderOverview);
    appRoot.querySelector("#fc-sec").addEventListener("change", function () { state.fcSection = this.value; renderFlashcards(); });
    appRoot.querySelector("#fc-search").addEventListener("input", function () {
      state.fcSearch = this.value;
      clearTimeout(state._fcDebounce);
      state._fcDebounce = setTimeout(renderFlashcards, 160);
    });
    appRoot.querySelector("#fc-toggle-all").addEventListener("click", function () {
      state.fcHideAns = !state.fcHideAns;
      renderFlashcards();
    });
    appRoot.querySelectorAll("[data-reveal]").forEach(function (b) {
      b.addEventListener("click", function () {
        var rid = b.getAttribute("data-reveal");
        var escRid = (window.CSS && typeof window.CSS.escape === "function") ? window.CSS.escape(String(rid || "")) : String(rid || "").replace(/[^a-zA-Z0-9_-]/g, "\\$&");
        var el = appRoot.querySelector('[data-fc-ans="' + escRid + '"]');
        if (el) el.classList.remove("blurred");
        b.remove();
      });
    });
    appRoot.querySelectorAll("[data-fc-unlock]").forEach(function (b) {
      b.addEventListener("click", function () { PW.openUpgradeModal(DATA); });
    });
  }

  /* ==================== KEYBOARD SHORTCUTS ==================== */
  window.addEventListener("keydown", function (e) {
    if (state.view !== "quiz" || !state.session) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName)) return;
    if (["1", "2", "3", "4"].indexOf(e.key) >= 0) {
      var btn = appRoot.querySelector('[data-opt="' + (Number(e.key) - 1) + '"]');
      if (btn && !btn.disabled) btn.click();
    } else if (e.key === "Enter" || e.key === "ArrowRight") {
      var nxt = appRoot.querySelector("#btn-next");
      if (nxt) nxt.click();
    } else if (e.key === "ArrowLeft") {
      var prev = appRoot.querySelector("#btn-prev");
      if (prev && !prev.disabled) prev.click();
    }
  });

  PW.onChange(function () {
    if (state.view === "overview") renderOverview();
    else if (state.view === "flashcards") renderFlashcards();
  });

  document.addEventListener("ket-auth-user", function () {
    store = loadStore();
    PW.refresh();
  });
  document.addEventListener("ket-auth-ready", function () { PW.refresh(); });

  window.TQApp = {
    getState: function () { return state; },
    getData: function () { return DATA; },
    openOverview: renderOverview,
    openFlashcards: renderFlashcards,
    openProvinces: openProvincesModal
  };

  renderOverview();
  PW.refresh();
  try {
    if (DATA.provinces2025 && new URLSearchParams(window.location.search).get("lookup") === "provinces2025") {
      openProvincesModal();
    }
  } catch (_e) {}
})();
