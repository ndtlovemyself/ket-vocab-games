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

  var filterBtns = Array.from(document.querySelectorAll(".lms-filter-btn"));
  var courseCards = Array.from(document.querySelectorAll("main.grid .card"));
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      courseCards.forEach(function (card) {
        var show = cat === "all" || card.getAttribute("data-cat") === cat;
        card.style.display = show ? "" : "none";
      });
    });
  });
  if (window.LMSCoursePrices) {
    window.LMSCoursePrices.applyDom(document);
    if (typeof window.LMSCoursePrices.onChange === "function") {
      window.LMSCoursePrices.onChange(function () { window.LMSCoursePrices.applyDom(document); });
    }
  }
})();
