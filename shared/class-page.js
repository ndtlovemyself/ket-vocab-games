/*
 * LMS Của NDT — B2B Multi-Tenant Student Classroom Page Controller
 * Strict CSP, zero inline scripts/handlers, full XSS escaping via TC.esc().
 */
(function () {
  "use strict";

  var TC = window.LMSTenantCore;
  if (!TC) return;

  var OPT_LETTERS = ["A", "B", "C", "D"];
  var state = {
    slug: TC.getSlugFromUrl(),
    isDemo: false,
    tenant: null,
    decks: [],
    fullDeckCache: {},
    unlocked: false,
    accessReason: "guest",
    activeTab: "mcq",
    user: null,

    // MCQ tab state
    mcqDeckId: "",
    mcqAnswers: {}, // { deckId: { idx: optIdx } }
    mcqWrongOnly: false,

    // Flashcard tab state
    fcDeckId: "",
    fcIndex: 0,
    fcFlipped: false,
    fcKnown: {}, // { deckId: { idx: true } }

    // Exam tab state
    examDeckId: "",
    examRunning: false,
    examFinished: false,
    examAnswers: {},
    examTimeLeft: 0,
    examTotalSec: 0,
    examTimerId: null,
    examResult: null,
    examItems: [],

    // Leaderboard
    members: []
  };
  state.isDemo = TC.isDemoSlug(state.slug);

  var toastTimer = null;

  function $(id) { return document.getElementById(id); }

  function showToast(msg) {
    var el = $("tb-toast");
    if (!el) return;
    el.textContent = String(msg || "");
    el.classList.remove("tb-hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.add("tb-hidden");
    }, 2800);
  }

  function applyTenantAccent(accent) {
    var clean = TC.normalizeAccent(accent);
    document.documentElement.setAttribute("data-accent", clean);
    var meta = TC.getAccentMeta(clean);
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta && meta) {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      themeMeta.setAttribute("content", dark ? meta.darkHex : meta.lightHex);
    }
  }

  function syncThemeButton() {
    var btn = $("btn-theme-toggle");
    if (!btn) return;
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "☀ Sáng" : "🌙 Tối";
  }

  function getInitials(name) {
    var parts = String(name || "LH").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "LH";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderHeader() {
    var t = state.tenant;
    if (!t) return;
    applyTenantAccent(t.accent);
    document.title = t.name + " · Lớp học trực tuyến";

    var logoEl = $("tb-logo");
    if (logoEl) {
      if (t.logoUrl && TC.isSafeLogoUrl(t.logoUrl)) {
        logoEl.innerHTML = '<img src="' + TC.esc(t.logoUrl) + '" alt="Logo lớp" />';
      } else {
        logoEl.textContent = getInitials(t.name);
      }
    }

    $("tb-title").textContent = t.name || "Lớp học trực tuyến";
    $("tb-tagline").textContent = t.tagline || "Luyện thi & ôn tập thông minh";

    var noticeBox = $("tb-notice-box");
    if (noticeBox) {
      if (t.notice) {
        noticeBox.innerHTML = '<span aria-hidden="true">📢</span><div><strong>Thông báo lớp:</strong> ' + TC.esc(t.notice) + "</div>";
        noticeBox.classList.remove("tb-hidden");
      } else {
        noticeBox.classList.add("tb-hidden");
      }
    }

    // Demo bar
    var demoBar = $("tb-demo-bar");
    if (demoBar) {
      if (state.isDemo) {
        demoBar.classList.remove("tb-hidden");
        var toggleBtn = $("btn-demo-unlock-toggle");
        if (toggleBtn) {
          toggleBtn.textContent = state.unlocked
            ? "🔒 Xem như khách chưa đóng phí"
            : "🔓 Giả lập đã mở khóa Full";
        }
        var switchLink = $("link-demo-switch");
        if (switchLink) {
          var other = state.slug === "demo-class" ? "demo-other" : "demo-class";
          switchLink.setAttribute("href", "./class.html?t=" + encodeURIComponent(other));
          switchLink.textContent = other === "demo-other" ? "⇄ Xem Lớp Toán (Demo 2)" : "⇄ Xem Lớp IELTS (Demo 1)";
        }
      } else {
        demoBar.classList.add("tb-hidden");
      }
    }

    // Teacher link visibility
    var teacherLink = $("link-teacher");
    if (teacherLink) {
      var canManage = state.isDemo || TC.isPlatformAdmin(state.user) || TC.isTenantOwner(t, state.user);
      if (canManage) {
        var href = "./teacher.html?t=" + encodeURIComponent(state.slug) + (state.isDemo ? "&demo=1" : "");
        teacherLink.setAttribute("href", href);
        teacherLink.classList.remove("tb-hidden");
      } else {
        teacherLink.classList.add("tb-hidden");
      }
    }

    // Header unlock pill
    var payBtn = $("btn-open-paywall");
    if (payBtn) {
      if (!state.unlocked) {
        payBtn.classList.remove("tb-hidden");
      } else {
        payBtn.classList.add("tb-hidden");
      }
    }
  }

  function getDecksByKind(kind) {
    return state.decks.filter(function (d) { return d.kind === kind; });
  }

  async function getDeckItems(deckPreview) {
    if (!deckPreview) return [];
    if (state.unlocked) {
      var cached = state.fullDeckCache[deckPreview.id];
      if (!cached) {
        cached = await TC.loadFullDeck(state.slug, deckPreview.id);
        if (cached && Array.isArray(cached.items)) {
          state.fullDeckCache[deckPreview.id] = cached;
        }
      }
      if (cached && Array.isArray(cached.items)) return cached.items;
    }
    return Array.isArray(deckPreview.freeItems) ? deckPreview.freeItems : [];
  }

  function copyText(text, okMsg) {
    var str = String(text || "");
    if (!str) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(function () {
        showToast(okMsg || "Đã sao chép!");
      }).catch(function () { fallbackCopy(str, okMsg); });
    } else {
      fallbackCopy(str, okMsg);
    }
  }

  function fallbackCopy(str, okMsg) {
    var ta = document.createElement("textarea");
    ta.value = str;
    ta.setAttribute("readonly", "readonly");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(okMsg || "Đã sao chép!"); } catch (_e) { showToast("Không sao chép tự động được."); }
    document.body.removeChild(ta);
  }

  /* ===== Paywall Modal (Teacher's Own VietQR) ===== */

  function openPaywallModal() {
    var t = state.tenant;
    if (!t) return;
    var modal = $("tb-paywall-modal");
    var body = $("tb-paywall-body");
    if (!modal || !body) return;

    var userEmail = TC.getUserEmailLower(state.user);
    var memoBase = "LOP " + state.slug.replace(/-/g, "").toUpperCase().slice(0, 12);
    var memo = userEmail ? (memoBase + " " + userEmail.split("@")[0].slice(0, 14)) : (memoBase + " GMAIL");
    var qrUrl = TC.buildVietQrUrl(t.bankId, t.bankAccNo, t.bankAccName, t.tuitionVnd, memo);
    var bankName = TC.getBankName(t.bankId);
    var feeText = t.tuitionVnd > 0 ? TC.formatVnd(t.tuitionVnd) : "Liên hệ giáo viên";

    var html = "";
    html += '<div class="tb-qr-preview">';
    if (qrUrl) {
      html += '<img src="' + TC.esc(qrUrl) + '" alt="Mã VietQR chuyển khoản học phí" />';
    } else {
      html += '<div class="tb-empty">Giáo viên chưa cấu hình số tài khoản ngân hàng.</div>';
    }
    html += '<div class="tb-pill">' + TC.esc(feeText) + "</div>";
    html += "</div>";

    html += '<div style="margin-top:0.85rem;display:flex;flex-direction:column;gap:0.45rem;">';
    html += '<div class="tb-bank-row"><span><strong>Ngân hàng:</strong> ' + TC.esc(bankName) + "</span></div>";
    if (t.bankAccNo) {
      html += '<div class="tb-bank-row"><span><strong>Số TK:</strong> ' + TC.esc(t.bankAccNo) + '</span><button type="button" class="tb-btn tb-btn-sm" data-copy="' + TC.esc(t.bankAccNo) + '">Copy</button></div>';
    }
    if (t.bankAccName) {
      html += '<div class="tb-bank-row"><span><strong>Chủ TK:</strong> ' + TC.esc(t.bankAccName) + "</span></div>";
    }
    html += '<div class="tb-bank-row"><span><strong>Nội dung CK:</strong> ' + TC.esc(memo) + '</span><button type="button" class="tb-btn tb-btn-sm" data-copy="' + TC.esc(memo) + '">Copy</button></div>';
    html += "</div>";

    html += '<div class="tb-tip-box">';
    html += "📌 <strong>Cách mở khóa nhanh:</strong> Quét mã VietQR chuyển khoản đúng nội dung, sau đó gửi <strong>Gmail đăng nhập</strong> của bạn cho giáo viên để được kích hoạt Full ngay lập tức.";
    html += "</div>";

    html += '<div class="tb-row-flex" style="margin-top:0.9rem;justify-content:center;">';
    if (!state.user && window.KETAuth && typeof window.KETAuth.openLoginGate === "function") {
      html += '<button type="button" id="btn-paywall-login" class="tb-btn tb-btn-primary">🔑 Đăng nhập Google</button>';
    } else if (userEmail) {
      html += '<span class="tb-pill tb-pill-ok">Đã đăng nhập: ' + TC.esc(TC.maskEmail(userEmail)) + "</span>";
    }
    if (state.isDemo) {
      html += '<button type="button" id="btn-paywall-demo-unlock" class="tb-btn">🔓 Giả lập đã mở khóa (Demo)</button>';
    }
    html += "</div>";

    body.innerHTML = html;
    modal.classList.remove("tb-hidden");

    body.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copyText(btn.getAttribute("data-copy"), "Đã sao chép thông tin chuyển khoản!");
      });
    });
    var loginBtn = $("btn-paywall-login");
    if (loginBtn) {
      loginBtn.addEventListener("click", function () {
        closePaywallModal();
        window.KETAuth.openLoginGate({ allowClose: true, mode: "voluntary" });
      });
    }
    var demoUnlockBtn = $("btn-paywall-demo-unlock");
    if (demoUnlockBtn) {
      demoUnlockBtn.addEventListener("click", function () {
        toggleDemoUnlock(true);
        closePaywallModal();
      });
    }
  }

  function closePaywallModal() {
    var modal = $("tb-paywall-modal");
    if (modal) modal.classList.add("tb-hidden");
  }

  async function toggleDemoUnlock(forceVal) {
    if (!state.isDemo) return;
    var next = typeof forceVal === "boolean" ? forceVal : !state.unlocked;
    TC.setDemoUnlocked(state.slug, next);
    state.unlocked = next;
    state.accessReason = next ? "demo_unlocked" : "demo_locked";
    state.fullDeckCache = {};
    renderHeader();
    await renderActiveTab();
    showToast(next ? "Đã bật chế độ giả lập Đã mở khóa Full!" : "Đã chuyển về chế độ Khách xem thử.");
  }

  /* ===== Tab 1: MCQ & Mẹo nhớ ===== */

  async function renderMcqTab() {
    var panel = $("tab-panel-mcq");
    if (!panel) return;
    var mcqDecks = getDecksByKind("mcq");
    if (!mcqDecks.length) {
      panel.innerHTML = '<div class="tb-card tb-empty">Lớp học chưa có bộ đề Trắc nghiệm nào.</div>';
      return;
    }
    if (!state.mcqDeckId || !mcqDecks.some(function (d) { return d.id === state.mcqDeckId; })) {
      state.mcqDeckId = mcqDecks[0].id;
    }
    var deck = mcqDecks.filter(function (d) { return d.id === state.mcqDeckId; })[0];
    var items = await getDeckItems(deck);
    var totalCount = Math.max(items.length, Number(deck.totalItems) || 0);
    var ansMap = state.mcqAnswers[deck.id] || {};
    var answeredCount = 0;
    var correctCount = 0;
    var wrongIndices = [];
    Object.keys(ansMap).forEach(function (k) {
      var idx = Number(k);
      if (idx >= items.length) return;
      answeredCount++;
      if (ansMap[k] === items[idx].ans) correctCount++;
      else wrongIndices.push(idx);
    });
    var pct = items.length ? Math.round((answeredCount / items.length) * 100) : 0;

    var html = '<div class="tb-deck-pills">';
    mcqDecks.forEach(function (d) {
      html += '<button type="button" class="tb-deck-pill' + (d.id === deck.id ? " active" : "") + '" data-mcq-deck="' + TC.esc(d.id) + '">' +
        TC.esc(d.title) + " (" + TC.esc(String(d.totalItems || 0)) + " câu)</button>";
    });
    html += "</div>";

    html += '<div class="tb-card">';
    html += '<div class="tb-card-head">';
    html += '<div><h2 class="tb-card-title">' + TC.esc(deck.title) + '</h2><p class="tb-muted">Đã làm ' + answeredCount + "/" + items.length + " câu đang mở · Đúng " + correctCount + " câu" + (state.unlocked ? "" : " (xem thử " + items.length + "/" + totalCount + " câu)") + "</p></div>";
    html += '<div class="tb-row-flex">';
    if (wrongIndices.length) {
      html += '<button type="button" id="btn-mcq-wrong-only" class="tb-btn tb-btn-sm' + (state.mcqWrongOnly ? " tb-btn-primary" : "") + '">' +
        (state.mcqWrongOnly ? "✓ Đang lọc câu sai (" + wrongIndices.length + ")" : "↺ Ôn câu sai (" + wrongIndices.length + ")") + "</button>";
    }
    if (answeredCount > 0) {
      html += '<button type="button" id="btn-mcq-reset" class="tb-btn tb-btn-sm">Làm lại</button>';
    }
    html += "</div></div>";
    html += '<div class="tb-progress-track"><div id="tb-mcq-prog" class="tb-progress-fill"></div></div>';
    html += "</div>";

    var indicesToRender = [];
    for (var i = 0; i < items.length; i++) {
      if (state.mcqWrongOnly && wrongIndices.indexOf(i) < 0) continue;
      indicesToRender.push(i);
    }

    if (!indicesToRender.length && state.mcqWrongOnly) {
      html += '<div class="tb-card tb-empty">Tuyệt vời! Bạn không còn câu sai nào để ôn lại.</div>';
    }

    indicesToRender.forEach(function (idx) {
      var q = items[idx];
      var chosen = ansMap[idx];
      var hasAns = chosen !== undefined;
      var isRight = hasAns && chosen === q.ans;
      html += '<article class="tb-q-card">';
      html += '<div class="tb-q-head"><span class="tb-q-num">Câu ' + (idx + 1) + "/" + totalCount + "</span>";
      if (hasAns) {
        html += '<span class="tb-pill ' + (isRight ? "tb-pill-ok" : "tb-pill-warn") + '">' + (isRight ? "✓ Chính xác" : "✕ Chưa đúng") + "</span>";
      }
      html += "</div>";
      html += '<p class="tb-q-text">' + TC.esc(q.q) + "</p>";
      html += '<div class="tb-opts">';
      (q.opts || []).forEach(function (opt, oIdx) {
        var cls = "tb-opt";
        if (hasAns) {
          if (oIdx === q.ans) cls += " correct";
          else if (oIdx === chosen) cls += " wrong";
        }
        html += '<button type="button" class="' + cls + '" data-q="' + idx + '" data-opt="' + oIdx + '"' + (hasAns ? " disabled" : "") + ">" +
          '<span class="tb-opt-key">' + OPT_LETTERS[oIdx] + "</span>" +
          "<span>" + TC.esc(opt) + "</span></button>";
      });
      html += "</div>";
      if (hasAns) {
        if (q.explain) {
          html += '<div class="tb-explain-box"><strong>Giải thích:</strong> ' + TC.esc(q.explain) + "</div>";
        }
        if (q.tip) {
          html += '<div class="tb-tip-box">💡 <strong>Mẹo nhớ:</strong> ' + TC.esc(q.tip) + "</div>";
        }
      }
      html += "</article>";
    });

    if (!state.unlocked && totalCount > items.length) {
      html += '<div class="tb-lock-card">';
      html += '<div aria-hidden="true" style="font-size:1.8rem;">🔒</div>';
      html += "<h3>Còn " + (totalCount - items.length) + " câu nâng cao đang khóa</h3>";
      html += "<p>Bạn đang học thử miễn phí " + items.length + " câu đầu. Mở khóa lớp học để làm trọn bộ " + totalCount + " câu kèm mẹo nhớ &amp; thi thử bấm giờ.</p>";
      html += '<button type="button" class="tb-btn tb-btn-primary" data-open-paywall="1">🔓 Mở khóa bằng VietQR giáo viên</button>';
      html += "</div>";
    }

    panel.innerHTML = html;
    var prog = $("tb-mcq-prog");
    if (prog) prog.style.width = pct + "%";

    panel.querySelectorAll("[data-mcq-deck]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.mcqDeckId = btn.getAttribute("data-mcq-deck");
        state.mcqWrongOnly = false;
        renderMcqTab();
      });
    });
    panel.querySelectorAll("[data-q][data-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qi = Number(btn.getAttribute("data-q"));
        var oi = Number(btn.getAttribute("data-opt"));
        if (!state.mcqAnswers[deck.id]) state.mcqAnswers[deck.id] = {};
        if (state.mcqAnswers[deck.id][qi] !== undefined) return;
        state.mcqAnswers[deck.id][qi] = oi;
        renderMcqTab();
      });
    });
    var wrongBtn = $("btn-mcq-wrong-only");
    if (wrongBtn) {
      wrongBtn.addEventListener("click", function () {
        state.mcqWrongOnly = !state.mcqWrongOnly;
        renderMcqTab();
      });
    }
    var resetBtn = $("btn-mcq-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.mcqAnswers[deck.id] = {};
        state.mcqWrongOnly = false;
        renderMcqTab();
      });
    }
    panel.querySelectorAll("[data-open-paywall]").forEach(function (btn) {
      btn.addEventListener("click", openPaywallModal);
    });
  }

  /* ===== Tab 2: Flashcard từ vựng ===== */

  function speakText(text) {
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
      showToast("Trình duyệt không hỗ trợ đọc phát âm.");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      var utt = new SpeechSynthesisUtterance(String(text || ""));
      var isAscii = /^[\x00-\x7F\s.,!?'"()-]+$/.test(String(text || ""));
      utt.lang = isAscii ? "en-US" : "vi-VN";
      utt.rate = 0.92;
      window.speechSynthesis.speak(utt);
    } catch (_e) {
      showToast("Không phát được âm thanh trên thiết bị này.");
    }
  }

  async function renderFlashcardTab() {
    var panel = $("tab-panel-flashcard");
    if (!panel) return;
    var fcDecks = getDecksByKind("flashcard");
    if (!fcDecks.length) {
      panel.innerHTML = '<div class="tb-card tb-empty">Lớp học chưa có bộ Flashcard nào.</div>';
      return;
    }
    if (!state.fcDeckId || !fcDecks.some(function (d) { return d.id === state.fcDeckId; })) {
      state.fcDeckId = fcDecks[0].id;
      state.fcIndex = 0;
      state.fcFlipped = false;
    }
    var deck = fcDecks.filter(function (d) { return d.id === state.fcDeckId; })[0];
    var items = await getDeckItems(deck);
    var totalCount = Math.max(items.length, Number(deck.totalItems) || 0);
    if (!items.length) {
      panel.innerHTML = '<div class="tb-card tb-empty">Bộ thẻ này chưa có dữ liệu.</div>';
      return;
    }
    var maxIdx = items.length - 1;
    if (state.fcIndex > maxIdx) state.fcIndex = maxIdx;
    if (state.fcIndex < 0) state.fcIndex = 0;
    var knownMap = state.fcKnown[deck.id] || {};
    var knownCount = Object.keys(knownMap).filter(function (k) { return knownMap[k] && Number(k) < items.length; }).length;
    var card = items[state.fcIndex];
    var isKnown = Boolean(knownMap[state.fcIndex]);

    var html = '<div class="tb-deck-pills">';
    fcDecks.forEach(function (d) {
      html += '<button type="button" class="tb-deck-pill' + (d.id === deck.id ? " active" : "") + '" data-fc-deck="' + TC.esc(d.id) + '">' +
        TC.esc(d.title) + " (" + TC.esc(String(d.totalItems || 0)) + " thẻ)</button>";
    });
    html += "</div>";

    html += '<div class="tb-card tb-fc-wrap">';
    html += '<div class="tb-card-head"><div><h2 class="tb-card-title">' + TC.esc(deck.title) + '</h2><p class="tb-muted">Thẻ ' + (state.fcIndex + 1) + "/" + items.length + " đang mở · Đã thuộc " + knownCount + "/" + items.length + (state.unlocked ? "" : " (tổng " + totalCount + " thẻ)") + "</p></div>";
    html += '<button type="button" id="btn-fc-speak" class="tb-btn tb-btn-sm">🔊 Nghe phát âm</button></div>';
    html += '<div class="tb-progress-track"><div id="tb-fc-prog" class="tb-progress-fill"></div></div>';

    html += '<div class="tb-fc-stage">';
    html += '<div id="tb-fc-card" class="tb-fc-card' + (state.fcFlipped ? " flipped" : "") + '" role="button" tabindex="0" aria-label="Bấm hoặc nhấn Space để lật thẻ">';
    html += '<div class="tb-fc-face">';
    html += '<span class="tb-fc-label">Mặt trước · Chạm để lật (Space)</span>';
    html += '<div class="tb-fc-main">' + TC.esc(card.front) + "</div>";
    if (isKnown) html += '<div class="tb-pill tb-pill-ok" style="margin-top:0.85rem;">✓ Đã thuộc</div>';
    html += "</div>";
    html += '<div class="tb-fc-face tb-fc-back">';
    html += '<span class="tb-fc-label">Mặt sau · Nghĩa &amp; Mẹo nhớ</span>';
    html += '<div class="tb-fc-main">' + TC.esc(card.back) + "</div>";
    if (card.example) html += '<div class="tb-fc-example">“' + TC.esc(card.example) + "”</div>";
    if (card.tip) html += '<div class="tb-tip-box" style="width:100%;">💡 <strong>Mẹo nhớ:</strong> ' + TC.esc(card.tip) + "</div>";
    html += "</div></div></div>";

    html += '<div class="tb-fc-controls">';
    html += '<button type="button" id="btn-fc-prev" class="tb-btn"' + (state.fcIndex <= 0 ? " disabled" : "") + ">← Trước</button>";
    html += '<button type="button" id="btn-fc-flip" class="tb-btn">↻ Lật thẻ</button>';
    html += '<button type="button" id="btn-fc-known" class="tb-btn ' + (isKnown ? "tb-btn-primary" : "") + '">' + (isKnown ? "✓ Đã thuộc" : "Đánh dấu Đã thuộc") + "</button>";
    html += '<button type="button" id="btn-fc-next" class="tb-btn"' + (state.fcIndex >= maxIdx ? " disabled" : "") + ">Sau →</button>";
    html += "</div>";
    html += '<p class="tb-muted" style="text-align:center;margin:0.75rem 0 0;">Phím tắt: <code>Space</code> lật thẻ · <code>←</code> / <code>→</code> chuyển thẻ</p>';
    html += "</div>";

    if (!state.unlocked && totalCount > items.length) {
      html += '<div class="tb-lock-card">';
      html += "<h3>🔒 Còn " + (totalCount - items.length) + " thẻ từ vựng nâng cao đang khóa</h3>";
      html += "<p>Mở khóa lớp học để học toàn bộ " + totalCount + " flashcard và lưu tiến độ lâu dài.</p>";
      html += '<button type="button" class="tb-btn tb-btn-primary" data-open-paywall="1">🔓 Mở khóa bằng VietQR giáo viên</button>';
      html += "</div>";
    }

    panel.innerHTML = html;
    var prog = $("tb-fc-prog");
    if (prog) prog.style.width = Math.round(((state.fcIndex + 1) / items.length) * 100) + "%";

    panel.querySelectorAll("[data-fc-deck]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.fcDeckId = btn.getAttribute("data-fc-deck");
        state.fcIndex = 0;
        state.fcFlipped = false;
        renderFlashcardTab();
      });
    });
    function doFlip() {
      state.fcFlipped = !state.fcFlipped;
      var el = $("tb-fc-card");
      if (el) el.classList.toggle("flipped", state.fcFlipped);
    }
    var cardEl = $("tb-fc-card");
    if (cardEl) cardEl.addEventListener("click", doFlip);
    var flipBtn = $("btn-fc-flip");
    if (flipBtn) flipBtn.addEventListener("click", doFlip);
    var speakBtn = $("btn-fc-speak");
    if (speakBtn) speakBtn.addEventListener("click", function () { speakText(card.front); });
    var prevBtn = $("btn-fc-prev");
    if (prevBtn) prevBtn.addEventListener("click", function () { if (state.fcIndex > 0) { state.fcIndex--; state.fcFlipped = false; renderFlashcardTab(); } });
    var nextBtn = $("btn-fc-next");
    if (nextBtn) nextBtn.addEventListener("click", function () { if (state.fcIndex < maxIdx) { state.fcIndex++; state.fcFlipped = false; renderFlashcardTab(); } });
    var knownBtn = $("btn-fc-known");
    if (knownBtn) knownBtn.addEventListener("click", function () {
      if (!state.fcKnown[deck.id]) state.fcKnown[deck.id] = {};
      state.fcKnown[deck.id][state.fcIndex] = !state.fcKnown[deck.id][state.fcIndex];
      renderFlashcardTab();
    });
    panel.querySelectorAll("[data-open-paywall]").forEach(function (btn) {
      btn.addEventListener("click", openPaywallModal);
    });
  }

  /* ===== Tab 3: Timed Exam ===== */

  function stopExamTimer() {
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
  }

  function fmtClock(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var mm = String(Math.floor(s / 60)).padStart(2, "0");
    var ss = String(s % 60).padStart(2, "0");
    return mm + ":" + ss;
  }

  async function submitExam() {
    if (!state.examRunning) return;
    stopExamTimer();
    state.examRunning = false;
    state.examFinished = true;
    var items = state.examItems || [];
    var correct = 0;
    items.forEach(function (q, idx) {
      if (state.examAnswers[idx] === q.ans) correct++;
    });
    var score = items.length ? Math.round((correct / items.length) * 100) : 0;
    state.examResult = { correct: correct, total: items.length, score: score };
    try {
      await TC.saveMemberScore(state.slug, state.user, {
        score: score,
        correct: correct,
        total: items.length,
        incAttempt: true
      });
      state.members = await TC.listMembers(state.slug);
    } catch (_e) {}
    renderExamTab();
    showToast("Đã nộp bài! Điểm: " + score + "% (" + correct + "/" + items.length + ").");
  }

  async function renderExamTab() {
    var panel = $("tab-panel-exam");
    if (!panel) return;
    var mcqDecks = getDecksByKind("mcq");
    if (!mcqDecks.length) {
      panel.innerHTML = '<div class="tb-card tb-empty">Chưa có bộ đề Trắc nghiệm để thi thử.</div>';
      return;
    }
    if (!state.unlocked) {
      panel.innerHTML = '<div class="tb-lock-card">' +
        '<div aria-hidden="true" style="font-size:2rem;">⏱🔒</div>' +
        "<h3>Thi thử bấm giờ dành cho học viên chính thức</h3>" +
        "<p>Mở khóa lớp học để làm bài thi bấm giờ trọn bộ, xem phân tích lỗi sai kèm mẹo nhớ và ghi danh lên BXH lớp.</p>" +
        '<button type="button" class="tb-btn tb-btn-primary" id="btn-exam-unlock">🔓 Mở khóa bằng VietQR giáo viên</button>' +
        "</div>";
      var unlockBtn = $("btn-exam-unlock");
      if (unlockBtn) unlockBtn.addEventListener("click", openPaywallModal);
      return;
    }
    if (!state.examDeckId || !mcqDecks.some(function (d) { return d.id === state.examDeckId; })) {
      state.examDeckId = mcqDecks[0].id;
    }
    var deck = mcqDecks.filter(function (d) { return d.id === state.examDeckId; })[0];

    if (!state.examRunning && !state.examFinished) {
      var optsHtml = "";
      mcqDecks.forEach(function (d) {
        optsHtml += '<option value="' + TC.esc(d.id) + '"' + (d.id === state.examDeckId ? " selected" : "") + ">" +
          TC.esc(d.title) + " (" + TC.esc(String(d.totalItems || 0)) + " câu)</option>";
      });
      var estMin = Math.min(15, Math.max(10, Math.round((Number(deck.totalItems) || 10) * 0.75)));
      panel.innerHTML = '<div class="tb-card">' +
        '<h2 class="tb-card-title">⏱ Thi thử bấm giờ</h2>' +
        '<p class="tb-muted">Hệ thống tự chấm ngay khi hết giờ hoặc khi bạn bấm Nộp bài. Điểm cao nhất sẽ lưu vào BXH Lớp.</p>' +
        '<div class="tb-field" style="margin-top:0.85rem;max-width:460px;">' +
        '<label for="sel-exam-deck">Chọn bộ đề thi</label>' +
        '<select id="sel-exam-deck" class="tb-select">' + optsHtml + "</select>" +
        "</div>" +
        '<p class="tb-muted">Thời gian làm bài đề xuất: <strong>' + estMin + " phút</strong> · " + TC.esc(String(deck.totalItems || 0)) + " câu hỏi</p>" +
        '<button type="button" id="btn-exam-start" class="tb-btn tb-btn-primary">▶ Bắt đầu tính giờ</button>' +
        "</div>";
      var sel = $("sel-exam-deck");
      if (sel) sel.addEventListener("change", function () { state.examDeckId = sel.value; renderExamTab(); });
      var startBtn = $("btn-exam-start");
      if (startBtn) startBtn.addEventListener("click", async function () {
        var items = await getDeckItems(deck);
        if (!items.length) { showToast("Bộ đề chưa có câu hỏi."); return; }
        state.examItems = items;
        state.examAnswers = {};
        state.examFinished = false;
        state.examResult = null;
        var mins = Math.min(15, Math.max(10, Math.round(items.length * 0.75)));
        state.examTotalSec = mins * 60;
        state.examTimeLeft = state.examTotalSec;
        state.examRunning = true;
        stopExamTimer();
        state.examTimerId = setInterval(function () {
          state.examTimeLeft--;
          var clk = $("tb-exam-clock");
          if (clk) {
            clk.textContent = fmtClock(state.examTimeLeft);
            clk.classList.toggle("urgent", state.examTimeLeft <= 60);
          }
          if (state.examTimeLeft <= 0) submitExam();
        }, 1000);
        renderExamTab();
      });
      return;
    }

    if (state.examRunning) {
      var ansCnt = Object.keys(state.examAnswers).length;
      var runHtml = '<div class="tb-timer-bar">' +
        '<div><strong>' + TC.esc(deck.title) + '</strong><div class="tb-muted">Đã chọn ' + ansCnt + "/" + state.examItems.length + " câu</div></div>" +
        '<div id="tb-exam-clock" class="tb-timer-clock' + (state.examTimeLeft <= 60 ? " urgent" : "") + '">' + fmtClock(state.examTimeLeft) + "</div>" +
        '<button type="button" id="btn-exam-submit" class="tb-btn tb-btn-primary">Nộp bài</button>' +
        "</div>";
      state.examItems.forEach(function (q, idx) {
        var chosen = state.examAnswers[idx];
        runHtml += '<article class="tb-q-card"><div class="tb-q-head"><span class="tb-q-num">Câu ' + (idx + 1) + "/" + state.examItems.length + "</span></div>";
        runHtml += '<p class="tb-q-text">' + TC.esc(q.q) + '</p><div class="tb-opts">';
        (q.opts || []).forEach(function (opt, oIdx) {
          runHtml += '<button type="button" class="tb-opt' + (chosen === oIdx ? " selected" : "") + '" data-eq="' + idx + '" data-eopt="' + oIdx + '">' +
            '<span class="tb-opt-key">' + OPT_LETTERS[oIdx] + "</span><span>" + TC.esc(opt) + "</span></button>";
        });
        runHtml += "</div></article>";
      });
      panel.innerHTML = runHtml;
      var submitBtn = $("btn-exam-submit");
      if (submitBtn) submitBtn.addEventListener("click", submitExam);
      panel.querySelectorAll("[data-eq][data-eopt]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var qi = Number(btn.getAttribute("data-eq"));
          var oi = Number(btn.getAttribute("data-eopt"));
          state.examAnswers[qi] = oi;
          renderExamTab();
        });
      });
      return;
    }

    // Finished state
    var res = state.examResult || { correct: 0, total: 0, score: 0 };
    var wrongList = [];
    state.examItems.forEach(function (q, idx) {
      if (state.examAnswers[idx] !== q.ans) wrongList.push({ idx: idx, q: q, chosen: state.examAnswers[idx] });
    });
    var finHtml = '<div class="tb-card" style="text-align:center;">' +
      '<h2 class="tb-card-title">🎉 Kết quả bài thi thử</h2>' +
      '<div style="font-family:var(--ff-mono);font-size:2.4rem;font-weight:800;color:var(--brand);margin:0.4rem 0;">' + res.score + "%</div>" +
      '<p class="tb-muted">Đúng ' + res.correct + "/" + res.total + " câu · Đã cập nhật BXH Lớp</p>" +
      '<div class="tb-row-flex" style="justify-content:center;margin-top:0.85rem;">' +
      '<button type="button" id="btn-exam-retry" class="tb-btn tb-btn-primary">↺ Thi lại</button>' +
      '<button type="button" id="btn-exam-go-lb" class="tb-btn">🏆 Xem BXH Lớp</button>' +
      "</div></div>";
    if (wrongList.length) {
      finHtml += '<h3 class="tb-card-title" style="margin:1rem 0 0.6rem;">Xem lại câu chưa đúng (' + wrongList.length + " câu)</h3>";
      wrongList.forEach(function (w) {
        var yourAns = w.chosen !== undefined ? OPT_LETTERS[w.chosen] + ". " + w.q.opts[w.chosen] : "Chưa trả lời";
        finHtml += '<article class="tb-q-card">' +
          '<div class="tb-q-head"><span class="tb-q-num">Câu ' + (w.idx + 1) + "</span></div>" +
          '<p class="tb-q-text">' + TC.esc(w.q.q) + "</p>" +
          '<p class="tb-muted">Bạn chọn: <strong>' + TC.esc(yourAns) + '</strong> · Đáp án đúng: <strong>' + OPT_LETTERS[w.q.ans] + ". " + TC.esc(w.q.opts[w.q.ans]) + "</strong></p>" +
          (w.q.explain ? '<div class="tb-explain-box">' + TC.esc(w.q.explain) + "</div>" : "") +
          (w.q.tip ? '<div class="tb-tip-box">💡 <strong>Mẹo nhớ:</strong> ' + TC.esc(w.q.tip) + "</div>" : "") +
          "</article>";
      });
    }
    panel.innerHTML = finHtml;
    var retryBtn = $("btn-exam-retry");
    if (retryBtn) retryBtn.addEventListener("click", function () { state.examFinished = false; renderExamTab(); });
    var lbBtn = $("btn-exam-go-lb");
    if (lbBtn) lbBtn.addEventListener("click", function () { switchTab("leaderboard"); });
  }

  /* ===== Tab 4: Class Leaderboard ===== */

  function formatAgo(ms) {
    if (!ms) return "";
    var diff = Math.max(0, Date.now() - Number(ms));
    var mins = Math.floor(diff / 60000);
    if (mins < 60) return mins <= 1 ? "Vừa xong" : mins + " phút trước";
    var hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + " giờ trước";
    return Math.floor(hrs / 24) + " ngày trước";
  }

  async function renderLeaderboardTab() {
    var panel = $("tab-panel-leaderboard");
    if (!panel) return;
    if (!state.members.length) {
      state.members = await TC.listMembers(state.slug);
    }
    var html = '<div class="tb-card">';
    html += '<div class="tb-card-head"><div><h2 class="tb-card-title">🏆 Bảng xếp hạng lớp</h2><p class="tb-muted">Chỉ hiển thị tên công khai của học viên trong lớp này (bảo mật Gmail).</p></div>';
    html += '<button type="button" id="btn-lb-refresh" class="tb-btn tb-btn-sm">↻ Làm mới</button></div>';

    if (!state.members.length) {
      html += '<div class="tb-empty">Chưa có học viên nào nộp bài thi thử. Hãy là người đầu tiên!</div>';
    } else {
      html += '<div class="tb-lb-list">';
      state.members.forEach(function (m, idx) {
        var rCls = idx < 3 ? (" rank-" + (idx + 1)) : "";
        var disp = String(m.displayName || "Học viên");
        if (disp.indexOf("@") >= 0) disp = TC.maskEmail(disp);
        html += '<div class="tb-lb-row' + rCls + '">' +
          '<div class="tb-lb-rank">' + (idx + 1) + "</div>" +
          '<div class="tb-lb-info"><div class="tb-lb-name">' + TC.esc(disp) + "</div>" +
          '<div class="tb-lb-meta">' + TC.esc(String(m.attempts || 0)) + " lượt thi · " + TC.esc(String(m.totalCorrect || 0)) + "/" + TC.esc(String(m.totalAnswered || 0)) + " câu đúng" + (m.lastSeenMs ? " · " + TC.esc(formatAgo(m.lastSeenMs)) : "") + "</div></div>" +
          '<div class="tb-lb-score">' + TC.esc(String(m.bestScore || 0)) + "%</div></div>";
      });
      html += "</div>";
    }
    html += "</div>";
    panel.innerHTML = html;
    var ref = $("btn-lb-refresh");
    if (ref) ref.addEventListener("click", async function () {
      state.members = await TC.listMembers(state.slug);
      renderLeaderboardTab();
      showToast("Đã làm mới bảng xếp hạng.");
    });
  }

  /* ===== Tab Switching & Keyboard Shortcuts ===== */

  async function renderActiveTab() {
    if (state.activeTab === "mcq") await renderMcqTab();
    else if (state.activeTab === "flashcard") await renderFlashcardTab();
    else if (state.activeTab === "exam") await renderExamTab();
    else if (state.activeTab === "leaderboard") await renderLeaderboardTab();
  }

  function switchTab(tab) {
    state.activeTab = tab;
    document.querySelectorAll(".tb-tab[data-tab]").forEach(function (btn) {
      var act = btn.getAttribute("data-tab") === tab;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-selected", String(act));
    });
    ["mcq", "flashcard", "exam", "leaderboard"].forEach(function (id) {
      var el = $("tab-panel-" + id);
      if (el) el.classList.toggle("tb-hidden", id !== tab);
    });
    renderActiveTab();
  }

  function bindGlobalEvents() {
    document.querySelectorAll(".tb-tab[data-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () { switchTab(btn.getAttribute("data-tab")); });
    });
    var themeBtn = $("btn-theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", function () {
      if (window.LMSTheme && typeof window.LMSTheme.toggle === "function") {
        window.LMSTheme.toggle();
      } else {
        var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", cur);
      }
      syncThemeButton();
      if (state.tenant) applyTenantAccent(state.tenant.accent);
    });
    var demoUnlock = $("btn-demo-unlock-toggle");
    if (demoUnlock) demoUnlock.addEventListener("click", function () { toggleDemoUnlock(); });
    var payBtn = $("btn-open-paywall");
    if (payBtn) payBtn.addEventListener("click", openPaywallModal);
    var closeBtn = $("btn-close-paywall");
    if (closeBtn) closeBtn.addEventListener("click", closePaywallModal);
    var backdrop = $("tb-paywall-modal");
    if (backdrop) backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) closePaywallModal();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closePaywallModal();
      if (state.activeTab !== "flashcard") return;
      var tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (ev.code === "Space") {
        ev.preventDefault();
        state.fcFlipped = !state.fcFlipped;
        var cardEl = $("tb-fc-card");
        if (cardEl) cardEl.classList.toggle("flipped", state.fcFlipped);
      } else if (ev.key === "ArrowLeft") {
        var prev = $("btn-fc-prev");
        if (prev && !prev.disabled) prev.click();
      } else if (ev.key === "ArrowRight") {
        var next = $("btn-fc-next");
        if (next && !next.disabled) next.click();
      }
    });
    document.addEventListener("ket-auth-user", async function (ev) {
      state.user = ev && ev.detail ? ev.detail.user : null;
      if (!state.isDemo && state.tenant) {
        var acc = await TC.checkStudentAccess(state.slug, state.user);
        state.unlocked = acc.unlocked;
        state.accessReason = acc.reason;
        state.fullDeckCache = {};
        renderHeader();
        await renderActiveTab();
      }
    });
  }

  async function init() {
    syncThemeButton();
    bindGlobalEvents();
    if (window.KETAuth && typeof window.KETAuth.getUser === "function") {
      state.user = window.KETAuth.getUser();
    }
    try {
      state.tenant = await TC.loadTenant(state.slug);
      if (!state.tenant) {
        $("tb-title").textContent = "Không tìm thấy lớp học";
        $("tb-tagline").textContent = "Kiểm tra lại đường dẫn ?t=" + state.slug;
        $("tb-state-banner").innerHTML = '<div class="tb-alert tb-alert-err">Lớp học “' + TC.esc(state.slug) + '” chưa tồn tại hoặc đã bị gỡ. <a href="./class.html?t=demo-class">Xem Lớp Demo</a></div>';
        return;
      }
      if (state.tenant.active === false && !TC.isPlatformAdmin(state.user) && !TC.isTenantOwner(state.tenant, state.user)) {
        $("tb-state-banner").innerHTML = '<div class="tb-alert tb-alert-err">Lớp học này hiện đang tạm khóa. Vui lòng liên hệ giáo viên phụ trách.</div>';
      }
      var acc = await TC.checkStudentAccess(state.slug, state.user);
      state.unlocked = acc.unlocked;
      state.accessReason = acc.reason;
      state.decks = await TC.listDeckPreviews(state.slug);
      state.members = await TC.listMembers(state.slug);
      renderHeader();
      await renderActiveTab();
    } catch (err) {
      $("tb-title").textContent = "Lỗi tải lớp học";
      $("tb-state-banner").innerHTML = '<div class="tb-alert tb-alert-err">' + TC.esc(err && err.message ? err.message : "Không thể tải dữ liệu lớp.") + "</div>";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
