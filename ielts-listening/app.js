/*
 * LMS Của NDT — IELTS Listening Actual Tests (10 Unique Tests · 400 Q · 40 Studio MP3s)
 * Features:
 *   - Lazy-loaded exam scripts (Test 1 free; Tests 2–10 strictly gated — zero client leak)
 *   - Exam Mode (1 play, lock backward seek, 10m transfer timer after S4) & Practice Mode (seek, speed, jump cues, tapescript)
 *   - All Cambridge renderers: form, notes, table, sentence, summary, flowchart, matching, mcq_single, mcq_multi (Pick-Two), map (safe SVG DOM)
 *   - Official IELTS Listening Band (0.0–9.0) + 0–11 / 12–27 / 28–40 diagnostics + Vietnamese explanations + [Q1–Q40] highlighted tapescript
 */
(function () {
  "use strict";

  var STORAGE_KEY = "lms_ielts_listening_v1";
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
    map: "Map SVG"
  };

  var MAP_COLORS_LIGHT = {
    surface: "#F1F5F9",
    water: "#93C5FD",
    park: "#BBF7D0",
    farm: "#FEF08A",
    road: "#CBD5E1",
    path: "#E2E8F0",
    building: "#FED7AA",
    volcano: "#FCA5A5",
    fence: "#64748B"
  };
  var MAP_COLORS_DARK = {
    surface: "#15252E",
    water: "#1D4ED8",
    park: "#14532D",
    farm: "#713F12",
    road: "#334155",
    path: "#475569",
    building: "#7C2D12",
    volcano: "#7F1D1D",
    fence: "#94A3B8"
  };

  var state = {
    view: "list",       // list | test | result
    filter: "all",      // all | free | map | done
    currentId: null,
    currentExam: null,
    activeSec: "1",
    mode: "practice",   // exam | practice
    playbackRate: 1.0,
    answers: {},        // { "1": "value", ... }
    showTranscript: false,
    examPlayedMax: {},  // { "1": maxTimeSec }
    examEnded: {},      // { "1": true }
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

  function rawToBand(raw) {
    for (var i = 0; i < BAND_TABLE.length; i++) {
      if (raw >= BAND_TABLE[i][0]) return BAND_TABLE[i][1];
    }
    return 0.0;
  }

  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pw() { return window.IELTSPaywall || null; }

  function canAccessTest(num) {
    var api = pw();
    return api ? api.isTestUnlocked(num) : Number(num) <= 1;
  }

  function getPriceLabel() {
    var api = pw();
    return api ? api.formatVnd(api.getPrice()) : "60.000đ";
  }

  function getLoadedExam(testId) {
    var bank = window.IELTS_LISTENING_EXAMS || {};
    return bank[testId] || null;
  }

  function lazyLoadExam(meta) {
    if (!canAccessTest(meta.num)) {
      if (pw()) pw().openUpgradeModal({ testTitle: meta.title });
      return Promise.resolve(null);
    }
    var existing = getLoadedExam(meta.id);
    if (existing) return Promise.resolve(existing);
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "./exams/" + encodeURIComponent(meta.file) + "?v=" + encodeURIComponent(MANIFEST.version || "1");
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

  function openTest(testId) {
    var meta = (MANIFEST.tests || []).find(function (t) { return t.id === testId; });
    if (!meta) return;
    if (!canAccessTest(meta.num)) {
      if (pw()) pw().openUpgradeModal({ testTitle: meta.title });
      return;
    }
    stopTransferTimer();
    state.loadingExam = true;
    state.loadError = "";
    state.currentId = meta.id;
    state.view = "test";
    render();
    lazyLoadExam(meta).then(function (exam) {
      if (!exam) {
        state.loadingExam = false;
        state.view = "list";
        render();
        return;
      }
      state.loadingExam = false;
      state.currentExam = exam;
      state.activeSec = "1";
      state.showTranscript = false;
      state.examPlayedMax = {};
      state.examEnded = {};
      state.lastResult = null;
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
    if (state.transferTimer) {
      clearInterval(state.transferTimer);
      state.transferTimer = null;
    }
    state.transferLeftSec = 0;
  }

  function startTransferTimer() {
    if (state.transferTimer) return;
    state.transferLeftSec = 600;
    state.transferTimer = setInterval(function () {
      state.transferLeftSec -= 1;
      var el = document.getElementById("il-transfer-timer");
      if (el) {
        var mm = Math.floor(Math.max(0, state.transferLeftSec) / 60);
        var ss = Math.max(0, state.transferLeftSec) % 60;
        el.textContent = "⏳ Transfer: " + mm + ":" + String(ss).padStart(2, "0");
      }
      if (state.transferLeftSec <= 0) {
        stopTransferTimer();
        gradeCurrentExam();
      }
    }, 1000);
  }

  function normText(s) {
    return String(s == null ? "" : s)
      .trim()
      .toLowerCase()
      .replace(/[.,;:!?]+$/g, "")
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, " ");
  }

  function isTextMatch(userVal, ansObj) {
    var u = normText(userVal);
    if (!u) return false;
    var candidates = [ansObj.answer].concat(Array.isArray(ansObj.accept) ? ansObj.accept : []);
    for (var i = 0; i < candidates.length; i++) {
      var c = normText(candidates[i]);
      if (!c) continue;
      if (u === c) return true;
      // Tolerate missing currency symbol or colon/dot time separator
      var uFlat = u.replace(/^[£$€]/, "").replace(/\s+/g, "");
      var cFlat = c.replace(/^[£$€]/, "").replace(/\s+/g, "");
      if (uFlat === cFlat) return true;
      var uTime = uFlat.replace(":", ".");
      var cTime = cFlat.replace(":", ".");
      if (uTime === cTime) return true;
    }
    return false;
  }

  function gradeCurrentExam() {
    var exam = state.currentExam;
    if (!exam) return;
    stopTransferTimer();
    var results = {};
    var secScores = { "1": 0, "2": 0, "3": 0, "4": 0 };
    var totalRight = 0;
    var handledPairs = {};

    ["1", "2", "3", "4"].forEach(function (sk) {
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
          pairQs.forEach(function (k) {
            expectedSet[String(ansMap[k].answer || "").toUpperCase()] = true;
          });
          var usedCorrect = {};
          pairQs.forEach(function (k) {
            var uv = String(state.answers[k] || "").trim().toUpperCase();
            var ok = Boolean(uv && expectedSet[uv] && !usedCorrect[uv]);
            if (ok) {
              usedCorrect[uv] = true;
              secScores[sk] += 1;
              totalRight += 1;
            }
            results[k] = {
              q: Number(k),
              section: sk,
              user: uv,
              expected: pairQs.map(function (pk) { return ansMap[pk].answer; }).join(" / "),
              ok: ok,
              explanation: ansMap[k].explanation || ""
            };
          });
        } else {
          var uv2 = String(state.answers[qs] || "").trim();
          var isLetter = /^[A-H]$/i.test(String(ao.answer || "").trim()) && (ao.accept || []).every(function (x) { return /^[A-H]$/i.test(String(x || "").trim()); });
          var ok2 = isLetter ? (uv2.toUpperCase() === String(ao.answer).trim().toUpperCase()) : isTextMatch(uv2, ao);
          if (ok2) {
            secScores[sk] += 1;
            totalRight += 1;
          }
          results[qs] = {
            q: q,
            section: sk,
            user: uv2,
            expected: ao.answer,
            ok: ok2,
            explanation: ao.explanation || ""
          };
        }
      }
    });

    var band = rawToBand(totalRight);
    var prev = state.store.attempts[exam.id] || { bestRaw: 0, bestBand: 0, count: 0 };
    state.store.attempts[exam.id] = {
      bestRaw: Math.max(prev.bestRaw || 0, totalRight),
      bestBand: Math.max(prev.bestBand || 0, band),
      count: (prev.count || 0) + 1,
      lastRaw: totalRight,
      lastBand: band,
      lastAt: Date.now()
    };
    saveStore();
    if (window.KETAuth && typeof window.KETAuth.scheduleCloudSync === "function") {
      window.KETAuth.scheduleCloudSync();
    }
    state.lastResult = { totalRight: totalRight, band: band, secScores: secScores, results: results };
    state.view = "result";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setAnswer(qNum, val) {
    state.answers[String(qNum)] = val;
    if (state.currentExam) {
      state.store.drafts[state.currentExam.id] = state.answers;
      saveStore();
    }
    var pill = document.querySelector('.il-pill-q[data-jump-q="' + qNum + '"]');
    if (pill) {
      pill.classList.toggle("done", Boolean(String(val || "").trim()));
    }
    var cntEl = document.getElementById("il-answered-cnt");
    if (cntEl) cntEl.textContent = countAnswered() + "/40 câu";
  }

  function countAnswered() {
    var c = 0;
    for (var q = 1; q <= 40; q++) {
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

  function renderRichTextWithBlanks(text, isDisabled) {
    var frag = document.createDocumentFragment();
    var re = /\[Q(\d{1,2})\]/g;
    var lastIdx = 0;
    var m;
    while ((m = re.exec(String(text || ""))) !== null) {
      if (m.index > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, m.index)));
      }
      var qNum = Number(m[1]);
      var wrap = document.createElement("span");
      wrap.className = "il-blank-wrap";
      var badge = document.createElement("span");
      badge.className = "il-qnum";
      badge.textContent = String(qNum);
      var inp = document.createElement("input");
      inp.type = "text";
      inp.className = "il-blank";
      inp.setAttribute("data-q", String(qNum));
      inp.setAttribute("aria-label", "Câu " + qNum);
      inp.placeholder = "Câu " + qNum;
      inp.value = state.answers[String(qNum)] || "";
      inp.disabled = Boolean(isDisabled);
      inp.addEventListener("input", function () {
        setAnswer(Number(this.getAttribute("data-q")), this.value);
      });
      wrap.appendChild(badge);
      wrap.appendChild(inp);
      frag.appendChild(wrap);
      lastIdx = re.lastIndex;
    }
    if (lastIdx < String(text || "").length) {
      frag.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
    return frag;
  }

  function renderMapSvg(mapSpec) {
    var palette = isDark() ? MAP_COLORS_DARK : MAP_COLORS_LIGHT;
    var wrap = document.createElement("div");
    wrap.className = "il-map-wrap";
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", mapSpec.viewBox || "0 0 640 420");
    svg.setAttribute("class", "il-map-svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", mapSpec.title || "Sơ đồ bản đồ");

    function resolveColor(tok, fallback) {
      if (!tok) return fallback;
      if (tok === "none") return "none";
      if (palette[tok]) return palette[tok];
      if (/^#[0-9a-fA-F]{3,8}$/.test(tok)) return tok;
      return fallback;
    }

    (mapSpec.shapes || []).forEach(function (sh) {
      var el = null;
      if (sh.type === "rect") {
        el = document.createElementNS(SVG_NS, "rect");
        el.setAttribute("x", sh.x); el.setAttribute("y", sh.y);
        el.setAttribute("width", sh.w || sh.width || 40); el.setAttribute("height", sh.h || sh.height || 30);
        if (sh.rx) el.setAttribute("rx", sh.rx);
      } else if (sh.type === "circle") {
        el = document.createElementNS(SVG_NS, "circle");
        el.setAttribute("cx", sh.cx); el.setAttribute("cy", sh.cy); el.setAttribute("r", sh.r);
      } else if (sh.type === "ellipse") {
        el = document.createElementNS(SVG_NS, "ellipse");
        el.setAttribute("cx", sh.cx); el.setAttribute("cy", sh.cy);
        el.setAttribute("rx", sh.rx); el.setAttribute("ry", sh.ry);
      } else if (sh.type === "path") {
        el = document.createElementNS(SVG_NS, "path");
        el.setAttribute("d", sh.d);
      } else if (sh.type === "line") {
        el = document.createElementNS(SVG_NS, "line");
        el.setAttribute("x1", sh.x1); el.setAttribute("y1", sh.y1);
        el.setAttribute("x2", sh.x2); el.setAttribute("y2", sh.y2);
      } else if (sh.type === "polygon") {
        el = document.createElementNS(SVG_NS, "polygon");
        el.setAttribute("points", sh.points);
      }
      if (!el) return;
      el.setAttribute("fill", resolveColor(sh.fill, "none"));
      if (sh.stroke) {
        el.setAttribute("stroke", resolveColor(sh.stroke, isDark() ? "#64748B" : "#475569"));
        el.setAttribute("stroke-width", sh.strokeWidth || 2);
      } else if (sh.type !== "path" && sh.fill !== "surface") {
        el.setAttribute("stroke", isDark() ? "#475569" : "#94A3B8");
        el.setAttribute("stroke-width", 1.2);
      }
      if (sh.dash) el.setAttribute("stroke-dasharray", sh.dash);
      if (sh.strokeLinecap) el.setAttribute("stroke-linecap", sh.strokeLinecap);
      svg.appendChild(el);
    });

    // Compass rose (N) only when mapSpec doesn't already provide one
    var hasCompass = (mapSpec.labels || []).some(function (lb) {
      var t = String(lb.text || "").trim();
      return t === "N" || t === "N ↑" || t === "North" || t === "↑";
    });
    if (!hasCompass) {
      var comp = document.createElementNS(SVG_NS, "g");
      var ctxt = document.createElementNS(SVG_NS, "text");
      ctxt.setAttribute("x", "604"); ctxt.setAttribute("y", "36");
      ctxt.setAttribute("text-anchor", "middle");
      ctxt.setAttribute("font-size", "13"); ctxt.setAttribute("font-weight", "800");
      ctxt.setAttribute("fill", isDark() ? "#E2E8F0" : "#0F172A");
      ctxt.textContent = "N ↑";
      comp.appendChild(ctxt);
      svg.appendChild(comp);
    }

    (mapSpec.labels || []).forEach(function (lb) {
      var tx = document.createElementNS(SVG_NS, "text");
      tx.setAttribute("x", lb.x); tx.setAttribute("y", lb.y);
      tx.setAttribute("text-anchor", lb.anchor || "middle");
      tx.setAttribute("font-size", lb.size || 11.5);
      tx.setAttribute("font-weight", lb.bold ? "800" : "600");
      tx.setAttribute("font-family", "Be Vietnam Pro, system-ui, sans-serif");
      tx.setAttribute("fill", isDark() ? "#F8FAFC" : "#0F172A");
      tx.textContent = lb.text;
      svg.appendChild(tx);
    });

    (mapSpec.pins || []).forEach(function (pin) {
      var g = document.createElementNS(SVG_NS, "g");
      var cir = document.createElementNS(SVG_NS, "circle");
      cir.setAttribute("cx", pin.x); cir.setAttribute("cy", pin.y); cir.setAttribute("r", 15);
      cir.setAttribute("fill", isDark() ? "#0284C7" : "#0369A1");
      cir.setAttribute("stroke", "#FFFFFF");
      cir.setAttribute("stroke-width", "2.5");
      var tx = document.createElementNS(SVG_NS, "text");
      tx.setAttribute("x", pin.x); tx.setAttribute("y", Number(pin.y) + 5);
      tx.setAttribute("text-anchor", "middle");
      tx.setAttribute("font-size", "13");
      tx.setAttribute("font-weight", "800");
      tx.setAttribute("font-family", "JetBrains Mono, monospace");
      tx.setAttribute("fill", "#FFFFFF");
      tx.textContent = pin.key;
      g.appendChild(cir); g.appendChild(tx);
      svg.appendChild(g);
    });

    wrap.appendChild(svg);
    return wrap;
  }

  function renderGroup(grp) {
    var card = document.createElement("section");
    card.className = "il-group";

    var meta = document.createElement("div");
    meta.className = "il-group-meta";
    var rng = document.createElement("span");
    rng.className = "il-group-range";
    rng.textContent = "Questions " + grp.qStart + "–" + grp.qEnd;
    meta.appendChild(rng);
    if (grp.wordLimit && grp.wordLimit !== "LETTER") {
      var wl = document.createElement("span");
      wl.className = "il-word-limit";
      wl.textContent = grp.wordLimit;
      meta.appendChild(wl);
    } else {
      var wl2 = document.createElement("span");
      wl2.className = "il-word-limit";
      wl2.textContent = grp.type === "mcq_multi" ? "CHOOSE TWO LETTERS" : "CHOOSE A LETTER";
      meta.appendChild(wl2);
    }
    card.appendChild(meta);

    var instr = document.createElement("p");
    instr.className = "il-instr";
    instr.textContent = grp.instruction || "";
    card.appendChild(instr);

    if (grp.heading) {
      var hd = document.createElement("h3");
      hd.className = "il-group-heading";
      hd.textContent = grp.heading;
      card.appendChild(hd);
    }

    if (grp.type === "form") {
      var fg = document.createElement("div");
      fg.className = "il-form-grid";
      (grp.rows || []).forEach(function (r) {
        var l = document.createElement("div");
        l.className = "il-form-lbl";
        l.textContent = r.label;
        var v = document.createElement("div");
        v.className = "il-form-val";
        v.appendChild(renderRichTextWithBlanks(r.text, false));
        fg.appendChild(l); fg.appendChild(v);
      });
      card.appendChild(fg);
    } else if (grp.type === "notes") {
      var ul = document.createElement("ul");
      ul.className = "il-notes-list";
      (grp.bullets || []).forEach(function (b) {
        if (b.section) {
          var sh = document.createElement("li");
          sh.className = "il-notes-sec";
          sh.textContent = b.section;
          ul.appendChild(sh);
        }
        if (b.text) {
          var li = document.createElement("li");
          li.appendChild(renderRichTextWithBlanks(b.text, false));
          ul.appendChild(li);
        }
        if (Array.isArray(b.sub) && b.sub.length) {
          var subUl = document.createElement("ul");
          subUl.className = "il-notes-list";
          subUl.style.marginTop = "0.25rem";
          b.sub.forEach(function (st) {
            var sli = document.createElement("li");
            sli.appendChild(renderRichTextWithBlanks(st, false));
            subUl.appendChild(sli);
          });
          ul.appendChild(subUl);
        }
      });
      card.appendChild(ul);
    } else if (grp.type === "table") {
      var tw = document.createElement("div");
      tw.className = "il-table-wrap";
      var tb = document.createElement("table");
      tb.className = "il-table";
      var thead = document.createElement("thead");
      var htr = document.createElement("tr");
      (grp.headers || []).forEach(function (h) {
        var th = document.createElement("th");
        th.textContent = h;
        htr.appendChild(th);
      });
      thead.appendChild(htr);
      tb.appendChild(thead);
      var tbody = document.createElement("tbody");
      (grp.rows || []).forEach(function (row) {
        var tr = document.createElement("tr");
        row.forEach(function (cell) {
          var td = document.createElement("td");
          td.appendChild(renderRichTextWithBlanks(String(cell), false));
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      tb.appendChild(tbody);
      tw.appendChild(tb);
      card.appendChild(tw);
    } else if (grp.type === "sentence") {
      var ol = document.createElement("div");
      ol.className = "il-sent-list";
      (grp.items || []).forEach(function (it) {
        var p = document.createElement("div");
        p.appendChild(renderRichTextWithBlanks(it.text, false));
        ol.appendChild(p);
      });
      card.appendChild(ol);
    } else if (grp.type === "summary") {
      (grp.paragraphs || []).forEach(function (pt) {
        var p = document.createElement("p");
        p.className = "il-summary-p";
        p.appendChild(renderRichTextWithBlanks(pt, false));
        card.appendChild(p);
      });
    } else if (grp.type === "flowchart") {
      var fc = document.createElement("div");
      fc.className = "il-flow";
      (grp.steps || []).forEach(function (st, idx) {
        var box = document.createElement("div");
        box.className = "il-flow-step";
        if (st.label) {
          var lb = document.createElement("span");
          lb.className = "il-flow-lbl";
          lb.textContent = st.label + ":";
          box.appendChild(lb);
        }
        box.appendChild(renderRichTextWithBlanks(st.text, false));
        fc.appendChild(box);
        if (idx < grp.steps.length - 1) {
          var arr = document.createElement("div");
          arr.className = "il-flow-arrow";
          arr.textContent = "↓";
          fc.appendChild(arr);
        }
      });
      card.appendChild(fc);
    } else if (grp.type === "matching" || grp.type === "map") {
      var optKeys = [];
      if (grp.type === "map" && grp.mapSvg) {
        card.appendChild(renderMapSvg(grp.mapSvg));
        optKeys = (grp.mapSvg.pins || []).map(function (p) { return p.key; });
      } else {
        var obox = document.createElement("div");
        obox.className = "il-opt-box";
        (grp.options || []).forEach(function (o) {
          optKeys.push(o.key);
          var od = document.createElement("div");
          var sk = document.createElement("strong");
          sk.textContent = o.key;
          od.appendChild(sk);
          od.appendChild(document.createTextNode(o.text));
          obox.appendChild(od);
        });
        card.appendChild(obox);
      }
      (grp.items || []).forEach(function (it) {
        var row = document.createElement("div");
        row.className = "il-match-row";
        var left = document.createElement("div");
        var qn = document.createElement("span");
        qn.className = "il-qnum";
        qn.style.marginRight = "6px";
        qn.textContent = String(it.q);
        left.appendChild(qn);
        left.appendChild(document.createTextNode(it.text));
        var sel = document.createElement("select");
        sel.className = "il-match-sel";
        sel.setAttribute("data-q", String(it.q));
        sel.setAttribute("aria-label", "Câu " + it.q);
        var blankOpt = document.createElement("option");
        blankOpt.value = ""; blankOpt.textContent = "— Chọn —";
        sel.appendChild(blankOpt);
        optKeys.forEach(function (k) {
          var op = document.createElement("option");
          op.value = k; op.textContent = k;
          if (String(state.answers[String(it.q)] || "").toUpperCase() === k) op.selected = true;
          sel.appendChild(op);
        });
        sel.addEventListener("change", function () {
          setAnswer(Number(this.getAttribute("data-q")), this.value);
        });
        row.appendChild(left); row.appendChild(sel);
        card.appendChild(row);
      });
    } else if (grp.type === "mcq_single") {
      (grp.items || []).forEach(function (it) {
        var wrap = document.createElement("div");
        wrap.className = "il-mcq-item";
        wrap.setAttribute("data-q", String(it.q));
        var pr = document.createElement("div");
        pr.className = "il-mcq-prompt";
        var qn = document.createElement("span");
        qn.className = "il-qnum"; qn.style.marginRight = "6px"; qn.textContent = String(it.q);
        pr.appendChild(qn);
        pr.appendChild(document.createTextNode(it.prompt));
        wrap.appendChild(pr);
        var opts = document.createElement("div");
        opts.className = "il-mcq-opts";
        (it.options || []).forEach(function (o) {
          var lbl = document.createElement("label");
          var picked = String(state.answers[String(it.q)] || "").toUpperCase() === o.key;
          lbl.className = "il-mcq-opt" + (picked ? " is-picked" : "");
          var radio = document.createElement("input");
          radio.type = "radio";
          radio.name = "il-q-" + it.q;
          radio.value = o.key;
          radio.checked = picked;
          radio.addEventListener("change", function () {
            setAnswer(it.q, o.key);
            opts.querySelectorAll(".il-mcq-opt").forEach(function (el) { el.classList.remove("is-picked"); });
            lbl.classList.add("is-picked");
          });
          var kt = document.createElement("span");
          kt.className = "il-mcq-key"; kt.textContent = o.key;
          lbl.appendChild(radio); lbl.appendChild(kt);
          lbl.appendChild(document.createTextNode(o.text));
          opts.appendChild(lbl);
        });
        wrap.appendChild(opts);
        card.appendChild(wrap);
      });
    } else if (grp.type === "mcq_multi") {
      (grp.items || []).forEach(function (it) {
        var qs = it.qs || [];
        var wrap = document.createElement("div");
        wrap.className = "il-mcq-item";
        wrap.setAttribute("data-q", String(qs[0] || ""));
        var pr = document.createElement("div");
        pr.className = "il-mcq-prompt";
        var qn = document.createElement("span");
        qn.className = "il-qnum"; qn.style.marginRight = "6px"; qn.textContent = qs.join("–");
        pr.appendChild(qn);
        pr.appendChild(document.createTextNode(it.prompt + " (chọn đúng 2 đáp án)"));
        wrap.appendChild(pr);
        var opts = document.createElement("div");
        opts.className = "il-mcq-opts";
        var pickedList = getMultiPairKeys(qs);
        (it.options || []).forEach(function (o) {
          var lbl = document.createElement("label");
          var isOn = pickedList.indexOf(o.key) >= 0;
          lbl.className = "il-mcq-opt" + (isOn ? " is-picked" : "");
          var cb = document.createElement("input");
          cb.type = "checkbox";
          cb.value = o.key;
          cb.checked = isOn;
          cb.addEventListener("change", function () {
            var cur = getMultiPairKeys(qs);
            if (cb.checked) {
              if (cur.length >= 2) {
                cb.checked = false;
                return;
              }
              if (cur.indexOf(o.key) < 0) cur.push(o.key);
            } else {
              cur = cur.filter(function (x) { return x !== o.key; });
            }
            qs.forEach(function (qnNum, idx) {
              setAnswer(qnNum, cur[idx] || "");
            });
            opts.querySelectorAll(".il-mcq-opt").forEach(function (el) {
              var box = el.querySelector("input");
              el.classList.toggle("is-picked", Boolean(box && box.checked));
            });
          });
          var kt = document.createElement("span");
          kt.className = "il-mcq-key"; kt.textContent = o.key;
          lbl.appendChild(cb); lbl.appendChild(kt);
          lbl.appendChild(document.createTextNode(o.text));
          opts.appendChild(lbl);
        });
        wrap.appendChild(opts);
        card.appendChild(wrap);
      });
    }
    return card;
  }

  function renderTranscript(sec) {
    var box = document.createElement("div");
    box.className = "il-transcript";
    (sec.transcript || []).forEach(function (t) {
      if (t.divider) {
        var dv = document.createElement("div");
        dv.className = "il-ts-div";
        dv.textContent = t.divider;
        box.appendChild(dv);
        return;
      }
      var p = document.createElement("div");
      p.className = "il-ts-turn";
      var spk = document.createElement("span");
      spk.className = "il-ts-spk";
      spk.textContent = t.speaker + ":";
      p.appendChild(spk);
      var txt = String(t.text || "");
      var re = /\[Q(\d{1,2})\]/g;
      var last = 0, m;
      while ((m = re.exec(txt)) !== null) {
        if (m.index > last) p.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var tag = document.createElement("span");
        tag.className = "il-qtag";
        tag.textContent = "Q" + m[1];
        p.appendChild(tag);
        last = re.lastIndex;
      }
      if (last < txt.length) p.appendChild(document.createTextNode(txt.slice(last)));
      box.appendChild(p);
    });
    return box;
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
      '<div><h1>IELTS Listening Actual Tests</h1><small>10 Đề Độc Lập · 400 Câu · 40 MP3 Chuẩn Cambridge</small></div>';
    bar.appendChild(brand);

    var acts = document.createElement("div");
    acts.className = "il-top-actions";
    if (inTest) {
      var backBtn = document.createElement("button");
      backBtn.type = "button"; backBtn.className = "il-btn sm";
      backBtn.textContent = "← Danh sách 10 đề";
      backBtn.addEventListener("click", function () {
        stopTransferTimer();
        state.view = "list";
        state.currentExam = null;
        render();
      });
      acts.appendChild(backBtn);
    } else {
      var home = document.createElement("a");
      home.className = "il-btn sm"; home.href = "../";
      home.textContent = "← Trang chủ LMS";
      acts.appendChild(home);
    }

    if (isStaff && api) {
      var sim = document.createElement("button");
      sim.type = "button";
      sim.className = "il-btn sm" + (api.isSimulateFree() ? " active" : "");
      sim.textContent = api.isSimulateFree() ? "👁 Đang xem như Học thử" : "👁 Xem thử khóa";
      sim.addEventListener("click", function () {
        api.setSimulateFree(!api.isSimulateFree());
      });
      acts.appendChild(sim);
    }

    var themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "il-btn sm lms-theme-btn";
    themeBtn.setAttribute("data-lms-theme-toggle", "");
    themeBtn.setAttribute("data-compact", "");
    themeBtn.textContent = isDark() ? "☀️ Sáng" : "🌙 Tối";
    themeBtn.addEventListener("click", function () {
      if (window.LMSTheme && typeof window.LMSTheme.toggle === "function") {
        window.LMSTheme.toggle();
      } else {
        var next = isDark() ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("lms_ndt_theme_v1", next); } catch (_e) {}
      }
      themeBtn.textContent = isDark() ? "☀️ Sáng" : "🌙 Tối";
    });
    acts.appendChild(themeBtn);

    var vipBtn = document.createElement("button");
    vipBtn.type = "button";
    if (unlocked) {
      vipBtn.className = "il-btn sm teal";
      vipBtn.textContent = "✓ Đã mở Full 10 đề";
    } else {
      vipBtn.className = "il-btn sm amber";
      vipBtn.textContent = "🔓 Mở Full " + getPriceLabel();
      vipBtn.addEventListener("click", function () { if (api) api.openUpgradeModal(); });
    }
    acts.appendChild(vipBtn);
    bar.appendChild(acts);
    return bar;
  }

  function renderListView(root) {
    root.appendChild(renderTopbar(false));

    var tests = MANIFEST.tests || [];
    var att = state.store.attempts || {};
    var doneCount = 0, bestBand = 0, unlockedCount = 0;
    tests.forEach(function (t) {
      if (canAccessTest(t.num)) unlockedCount += 1;
      if (att[t.id] && att[t.id].count > 0) {
        doneCount += 1;
        if ((att[t.id].bestBand || 0) > bestBand) bestBand = att[t.id].bestBand;
      }
    });

    var hero = document.createElement("section");
    hero.className = "il-hero";
    hero.innerHTML =
      '<span class="il-kicker">CHUẨN PHÒNG THU CAMBRIDGE · 0% TRÙNG LẶP</span>' +
      '<h2>Luyện Trọn Bộ 10 Đề IELTS Listening Độc Lập</h2>' +
      '<p>Toàn bộ 40 file MP3 giữ nguyên kịch bản giám khảo <code>' + esc(MANIFEST.narratorVoice || "en-GB-SoniaNeural") + '</code>, nhịp lặng đúng mili-giây và phát lại Example ở Section 1. Đa dạng giọng Anh, Úc, Mỹ, New Zealand, Canada. <strong>Miễn phí trọn bộ Test 1 (40 câu + 4 MP3)</strong>; mở khóa Tests 2–10 chỉ <strong>' + esc(getPriceLabel()) + ' trọn đời</strong>.</p>' +
      '<div class="il-kpi-grid">' +
        '<div class="il-kpi"><div class="il-kpi-val">' + unlockedCount + '/' + tests.length + '</div><div class="il-kpi-lbl">Đề đã mở khóa</div></div>' +
        '<div class="il-kpi"><div class="il-kpi-val">' + doneCount + '/10</div><div class="il-kpi-lbl">Đề đã hoàn thành</div></div>' +
        '<div class="il-kpi"><div class="il-kpi-val">' + (bestBand ? bestBand.toFixed(1) : "—") + '</div><div class="il-kpi-lbl">Band cao nhất</div></div>' +
        '<div class="il-kpi"><div class="il-kpi-val">40 MP3</div><div class="il-kpi-lbl">400 câu hỏi · 3 bản đồ SVG</div></div>' +
      '</div>';
    root.appendChild(hero);

    var frow = document.createElement("div");
    frow.className = "il-filter-row";
    var tabs = document.createElement("div");
    tabs.className = "il-filter-tabs";
    [
      { id: "all", label: "Tất cả (" + tests.length + ")" },
      { id: "free", label: "Miễn phí (1)" },
      { id: "map", label: "Có bản đồ SVG" },
      { id: "done", label: "Đã làm (" + doneCount + ")" }
    ].forEach(function (f) {
      var b = document.createElement("button");
      b.type = "button";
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
      if (state.filter === "done") return Boolean(att[t.id] && att[t.id].count > 0);
      return true;
    });

    var grid = document.createElement("div");
    grid.className = "il-grid";
    filtered.forEach(function (t) {
      var ok = canAccessTest(t.num);
      var a = att[t.id];
      var card = document.createElement("article");
      card.className = "il-card" + (ok ? "" : " is-locked");

      var head = document.createElement("div");
      head.className = "il-card-head";
      head.innerHTML =
        '<div><span class="il-card-num">TEST ' + String(t.num).padStart(2, "0") + ' · 40 CÂU · ' + t.voicesCount + ' GIỌNG</span>' +
        '<h3>' + esc(t.title) + '</h3></div>';
      var bdg = document.createElement("span");
      bdg.className = "il-badge " + (t.free ? "free" : (ok ? "vip" : "lock"));
      bdg.textContent = t.free ? "MIỄN PHÍ" : (ok ? "ĐÃ MỞ" : "🔒 VIP");
      head.appendChild(bdg);
      card.appendChild(head);

      var sl = document.createElement("ul");
      sl.className = "il-sec-list";
      (t.sections || []).forEach(function (s) {
        var li = document.createElement("li");
        li.innerHTML = "<strong>S" + s.num + "</strong>" + esc(s.title);
        sl.appendChild(li);
      });
      card.appendChild(sl);

      var chips = document.createElement("div");
      chips.className = "il-chip-row";
      (t.types || []).slice(0, 6).forEach(function (tp) {
        var c = document.createElement("span");
        c.className = tp === "map" ? "il-badge map" : "il-chip";
        c.textContent = TYPE_LABELS[tp] || tp;
        chips.appendChild(c);
      });
      card.appendChild(chips);

      var foot = document.createElement("div");
      foot.className = "il-card-foot";
      var scoreSpan = document.createElement("span");
      if (a && a.count > 0) {
        scoreSpan.className = "il-badge score";
        scoreSpan.textContent = "Cao nhất: " + a.bestRaw + "/40 · Band " + Number(a.bestBand).toFixed(1);
      } else {
        scoreSpan.style.fontSize = "0.76rem";
        scoreSpan.style.color = "var(--il-muted)";
        scoreSpan.textContent = "Chưa làm bài";
      }
      var actBtn = document.createElement("button");
      actBtn.type = "button";
      actBtn.className = "il-btn sm " + (ok ? "primary" : "amber");
      actBtn.textContent = ok ? (a && a.count > 0 ? "Làm lại →" : "Bắt đầu thi →") : ("Mở khóa " + getPriceLabel());
      actBtn.addEventListener("click", function () { openTest(t.id); });
      foot.appendChild(scoreSpan);
      foot.appendChild(actBtn);
      card.appendChild(foot);
      grid.appendChild(card);
    });
    if (!filtered.length) {
      var emp = document.createElement("div");
      emp.className = "il-banner info";
      emp.textContent = "Chưa có đề nào trong bộ lọc này.";
      root.appendChild(emp);
    }
    root.appendChild(grid);
  }

  function renderTestView(root) {
    root.appendChild(renderTopbar(true));
    if (state.loadingExam) {
      var ld = document.createElement("div");
      ld.className = "il-loading";
      ld.textContent = "Đang tải đề thi và chuẩn bị audio...";
      root.appendChild(ld);
      return;
    }
    if (state.loadError || !state.currentExam) {
      var er = document.createElement("div");
      er.className = "il-banner err";
      er.textContent = state.loadError || "Không tìm thấy đề thi.";
      root.appendChild(er);
      return;
    }

    var exam = state.currentExam;
    var sk = state.activeSec;
    var sec = exam.sections[sk];
    var secTiming = (TIMINGS[exam.id] && TIMINGS[exam.id][sk]) || {};
    var cues = secTiming.cues || {};

    // Sticky player & mode switcher
    var sp = document.createElement("div");
    sp.className = "il-sticky-player";

    var pt = document.createElement("div");
    pt.className = "il-player-top";
    var secTabs = document.createElement("div");
    secTabs.className = "il-sec-tabs";
    ["1", "2", "3", "4"].forEach(function (k) {
      var sq = (Number(k) - 1) * 10 + 1;
      var doneInSec = 0;
      for (var q = sq; q <= sq + 9; q++) {
        if (String(state.answers[String(q)] || "").trim()) doneInSec += 1;
      }
      var b = document.createElement("button");
      b.type = "button";
      b.className = "il-btn xs" + (sk === k ? " active" : "");
      b.textContent = "S" + k + " (" + doneInSec + "/10)";
      b.addEventListener("click", function () {
        state.activeSec = k;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      secTabs.appendChild(b);
    });
    pt.appendChild(secTabs);

    var modeWrap = document.createElement("div");
    modeWrap.style.display = "flex";
    modeWrap.style.gap = "0.35rem";
    modeWrap.style.alignItems = "center";
    modeWrap.style.flexWrap = "wrap";

    var cnt = document.createElement("span");
    cnt.id = "il-answered-cnt";
    cnt.className = "il-badge score";
    cnt.textContent = countAnswered() + "/40 câu";
    modeWrap.appendChild(cnt);

    if (state.transferLeftSec > 0) {
      var tm = document.createElement("span");
      tm.id = "il-transfer-timer";
      tm.className = "il-timer";
      var mm = Math.floor(state.transferLeftSec / 60);
      var ss = state.transferLeftSec % 60;
      tm.textContent = "⏳ Transfer: " + mm + ":" + String(ss).padStart(2, "0");
      modeWrap.appendChild(tm);
    }

    var mBtn = document.createElement("button");
    mBtn.type = "button";
    mBtn.className = "il-btn xs" + (state.mode === "exam" ? " amber" : "");
    mBtn.textContent = state.mode === "exam" ? "🎯 Thi thật (1 lần)" : "🛠 Luyện tập (tua tự do)";
    mBtn.addEventListener("click", function () {
      state.mode = state.mode === "exam" ? "practice" : "exam";
      if (state.mode === "exam") state.showTranscript = false;
      render();
    });
    modeWrap.appendChild(mBtn);

    var subBtn = document.createElement("button");
    subBtn.type = "button";
    subBtn.className = "il-btn xs primary";
    subBtn.textContent = "✓ Nộp bài & Chấm Band";
    subBtn.addEventListener("click", gradeCurrentExam);
    modeWrap.appendChild(subBtn);
    pt.appendChild(modeWrap);
    sp.appendChild(pt);

    var ab = document.createElement("div");
    ab.className = "il-audio-bar";
    var audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "metadata";
    audio.src = sec.audioFile;
    audio.playbackRate = state.playbackRate;
    if (state.mode === "exam") {
      audio.setAttribute("controlsList", "noplaybackrate nodownload");
      audio.addEventListener("seeking", function () {
        var maxAllowed = state.examPlayedMax[sk] || 0;
        if (audio.currentTime > maxAllowed + 1.5 || audio.currentTime < maxAllowed - 1.5) {
          audio.currentTime = maxAllowed;
        }
      });
      audio.addEventListener("timeupdate", function () {
        if (!audio.seeking && audio.currentTime > (state.examPlayedMax[sk] || 0)) {
          state.examPlayedMax[sk] = audio.currentTime;
        }
      });
      audio.addEventListener("ended", function () {
        state.examEnded[sk] = true;
        if (Number(sk) < 4) {
          state.activeSec = String(Number(sk) + 1);
          render();
        } else {
          startTransferTimer();
          render();
        }
      });
    } else {
      audio.setAttribute("controlsList", "nodownload");
    }
    ab.appendChild(audio);
    sp.appendChild(ab);

    if (state.mode === "practice") {
      var cr = document.createElement("div");
      cr.className = "il-cue-row";
      [0.85, 1.0, 1.15, 1.25].forEach(function (spd) {
        var sb = document.createElement("button");
        sb.type = "button";
        sb.className = "il-btn xs" + (state.playbackRate === spd ? " active" : "");
        sb.textContent = spd + "x";
        sb.addEventListener("click", function () {
          state.playbackRate = spd;
          audio.playbackRate = spd;
          cr.querySelectorAll("[data-spd]").forEach(function (el) { el.classList.remove("active"); });
          sb.classList.add("active");
        });
        sb.setAttribute("data-spd", String(spd));
        cr.appendChild(sb);
      });
      Object.keys(cues).forEach(function (lbl) {
        var cb = document.createElement("button");
        cb.type = "button"; cb.className = "il-btn xs";
        cb.textContent = "⏩ " + (lbl === "exampleStart" ? "Example" : lbl === "partAStart" ? "Part A" : "Part B");
        cb.addEventListener("click", function () {
          audio.currentTime = Number(cues[lbl]) || 0;
          audio.play().catch(function () {});
        });
        cr.appendChild(cb);
      });
      var tsBtn = document.createElement("button");
      tsBtn.type = "button";
      tsBtn.className = "il-btn xs" + (state.showTranscript ? " active" : "");
      tsBtn.textContent = state.showTranscript ? "Ẩn Tapescript" : "📜 Tapescript [Q1–Q40]";
      tsBtn.addEventListener("click", function () { state.showTranscript = !state.showTranscript; render(); });
      cr.appendChild(tsBtn);
      sp.appendChild(cr);
    }
    root.appendChild(sp);

    // Section header
    var sh = document.createElement("div");
    sh.className = "il-sec-header";
    sh.innerHTML =
      "<h2>" + esc(exam.title) + " · Section " + sec.num + ": " + esc(sec.title) + "</h2>" +
      "<p>Bạn sẽ nghe: " + esc(sec.contextIntro) + ". Toàn bộ audio có sẵn đúng lời dẫn Narrator &amp; nhịp lặng Cambridge.</p>";
    root.appendChild(sh);

    if (sec.example && sec.num === 1) {
      var exBox = document.createElement("div");
      exBox.className = "il-example-box";
      exBox.innerHTML = "<strong>Example:</strong> " + esc(sec.example.prompt) + " → <strong>" + esc(sec.example.answer) + "</strong>";
      root.appendChild(exBox);
    }

    (sec.groups || []).forEach(function (grp) {
      root.appendChild(renderGroup(grp));
    });

    if (state.mode === "practice" && state.showTranscript) {
      root.appendChild(renderTranscript(sec));
    }

    // Bottom answer sheet strip 1-40
    var sheet = document.createElement("div");
    sheet.className = "il-sheet";
    var shLbl = document.createElement("strong");
    shLbl.style.fontSize = "0.84rem";
    shLbl.textContent = "Phiếu trả lời nhanh (Câu 1–40)";
    sheet.appendChild(shLbl);
    var sg = document.createElement("div");
    sg.className = "il-sheet-grid";
    for (var q = 1; q <= 40; q++) {
      (function (qNum) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "il-pill-q" + (String(state.answers[String(qNum)] || "").trim() ? " done" : "");
        b.setAttribute("data-jump-q", String(qNum));
        b.textContent = String(qNum);
        b.addEventListener("click", function () {
          var targetSec = String(Math.floor((qNum - 1) / 10) + 1);
          if (state.activeSec !== targetSec) {
            state.activeSec = targetSec;
            render();
          }
          setTimeout(function () {
            var el = document.querySelector('[data-q="' + qNum + '"]');
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "center" });
              if (el.focus) el.focus();
            }
          }, 60);
        });
        sg.appendChild(b);
      })(q);
    }
    sheet.appendChild(sg);
    root.appendChild(sheet);
  }

  function renderResultView(root) {
    var exam = state.currentExam;
    var res = state.lastResult;
    if (!exam || !res) { state.view = "list"; render(); return; }
    root.appendChild(renderTopbar(true));

    var tier = res.totalRight <= 11 ? 0 : res.totalRight <= 27 ? 1 : 2;
    var hero = document.createElement("section");
    hero.className = "il-res-hero";
    hero.innerHTML =
      '<div><div style="font-size:0.75rem;color:var(--il-muted);font-weight:700;">BAND IELTS DỰ KIẾN</div><div class="il-band-big">' + res.band.toFixed(1) + '</div></div>' +
      '<div><div style="font-size:0.75rem;color:var(--il-muted);font-weight:700;">ĐIỂM THÔ</div><div class="il-kpi-val" style="font-size:1.7rem;">' + res.totalRight + ' / 40</div><div class="il-kpi-lbl">' + esc(exam.title) + '</div></div>' +
      '<div><div style="font-size:0.75rem;color:var(--il-muted);font-weight:700;">CHI TIẾT 4 SECTION</div><div style="font-family:var(--il-mono);font-size:0.86rem;font-weight:700;margin-top:4px;">S1: ' + res.secScores["1"] + '/10 · S2: ' + res.secScores["2"] + '/10<br>S3: ' + res.secScores["3"] + '/10 · S4: ' + res.secScores["4"] + '/10</div></div>';

    var actions = document.createElement("div");
    actions.style.display = "flex"; actions.style.gap = "0.45rem"; actions.style.flexWrap = "wrap";
    var retry = document.createElement("button");
    retry.type = "button"; retry.className = "il-btn sm primary";
    retry.textContent = "↻ Làm lại đề này";
    retry.addEventListener("click", function () {
      state.answers = {};
      state.store.drafts[exam.id] = {};
      saveStore();
      state.view = "test"; state.activeSec = "1"; state.mode = "practice"; state.showTranscript = false;
      render();
    });
    actions.appendChild(retry);
    hero.appendChild(actions);
    root.appendChild(hero);

    var tg = document.createElement("div");
    tg.className = "il-tier-grid";
    tg.innerHTML =
      '<div class="il-tier' + (tier === 0 ? " active" : "") + '"><strong>0–11 câu (Band 0–4.0)</strong><br>Cần củng cố nghe bắt từ khóa, số điện thoại, đánh vần tên &amp; giới hạn từ.</div>' +
      '<div class="il-tier' + (tier === 1 ? " active" : "") + '"><strong>12–27 câu (Band 4.5–6.5)</strong><br>Đã nắm mạch chính; chú ý bẫy tự sửa thông tin, paraphrase &amp; Pick-Two.</div>' +
      '<div class="il-tier' + (tier === 2 ? " active" : "") + '"><strong>28–40 câu (Band 6.5–9.0)</strong><br>Làm chủ tốt học thuật S3–S4; giữ chính tả chuẩn &amp; tránh sai số ít/nhiều.</div>';
    root.appendChild(tg);

    ["1", "2", "3", "4"].forEach(function (sk) {
      var sec = exam.sections[sk];
      var grp = document.createElement("section");
      grp.className = "il-group";
      grp.style.marginTop = "0.9rem";
      var hd = document.createElement("h3");
      hd.className = "il-group-heading";
      hd.textContent = "Section " + sk + ": " + sec.title + " (" + res.secScores[sk] + "/10)";
      grp.appendChild(hd);

      var sq = (Number(sk) - 1) * 10 + 1;
      for (var q = sq; q <= sq + 9; q++) {
        var item = res.results[String(q)];
        if (!item) continue;
        var row = document.createElement("div");
        row.className = "il-expl-row";
        row.innerHTML =
          '<span class="il-pill-q ' + (item.ok ? "right" : "wrong") + '" style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:24px;margin-right:6px;">' + q + '</span>' +
          '<strong>Bạn chọn:</strong> ' + esc(item.user || "(trống)") +
          ' · <strong>Đáp án:</strong> <span style="color:var(--il-ok);font-weight:800;">' + esc(item.expected) + '</span>' +
          (item.explanation ? '<div style="margin-top:3px;color:var(--il-muted);padding-left:34px;">' + esc(item.explanation) + '</div>' : '');
        grp.appendChild(row);
      }

      var det = document.createElement("details");
      det.style.marginTop = "0.65rem";
      var sum = document.createElement("summary");
      sum.style.cursor = "pointer"; sum.style.fontWeight = "700"; sum.style.fontSize = "0.84rem";
      sum.textContent = "📜 Xem Tapescript có nhãn [Q" + sq + "–Q" + (sq + 9) + "]";
      det.appendChild(sum);
      det.appendChild(renderTranscript(sec));
      grp.appendChild(det);
      root.appendChild(grp);
    });
  }

  function render() {
    var root = document.getElementById("il-root");
    if (!root) return;
    root.innerHTML = "";
    var main = document.createElement("main");
    main.id = "il-main";
    if (state.view === "test") renderTestView(main);
    else if (state.view === "result") renderResultView(main);
    else renderListView(main);
    root.appendChild(main);
  }

  if (pw() && typeof pw().onChange === "function") {
    pw().onChange(render);
  }
  window.addEventListener("lms-theme-change", function () {
    if (state.view === "test" || state.view === "result") render();
  });
  if (typeof MutationObserver !== "undefined") {
    var _lastTheme = document.documentElement.getAttribute("data-theme");
    new MutationObserver(function () {
      var curTheme = document.documentElement.getAttribute("data-theme");
      if (curTheme !== _lastTheme) {
        _lastTheme = curTheme;
        if (state.view === "test" || state.view === "result") render();
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }
  document.addEventListener("DOMContentLoaded", render);
  if (document.readyState !== "loading") render();
})();
