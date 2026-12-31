/*
 * LMS Của NDT — Shared Essay Drills & Mnemonics Engine (Strict CSP, Zero Inline Handlers)
 * Works seamlessly across:
 *   - quiz-co-so-van-hoa (Schema B: intro/bodyItems/conclusion/rubric + proverbs)
 *   - shared/academic-course-app.js (Schema A: content string + memoryTip)
 *   - personal-hub/ (Schema A + custom personal packs)
 */
(function () {
  "use strict";

  var MODES = [
    { id: "outline", label: "📖 Dàn ý & Mẹo nhớ" },
    { id: "mnemonics", label: "💡 Kho Mẹo nhớ" },
    { id: "cloze", label: "🧩 Điền từ khóa" },
    { id: "order", label: "🔀 Sắp xếp dàn ý" },
    { id: "match", label: "🔗 Ghép cặp" },
    { id: "write", label: "✍️ Tập viết & Chấm" }
  ];

  var STOP_WORDS = {
    "trong": 1, "ngoai": 1, "nhung": 1, "nhieu": 1, "duoc": 1, "khong": 1, "chinh": 1, "thang": 1,
    "theo": 1, "tuy": 1, "nhien": 1, "cung": 1, "hoac": 1, "nhu": 1, "khi": 1, "voi": 1, "cua": 1,
    "mot": 1, "cac": 1, "cho": 1, "den": 1, "tu": 1, "va": 1, "la": 1, "co": 1, "tai": 1, "bang": 1,
    "nay": 1, "kia": 1, "do": 1, "ma": 1, "se": 1, "da": 1, "dang": 1, "nen": 1, "can": 1, "phai": 1,
    "viec": 1, "dieu": 1, "phan": 1, "muc": 1, "cau": 1, "bai": 1, "noi": 1, "dung": 1, "vi": 1, "du": 1
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normPlain(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function runsToPlain(runs) {
    if (!Array.isArray(runs)) return String(runs || "");
    return runs.map(function (r) { return String(r && r.t != null ? r.t : ""); }).join("");
  }

  function runsToBoldTerms(runs) {
    if (!Array.isArray(runs)) return [];
    var out = [];
    runs.forEach(function (r) {
      if (r && r.b && r.t) {
        var cleaned = String(r.t).replace(/[:;.,–—()]+$/g, "").replace(/^[-•*\s]+/, "").trim();
        if (cleaned.length >= 4 && cleaned.length <= 42) out.push(cleaned);
      }
    });
    return out;
  }

  function truncate(s, maxLen) {
    var t = String(s || "").replace(/\s+/g, " ").trim();
    if (t.length <= maxLen) return t;
    return t.slice(0, maxLen - 1).trim() + "…";
  }

  function uniqueStrings(list, maxCount) {
    var seen = Object.create(null);
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var raw = String(list[i] || "").replace(/^[-•*+\d.)\s]+/, "").replace(/[:;.,]+$/g, "").trim();
      if (raw.length < 3 || raw.length > 44) continue;
      var k = normPlain(raw);
      if (!k || k.length < 3 || STOP_WORDS[k] || seen[k]) continue;
      seen[k] = true;
      out.push(raw);
      if (maxCount && out.length >= maxCount) break;
    }
    return out;
  }

  function splitContentIntoSections(plainText, title) {
    var lines = String(plainText || "").split(/\r?\n/);
    var sections = [];
    var current = null;
    var romanOrHead = /^\s*(?:([IVX]{1,4})\.\s+(.+)|(\d+)\.\s+([A-ZÀ-Ỹ].{3,})|([a-e])\.\s+(.+))$/;
    var hasRoman = lines.some(function (l) { return /^\s*[IVX]{1,4}\.\s+/.test(l); });

    lines.forEach(function (rawLine) {
      var line = rawLine.trim();
      if (!line) return;
      var isHeading = false;
      var headingText = "";
      if (hasRoman) {
        if (/^[IVX]{1,4}\.\s+/.test(line)) {
          isHeading = true;
          headingText = line;
        }
      } else {
        var m = line.match(romanOrHead);
        if (m && line.length <= 140) {
          isHeading = true;
          headingText = line;
        }
      }
      if (isHeading) {
        if (current) sections.push(current);
        current = { heading: truncate(headingText, 90), body: [] };
      } else if (current) {
        current.body.push(line);
      } else {
        current = { heading: "Mở bài / Đặt vấn đề", body: [line] };
      }
    });
    if (current) sections.push(current);

    if (sections.length < 3) {
      var nonEmpty = lines.map(function (l) { return l.trim(); }).filter(function (l) { return l.length >= 16; });
      if (nonEmpty.length >= 3) {
        var chunkSize = Math.max(1, Math.ceil(nonEmpty.length / 4));
        sections = [];
        for (var i = 0; i < nonEmpty.length && sections.length < 5; i += chunkSize) {
          var part = nonEmpty.slice(i, i + chunkSize);
          sections.push({ heading: truncate(part[0], 86), body: part.slice(1) });
        }
      } else if (plainText.trim().length > 40) {
        var sents = plainText.split(/(?<=[.!?])\s+/).filter(function (x) { return x.trim().length > 12; });
        sections = sents.slice(0, 4).map(function (st, idx) {
          return { heading: "Ý " + (idx + 1) + ": " + truncate(st, 78), body: [] };
        });
      }
    }

    if (sections.length > 6) {
      var head = sections.slice(0, 5);
      var restBody = [];
      sections.slice(5).forEach(function (s) {
        restBody.push(s.heading);
        s.body.forEach(function (b) { restBody.push(b); });
      });
      head.push({ heading: sections[5].heading, body: restBody.slice(1) });
      sections = head;
    }

    return sections.map(function (s, idx) {
      var cleanHead = s.heading.replace(/^\s*(?:[IVX]{1,4}\.|[0-9]+\.|[a-e]\.)\s*/i, "").trim();
      var summary = s.body.length ? truncate(s.body[0].replace(/^[-•*]\s*/, ""), 115) : "";
      return {
        index: idx,
        label: cleanHead || ("Ý " + (idx + 1)),
        fullHeading: s.heading,
        summary: summary || ("Triển khai nội dung thuộc phần " + (cleanHead || title || ""))
      };
    });
  }

  function extractKeywords(text, extraBold) {
    var candidates = [];
    if (Array.isArray(extraBold)) {
      extraBold.forEach(function (b) { candidates.push(b); });
    }
    var lines = String(text || "").split(/\r?\n/);
    lines.forEach(function (l) {
      var clean = l.replace(/^[-•*+]\s*/, "").trim();
      var colon = clean.match(/^([^:]{4,38}):\s+.+/);
      if (colon) {
        var term = colon[1].replace(/^\d+[.)]\s*/, "").replace(/^[a-e][.)]\s*/i, "").trim();
        if (!/^(mở bài|thân bài|kết luận|giải thích|ví dụ|liên hệ|lưu ý|khái niệm)/i.test(term)) {
          candidates.push(term);
        }
      }
      var quotes = clean.match(/['"“‘]([^'"”’]{4,36})['"”’]/g) || [];
      quotes.forEach(function (q) {
        candidates.push(q.replace(/^['"“‘]|['"”’]$/g, ""));
      });
      var parens = clean.match(/\(([A-ZÀ-Ỹ][A-Za-zÀ-ỹ\s-]{2,24})\)/g) || [];
      parens.forEach(function (p) {
        candidates.push(p.slice(1, -1));
      });
    });

    var out = uniqueStrings(candidates, 10);
    if (out.length < 4) {
      var titleParts = String(text || "").split(/[;,.\n()]+/).map(function (x) { return x.trim(); })
        .filter(function (x) { return x.split(/\s+/).length >= 2 && x.split(/\s+/).length <= 5 && x.length <= 36; });
      out = uniqueStrings(out.concat(titleParts), 8);
    }
    return out;
  }

  function buildClozeItems(plainText, keywords, manualCloze) {
    if (Array.isArray(manualCloze) && manualCloze.length >= 2) {
      return manualCloze.slice(0, 6).map(function (c, i) {
        return {
          id: "clz-" + i,
          before: String(c.before || ""),
          after: String(c.after || ""),
          answer: String(c.answer || "")
        };
      });
    }
    var sentences = [];
    String(plainText || "").split(/\r?\n/).forEach(function (line) {
      var t = line.replace(/^[-•*+]\s*/, "").trim();
      if (t.length < 28 || t.length > 260) return;
      if (/^[IVX]{1,4}\.\s+/.test(t) && t.length < 70) return;
      sentences.push(t);
    });
    if (sentences.length < 3) {
      sentences = String(plainText || "").split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); })
        .filter(function (s) { return s.length >= 24 && s.length <= 260; });
    }

    var usedAns = Object.create(null);
    var items = [];
    for (var k = 0; k < keywords.length && items.length < 5; k++) {
      var kw = keywords[k];
      if (usedAns[normPlain(kw)]) continue;
      for (var sIdx = 0; sIdx < sentences.length; sIdx++) {
        var sent = sentences[sIdx];
        var pos = sent.toLowerCase().indexOf(kw.toLowerCase());
        if (pos >= 0) {
          var alreadySent = items.some(function (it) { return it._src === sIdx; });
          if (alreadySent) continue;
          var actual = sent.slice(pos, pos + kw.length);
          items.push({
            id: "clz-" + items.length,
            before: sent.slice(0, pos),
            after: sent.slice(pos + kw.length),
            answer: actual,
            _src: sIdx
          });
          usedAns[normPlain(actual)] = true;
          break;
        }
      }
    }

    // Fallback: blank the label before ":" on structured lines
    if (items.length < 3) {
      for (var i = 0; i < sentences.length && items.length < 5; i++) {
        var already = items.some(function (it) { return it._src === i; });
        if (already) continue;
        var m = sentences[i].match(/^([^:]{4,32}):\s+(.{18,})$/);
        if (m && !usedAns[normPlain(m[1])]) {
          items.push({
            id: "clz-" + items.length,
            before: "",
            after: ": " + truncate(m[2], 145),
            answer: m[1].trim(),
            _src: i
          });
          usedAns[normPlain(m[1])] = true;
        }
      }
    }

    return items.map(function (it) {
      return { id: it.id, before: it.before, after: it.after, answer: it.answer };
    });
  }

  function buildMatchPairs(raw, plainText, sections, proverbs) {
    if (Array.isArray(raw.pairs) && raw.pairs.length >= 2) {
      return raw.pairs.slice(0, 6).map(function (p) {
        return { left: truncate(p.left, 72), right: truncate(p.right, 115) };
      });
    }
    var pairs = [];
    var seenLeft = Object.create(null);

    // For CSVH, mix in up to 2 relevant Proverbs/Ca dao pairs
    if (Array.isArray(proverbs) && raw.num) {
      var rel = proverbs.filter(function (pv) { return Number(pv.topicNum) === Number(raw.num); });
      shuffle(rel).slice(0, 2).forEach(function (pv) {
        var l = "“" + truncate(pv.quote, 64) + "”";
        if (!seenLeft[normPlain(l)]) {
          seenLeft[normPlain(l)] = true;
          pairs.push({ left: l, right: truncate(pv.concept, 110) });
        }
      });
    }

    // Parse "Term: Definition" bullets
    var lines = String(plainText || "").split(/\r?\n/);
    for (var i = 0; i < lines.length && pairs.length < 5; i++) {
      var clean = lines[i].replace(/^[-•*+]\s*/, "").trim();
      var m = clean.match(/^([^:]{3,42}):\s+(.{16,})$/);
      if (!m) continue;
      var left = m[1].replace(/^\d+[.)]\s*/, "").trim();
      if (/^(mở bài|mở đầu|kết luận|thân bài|giải thích|ví dụ|liên hệ|đáp án|yêu cầu|chú ý)/i.test(left)) continue;
      var key = normPlain(left);
      if (!key || seenLeft[key]) continue;
      seenLeft[key] = true;
      pairs.push({ left: truncate(left, 68), right: truncate(m[2], 112) });
    }

    // Fill from outline sections if still fewer than 3 pairs
    if (pairs.length < 3 && Array.isArray(sections)) {
      sections.forEach(function (s, idx) {
        if (pairs.length >= 5) return;
        var l = "Bước " + (idx + 1) + " · " + truncate(s.label, 48);
        var key = normPlain(s.label);
        if (!key || seenLeft[key]) return;
        seenLeft[key] = true;
        pairs.push({ left: truncate(s.label, 62), right: truncate(s.summary, 112) });
      });
    }

    return pairs.slice(0, 5);
  }

  function buildRubric(raw, sections) {
    if (Array.isArray(raw.rubric) && raw.rubric.length) {
      var total = raw.rubric.reduce(function (sum, r) { return sum + (Number(r.max) || 0); }, 0);
      return {
        maxScore: Math.round(total * 100) / 100 || 10,
        items: raw.rubric.map(function (r) {
          return { criterion: String(r.criterion || ""), max: Number(r.max) || 1 };
        })
      };
    }
    var list = sections.slice(0, 5);
    if (!list.length) {
      return {
        maxScore: 10,
        items: [
          { criterion: "Nêu đúng khái niệm, bối cảnh & đặt vấn đề", max: 2 },
          { criterion: "Phân tích đủ các luận điểm cốt lõi theo giáo trình", max: 5 },
          { criterion: "Nêu ví dụ / liên hệ thực tiễn rõ ràng", max: 2 },
          { criterion: "Kết luận ngắn gọn, mạch lạc & đúng thuật ngữ", max: 1 }
        ]
      };
    }
    var per = Math.floor((10 / list.length) * 2) / 2;
    var items = list.map(function (s, idx) {
      var pts = idx === list.length - 1
        ? Math.round((10 - per * (list.length - 1)) * 100) / 100
        : per;
      return { criterion: truncate(s.label, 86), max: pts };
    });
    return { maxScore: 10, items: items };
  }

  function fallbackMemoryTip(raw, sections, keywords) {
    var secNames = sections.slice(0, 4).map(function (s) {
      var firstTwo = s.label.split(/\s+/).slice(0, 2).join(" ");
      return firstTwo;
    }).filter(Boolean);
    var kwList = keywords.slice(0, 4);
    return {
      formula: secNames.length ? secNames.join(" → ") : (kwList.join(" · ") || truncate(raw.title, 54)),
      hook: kwList.length
        ? ("Bám trục " + sections.length + " ý chính và khóa chắc các từ ăn điểm: " + kwList.join(", ") + ".")
        : ("Tóm gọn thành " + Math.max(2, sections.length) + " gạch đầu dòng Mở – Thân – Kết trước khi viết chi tiết."),
      trap: "Tránh viết lan man thiếu từ khóa thuật ngữ; luôn có câu chốt ý hoặc ví dụ ngắn đúng nội dung bài."
    };
  }

  function normalizeEssay(raw, opts) {
    opts = opts || {};
    if (!raw || typeof raw !== "object") return null;
    if (raw._edNorm) return raw;

    var isCsvh = Array.isArray(raw.bodyItems) && raw.intro != null;
    var boldTerms = [];
    var plain = "";
    var sections = [];

    if (isCsvh) {
      var bLines = raw.bodyItems.map(function (b) {
        runsToBoldTerms(b.runs).forEach(function (t) { boldTerms.push(t); });
        return runsToPlain(b.runs);
      });
      plain = "1. Mở đầu: " + String(raw.intro || "") + "\n" + bLines.join("\n") + "\nKết luận: " + String(raw.conclusion || "");
      sections.push({ index: 0, label: "Mở đầu & định vị khái niệm", fullHeading: "1. Mở đầu", summary: truncate(raw.intro, 118) });
      bLines.slice(0, 4).forEach(function (bl, i) {
        var colon = bl.match(/^([^:]{3,48}):\s*(.*)$/);
        sections.push({
          index: sections.length,
          label: colon ? truncate(colon[1], 68) : ("Luận điểm " + (i + 1) + ": " + truncate(bl, 48)),
          fullHeading: bl,
          summary: truncate(colon ? colon[2] : bl, 118)
        });
      });
      sections.push({ index: sections.length, label: "Kết luận & ý nghĩa thực tiễn", fullHeading: "3. Kết luận", summary: truncate(raw.conclusion, 118) });
    } else {
      plain = String(raw.content || "");
      sections = splitContentIntoSections(plain, raw.title);
      if (Array.isArray(raw.keyPoints)) {
        raw.keyPoints.forEach(function (kp) { boldTerms.push(String(kp)); });
      }
    }

    var keywords = extractKeywords(plain, boldTerms);
    if (Array.isArray(raw.keywords) && raw.keywords.length) {
      keywords = uniqueStrings(raw.keywords.concat(keywords), 10);
    }

    var tip = (raw.memoryTip && typeof raw.memoryTip === "object" && (raw.memoryTip.formula || raw.memoryTip.hook))
      ? {
          formula: String(raw.memoryTip.formula || "").trim(),
          hook: String(raw.memoryTip.hook || "").trim(),
          trap: String(raw.memoryTip.trap || "").trim()
        }
      : fallbackMemoryTip(raw, sections, keywords);

    var clozeItems = buildClozeItems(plain, keywords, raw.clozeItems);
    var matchPairs = buildMatchPairs(raw, plain, sections, opts.proverbs);
    var rubric = buildRubric(raw, sections);

    return {
      _edNorm: true,
      id: String(raw.id || ("essay-" + (raw.num || Math.random().toString(36).slice(2, 7)))),
      ch: raw.ch != null ? raw.ch : (raw.group === "ch12" ? "1–2" : raw.group === "ch34" ? "3–4" : null),
      num: raw.num != null ? raw.num : null,
      tag: String(raw.tag || raw.groupLabel || ""),
      title: String(raw.title || "Câu hỏi tự luận"),
      requirement: String(raw.requirement || ""),
      plain: plain,
      sections: sections,
      keywords: keywords,
      memoryTip: tip,
      clozeItems: clozeItems,
      matchPairs: matchPairs,
      rubric: rubric
    };
  }

  function normalizeEssays(rawList, opts) {
    if (!Array.isArray(rawList)) return [];
    return rawList.map(function (r) { return normalizeEssay(r, opts); }).filter(Boolean);
  }

  function renderToolbarHtml(activeMode, counts) {
    counts = counts || {};
    return '<div class="ed-toolbar" role="tablist" aria-label="Chế độ luyện bổ trợ tự luận">' +
      MODES.map(function (m) {
        var act = m.id === activeMode ? " active" : "";
        var cnt = counts[m.id];
        var badge = cnt != null ? '<span class="ed-mode-cnt">' + esc(cnt) + '</span>' : "";
        return '<button type="button" class="ed-mode-btn' + act + '" data-ed-mode="' + m.id + '" role="tab" aria-selected="' + (m.id === activeMode) + '">' +
          '<span>' + esc(m.label) + '</span>' + badge + '</button>';
      }).join("") +
    '</div>';
  }

  function renderMemoryCardHtml(rawOrNorm, opts) {
    opts = opts || {};
    var e = normalizeEssay(rawOrNorm, opts);
    if (!e || !e.memoryTip) return "";
    var tip = e.memoryTip;
    var showButtons = opts.showPracticeBtn !== false;
    return '<div class="ed-mem-card" data-ed-mem-for="' + esc(e.id) + '">' +
      '<div class="ed-mem-head">' +
        '<span class="ed-mem-title">🧠 MẸO NHỚ NHANH</span>' +
        (e.ch != null ? '<span class="ed-pill">Ch. ' + esc(e.ch) + '</span>' : '') +
      '</div>' +
      (tip.formula ? '<strong class="ed-mem-formula">🔑 ' + esc(tip.formula) + '</strong>' : '') +
      (tip.hook ? '<div class="ed-mem-line"><strong>Cách nhớ:</strong> ' + esc(tip.hook) + '</div>' : '') +
      (tip.trap ? '<div class="ed-mem-trap">⚠️ Bẫy mất điểm: ' + esc(tip.trap) + '</div>' : '') +
      (showButtons
        ? '<div class="ed-mem-actions">' +
            '<button type="button" class="ed-btn sm primary" data-ed-jump="cloze" data-ed-essay="' + esc(e.id) + '">🧩 Điền từ khóa</button>' +
            '<button type="button" class="ed-btn sm" data-ed-jump="order" data-ed-essay="' + esc(e.id) + '">🔀 Xếp dàn ý</button>' +
            '<button type="button" class="ed-btn sm" data-ed-jump="match" data-ed-essay="' + esc(e.id) + '">🔗 Ghép cặp</button>' +
            '<button type="button" class="ed-btn sm" data-ed-jump="write" data-ed-essay="' + esc(e.id) + '">✍️ Tập viết</button>' +
          '</div>'
        : '') +
    '</div>';
  }

  function loadProgress(key) {
    var def = { mnemDone: {}, drillScores: {}, writeScores: {} };
    try {
      var raw = JSON.parse(localStorage.getItem(key) || "null");
      if (raw && typeof raw === "object") {
        if (raw.mnemDone && typeof raw.mnemDone === "object") def.mnemDone = raw.mnemDone;
        if (raw.drillScores && typeof raw.drillScores === "object") def.drillScores = raw.drillScores;
        if (raw.writeScores && typeof raw.writeScores === "object") def.writeScores = raw.writeScores;
      }
    } catch (_e) {}
    return def;
  }

  function saveProgress(key, prog) {
    try { localStorage.setItem(key, JSON.stringify(prog)); } catch (_e) {}
  }

  function fmtTimer(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  function mountPanel(containerEl, opts) {
    if (!containerEl) return null;
    opts = opts || {};
    var mode = opts.mode || "mnemonics";
    var essays = normalizeEssays(opts.essays || [], { proverbs: opts.proverbs || [] });
    var storageKey = opts.storageKey || "lms_essay_drills_default_v1";
    var prog = loadProgress(storageKey);

    if (containerEl._edTimerId) {
      clearInterval(containerEl._edTimerId);
      containerEl._edTimerId = null;
    }

    if (!essays.length) {
      containerEl.innerHTML = '<div class="ed-panel"><div class="ed-empty">Chưa có câu tự luận nào trong phạm vi đã mở khóa để luyện bổ trợ.</div></div>';
      return null;
    }

    var focusIdx = 0;
    if (opts.focusId) {
      var fi = essays.findIndex(function (e) { return e.id === opts.focusId; });
      if (fi >= 0) focusIdx = fi;
    }

    var st = {
      mode: mode,
      idx: focusIdx,
      mnemCh: "all",
      mnemMask: false,
      // cloze
      clozeBank: [],
      clozePicks: {},     // slotIdx -> word
      clozeSelectedWord: null,
      clozeActiveSlot: 0,
      clozeChecked: false,
      // order
      orderList: [],      // array of section objects
      orderChecked: false,
      // match
      matchLeftOrder: [],
      matchRightOrder: [],
      matchSelLeft: null,
      matchMatched: {},   // pairIdx -> true
      matchWrongPair: null,
      matchMistakes: 0,
      // write
      writeText: "",
      writeRubric: {},
      writeShowSample: false,
      writeRemainSec: 15 * 60,
      writeRunning: false
    };

    function curEssay() { return essays[st.idx] || essays[0]; }

    function initEssayModeState() {
      var e = curEssay();
      // Cloze word bank (answers + up to 2 distractors from keywords)
      var ansList = e.clozeItems.map(function (c) { return c.answer; });
      var ansNorms = {};
      ansList.forEach(function (a) { ansNorms[normPlain(a)] = true; });
      var distractors = e.keywords.filter(function (kw) { return !ansNorms[normPlain(kw)]; }).slice(0, 2);
      st.clozeBank = shuffle(ansList.concat(distractors));
      st.clozePicks = {};
      st.clozeSelectedWord = null;
      st.clozeActiveSlot = 0;
      st.clozeChecked = false;

      // Order list (ensure shuffled order != sorted when >= 2 items)
      var ord = shuffle(e.sections);
      if (ord.length >= 2 && ord.every(function (x, i) { return x.index === i; })) {
        ord.push(ord.shift());
      }
      st.orderList = ord;
      st.orderChecked = false;

      // Match pairs
      var idxArr = e.matchPairs.map(function (_p, i) { return i; });
      st.matchLeftOrder = idxArr.slice();
      st.matchRightOrder = shuffle(idxArr);
      if (st.matchRightOrder.length >= 2 && st.matchRightOrder.every(function (x, i) { return x === i; })) {
        st.matchRightOrder.push(st.matchRightOrder.shift());
      }
      st.matchSelLeft = null;
      st.matchMatched = {};
      st.matchWrongPair = null;
      st.matchMistakes = 0;

      // Write
      st.writeRubric = {};
      st.writeShowSample = false;
    }

    initEssayModeState();

    function stopTimer() {
      if (containerEl._edTimerId) {
        clearInterval(containerEl._edTimerId);
        containerEl._edTimerId = null;
      }
      st.writeRunning = false;
    }

    function renderEssaySelector() {
      var optsHtml = essays.map(function (e, i) {
        var prefix = e.ch != null ? ("[Ch." + e.ch + "] ") : (e.num != null ? ("[Câu " + e.num + "] ") : "");
        return '<option value="' + i + '"' + (i === st.idx ? " selected" : "") + '>' + esc(prefix + truncate(e.title, 78)) + '</option>';
      }).join("");
      return '<div class="ed-controls">' +
        '<select class="ed-select" id="ed-essay-select" aria-label="Chọn câu tự luận">' + optsHtml + '</select>' +
        '<button type="button" class="ed-btn" id="ed-btn-random">🎲 Câu ngẫu nhiên</button>' +
      '</div>';
    }

    function renderMnemonics() {
      var chSet = [];
      essays.forEach(function (e) {
        if (e.ch != null && chSet.indexOf(String(e.ch)) < 0) chSet.push(String(e.ch));
      });
      var filtered = essays.filter(function (e) {
        return st.mnemCh === "all" || String(e.ch) === st.mnemCh;
      });
      var doneCnt = essays.filter(function (e) { return Boolean(prog.mnemDone[e.id]); }).length;

      var chPills = chSet.length > 1
        ? '<button type="button" class="ed-btn sm' + (st.mnemCh === "all" ? " primary" : "") + '" data-ed-mnem-ch="all">Tất cả (' + essays.length + ')</button>' +
          chSet.map(function (c) {
            return '<button type="button" class="ed-btn sm' + (st.mnemCh === c ? " primary" : "") + '" data-ed-mnem-ch="' + esc(c) + '">Chương ' + esc(c) + '</button>';
          }).join("")
        : "";

      return '<div class="ed-panel">' +
        '<div class="ed-head">' +
          '<div><h3>💡 Kho Mẹo nhớ nhanh (' + doneCnt + '/' + essays.length + ' đã thuộc)</h3>' +
          '<p class="ed-sub">Mỗi câu tự luận đều tóm gọn thành công thức nhớ, cách liên tưởng &amp; bẫy hay mất điểm.</p></div>' +
          '<span class="ed-pill ok">' + Math.round((doneCnt / essays.length) * 100) + '% hoàn thành</span>' +
        '</div>' +
        '<div class="ed-controls">' +
          chPills +
          '<label style="display:inline-flex;align-items:center;gap:6px;font-size:.82rem;font-weight:700;cursor:pointer;margin-left:auto;">' +
            '<input type="checkbox" id="ed-chk-mnem-mask"' + (st.mnemMask ? " checked" : "") + ' /> 👁 Che công thức tự nhẩm' +
          '</label>' +
        '</div>' +
        '<div class="ed-mnem-grid">' +
          filtered.map(function (e) {
            var isDone = Boolean(prog.mnemDone[e.id]);
            var mCls = st.mnemMask ? " masked" : "";
            return '<article class="ed-mnem-card' + (isDone ? " done" : "") + '">' +
              '<div class="ed-mem-head">' +
                '<span class="ed-pill">' + (e.ch != null ? ("Ch. " + esc(e.ch)) : (e.num != null ? ("Chủ đề " + esc(e.num)) : "Tự luận")) + '</span>' +
                '<label style="display:inline-flex;align-items:center;gap:5px;font-size:.76rem;font-weight:700;cursor:pointer;">' +
                  '<input type="checkbox" data-ed-mnem-done="' + esc(e.id) + '"' + (isDone ? " checked" : "") + ' /> Đã thuộc' +
                '</label>' +
              '</div>' +
              '<h4>' + esc(e.title) + '</h4>' +
              '<div class="ed-maskable' + mCls + '" data-ed-reveal>' +
                (e.memoryTip.formula ? '<strong class="ed-mem-formula">🔑 ' + esc(e.memoryTip.formula) + '</strong>' : '') +
                (e.memoryTip.hook ? '<div class="ed-mem-line"><strong>Mẹo:</strong> ' + esc(e.memoryTip.hook) + '</div>' : '') +
                (e.memoryTip.trap ? '<div class="ed-mem-trap">⚠️ ' + esc(e.memoryTip.trap) + '</div>' : '') +
              '</div>' +
              '<div class="ed-mem-actions">' +
                '<button type="button" class="ed-btn sm" data-ed-switch="cloze" data-ed-focus="' + esc(e.id) + '">🧩 Điền từ</button>' +
                '<button type="button" class="ed-btn sm" data-ed-switch="write" data-ed-focus="' + esc(e.id) + '">✍️ Tập viết</button>' +
              '</div>' +
            '</article>';
          }).join("") +
        '</div>' +
      '</div>';
    }

    function renderCloze() {
      var e = curEssay();
      if (!e.clozeItems.length) {
        return '<div class="ed-panel">' + renderEssaySelector() + '<div class="ed-empty">Câu này quá ngắn để tạo lỗ trống tự động. Hãy thử chế độ <strong>Tập viết</strong> hoặc <strong>Kho Mẹo nhớ</strong>.</div></div>';
      }
      var usedMap = {};
      Object.keys(st.clozePicks).forEach(function (k) {
        if (st.clozePicks[k]) usedMap[st.clozePicks[k]] = true;
      });

      var rightCnt = 0;
      if (st.clozeChecked) {
        e.clozeItems.forEach(function (c, i) {
          if (normPlain(st.clozePicks[i]) === normPlain(c.answer)) rightCnt++;
        });
      }

      var bankHtml = st.clozeBank.map(function (w) {
        var cls = "ed-word-chip" + (st.clozeSelectedWord === w ? " selected" : "") + (usedMap[w] ? " used" : "");
        return '<button type="button" class="' + cls + '" data-ed-word="' + esc(w) + '">' + esc(w) + '</button>';
      }).join("");

      var itemsHtml = e.clozeItems.map(function (c, i) {
        var pick = st.clozePicks[i] || "";
        var ok = st.clozeChecked && normPlain(pick) === normPlain(c.answer);
        var cls = "ed-cloze-item" + (st.clozeChecked ? (ok ? " ok" : " err") : "");
        var slotCls = "ed-slot" + (st.clozeActiveSlot === i && !st.clozeChecked ? " active-slot" : "");
        return '<div class="' + cls + '">' +
          '<strong>(' + (i + 1) + ')</strong> ' + esc(c.before) +
          '<button type="button" class="' + slotCls + '" data-ed-slot="' + i + '">' + (pick ? esc(pick) : "_____") + '</button>' +
          esc(c.after) +
          (st.clozeChecked && !ok ? '<div style="margin-top:5px;font-size:.8rem;color:var(--ed-err);"><strong>Đáp án đúng:</strong> ' + esc(c.answer) + '</div>' : '') +
        '</div>';
      }).join("");

      return '<div class="ed-panel">' +
        '<div class="ed-head">' +
          '<div><h3>🧩 Điền từ khóa vàng (Cloze)</h3>' +
          '<p class="ed-sub">Chọn 1 từ khóa ở ngân hàng từ rồi chạm vào chỗ trống để điền (hoặc chạm chỗ trống rồi chọn từ).</p></div>' +
          (st.clozeChecked ? '<span class="ed-pill ' + (rightCnt === e.clozeItems.length ? "ok" : "amber") + '">' + rightCnt + '/' + e.clozeItems.length + ' đúng</span>' : '') +
        '</div>' +
        renderEssaySelector() +
        '<div class="ed-bank" aria-label="Ngân hàng từ khóa">' + bankHtml + '</div>' +
        itemsHtml +
        '<div class="ed-controls" style="margin-top:12px;margin-bottom:0;">' +
          '<button type="button" class="ed-btn primary" id="ed-cloze-check">✓ Kiểm tra đáp án</button>' +
          '<button type="button" class="ed-btn" id="ed-cloze-reset">↻ Làm lại</button>' +
        '</div>' +
        (st.clozeChecked
          ? '<div class="ed-feedback ' + (rightCnt === e.clozeItems.length ? "ok" : "info") + '">' +
              (rightCnt === e.clozeItems.length ? "🎉 Xuất sắc! Bạn nhớ trọn bộ từ khóa vàng của câu này." : ("Bạn đúng " + rightCnt + "/" + e.clozeItems.length + " chỗ trống. Xem lại mẹo nhớ bên dưới để thuộc chắc!")) +
            '</div>' + renderMemoryCardHtml(e, { showPracticeBtn: false })
          : '') +
      '</div>';
    }

    function renderOrder() {
      var e = curEssay();
      if (st.orderList.length < 2) {
        return '<div class="ed-panel">' + renderEssaySelector() + '<div class="ed-empty">Câu này không có đủ mục dàn ý để xáo trộn.</div></div>';
      }
      var rightCnt = 0;
      if (st.orderChecked) {
        st.orderList.forEach(function (sec, i) { if (sec.index === i) rightCnt++; });
      }
      var rowsHtml = st.orderList.map(function (sec, i) {
        var ok = st.orderChecked && sec.index === i;
        var cls = "ed-order-item" + (st.orderChecked ? (ok ? " ok" : " err") : "");
        return '<div class="' + cls + '">' +
          '<span class="ed-order-num">' + (i + 1) + '</span>' +
          '<div class="ed-order-txt"><strong>' + esc(sec.label) + '</strong>' +
            (sec.summary ? '<div style="font-size:.78rem;color:var(--ed-muted);margin-top:2px;">' + esc(sec.summary) + '</div>' : '') +
            (st.orderChecked && !ok ? '<div style="font-size:.76rem;color:var(--ed-err);margin-top:3px;">Vị trí chuẩn: <strong>Bước ' + (sec.index + 1) + '</strong></div>' : '') +
          '</div>' +
          '<div class="ed-order-btns">' +
            '<button type="button" class="ed-btn sm" data-ed-move="' + i + ':-1" aria-label="Đưa lên"' + (i === 0 ? " disabled" : "") + '>↑</button>' +
            '<button type="button" class="ed-btn sm" data-ed-move="' + i + ':1" aria-label="Đưa xuống"' + (i === st.orderList.length - 1 ? " disabled" : "") + '>↓</button>' +
          '</div>' +
        '</div>';
      }).join("");

      return '<div class="ed-panel">' +
        '<div class="ed-head">' +
          '<div><h3>🔀 Sắp xếp dàn ý chuẩn điểm</h3>' +
          '<p class="ed-sub">Dùng nút ↑ / ↓ để sắp các phần đúng thứ tự Mở bài → Các luận điểm → Kết luận.</p></div>' +
          (st.orderChecked ? '<span class="ed-pill ' + (rightCnt === st.orderList.length ? "ok" : "amber") + '">' + rightCnt + '/' + st.orderList.length + ' đúng vị trí</span>' : '') +
        '</div>' +
        renderEssaySelector() +
        '<div class="ed-order-list">' + rowsHtml + '</div>' +
        '<div class="ed-controls" style="margin-top:12px;margin-bottom:0;">' +
          '<button type="button" class="ed-btn primary" id="ed-order-check">✓ Chấm thứ tự</button>' +
          '<button type="button" class="ed-btn" id="ed-order-shuffle">🎲 Trộn lại</button>' +
          '<button type="button" class="ed-btn" id="ed-order-reveal">👁 Xếp sẵn đáp án chuẩn</button>' +
        '</div>' +
        (st.orderChecked
          ? '<div class="ed-feedback ' + (rightCnt === st.orderList.length ? "ok" : "info") + '">' +
              (rightCnt === st.orderList.length ? "🎉 Chuẩn chỉnh! Bạn đã nắm chắc cấu trúc logic để ăn trọn điểm bố cục." : ("Đúng " + rightCnt + "/" + st.orderList.length + " vị trí. Bấm 👁 Xếp sẵn đáp án chuẩn nếu muốn đối chiếu nhanh.")) +
            '</div>' + renderMemoryCardHtml(e, { showPracticeBtn: false })
          : '') +
      '</div>';
    }

    function renderMatch() {
      var e = curEssay();
      if (e.matchPairs.length < 2) {
        return '<div class="ed-panel">' + renderEssaySelector() + '<div class="ed-empty">Câu này chưa đủ cặp khái niệm để ghép. Hãy chọn câu khác nhé.</div></div>';
      }
      var matchedCnt = Object.keys(st.matchMatched).length;
      var totalPairs = e.matchPairs.length;
      var done = matchedCnt === totalPairs;

      var leftHtml = st.matchLeftOrder.map(function (pIdx) {
        var pair = e.matchPairs[pIdx];
        var isM = Boolean(st.matchMatched[pIdx]);
        var isSel = st.matchSelLeft === pIdx;
        var isW = st.matchWrongPair && st.matchWrongPair.left === pIdx;
        var cls = "ed-match-card" + (isM ? " matched" : isSel ? " selected" : isW ? " wrong" : "");
        return '<button type="button" class="' + cls + '" data-ed-ml="' + pIdx + '"' + (isM ? " disabled" : "") + '>' + (isM ? "✓ " : "") + esc(pair.left) + '</button>';
      }).join("");

      var rightHtml = st.matchRightOrder.map(function (pIdx) {
        var pair = e.matchPairs[pIdx];
        var isM = Boolean(st.matchMatched[pIdx]);
        var isW = st.matchWrongPair && st.matchWrongPair.right === pIdx;
        var cls = "ed-match-card" + (isM ? " matched" : isW ? " wrong" : "");
        return '<button type="button" class="' + cls + '" data-ed-mr="' + pIdx + '"' + (isM ? " disabled" : "") + '>' + (isM ? "✓ " : "") + esc(pair.right) + '</button>';
      }).join("");

      return '<div class="ed-panel">' +
        '<div class="ed-head">' +
          '<div><h3>🔗 Ghép cặp Khái niệm ↔ Ý chính / Dẫn chứng</h3>' +
          '<p class="ed-sub">Chạm 1 ô bên trái rồi chạm ô tương ứng bên phải để nối cặp chuẩn xác.</p></div>' +
          '<span class="ed-pill ' + (done ? "ok" : "amber") + '">' + matchedCnt + '/' + totalPairs + ' cặp · Sai: ' + st.matchMistakes + '</span>' +
        '</div>' +
        renderEssaySelector() +
        '<div class="ed-match-grid">' +
          '<div class="ed-match-col">' + leftHtml + '</div>' +
          '<div class="ed-match-col">' + rightHtml + '</div>' +
        '</div>' +
        '<div class="ed-controls" style="margin-top:12px;margin-bottom:0;">' +
          '<button type="button" class="ed-btn" id="ed-match-reset">🔄 Trộn &amp; Chơi lại</button>' +
        '</div>' +
        (done
          ? '<div class="ed-feedback ok">🎉 Hoàn thành ghép đúng ' + totalPairs + '/' + totalPairs + ' cặp (số lần chọn nhầm: ' + st.matchMistakes + ').</div>' +
            renderMemoryCardHtml(e, { showPracticeBtn: false })
          : '') +
      '</div>';
    }

    function calcKeywordCoverage(text, keywords) {
      var hay = normPlain(text);
      var hits = 0;
      var details = keywords.map(function (kw) {
        var nk = normPlain(kw);
        var hit = Boolean(nk && hay.indexOf(nk) >= 0);
        if (hit) hits++;
        return { kw: kw, hit: hit };
      });
      return { hits: hits, total: keywords.length, pct: keywords.length ? Math.round((hits / keywords.length) * 100) : 0, details: details };
    }

    function renderWrite() {
      var e = curEssay();
      var cov = calcKeywordCoverage(st.writeText, e.keywords);
      var rbScore = 0;
      e.rubric.items.forEach(function (it, i) { if (st.writeRubric[i]) rbScore += Number(it.max) || 0; });
      rbScore = Math.round(rbScore * 100) / 100;

      return '<div class="ed-panel">' +
        '<div class="ed-head">' +
          '<div><h3>✍️ Phòng tập viết &amp; Máy quét từ khóa tự động</h3>' +
          '<p class="ed-sub">Gõ dàn ý hoặc bài làm. Hệ thống tự quét từ khóa vàng theo thời gian thực để bạn không bỏ sót ý.</p></div>' +
          '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
            '<span class="ed-timer" id="ed-write-clock">⏱ ' + fmtTimer(st.writeRemainSec) + '</span>' +
            '<button type="button" class="ed-btn sm" id="ed-write-timer-btn">' + (st.writeRunning ? "⏸ Dừng" : "▶ Chạy giờ") + '</button>' +
            '<button type="button" class="ed-btn sm" data-ed-wtime="600">10p</button>' +
            '<button type="button" class="ed-btn sm" data-ed-wtime="900">15p</button>' +
          '</div>' +
        '</div>' +
        renderEssaySelector() +
        '<div class="ed-write-prompt">' +
          '<strong>Đề bài:</strong> ' + esc(e.title) +
          (e.requirement ? '<div style="margin-top:4px;font-size:.82rem;color:var(--ed-muted);">' + esc(e.requirement) + '</div>' : '') +
        '</div>' +
        '<textarea id="ed-write-area" class="ed-textarea" data-allow-select="1" placeholder="Bắt đầu gõ dàn ý Mở bài – Thân bài – Kết luận &amp; ví dụ thực tiễn...">' + esc(st.writeText) + '</textarea>' +
        '<div class="ed-kw-meter">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:.82rem;font-weight:700;">' +
            '<span id="ed-kw-stat">Độ phủ từ khóa vàng: ' + cov.hits + '/' + cov.total + ' (' + cov.pct + '%)</span>' +
            '<span id="ed-word-cnt" style="color:var(--ed-muted);">' + (st.writeText.trim() ? st.writeText.trim().split(/\s+/).length : 0) + ' từ</span>' +
          '</div>' +
          '<div class="ed-kw-bar"><div class="ed-kw-fill" id="ed-kw-fill" style="width:' + cov.pct + '%;"></div></div>' +
          '<div class="ed-kw-chips" id="ed-kw-chips">' +
            cov.details.map(function (d) {
              return '<span class="ed-kw-chip' + (d.hit ? " hit" : "") + '">' + (d.hit ? "✓ " : "○ ") + esc(d.kw) + '</span>';
            }).join("") +
          '</div>' +
        '</div>' +
        '<div class="ed-controls" style="margin-bottom:4px;">' +
          '<button type="button" class="ed-btn primary" id="ed-write-toggle-sample">' + (st.writeShowSample ? "🙈 Ẩn đáp án &amp; mẹo nhớ" : "👁 Đối chiếu đáp án &amp; mẹo nhớ") + '</button>' +
          '<button type="button" class="ed-btn" id="ed-write-clear">↻ Xóa nháp</button>' +
          '<span class="ed-pill ok" id="ed-rubric-score" style="margin-left:auto;">Điểm tự chấm: ' + rbScore + ' / ' + e.rubric.maxScore + 'đ</span>' +
        '</div>' +
        '<div class="ed-rubric-list">' +
          e.rubric.items.map(function (r, i) {
            var chk = Boolean(st.writeRubric[i]);
            return '<div class="ed-rubric-row">' +
              '<label><input type="checkbox" data-ed-rb="' + i + '"' + (chk ? " checked" : "") + ' /><span>' + esc(r.criterion) + '</span></label>' +
              '<span class="ed-rubric-pts">+' + r.max + 'đ</span>' +
            '</div>';
          }).join("") +
        '</div>' +
        (st.writeShowSample
          ? renderMemoryCardHtml(e, { showPracticeBtn: false }) + '<div class="ed-sample-box"><strong>Đáp án tham chiếu:</strong>\n' + esc(e.plain) + '</div>'
          : '') +
      '</div>';
    }

    function paint() {
      var html = "";
      if (st.mode === "mnemonics") html = renderMnemonics();
      else if (st.mode === "cloze") html = renderCloze();
      else if (st.mode === "order") html = renderOrder();
      else if (st.mode === "match") html = renderMatch();
      else html = renderWrite();
      containerEl.innerHTML = html;
      bind();
    }

    function bind() {
      var sel = containerEl.querySelector("#ed-essay-select");
      if (sel) sel.addEventListener("change", function () {
        st.idx = Number(sel.value) || 0;
        initEssayModeState();
        paint();
      });
      var rnd = containerEl.querySelector("#ed-btn-random");
      if (rnd) rnd.addEventListener("click", function () {
        if (essays.length > 1) {
          var next = Math.floor(Math.random() * essays.length);
          if (next === st.idx) next = (st.idx + 1) % essays.length;
          st.idx = next;
        }
        initEssayModeState();
        paint();
      });

      // Mnemonics
      containerEl.querySelectorAll("[data-ed-mnem-ch]").forEach(function (b) {
        b.addEventListener("click", function () { st.mnemCh = b.getAttribute("data-ed-mnem-ch"); paint(); });
      });
      var chkMask = containerEl.querySelector("#ed-chk-mnem-mask");
      if (chkMask) chkMask.addEventListener("change", function () { st.mnemMask = chkMask.checked; paint(); });
      containerEl.querySelectorAll("[data-ed-reveal]").forEach(function (el) {
        el.addEventListener("click", function () { el.classList.toggle("revealed"); });
      });
      containerEl.querySelectorAll("[data-ed-mnem-done]").forEach(function (cb) {
        cb.addEventListener("change", function () {
          var id = cb.getAttribute("data-ed-mnem-done");
          prog.mnemDone[id] = cb.checked;
          saveProgress(storageKey, prog);
          paint();
        });
      });
      containerEl.querySelectorAll("[data-ed-switch]").forEach(function (b) {
        b.addEventListener("click", function () {
          var targetMode = b.getAttribute("data-ed-switch");
          var targetId = b.getAttribute("data-ed-focus");
          if (typeof opts.onModeChange === "function") {
            opts.onModeChange(targetMode, targetId);
          } else {
            st.mode = targetMode;
            var fi = essays.findIndex(function (e) { return e.id === targetId; });
            if (fi >= 0) st.idx = fi;
            initEssayModeState();
            paint();
          }
        });
      });

      // Cloze
      containerEl.querySelectorAll("[data-ed-word]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (st.clozeChecked) return;
          var w = b.getAttribute("data-ed-word");
          var e = curEssay();
          if (st.clozeActiveSlot != null && st.clozeActiveSlot < e.clozeItems.length) {
            st.clozePicks[st.clozeActiveSlot] = w;
            // auto move to next empty slot
            var nextEmpty = -1;
            for (var i = 0; i < e.clozeItems.length; i++) {
              if (!st.clozePicks[i]) { nextEmpty = i; break; }
            }
            st.clozeActiveSlot = nextEmpty >= 0 ? nextEmpty : st.clozeActiveSlot;
            st.clozeSelectedWord = null;
          } else {
            st.clozeSelectedWord = w;
          }
          paint();
        });
      });
      containerEl.querySelectorAll("[data-ed-slot]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (st.clozeChecked) return;
          var idx = Number(b.getAttribute("data-ed-slot"));
          if (st.clozeSelectedWord) {
            st.clozePicks[idx] = st.clozeSelectedWord;
            st.clozeSelectedWord = null;
          } else if (st.clozePicks[idx] && st.clozeActiveSlot === idx) {
            delete st.clozePicks[idx];
          }
          st.clozeActiveSlot = idx;
          paint();
        });
      });
      var cChk = containerEl.querySelector("#ed-cloze-check");
      if (cChk) cChk.addEventListener("click", function () {
        st.clozeChecked = true;
        var e = curEssay();
        var ok = e.clozeItems.filter(function (c, i) { return normPlain(st.clozePicks[i]) === normPlain(c.answer); }).length;
        prog.drillScores["cloze:" + e.id] = { ok: ok, total: e.clozeItems.length, ts: Date.now() };
        saveProgress(storageKey, prog);
        paint();
      });
      var cRst = containerEl.querySelector("#ed-cloze-reset");
      if (cRst) cRst.addEventListener("click", function () { initEssayModeState(); paint(); });

      // Order
      containerEl.querySelectorAll("[data-ed-move]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-ed-move").split(":");
          var i = Number(parts[0]);
          var delta = Number(parts[1]);
          var j = i + delta;
          if (j < 0 || j >= st.orderList.length) return;
          var tmp = st.orderList[i]; st.orderList[i] = st.orderList[j]; st.orderList[j] = tmp;
          st.orderChecked = false;
          paint();
        });
      });
      var oChk = containerEl.querySelector("#ed-order-check");
      if (oChk) oChk.addEventListener("click", function () {
        st.orderChecked = true;
        var ok = st.orderList.filter(function (s, i) { return s.index === i; }).length;
        prog.drillScores["order:" + curEssay().id] = { ok: ok, total: st.orderList.length, ts: Date.now() };
        saveProgress(storageKey, prog);
        paint();
      });
      var oShuf = containerEl.querySelector("#ed-order-shuffle");
      if (oShuf) oShuf.addEventListener("click", function () { initEssayModeState(); paint(); });
      var oRev = containerEl.querySelector("#ed-order-reveal");
      if (oRev) oRev.addEventListener("click", function () {
        st.orderList = curEssay().sections.slice().sort(function (a, b) { return a.index - b.index; });
        st.orderChecked = true;
        paint();
      });

      // Match
      containerEl.querySelectorAll("[data-ed-ml]").forEach(function (b) {
        b.addEventListener("click", function () {
          st.matchSelLeft = Number(b.getAttribute("data-ed-ml"));
          st.matchWrongPair = null;
          paint();
        });
      });
      containerEl.querySelectorAll("[data-ed-mr]").forEach(function (b) {
        b.addEventListener("click", function () {
          var rIdx = Number(b.getAttribute("data-ed-mr"));
          if (st.matchSelLeft == null) return;
          if (st.matchSelLeft === rIdx) {
            st.matchMatched[rIdx] = true;
            st.matchSelLeft = null;
            st.matchWrongPair = null;
            var e = curEssay();
            if (Object.keys(st.matchMatched).length === e.matchPairs.length) {
              prog.drillScores["match:" + e.id] = { ok: e.matchPairs.length, mistakes: st.matchMistakes, ts: Date.now() };
              saveProgress(storageKey, prog);
            }
          } else {
            st.matchMistakes++;
            st.matchWrongPair = { left: st.matchSelLeft, right: rIdx };
            st.matchSelLeft = null;
          }
          paint();
        });
      });
      var mRst = containerEl.querySelector("#ed-match-reset");
      if (mRst) mRst.addEventListener("click", function () { initEssayModeState(); paint(); });

      // Write
      var wa = containerEl.querySelector("#ed-write-area");
      if (wa) wa.addEventListener("input", function () {
        st.writeText = wa.value;
        var e = curEssay();
        var cov = calcKeywordCoverage(st.writeText, e.keywords);
        var statEl = containerEl.querySelector("#ed-kw-stat");
        if (statEl) statEl.textContent = "Độ phủ từ khóa vàng: " + cov.hits + "/" + cov.total + " (" + cov.pct + "%)";
        var wEl = containerEl.querySelector("#ed-word-cnt");
        if (wEl) wEl.textContent = (st.writeText.trim() ? st.writeText.trim().split(/\s+/).length : 0) + " từ";
        var fill = containerEl.querySelector("#ed-kw-fill");
        if (fill) fill.style.width = cov.pct + "%";
        var chips = containerEl.querySelector("#ed-kw-chips");
        if (chips) chips.innerHTML = cov.details.map(function (d) {
          return '<span class="ed-kw-chip' + (d.hit ? " hit" : "") + '">' + (d.hit ? "✓ " : "○ ") + esc(d.kw) + '</span>';
        }).join("");
      });
      var wSample = containerEl.querySelector("#ed-write-toggle-sample");
      if (wSample) wSample.addEventListener("click", function () { st.writeShowSample = !st.writeShowSample; paint(); });
      var wClear = containerEl.querySelector("#ed-write-clear");
      if (wClear) wClear.addEventListener("click", function () { st.writeText = ""; st.writeRubric = {}; paint(); });
      containerEl.querySelectorAll("[data-ed-rb]").forEach(function (cb) {
        cb.addEventListener("change", function () {
          st.writeRubric[cb.getAttribute("data-ed-rb")] = cb.checked;
          var e = curEssay();
          var rbScore = 0;
          e.rubric.items.forEach(function (it, i) { if (st.writeRubric[i]) rbScore += Number(it.max) || 0; });
          rbScore = Math.round(rbScore * 100) / 100;
          prog.writeScores[e.id] = { score: rbScore, max: e.rubric.maxScore, ts: Date.now() };
          saveProgress(storageKey, prog);
          var scEl = containerEl.querySelector("#ed-rubric-score");
          if (scEl) scEl.textContent = "Điểm tự chấm: " + rbScore + " / " + e.rubric.maxScore + "đ";
        });
      });
      var wtBtn = containerEl.querySelector("#ed-write-timer-btn");
      if (wtBtn) wtBtn.addEventListener("click", function () {
        if (st.writeRunning) {
          stopTimer();
          paint();
          return;
        }
        st.writeRunning = true;
        wtBtn.textContent = "⏸ Dừng";
        containerEl._edTimerId = setInterval(function () {
          if (!st.writeRunning) { stopTimer(); return; }
          st.writeRemainSec = Math.max(0, st.writeRemainSec - 1);
          var clk = containerEl.querySelector("#ed-write-clock");
          if (clk) clk.textContent = "⏱ " + fmtTimer(st.writeRemainSec);
          if (st.writeRemainSec <= 0) {
            stopTimer();
            var btn = containerEl.querySelector("#ed-write-timer-btn");
            if (btn) btn.textContent = "▶ Hết giờ";
          }
        }, 1000);
      });
      containerEl.querySelectorAll("[data-ed-wtime]").forEach(function (b) {
        b.addEventListener("click", function () {
          stopTimer();
          st.writeRemainSec = Number(b.getAttribute("data-ed-wtime")) || 900;
          paint();
        });
      });
    }

    paint();
    return { destroy: stopTimer };
  }

  window.LMSEssayDrills = {
    MODES: MODES,
    esc: esc,
    extractKeywords: extractKeywords,
    normalizeEssay: normalizeEssay,
    normalizeEssays: normalizeEssays,
    renderToolbarHtml: renderToolbarHtml,
    renderMemoryCardHtml: renderMemoryCardHtml,
    mountPanel: mountPanel
  };
})();
