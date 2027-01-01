/* LMS Của NDT — Hub Page Controller (extracted from index.html for strict CSP) */
(function () {
  "use strict";

  var mvBanner = document.getElementById("hub-mv-banner");
  function escMv(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function paintMonthlyVip() {
    if (!mvBanner || !window.KETMonthlyVip) return;
    var st = window.KETMonthlyVip.getCurrentUserStatus();
    var user = window.KETAuth && typeof window.KETAuth.getUser === "function" ? window.KETAuth.getUser() : null;
    if (st && st.active && user && user.email) {
      mvBanner.style.display = "flex";
      if (st.permanent) {
        mvBanner.innerHTML =
          "👑 Tài khoản <strong>" + escMv(user.email) + "</strong> đang có <strong>♾ VIP Full Vĩnh Viễn toàn bộ web</strong> (tự động mở tất cả môn hiện có &amp; mọi môn mới).";
      } else {
        mvBanner.innerHTML =
          "👑 Tài khoản <strong>" + escMv(user.email) + "</strong> đang có <strong>VIP Full toàn bộ web (auto cả môn mới)</strong> theo tháng — còn <strong>" +
          st.daysLeft + " ngày</strong> (tự reset sau " + escMv(window.KETMonthlyVip.formatDateVi(st.expiresAt)) + ").";
      }
    } else {
      mvBanner.style.display = "none";
      mvBanner.textContent = "";
    }
  }
  if (window.KETMonthlyVip && typeof window.KETMonthlyVip.onChange === "function") {
    window.KETMonthlyVip.onChange(paintMonthlyVip);
  }
  document.addEventListener("ket-auth-user", paintMonthlyVip);
  paintMonthlyVip();

  var ctvBanner = document.getElementById("hub-ctv-banner");
  var topPortalBtn = document.querySelector(".lms-admin-btn");
  function paintCtvBanner() {
    var a = window.KETAuth;
    var user = a && typeof a.getUser === "function" ? a.getUser() : null;
    var isAdmin = Boolean(a && typeof a.isAdmin === "function" && a.isAdmin(user));
    var isCtv = Boolean(a && typeof a.isCtv === "function" && a.isCtv(user));
    if (topPortalBtn) {
      if (isCtv && !isAdmin) {
        topPortalBtn.setAttribute("href", "./ctv.html");
        topPortalBtn.textContent = "🤝 Cổng CTV";
      } else {
        topPortalBtn.setAttribute("href", "./admin.html");
        topPortalBtn.textContent = "📊 Quản trị";
      }
    }
    if (!ctvBanner) return;
    if (isCtv && user && user.email) {
      ctvBanner.style.display = "flex";
      ctvBanner.innerHTML =
        "🤝 Cộng tác viên <strong>" + escMv(user.email) +
        "</strong> được tự động mở <strong>VIP Full toàn bộ các môn học (tự động cả mọi môn mới)</strong>!" +
        '<a href="./ctv.html" class="ed-banner-link">↗ Mở Cổng CTV</a>';
    } else {
      ctvBanner.style.display = "none";
      ctvBanner.textContent = "";
    }
  }
  document.addEventListener("ket-auth-user", paintCtvBanner);
  document.addEventListener("ket-ctv-updated", paintCtvBanner);
  paintCtvBanner();

  function paintPrivateCourses() {
    var existing = document.getElementById("hub-private-course-strip");
    var privApi = window.LMSPrivateCourses;
    var authApi = window.KETAuth;
    var user = authApi && typeof authApi.getUser === "function" ? authApi.getUser() : null;
    var courses = (privApi && typeof privApi.getAccessibleForUser === "function")
      ? privApi.getAccessibleForUser(user)
      : [];
    if (!courses.length) {
      if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
      return;
    }
    var mainGridEl = document.getElementById("main-courses");
    if (!mainGridEl || !mainGridEl.parentNode) return;
    var strip = existing;
    if (!strip) {
      strip = document.createElement("section");
      strip.id = "hub-private-course-strip";
      strip.className = "hub-private-strip";
      strip.setAttribute("aria-label", "Học phần riêng tư dành cho bạn");
      mainGridEl.parentNode.insertBefore(strip, mainGridEl);
    }
    var isAdmin = Boolean(privApi && typeof privApi.isAdminUser === "function" && privApi.isAdminUser(user));
    strip.innerHTML = courses.map(function (c) {
      var priceTxt = (Number(c.priceVnd) || 0).toLocaleString("vi-VN") + "đ";
      var badgeTxt = isAdmin ? (c.badge + " · Chế độ xem Admin") : c.badge;
      return '<a class="hub-private-card" href="' + escMv(c.href) + '">' +
        '<span class="hpc-ico" aria-hidden="true">' + escMv(c.icon || "🔒") + '</span>' +
        '<div class="hpc-body">' +
          '<span class="hpc-badge">' + escMv(badgeTxt) + '</span>' +
          '<strong class="hpc-title">' + escMv(c.title) + '</strong>' +
          '<span class="hpc-sub">' + escMv(c.subtitle) + '</span>' +
        '</div>' +
        '<span class="hpc-cta">Mở học · ' + escMv(priceTxt) + ' →</span>' +
      '</a>';
    }).join("");
  }
  document.addEventListener("ket-auth-ready", paintPrivateCourses);
  document.addEventListener("ket-auth-user", paintPrivateCourses);
  document.addEventListener("lms-profile-updated", paintPrivateCourses);
  paintPrivateCourses();

  var filterBtns = Array.from(document.querySelectorAll(".lms-filter-btn[data-filter]"));
  var mainGrid = document.getElementById("main-courses");
  var courseCards = Array.from(document.querySelectorAll("main.grid .card"));
  var searchInput = document.getElementById("hub-course-search");
  var searchCountEl = document.getElementById("hub-search-count");
  var emptyStateEl = document.getElementById("hub-empty-state");
  var emptyTextEl = document.getElementById("hub-empty-text");
  var clearBtn = document.getElementById("btn-hub-clear-filter");
  var densityBtn = document.getElementById("btn-hub-density");
  var boardsShell = document.getElementById("lms-boards-section");
  var boardsCollapseBtn = document.getElementById("btn-boards-collapse");
  var recentStrip = document.getElementById("hub-recent-strip");

  var DENSITY_KEY = "lms_hub_density_v1";
  var BOARDS_COLLAPSE_KEY = "lms_hub_boards_collapsed_v1";
  var PIN_KEY = "lms_hub_pinned_v1";
  var CARD_ALIASES = {
    "./quiz-phap-luat-dai-cuong/": "pldc phap luat dai cuong thua ke di chuc blds 644 qppl qhpl ket hon toi pham hinh phat",
    "./quiz-tam-ly-hoc-dai-cuong/": "tlhdc tam ly dai cuong nguyen quang uan ky xao thoi quen",
    "./quiz-tam-ly-giao-tiep/": "tlgt tam ly giao tiep du lich cay dinh 7c smart kiss thuyet trinh",
    "./quiz-triet-hoc/": "triet mac lenin llnl1105 duy vat bien chung",
    "./quiz-quan-tri-hoc/": "qth quan tri hoach dinh to chuc lanh dao kiem soat",
    "./quiz-kiem-toan/": "ktcb kiem toan bctc rui ro bang chung chuan muc",
    "./quiz-ctdl-gt/": "ctdl giai thuat c++ stack queue bst kruskal do thi dslk",
    "./quiz-co-so-van-hoa/": "csvh van hoa viet nam am duong ngu hanh lang xa am thuc cham mind map lo trinh 4 tieng tuc ngu",
    "./quiz-kinh-te-du-lich/": "ktdl kinh te du lich combo",
    "./quiz-dia-ly-du-lich/": "dldl dia ly du lich 34 tinh sap nhap unesco",
    "./toeic-300/": "toeic iig 100 cau mat goc tu vung",
    "./ielts-listening/": "ielts listening cambridge ta3 english 3 10 de 40 mp3 band map",
    "./listening-tests/": "listening nghe ket pet fce cefr a1 a2 b1 b2 c1 c2",
    "./speaking-ta-12/": "speaking noi ta1 ta2 a2 flashcard",
    "./speaking-ta-34/": "speaking noi ta3 ta4 cue card",
    "./ket-play/": "game ket play fast english spelling bee monster",
    "./ket-fire/": "game ket fire pvp battle royale",
    "./ket-krunker/": "game krunker 3d fps sung"
  };

  var activeCat = "all";

  function normText(s) {
    if (window.LMSQuickNav && typeof window.LMSQuickNav.normalizeVi === "function") {
      return window.LMSQuickNav.normalizeVi(s);
    }
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").trim();
  }

  var searchClearBtn = null;
  if (searchInput && searchInput.parentNode) {
    var wrap = document.createElement("div");
    wrap.className = "hub-search-wrap";
    searchInput.parentNode.insertBefore(wrap, searchInput);
    wrap.appendChild(searchInput);
    searchClearBtn = document.createElement("button");
    searchClearBtn.type = "button";
    searchClearBtn.id = "hub-search-clear";
    searchClearBtn.className = "hub-search-clear hidden";
    searchClearBtn.setAttribute("aria-label", "Xóa từ khóa tìm kiếm");
    searchClearBtn.setAttribute("title", "Xóa tìm kiếm");
    searchClearBtn.textContent = "✕";
    searchClearBtn.addEventListener("click", function () {
      searchInput.value = "";
      applyCourseFilters();
      searchInput.focus();
    });
    wrap.appendChild(searchClearBtn);
  }

  function syncSearchClear() {
    if (searchClearBtn && searchInput) {
      searchClearBtn.classList.toggle("hidden", !searchInput.value);
    }
  }

  function applyCourseFilters() {
    syncSearchClear();
    var q = normText(searchInput ? searchInput.value : "");
    var tokens = q ? q.split(/\s+/) : [];
    var shownCount = 0;

    courseCards.forEach(function (card) {
      var catOk = activeCat === "all" || card.getAttribute("data-cat") === activeCat;
      var txtOk = true;
      if (tokens.length) {
        var href = card.getAttribute("href") || "";
        var hay = normText((card.textContent || "") + " " + (CARD_ALIASES[href] || ""));
        txtOk = tokens.every(function (t) { return hay.indexOf(t) >= 0; });
      }
      var show = catOk && txtOk;
      card.style.display = show ? "" : "none";
      if (show) shownCount += 1;
    });

    if (searchCountEl) {
      searchCountEl.textContent = shownCount + "/" + courseCards.length + " môn";
    }
    if (emptyStateEl) {
      emptyStateEl.classList.toggle("hidden", shownCount > 0);
      if (shownCount === 0 && emptyTextEl) {
        var kw = searchInput && searchInput.value.trim();
        emptyTextEl.textContent = kw
          ? ("Không tìm thấy học phần nào khớp \"" + kw + "\".")
          : "Không có học phần nào trong danh mục này.";
      }
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCat = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      applyCourseFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyCourseFilters);
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && searchInput.value) {
        searchInput.value = "";
        applyCourseFilters();
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      activeCat = "all";
      if (searchInput) searchInput.value = "";
      filterBtns.forEach(function (b) {
        var isAll = b.getAttribute("data-filter") === "all";
        b.classList.toggle("active", isAll);
        b.setAttribute("aria-selected", String(isAll));
      });
      applyCourseFilters();
    });
  }

  // Compact / Detail density toggle (default: compact)
  function applyDensity(mode) {
    var isCompact = mode !== "detail";
    if (mainGrid) mainGrid.classList.toggle("is-compact", isCompact);
    if (densityBtn) {
      densityBtn.setAttribute("aria-pressed", String(!isCompact));
      densityBtn.textContent = isCompact ? "☰ Chi tiết" : "▤ Gọn lại";
      densityBtn.classList.toggle("active", !isCompact);
    }
  }
  var initDensity = "compact";
  try {
    if (localStorage.getItem(DENSITY_KEY) === "detail") initDensity = "detail";
  } catch (_e) {}
  applyDensity(initDensity);
  if (densityBtn) {
    densityBtn.addEventListener("click", function () {
      var next = (mainGrid && mainGrid.classList.contains("is-compact")) ? "detail" : "compact";
      applyDensity(next);
      try { localStorage.setItem(DENSITY_KEY, next); } catch (_e) {}
    });
  }

  // Leaderboards collapse toggle (default: expanded on desktop for E2E parity)
  function applyBoardsCollapsed(collapsed) {
    if (!boardsShell) return;
    boardsShell.classList.toggle("is-collapsed", Boolean(collapsed));
    if (boardsCollapseBtn) {
      boardsCollapseBtn.setAttribute("aria-expanded", String(!collapsed));
      boardsCollapseBtn.textContent = collapsed ? "▸ Mở BXH" : "▾ Thu gọn";
    }
  }
  var initBoardsCollapsed = false;
  try {
    initBoardsCollapsed = localStorage.getItem(BOARDS_COLLAPSE_KEY) === "1";
  } catch (_e) {}
  applyBoardsCollapsed(initBoardsCollapsed);
  if (boardsCollapseBtn) {
    boardsCollapseBtn.addEventListener("click", function () {
      var next = !(boardsShell && boardsShell.classList.contains("is-collapsed"));
      applyBoardsCollapsed(next);
      try { localStorage.setItem(BOARDS_COLLAPSE_KEY, next ? "1" : "0"); } catch (_e) {}
    });
  }

  // Pinned / favorite courses (1-tap strip above recent strip)
  var pinnedStrip = document.getElementById("hub-pinned-strip");
  if (!pinnedStrip && recentStrip && recentStrip.parentNode) {
    pinnedStrip = document.createElement("div");
    pinnedStrip.id = "hub-pinned-strip";
    pinnedStrip.className = "hub-pinned-strip hidden";
    pinnedStrip.setAttribute("aria-label", "Môn học đã ghim");
    recentStrip.parentNode.insertBefore(pinnedStrip, recentStrip);
  }

  function readPinned() {
    try {
      var arr = JSON.parse(localStorage.getItem(PIN_KEY) || "[]");
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (x) { return typeof x === "string" && x.length > 0; }).slice(0, 8);
    } catch (_e) {
      return [];
    }
  }

  function writePinned(list) {
    try { localStorage.setItem(PIN_KEY, JSON.stringify(list.slice(0, 8))); } catch (_e) {}
  }

  function getCardMeta(href) {
    var card = courseCards.find(function (c) { return c.getAttribute("href") === href; });
    if (!card) return null;
    var h2 = card.querySelector("h2");
    var ico = card.querySelector(".ico");
    return {
      href: href,
      title: h2 ? h2.textContent.replace(/\s+/g, " ").trim() : href,
      icon: ico ? ico.textContent.trim() : "📘"
    };
  }

  function syncPinnedUi() {
    var pinned = readPinned();
    var pinSet = {};
    pinned.forEach(function (h) { pinSet[h] = true; });
    document.querySelectorAll(".hub-pin-btn[data-pin-href]").forEach(function (btn) {
      var h = btn.getAttribute("data-pin-href");
      var on = Boolean(pinSet[h]);
      btn.classList.toggle("is-pinned", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("title", on ? "Bỏ ghim môn này" : "Ghim môn lên đầu");
      btn.textContent = on ? "★" : "☆";
    });
    if (!pinnedStrip) return;
    var valid = pinned.map(getCardMeta).filter(Boolean);
    if (!valid.length) {
      pinnedStrip.classList.add("hidden");
      pinnedStrip.innerHTML = "";
      return;
    }
    pinnedStrip.innerHTML = '<span class="hub-pinned-lbl">📌 Đã ghim:</span>' +
      valid.map(function (it) {
        return '<a class="hub-pin-chip" href="' + escMv(it.href) + '">' + escMv(it.icon) + ' ' + escMv(it.title) + '</a>';
      }).join("");
    pinnedStrip.classList.remove("hidden");
  }

  function attachPinButtons() {
    courseCards.forEach(function (card) {
      var href = card.getAttribute("href") || "";
      if (!href) return;
      var top = card.querySelector(".banner-top");
      var ico = card.querySelector(".ico");
      if (!top || !ico || top.querySelector(".hub-pin-btn")) return;
      var tools = document.createElement("div");
      tools.className = "card-head-tools";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hub-pin-btn";
      btn.setAttribute("data-pin-href", href);
      btn.setAttribute("aria-label", "Ghim môn học lên đầu");
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "☆";
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var list = readPinned();
        var idx = list.indexOf(href);
        if (idx >= 0) list.splice(idx, 1);
        else list.unshift(href);
        writePinned(list);
        syncPinnedUi();
      });
      top.insertBefore(tools, ico);
      tools.appendChild(ico);
      tools.appendChild(btn);
    });
    syncPinnedUi();
  }
  attachPinButtons();

  // Render "Tiếp tục học gần đây" strip from LMSQuickNav history
  function renderRecentStrip() {
    if (!recentStrip || !window.LMSQuickNav || typeof window.LMSQuickNav.getRecent !== "function") return;
    var items = window.LMSQuickNav.getRecent();
    if (!items.length) {
      recentStrip.classList.add("hidden");
      recentStrip.innerHTML = "";
      return;
    }
    recentStrip.innerHTML = '<span class="hub-recent-lbl">⚡ Học gần đây:</span>' +
      items.map(function (it) {
        return '<a class="hub-recent-chip" href="' + escMv(it.fullHref) + '">' + escMv(it.icon) + ' ' + escMv(it.title) + '</a>';
      }).join("");
    recentStrip.classList.remove("hidden");
  }
  renderRecentStrip();

  if (window.LMSCoursePrices) {
    window.LMSCoursePrices.applyDom(document);
    if (typeof window.LMSCoursePrices.onChange === "function") {
      window.LMSCoursePrices.onChange(function () { window.LMSCoursePrices.applyDom(document); });
    }
  }
})();
