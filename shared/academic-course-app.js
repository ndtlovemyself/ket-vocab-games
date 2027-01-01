/*
 * LMS Của NDT — Shared Academic Course Engine (Strict CSP, Zero Locked-Content Leak)
 * Lazy-loads `./vip-data.js` ONLY when paywall.isUnlocked() === true.
 */
(function () {
  "use strict";

  var ZALO_GROUP = "https://zalo.me/g/nk7upmyfxtf8oxzushj1";
  var SUPPORT_TEXT = "Nguyễn Đức Thịnh · 0876526310";
  var LETTERS = ["A", "B", "C", "D", "E"];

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
      var h = esc(r.t);
      if (r.b) h = "<strong>" + h + "</strong>";
      if (r.i) h = "<em>" + h + "</em>";
      return h;
    }).join("");
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function openImageLightbox(src, caption) {
    var old = document.getElementById("ac-img-lightbox");
    if (old) old.remove();
    var ov = document.createElement("div");
    ov.id = "ac-img-lightbox";
    ov.className = "ac-modal-overlay ac-lightbox";
    ov.setAttribute("role", "dialog");
    ov.innerHTML =
      '<div style="text-align:center;">' +
        '<img src="' + esc(src) + '" alt="' + esc(caption || "") + '" />' +
        (caption ? '<p style="color:#FFFFFF;margin:10px 0 0;font-size:.9rem;">' + esc(caption) + '</p>' : '') +
        '<div style="margin-top:10px;"><button type="button" class="ac-btn sm" id="ac-lb-close">✕ Đóng</button></div>' +
      '</div>';
    document.body.appendChild(ov);
    function close() { ov.remove(); document.removeEventListener("keydown", onEsc); }
    function onEsc(e) { if (e.key === "Escape") close(); }
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    ov.querySelector("#ac-lb-close").addEventListener("click", close);
    document.addEventListener("keydown", onEsc);
  }

  function mountCourse(cfg) {
    var root = document.getElementById("course-root");
    var FREE = window[cfg.freeGlobal];
    if (!root || !FREE) return;

    var STORAGE_KEY = cfg.localKey;
    var FREE_CH = cfg.freeChapterNum != null ? Number(cfg.freeChapterNum) : 1;
    var DEFAULT_CH = FREE_CH > 0 ? FREE_CH : 1;
    var HAS_PRIVATE_GATE = Boolean(cfg.privateCourseId);
    var authSettled = !HAS_PRIVATE_GATE || !(window.KETAuth && window.KETAuth.configured);
    var pw = window.LMSCoursePaywall.create(cfg);
    if (cfg.paywallGlobal) window[cfg.paywallGlobal] = pw;

    var vipData = null;
    var vipLoading = false;
    var vipError = "";

    var hasQuiz = !cfg.essayOnly && (Number(FREE.meta && FREE.meta.totalMcqs) || 0) > 0;
    var state = {
      tab: cfg.defaultTab || "study",
      studyCh: DEFAULT_CH,
      quizCh: DEFAULT_CH,
      quizMode: "all",   // all | batch15 | batch25 | wrong | search
      studyQuery: "",
      searchQuery: "",
      session: null,     // { items, idx, answers, revealed, title, isExam, startMs, durationSec, done }
      examTimer: null,
      practiceSub: cfg.defaultPracticeSub || "tf",  // tf | essay | cases
      essayCh: "all",
      essayQuery: "",
      essayDrillMode: "outline", // outline | mnemonics | cloze | order | match
      essayDrillFocusId: null
    };

    function loadStore() {
      var def = { masteredIds: [], wrongIds: [], attempts: 0, correctAttempts: 0, examHistory: [], recallDone: {} };
      try {
        var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
        if (!raw || typeof raw !== "object") return def;
        if (Array.isArray(raw.masteredIds)) def.masteredIds = raw.masteredIds;
        if (Array.isArray(raw.wrongIds)) def.wrongIds = raw.wrongIds;
        def.attempts = Number(raw.attempts) || 0;
        def.correctAttempts = Number(raw.correctAttempts) || 0;
        if (Array.isArray(raw.examHistory)) def.examHistory = raw.examHistory.slice(-25);
        if (raw.recallDone && typeof raw.recallDone === "object") def.recallDone = raw.recallDone;
      } catch (_e) {}
      return def;
    }

    var store = loadStore();
    function saveStore() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (_e) {}
    }

    function getPrivateAccess() {
      if (!HAS_PRIVATE_GATE) return { allowed: true, reason: "public" };
      if (!window.LMSPrivateCourses || typeof window.LMSPrivateCourses.checkPageAccess !== "function") {
        return { allowed: false, reason: "denied", signedIn: false, isAdmin: false, course: null };
      }
      var u = window.KETAuth && typeof window.KETAuth.getUser === "function" ? window.KETAuth.getUser() : null;
      return window.LMSPrivateCourses.checkPageAccess(cfg.privateCourseId, u);
    }

    function isUnlocked() { return pw.isUnlocked(); }
    function isChapterAccessible(chNum) { return (FREE_CH > 0 && Number(chNum) <= FREE_CH) || isUnlocked(); }

    function ensureVipLoaded() {
      if (!getPrivateAccess().allowed || !isUnlocked()) return;
      if (vipData || vipLoading) return;
      if (window[cfg.vipGlobal]) {
        vipData = window[cfg.vipGlobal];
        render();
        return;
      }
      vipLoading = true;
      vipError = "";
      var s = document.createElement("script");
      s.src = "./vip-data.js?v=" + encodeURIComponent(cfg.dataVersion || "202612c3");
      s.async = true;
      s.onload = function () {
        vipLoading = false;
        vipData = window[cfg.vipGlobal] || null;
        if (!vipData) vipError = "Không đọc được dữ liệu VIP. Vui lòng tải lại trang.";
        render();
      };
      s.onerror = function () {
        vipLoading = false;
        vipError = "Chưa tải được dữ liệu VIP (vip-data.js). Kiểm tra kết nối mạng và thử lại.";
        render();
      };
      document.head.appendChild(s);
    }

    function getChaptersMeta() { return Array.isArray(FREE.chapters) ? FREE.chapters : []; }

    function getAllStudyChapters() {
      var list = (FREE.studyChapters || []).slice();
      if (isUnlocked() && vipData && Array.isArray(vipData.studyChapters)) {
        list = list.concat(vipData.studyChapters);
      }
      var seen = {};
      return list.filter(function (c) {
        if (seen[c.num]) return false;
        seen[c.num] = true;
        return true;
      }).sort(function (a, b) { return a.num - b.num; });
    }

    function getAccessibleMcqs() {
      var list = (FREE.mcqs || []).slice();
      if (isUnlocked() && vipData && Array.isArray(vipData.mcqs)) {
        list = list.concat(vipData.mcqs);
      }
      return list;
    }

    function getAccessibleTf() {
      var list = (FREE.tf || []).slice();
      if (isUnlocked() && vipData && Array.isArray(vipData.tf)) list = list.concat(vipData.tf);
      return list;
    }

    function getAccessibleEssays() {
      var list = (FREE.essays || []).slice();
      if (isUnlocked() && vipData && Array.isArray(vipData.essays)) list = list.concat(vipData.essays);
      if (list.some(function (it) { return typeof it.order === "number"; })) {
        list.sort(function (a, b) {
          var oa = typeof a.order === "number" ? a.order : 9999;
          var ob = typeof b.order === "number" ? b.order : 9999;
          return oa - ob;
        });
      }
      return list;
    }

    function getAccessibleCases() {
      var list = (FREE.cases || []).slice();
      if (isUnlocked() && vipData && Array.isArray(vipData.cases)) list = list.concat(vipData.cases);
      return list;
    }

    function buildItem(q, doShuffle) {
      var idxs = q.options.map(function (_o, i) { return i; });
      if (doShuffle && !q.options.some(function (o) { return /cả\s*(2|3|4|hai|ba|bốn|tất cả)|đáp án (trên|khác)|tất cả đều/i.test(o); })) {
        idxs = shuffle(idxs);
      }
      return {
        q: q,
        displayOpts: idxs.map(function (orig) { return q.options[orig]; }),
        correctDisplay: idxs.indexOf(Number(q.answer))
      };
    }

    function clearExamTimer() {
      if (state.examTimer) { clearInterval(state.examTimer); state.examTimer = null; }
    }

    function startQuiz(pool, title, isExam, durationSec) {
      clearExamTimer();
      var chosen = isExam ? shuffle(pool).slice(0, Math.min(pool.length, cfg.examMcqCount || 30)) : pool;
      if (!chosen.length) return;
      state.session = {
        items: chosen.map(function (q) { return buildItem(q, isExam); }),
        idx: 0,
        answers: {},
        revealed: {},
        title: title,
        isExam: Boolean(isExam),
        startMs: Date.now(),
        durationSec: durationSec || 0,
        done: false
      };
      if (isExam && durationSec > 0) {
        state.examTimer = setInterval(function () {
          if (!state.session || state.session.done) { clearExamTimer(); return; }
          var left = Math.max(0, state.session.durationSec - Math.floor((Date.now() - state.session.startMs) / 1000));
          var el = document.getElementById("ac-exam-timer");
          if (el) el.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
          if (left <= 0) finishExam();
        }, 500);
      }
      render();
    }

    function finishExam() {
      clearExamTimer();
      var s = state.session;
      if (!s || s.done) return;
      var okCnt = 0;
      s.items.forEach(function (it, i) {
        var isOk = s.answers[i] === it.correctDisplay;
        if (isOk) okCnt++;
        recordOutcome(it.q.id, isOk);
      });
      s.done = true;
      var score10 = s.items.length ? Math.round((okCnt / s.items.length) * 100) / 10 : 0;
      store.examHistory.unshift({
        ts: Date.now(),
        title: s.title,
        correct: okCnt,
        total: s.items.length,
        score: score10
      });
      store.examHistory = store.examHistory.slice(0, 25);
      saveStore();
      render();
    }

    function recordOutcome(qid, ok) {
      store.attempts += 1;
      if (ok) {
        store.correctAttempts += 1;
        if (store.masteredIds.indexOf(qid) < 0) store.masteredIds.push(qid);
        store.wrongIds = store.wrongIds.filter(function (x) { return x !== qid; });
      } else {
        if (store.wrongIds.indexOf(qid) < 0) store.wrongIds.push(qid);
      }
      saveStore();
    }

    function normalizeStudyText(s) {
      return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").trim();
    }

    function blockPlainText(b) {
      if (!b) return "";
      if (b.text) return String(b.text);
      if (Array.isArray(b.runs)) return b.runs.map(function (r) { return r && r.t ? r.t : ""; }).join("");
      if (Array.isArray(b.rows)) return b.rows.map(function (row) { return Array.isArray(row) ? row.join(" ") : ""; }).join(" ");
      return "";
    }

    function renderStudyHitsHtml(query) {
      var q = normalizeStudyText(query);
      if (!q) return "";
      var toks = q.split(/\s+/);
      var chapters = getAllStudyChapters();
      var hits = [];
      for (var ci = 0; ci < chapters.length && hits.length < 12; ci++) {
        var ch = chapters[ci];
        var h3Idx = -1;
        var curH3 = ch.title || ("Chương " + ch.num);
        var blocks = ch.blocks || [];
        for (var bi = 0; bi < blocks.length && hits.length < 12; bi++) {
          var b = blocks[bi];
          if (b && b.type === "h3") {
            h3Idx += 1;
            curH3 = String(b.text || "");
          }
          var txt = blockPlainText(b);
          if (!txt) continue;
          var hay = normalizeStudyText(txt + " " + curH3);
          if (toks.every(function (t) { return hay.indexOf(t) >= 0; })) {
            var snip = txt.length > 120 ? txt.slice(0, 120) + "…" : txt;
            hits.push({ chNum: ch.num, chTitle: ch.title, secId: h3Idx >= 0 ? ("ac-sec-" + h3Idx) : "", heading: curH3, snippet: snip });
          }
        }
      }
      if (!hits.length) {
        return '<div class="ac-study-hit" style="cursor:default;"><span>Không tìm thấy nội dung khớp "' + esc(query) + '" trong các chương đã mở.</span></div>';
      }
      return hits.map(function (h) {
        return '<button type="button" class="ac-study-hit" data-hit-ch="' + h.chNum + '" data-hit-sec="' + esc(h.secId) + '">' +
          '<strong>Chương ' + h.chNum + ' · ' + esc(h.heading) + '</strong>' +
          '<span>' + esc(h.snippet) + '</span>' +
        '</button>';
      }).join("");
    }

    function renderBlocks(blocks) {
      var h3Count = 0;
      return (blocks || []).map(function (b) {
        if (b.type === "h3") {
          var id = "ac-sec-" + (h3Count++);
          return '<h3 id="' + id + '">' + esc(b.text) + "</h3>";
        }
        if (b.type === "h4") return "<h4>" + esc(b.text) + "</h4>";
        if (b.type === "p") return "<p>" + renderRuns(b.runs) + "</p>";
        if (b.type === "callout") {
          return '<div class="ac-callout"><strong>' + esc(b.title || "Lưu ý quan trọng") + '</strong>' + esc(b.text) + '</div>';
        }
        if (b.type === "code") {
          return '<pre class="ac-code"><code>' + esc(b.text) + '</code></pre>';
        }
        if (b.type === "table" && Array.isArray(b.rows) && b.rows.length) {
          var head = "<tr>" + b.rows[0].map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>";
          var body = b.rows.slice(1).map(function (row) {
            return "<tr>" + row.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
          }).join("");
          return '<div class="ac-table-wrap"><table class="ac-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>';
        }
        if (b.type === "figure") {
          return '<figure class="ac-figure"><img src="' + esc(b.src) + '" alt="' + esc(b.caption || "") + '" loading="lazy" data-zoom-src="' + esc(b.src) + '" data-zoom-cap="' + esc(b.caption || "") + '" /><figcaption>' + esc(b.caption || "") + ' (Bấm ảnh để phóng to)</figcaption></figure>';
        }
        return "";
      }).join("");
    }

    function renderLockCard(label) {
      var priceTxt = pw.formatVnd(pw.getPrice ? pw.getPrice() : cfg.priceVnd);
      var recheckBtn = ' <button type="button" class="ac-btn" data-recheck-paywall="1">↻ Kiểm tra đã mở khóa</button>';
      if (cfg.lockNoteHtml) {
        return '<div class="ac-lock-card">' +
          '<h3>🔒 ' + esc(label) + ' đã khóa (Gói VIP ' + esc(priceTxt) + ')</h3>' +
          '<p>' + cfg.lockNoteHtml + '</p>' +
          '<div class="ac-lock-actions">' +
            '<button type="button" class="ac-btn amber" data-open-paywall="1">🔓 Mở Full ' + esc(cfg.shortTitle || cfg.title) + ' — ' + esc(priceTxt) + '</button>' +
            recheckBtn +
          '</div>' +
        '</div>';
      }
      var extra = cfg.hasPracticeTab ? " &amp; Tự luận" : "";
      return '<div class="ac-lock-card">' +
        '<h3>🔒 ' + esc(label) + ' đã khóa (Gói VIP ' + esc(priceTxt) + ')</h3>' +
        '<p>Học thử miễn phí <strong>Chương 1</strong> (cả Tài liệu có hình minh họa, Trắc nghiệm' + extra + '). Mở khóa trọn đời qua Ví MoMo để học toàn bộ chương còn lại.</p>' +
        '<button type="button" class="ac-btn amber" data-open-paywall="1">🔓 Mở Full ' + esc(cfg.shortTitle || cfg.title) + ' — ' + esc(priceTxt) + '</button>' +
      '</div>';
    }

    function renderStudyTab() {
      var metas = getChaptersMeta();
      var cards = metas.map(function (m) {
        var acc = isChapterAccessible(m.num);
        var cls = "ac-chap-card" + (state.studyCh === m.num ? " active" : "") + (!acc ? " locked" : "");
        return '<button type="button" class="' + cls + '" data-study-ch="' + m.num + '">' +
          '<div class="ac-chap-head"><span>Chương ' + m.num + '</span>' +
          (FREE_CH > 0 && m.num <= FREE_CH ? '<span class="ac-pill free">Miễn phí</span>' : (acc ? '<span class="ac-pill vip">Đã mở</span>' : '<span class="ac-pill lock">🔒 ' + (FREE_CH === 0 ? esc(pw.formatShort ? pw.formatShort(pw.getPrice()) : "VIP") : "VIP") + '</span>')) +
          '</div><strong>' + esc(m.title.replace(/^Chương\s+\d+\.\s*|^Chuyên đề\s+\d+\.\s*/i, "")) + '</strong>' +
          '<span style="font-size:.8rem;color:var(--ac-muted);">' +
          (hasQuiz
            ? ((m.mcqCount || 0) + ' câu TN')
            : ((m.essayCount || 0) + ' tự luận' + (m.caseCount ? ' · ' + m.caseCount + ' tình huống' : ''))) +
          '</span></button>';
      }).join("");

      var content = "";
      if (!isChapterAccessible(state.studyCh)) {
        content = renderLockCard("Tài liệu Chương " + state.studyCh);
      } else if (vipLoading && state.studyCh > FREE_CH) {
        content = '<div class="ac-card"><p>⏳ Đang tải tài liệu VIP...</p></div>';
      } else if (vipError && state.studyCh > FREE_CH) {
        content = '<div class="ac-card"><p style="color:var(--ac-err);">' + esc(vipError) + '</p></div>';
      } else {
        var ch = getAllStudyChapters().find(function (c) { return c.num === state.studyCh; });
        if (!ch) {
          content = '<div class="ac-card"><p>Đang tải nội dung chương...</p></div>';
        } else {
          var recall = (ch.recallPrompts || []).map(function (p, i) {
            var rk = ch.id + "_" + i;
            var checked = Boolean(store.recallDone[rk]);
            return '<label class="ac-recall-item"><input type="checkbox" data-recall-key="' + esc(rk) + '"' + (checked ? " checked" : "") + ' /><span>' + esc(p) + '</span></label>';
          }).join("");
          var tocItems = [];
          var tocIdx = 0;
          (ch.blocks || []).forEach(function (b) {
            if (b && b.type === "h3" && b.text) {
              tocItems.push({ id: "ac-sec-" + (tocIdx++), text: String(b.text) });
            }
          });
          var tocHtml = tocItems.length >= 2
            ? '<div class="ac-toc-bar" aria-label="Mục lục nhanh chương"><span class="ac-toc-lbl">📑 Mục lục:</span>' +
                tocItems.map(function (t) {
                  return '<button type="button" class="ac-toc-pill" data-toc-jump="' + esc(t.id) + '">' + esc(t.text) + '</button>';
                }).join("") +
              '</div>'
            : "";
          content = '<article class="ac-card ac-study-body">' +
            '<h2 style="margin-top:0;">' + esc(ch.title) + '</h2>' +
            tocHtml +
            (ch.mindmapHints ? '<div class="ac-callout"><strong>🗺 Sơ đồ trọng tâm</strong>' + esc(ch.mindmapHints) + '</div>' : '') +
            renderBlocks(ch.blocks) +
            (recall ? '<div class="ac-recall-box"><strong>✅ Tự kiểm tra Active Recall (bấm đánh dấu khi đã nhớ):</strong>' + recall + '</div>' : '') +
          '</article>';
        }
      }
      var hasQuery = Boolean(state.studyQuery && state.studyQuery.trim());
      var lookupHtml = (FREE_CH === 0 && !isUnlocked())
        ? ""
        : ('<div class="ac-study-lookup">' +
            '<input type="search" id="ac-study-search" class="ac-input" placeholder="🔍 Tra cứu nhanh khái niệm, mục lục trong các chương đã mở..." value="' + esc(state.studyQuery) + '" aria-label="Tra cứu nhanh tài liệu" />' +
            '<div id="ac-study-hits" class="ac-study-hits' + (hasQuery ? "" : " hidden") + '">' + (hasQuery ? renderStudyHitsHtml(state.studyQuery) : "") + '</div>' +
          '</div>');
      return '<div class="ac-chap-grid">' + cards + '</div>' + lookupHtml + content;
    }

    function renderQuizSession() {
      var s = state.session;
      if (s.done) {
        var ok = 0;
        s.items.forEach(function (it, i) { if (s.answers[i] === it.correctDisplay) ok++; });
        var score10 = s.items.length ? ((ok / s.items.length) * 10).toFixed(1) : "0.0";
        var review = s.items.map(function (it, i) {
          var pick = s.answers[i];
          var right = pick === it.correctDisplay;
          var rImg = it.q.img
            ? '<figure class="ac-figure ac-q-figure"><img src="' + esc(it.q.img) + '" alt="' + esc(it.q.imgCaption || "Hình minh họa câu hỏi") + '" loading="lazy" data-zoom-src="' + esc(it.q.img) + '" data-zoom-cap="' + esc(it.q.imgCaption || "") + '" /><figcaption>' + esc(it.q.imgCaption || "Hình minh họa") + ' (Bấm ảnh để phóng to)</figcaption></figure>'
            : "";
          return '<div class="ac-card" style="padding:12px 14px;margin-bottom:8px;">' +
            '<div style="font-weight:700;color:' + (right ? "var(--ac-ok)" : "var(--ac-err)") + ';">' + (right ? "✓ Đúng" : "✕ Sai") + ' · Câu ' + (i + 1) + ': ' + esc(it.q.q) + '</div>' +
            rImg +
            '<div style="font-size:.86rem;margin-top:4px;">Bạn chọn: <strong>' + (pick != null ? LETTERS[pick] + ". " + esc(it.displayOpts[pick]) : "Bỏ trống") + '</strong> · Đáp án đúng: <strong>' + LETTERS[it.correctDisplay] + ". " + esc(it.displayOpts[it.correctDisplay]) + '</strong></div>' +
            (it.q.explain ? '<div class="ac-explain">' + esc(it.q.explain) + '</div>' : '') +
          '</div>';
        }).join("");
        return '<div class="ac-card">' +
          '<h2 style="margin-top:0;">🎉 Hoàn thành: ' + esc(s.title) + '</h2>' +
          '<p style="font-size:1.2rem;"><strong>Điểm: ' + score10 + ' / 10</strong> (' + ok + '/' + s.items.length + ' câu đúng)</p>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="ac-btn primary" id="ac-sess-exit">← Quay lại danh sách chương</button>' +
          '</div></div>' + review;
      }

      var item = s.items[s.idx];
      var chosen = s.answers[s.idx];
      var isRev = Boolean(s.revealed[s.idx]) && !s.isExam;
      var pct = Math.round(((s.idx + 1) / s.items.length) * 100);
      var timerHtml = s.isExam && s.durationSec > 0
        ? '<span class="ac-pill lock" id="ac-exam-timer">' + Math.floor(Math.max(0, s.durationSec - Math.floor((Date.now() - s.startMs) / 1000)) / 60) + ':' + String(Math.max(0, s.durationSec - Math.floor((Date.now() - s.startMs) / 1000)) % 60).padStart(2, "0") + '</span>'
        : '';

      var optsHtml = item.displayOpts.map(function (txt, oi) {
        var cls = "ac-opt";
        if (isRev) {
          if (oi === item.correctDisplay) cls += " correct";
          else if (oi === chosen) cls += " wrong";
        } else if (oi === chosen) {
          cls += " selected";
        }
        return '<button type="button" class="' + cls + '" data-pick-opt="' + oi + '"' + (isRev ? " disabled" : "") + '>' +
          '<span class="ac-opt-key">' + LETTERS[oi] + '</span><span>' + esc(txt) + '</span></button>';
      }).join("");

      var qImgHtml = item.q.img
        ? '<figure class="ac-figure ac-q-figure"><img src="' + esc(item.q.img) + '" alt="' + esc(item.q.imgCaption || "Hình minh họa câu hỏi") + '" loading="lazy" data-zoom-src="' + esc(item.q.img) + '" data-zoom-cap="' + esc(item.q.imgCaption || "") + '" /><figcaption>' + esc(item.q.imgCaption || "Hình minh họa") + ' (Bấm ảnh để phóng to)</figcaption></figure>'
        : "";

      return '<div class="ac-card">' +
        '<div class="ac-q-meta"><span>' + esc(s.title) + ' · Câu ' + (s.idx + 1) + '/' + s.items.length + '</span><span>' + timerHtml + ' <button type="button" class="ac-btn sm" id="ac-sess-exit">✕ Thoát</button></span></div>' +
        '<div class="ac-progress-track"><div class="ac-progress-fill" style="width:' + pct + '%;"></div></div>' +
        (item.q.topic ? '<span class="ac-pill vip">' + esc(item.q.topic) + '</span>' : '') +
        '<div class="ac-q-stem">' + esc(item.q.q) + '</div>' +
        qImgHtml +
        '<div class="ac-opts">' + optsHtml + '</div>' +
        (isRev && item.q.explain ? '<div class="ac-explain"><strong>Giải thích:</strong> ' + esc(item.q.explain) + '</div>' : '') +
        '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:16px;">' +
          '<button type="button" class="ac-btn" id="ac-q-prev"' + (s.idx === 0 ? " disabled" : "") + '>← Câu trước</button>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            (s.isExam
              ? '<button type="button" class="ac-btn amber" id="ac-exam-submit">✅ Nộp bài chấm điểm</button>'
              : (s.idx === s.items.length - 1 ? '<button type="button" class="ac-btn amber" id="ac-exam-submit">✅ Hoàn tất phiên ôn</button>' : '')) +
            '<button type="button" class="ac-btn primary" id="ac-q-next"' + (s.idx === s.items.length - 1 ? " disabled" : "") + '>Câu tiếp →</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }

    function renderQuizTab() {
      if (state.session) return renderQuizSession();
      var metas = getChaptersMeta();
      var allMcqs = getAccessibleMcqs();
      var cards = metas.map(function (m) {
        var acc = isChapterAccessible(m.num);
        var cls = "ac-chap-card" + (state.quizCh === m.num ? " active" : "") + (!acc ? " locked" : "");
        return '<button type="button" class="' + cls + '" data-quiz-ch="' + m.num + '">' +
          '<div class="ac-chap-head"><span>Chương ' + m.num + '</span>' +
          (FREE_CH > 0 && m.num <= FREE_CH ? '<span class="ac-pill free">Miễn phí</span>' : (acc ? '<span class="ac-pill vip">Đã mở</span>' : '<span class="ac-pill lock">🔒 ' + (FREE_CH === 0 ? esc(pw.formatShort ? pw.formatShort(pw.getPrice()) : "VIP") : "VIP") + '</span>')) +
          '</div><strong>' + esc(m.title.replace(/^Chương\s+\d+\.\s*|^Chuyên đề\s+\d+\.\s*/i, "")) + '</strong>' +
          '<span style="font-size:.8rem;color:var(--ac-muted);">' + (m.mcqCount || 0) + ' câu trắc nghiệm</span></button>';
      }).join("");

      if (!isChapterAccessible(state.quizCh)) {
        return '<div class="ac-chap-grid">' + cards + '</div>' + renderLockCard("Trắc nghiệm Chương " + state.quizCh);
      }

      var chPool = allMcqs.filter(function (q) { return Number(q.chapter) === Number(state.quizCh); });
      var wrongPool = allMcqs.filter(function (q) { return store.wrongIds.indexOf(q.id) >= 0; });
      var qTrim = state.searchQuery.trim().toLowerCase();
      var searchHits = qTrim ? allMcqs.filter(function (q) {
        return String(q.q || "").toLowerCase().indexOf(qTrim) >= 0 || (q.options || []).some(function (o) { return String(o).toLowerCase().indexOf(qTrim) >= 0; });
      }) : [];

      return '<div class="ac-chap-grid">' + cards + '</div>' +
        '<div class="ac-card">' +
          '<h3 style="margin-top:0;">Luyện trắc nghiệm · Chương ' + state.quizCh + ' (' + chPool.length + ' câu sẵn sàng)</h3>' +
          '<div class="ac-quiz-bar">' +
            '<button type="button" class="ac-btn primary" id="ac-start-all">▶ Làm toàn bộ (' + chPool.length + ' câu)</button>' +
            '<button type="button" class="ac-btn" id="ac-start-15">⚡ Đợt nhanh 15 câu</button>' +
            '<button type="button" class="ac-btn" id="ac-start-25">🎯 Đợt 25 câu</button>' +
            '<button type="button" class="ac-btn" id="ac-start-wrong"' + (wrongPool.length ? "" : " disabled") + '>🔁 Ôn câu sai (' + wrongPool.length + ')</button>' +
          '</div>' +
          '<div class="ac-quiz-bar">' +
            '<input type="search" id="ac-search-input" class="ac-input" value="' + esc(state.searchQuery) + '" placeholder="Tìm câu hỏi trong các chương đã mở..." />' +
            '<button type="button" class="ac-btn sm" id="ac-search-btn">🔍 Tìm</button>' +
            (qTrim ? '<button type="button" class="ac-btn sm" id="ac-start-search"' + (searchHits.length ? "" : " disabled") + '>Ôn ' + searchHits.length + ' kết quả</button>' : '') +
          '</div>' +
          '<p style="font-size:.84rem;color:var(--ac-muted);margin:0;">Đã nắm: <strong>' + store.masteredIds.length + '</strong> câu · Tỷ lệ đúng: <strong>' + (store.attempts ? Math.round((store.correctAttempts / store.attempts) * 100) : 0) + '%</strong></p>' +
        '</div>';
    }

    function renderExamTab() {
      if (state.session && state.session.isExam) return renderQuizSession();
      var pool = getAccessibleMcqs();
      var cnt = Math.min(pool.length, cfg.examMcqCount || 30);
      var durMin = cfg.examMinutes || 30;
      if (!isUnlocked() && pool.length === 0) {
        return renderLockCard("Thi thử bấm giờ " + (cfg.examMcqCount || 40) + " câu · " + durMin + " phút");
      }
      var hist = (store.examHistory || []).slice(0, 8).map(function (h) {
        return '<tr><td>' + new Date(h.ts).toLocaleDateString("vi-VN") + '</td><td>' + esc(h.title) + '</td><td><strong>' + h.score + '/10</strong> (' + h.correct + '/' + h.total + ')</td></tr>';
      }).join("");
      return '<div class="ac-card">' +
        '<h2 style="margin-top:0;">⏱ Thi thử bấm giờ chuẩn đề</h2>' +
        '<p>Đề ngẫu nhiên <strong>' + cnt + ' câu trắc nghiệm</strong> trong thời gian <strong>' + durMin + ' phút</strong> ' +
        (isUnlocked() ? '(tổng hợp toàn bộ các chương VIP đã mở).' : '(hiện lấy trong phạm vi Chương 1 miễn phí — mở VIP để thi trộn toàn môn).') + '</p>' +
        '<button type="button" class="ac-btn amber" id="ac-start-exam">🚀 Bắt đầu thi thử (' + cnt + ' câu · ' + durMin + 'p)</button>' +
        (!isUnlocked() ? ' <button type="button" class="ac-btn" data-open-paywall="1">🔓 Mở VIP thi trộn toàn môn</button>' : '') +
        (hist ? '<h4 style="margin-top:18px;">Lịch sử thi gần đây</h4><div class="ac-table-wrap"><table class="ac-table"><thead><tr><th>Ngày</th><th>Đề thi</th><th>Điểm</th></tr></thead><tbody>' + hist + '</tbody></table></div>' : '') +
      '</div>';
    }

    function renderPracticeTab() {
      var tf = getAccessibleTf();
      var essays = getAccessibleEssays();
      var cases = getAccessibleCases();
      var totalTf = FREE.meta && typeof FREE.meta.totalTf === "number" ? FREE.meta.totalTf : tf.length;
      var totalEssay = FREE.meta && typeof FREE.meta.totalEssays === "number" ? FREE.meta.totalEssays : essays.length;
      var totalCases = FREE.meta && typeof FREE.meta.totalCases === "number" ? FREE.meta.totalCases : cases.length;

      var availSubs = [];
      if (totalTf > 0) availSubs.push({ id: "tf", label: "✓/✕ Đúng – Sai (" + tf.length + "/" + totalTf + ")" });
      if (totalEssay > 0) availSubs.push({ id: "essay", label: "📝 Tự luận (" + essays.length + "/" + totalEssay + ")" });
      if (totalCases > 0) availSubs.push({ id: "cases", label: esc(cfg.casesTabLabel || "📊 Thực hành BCTC") + " (" + cases.length + "/" + totalCases + ")" });

      if (availSubs.length && !availSubs.some(function (s) { return s.id === state.practiceSub; })) {
        state.practiceSub = availSubs[0].id;
      }

      var subBar = availSubs.length > 1
        ? '<div class="ac-quiz-bar">' + availSubs.map(function (s) {
            return '<button type="button" class="ac-btn ' + (state.practiceSub === s.id ? "primary" : "") + '" data-prac-sub="' + s.id + '">' + s.label + '</button>';
          }).join("") + '</div>'
        : "";

      var body = "";
      var lockNotice = "";
      if (state.practiceSub === "tf") {
        body = tf.map(function (it, i) {
          return '<div class="ac-acc-item" data-tf-row="' + i + '">' +
            '<div style="padding:13px 16px;">' +
              '<div><strong>Câu ' + (i + 1) + ' (Chương ' + it.ch + '):</strong> ' + esc(it.statement) + '</div>' +
              '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">' +
                '<button type="button" class="ac-btn sm" data-tf-pick="' + i + ':true">✓ Đúng</button>' +
                '<button type="button" class="ac-btn sm" data-tf-pick="' + i + ':false">✕ Sai</button>' +
              '</div>' +
              '<div id="ac-tf-fb-' + i + '"></div>' +
            '</div></div>';
        }).join("");
        if (!isUnlocked()) lockNotice = '<div style="margin-top:14px;">' + renderLockCard("Toàn bộ phần Đúng/Sai, Tự luận & Thực hành") + '</div>';
      } else if (state.practiceSub === "essay") {
        var ED = window.LMSEssayDrills || null;
        if (ED && essays.length) {
          var dCounts = {
            outline: essays.length,
            mnemonics: essays.length,
            cloze: essays.length,
            order: essays.length,
            match: essays.length
          };
          body += ED.renderToolbarHtml(state.essayDrillMode, dCounts);
        }
        if (ED && state.essayDrillMode !== "outline" && essays.length) {
          body += '<div id="ac-essay-drill-mount"></div>';
          if (!isUnlocked() && essays.length < totalEssay) {
            lockNotice = '<div style="margin-top:14px;">' + renderLockCard(cfg.essayOnly ? ("Toàn bộ " + (totalEssay - essays.length) + " bài Tự luận VIP còn lại") : ("Toàn bộ Tự luận VIP còn lại (" + (totalEssay - essays.length) + " bài)")) + '</div>';
          }
        } else {
          var hasCh = essays.some(function (it) { return it.ch != null; });
          var metas = getChaptersMeta();
          if (hasCh && metas.length > 1) {
            var chBtns = '<button type="button" class="ac-btn sm ' + (state.essayCh === "all" ? "primary" : "") + '" data-essay-ch="all">Tất cả (' + essays.length + '/' + totalEssay + ')</button>' +
              metas.map(function (m) {
                var acc = isChapterAccessible(m.num);
                var cls = "ac-btn sm " + (String(state.essayCh) === String(m.num) ? "primary" : "");
                return '<button type="button" class="' + cls + '" data-essay-ch="' + m.num + '">' + (acc ? "" : "🔒 ") + 'Chương ' + m.num + (m.num <= FREE_CH ? " · Free" : (acc ? "" : " · VIP")) + '</button>';
              }).join("");
            var searchBar = '<div class="ac-quiz-bar">' +
              '<input type="search" id="ac-essay-search" class="ac-input" value="' + esc(state.essayQuery) + '" placeholder="' + esc(cfg.essaySearchPlaceholder || "Tìm đề tự luận (VD: vật chất, lượng chất, LLSX, con người)...") + '" />' +
              '<button type="button" class="ac-btn sm" id="ac-essay-search-btn">🔍 Tìm</button>' +
            '</div>';
            body += '<div class="ac-quiz-bar">' + chBtns + '</div>' + searchBar;
          }
          var selectedLocked = state.essayCh !== "all" && !isChapterAccessible(Number(state.essayCh));
          var chPool = state.essayCh === "all"
            ? essays
            : essays.filter(function (it) { return Number(it.ch) === Number(state.essayCh); });
          if (selectedLocked && !chPool.length) {
            body += renderLockCard("Tự luận Chương " + state.essayCh);
          } else {
            var qE = state.essayQuery.trim().toLowerCase();
            var filtered = chPool.filter(function (it) {
              if (qE) {
                var hay = (String(it.title || "") + " " + String(it.tag || "") + " " + String(it.content || "")).toLowerCase();
                return hay.indexOf(qE) >= 0;
              }
              return true;
            });
            if (!filtered.length) {
              body += '<p style="color:var(--ac-muted);">Không tìm thấy câu tự luận phù hợp.</p>';
            } else {
              body += filtered.map(function (it) {
                var isMastered = Boolean(cfg.essayOnly && it.id && store.masteredIds.indexOf(it.id) >= 0);
                var mBadge = isMastered ? '<span class="ac-pill free">✓ Đã thuộc</span> ' : "";
                var mBtn = cfg.essayOnly && it.id
                  ? '<div style="margin-top:12px;"><button type="button" class="ac-btn sm ' + (isMastered ? "primary" : "") + '" data-toggle-mastered="' + esc(it.id) + '">' + (isMastered ? "✓ Đã thuộc bài này (bấm để bỏ)" : "✓ Đánh dấu đã thuộc bài này") + '</button></div>'
                  : "";
                var memHtml = ED ? ED.renderMemoryCardHtml(it) : "";
                var badge = mBadge + (it.ch != null ? '<span class="ac-pill free">Chương ' + esc(it.ch) + '</span> ' : "") +
                  (it.tag ? '<span class="ac-pill vip">' + esc(it.tag) + '</span> ' : "");
                return '<details class="ac-acc-item"><summary class="ac-acc-head"><span>' + badge + esc(it.title) + '</span><span class="ac-pill vip">Xem đáp án</span></summary><div class="ac-acc-body">' + esc(it.content) + memHtml + mBtn + '</div></details>';
              }).join("");
            }
            if (!isUnlocked() && essays.length < totalEssay) {
              var lockTitle = selectedLocked
                ? ("Các bài Tự luận VIP còn lại của Chương " + state.essayCh)
                : (cfg.essayOnly ? ("Toàn bộ " + (totalEssay - essays.length) + " bài Tự luận VIP còn lại") : ("Toàn bộ Tự luận Chương 2–" + metas.length + " (" + (totalEssay - essays.length) + " bài VIP)"));
              lockNotice = '<div style="margin-top:14px;">' + renderLockCard(lockTitle) + '</div>';
            }
          }
        }
      } else {
        body = cases.map(function (it) {
          var isMastered = Boolean(cfg.essayOnly && it.id && store.masteredIds.indexOf(it.id) >= 0);
          var mBadge = isMastered ? '<span class="ac-pill free">✓ Đã thuộc</span> ' : "";
          var mBtn = cfg.essayOnly && it.id
            ? '<div style="margin-top:12px;"><button type="button" class="ac-btn sm ' + (isMastered ? "primary" : "") + '" data-toggle-mastered="' + esc(it.id) + '">' + (isMastered ? "✓ Đã thuộc tình huống này (bấm để bỏ)" : "✓ Đánh dấu đã thuộc tình huống này") + '</button></div>'
            : "";
          return '<details class="ac-acc-item"><summary class="ac-acc-head"><span>' + mBadge + '[' + esc(it.section || "TH") + '] ' + esc(it.title) + '</span><span class="ac-pill vip">Xem lời giải</span></summary><div class="ac-acc-body">' + esc(it.content) + mBtn + '</div></details>';
        }).join("");
        if (!isUnlocked()) lockNotice = '<div style="margin-top:14px;">' + renderLockCard(cfg.casesLockLabel || "Toàn bộ phần Thực hành BCTC") + '</div>';
      }

      return '<div class="ac-card">' + subBar + body + lockNotice + '</div>';
    }

    function renderPrivateGate(kind) {
      var topbar =
        '<header class="ac-topbar">' +
          '<div class="ac-brand-row">' +
            '<a class="ac-btn sm" href="../index.html">← Trang chủ LMS</a>' +
            '<strong>Khu vực học tập riêng tư</strong>' +
          '</div>' +
          '<div class="ac-top-actions">' +
            '<button type="button" class="lms-theme-btn" data-lms-theme-toggle data-compact>🌙 Tối</button>' +
          '</div>' +
        '</header>';
      if (kind === "loading") {
        root.innerHTML = topbar +
          '<section class="ac-card ac-private-gate">' +
            '<div class="ac-pg-icon" aria-hidden="true">⏳</div>' +
            '<h2>Đang xác thực quyền truy cập...</h2>' +
            '<p>Vui lòng chờ trong giây lát để hệ thống kiểm tra tài khoản của bạn.</p>' +
          '</section>';
      } else if (kind === "guest") {
        root.innerHTML = topbar +
          '<section class="ac-card ac-private-gate">' +
            '<div class="ac-pg-icon" aria-hidden="true">🔒</div>' +
            '<h2>Học phần riêng tư · Cần đăng nhập</h2>' +
            '<p>Nội dung này là bài ôn cá nhân hóa chỉ dành cho đúng tài khoản đã được cấp quyền. Vui lòng đăng nhập đúng Gmail để tiếp tục.</p>' +
            '<div class="ac-pg-actions">' +
              '<button type="button" class="ac-btn primary" id="ac-priv-signin">🔐 Đăng nhập tài khoản</button>' +
              '<a class="ac-btn" href="../index.html">← Về Trang chủ LMS</a>' +
            '</div>' +
          '</section>';
      } else {
        root.innerHTML = topbar +
          '<section class="ac-card ac-private-gate">' +
            '<div class="ac-pg-icon" aria-hidden="true">⛔</div>' +
            '<h2>403 · Không có quyền truy cập</h2>' +
            '<p>Nội dung này là bài ôn cá nhân hóa chỉ mở cho đúng tài khoản được cấp quyền. Nếu bạn đang dùng nhầm tài khoản, hãy đăng xuất và đăng nhập đúng Gmail của bạn.</p>' +
            '<div class="ac-pg-actions">' +
              '<button type="button" class="ac-btn amber" id="ac-priv-switch">↪ Đổi tài khoản khác</button>' +
              '<a class="ac-btn" href="../index.html">← Về Trang chủ LMS</a>' +
            '</div>' +
          '</section>';
      }
      if (window.LMSTheme && typeof window.LMSTheme.sync === "function") window.LMSTheme.sync();
      root.querySelectorAll("[data-lms-theme-toggle]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (window.LMSTheme && typeof window.LMSTheme.toggle === "function") window.LMSTheme.toggle();
        });
      });
      var btnIn = root.querySelector("#ac-priv-signin");
      if (btnIn) {
        btnIn.addEventListener("click", function () {
          var a = window.KETAuth;
          if (!a) return;
          if (typeof a.openAuthModal === "function") a.openAuthModal("signin");
          else if (typeof a.signIn === "function") a.signIn();
        });
      }
      var btnSw = root.querySelector("#ac-priv-switch");
      if (btnSw) {
        btnSw.addEventListener("click", function () {
          var a = window.KETAuth;
          if (a && typeof a.signOut === "function") {
            Promise.resolve(a.signOut()).then(function () {
              if (typeof a.openAuthModal === "function") a.openAuthModal("signin");
              else if (typeof a.signIn === "function") a.signIn();
            }).catch(function () {});
          }
        });
      }
    }

    function render() {
      if (HAS_PRIVATE_GATE) {
        if (!authSettled) {
          renderPrivateGate("loading");
          return;
        }
        var priv = getPrivateAccess();
        if (!priv.allowed) {
          vipData = null;
          clearExamTimer();
          state.session = null;
          renderPrivateGate(priv.reason === "guest" ? "guest" : "denied");
          return;
        }
      }
      if (isUnlocked() && !vipData && !vipLoading && !vipError) ensureVipLoaded();

      var unlocked = isUnlocked();
      var livePrice = pw.getPrice ? pw.getPrice() : cfg.priceVnd;
      var liveShort = pw.formatShort ? pw.formatShort(livePrice) : pw.formatVnd(livePrice);
      var stats = (FREE.heroStats || []).map(function (st) {
        var displayVal = (st && st.label && /mở khóa|trọn đời/i.test(String(st.label))) ? liveShort : st.value;
        return '<div class="ac-stat"><strong>' + esc(displayVal) + '</strong><span>' + esc(st.label) + '</span></div>';
      }).join("");

      var statusBtn = unlocked
        ? '<span class="ac-pill free">✓ Đã mở Full VIP</span>'
        : '<button type="button" class="ac-btn amber sm" data-open-paywall="1">🔓 Mở VIP ' + esc(pw.formatVnd(livePrice)) + '</button>';

      if (!hasQuiz && (state.tab === "quiz" || state.tab === "exam")) state.tab = cfg.defaultTab || "study";

      var tabsHtml =
        '<button type="button" class="ac-tab' + (state.tab === "study" ? " active" : "") + '" data-tab="study">📚 Tài liệu ôn tập</button>' +
        (hasQuiz ? '<button type="button" class="ac-tab' + (state.tab === "quiz" ? " active" : "") + '" data-tab="quiz">📝 Trắc nghiệm theo chương</button>' : '') +
        (hasQuiz ? '<button type="button" class="ac-tab' + (state.tab === "exam" ? " active" : "") + '" data-tab="exam">⏱ Thi thử bấm giờ</button>' : '') +
        (cfg.hasPracticeTab ? '<button type="button" class="ac-tab' + (state.tab === "practice" ? " active" : "") + '" data-tab="practice">' + esc(cfg.practiceTabLabel || "📊 Đúng/Sai & Tự luận") + '</button>' : '');

      var panel = state.tab === "study" ? renderStudyTab()
        : state.tab === "quiz" ? renderQuizTab()
        : state.tab === "exam" ? renderExamTab()
        : renderPracticeTab();

      root.innerHTML =
        '<header class="ac-topbar">' +
          '<div class="ac-brand-row">' +
            '<a class="ac-btn sm" href="../index.html">← Trang chủ LMS</a>' +
            '<strong>' + esc(cfg.title) + '</strong>' +
          '</div>' +
          '<div class="ac-top-actions">' +
            '<button type="button" class="lms-theme-btn" data-lms-theme-toggle data-compact>🌙 Tối</button>' +
            statusBtn +
            '<a class="ac-btn sm zalo" href="' + esc(ZALO_GROUP) + '" target="_blank" rel="noopener noreferrer">Nhóm Zalo</a>' +
          '</div>' +
        '</header>' +
        '<section class="ac-hero">' +
          '<div>' +
            '<span class="ac-kicker">' + esc(cfg.kicker || "LMS CỦA NDT · HỌC PHẦN CHÍNH THỨC") + '</span>' +
            '<h1>' + esc(cfg.title) + '</h1>' +
            '<p>' + esc(cfg.description) + '</p>' +
          '</div>' +
          '<div class="ac-hero-stats">' + stats + '</div>' +
        '</section>' +
        '<div class="ac-support-bar">' +
          '<span>🛡️ Tài liệu bảo vệ chống chụp/quay màn hình. Có phản hồi hoặc phát hiện lỗi xin nhắn Zalo: <strong>' + esc(SUPPORT_TEXT) + '</strong></span>' +
          '<span>👁 Nhắc nghỉ mắt &amp; đi lại mỗi <strong>30 phút</strong> đang bật sẵn ở nút <strong>Pomodoro NDT</strong> góc dưới bên trái!</span>' +
        '</div>' +
        '<nav class="ac-tabs" role="tablist">' + tabsHtml + '</nav>' +
        panel;

      bindEvents();
    }

    function bindEvents() {
      if (window.LMSTheme && typeof window.LMSTheme.sync === "function") window.LMSTheme.sync();
      root.querySelectorAll("[data-lms-theme-toggle]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (window.LMSTheme && typeof window.LMSTheme.toggle === "function") window.LMSTheme.toggle();
        });
      });
      root.querySelectorAll("[data-open-paywall]").forEach(function (b) {
        b.addEventListener("click", function () { pw.openUpgradeModal(); });
      });
      root.querySelectorAll("[data-recheck-paywall]").forEach(function (b) {
        b.addEventListener("click", function () {
          b.disabled = true;
          var prev = b.textContent;
          b.textContent = "Đang kiểm tra...";
          pw.refresh({ force: true, includeRequests: true }).then(function () {
            if (!isUnlocked()) {
              b.disabled = false;
              b.textContent = prev;
            }
          }).catch(function () {
            b.disabled = false;
            b.textContent = prev;
          });
        });
      });
      root.querySelectorAll("[data-tab]").forEach(function (b) {
        b.addEventListener("click", function () {
          clearExamTimer();
          state.session = null;
          state.tab = b.getAttribute("data-tab");
          render();
        });
      });
      root.querySelectorAll("[data-study-ch]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.studyCh = Number(b.getAttribute("data-study-ch")) || FREE_CH;
          render();
        });
      });
      root.querySelectorAll("[data-quiz-ch]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.quizCh = Number(b.getAttribute("data-quiz-ch")) || FREE_CH;
          render();
        });
      });
      root.querySelectorAll("[data-toc-jump]").forEach(function (b) {
        b.addEventListener("click", function () {
          var el = document.getElementById(b.getAttribute("data-toc-jump"));
          if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
      function bindStudyHitButtons() {
        var hitsWrap = document.getElementById("ac-study-hits");
        if (!hitsWrap) return;
        hitsWrap.querySelectorAll("[data-hit-ch]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var chNum = Number(btn.getAttribute("data-hit-ch")) || FREE_CH;
            var secId = btn.getAttribute("data-hit-sec") || "";
            state.studyCh = chNum;
            render();
            if (secId) {
              setTimeout(function () {
                var el = document.getElementById(secId);
                if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 30);
            }
          });
        });
      }
      bindStudyHitButtons();
      var studySearchInp = document.getElementById("ac-study-search");
      if (studySearchInp) {
        studySearchInp.addEventListener("input", function () {
          state.studyQuery = this.value || "";
          var hitsWrap = document.getElementById("ac-study-hits");
          if (!hitsWrap) return;
          var hasQ = Boolean(state.studyQuery.trim());
          hitsWrap.classList.toggle("hidden", !hasQ);
          hitsWrap.innerHTML = hasQ ? renderStudyHitsHtml(state.studyQuery) : "";
          bindStudyHitButtons();
        });
      }
      root.querySelectorAll("[data-recall-key]").forEach(function (inp) {
        inp.addEventListener("change", function () {
          store.recallDone[inp.getAttribute("data-recall-key")] = Boolean(inp.checked);
          saveStore();
        });
      });
      root.querySelectorAll("[data-zoom-src]").forEach(function (img) {
        img.addEventListener("click", function () {
          openImageLightbox(img.getAttribute("data-zoom-src"), img.getAttribute("data-zoom-cap"));
        });
      });
      root.querySelectorAll("[data-prac-sub]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.practiceSub = b.getAttribute("data-prac-sub");
          render();
        });
      });
      root.querySelectorAll("[data-essay-ch]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.essayCh = b.getAttribute("data-essay-ch");
          render();
        });
      });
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
      var drillMount = document.getElementById("ac-essay-drill-mount");
      if (drillMount && window.LMSEssayDrills && state.essayDrillMode !== "outline") {
        window.LMSEssayDrills.mountPanel(drillMount, {
          mode: state.essayDrillMode,
          essays: getAccessibleEssays(),
          focusId: state.essayDrillFocusId,
          storageKey: STORAGE_KEY + "_drills",
          onModeChange: function (nextMode, focusId) {
            state.essayDrillMode = nextMode;
            state.essayDrillFocusId = focusId || null;
            render();
          }
        });
      }
      var eSearch = document.getElementById("ac-essay-search");
      if (eSearch) eSearch.addEventListener("input", function () { state.essayQuery = this.value; });
      if (eSearch) eSearch.addEventListener("keydown", function (e) { if (e.key === "Enter") render(); });
      var eSearchBtn = document.getElementById("ac-essay-search-btn");
      if (eSearchBtn) eSearchBtn.addEventListener("click", function () { render(); });
      root.querySelectorAll("[data-toggle-mastered]").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-toggle-mastered");
          if (!id) return;
          var idx = store.masteredIds.indexOf(id);
          if (idx >= 0) {
            store.masteredIds.splice(idx, 1);
          } else {
            store.masteredIds.push(id);
            store.attempts += 1;
            store.correctAttempts += 1;
          }
          saveStore();
          render();
        });
      });
      root.querySelectorAll("[data-tf-pick]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-tf-pick").split(":");
          var idx = Number(parts[0]);
          var pick = parts[1] === "true";
          var tf = getAccessibleTf()[idx];
          if (!tf) return;
          var ok = pick === Boolean(tf.answer);
          var fb = document.getElementById("ac-tf-fb-" + idx);
          if (fb) {
            fb.className = "ac-explain";
            fb.innerHTML = '<strong style="color:' + (ok ? "var(--ac-ok)" : "var(--ac-err)") + ';">' +
              (ok ? "✓ Chính xác!" : "✕ Chưa đúng.") + ' Đáp án: ' + esc(tf.answerLabel || (tf.answer ? "Đúng" : "Sai")) + '</strong><br>' + esc(tf.explain || "");
          }
        });
      });

      var startAll = document.getElementById("ac-start-all");
      if (startAll) startAll.addEventListener("click", function () {
        var pool = getAccessibleMcqs().filter(function (q) { return Number(q.chapter) === Number(state.quizCh); });
        startQuiz(pool, "Chương " + state.quizCh + " (Toàn bộ)", false, 0);
      });
      var start15 = document.getElementById("ac-start-15");
      if (start15) start15.addEventListener("click", function () {
        var pool = shuffle(getAccessibleMcqs().filter(function (q) { return Number(q.chapter) === Number(state.quizCh); })).slice(0, 15);
        startQuiz(pool, "Chương " + state.quizCh + " (15 câu nhanh)", false, 0);
      });
      var start25 = document.getElementById("ac-start-25");
      if (start25) start25.addEventListener("click", function () {
        var pool = shuffle(getAccessibleMcqs().filter(function (q) { return Number(q.chapter) === Number(state.quizCh); })).slice(0, 25);
        startQuiz(pool, "Chương " + state.quizCh + " (25 câu)", false, 0);
      });
      var startWrong = document.getElementById("ac-start-wrong");
      if (startWrong) startWrong.addEventListener("click", function () {
        var pool = getAccessibleMcqs().filter(function (q) { return store.wrongIds.indexOf(q.id) >= 0; });
        startQuiz(pool, "Ôn lại câu sai", false, 0);
      });
      var searchInp = document.getElementById("ac-search-input");
      if (searchInp) searchInp.addEventListener("input", function () {
        state.searchQuery = this.value;
      });
      if (searchInp) searchInp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") render();
      });
      var searchBtn = document.getElementById("ac-search-btn");
      if (searchBtn) searchBtn.addEventListener("click", function () { render(); });
      var startSearch = document.getElementById("ac-start-search");
      if (startSearch) startSearch.addEventListener("click", function () {
        var qTrim = state.searchQuery.trim().toLowerCase();
        var pool = getAccessibleMcqs().filter(function (q) {
          return String(q.q || "").toLowerCase().indexOf(qTrim) >= 0 || (q.options || []).some(function (o) { return String(o).toLowerCase().indexOf(qTrim) >= 0; });
        });
        startQuiz(pool, 'Tìm kiếm: "' + state.searchQuery + '"', false, 0);
      });
      var startExam = document.getElementById("ac-start-exam");
      if (startExam) startExam.addEventListener("click", function () {
        startQuiz(getAccessibleMcqs(), "Thi thử " + (cfg.shortTitle || cfg.title), true, (cfg.examMinutes || 30) * 60);
      });

      var exitBtn = document.getElementById("ac-sess-exit");
      if (exitBtn) exitBtn.addEventListener("click", function () { clearExamTimer(); state.session = null; render(); });
      var prevBtn = document.getElementById("ac-q-prev");
      if (prevBtn) prevBtn.addEventListener("click", function () { if (state.session && state.session.idx > 0) { state.session.idx--; render(); } });
      var nextBtn = document.getElementById("ac-q-next");
      if (nextBtn) nextBtn.addEventListener("click", function () { if (state.session && state.session.idx < state.session.items.length - 1) { state.session.idx++; render(); } });
      var submitExam = document.getElementById("ac-exam-submit");
      if (submitExam) submitExam.addEventListener("click", finishExam);

      root.querySelectorAll("[data-pick-opt]").forEach(function (b) {
        b.addEventListener("click", function () {
          var s = state.session;
          if (!s || s.done) return;
          var oi = Number(b.getAttribute("data-pick-opt"));
          s.answers[s.idx] = oi;
          if (!s.isExam) {
            s.revealed[s.idx] = true;
            recordOutcome(s.items[s.idx].q.id, oi === s.items[s.idx].correctDisplay);
          }
          render();
        });
      });
    }

    pw.onChange(function () {
      if (!getPrivateAccess().allowed) {
        vipData = null;
        render();
        return;
      }
      if (isUnlocked()) ensureVipLoaded();
      else {
        vipData = null;
        if (FREE_CH > 0 && state.studyCh > FREE_CH) state.studyCh = FREE_CH;
        if (FREE_CH > 0 && state.quizCh > FREE_CH) state.quizCh = FREE_CH;
      }
      render();
    });

    if (HAS_PRIVATE_GATE) {
      var onAuthSettled = function () {
        authSettled = true;
        if (getPrivateAccess().allowed) pw.refresh({ includeRequests: true });
        render();
      };
      document.addEventListener("ket-auth-ready", onAuthSettled);
      document.addEventListener("ket-auth-user", onAuthSettled);
      document.addEventListener("lms-profile-updated", onAuthSettled);
      if (!authSettled) {
        setTimeout(function () {
          if (!authSettled) {
            authSettled = true;
            render();
          }
        }, 4000);
      }
    }

    if (getPrivateAccess().allowed) pw.refresh();
    render();
  }

  window.LMSCourseApp = { mount: mountCourse };
})();
