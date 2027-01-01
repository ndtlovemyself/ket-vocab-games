/*
 * LMS Của NDT — IELTS Listening Actual Tests (Cambridge TA3 Exam-Paper Edition)
 * Features:
 *   - Two modes: TA3 (English 3, default 20Q S1–S2 w/ Map!) & Full IELTS (40Q S1–S4)
 *   - Authentic Cambridge paper sheet: centered serif title, Marks box, Full name/Class, 5-col Answer Table with live 2-way sync
 *   - Boxed forms/notes with inline Example + dotted blanks, boxed matching options, Pick-Two MCQ
 *   - Safe monochrome architectural SVG map engine (double-line roads, stippled water, railway/fence hatching, scalloped trees, dashed footpaths, leaders, legend box, compass, clickable square [A]–[I] pins)
 *   - Lazy-loaded exam JS (Test 1 free; Tests 2–10 strictly gated — zero client leak)
 */
(function () {
  "use strict";

  var STORAGE_KEY = "lms_ielts_listening_v1";
  var FORMAT_KEY = "lms_ielts_format_v1";
  var CAND_KEY = "lms_ielts_candidate_v1";
  var SVG_NS = "http://www.w3.org/2000/svg";
  var MANIFEST = window.IELTS_LISTENING_MANIFEST || { count: 0, tests: [], narratorVoice: "en-GB-SoniaNeural" };
  var TIMINGS = window.IELTS_LISTENING_TIMINGS || {};

  var BAND_TABLE = [
    [39, 9.0], [37, 8.5], [35, 8.0], [32, 7.5], [30, 7.0],
    [26, 6.5], [23, 6.0], [18, 5.5], [16, 5.0], [13, 4.5],
    [11, 4.0], [8, 3.5], [6, 3.0], [4, 2.5], [2, 2.0], [1, 1.0], [0, 0.0]
  ];

  var TYPE_LABELS = {
    form: "Form",
    notes: "Notes",
    table: "Table",
    sentence: "Sentence",
    summary: "Summary",
    flowchart: "Flow-chart",
    matching: "Matching",
    mcq_single: "MCQ",
    mcq_multi: "Pick Two",
    map: "Bản đồ / Plan"
  };

  function readFormat() {
    try {
      var v = localStorage.getItem(FORMAT_KEY);
      return v === "full" ? "full" : "ta3";
    } catch (_e) { return "ta3"; }
  }

  function saveFormat(fmt) {
    try { localStorage.setItem(FORMAT_KEY, fmt); } catch (_e) {}
  }

  function readCandidate() {
    try {
      var raw = JSON.parse(localStorage.getItem(CAND_KEY) || "null");
      if (raw && typeof raw === "object") return { name: String(raw.name || ""), cls: String(raw.cls || "") };
    } catch (_e) {}
    return { name: "", cls: "" };
  }

  function saveCandidate(cand) {
    try { localStorage.setItem(CAND_KEY, JSON.stringify(cand)); } catch (_e) {}
  }

  var state = {
    view: "list",            // list | test | result
    filter: "all",           // all | free | map | done
    format: readFormat(),    // ta3 (default 20Q) | full (40Q)
    candidate: readCandidate(),
    currentId: null,
    currentExam: null,
    activeSec: "1",
    mode: "practice",        // exam | practice
    playbackRate: 1.0,
    answers: {},             // { "1": "value", ... }
    focusedMapQ: null,
    showTranscript: false,
    examPlayedMax: {},
    examEnded: {},
    transferLeftSec: 0,
    transferTimer: null,
    lastResult: null,
    loadingExam: false,
    loadError: "",
    store: loadStore()
  };

  function loadStore() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw && typeof raw === "object") {
        raw.attempts = raw.attempts && typeof raw.attempts === "object" ? raw.attempts : {};
        raw.drafts = raw.drafts && typeof raw.drafts === "object" ? raw.drafts : {};
        return raw;
      }
    } catch (_e) {}
    return { attempts: {}, drafts: {}, lastTestId: "" };
  }

  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.store)); } catch (_e) {}
  }

  function maxQ() { return state.format === "ta3" ? 20 : 40; }
  function secKeys() { return state.format === "ta3" ? ["1", "2"] : ["1", "2", "3", "4"]; }
  function rawToBand(raw) {
    for (var i = 0; i < BAND_TABLE.length; i++) {
      if (raw >= BAND_TABLE[i][0]) return BAND_TABLE[i][1];
    }
    return 0.0;
  }
  function isDark() { return document.documentElement.getAttribute("data-theme") === "dark"; }

  function paperPalette() {
    if (isDark()) {
      return {
        bg: "#122028", ink: "#E2E8F0", muted: "#CBD5E1", rule: "#94A3B8",
        water: "#1E3A4C", dot: "#64748B", tree: "#18322E", shadow: "#091318", hi: "#38BDF8"
      };
    }
    return {
      bg: "#FFFFFF", ink: "#111827", muted: "#374151", rule: "#1F2937",
      water: "#ECEFF1", dot: "#6B7280", tree: "#F3F4F6", shadow: "#CBD5E1", hi: "#0369A1"
    };
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function pw() { return window.IELTSPaywall || null; }
  function canAccessTest(num) { var api = pw(); return api ? api.isTestUnlocked(num) : Number(num) <= 1; }
  function getPriceLabel() { var api = pw(); return api ? api.formatVnd(api.getPrice()) : "60.000đ"; }
  function getLoadedExam(testId) { var bank = window.IELTS_LISTENING_EXAMS || {}; return bank[testId] || null; }

  function lazyLoadExam(meta) {
    if (!canAccessTest(meta.num)) {
      if (pw()) pw().openUpgradeModal({ testTitle: meta.title });
      return Promise.resolve(null);
    }
    var existing = getLoadedExam(meta.id);
    if (existing) return Promise.resolve(existing);
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "./exams/" + encodeURIComponent(meta.file) + "?v=" + encodeURIComponent(MANIFEST.version || "20270101t1");
      s.async = true;
      s.onload = function () {
        var loaded = getLoadedExam(meta.id);
        if (loaded) resolve(loaded);
        else reject(new Error("Không đọc được dữ liệu đề " + meta.id));
      };
      s.onerror = function () { reject(new Error("Không tải được file đề exams/" + meta.file)); };
      document.head.appendChild(s);
    });
  }

  function prefillCandidateName() {
    if (!state.candidate.name && window.KETAuth && typeof window.KETAuth.getUser === "function") {
      var u = window.KETAuth.getUser();
      if (u && u.displayName) state.candidate.name = u.displayName;
    }
  }

  function openTest(testId) {
    var meta = (MANIFEST.tests || []).find(function (t) { return t.id === testId; });
    if (!meta) return;
    if (!canAccessTest(meta.num)) {
      if (pw()) pw().openUpgradeModal({ testTitle: meta.title });
      return;
    }
    stopTransferTimer();
    prefillCandidateName();
    state.loadingExam = true;
    state.loadError = "";
    state.currentId = meta.id;
    state.view = "test";
    render();
    lazyLoadExam(meta).then(function (exam) {
      if (!exam) { state.loadingExam = false; state.view = "list"; render(); return; }
      state.loadingExam = false;
      state.currentExam = exam;
      state.activeSec = "1";
      state.showTranscript = false;
      state.examPlayedMax = {};
      state.examEnded = {};
      state.lastResult = null;
      state.focusedMapQ = null;
      state.answers = Object.assign({}, state.store.drafts[exam.id] || {});
      state.store.lastTestId = exam.id;
      saveStore();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }).catch(function (err) {
      state.loadingExam = false;
      state.loadError = err && err.message ? err.message : "Lỗi tải đề thi.";
      render();
    });
  }

  function stopTransferTimer() {
    if (state.transferTimer) { clearInterval(state.transferTimer); state.transferTimer = null; }
    state.transferLeftSec = 0;
  }

  function startTransferTimer() {
    if (state.transferTimer) return;
    state.transferLeftSec = state.format === "ta3" ? 300 : 600;
    state.transferTimer = setInterval(function () {
      state.transferLeftSec -= 1;
      var el = document.getElementById("il-transfer-timer");
      if (el) {
        var mm = Math.floor(Math.max(0, state.transferLeftSec) / 60);
        var ss = Math.max(0, state.transferLeftSec) % 60;
        el.textContent = "⏳ Transfer: " + mm + ":" + String(ss).padStart(2, "0");
      }
      if (state.transferLeftSec <= 0) { stopTransferTimer(); gradeCurrentExam(); }
    }, 1000);
  }

  function normText(s) {
    return String(s == null ? "" : s).trim().toLowerCase()
      .replace(/[.,;:!?]+$/g, "").replace(/[’‘]/g, "'").replace(/\s+/g, " ");
  }

  function isTextMatch(userVal, ansObj) {
    var u = normText(userVal);
    if (!u) return false;
    var candidates = [ansObj.answer].concat(Array.isArray(ansObj.accept) ? ansObj.accept : []);
    for (var i = 0; i < candidates.length; i++) {
      var c = normText(candidates[i]);
      if (!c) continue;
      if (u === c) return true;
      var uFlat = u.replace(/^[£$€]/, "").replace(/\s+/g, "");
      var cFlat = c.replace(/^[£$€]/, "").replace(/\s+/g, "");
      if (uFlat === cFlat) return true;
      if (uFlat.replace(":", ".") === cFlat.replace(":", ".")) return true;
    }
    return false;
  }

  function gradeCurrentExam() {
    var exam = state.currentExam;
    if (!exam) return;
    stopTransferTimer();
    var isTa3 = state.format === "ta3";
    var secs = secKeys();
    var totalMax = maxQ();
    var results = {};
    var secScores = { "1": 0, "2": 0, "3": 0, "4": 0 };
    var totalRight = 0;
    var handledPairs = {};

    secs.forEach(function (sk) {
      var sec = exam.sections[sk];
      var ansMap = sec.answers || {};
      var startQ = (Number(sk) - 1) * 10 + 1;
      for (var q = startQ; q <= startQ + 9; q++) {
        var qs = String(q);
        var ao = ansMap[qs] || { answer: "", accept: [], explanation: "" };
        if (ao.pairId) {
          if (handledPairs[ao.pairId]) continue;
          handledPairs[ao.pairId] = true;
          var pairQs = [];
          for (var pq = startQ; pq <= startQ + 9; pq++) {
            var pao = ansMap[String(pq)];
            if (pao && pao.pairId === ao.pairId) pairQs.push(String(pq));
          }
          var expectedSet = {};
          pairQs.forEach(function (k) { expectedSet[String(ansMap[k].answer || "").toUpperCase()] = true; });
          var usedCorrect = {};
          pairQs.forEach(function (k) {
            var uv = String(state.answers[k] || "").trim().toUpperCase();
            var ok = Boolean(uv && expectedSet[uv] && !usedCorrect[uv]);
            if (ok) { usedCorrect[uv] = true; secScores[sk] += 1; totalRight += 1; }
            results[k] = {
              q: Number(k), section: sk, user: uv,
              expected: pairQs.map(function (pk) { return ansMap[pk].answer; }).join(" / "),
              ok: ok, explanation: ansMap[k].explanation || ""
            };
          });
        } else {
          var uv2 = String(state.answers[qs] || "").trim();
          var isLetter = /^[A-I]$/i.test(String(ao.answer || "").trim()) && (ao.accept || []).every(function (x) { return /^[A-I]$/i.test(String(x || "").trim()); });
          var ok2 = isLetter ? (uv2.toUpperCase() === String(ao.answer).trim().toUpperCase()) : isTextMatch(uv2, ao);
          if (ok2) { secScores[sk] += 1; totalRight += 1; }
          results[qs] = { q: q, section: sk, user: uv2, expected: ao.answer, ok: ok2, explanation: ao.explanation || "" };
        }
      }
    });

    var band = isTa3 ? rawToBand(totalRight * 2) : rawToBand(totalRight);
    var scoreTen = isTa3 ? Number((totalRight / 2).toFixed(1)) : Number((totalRight / 4).toFixed(1));
    var prev = state.store.attempts[exam.id] || { bestRaw: 0, bestBand: 0, count: 0 };
    var nextAtt = Object.assign({}, prev);
    if (isTa3) {
      nextAtt.bestTa3Raw = Math.max(prev.bestTa3Raw || 0, totalRight);
      nextAtt.bestTa3Ten = Math.max(prev.bestTa3Ten || 0, scoreTen);
      nextAtt.ta3Count = (prev.ta3Count || 0) + 1;
      nextAtt.lastAt = Date.now();
    } else {
      nextAtt.bestRaw = Math.max(prev.bestRaw || 0, totalRight);
      nextAtt.bestBand = Math.max(prev.bestBand || 0, band);
      nextAtt.count = (prev.count || 0) + 1;
      nextAtt.lastRaw = totalRight;
      nextAtt.lastBand = band;
      nextAtt.lastAt = Date.now();
    }
    state.store.attempts[exam.id] = nextAtt;
    saveStore();
    if (window.KETAuth && typeof window.KETAuth.scheduleCloudSync === "function") {
      window.KETAuth.scheduleCloudSync();
    }
    state.lastResult = { isTa3: isTa3, totalMax: totalMax, totalRight: totalRight, scoreTen: scoreTen, band: band, secScores: secScores, results: results };
    state.view = "result";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function findMultiGroupForQ(qNum) {
    if (!state.currentExam) return null;
    var sk = String(Math.floor((qNum - 1) / 10) + 1);
    var sec = state.currentExam.sections[sk];
    if (!sec) return null;
    for (var i = 0; i < (sec.groups || []).length; i++) {
      var g = sec.groups[i];
      if (g.type === "mcq_multi") {
        for (var j = 0; j < (g.items || []).length; j++) {
          if ((g.items[j].qs || []).indexOf(Number(qNum)) >= 0) return g.items[j];
        }
      }
    }
    return null;
  }

  /* Two-way sync between top Answer Table cells and question inputs/dropdowns/MCQs */
  function setAnswer(qNum, val, source) {
    var k = String(qNum);
    state.answers[k] = val;
    if (state.currentExam) {
      state.store.drafts[state.currentExam.id] = state.answers;
      saveStore();
    }
    if (source !== "cell") {
      var cell = document.querySelector('.il-cell-inp[data-cell-q="' + k + '"]');
      if (cell && cell.value !== val) cell.value = val;
    }
    if (source !== "body") {
      var bodyEl = document.querySelector('[data-q="' + k + '"]');
      if (bodyEl) {
        if (bodyEl.tagName === "INPUT" || bodyEl.tagName === "SELECT") {
          var vNorm = bodyEl.tagName === "SELECT" ? String(val || "").toUpperCase() : val;
          if (bodyEl.value !== vNorm) bodyEl.value = vNorm;
        }
      }
      var radios = document.querySelectorAll('input[type="radio"][name="il-q-' + k + '"]');
      var uVal = String(val || "").trim().toUpperCase();
      radios.forEach(function (r) {
        r.checked = (r.value.toUpperCase() === uVal);
        if (r.parentElement) r.parentElement.classList.toggle("is-picked", r.checked);
      });
      var mItem = findMultiGroupForQ(qNum);
      if (mItem) {
        var picked = getMultiPairKeys(mItem.qs);
        var wrap = document.querySelector('.il-mcq-item[data-pair-id="' + mItem.qs.join("-") + '"]');
        if (wrap) {
          wrap.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
            cb.checked = picked.indexOf(cb.value.toUpperCase()) >= 0;
            if (cb.parentElement) cb.parentElement.classList.toggle("is-picked", cb.checked);
          });
        }
      }
    }
    var cntEl = document.getElementById("il-answered-cnt");
    if (cntEl) cntEl.textContent = countAnswered() + "/" + maxQ() + " câu";
  }

  function countAnswered() {
    var c = 0;
    var limit = maxQ();
    for (var q = 1; q <= limit; q++) {
      if (String(state.answers[String(q)] || "").trim()) c += 1;
    }
    return c;
  }

  function getMultiPairKeys(qs) {
    var picked = [];
    qs.forEach(function (q) {
      var v = String(state.answers[String(q)] || "").trim().toUpperCase();
      if (v && picked.indexOf(v) < 0) picked.push(v);
    });
    return picked;
  }

  function renderRichTextWithBlanks(text) {
    var frag = document.createDocumentFragment();
    var re = /\[Q(\d{1,2})\]/g;
    var lastIdx = 0, m;
    while ((m = re.exec(String(text || ""))) !== null) {
      if (m.index > lastIdx) frag.appendChild(document.createTextNode(text.slice(lastIdx, m.index)));
      var qNum = Number(m[1]);
      var wrap = document.createElement("span");
      wrap.className = "il-blank-wrap";
      var numEl = document.createElement("span");
      numEl.className = "il-qnum-dot";
      numEl.textContent = String(qNum);
      var inp = document.createElement("input");
      inp.type = "text";
      inp.className = "il-blank";
      inp.setAttribute("data-q", String(qNum));
      inp.setAttribute("aria-label", "Câu " + qNum);
      inp.placeholder = "................";
      inp.value = state.answers[String(qNum)] || "";
      inp.addEventListener("input", function () {
        setAnswer(Number(this.getAttribute("data-q")), this.value, "body");
      });
      wrap.appendChild(numEl);
      wrap.appendChild(inp);
      frag.appendChild(wrap);
      lastIdx = re.lastIndex;
    }
    if (lastIdx < String(text || "").length) frag.appendChild(document.createTextNode(text.slice(lastIdx)));
    return frag;
  }

  /* ==============================================================
     CAMBRIDGE B&W ARCHITECTURAL SVG MAP / PLAN RENDERER (XSS-SAFE)
     Matches LISTENING IELTS - TA3.pdf Pages 2 & 4
     ============================================================== */
  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] !== undefined && attrs[k] !== null) el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function renderHatchTicks(parent, dStr, strokeColor, spacing, tickLen) {
    // Use stroke-dasharray cross-tick visual on an overlay path (100% pure SVG, works everywhere without getTotalLength race)
    parent.appendChild(svgEl("path", {
      d: dStr, fill: "none", stroke: strokeColor, "stroke-width": tickLen || 7,
      "stroke-dasharray": "1.6 " + (spacing || 6), "stroke-linecap": "butt"
    }));
  }

  function renderMapSvg(mapSpec, groupItems) {
    var pal = paperPalette();
    var wrap = document.createElement("div");
    wrap.className = "il-map-wrap";

    if (mapSpec.title) {
      var mt = document.createElement("div");
      mt.className = "il-map-title";
      mt.textContent = mapSpec.title;
      wrap.appendChild(mt);
    }

    var vbParts = String(mapSpec.viewBox || "0 0 640 420").trim().split(/\s+/).map(Number);
    var vbW = vbParts[2] || 640;
    var vbH = vbParts[3] || 420;
    var svg = svgEl("svg", {
      viewBox: mapSpec.viewBox || "0 0 640 420",
      class: "il-map-svg",
      role: "img",
      "aria-label": mapSpec.title || "Sơ đồ bản đồ Cambridge"
    });

    // <defs>: monochrome stipple pattern for water (matches PDF ponds/rivers!)
    var patId = "il-stipple-" + Math.random().toString(36).slice(2, 7);
    var defs = svgEl("defs");
    var pat = svgEl("pattern", { id: patId, width: 8, height: 8, patternUnits: "userSpaceOnUse" });
    pat.appendChild(svgEl("rect", { width: 8, height: 8, fill: pal.water }));
    pat.appendChild(svgEl("circle", { cx: 2, cy: 2, r: 0.7, fill: pal.dot }));
    pat.appendChild(svgEl("circle", { cx: 6, cy: 6, r: 0.7, fill: pal.dot }));
    defs.appendChild(pat);
    svg.appendChild(defs);

    // Paper canvas
    svg.appendChild(svgEl("rect", {
      x: 1, y: 1, width: vbW - 2, height: vbH - 2,
      fill: pal.bg, stroke: pal.rule, "stroke-width": 1.2
    }));

    var shapes = Array.isArray(mapSpec.shapes) ? mapSpec.shapes : [];
    function isBgRect(s) {
      if (s.type !== "rect") return false;
      var rw = s.w || s.width || 0, rh = s.h || s.height || 0;
      return (rw >= vbW * 0.75 && rh >= vbH * 0.75) || s.stroke === "none";
    }

    // Layer 0: Full-canvas frames & borderless zone rects (under roads/water/trees)
    shapes.filter(isBgRect).forEach(function (s) {
      var bgFill = s.fill === "stipple" || s.fill === "water" ? ("url(#" + patId + ")")
        : s.fill === "park" ? pal.tree
        : s.fill === "none" ? "none"
        : pal.bg;
      svg.appendChild(svgEl("rect", {
        x: s.x, y: s.y, width: s.w || s.width || 40, height: s.h || s.height || 30,
        rx: s.rx || 0, fill: bgFill, stroke: "none"
      }));
    });

    // Layer 1: Roads (double-line Cambridge streets, butt caps stay inside map border)
    shapes.filter(function (s) { return s.type === "road"; }).forEach(function (s) {
      var w = Number(s.width) || 24;
      svg.appendChild(svgEl("path", { d: s.d, fill: "none", stroke: pal.ink, "stroke-width": w, "stroke-linecap": "butt", "stroke-linejoin": "round" }));
      svg.appendChild(svgEl("path", { d: s.d, fill: "none", stroke: pal.bg, "stroke-width": Math.max(4, w - 3.6), "stroke-linecap": "butt", "stroke-linejoin": "round" }));
    });

    // Layer 2: Water + Islands + Trees
    shapes.filter(function (s) { return s.type === "water"; }).forEach(function (s) {
      if (s.d) {
        svg.appendChild(svgEl("path", { d: s.d, fill: "url(#" + patId + ")", stroke: pal.ink, "stroke-width": 1.3 }));
      } else {
        svg.appendChild(svgEl("ellipse", { cx: s.cx, cy: s.cy, rx: s.rx || s.r || 28, ry: s.ry || s.r || 22, fill: "url(#" + patId + ")", stroke: pal.ink, "stroke-width": 1.3 }));
      }
    });
    shapes.filter(function (s) { return s.type === "island"; }).forEach(function (s) {
      svg.appendChild(svgEl("path", { d: s.d, fill: pal.bg, stroke: pal.ink, "stroke-width": 1.2 }));
    });
    shapes.filter(function (s) { return s.type === "trees"; }).forEach(function (s) {
      (s.points || []).forEach(function (pt) {
        var x = pt[0], y = pt[1], r = pt[2] || 9;
        svg.appendChild(svgEl("circle", { cx: x, cy: y, r: r, fill: pal.tree, stroke: pal.ink, "stroke-width": 1.1, "stroke-dasharray": "3 1.5" }));
      });
    });

    function isBigBuilding(s) {
      return s.type === "building" && (s.w || s.width || 0) >= 240 && (s.h || s.height || 0) >= 150;
    }

    // Layer 2.5: Large container building footprints (floor-plan shells, beneath interior walls)
    shapes.filter(isBigBuilding).forEach(function (s) {
      var bw = s.w || s.width || 64, bh = s.h || s.height || 38;
      svg.appendChild(svgEl("rect", { x: Number(s.x) + 2.5, y: Number(s.y) + 2.5, width: bw, height: bh, rx: s.rx || 1, fill: pal.shadow }));
      svg.appendChild(svgEl("rect", { x: s.x, y: s.y, width: bw, height: bh, rx: s.rx || 1, fill: pal.bg, stroke: pal.ink, "stroke-width": 1.6 }));
    });

    // Layer 3: Generic rects, circles, ellipses, polygons, lines, paths
    shapes.forEach(function (s) {
      if (["road", "water", "island", "trees", "building", "railway", "fence", "footpath"].indexOf(s.type) >= 0) return;
      if (isBgRect(s)) {
        if (s.stroke && s.stroke !== "none") {
          svg.appendChild(svgEl("rect", {
            x: s.x, y: s.y, width: s.w || s.width || 40, height: s.h || s.height || 30,
            rx: s.rx || 0, fill: "none", stroke: pal.ink, "stroke-width": s.strokeWidth || 1.2,
            "stroke-dasharray": s.dash || null
          }));
        }
        return;
      }
      var fLow = String(s.fill || "").toLowerCase();
      var stLow = String(s.stroke || "").toLowerCase();
      var fillVal = s.fill === "stipple" ? ("url(#" + patId + ")")
        : s.fill === "paper" ? pal.bg
        : s.fill === "water" ? ("url(#" + patId + ")")
        : s.fill === "park" ? pal.tree
        : s.fill === "building" ? pal.bg
        : ["#111111", "#0f172a", "#000000", "#222222", "ink"].indexOf(fLow) >= 0 ? pal.ink
        : s.fill === "none" ? "none"
        : pal.bg;
      var strokeVal = s.stroke === "none" ? "none"
        : ["#ffffff", "#fff", "paper"].indexOf(stLow) >= 0 ? pal.bg
        : pal.ink;
      if (s.type === "rect") {
        svg.appendChild(svgEl("rect", { x: s.x, y: s.y, width: s.w || s.width || 40, height: s.h || s.height || 30, rx: s.rx || 0, fill: fillVal, stroke: strokeVal, "stroke-width": s.strokeWidth || 1.3, "stroke-dasharray": s.dash || null }));
      } else if (s.type === "circle") {
        svg.appendChild(svgEl("circle", { cx: s.cx, cy: s.cy, r: s.r, fill: fillVal, stroke: strokeVal, "stroke-width": s.strokeWidth || 1.3 }));
      } else if (s.type === "ellipse") {
        svg.appendChild(svgEl("ellipse", { cx: s.cx, cy: s.cy, rx: s.rx, ry: s.ry, fill: fillVal, stroke: strokeVal, "stroke-width": s.strokeWidth || 1.3 }));
      } else if (s.type === "polygon") {
        svg.appendChild(svgEl("polygon", { points: s.points, fill: fillVal, stroke: strokeVal, "stroke-width": s.strokeWidth || 1.3 }));
      } else if (s.type === "line") {
        svg.appendChild(svgEl("line", { x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2, stroke: strokeVal, "stroke-width": s.strokeWidth || 1.2, "stroke-dasharray": s.dash || null }));
      } else if (s.type === "path") {
        svg.appendChild(svgEl("path", { d: s.d, fill: s.fill === "none" || !s.fill ? "none" : fillVal, stroke: strokeVal, "stroke-width": s.strokeWidth || 1.3, "stroke-dasharray": s.dash || null }));
      }
    });

    // Layer 4: Buildings (crisp ink border + subtle offset shadow like PDF Page 2!)
    shapes.filter(function (s) { return s.type === "building" && !isBigBuilding(s); }).forEach(function (s) {
      if (s.d) {
        svg.appendChild(svgEl("path", { d: s.d, fill: pal.shadow, transform: "translate(3,3)" }));
        svg.appendChild(svgEl("path", { d: s.d, fill: pal.bg, stroke: pal.ink, "stroke-width": 1.6 }));
      } else if (s.points) {
        svg.appendChild(svgEl("polygon", { points: s.points, fill: pal.shadow, transform: "translate(3,3)" }));
        svg.appendChild(svgEl("polygon", { points: s.points, fill: pal.bg, stroke: pal.ink, "stroke-width": 1.6 }));
      } else {
        var bw = s.w || s.width || 64, bh = s.h || s.height || 38;
        svg.appendChild(svgEl("rect", { x: Number(s.x) + 2.5, y: Number(s.y) + 2.5, width: bw, height: bh, rx: s.rx || 1, fill: pal.shadow }));
        svg.appendChild(svgEl("rect", { x: s.x, y: s.y, width: bw, height: bh, rx: s.rx || 1, fill: pal.bg, stroke: pal.ink, "stroke-width": 1.5 }));
      }
    });

    // Layer 5: Railways (parallel track + cross-ties), Fences (hatched), Footpaths (dashed)
    shapes.filter(function (s) { return s.type === "railway"; }).forEach(function (s) {
      svg.appendChild(svgEl("path", { d: s.d, fill: "none", stroke: pal.ink, "stroke-width": 4.2 }));
      svg.appendChild(svgEl("path", { d: s.d, fill: "none", stroke: pal.bg, "stroke-width": 2 }));
      svg.appendChild(svgEl("path", { d: s.d, fill: "none", stroke: pal.ink, "stroke-width": 7, "stroke-dasharray": "1.6 7" }));
    });
    shapes.filter(function (s) { return s.type === "fence"; }).forEach(function (s) {
      renderHatchTicks(svg, s.d, pal.ink, 5, 8);
    });
    shapes.filter(function (s) { return s.type === "footpath"; }).forEach(function (s) {
      svg.appendChild(svgEl("path", { d: s.d, fill: "none", stroke: pal.ink, "stroke-width": 1.4, "stroke-dasharray": "5 4", "stroke-linecap": "round" }));
    });

    // Layer 6: Dashed leader callouts (matches PDF Page 4!)
    (mapSpec.leaders || []).forEach(function (ld) {
      svg.appendChild(svgEl("line", {
        x1: ld.x1, y1: ld.y1, x2: ld.x2, y2: ld.y2,
        stroke: pal.ink, "stroke-width": 1.2, "stroke-dasharray": "3 3"
      }));
    });

    // Layer 7: Multi-line rotated labels with crisp paper halo
    (mapSpec.labels || []).forEach(function (lb) {
      var sz = lb.size || lb.fontSize || 10.5;
      var lines = String(lb.text || "").split("\n");
      var lineH = sz * 1.18;
      var yStart = Number(lb.y) - ((lines.length - 1) * lineH) / 2;
      var tx = svgEl("text", {
        x: lb.x, y: yStart,
        "text-anchor": lb.anchor || "middle",
        "dominant-baseline": "central",
        "font-size": sz,
        "font-weight": lb.bold || lb.fontWeight === "bold" ? "800" : "600",
        "font-family": "Be Vietnam Pro, system-ui, sans-serif",
        fill: pal.ink,
        stroke: pal.bg,
        "stroke-width": 3,
        "paint-order": "stroke"
      });
      if (lb.rotate) tx.setAttribute("transform", "rotate(" + lb.rotate + " " + lb.x + " " + lb.y + ")");
      lines.forEach(function (ln, idx) {
        var sp = svgEl("tspan", { x: lb.x, dy: idx === 0 ? "0" : String(lineH) });
        sp.textContent = ln;
        tx.appendChild(sp);
      });
      svg.appendChild(tx);
    });

    // Layer 8: Compass arrow
    var cPos = mapSpec.compass || { x: vbW - 32, y: 36 };
    var cg = svgEl("g");
    cg.appendChild(svgEl("line", { x1: cPos.x, y1: Number(cPos.y) + 14, x2: cPos.x, y2: Number(cPos.y) - 8, stroke: pal.ink, "stroke-width": 1.6 }));
    cg.appendChild(svgEl("polygon", { points: cPos.x + "," + (Number(cPos.y) - 12) + " " + (Number(cPos.x) - 4) + "," + (Number(cPos.y) - 4) + " " + (Number(cPos.x) + 4) + "," + (Number(cPos.y) - 4), fill: pal.ink }));
    var cn = svgEl("text", { x: cPos.x, y: Number(cPos.y) - 17, "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: pal.ink, "font-family": "Be Vietnam Pro, sans-serif" });
    cn.textContent = "N";
    cg.appendChild(cn);
    svg.appendChild(cg);

    // Layer 9: Legend box (matches PDF Page 2 & Page 4!)
    var leg = Array.isArray(mapSpec.legend) ? mapSpec.legend : [];
    if (leg.length) {
      var lW = 166, rowH = 20, lH = leg.length * rowH + 12;
      var lp = mapSpec.legendPos || "bl";
      var lx = (lp === "br" || lp === "tr") ? (vbW - lW - 10) : 10;
      var ly = (lp === "tl" || lp === "tr") ? 10 : (vbH - lH - 10);
      var lg = svgEl("g");
      lg.appendChild(svgEl("rect", { x: lx, y: ly, width: lW, height: lH, fill: pal.bg, stroke: pal.rule, "stroke-width": 1.2 }));
      leg.forEach(function (it, idx) {
        var cy = ly + 16 + idx * rowH;
        var sx1 = lx + 9, sx2 = lx + 47;
        var kind = it.kind || "footpath";
        if (kind === "railway") {
          var rd = "M " + sx1 + " " + cy + " L " + sx2 + " " + cy;
          lg.appendChild(svgEl("path", { d: rd, fill: "none", stroke: pal.ink, "stroke-width": 3.8 }));
          lg.appendChild(svgEl("path", { d: rd, fill: "none", stroke: pal.bg, "stroke-width": 1.8 }));
          lg.appendChild(svgEl("path", { d: rd, fill: "none", stroke: pal.ink, "stroke-width": 6, "stroke-dasharray": "1.5 6" }));
        } else if (kind === "fence") {
          renderHatchTicks(lg, "M " + sx1 + " " + cy + " L " + sx2 + " " + cy, pal.ink, 4.5, 8);
        } else if (kind === "road") {
          lg.appendChild(svgEl("line", { x1: sx1, y1: cy, x2: sx2, y2: cy, stroke: pal.ink, "stroke-width": 7 }));
          lg.appendChild(svgEl("line", { x1: sx1, y1: cy, x2: sx2, y2: cy, stroke: pal.bg, "stroke-width": 4.2 }));
        } else if (kind === "water") {
          lg.appendChild(svgEl("rect", { x: sx1, y: cy - 5, width: sx2 - sx1, height: 10, fill: "url(#" + patId + ")", stroke: pal.ink, "stroke-width": 1 }));
        } else if (kind === "trees") {
          lg.appendChild(svgEl("circle", { cx: sx1 + 10, cy: cy, r: 5, fill: pal.tree, stroke: pal.ink, "stroke-width": 1 }));
          lg.appendChild(svgEl("circle", { cx: sx1 + 20, cy: cy - 1, r: 5, fill: pal.tree, stroke: pal.ink, "stroke-width": 1 }));
          lg.appendChild(svgEl("circle", { cx: sx1 + 29, cy: cy + 1, r: 4.5, fill: pal.tree, stroke: pal.ink, "stroke-width": 1 }));
        } else if (kind === "wall") {
          lg.appendChild(svgEl("line", { x1: sx1, y1: cy, x2: sx2, y2: cy, stroke: pal.ink, "stroke-width": 3.2 }));
        } else {
          lg.appendChild(svgEl("line", { x1: sx1, y1: cy, x2: sx2, y2: cy, stroke: pal.ink, "stroke-width": 1.4, "stroke-dasharray": "5 3.5" }));
        }
        var lt = svgEl("text", { x: sx2 + 7, y: cy + 1, "dominant-baseline": "central", "font-size": 9.8, "font-weight": 600, fill: pal.ink, "font-family": "Be Vietnam Pro, sans-serif" });
        lt.textContent = it.label || kind;
        lg.appendChild(lt);
      });
      svg.appendChild(lg);
    }

    // Layer 10: Clickable square [A]–[I] boxes (exact PDF style!)
    (mapSpec.pins || []).forEach(function (pin) {
      var pg = svgEl("g", { class: "il-map-pin", role: "button", tabindex: "0", "aria-label": "Chọn vị trí " + pin.key });
      var box = svgEl("rect", {
        x: Number(pin.x) - 13, y: Number(pin.y) - 12, width: 26, height: 24, rx: 1,
        fill: pal.bg, stroke: pal.ink, "stroke-width": 1.6
      });
      var tx = svgEl("text", {
        x: pin.x, y: Number(pin.y) + 1, "text-anchor": "middle", "dominant-baseline": "central",
        "font-size": 12.5, "font-weight": 800, "font-family": "Be Vietnam Pro, sans-serif", fill: pal.ink
      });
      tx.textContent = pin.key;
      pg.appendChild(box);
      pg.appendChild(tx);

      function assignPin() {
        var targetQ = state.focusedMapQ;
        if (!targetQ || !groupItems.some(function (it) { return Number(it.q) === Number(targetQ); })) {
          var nextEmpty = groupItems.find(function (it) { return !String(state.answers[String(it.q)] || "").trim(); });
          targetQ = nextEmpty ? nextEmpty.q : (groupItems[0] ? groupItems[0].q : null);
        }
        if (targetQ) {
          setAnswer(Number(targetQ), pin.key, "svg");
          var sel = document.querySelector('select[data-q="' + targetQ + '"]');
          if (sel) sel.focus();
          var tip = wrap.querySelector(".il-map-tip");
          if (tip) tip.textContent = "Đã điền [" + pin.key + "] vào Câu " + targetQ + " — bấm ô khác hoặc chọn lại ở danh sách bên dưới.";
        }
      }
      pg.addEventListener("click", assignPin);
      pg.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); assignPin(); } });
      svg.appendChild(pg);
    });

    wrap.appendChild(svg);
    var tip = document.createElement("div");
    tip.className = "il-map-tip";
    tip.textContent = "Mẹo: Bấm thẳng vào ô vuông [A]–[" + ((mapSpec.pins || []).slice(-1)[0] || { key: "H" }).key + "] trên sơ đồ để điền nhanh đáp án.";
    wrap.appendChild(tip);
    return wrap;
  }

  function renderPaperGroup(grp, exampleObj) {
    var wrap = document.createElement("section");
    wrap.className = "il-paper-grp";

    var qr = document.createElement("p");
    qr.className = "il-grp-qrange";
    if (grp.type === "mcq_multi") {
      qr.textContent = "Questions " + grp.qStart + "–" + grp.qEnd;
    } else {
      qr.textContent = "Questions " + grp.qStart + "–" + grp.qEnd;
    }
    wrap.appendChild(qr);

    var ins = document.createElement("p");
    ins.className = "il-grp-instr";
    var rawInstr = String(grp.instruction || "");
    if (grp.type === "map") ins.textContent = "Label the map / plan below.";
    else ins.textContent = rawInstr.replace(/Write\s+(ONE|NO MORE).*$/i, "").trim() || rawInstr;
    wrap.appendChild(ins);

    var wlLine = document.createElement("p");
    wlLine.className = "il-grp-wl";
    if (grp.wordLimit && grp.wordLimit !== "LETTER") {
      wlLine.innerHTML = "Write <strong>" + esc(grp.wordLimit) + "</strong> for each answer.";
    } else if (grp.type === "map") {
      var lastPin = ((grp.mapSvg && grp.mapSvg.pins) || []).slice(-1)[0];
      wlLine.innerHTML = "Write the correct letter, <strong>A–" + esc(lastPin ? lastPin.key : "H") + "</strong>, next to Questions " + grp.qStart + "–" + grp.qEnd + ".";
    } else if (grp.type === "matching") {
      var lastOpt = (grp.options || []).slice(-1)[0];
      wlLine.innerHTML = "Write the correct letter, <strong>A–" + esc(lastOpt ? lastOpt.key : "C") + "</strong>, next to Questions " + grp.qStart + "–" + grp.qEnd + ".";
    } else if (grp.type === "mcq_multi") {
      wlLine.innerHTML = "Choose <strong>TWO</strong> letters, <strong>A–E</strong>.";
    } else {
      wlLine.innerHTML = "Choose the correct letter, <strong>A, B or C</strong>.";
    }
    wrap.appendChild(wlLine);

    if (grp.type === "form" || grp.type === "notes" || grp.type === "summary") {
      var box = document.createElement("div");
      box.className = "il-cam-box";
      if (grp.heading) {
        var bt = document.createElement("div");
        bt.className = "il-cam-box-title";
        bt.textContent = grp.heading;
        box.appendChild(bt);
      }
      if (exampleObj) {
        var ex = document.createElement("div");
        ex.className = "il-cam-example";
        ex.innerHTML = "<em>Example</em>" + esc(String(exampleObj.prompt || "").replace(/_+/g, "").trim()) + " <span class=\"il-cam-ex-ans\">" + esc(exampleObj.answer) + "</span>";
        box.appendChild(ex);
      }
      if (grp.type === "form") {
        var fg = document.createElement("div");
        fg.className = "il-form-grid";
        (grp.rows || []).forEach(function (r) {
          var l = document.createElement("div"); l.className = "il-form-lbl"; l.textContent = r.label + ":";
          var v = document.createElement("div"); v.className = "il-form-val"; v.appendChild(renderRichTextWithBlanks(r.text));
          fg.appendChild(l); fg.appendChild(v);
        });
        box.appendChild(fg);
      } else if (grp.type === "notes") {
        var ul = document.createElement("ul"); ul.className = "il-notes-list";
        (grp.bullets || []).forEach(function (b) {
          if (b.section) {
            var sh = document.createElement("li"); sh.className = "il-notes-sec"; sh.textContent = b.section; ul.appendChild(sh);
          }
          if (b.text) {
            var li = document.createElement("li"); li.appendChild(renderRichTextWithBlanks(b.text)); ul.appendChild(li);
          }
          if (Array.isArray(b.sub) && b.sub.length) {
            var subUl = document.createElement("ul"); subUl.className = "il-notes-list";
            b.sub.forEach(function (st) { var sli = document.createElement("li"); sli.appendChild(renderRichTextWithBlanks(st)); subUl.appendChild(sli); });
            ul.appendChild(subUl);
          }
        });
        box.appendChild(ul);
      } else {
        (grp.paragraphs || []).forEach(function (pt) {
          var p = document.createElement("p"); p.className = "il-summary-p"; p.appendChild(renderRichTextWithBlanks(pt)); box.appendChild(p);
        });
      }
      wrap.appendChild(box);
    } else if (grp.type === "table") {
      var tw = document.createElement("div"); tw.className = "il-table-wrap";
      var tb = document.createElement("table"); tb.className = "il-table";
      var thead = document.createElement("thead"), htr = document.createElement("tr");
      (grp.headers || []).forEach(function (h) { var th = document.createElement("th"); th.textContent = h; htr.appendChild(th); });
      thead.appendChild(htr); tb.appendChild(thead);
      var tbody = document.createElement("tbody");
      (grp.rows || []).forEach(function (row) {
        var tr = document.createElement("tr");
        row.forEach(function (cell) { var td = document.createElement("td"); td.appendChild(renderRichTextWithBlanks(String(cell))); tr.appendChild(td); });
        tbody.appendChild(tr);
      });
      tb.appendChild(tbody); tw.appendChild(tb); wrap.appendChild(tw);
    } else if (grp.type === "sentence") {
      var sl = document.createElement("div"); sl.className = "il-sent-list";
      (grp.items || []).forEach(function (it) { var d = document.createElement("div"); d.appendChild(renderRichTextWithBlanks(it.text)); sl.appendChild(d); });
      wrap.appendChild(sl);
    } else if (grp.type === "flowchart") {
      var fc = document.createElement("div"); fc.className = "il-flow";
      (grp.steps || []).forEach(function (st, idx) {
        var box2 = document.createElement("div"); box2.className = "il-flow-step";
        if (st.label) { var lb = document.createElement("span"); lb.className = "il-flow-lbl"; lb.textContent = st.label + ":"; box2.appendChild(lb); }
        box2.appendChild(renderRichTextWithBlanks(st.text));
        fc.appendChild(box2);
        if (idx < grp.steps.length - 1) { var arr = document.createElement("div"); arr.className = "il-flow-arrow"; arr.textContent = "↓"; fc.appendChild(arr); }
      });
      wrap.appendChild(fc);
    } else if (grp.type === "map" || grp.type === "matching") {
      var optKeys = [];
      var items = grp.items || [];
      if (grp.type === "map" && grp.mapSvg) {
        wrap.appendChild(renderMapSvg(grp.mapSvg, items));
        optKeys = (grp.mapSvg.pins || []).map(function (p) { return p.key; });
      } else {
        var obox = document.createElement("div");
        obox.className = "il-cam-optbox";
        (grp.options || []).forEach(function (o) {
          optKeys.push(o.key);
          var orow = document.createElement("div"); orow.className = "il-cam-optrow";
          var ok = document.createElement("strong"); ok.textContent = o.key;
          var ot = document.createElement("span"); ot.textContent = o.text || o.label || "";
          orow.appendChild(ok); orow.appendChild(ot); obox.appendChild(orow);
        });
        wrap.appendChild(obox);
      }
      if (grp.heading && grp.type === "matching") {
        var mh = document.createElement("div");
        mh.style.fontWeight = "800"; mh.style.fontSize = "0.9rem"; mh.style.marginBottom = "0.35rem";
        mh.textContent = grp.heading;
        wrap.appendChild(mh);
      }
      var mlist = document.createElement("div"); mlist.className = "il-cam-match-list";
      items.forEach(function (it) {
        var row = document.createElement("div"); row.className = "il-cam-match-row";
        var left = document.createElement("div"); left.className = "il-cam-match-left";
        var num = document.createElement("span"); num.className = "il-qnum-dot"; num.textContent = String(it.q);
        var txt = document.createElement("span"); txt.textContent = it.text || it.prompt || "";
        left.appendChild(num); left.appendChild(txt);
        var dots = document.createElement("span"); dots.className = "il-cam-dots";
        var sel = document.createElement("select");
        sel.className = "il-match-sel";
        sel.setAttribute("data-q", String(it.q));
        sel.setAttribute("aria-label", "Câu " + it.q);
        var blank = document.createElement("option"); blank.value = ""; blank.textContent = "—"; sel.appendChild(blank);
        optKeys.forEach(function (k) {
          var op = document.createElement("option"); op.value = k; op.textContent = k;
          if (String(state.answers[String(it.q)] || "").toUpperCase() === k) op.selected = true;
          sel.appendChild(op);
        });
        sel.addEventListener("focus", function () { if (grp.type === "map") state.focusedMapQ = Number(it.q); });
        sel.addEventListener("change", function () { setAnswer(Number(this.getAttribute("data-q")), this.value, "body"); });
        row.appendChild(left); row.appendChild(dots); row.appendChild(sel);
        mlist.appendChild(row);
      });
      wrap.appendChild(mlist);
    } else if (grp.type === "mcq_single") {
      (grp.items || []).forEach(function (it) {
        var blk = document.createElement("div"); blk.className = "il-mcq-item";
        var pr = document.createElement("div"); pr.className = "il-mcq-prompt";
        pr.textContent = it.q + "  " + it.prompt;
        blk.appendChild(pr);
        var opts = document.createElement("div"); opts.className = "il-mcq-opts";
        (it.options || []).forEach(function (o) {
          var lbl = document.createElement("label");
          var picked = String(state.answers[String(it.q)] || "").toUpperCase() === o.key;
          lbl.className = "il-mcq-opt" + (picked ? " is-picked" : "");
          var radio = document.createElement("input");
          radio.type = "radio"; radio.name = "il-q-" + it.q; radio.value = o.key; radio.checked = picked;
          radio.addEventListener("change", function () {
            setAnswer(it.q, o.key, "body");
            opts.querySelectorAll(".il-mcq-opt").forEach(function (el) { el.classList.remove("is-picked"); });
            lbl.classList.add("is-picked");
          });
          var kt = document.createElement("span"); kt.className = "il-mcq-key"; kt.textContent = o.key;
          lbl.appendChild(radio); lbl.appendChild(kt); lbl.appendChild(document.createTextNode(o.text || o.label || ""));
          opts.appendChild(lbl);
        });
        blk.appendChild(opts); wrap.appendChild(blk);
      });
    } else if (grp.type === "mcq_multi") {
      (grp.items || []).forEach(function (it) {
        var qs = it.qs || [];
        var blk = document.createElement("div"); blk.className = "il-mcq-item";
        blk.setAttribute("data-pair-id", qs.join("-"));
        var pr = document.createElement("div"); pr.className = "il-mcq-prompt";
        pr.textContent = it.prompt + " (Câu " + qs.join(" & ") + " — chọn 2)";
        blk.appendChild(pr);
        var opts = document.createElement("div"); opts.className = "il-mcq-opts";
        var pickedList = getMultiPairKeys(qs);
        (it.options || []).forEach(function (o) {
          var lbl = document.createElement("label");
          var isOn = pickedList.indexOf(o.key) >= 0;
          lbl.className = "il-mcq-opt" + (isOn ? " is-picked" : "");
          var cb = document.createElement("input");
          cb.type = "checkbox"; cb.value = o.key; cb.checked = isOn;
          cb.addEventListener("change", function () {
            var cur = getMultiPairKeys(qs);
            if (cb.checked) {
              if (cur.length >= 2) { cb.checked = false; return; }
              if (cur.indexOf(o.key) < 0) cur.push(o.key);
            } else {
              cur = cur.filter(function (x) { return x !== o.key; });
            }
            qs.forEach(function (qnNum, idx) { setAnswer(qnNum, cur[idx] || "", "body"); });
            opts.querySelectorAll(".il-mcq-opt").forEach(function (el) {
              var box = el.querySelector("input");
              el.classList.toggle("is-picked", Boolean(box && box.checked));
            });
          });
          var kt = document.createElement("span"); kt.className = "il-mcq-key"; kt.textContent = o.key;
          lbl.appendChild(cb); lbl.appendChild(kt); lbl.appendChild(document.createTextNode(o.text || o.label || ""));
          opts.appendChild(lbl);
        });
        blk.appendChild(opts); wrap.appendChild(blk);
      });
    }
    return wrap;
  }

  function renderAnswerTable(exam) {
    var limit = maxQ();
    var cap = document.createElement("div");
    cap.className = "il-ans-table-caption";
    cap.textContent = "Write your answers in the table provided below:";
    var wrap = document.createElement("div");
    wrap.className = "il-ans-table-wrap";
    var tb = document.createElement("table");
    tb.className = "il-ans-table";
    var tbody = document.createElement("tbody");
    var rows = limit / 5;
    for (var r = 0; r < rows; r++) {
      var tr = document.createElement("tr");
      for (var c = 0; c < 5; c++) {
        var qNum = r * 5 + c + 1;
        var qSec = String(Math.floor((qNum - 1) / 10) + 1);
        var td = document.createElement("td");
        if (state.view === "test" && state.activeSec === qSec) td.className = "is-active-sec";
        var num = document.createElement("span");
        num.className = "il-cell-num";
        num.textContent = qNum + ".";
        (function (targetQ, targetSec) {
          num.addEventListener("click", function () {
            if (state.activeSec !== targetSec) { state.activeSec = targetSec; render(); }
            setTimeout(function () {
              var el = document.querySelector('[data-q="' + targetQ + '"]');
              if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); if (el.focus) el.focus(); }
            }, 60);
          });
        })(qNum, qSec);
        var inp = document.createElement("input");
        inp.type = "text";
        inp.className = "il-cell-inp";
        inp.setAttribute("data-cell-q", String(qNum));
        inp.setAttribute("aria-label", "Ô đáp án câu " + qNum);
        inp.value = state.answers[String(qNum)] || "";
        (function (targetQ) {
          inp.addEventListener("input", function () {
            setAnswer(targetQ, this.value, "cell");
          });
        })(qNum);
        td.appendChild(num);
        td.appendChild(inp);
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    tb.appendChild(tbody);
    wrap.appendChild(tb);
    var frag = document.createDocumentFragment();
    frag.appendChild(cap);
    frag.appendChild(wrap);
    return frag;
  }

  function renderTranscript(sec) {
    var box = document.createElement("div");
    box.className = "il-transcript";
    (sec.transcript || []).forEach(function (t) {
      if (t.divider) {
        var dv = document.createElement("div"); dv.className = "il-ts-div"; dv.textContent = t.divider; box.appendChild(dv); return;
      }
      var p = document.createElement("div"); p.className = "il-ts-turn";
      var spk = document.createElement("span"); spk.className = "il-ts-spk"; spk.textContent = t.speaker + ":"; p.appendChild(spk);
      var txt = String(t.text || ""), re = /\[Q(\d{1,2})\]/g, last = 0, m;
      while ((m = re.exec(txt)) !== null) {
        if (m.index > last) p.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var tag = document.createElement("span"); tag.className = "il-qtag"; tag.textContent = "Q" + m[1]; p.appendChild(tag);
        last = re.lastIndex;
      }
      if (last < txt.length) p.appendChild(document.createTextNode(txt.slice(last)));
      box.appendChild(p);
    });
    return box;
  }

  function renderFormatSwitcher() {
    var bar = document.createElement("div");
    bar.className = "il-fmt-bar";
    var lbl = document.createElement("span");
    lbl.className = "il-fmt-lbl";
    lbl.textContent = "Dạng đề:";
    bar.appendChild(lbl);
    [
      { id: "ta3", text: "📘 Chuẩn Tiếng Anh 3 (20 câu · S1–S2 + Bản đồ)" },
      { id: "full", text: "🎓 Full IELTS (40 câu · S1–S4)" }
    ].forEach(function (f) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "il-fmt-btn" + (state.format === f.id ? " active" : "");
      b.setAttribute("data-format-btn", f.id);
      b.textContent = f.text;
      b.addEventListener("click", function () {
        if (state.format === f.id) return;
        state.format = f.id;
        saveFormat(f.id);
        if (state.format === "ta3" && Number(state.activeSec) > 2) state.activeSec = "2";
        render();
      });
      bar.appendChild(b);
    });
    return bar;
  }

  function renderTopbar(inTest) {
    var api = pw();
    var unlocked = api ? api.isUnlocked() : false;
    var isStaff = api && (api.isAdminReal() || api.isCtvReal());
    var bar = document.createElement("header");
    bar.className = "il-topbar";

    var brand = document.createElement("div");
    brand.className = "il-brand";
    brand.innerHTML =
      '<div class="il-logo" aria-hidden="true">🎧</div>' +
      '<div><h1>IELTS Listening Actual Tests</h1><small>10 Đề Độc Lập · 10/10 Bản đồ Cambridge · 40 MP3</small></div>';
    bar.appendChild(brand);

    var acts = document.createElement("div");
    acts.className = "il-top-actions";
    if (inTest) {
      var backBtn = document.createElement("button");
      backBtn.type = "button"; backBtn.className = "il-btn sm";
      backBtn.textContent = "← Danh sách 10 đề";
      backBtn.addEventListener("click", function () { stopTransferTimer(); state.view = "list"; state.currentExam = null; render(); });
      acts.appendChild(backBtn);
    } else {
      var home = document.createElement("a"); home.className = "il-btn sm"; home.href = "../"; home.textContent = "← Trang chủ LMS"; acts.appendChild(home);
    }

    if (isStaff && api) {
      var sim = document.createElement("button");
      sim.type = "button"; sim.className = "il-btn sm" + (api.isSimulateFree() ? " active" : "");
      sim.textContent = api.isSimulateFree() ? "👁 Đang xem như Học thử" : "👁 Xem thử khóa";
      sim.addEventListener("click", function () { api.setSimulateFree(!api.isSimulateFree()); });
      acts.appendChild(sim);
    }

    var themeBtn = document.createElement("button");
    themeBtn.type = "button"; themeBtn.className = "il-btn sm lms-theme-btn";
    themeBtn.setAttribute("data-lms-theme-toggle", ""); themeBtn.setAttribute("data-compact", "");
    themeBtn.textContent = isDark() ? "☀️ Sáng" : "🌙 Tối";
    themeBtn.addEventListener("click", function () {
      if (window.LMSTheme && typeof window.LMSTheme.toggle === "function") window.LMSTheme.toggle();
      else {
        var next = isDark() ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("lms_ndt_theme_v1", next); } catch (_e) {}
      }
      themeBtn.textContent = isDark() ? "☀️ Sáng" : "🌙 Tối";
    });
    acts.appendChild(themeBtn);

    var vipBtn = document.createElement("button");
    vipBtn.type = "button";
    if (unlocked) { vipBtn.className = "il-btn sm teal"; vipBtn.textContent = "✓ Đã mở Full 10 đề"; }
    else { vipBtn.className = "il-btn sm amber"; vipBtn.textContent = "🔓 Mở Full " + getPriceLabel(); vipBtn.addEventListener("click", function () { if (api) api.openUpgradeModal(); }); }
    acts.appendChild(vipBtn);
    bar.appendChild(acts);
    return bar;
  }

  function renderListView(root) {
    root.appendChild(renderTopbar(false));
    var tests = MANIFEST.tests || [];
    var att = state.store.attempts || {};
    var doneCount = 0, bestBand = 0, bestTa3 = 0, unlockedCount = 0, mapTotal = 0;
    tests.forEach(function (t) {
      if (canAccessTest(t.num)) unlockedCount += 1;
      if (t.hasMap) mapTotal += 1;
      var a = att[t.id];
      if (a && (a.count > 0 || a.ta3Count > 0)) {
        doneCount += 1;
        if ((a.bestBand || 0) > bestBand) bestBand = a.bestBand;
        if ((a.bestTa3Raw || 0) > bestTa3) bestTa3 = a.bestTa3Raw;
      }
    });

    var hero = document.createElement("section");
    hero.className = "il-hero";
    hero.innerHTML =
      '<span class="il-kicker">CHUẨN GIẤY THI CAMBRIDGE ENGLISH 3 · 0% TRÙNG LẶP</span>' +
      '<h2>Luyện 10 Đề IELTS Listening (Có Bản Đồ Trên Cả 10/10 Đề)</h2>' +
      '<p>Thiết kế giống hệt đề thi giấy chuẩn Cambridge English 3: khung <strong>Marks</strong>, <strong>bảng điền đáp án 2 chiều</strong>, Form/Notes đóng khung có <em>Example</em> và <strong>10/10 bản đồ kiến trúc đen trắng kèm Legend &amp; ô vuông [A]–[I]</strong>. Toàn bộ 40 MP3 giữ giọng giám khảo <code>' + esc(MANIFEST.narratorVoice || "en-GB-SoniaNeural") + '</code> đúng nhịp lặng. <strong>Miễn phí Test 1</strong>; mở Full Tests 2–10 chỉ <strong>' + esc(getPriceLabel()) + ' trọn đời</strong>.</p>' +
      '<div class="il-kpi-grid">' +
        '<div class="il-kpi"><div class="il-kpi-val">' + unlockedCount + '/' + tests.length + '</div><div class="il-kpi-lbl">Đề đã mở khóa</div></div>' +
        '<div class="il-kpi"><div class="il-kpi-val">' + mapTotal + '/' + tests.length + '</div><div class="il-kpi-lbl">Bản đồ / Plan SVG</div></div>' +
        '<div class="il-kpi"><div class="il-kpi-val">' + (state.format === "ta3" ? (bestTa3 ? bestTa3 + "/20" : "—") : (bestBand ? bestBand.toFixed(1) : "—")) + '</div><div class="il-kpi-lbl">' + (state.format === "ta3" ? "Điểm TA3 cao nhất" : "Band cao nhất") + '</div></div>' +
        '<div class="il-kpi"><div class="il-kpi-val">40 MP3</div><div class="il-kpi-lbl">400 câu hỏi · 2 chế độ</div></div>' +
      '</div>';
    root.appendChild(hero);
    root.appendChild(renderFormatSwitcher());

    var frow = document.createElement("div"); frow.className = "il-filter-row";
    var tabs = document.createElement("div"); tabs.className = "il-filter-tabs";
    [
      { id: "all", label: "Tất cả (" + tests.length + ")" },
      { id: "free", label: "Miễn phí (1)" },
      { id: "map", label: "Có bản đồ (" + mapTotal + ")" },
      { id: "done", label: "Đã làm (" + doneCount + ")" }
    ].forEach(function (f) {
      var b = document.createElement("button"); b.type = "button";
      b.className = "il-btn sm" + (state.filter === f.id ? " active" : "");
      b.textContent = f.label;
      b.addEventListener("click", function () { state.filter = f.id; render(); });
      tabs.appendChild(b);
    });
    frow.appendChild(tabs);
    root.appendChild(frow);

    var filtered = tests.filter(function (t) {
      if (state.filter === "free") return t.free;
      if (state.filter === "map") return t.hasMap;
      if (state.filter === "done") return Boolean(att[t.id] && (att[t.id].count > 0 || att[t.id].ta3Count > 0));
      return true;
    });

    var grid = document.createElement("div"); grid.className = "il-grid";
    filtered.forEach(function (t) {
      var ok = canAccessTest(t.num);
      var a = att[t.id];
      var card = document.createElement("article"); card.className = "il-card";
      var head = document.createElement("div"); head.className = "il-card-head";
      head.innerHTML =
        '<div><span class="il-card-num">TEST ' + String(t.num).padStart(2, "0") + ' · ' + (state.format === "ta3" ? "20 CÂU (TA3)" : "40 CÂU (FULL)") + ' · ' + t.voicesCount + ' GIỌNG</span>' +
        '<h3>' + esc(t.title) + '</h3></div>';
      var bdg = document.createElement("span");
      bdg.className = "il-badge " + (t.free ? "free" : (ok ? "vip" : "lock"));
      bdg.textContent = t.free ? "MIỄN PHÍ" : (ok ? "ĐÃ MỞ" : "🔒 VIP");
      head.appendChild(bdg);
      card.appendChild(head);

      var sl = document.createElement("ul"); sl.className = "il-sec-list";
      (t.sections || []).slice(0, state.format === "ta3" ? 2 : 4).forEach(function (s) {
        var li = document.createElement("li"); li.innerHTML = "<strong>S" + s.num + "</strong>" + esc(s.title); sl.appendChild(li);
      });
      card.appendChild(sl);

      var chips = document.createElement("div"); chips.className = "il-chip-row";
      (t.types || []).slice(0, 6).forEach(function (tp) {
        var c = document.createElement("span");
        c.className = tp === "map" ? "il-badge map" : "il-chip";
        c.textContent = TYPE_LABELS[tp] || tp;
        chips.appendChild(c);
      });
      card.appendChild(chips);

      var foot = document.createElement("div"); foot.className = "il-card-foot";
      var scoreSpan = document.createElement("span");
      if (state.format === "ta3" && a && a.ta3Count > 0) {
        scoreSpan.className = "il-badge score";
        scoreSpan.textContent = "TA3: " + a.bestTa3Raw + "/20 (" + Number(a.bestTa3Ten).toFixed(1) + "đ)";
      } else if (a && a.count > 0) {
        scoreSpan.className = "il-badge score";
        scoreSpan.textContent = a.bestRaw + "/40 · Band " + Number(a.bestBand).toFixed(1);
      } else {
        scoreSpan.style.fontSize = "0.75rem"; scoreSpan.style.color = "var(--il-muted)"; scoreSpan.textContent = "Chưa làm bài";
      }
      var actBtn = document.createElement("button");
      actBtn.type = "button"; actBtn.className = "il-btn sm " + (ok ? "primary" : "amber");
      actBtn.textContent = ok ? "Mở giấy thi →" : ("Mở khóa " + getPriceLabel());
      actBtn.addEventListener("click", function () { openTest(t.id); });
      foot.appendChild(scoreSpan); foot.appendChild(actBtn);
      card.appendChild(foot);
      grid.appendChild(card);
    });
    root.appendChild(grid);
  }

  function renderTestView(root) {
    root.appendChild(renderTopbar(true));
    if (state.loadingExam) {
      var ld = document.createElement("div"); ld.className = "il-loading"; ld.textContent = "Đang tải giấy thi và audio..."; root.appendChild(ld); return;
    }
    if (state.loadError || !state.currentExam) {
      var er = document.createElement("div"); er.className = "il-banner err"; er.textContent = state.loadError || "Không tìm thấy đề thi."; root.appendChild(er); return;
    }

    var exam = state.currentExam;
    var secs = secKeys();
    if (secs.indexOf(state.activeSec) < 0) state.activeSec = "1";
    var sk = state.activeSec;
    var sec = exam.sections[sk];
    var secTiming = (TIMINGS[exam.id] && TIMINGS[exam.id][sk]) || {};
    var cues = secTiming.cues || {};

    root.appendChild(renderFormatSwitcher());

    // Sticky Audio Player
    var sp = document.createElement("div"); sp.className = "il-sticky-player";
    var pt = document.createElement("div"); pt.className = "il-player-top";
    var secTabs = document.createElement("div"); secTabs.className = "il-sec-tabs";
    secs.forEach(function (k) {
      var sq = (Number(k) - 1) * 10 + 1, doneInSec = 0;
      for (var q = sq; q <= sq + 9; q++) if (String(state.answers[String(q)] || "").trim()) doneInSec += 1;
      var b = document.createElement("button"); b.type = "button";
      b.className = "il-btn xs" + (sk === k ? " active" : "");
      b.textContent = "S" + k + " (" + doneInSec + "/10)";
      b.addEventListener("click", function () { state.activeSec = k; render(); window.scrollTo({ top: 0, behavior: "smooth" }); });
      secTabs.appendChild(b);
    });
    pt.appendChild(secTabs);

    var modeWrap = document.createElement("div");
    modeWrap.style.display = "flex"; modeWrap.style.gap = "0.35rem"; modeWrap.style.alignItems = "center"; modeWrap.style.flexWrap = "wrap";
    var cnt = document.createElement("span"); cnt.id = "il-answered-cnt"; cnt.className = "il-badge score";
    cnt.textContent = countAnswered() + "/" + maxQ() + " câu";
    modeWrap.appendChild(cnt);

    if (state.transferLeftSec > 0) {
      var tm = document.createElement("span"); tm.id = "il-transfer-timer"; tm.className = "il-timer";
      tm.textContent = "⏳ Transfer: " + Math.floor(state.transferLeftSec / 60) + ":" + String(state.transferLeftSec % 60).padStart(2, "0");
      modeWrap.appendChild(tm);
    }

    var mBtn = document.createElement("button"); mBtn.type = "button";
    mBtn.className = "il-btn xs" + (state.mode === "exam" ? " amber" : "");
    mBtn.textContent = state.mode === "exam" ? "🎯 Thi thật (1 lần)" : "🛠 Luyện tập";
    mBtn.addEventListener("click", function () {
      state.mode = state.mode === "exam" ? "practice" : "exam";
      if (state.mode === "exam") state.showTranscript = false;
      render();
    });
    modeWrap.appendChild(mBtn);

    var subBtn = document.createElement("button"); subBtn.type = "button";
    subBtn.className = "il-btn xs primary";
    subBtn.textContent = state.format === "ta3" ? "✓ Nộp & Chấm /20" : "✓ Nộp & Chấm Band";
    subBtn.addEventListener("click", gradeCurrentExam);
    modeWrap.appendChild(subBtn);
    pt.appendChild(modeWrap);
    sp.appendChild(pt);

    var ab = document.createElement("div"); ab.className = "il-audio-bar";
    var audio = document.createElement("audio");
    audio.controls = true; audio.preload = "metadata"; audio.src = sec.audioFile; audio.playbackRate = state.playbackRate;
    if (state.mode === "exam") {
      audio.setAttribute("controlsList", "noplaybackrate nodownload");
      audio.addEventListener("seeking", function () {
        var maxAllowed = state.examPlayedMax[sk] || 0;
        if (audio.currentTime > maxAllowed + 1.5 || audio.currentTime < maxAllowed - 1.5) audio.currentTime = maxAllowed;
      });
      audio.addEventListener("timeupdate", function () {
        if (!audio.seeking && audio.currentTime > (state.examPlayedMax[sk] || 0)) state.examPlayedMax[sk] = audio.currentTime;
      });
      audio.addEventListener("ended", function () {
        state.examEnded[sk] = true;
        if (Number(sk) < secs.length) { state.activeSec = String(Number(sk) + 1); render(); }
        else { startTransferTimer(); render(); }
      });
    } else {
      audio.setAttribute("controlsList", "nodownload");
    }
    ab.appendChild(audio);
    sp.appendChild(ab);

    if (state.mode === "practice") {
      var cr = document.createElement("div"); cr.className = "il-cue-row";
      [0.85, 1.0, 1.15, 1.25].forEach(function (spd) {
        var sb = document.createElement("button"); sb.type = "button";
        sb.className = "il-btn xs" + (state.playbackRate === spd ? " active" : "");
        sb.textContent = spd + "x";
        sb.addEventListener("click", function () {
          state.playbackRate = spd; audio.playbackRate = spd;
          cr.querySelectorAll("[data-spd]").forEach(function (el) { el.classList.remove("active"); });
          sb.classList.add("active");
        });
        sb.setAttribute("data-spd", String(spd));
        cr.appendChild(sb);
      });
      Object.keys(cues).forEach(function (lbl) {
        var cb = document.createElement("button"); cb.type = "button"; cb.className = "il-btn xs";
        cb.textContent = "⏩ " + (lbl === "exampleStart" ? "Example" : lbl === "partAStart" ? "Part A" : "Part B");
        cb.addEventListener("click", function () { audio.currentTime = Number(cues[lbl]) || 0; audio.play().catch(function () {}); });
        cr.appendChild(cb);
      });
      var tsBtn = document.createElement("button"); tsBtn.type = "button";
      tsBtn.className = "il-btn xs" + (state.showTranscript ? " active" : "");
      tsBtn.textContent = state.showTranscript ? "Ẩn Tapescript" : "📜 Tapescript";
      tsBtn.addEventListener("click", function () { state.showTranscript = !state.showTranscript; render(); });
      cr.appendChild(tsBtn);
      sp.appendChild(cr);
    }
    root.appendChild(sp);

    // AUTHENTIC CAMBRIDGE PAPER SHEET
    var paper = document.createElement("article");
    paper.className = "il-paper";

    var pTop = document.createElement("div"); pTop.className = "il-paper-top";
    var pLeft = document.createElement("div");
    var pTitle = document.createElement("h2");
    pTitle.className = "il-paper-title";
    pTitle.textContent = state.format === "ta3"
      ? ("IELTS LISTENING TEST " + exam.num + " ( ENGLISH 3 )")
      : ("IELTS LISTENING TEST " + exam.num);
    pLeft.appendChild(pTitle);

    var rName = document.createElement("div"); rName.className = "il-cand-row";
    rName.innerHTML = '<span>Full name:</span>';
    var iName = document.createElement("input"); iName.type = "text"; iName.className = "il-cand-inp";
    iName.value = state.candidate.name; iName.placeholder = "Nhập họ và tên...";
    iName.addEventListener("input", function () { state.candidate.name = this.value; saveCandidate(state.candidate); });
    rName.appendChild(iName); pLeft.appendChild(rName);

    var rCls = document.createElement("div"); rCls.className = "il-cand-row";
    rCls.innerHTML = '<span>Class:</span>';
    var iCls = document.createElement("input"); iCls.type = "text"; iCls.className = "il-cand-inp";
    iCls.value = state.candidate.cls; iCls.placeholder = "VD: K68-DL1...";
    iCls.addEventListener("input", function () { state.candidate.cls = this.value; saveCandidate(state.candidate); });
    rCls.appendChild(iCls); pLeft.appendChild(rCls);

    var marks = document.createElement("div"); marks.className = "il-marks-box";
    marks.innerHTML = '<div class="il-marks-lbl">Marks</div><div class="il-marks-val">— / ' + maxQ() + '</div><div class="il-marks-sub">' + (state.format === "ta3" ? "TA3 · 20 câu" : "Full · 40 câu") + '</div>';
    pTop.appendChild(pLeft); pTop.appendChild(marks);
    paper.appendChild(pTop);

    paper.appendChild(renderAnswerTable(exam));

    var sHead = document.createElement("div"); sHead.className = "il-paper-sec-head";
    var sqStart = (sec.num - 1) * 10 + 1;
    sHead.innerHTML = '<span class="il-paper-sec-title">SECTION ' + sec.num + '</span><span class="il-paper-sec-range">Questions ' + sqStart + '–' + (sqStart + 9) + '</span>';
    paper.appendChild(sHead);

    var sCtx = document.createElement("p"); sCtx.className = "il-paper-sec-ctx";
    sCtx.textContent = sec.title + " — " + sec.contextIntro;
    paper.appendChild(sCtx);

    (sec.groups || []).forEach(function (grp, idx) {
      var exObj = (sec.num === 1 && idx === 0 && sec.example) ? sec.example : null;
      paper.appendChild(renderPaperGroup(grp, exObj));
    });

    if (state.mode === "practice" && state.showTranscript) {
      paper.appendChild(renderTranscript(sec));
    }

    root.appendChild(paper);
  }

  function renderResultView(root) {
    var exam = state.currentExam;
    var res = state.lastResult;
    if (!exam || !res) { state.view = "list"; render(); return; }
    root.appendChild(renderTopbar(true));

    var hero = document.createElement("section"); hero.className = "il-res-hero";
    if (res.isTa3) {
      hero.innerHTML =
        '<div><div style="font-size:0.74rem;color:var(--il-muted);font-weight:700;">ĐIỂM HỆ 10 (TA3)</div><div class="il-band-big">' + res.scoreTen.toFixed(1) + '</div></div>' +
        '<div><div style="font-size:0.74rem;color:var(--il-muted);font-weight:700;">ĐÚNG / TỔNG</div><div class="il-kpi-val" style="font-size:1.65rem;">' + res.totalRight + ' / 20</div><div class="il-kpi-lbl">Quy đổi IELTS: Band ~' + res.band.toFixed(1) + '</div></div>' +
        '<div><div style="font-size:0.74rem;color:var(--il-muted);font-weight:700;">CHI TIẾT 2 SECTION</div><div style="font-family:var(--il-mono);font-size:0.86rem;font-weight:700;margin-top:4px;">S1: ' + res.secScores["1"] + '/10<br>S2 (Bản đồ): ' + res.secScores["2"] + '/10</div></div>';
    } else {
      hero.innerHTML =
        '<div><div style="font-size:0.74rem;color:var(--il-muted);font-weight:700;">BAND IELTS DỰ KIẾN</div><div class="il-band-big">' + res.band.toFixed(1) + '</div></div>' +
        '<div><div style="font-size:0.74rem;color:var(--il-muted);font-weight:700;">ĐIỂM THÔ</div><div class="il-kpi-val" style="font-size:1.65rem;">' + res.totalRight + ' / 40</div><div class="il-kpi-lbl">' + esc(exam.title) + '</div></div>' +
        '<div><div style="font-size:0.74rem;color:var(--il-muted);font-weight:700;">CHI TIẾT 4 SECTION</div><div style="font-family:var(--il-mono);font-size:0.85rem;font-weight:700;margin-top:4px;">S1: ' + res.secScores["1"] + '/10 · S2: ' + res.secScores["2"] + '/10<br>S3: ' + res.secScores["3"] + '/10 · S4: ' + res.secScores["4"] + '/10</div></div>';
    }
    var acts = document.createElement("div"); acts.style.display = "flex"; acts.style.gap = "0.45rem"; acts.style.flexWrap = "wrap";
    var retry = document.createElement("button"); retry.type = "button"; retry.className = "il-btn sm primary";
    retry.textContent = "↻ Làm lại đề này";
    retry.addEventListener("click", function () {
      state.answers = {}; state.store.drafts[exam.id] = {}; saveStore();
      state.view = "test"; state.activeSec = "1"; state.mode = "practice"; state.showTranscript = false; render();
    });
    acts.appendChild(retry); hero.appendChild(acts);
    root.appendChild(hero);

    if (!res.isTa3) {
      var tier = res.totalRight <= 11 ? 0 : res.totalRight <= 27 ? 1 : 2;
      var tg = document.createElement("div"); tg.className = "il-tier-grid";
      tg.innerHTML =
        '<div class="il-tier' + (tier === 0 ? " active" : "") + '"><strong>0–11 câu (Band 0–4.0)</strong><br>Cần củng cố nghe bắt từ khóa, số điện thoại, đánh vần &amp; giới hạn từ.</div>' +
        '<div class="il-tier' + (tier === 1 ? " active" : "") + '"><strong>12–27 câu (Band 4.5–6.5)</strong><br>Đã nắm mạch chính; chú ý bẫy tự sửa, bản đồ &amp; Pick-Two.</div>' +
        '<div class="il-tier' + (tier === 2 ? " active" : "") + '"><strong>28–40 câu (Band 6.5–9.0)</strong><br>Làm chủ tốt S3–S4 học thuật; giữ chính tả &amp; số ít/nhiều chuẩn.</div>';
      root.appendChild(tg);
    }

    (res.isTa3 ? ["1", "2"] : ["1", "2", "3", "4"]).forEach(function (sk) {
      var sec = exam.sections[sk];
      var grp = document.createElement("section"); grp.className = "il-res-group";
      var hd = document.createElement("h3"); hd.style.margin = "0 0 0.5rem"; hd.style.fontFamily = "var(--il-head)";
      hd.textContent = "Section " + sk + ": " + sec.title + " (" + res.secScores[sk] + "/10)";
      grp.appendChild(hd);
      var sq = (Number(sk) - 1) * 10 + 1;
      for (var q = sq; q <= sq + 9; q++) {
        var item = res.results[String(q)];
        if (!item) continue;
        var row = document.createElement("div"); row.className = "il-expl-row";
        row.innerHTML =
          '<span class="il-pill-q ' + (item.ok ? "right" : "wrong") + '">' + q + '</span>' +
          '<strong>Bạn chọn:</strong> ' + esc(item.user || "(trống)") +
          ' · <strong>Đáp án:</strong> <span style="color:var(--il-ok);font-weight:800;">' + esc(item.expected) + '</span>' +
          (item.explanation ? '<div style="margin-top:3px;color:var(--il-muted);padding-left:34px;">' + esc(item.explanation) + '</div>' : '');
        grp.appendChild(row);
      }
      var det = document.createElement("details"); det.style.marginTop = "0.6rem";
      var sum = document.createElement("summary"); sum.style.cursor = "pointer"; sum.style.fontWeight = "700"; sum.style.fontSize = "0.84rem";
      sum.textContent = "📜 Xem Tapescript có nhãn [Q" + sq + "–Q" + (sq + 9) + "]";
      det.appendChild(sum); det.appendChild(renderTranscript(sec));
      grp.appendChild(det);
      root.appendChild(grp);
    });
  }

  function render() {
    var root = document.getElementById("il-root");
    if (!root) return;
    root.innerHTML = "";
    var main = document.createElement("main"); main.id = "il-main";
    if (state.view === "test") renderTestView(main);
    else if (state.view === "result") renderResultView(main);
    else renderListView(main);
    root.appendChild(main);
    if (window.LMSTheme && typeof window.LMSTheme.syncButtons === "function") {
      window.LMSTheme.syncButtons();
    }
  }

  if (pw() && typeof pw().onChange === "function") pw().onChange(render);
  window.addEventListener("lms-theme-change", function () { if (state.view === "test" || state.view === "result") render(); });
  if (typeof MutationObserver !== "undefined") {
    var _lastTheme = document.documentElement.getAttribute("data-theme");
    new MutationObserver(function () {
      var cur = document.documentElement.getAttribute("data-theme");
      if (cur !== _lastTheme) { _lastTheme = cur; if (state.view === "test" || state.view === "result") render(); }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }
  document.addEventListener("DOMContentLoaded", render);
  if (document.readyState !== "loading") render();
})();
