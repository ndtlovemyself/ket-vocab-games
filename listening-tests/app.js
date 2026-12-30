/*
 * CEFR Listening A1–C2 — Main UI Controller
 * Views: Library (A1–C2) | Exam Room | Report (Errors / Script / Roadmap) | Standalone Roadmap | Error Redo Drill
 */
(function () {
  "use strict";

  var M = window.LTMeta;
  var Audio = window.LTAudio;
  var Store = window.LTStore;
  var Diag = window.LTDiag;
  var Paywall = window.LTPaywall;

  var stage = document.getElementById("lt-stage");
  var SPEAKER_COLORS = ["#38BDF8", "#FACC15", "#4ADE80", "#F472B6", "#C084FC", "#FB923C"];
  var LETTERS = ["A", "B", "C", "D"];

  var appState = {
    view: "library",     // "library" | "exam" | "report" | "roadmap"
    filter: "all",       // "all" | "free" | "vip" | "todo" | "done"
    activeTest: null,
    activePartIdx: 0,
    answers: {},
    playCounts: {},      // { [partNum]: number }
    showPracticeScript: false,
    playingLineIdx: -1,
    activeResult: null,
    reportTab: "errors", // "errors" | "script" | "roadmap"
    reviewOnlyWrong: true,
    loadingTest: false,
    mp3Time: 0,
    mp3Dur: 0
  };

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtShortDate(dateStr) {
    var p = String(dateStr || "").split("-");
    return p.length === 3 ? p[2] + "/" + p[1] : dateStr;
  }

  function getMergedCatalog() {
    var seen = Object.create(null);
    var out = [];
    function pushUnique(item) {
      if (!item || !item.id || seen[item.id]) return;
      seen[item.id] = true;
      out.push(item);
    }

    (M.CATALOG || []).forEach(pushUnique);
    if (typeof M.getDailyCatalog === "function") {
      (M.getDailyCatalog() || []).forEach(pushUnique);
    }
    var custom = Paywall.getCustomTests() || [];
    custom.forEach(function (ct) {
      if (!ct || !ct.id) return;
      pushUnique({
        id: ct.id,
        level: String(ct.level || "A2").toUpperCase(),
        index: Number(ct.index) || 99,
        free: Boolean(ct.free),
        title: ct.title || ct.id,
        topic: ct.topic || "Đề bổ sung",
        durationMin: Number(ct.durationMin) || 12,
        parts: Array.isArray(ct.parts) ? ct.parts.length : 0,
        questions: Array.isArray(ct.parts)
          ? ct.parts.reduce(function (sum, p) { return sum + (Array.isArray(p.questions) ? p.questions.length : 0); }, 0)
          : 0,
        isCustom: true
      });
    });
    return out;
  }

  function findTestObject(testId) {
    var custom = Paywall.getCustomTests() || [];
    var foundC = custom.find(function (t) { return t.id === testId; });
    if (foundC) return Promise.resolve(foundC);

    if (typeof M.getDailyCatalog === "function") {
      var foundD = (M.getDailyCatalog() || []).find(function (t) { return t.id === testId; });
      if (foundD && foundD.dailyDate) {
        return M.loadDailyBatch(foundD.dailyDate).then(function (list) {
          var obj = list.find(function (t) { return t.id === testId; });
          if (!obj) throw new Error("Không tìm thấy dữ liệu đề hằng ngày " + testId);
          return obj;
        });
      }
    }

    var cat = M.findTestMeta(testId);
    if (!cat) return Promise.reject(new Error("Không tìm thấy đề " + testId));
    return M.loadLevel(cat.level).then(function (list) {
      var found = list.find(function (t) { return t.id === testId; });
      if (!found) throw new Error("Không tìm thấy dữ liệu đề " + testId);
      return found;
    });
  }

  function partTypeLabel(type) {
    if (type === "gap") return "Điền từ";
    if (type === "tf") return "Đúng / Sai";
    if (type === "matching") return "Nối đáp án";
    if (type === "matching_dual") return "Nối 2 nhiệm vụ";
    return "Trắc nghiệm";
  }

  function usedKeyMapForQuestions(questions) {
    var map = {};
    (questions || []).forEach(function (q, qi) {
      var val = String(appState.answers[q.id] || "").trim().toUpperCase();
      if (val) {
        if (!map[val]) map[val] = [];
        map[val].push(qNum(q, qi + 1));
      }
    });
    return map;
  }

  function syncTopbar() {
    var catalog = getMergedCatalog();
    var stats = Store.getStats(catalog);
    var isVip = Paywall.isVipActive();
    var priceTxt = Paywall.formatVnd(Paywall.getConfig().amount);

    var subEl = document.querySelector(".lt-brand-sub");
    if (subEl) {
      subEl.textContent = "LMS Của NDT · " + catalog.length + " đề chuẩn thi thật CEFR A1–C2 · 2 đề Free/cấp · Tự cập nhật hàng tuần";
    }

    var doneEl = document.getElementById("st-done");
    var avgEl = document.getElementById("st-avg");
    var planChip = document.getElementById("st-plan-chip");
    var upBtn = document.getElementById("btn-upgrade-top");
    var simBtn = document.getElementById("btn-sim-free");

    if (doneEl) doneEl.textContent = stats.completed + "/" + catalog.length;
    if (avgEl) avgEl.textContent = stats.avgPct + "%";
    if (planChip) {
      if (isVip) {
        planChip.className = "lt-stat-chip vip";
        planChip.textContent = Paywall.isAdminReal() ? "👑 Admin / FULL VIP" : (Paywall.isCtvReal && Paywall.isCtvReal() ? "🤝 CTV · FULL VIP" : "👑 FULL VIP");
      } else {
        planChip.className = "lt-stat-chip free";
        planChip.textContent = "🆓 Free 2 đề/cấp";
      }
    }
    if (upBtn) {
      upBtn.textContent = "🔓 Mở Full " + priceTxt;
      upBtn.classList.toggle("hidden", isVip);
    }
    if (simBtn) {
      var realAdmin = Paywall.isAdminReal();
      simBtn.classList.toggle("hidden", !realAdmin);
      simBtn.textContent = Paywall.isSimulateFree() ? "👑 Về quyền Admin" : "👁 Thử góc nhìn Free";
    }
  }

  function escapeRegex(s) {
    return String(s || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function qNum(q, fallback) {
    if (q && q.num !== undefined && q.num !== null && isFinite(Number(q.num))) return Number(q.num);
    var m = String((q && q.id) || "").match(/-q(\d+)$/i);
    return m ? Number(m[1]) : (fallback || 1);
  }

  function highlightEvidenceInLine(text, partQuestions) {
    var safe = esc(text);
    var tags = [];
    var low = String(text || "").toLowerCase();

    (partQuestions || []).forEach(function (q, qi) {
      if (!q.evidence) return;
      var ev = String(q.evidence).trim();
      if (ev.length < 4) return;
      if (low.indexOf(ev.toLowerCase()) >= 0) {
        tags.push(qNum(q, qi + 1));
        var rx = new RegExp("(" + escapeRegex(esc(ev)) + ")", "i");
        safe = safe.replace(rx, '<mark>$1</mark>');
      }
    });

    return {
      html: safe,
      hasEv: tags.length > 0,
      tags: tags
    };
  }

  function speakerColorMap(lines) {
    var map = {};
    var idx = 0;
    (lines || []).forEach(function (ln) {
      if (!map[ln.speaker]) {
        map[ln.speaker] = SPEAKER_COLORS[idx % SPEAKER_COLORS.length];
        idx += 1;
      }
    });
    return map;
  }

  function formatTime(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  /* ==================== VIEW 1: LIBRARY (A1–C2) ==================== */
  function renderLibrary() {
    Audio.stop();
    appState.view = "library";
    var catalog = getMergedCatalog();
    var activeLv = Store.state.activeLevel || "A2";
    var lvMeta = M.getLevelMeta(activeLv);
    var isVip = Paywall.isVipActive();
    var priceTxt = Paywall.formatVnd(Paywall.getConfig().amount);

    var tabsHtml = M.LEVELS.map(function (lv) {
      var p = Store.getLevelProgress(lv.id, catalog);
      return '<button type="button" class="lv-tab ' + (lv.id === activeLv ? "active" : "") + '" style="--lv-color:' + lv.color + '" data-lv="' + lv.id + '">' +
        '<div class="lv-top"><span class="lv-code">' + lv.id + '</span><span class="lv-prog">' + p.done + '/' + p.total + '</span></div>' +
        '<span class="lv-cam">' + esc(lv.cambridge) + '</span>' +
      '</button>';
    }).join("");

    var lvTests = catalog.filter(function (c) { return c.level === activeLv; });
    var latestDate = typeof M.getLatestDailyDate === "function" ? M.getLatestDailyDate() : "";
    lvTests.sort(function (a, b) {
      var rankA = (a.free === true || (!a.isDaily && !a.isCustom && Number(a.index) <= M.FREE_PER_LEVEL)) ? 0 : a.isDaily ? 1 : a.isCustom ? 3 : 2;
      var rankB = (b.free === true || (!b.isDaily && !b.isCustom && Number(b.index) <= M.FREE_PER_LEVEL)) ? 0 : b.isDaily ? 1 : b.isCustom ? 3 : 2;
      if (rankA !== rankB) return rankA - rankB;
      if (rankA === 1) {
        var cmpD = String(b.dailyDate || "").localeCompare(String(a.dailyDate || ""));
        if (cmpD !== 0) return cmpD;
      }
      return (Number(a.index) || 99) - (Number(b.index) || 99);
    });

    var filtered = lvTests.filter(function (t) {
      var att = Store.state.attempts[t.id];
      var done = Boolean(att && att.count > 0);
      var isFree = t.free === true || (!t.isDaily && !t.isCustom && Number(t.index) <= M.FREE_PER_LEVEL);
      if (appState.filter === "latest") return Boolean(latestDate && t.isDaily && t.dailyDate === latestDate);
      if (appState.filter === "free") return isFree;
      if (appState.filter === "vip") return !isFree;
      if (appState.filter === "todo") return !done;
      if (appState.filter === "done") return done;
      return true;
    });

    var filterItems = [
      { id: "all", lbl: "Tất cả (" + lvTests.length + ")" }
    ];
    if (latestDate) {
      filterItems.push({ id: "latest", lbl: "🆕 Mới nhất (" + fmtShortDate(latestDate) + ")" });
    }
    filterItems.push(
      { id: "free", lbl: "🆓 Miễn phí" },
      { id: "vip", lbl: "👑 VIP " + priceTxt },
      { id: "todo", lbl: "Chưa làm" },
      { id: "done", lbl: "Đã làm" }
    );
    var filters = filterItems.map(function (f) {
      return '<button type="button" class="chip-btn ' + (appState.filter === f.id ? "active" : "") + '" data-filter="' + f.id + '">' + esc(f.lbl) + '</button>';
    }).join("");

    var dailyMan = typeof M.getDailyManifest === "function" ? M.getDailyManifest() : null;
    var latestBatch = dailyMan && Array.isArray(dailyMan.batches) && dailyMan.batches[0];
    var dailyBannerHtml = latestBatch
      ? '<div class="lt-banner ok"><span>✨ <strong>Đề nghe mới (' + esc(fmtShortDate(latestBatch.date)) + '):</strong> đã cập nhật <strong>+' + (Number(latestBatch.count) || (latestBatch.tests ? latestBatch.tests.length : 60)) + ' đề A1–C2</strong>. Hệ thống bổ sung đề luyện nghe mới định kỳ hàng tuần.</span><button type="button" class="lt-btn xs sky" id="lib-filter-latest">🆕 Xem đề mới nhất</button></div>'
      : '';

    var promoHtml = isVip
      ? '<div class="lt-banner ok"><span>👑 <strong>Bạn đang có quyền FULL VIP!</strong> Đã mở khóa vĩnh viễn toàn bộ ' + catalog.length + ' đề nghe từ A1 đến C2.</span><button type="button" class="lt-btn xs sky" id="lib-open-roadmap">🗺 Xem lộ trình 7 ngày</button></div>'
      : '<div class="lt-banner info"><span>🎁 <strong>Miễn phí 2 đề đầu mỗi cấp độ (tổng 12 đề free A1–C2).</strong> Sau 2 đề, mở khóa vĩnh viễn toàn bộ <strong>' + catalog.length + ' đề</strong> chỉ <strong>' + esc(priceTxt) + '</strong> qua Ví MoMo.</span><button type="button" class="lt-btn sm amber" id="lib-upgrade-btn">🔓 Mở Full ' + esc(priceTxt) + '</button></div>';

    var cardsHtml = filtered.length
      ? filtered.map(function (t) {
        var unlocked = Paywall.isTestUnlocked(t);
        var isFree = t.free === true || (!t.isDaily && !t.isCustom && Number(t.index) <= M.FREE_PER_LEVEL);
        var att = Store.state.attempts[t.id];
        var done = Boolean(att && att.count > 0);
        var idxLbl = t.isDaily
          ? (esc(t.level) + " · " + esc(fmtShortDate(t.dailyDate)))
          : (esc(t.level) + " · Đề #" + (t.index > 50 ? "Mới" : t.index));
        return '<article class="test-card ' + (unlocked ? "" : "locked") + '">' +
          '<div class="tc-top">' +
            '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
              '<span class="tc-badge ' + (isFree ? "free" : "vip") + '">' + (isFree ? "🆓 MIỄN PHÍ" : (unlocked ? "👑 VIP · ĐÃ MỞ" : "🔒 VIP " + esc(priceTxt))) + '</span>' +
              (t.isDaily ? '<span class="tc-badge daily">🆕 Mới ' + esc(fmtShortDate(t.dailyDate)) + '</span>' : '') +
              (t.isCustom ? '<span class="tc-badge custom">🆕 Đề bổ sung</span>' : '') +
            '</div>' +
            '<span class="tc-idx">' + idxLbl + '</span>' +
          '</div>' +
          '<h2 class="tc-title">' + esc(t.title) + '</h2>' +
          '<p class="tc-topic">Chủ đề: ' + esc(t.topic) + '</p>' +
          '<div class="tc-meta"><span>🎧 ' + (t.parts || 3) + ' Part</span><span>📝 ' + (t.questions || 12) + ' câu</span><span>⏱ ~' + t.durationMin + ' phút</span></div>' +
          (done ? '<div class="tc-score"><span>✓ Điểm cao nhất</span><span>' + att.bestScore + '/' + att.total + ' (' + att.bestPct + '%)</span></div>' : '') +
          '<button type="button" class="lt-btn tc-act ' + (unlocked ? (done ? "sky" : "green") : "amber") + '" data-open-test="' + esc(t.id) + '">' +
            (unlocked ? (done ? "↻ Làm lại &amp; Cải thiện" : "▶ Bắt đầu làm bài") : "🔒 Mở khóa Full (" + esc(priceTxt) + ")") +
          '</button>' +
        '</article>';
      }).join("")
      : '<div class="lt-empty" style="grid-column:1/-1;">Không có đề nào khớp bộ lọc hiện tại.</div>';

    stage.innerHTML =
      promoHtml +
      dailyBannerHtml +
      '<div class="level-tabs" role="tablist" aria-label="Chọn cấp độ CEFR">' + tabsHtml + '</div>' +
      '<section class="lt-panel">' +
        '<div class="level-header">' +
          '<div>' +
            '<h1 style="color:' + lvMeta.color + ';">' + esc(lvMeta.name) + ' · ' + esc(lvMeta.cambridge) + '</h1>' +
            '<p>' + esc(lvMeta.desc) + ' Mục tiêu đạt chuẩn: <strong>' + lvMeta.targetScore + '%+</strong>.</p>' +
          '</div>' +
          '<button type="button" class="lt-btn sm" id="lib-open-rm-2">🗺 Lộ trình cá nhân</button>' +
        '</div>' +
        '<div class="filter-bar">' + filters + '</div>' +
        '<div class="tests-grid">' + cardsHtml + '</div>' +
      '</section>';

    syncTopbar();

    stage.querySelectorAll("[data-lv]").forEach(function (b) {
      b.addEventListener("click", function () {
        Store.setActiveLevel(b.getAttribute("data-lv"));
        renderLibrary();
      });
    });
    stage.querySelectorAll("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        appState.filter = b.getAttribute("data-filter");
        renderLibrary();
      });
    });
    var upBtn = stage.querySelector("#lib-upgrade-btn");
    if (upBtn) upBtn.addEventListener("click", function () { Paywall.openUpgradeModal(null); });
    var flBtn = stage.querySelector("#lib-filter-latest");
    if (flBtn) flBtn.addEventListener("click", function () { appState.filter = "latest"; renderLibrary(); });
    var rm1 = stage.querySelector("#lib-open-roadmap");
    if (rm1) rm1.addEventListener("click", renderRoadmapView);
    var rm2 = stage.querySelector("#lib-open-rm-2");
    if (rm2) rm2.addEventListener("click", renderRoadmapView);

    stage.querySelectorAll("[data-open-test]").forEach(function (b) {
      b.addEventListener("click", function () {
        var tid = b.getAttribute("data-open-test");
        var meta = catalog.find(function (c) { return c.id === tid; });
        if (!Paywall.isTestUnlocked(meta)) {
          Paywall.openUpgradeModal(meta);
          return;
        }
        startTest(tid);
      });
    });
  }

  /* ==================== VIEW 2: EXAM ROOM ==================== */
  function startTest(testId, forceExamMode) {
    if (appState.loadingTest) return;
    appState.loadingTest = true;
    stage.innerHTML = '<div class="lt-empty">Đang tải đề nghe ' + esc(testId.toUpperCase()) + '...</div>';

    findTestObject(testId).then(function (testObj) {
      appState.loadingTest = false;
      if (!Paywall.isTestUnlocked(testObj)) {
        renderLibrary();
        Paywall.openUpgradeModal(testObj);
        return;
      }
      if (forceExamMode) Store.setExamMode("exam");
      appState.activeTest = testObj;
      appState.activePartIdx = 0;
      appState.answers = {};
      appState.playCounts = {};
      appState.showPracticeScript = false;
      appState.playingLineIdx = -1;
      appState.activeResult = null;
      appState.mp3Time = 0;
      appState.mp3Dur = 0;
      Audio.setRate(Store.state.rate || 1.0);
      renderExam();
    }).catch(function (err) {
      appState.loadingTest = false;
      stage.innerHTML = '<div class="lt-banner err"><span>' + esc(err.message) + '</span><button type="button" class="lt-btn sm" id="err-back">← Quay lại</button></div>';
      var bb = stage.querySelector("#err-back");
      if (bb) bb.addEventListener("click", renderLibrary);
    });
  }

  function countAnsweredInPart(part) {
    return (part.questions || []).filter(function (q) {
      var v = appState.answers[q.id];
      return v !== undefined && v !== null && String(v).trim() !== "";
    }).length;
  }

  function getAllQuestions(test) {
    var out = [];
    (test.parts || []).forEach(function (p, pIdx) {
      (p.questions || []).forEach(function (q) {
        out.push({ q: q, pIdx: pIdx, part: p });
      });
    });
    return out;
  }

  function renderExam() {
    appState.view = "exam";
    var t = appState.activeTest;
    if (!t) return renderLibrary();
    var part = t.parts[appState.activePartIdx] || t.parts[0];
    var isExam = Store.state.examMode === "exam";
    var playsUsed = Number(appState.playCounts[part.num]) || 0;
    var maxPlays = isExam ? 2 : 999;
    var canPlay = playsUsed < maxPlays;
    var rate = Store.state.rate || 1.0;
    var hasCustomMp3 = Boolean(part.audioUrl || t.audioUrl);
    var hasStudioMp3 = Boolean(!hasCustomMp3 && typeof Audio.hasStudioAudio === "function" && Audio.hasStudioAudio(t.id, part.num));
    var hasMp3 = hasCustomMp3 || hasStudioMp3;
    if (typeof Audio.setContext === "function") Audio.setContext(t.id);
    var spkColors = speakerColorMap(part.script || []);

    var partTabs = t.parts.map(function (p, idx) {
      var ans = countAnsweredInPart(p);
      return '<button type="button" class="part-tab ' + (idx === appState.activePartIdx ? "active" : "") + '" data-pidx="' + idx + '">' +
        'Part ' + p.num + ' · ' + partTypeLabel(p.type) + ' (' + ans + '/' + p.questions.length + ')' +
      '</button>';
    }).join("");

    var rates = [0.75, 0.9, 1.0, 1.15].map(function (r) {
      return '<button type="button" class="rate-btn ' + (Math.abs(rate - r) < 0.01 ? "active" : "") + '" data-rate="' + r + '">' + r + 'x</button>';
    }).join("");

    function renderMatchBankBox(title, bank, usedMap, bankId) {
      return '<div class="match-bank" data-bank-id="' + esc(bankId) + '">' +
        '<div class="match-bank-title">' + esc(title) + '</div>' +
        '<div class="match-bank-grid">' + (bank || []).map(function (item) {
          var nums = usedMap[item.key] || [];
          return '<div class="match-bank-item ' + (nums.length ? "used" : "") + '" data-bank-key="' + esc(item.key) + '">' +
            '<span class="mb-key">' + esc(item.key) + '</span>' +
            '<span class="mb-txt">' + esc(item.text) + '</span>' +
            (nums.length ? '<span class="mb-used-tag">Câu ' + nums.join(",") + '</span>' : '') +
          '</div>';
        }).join("") + '</div>' +
      '</div>';
    }

    function renderMatchPills(q, bank, usedMap, taskPrefix) {
      var curVal = String(appState.answers[q.id] || "").trim().toUpperCase();
      var pickedObj = (bank || []).find(function (b) { return b.key === curVal; });
      var myNum = qNum(q, 1);
      var pills = (bank || []).map(function (item) {
        var isSel = curVal === item.key;
        var owners = usedMap[item.key] || [];
        var usedOther = !isSel && owners.some(function (n) { return n !== myNum; });
        return '<button type="button" class="match-pill ' + (isSel ? "selected" : (usedOther ? "used-other" : "")) + '" ' +
          'data-match-qid="' + esc(q.id) + '" data-match-key="' + esc(item.key) + '" data-match-bank="' + esc(taskPrefix || "single") + '" ' +
          'aria-pressed="' + isSel + '" title="' + esc(item.text) + '">' + esc(item.key) + '</button>';
      }).join("");
      return '<div class="match-pills">' + pills + '</div>' +
        '<div class="match-picked" data-picked-for="' + esc(q.id) + '">' +
          (pickedObj ? ('Đã chọn <strong>' + esc(pickedObj.key) + '</strong>: ' + esc(pickedObj.text)) : 'Chưa chọn chữ cái nào') +
        '</div>';
    }

    var qsHtml = "";
    if (part.type === "matching") {
      var sBank = part.options || [];
      var sUsed = usedKeyMapForQuestions(part.questions || []);
      qsHtml = renderMatchBankBox(part.matchingHeading || "Bảng phương án (chọn 1 chữ cái cho mỗi câu)", sBank, sUsed, "single") +
        '<div class="q-list">' + (part.questions || []).map(function (q, qi) {
          var num = qNum(q, qi + 1);
          var isAns = Boolean(String(appState.answers[q.id] || "").trim());
          return '<article class="q-card ' + (isAns ? "answered" : "") + '" id="card-' + esc(q.id) + '">' +
            '<div class="q-head"><span class="q-num">Câu ' + num + '</span><div class="q-prompt">' + esc(q.prompt) + '</div></div>' +
            renderMatchPills(q, sBank, sUsed, "single") +
          '</article>';
        }).join("") + '</div>';
    } else if (part.type === "matching_dual") {
      var t1Qs = (part.questions || []).filter(function (q) { return Number(q.task) === 1; });
      var t2Qs = (part.questions || []).filter(function (q) { return Number(q.task) === 2; });
      var t1Bank = part.taskOneOptions || [];
      var t2Bank = part.taskTwoOptions || [];
      var t1Used = usedKeyMapForQuestions(t1Qs);
      var t2Used = usedKeyMapForQuestions(t2Qs);

      var dualCards = [1, 2, 3, 4, 5].map(function (spkIdx) {
        var q1 = t1Qs.find(function (q) { return Number(q.speakerIdx) === spkIdx; });
        var q2 = t2Qs.find(function (q) { return Number(q.speakerIdx) === spkIdx; });
        var rows = "";
        if (q1) {
          var a1 = Boolean(String(appState.answers[q1.id] || "").trim());
          rows += '<div class="dual-task-row ' + (a1 ? "answered" : "") + '" id="card-' + esc(q1.id) + '">' +
            '<div class="q-head"><span class="q-num">T1 · Câu ' + qNum(q1, 20 + spkIdx) + '</span><div class="q-prompt">' + esc(q1.prompt) + '</div></div>' +
            renderMatchPills(q1, t1Bank, t1Used, "t1") +
          '</div>';
        }
        if (q2) {
          var a2 = Boolean(String(appState.answers[q2.id] || "").trim());
          rows += '<div class="dual-task-row ' + (a2 ? "answered" : "") + '" id="card-' + esc(q2.id) + '">' +
            '<div class="q-head"><span class="q-num t2">T2 · Câu ' + qNum(q2, 25 + spkIdx) + '</span><div class="q-prompt">' + esc(q2.prompt) + '</div></div>' +
            renderMatchPills(q2, t2Bank, t2Used, "t2") +
          '</div>';
        }
        return '<article class="speaker-dual-card">' +
          '<div class="sdc-head">🎙 Speaker ' + spkIdx + '</div>' +
          rows +
        '</article>';
      }).join("");

      qsHtml = '<div class="dual-banks">' +
        renderMatchBankBox(part.taskOneTitle || "Task 1 (A–H)", t1Bank, t1Used, "t1") +
        renderMatchBankBox(part.taskTwoTitle || "Task 2 (A–H)", t2Bank, t2Used, "t2") +
      '</div><div class="q-list">' + dualCards + '</div>';
    } else {
      qsHtml = '<div class="q-list">' + (part.questions || []).map(function (q, qi) {
        var num = qNum(q, qi + 1);
        var val = appState.answers[q.id];
        var isAns = val !== undefined && val !== null && String(val).trim() !== "";
        var qt = q.type || part.type;
        var extBanner = q.extractTitle ? '<div class="extract-banner">🎧 ' + esc(q.extractTitle) + '</div>' : '';
        var body = "";
        if (qt === "gap") {
          body = '<div class="gap-wrap">' +
            '<input type="text" class="lt-input" data-gap="' + esc(q.id) + '" value="' + esc(val || "") + '" placeholder="Nhập từ / số bạn nghe được..." autocomplete="off" />' +
            (q.hint ? '<span class="gap-hint">Gợi ý: ' + esc(q.hint) + '</span>' : '') +
          '</div>';
        } else if (qt === "tf") {
          var tfOpts = Array.isArray(q.options) && q.options.length === 2 ? q.options : ["True (Đúng)", "False (Sai)"];
          body = '<div class="q-opts tf-opts">' + tfOpts.map(function (opt, oi) {
            var sel = val !== undefined && val !== null && String(val) !== "" && Number(val) === oi;
            return '<button type="button" class="q-opt ' + (oi === 0 ? "tf-true" : "tf-false") + ' ' + (sel ? "selected" : "") + '" data-qid="' + esc(q.id) + '" data-oi="' + oi + '" aria-pressed="' + sel + '">' +
              '<span class="q-opt-letter">' + (oi === 0 ? "✓" : "✕") + '</span>' +
              '<span>' + esc(opt) + '</span>' +
            '</button>';
          }).join("") + '</div>';
        } else {
          body = '<div class="q-opts">' + (q.options || []).map(function (opt, oi) {
            var sel = val !== undefined && val !== null && String(val) !== "" && Number(val) === oi;
            return '<button type="button" class="q-opt ' + (sel ? "selected" : "") + '" data-qid="' + esc(q.id) + '" data-oi="' + oi + '" aria-pressed="' + sel + '">' +
              '<span class="q-opt-letter">' + (LETTERS[oi] || oi + 1) + '</span>' +
              '<span>' + esc(opt) + '</span>' +
            '</button>';
          }).join("") + '</div>';
        }
        return extBanner + '<article class="q-card ' + (isAns ? "answered" : "") + '" id="card-' + esc(q.id) + '">' +
          '<div class="q-head"><span class="q-num">Câu ' + num + '</span><div class="q-prompt">' + esc(q.prompt) + '</div></div>' +
          body +
        '</article>';
      }).join("") + '</div>';
    }

    var practiceScriptHtml = "";
    if (!isExam) {
      practiceScriptHtml =
        '<div style="margin-top:0.85rem;">' +
          '<button type="button" class="lt-btn sm" id="btn-toggle-script">' + (appState.showPracticeScript ? "🙈 Ẩn Audioscript" : "📜 Xem Audioscript (Chế độ Luyện tập)") + '</button>' +
          (appState.showPracticeScript
            ? '<div class="lt-panel" style="margin-top:0.6rem;padding:0.8rem;">' +
                (part.script || []).map(function (ln, li) {
                  return '<button type="button" class="script-line ' + (appState.playingLineIdx === li ? "playing" : "") + '" style="--spk-col:' + (spkColors[ln.speaker] || "#38BDF8") + '" data-play-line="' + li + '">' +
                    '<span class="sl-spk">🔊 ' + esc(ln.speaker) + '</span>' +
                    '<span class="sl-txt">' + esc(ln.text) + '</span>' +
                  '</button>';
                }).join("") +
              '</div>'
            : '') +
        '</div>';
    }

    var allQs = getAllQuestions(t);
    var totalAns = allQs.filter(function (x) {
      var v = appState.answers[x.q.id];
      return v !== undefined && v !== null && String(v).trim() !== "";
    }).length;

    var dotsHtml = allQs.map(function (x, xi) {
      var n = qNum(x.q, xi + 1);
      var v = appState.answers[x.q.id];
      var done = v !== undefined && v !== null && String(v).trim() !== "";
      return '<button type="button" class="q-dot ' + (done ? "done" : "") + '" data-jump-pidx="' + x.pIdx + '" data-jump-qid="' + esc(x.q.id) + '" aria-label="Câu ' + n + '">' + n + '</button>';
    }).join("");

    stage.innerHTML =
      '<div class="exam-head">' +
        '<div class="exam-title-wrap">' +
          '<h1>' + esc(t.level) + ' · ' + esc(t.title) + '</h1>' +
          '<small>' + esc(t.topic) + ' · ' + allQs.length + ' câu · Đã trả lời ' + totalAns + '/' + allQs.length + '</small>' +
        '</div>' +
        '<div class="exam-controls">' +
          '<div class="mode-toggle" role="group" aria-label="Chế độ nghe">' +
            '<button type="button" class="' + (!isExam ? "active" : "") + '" data-emode="practice">Luyện tập</button>' +
            '<button type="button" class="' + (isExam ? "active" : "") + '" data-emode="exam">Thi thử (2 lượt)</button>' +
          '</div>' +
          '<div class="rate-group" aria-label="Tốc độ đọc">' + rates + '</div>' +
          '<button type="button" class="lt-btn sm" id="btn-exam-back">← Thoát</button>' +
        '</div>' +
      '</div>' +

      '<div class="audio-bar">' +
        '<div class="ab-btns">' +
          '<button type="button" class="lt-btn sky sm" id="btn-play-part" ' + (!canPlay ? "disabled" : "") + '>▶ Phát Part ' + part.num + '</button>' +
          '<button type="button" class="lt-btn sm" id="btn-pause-part">⏸ Tạm dừng</button>' +
          '<button type="button" class="lt-btn sm" id="btn-stop-part">⏹ Dừng</button>' +
        '</div>' +
        '<div class="ab-info">' +
          '<div class="ab-speaker" id="ab-speaker">' + esc(part.title || ("Part " + part.num)) + '</div>' +
          '<div class="ab-sub" id="ab-sub">' + (hasCustomMp3 ? "Audio MP3 chất lượng gốc" : (hasStudioMp3 ? "✨ Giọng AI Studio đa vai Anh–Mỹ–Úc (HD)" : "Giọng đọc AI đa vai Anh–Anh / Anh–Mỹ / Anh–Úc")) + '</div>' +
          (hasMp3 ? '<input type="range" id="mp3-seek" class="mp3-seek" min="0" max="' + Math.max(1, Math.round(appState.mp3Dur)) + '" value="' + Math.round(appState.mp3Time) + '" aria-label="Tua âm thanh" />' : '') +
        '</div>' +
        '<span class="ab-plays">' + (isExam ? ("Lượt nghe: " + playsUsed + "/2") : ("Đã phát: " + playsUsed + " lượt")) + '</span>' +
      '</div>' +

      '<div class="part-tabs">' + partTabs + '</div>' +
      '<div class="part-instr"><strong>' + esc(part.title) + ':</strong> ' + esc(part.instructions) + (part.formTitle ? ' — <em>' + esc(part.formTitle) + '</em>' : '') + '</div>' +
      qsHtml +
      practiceScriptHtml +

      '<div class="q-nav-bar">' +
        '<div class="q-dots">' + dotsHtml + '</div>' +
        '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
          (appState.activePartIdx < t.parts.length - 1 ? '<button type="button" class="lt-btn sm sky" id="btn-next-part">Part tiếp →</button>' : '') +
          '<button type="button" class="lt-btn amber" id="btn-submit-test">✅ Nộp bài &amp; Phân tích lỗi sai (' + totalAns + '/' + allQs.length + ')</button>' +
        '</div>' +
      '</div>';

    // Bindings
    stage.querySelector("#btn-exam-back").addEventListener("click", renderLibrary);
    stage.querySelectorAll("[data-emode]").forEach(function (b) {
      b.addEventListener("click", function () {
        Audio.stop();
        Store.setExamMode(b.getAttribute("data-emode"));
        renderExam();
      });
    });
    stage.querySelectorAll("[data-rate]").forEach(function (b) {
      b.addEventListener("click", function () {
        var r = Number(b.getAttribute("data-rate"));
        Store.setRate(r);
        Audio.setRate(r);
        renderExam();
      });
    });
    stage.querySelectorAll("[data-pidx]").forEach(function (b) {
      b.addEventListener("click", function () {
        Audio.stop();
        appState.activePartIdx = Number(b.getAttribute("data-pidx"));
        appState.playingLineIdx = -1;
        renderExam();
      });
    });

    stage.querySelector("#btn-play-part").addEventListener("click", function () {
      var st = Audio.getState();
      if (st.playing && st.paused) {
        Audio.resume();
        return;
      }
      if (isExam && (Number(appState.playCounts[part.num]) || 0) >= 2) return;
      appState.playCounts[part.num] = (Number(appState.playCounts[part.num]) || 0) + 1;
      Audio.playPart(part, {
        testId: t.id,
        testAudioUrl: t.audioUrl || "",
        onLine: function (info) {
          appState.playingLineIdx = info.idx;
          var sp = stage.querySelector("#ab-speaker");
          var sb = stage.querySelector("#ab-sub");
          if (sp && info.line) sp.textContent = "🔊 Đang nói: " + info.line.speaker;
          if (sb) sb.textContent = "Lượt thoại " + (info.idx + 1) + " / " + info.total;
          stage.querySelectorAll(".script-line").forEach(function (el, idx) {
            el.classList.toggle("playing", idx === info.idx);
          });
        },
        onTime: function (tm) {
          appState.mp3Time = tm.currentTime;
          appState.mp3Dur = tm.duration;
          var seekEl = stage.querySelector("#mp3-seek");
          var sb = stage.querySelector("#ab-sub");
          if (seekEl && tm.duration > 0) {
            seekEl.max = String(Math.round(tm.duration));
            seekEl.value = String(Math.round(tm.currentTime));
          }
          if (sb) sb.textContent = formatTime(tm.currentTime) + " / " + formatTime(tm.duration);
        },
        onEnd: function () {
          appState.playingLineIdx = -1;
          var sp = stage.querySelector("#ab-speaker");
          if (sp) sp.textContent = "✓ Đã phát hết Part " + part.num;
          stage.querySelectorAll(".script-line").forEach(function (el) { el.classList.remove("playing"); });
        },
        onError: function (msg) {
          var sb = stage.querySelector("#ab-sub");
          if (sb) sb.textContent = "⚠ " + msg;
        }
      });
      // Update play counter pill without resetting audio
      var pill = stage.querySelector(".ab-plays");
      if (pill) pill.textContent = isExam ? ("Lượt nghe: " + appState.playCounts[part.num] + "/2") : ("Đã phát: " + appState.playCounts[part.num] + " lượt");
      if (isExam && appState.playCounts[part.num] >= 2) {
        this.disabled = true;
      }
    });

    stage.querySelector("#btn-pause-part").addEventListener("click", function () {
      var st = Audio.getState();
      if (st.paused) Audio.resume();
      else Audio.pause();
    });
    stage.querySelector("#btn-stop-part").addEventListener("click", function () {
      Audio.stop();
      appState.playingLineIdx = -1;
    });

    var seekEl = stage.querySelector("#mp3-seek");
    if (seekEl) {
      seekEl.addEventListener("input", function () {
        Audio.seek(Number(this.value));
      });
    }

    stage.querySelectorAll("[data-qid]").forEach(function (b) {
      b.addEventListener("click", function () {
        var qid = b.getAttribute("data-qid");
        var oi = Number(b.getAttribute("data-oi"));
        appState.answers[qid] = oi;
        var card = b.closest(".q-card");
        if (card) {
          card.classList.add("answered");
          card.querySelectorAll(".q-opt").forEach(function (o) {
            var isSel = Number(o.getAttribute("data-oi")) === oi;
            o.classList.toggle("selected", isSel);
            o.setAttribute("aria-pressed", String(isSel));
          });
        }
        updateExamCounts();
      });
    });

    stage.querySelectorAll("[data-gap]").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var qid = inp.getAttribute("data-gap");
        appState.answers[qid] = inp.value;
        var card = inp.closest(".q-card");
        if (card) card.classList.toggle("answered", inp.value.trim().length > 0);
        updateExamCounts();
      });
    });

    stage.querySelectorAll("[data-match-qid]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = btn.getAttribute("data-match-qid");
        var key = btn.getAttribute("data-match-key");
        var bankId = btn.getAttribute("data-match-bank");
        var cur = String(appState.answers[qid] || "").trim().toUpperCase();
        appState.answers[qid] = (cur === key) ? "" : key;

        var qsScope = part.type === "matching_dual"
          ? (part.questions || []).filter(function (q) { return bankId === ("t" + q.task); })
          : (part.questions || []);
        var bankScope = part.type === "matching_dual"
          ? (bankId === "t1" ? (part.taskOneOptions || []) : (part.taskTwoOptions || []))
          : (part.options || []);
        var usedNow = usedKeyMapForQuestions(qsScope);

    var cssEsc = function (v) {
      return (window.CSS && typeof window.CSS.escape === "function")
        ? window.CSS.escape(String(v || ""))
        : String(v || "").replace(/[^a-zA-Z0-9_-]/g, "\\$&");
    };
    var bankEl = stage.querySelector('[data-bank-id="' + cssEsc(bankId) + '"]');
        if (bankEl) {
          bankEl.querySelectorAll("[data-bank-key]").forEach(function (it) {
            var k = it.getAttribute("data-bank-key");
            var nums = usedNow[k] || [];
            it.classList.toggle("used", nums.length > 0);
            var tag = it.querySelector(".mb-used-tag");
            if (nums.length) {
              if (!tag) {
                tag = document.createElement("span");
                tag.className = "mb-used-tag";
                it.appendChild(tag);
              }
              tag.textContent = "Câu " + nums.join(",");
            } else if (tag) {
              tag.remove();
            }
          });
        }

        // Refresh pills & picked text across questions sharing this bank
        qsScope.forEach(function (q, qi) {
          var qVal = String(appState.answers[q.id] || "").trim().toUpperCase();
          var myNum = qNum(q, qi + 1);
          var cardEl = document.getElementById("card-" + q.id);
          if (cardEl) cardEl.classList.toggle("answered", Boolean(qVal));
          stage.querySelectorAll('[data-match-qid="' + cssEsc(q.id) + '"]').forEach(function (pBtn) {
            var pk = pBtn.getAttribute("data-match-key");
            var isSel = qVal === pk;
            var owners = usedNow[pk] || [];
            var usedOther = !isSel && owners.some(function (n) { return n !== myNum; });
            pBtn.classList.toggle("selected", isSel);
            pBtn.classList.toggle("used-other", usedOther);
            pBtn.setAttribute("aria-pressed", String(isSel));
          });
          var pickedEl = stage.querySelector('[data-picked-for="' + cssEsc(q.id) + '"]');
          if (pickedEl) {
            var hit = bankScope.find(function (b) { return b.key === qVal; });
            pickedEl.innerHTML = hit
              ? ('Đã chọn <strong>' + esc(hit.key) + '</strong>: ' + esc(hit.text))
              : 'Chưa chọn chữ cái nào';
          }
        });
        updateExamCounts();
      });
    });

    var togScript = stage.querySelector("#btn-toggle-script");
    if (togScript) {
      togScript.addEventListener("click", function () {
        appState.showPracticeScript = !appState.showPracticeScript;
        renderExam();
      });
    }
    stage.querySelectorAll("[data-play-line]").forEach(function (b) {
      b.addEventListener("click", function () {
        var li = Number(b.getAttribute("data-play-line"));
        var ln = (part.script || [])[li];
        if (!ln) return;
        Audio.playLine(ln, {
          testId: t.id,
          partNum: part.num,
          lineIdx: li,
          onEnd: function () {
            stage.querySelectorAll(".script-line").forEach(function (el) { el.classList.remove("playing"); });
          }
        });
        stage.querySelectorAll(".script-line").forEach(function (el, idx) {
          el.classList.toggle("playing", idx === li);
        });
      });
    });

    stage.querySelectorAll("[data-jump-qid]").forEach(function (b) {
      b.addEventListener("click", function () {
        var targetP = Number(b.getAttribute("data-jump-pidx"));
        var qid = b.getAttribute("data-jump-qid");
        if (targetP !== appState.activePartIdx) {
          Audio.stop();
          appState.activePartIdx = targetP;
          renderExam();
        }
        setTimeout(function () {
          var el = document.getElementById("card-" + qid);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 40);
      });
    });

    var nextBtn = stage.querySelector("#btn-next-part");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        Audio.stop();
        appState.activePartIdx += 1;
        renderExam();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    stage.querySelector("#btn-submit-test").addEventListener("click", function () {
      var missing = allQs.length - allQs.filter(function (x) {
        var v = appState.answers[x.q.id];
        return v !== undefined && v !== null && String(v).trim() !== "";
      }).length;
      if (missing > 0 && !window.confirm("Bạn còn " + missing + " câu chưa trả lời. Vẫn nộp bài để xem lỗi sai?")) {
        return;
      }
      Audio.stop();
      var res = Diag.gradeTest(t, appState.answers);
      Store.saveAttempt(t, res, appState.answers);
      appState.activeResult = res;
      appState.reviewOnlyWrong = res.score < res.total;
      appState.reportTab = "errors";
      syncTopbar();
      renderReport();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function updateExamCounts() {
      var all = getAllQuestions(t);
      var ansCnt = all.filter(function (x) {
        var v = appState.answers[x.q.id];
        return v !== undefined && v !== null && String(v).trim() !== "";
      }).length;
      var subBtn = stage.querySelector("#btn-submit-test");
      if (subBtn) subBtn.textContent = "✅ Nộp bài & Phân tích lỗi sai (" + ansCnt + "/" + all.length + ")";
      var sm = stage.querySelector(".exam-title-wrap small");
      if (sm) sm.textContent = t.topic + " · " + all.length + " câu · Đã trả lời " + ansCnt + "/" + all.length;
      stage.querySelectorAll(".part-tab").forEach(function (el, idx) {
        var p = t.parts[idx];
        el.textContent = "Part " + p.num + " · " + partTypeLabel(p.type) + " (" + countAnsweredInPart(p) + "/" + p.questions.length + ")";
      });
      stage.querySelectorAll(".q-dot").forEach(function (dot) {
        var qid = dot.getAttribute("data-jump-qid");
        var v = appState.answers[qid];
        dot.classList.toggle("done", v !== undefined && v !== null && String(v).trim() !== "");
      });
    }
  }

  /* ==================== VIEW 3: REPORT (ERRORS / SCRIPT / ROADMAP) ==================== */
  function renderReport() {
    appState.view = "report";
    var t = appState.activeTest;
    var res = appState.activeResult;
    if (!t || !res) return renderLibrary();

    var catalog = getMergedCatalog();
    var lvProg = Store.getLevelProgress(t.level, catalog);
    var priceTxt = Paywall.formatVnd(Paywall.getConfig().amount);
    var softUpsell = (!Paywall.isVipActive() && lvProg.freeDone >= lvProg.freeTotal)
      ? '<div class="lt-banner warn"><span>🎉 Bạn đã hoàn thành <strong>' + lvProg.freeDone + '/' + lvProg.freeTotal + ' đề miễn phí</strong> cấp ' + esc(t.level) + '! Mở khóa trọn bộ ' + catalog.length + ' đề A1–C2 chỉ <strong>' + esc(priceTxt) + '</strong> để luyện tiếp.</span><button type="button" class="lt-btn sm amber" id="rep-upgrade-btn">🔓 Mở Full ' + esc(priceTxt) + '</button></div>'
      : '';

    var partChips = Object.keys(res.byPart).map(function (k) {
      var bp = res.byPart[k];
      return '<span class="lt-stat-chip">' + k + ': <strong>' + bp.ok + '/' + bp.total + '</strong></span>';
    }).join("");

    var bodyHtml = "";
    if (appState.reportTab === "errors") {
      var items = appState.reviewOnlyWrong ? res.items.filter(function (i) { return !i.correct; }) : res.items;
      var wrongCount = res.total - res.score;

      var filterBtns =
        '<div class="filter-bar">' +
          '<button type="button" class="chip-btn ' + (appState.reviewOnlyWrong ? "active" : "") + '" id="rv-wrong">❌ Chỉ câu sai (' + wrongCount + ')</button>' +
          '<button type="button" class="chip-btn ' + (!appState.reviewOnlyWrong ? "active" : "") + '" id="rv-all">Tất cả (' + res.total + ')</button>' +
          (wrongCount > 0 ? '<button type="button" class="lt-btn xs amber" id="rv-redo-drill">⚡ Luyện sửa lỗi sai ngay</button>' : '') +
        '</div>';

      var cards = items.length
        ? items.map(function (it, ii) {
          var n = qNum(it.q, ii + 1);
          var sk = M.SKILLS[it.q.skill] || { shortLabel: it.q.skill, color: "#38BDF8" };
          var vtags = (it.vocabTags || []).map(function (v) { return '<span class="vchip">' + esc(v) + '</span>'; }).join("");
          return '<article class="rev-card ' + (it.correct ? "ok" : "bad") + '">' +
            '<div class="rev-head">' +
              '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                '<span class="rev-status ' + (it.correct ? "ok" : "bad") + '">' + (it.correct ? "✓ ĐÚNG" : "✕ SAI") + ' · Câu ' + n + ' (Part ' + it.partNum + ')</span>' +
                '<span class="skill-tag" style="--sk-col:' + sk.color + '">' + esc(sk.shortLabel) + '</span>' +
              '</div>' +
              '<button type="button" class="lt-btn xs sky" data-clip-pnum="' + it.partNum + '" data-clip-qid="' + esc(it.q.id) + '">🔊 Nghe lại đoạn chứa đáp án</button>' +
            '</div>' +
            '<div class="q-prompt" style="margin-bottom:0.4rem;">' + esc(it.q.prompt) + '</div>' +
            '<div class="rev-ans-grid">' +
              '<div class="rev-ans ' + (it.correct ? "right" : "you-bad") + '"><strong>Bạn chọn:</strong> ' + esc(it.userDisplay) + '</div>' +
              '<div class="rev-ans right"><strong>Đáp án đúng:</strong> ' + esc(it.correctDisplay) + '</div>' +
            '</div>' +
            (it.evidence ? '<div class="rev-ev">Dẫn chứng: “' + esc(it.evidence) + '”</div>' : '') +
            (!it.correct ? '<p class="rev-explain"><strong>⚠ Vì sao sai:</strong> ' + esc(it.whyWrongText) + '</p>' : '') +
            '<p class="rev-explain"><strong>💡 Cách sửa:</strong> ' + esc(it.fixTip) + '</p>' +
            (vtags ? '<div class="rev-vocab">' + vtags + '</div>' : '') +
          '</article>';
        }).join("")
        : '<div class="lt-empty">🎉 Tuyệt vời! Không có câu sai nào trong đề này.</div>';

      bodyHtml = filterBtns + cards;
    } else if (appState.reportTab === "script") {
      bodyHtml = t.parts.map(function (part) {
        var spkCols = speakerColorMap(part.script || []);
        var linesHtml = (part.script || []).map(function (ln, li) {
          var hl = highlightEvidenceInLine(ln.text, part.questions || []);
          var tagHtml = hl.tags.map(function (n) { return '<span class="ev-tag">Câu ' + n + '</span>'; }).join("");
          return '<button type="button" class="script-line ' + (hl.hasEv ? "has-ev" : "") + '" style="--spk-col:' + (spkCols[ln.speaker] || "#38BDF8") + '" data-rep-pnum="' + part.num + '" data-rep-lidx="' + li + '">' +
            '<span class="sl-spk">🔊 ' + esc(ln.speaker) + '</span>' +
            '<span class="sl-txt">' + hl.html + tagHtml + '</span>' +
          '</button>';
        }).join("");
        return '<section class="lt-panel">' +
          '<h2 style="font-size:1rem;margin-bottom:0.55rem;">Part ' + part.num + ' — ' + esc(part.title) + '</h2>' +
          '<p style="font-size:0.78rem;color:#94A3B8;margin-bottom:0.65rem;">Bấm bất kỳ câu nào để nghe lại giọng đọc. Vùng tô vàng là dẫn chứng gốc của đáp án.</p>' +
          linesHtml +
        '</section>';
      }).join("");
    } else {
      bodyHtml = buildRoadmapInnerHtml();
    }

    stage.innerHTML =
      softUpsell +
      '<div class="report-hero">' +
        '<div class="rh-score-wrap">' +
          '<div class="rh-score">' + res.score + '/' + res.total + '</div>' +
          '<div class="rh-band">' +
            '<strong>' + res.pct + '% · ' + esc(res.band.label) + '</strong>' +
            '<small>' + esc(res.band.advice) + '</small>' +
            '<div class="rh-parts" style="margin-top:6px;">' + partChips + '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;">' +
          '<button type="button" class="lt-btn sm sky" id="rep-retry">↻ Làm lại đề này</button>' +
          '<button type="button" class="lt-btn sm" id="rep-back">← Danh sách đề</button>' +
        '</div>' +
      '</div>' +

      '<div class="rep-tabs" role="tablist">' +
        '<button type="button" class="rep-tab ' + (appState.reportTab === "errors" ? "active" : "") + '" role="tab" aria-selected="' + (appState.reportTab === "errors") + '" data-rtab="errors">🔍 Chỉ lỗi sai &amp; Cách sửa</button>' +
        '<button type="button" class="rep-tab ' + (appState.reportTab === "script" ? "active" : "") + '" role="tab" aria-selected="' + (appState.reportTab === "script") + '" data-rtab="script">📜 Audioscript tô sáng</button>' +
        '<button type="button" class="rep-tab ' + (appState.reportTab === "roadmap" ? "active" : "") + '" role="tab" aria-selected="' + (appState.reportTab === "roadmap") + '" data-rtab="roadmap">🗺 Lộ trình học tự động</button>' +
      '</div>' +
      bodyHtml;

    // Bindings
    var repUp = stage.querySelector("#rep-upgrade-btn");
    if (repUp) repUp.addEventListener("click", function () { Paywall.openUpgradeModal(null); });
    stage.querySelector("#rep-retry").addEventListener("click", function () { startTest(t.id); });
    stage.querySelector("#rep-back").addEventListener("click", renderLibrary);

    stage.querySelectorAll("[data-rtab]").forEach(function (b) {
      b.addEventListener("click", function () {
        Audio.stop();
        appState.reportTab = b.getAttribute("data-rtab");
        renderReport();
      });
    });

    var rw = stage.querySelector("#rv-wrong");
    var ra = stage.querySelector("#rv-all");
    if (rw) rw.addEventListener("click", function () { appState.reviewOnlyWrong = true; renderReport(); });
    if (ra) ra.addEventListener("click", function () { appState.reviewOnlyWrong = false; renderReport(); });

    var redo = stage.querySelector("#rv-redo-drill");
    if (redo) redo.addEventListener("click", openErrorRedoDrill);

    stage.querySelectorAll("[data-clip-qid]").forEach(function (b) {
      b.addEventListener("click", function () {
        var pn = Number(b.getAttribute("data-clip-pnum"));
        var qid = b.getAttribute("data-clip-qid");
        var part = t.parts.find(function (p) { return p.num === pn; });
        if (part) Audio.playQuestionClip(part, qid, { testId: t.id });
      });
    });
    stage.querySelectorAll("[data-rep-lidx]").forEach(function (b) {
      b.addEventListener("click", function () {
        var pn = Number(b.getAttribute("data-rep-pnum"));
        var li = Number(b.getAttribute("data-rep-lidx"));
        var part = t.parts.find(function (p) { return p.num === pn; });
        if (part && part.script[li]) Audio.playLine(part.script[li], { testId: t.id, partNum: pn, lineIdx: li });
      });
    });

    if (appState.reportTab === "roadmap") bindRoadmapHandlers();
  }

  /* ==================== ROADMAP BUILDER & STANDALONE VIEW ==================== */
  function buildRoadmapInnerHtml() {
    var catalog = getMergedCatalog();
    var rm = Diag.buildStudyRoadmap(Store.state, catalog);
    var checks = Store.state.roadmapChecks || {};

    var skillCards = rm.rankedSkills.map(function (st) {
      var valTxt = st.pct === null ? "Chưa có dữ liệu" : (st.pct + "% (" + st.ok + "/" + st.total + ")");
      var width = st.pct === null ? 0 : st.pct;
      return '<div class="rm-skill" style="--sk-col:' + st.meta.color + '">' +
        '<div class="rm-skill-top"><span>' + esc(st.meta.shortLabel) + '</span><span>' + esc(valTxt) + '</span></div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + width + '%"></div></div>' +
      '</div>';
    }).join("");

    var weakSummary = rm.weakest.length
      ? 'Kỹ năng cần ưu tiên nhất: <strong>' + rm.weakest.map(function (w) { return esc(w.meta.shortLabel) + " (" + w.pct + "%)"; }).join(" → ") + '</strong>.'
      : 'Bạn chưa làm đề nào. Hãy hoàn thành 1 đề miễn phí để hệ thống tự đo điểm yếu thật của từng kỹ năng!';

    var daysHtml = rm.days.map(function (d) {
      var checked = Boolean(checks[d.key]);
      var cta = "";
      if (d.ctaType === "link") {
        cta = '<a class="lt-btn xs sky" href="' + esc(d.href) + '">' + esc(d.ctaLabel) + '</a>';
      } else if (d.ctaType === "redo") {
        cta = '<button type="button" class="lt-btn xs amber" data-rm-redo="1">' + esc(d.ctaLabel) + '</button>';
      } else if (d.ctaType === "exam") {
        cta = '<button type="button" class="lt-btn xs sky" data-rm-exam="' + esc(d.targetTestId) + '">' + esc(d.ctaLabel) + '</button>';
      } else if (d.ctaType === "level") {
        cta = '<button type="button" class="lt-btn xs green" data-rm-level="' + esc(d.targetLevel) + '">' + esc(d.ctaLabel) + '</button>';
      } else {
        cta = '<button type="button" class="lt-btn xs sky" data-rm-test="' + esc(d.targetTestId) + '">' + esc(d.ctaLabel) + '</button>';
      }
      return '<div class="rm-day ' + (checked ? "checked" : "") + '">' +
        '<input type="checkbox" class="rm-chk" data-rm-chk="' + esc(d.key) + '" ' + (checked ? "checked" : "") + ' aria-label="Hoàn thành ngày ' + d.day + '" />' +
        '<div class="rm-day-body">' +
          '<div class="rm-day-head"><span class="rm-day-num">NGÀY ' + d.day + ' · ' + d.timeMin + ' PHÚT</span><strong>' + esc(d.title) + '</strong></div>' +
          '<p>' + esc(d.detail) + '</p>' +
          '<div class="rm-day-foot">' + cta + '</div>' +
        '</div>' +
      '</div>';
    }).join("");

    return '<section class="lt-panel">' +
      '<div class="level-header">' +
        '<div>' +
          '<h2 style="font-size:1.2rem;">📊 Chẩn đoán 6 kỹ năng &amp; Lộ trình học 7 ngày</h2>' +
          '<p>' + weakSummary + '</p>' +
        '</div>' +
        '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center;">' +
          '<span class="lt-stat-chip">Hoàn thành: <strong>' + rm.doneCount + '/7 (' + rm.completionPct + '%)</strong></span>' +
          (rm.activeWrongCount > 0 ? '<button type="button" class="lt-btn sm amber" id="rm-top-redo">⚡ Sửa ' + rm.activeWrongCount + ' lỗi đang tồn</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="rm-skill-grid">' + skillCards + '</div>' +
      '<div class="rm-days">' + daysHtml + '</div>' +
    '</section>';
  }

  function bindRoadmapHandlers() {
    var rerender = function () {
      if (appState.view === "report") renderReport();
      else renderRoadmapView();
    };
    stage.querySelectorAll("[data-rm-chk]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        Store.toggleRoadmapCheck(chk.getAttribute("data-rm-chk"));
        rerender();
      });
    });
    var topRedo = stage.querySelector("#rm-top-redo");
    if (topRedo) topRedo.addEventListener("click", openErrorRedoDrill);
    stage.querySelectorAll("[data-rm-redo]").forEach(function (b) {
      b.addEventListener("click", openErrorRedoDrill);
    });
    stage.querySelectorAll("[data-rm-test]").forEach(function (b) {
      b.addEventListener("click", function () {
        var tid = b.getAttribute("data-rm-test");
        var cat = getMergedCatalog().find(function (c) { return c.id === tid; });
        if (cat && !Paywall.isTestUnlocked(cat)) Paywall.openUpgradeModal(cat);
        else startTest(tid);
      });
    });
    stage.querySelectorAll("[data-rm-exam]").forEach(function (b) {
      b.addEventListener("click", function () {
        var tid = b.getAttribute("data-rm-exam");
        var cat = getMergedCatalog().find(function (c) { return c.id === tid; });
        if (cat && !Paywall.isTestUnlocked(cat)) Paywall.openUpgradeModal(cat);
        else startTest(tid, true);
      });
    });
    stage.querySelectorAll("[data-rm-level]").forEach(function (b) {
      b.addEventListener("click", function () {
        Store.setActiveLevel(b.getAttribute("data-rm-level"));
        renderLibrary();
      });
    });
  }

  function renderRoadmapView() {
    Audio.stop();
    appState.view = "roadmap";
    stage.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.85rem;">' +
        '<h1 style="font-size:1.35rem;">🗺 Lộ trình học cá nhân hóa tự động</h1>' +
        '<button type="button" class="lt-btn sm" id="rm-back-lib">← Quay lại thư viện đề</button>' +
      '</div>' +
      buildRoadmapInnerHtml();
    stage.querySelector("#rm-back-lib").addEventListener("click", renderLibrary);
    bindRoadmapHandlers();
  }

  /* ==================== ERROR REDO MICRO-DRILL MODAL ==================== */
  async function openErrorRedoDrill() {
    var wb = Store.state.wrongBank || {};
    var pendingIds = Object.keys(wb).filter(function (qid) { return !wb[qid].mastered; });
    if (!pendingIds.length) {
      window.alert("🎉 Bạn không còn câu sai nào tồn đọng trong Ngân hàng lỗi!");
      return;
    }

    var testIds = [];
    pendingIds.forEach(function (qid) {
      var tid = wb[qid].testId;
      if (tid && testIds.indexOf(tid) < 0) testIds.push(tid);
    });

    var queue = [];
    for (var i = 0; i < testIds.length && queue.length < 8; i++) {
      try {
        var tObj = await findTestObject(testIds[i]);
        (tObj.parts || []).forEach(function (part) {
          (part.questions || []).forEach(function (q) {
            if (pendingIds.indexOf(q.id) >= 0 && queue.length < 8) {
              queue.push({ q: q, part: part, test: tObj });
            }
          });
        });
      } catch (_e) {}
    }

    if (!queue.length) return;
    var idx = 0;
    var oldModal = document.getElementById("redo-modal");
    if (oldModal) oldModal.remove();

    var overlay = document.createElement("div");
    overlay.id = "redo-modal";
    overlay.className = "lt-modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    document.body.appendChild(overlay);

    function closeDrill() {
      Audio.stop();
      overlay.remove();
      syncTopbar();
      if (appState.view === "roadmap") renderRoadmapView();
      else if (appState.view === "report") renderReport();
    }

    function drawItem() {
      if (idx >= queue.length) {
        overlay.innerHTML =
          '<div class="lt-modal-card" style="text-align:center;">' +
            '<h2 style="color:#4ADE80;margin-bottom:0.5rem;">🎉 Hoàn thành sửa lỗi sai!</h2>' +
            '<p class="pw-sub">Bạn đã chinh phục lại toàn bộ ' + queue.length + ' câu từng sai. Lộ trình học đã được cập nhật!</p>' +
            '<button type="button" class="lt-btn green" id="rd-done">✓ Đóng &amp; Quay lại</button>' +
          '</div>';
        overlay.querySelector("#rd-done").addEventListener("click", closeDrill);
        return;
      }

      var cur = queue[idx];
      var sk = M.SKILLS[cur.q.skill] || { shortLabel: cur.q.skill, color: "#38BDF8" };
      var qType = cur.q.type || (cur.part.type === "matching_dual" ? "matching" : cur.part.type);
      var ansArea = "";
      if (qType === "gap") {
        ansArea = '<div class="gap-wrap"><input type="text" id="rd-gap" class="lt-input" placeholder="Nhập lại đáp án đúng..." /><button type="button" class="lt-btn sky sm" id="rd-check-gap">Kiểm tra</button></div>';
      } else if (qType === "matching") {
        var mBank = Diag.getMatchingBank(cur.part, cur.q);
        ansArea = '<div class="q-opts">' + mBank.map(function (item) {
          return '<button type="button" class="q-opt" data-rd-key="' + esc(item.key) + '"><span class="q-opt-letter">' + esc(item.key) + '</span><span>' + esc(item.text) + '</span></button>';
        }).join("") + '</div>';
      } else if (qType === "tf") {
        var tfList = Array.isArray(cur.q.options) && cur.q.options.length === 2 ? cur.q.options : ["True (Đúng)", "False (Sai)"];
        ansArea = '<div class="q-opts tf-opts">' + tfList.map(function (opt, oi) {
          return '<button type="button" class="q-opt ' + (oi === 0 ? "tf-true" : "tf-false") + '" data-rd-oi="' + oi + '"><span class="q-opt-letter">' + (oi === 0 ? "✓" : "✕") + '</span><span>' + esc(opt) + '</span></button>';
        }).join("") + '</div>';
      } else {
        ansArea = '<div class="q-opts">' + (cur.q.options || []).map(function (opt, oi) {
          return '<button type="button" class="q-opt" data-rd-oi="' + oi + '"><span class="q-opt-letter">' + (LETTERS[oi] || oi + 1) + '</span><span>' + esc(opt) + '</span></button>';
        }).join("") + '</div>';
      }

      overlay.innerHTML =
        '<div class="lt-modal-card">' +
          '<div class="lt-modal-head">' +
            '<div>' +
              '<span class="pw-kicker">SỬA LỖI SAI · ' + (idx + 1) + '/' + queue.length + '</span>' +
              '<h2>' + esc(cur.test.level) + ' · ' + esc(sk.shortLabel) + '</h2>' +
            '</div>' +
            '<button type="button" class="lt-btn xs" id="rd-close" aria-label="Đóng">✕</button>' +
          '</div>' +
          '<button type="button" class="lt-btn xs sky" id="rd-play" style="margin-bottom:0.65rem;">🔊 Nghe lại đoạn chứa đáp án</button>' +
          '<div class="q-prompt" style="margin-bottom:0.65rem;">' + esc(cur.q.prompt) + '</div>' +
          ansArea +
          '<div id="rd-fb" style="margin-top:0.75rem;"></div>' +
        '</div>';

      overlay.querySelector("#rd-close").addEventListener("click", closeDrill);
      overlay.querySelector("#rd-play").addEventListener("click", function () {
        Audio.playQuestionClip(cur.part, cur.q.id, { testId: cur.test.id });
      });

      function handleResult(ok) {
        var fb = overlay.querySelector("#rd-fb");
        if (ok) {
          Store.markMistakeMastered(cur.q.id);
          fb.innerHTML = '<div class="lt-banner ok"><div><strong>✓ Chính xác! Đã xóa khỏi danh sách tồn.</strong><br>' + esc(cur.q.fixTip || "") + '</div><button type="button" class="lt-btn xs green" id="rd-next">Câu tiếp →</button></div>';
          overlay.querySelector("#rd-next").addEventListener("click", function () {
            idx += 1;
            drawItem();
          });
        } else {
          fb.innerHTML = '<div class="lt-banner err"><div><strong>✕ Chưa đúng.</strong> Dẫn chứng: “' + esc(cur.q.evidence) + '”<br><strong>Cách sửa:</strong> ' + esc(cur.q.fixTip || "") + '</div><button type="button" class="lt-btn xs amber" id="rd-retry-q">Thử lại</button></div>';
          overlay.querySelector("#rd-retry-q").addEventListener("click", drawItem);
        }
      }

      if (qType === "gap") {
        overlay.querySelector("#rd-check-gap").addEventListener("click", function () {
          var v = overlay.querySelector("#rd-gap").value;
          handleResult(Diag.isGapCorrect(cur.q, v));
        });
      } else if (qType === "matching") {
        overlay.querySelectorAll("[data-rd-key]").forEach(function (b) {
          b.addEventListener("click", function () {
            var k = String(b.getAttribute("data-rd-key") || "").toUpperCase();
            handleResult(k === String(cur.q.answer || "").toUpperCase());
          });
        });
      } else {
        overlay.querySelectorAll("[data-rd-oi]").forEach(function (b) {
          b.addEventListener("click", function () {
            var oi = Number(b.getAttribute("data-rd-oi"));
            handleResult(oi === Number(cur.q.answer));
          });
        });
      }
    }

    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeDrill(); });
    drawItem();
  }

  /* ==================== INIT & GLOBAL HOOKS ==================== */
  document.getElementById("btn-roadmap-top").addEventListener("click", renderRoadmapView);
  document.getElementById("btn-upgrade-top").addEventListener("click", function () { Paywall.openUpgradeModal(null); });
  document.getElementById("btn-sim-free").addEventListener("click", function () {
    Paywall.setSimulateFree(!Paywall.isSimulateFree());
  });

  Paywall.onChange(function () {
    syncTopbar();
    if (appState.view === "library") renderLibrary();
  });

  document.addEventListener("ket-auth-user", function () {
    Store.reload();
    Paywall.refresh();
  });

  document.addEventListener("ket-auth-ready", function () {
    Paywall.refresh();
  });

  window.LTApp = {
    openTest: startTest,
    openRoadmap: renderRoadmapView,
    openLibrary: renderLibrary,
    openUpgrade: function (t) { Paywall.openUpgradeModal(t || null); },
    getMergedCatalog: getMergedCatalog,
    getState: function () { return appState; }
  };

  renderLibrary();
  Paywall.refresh();
  if (typeof M.loadDailyManifest === "function") {
    M.loadDailyManifest().then(function () {
      syncTopbar();
      if (appState.view === "library") renderLibrary();
    });
  }
})();
