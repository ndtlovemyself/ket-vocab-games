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
  var boardsGrid = document.querySelector(".lms-boards-grid");
  var mobBoardBtns = Array.from(document.querySelectorAll(".lms-mob-board-btn[data-mob-board]"));
  var recentStrip = document.getElementById("hub-recent-strip");

  var DENSITY_KEY = "lms_hub_density_v1";
  var BOARDS_COLLAPSE_KEY = "lms_hub_boards_collapsed_v1";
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

  function applyCourseFilters() {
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

  // Mobile 1-board tab switcher
  var BOARD_ID_MAP = {
    study: "board-top-study",
    sleep: "board-sleepers",
    capture: "board-captures"
  };
  mobBoardBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-mob-board") || "study";
      mobBoardBtns.forEach(function (b) {
        var act = b === btn;
        b.classList.toggle("active", act);
        b.setAttribute("aria-selected", String(act));
      });
      if (boardsGrid) boardsGrid.setAttribute("data-mob-active", key);
      Object.keys(BOARD_ID_MAP).forEach(function (k) {
        var card = document.getElementById(BOARD_ID_MAP[k]);
        if (card) card.classList.toggle("mob-active", k === key);
      });
    });
  });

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
