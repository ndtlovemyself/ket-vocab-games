/* LMS Của NDT — Light (Editorial Ivory) / Dark (Eucalyptus) Theme Controller */
(function () {
  "use strict";
  var KEY = "lms_ndt_theme_v1";

  function readTheme() {
    try {
      var v = localStorage.getItem(KEY);
      return v === "dark" ? "dark" : "light";
    } catch (_e) {
      return "light";
    }
  }

  function applyTheme(theme) {
    var t = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    try {
      var btns = document.querySelectorAll("[data-lms-theme-toggle]");
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        var compact = b.hasAttribute("data-compact");
        b.textContent = t === "dark"
          ? (compact ? "☀️ Sáng" : "☀️ Giao diện sáng")
          : (compact ? "🌙 Tối" : "🌙 Giao diện tối");
        b.setAttribute("aria-pressed", String(t === "dark"));
        b.setAttribute("aria-label", t === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối");
      }
    } catch (_e) {}
    return t;
  }

  function setTheme(theme) {
    var t = theme === "dark" ? "dark" : "light";
    try { localStorage.setItem(KEY, t); } catch (_e) {}
    return applyTheme(t);
  }

  function toggleTheme() {
    var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    return setTheme(cur === "dark" ? "light" : "dark");
  }

  // Apply immediately on parse to avoid FOUC
  applyTheme(readTheme());

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(readTheme());
    var btns = document.querySelectorAll("[data-lms-theme-toggle]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        toggleTheme();
      });
    }
  });

  window.LMSTheme = {
    get: readTheme,
    set: setTheme,
    toggle: toggleTheme,
    sync: function () { applyTheme(readTheme()); }
  };
})();
