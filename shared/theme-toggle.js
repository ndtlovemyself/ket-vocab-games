/* LMS Của NDT — Light (Editorial Ivory) / Dark (Eucalyptus) Theme & Text-Size Controller */
(function () {
  "use strict";
  var KEY = "lms_ndt_theme_v1";
  var FONT_KEY = "lms_ndt_font_scale_v1";
  var FONT_STEPS = [90, 100, 112, 125, 138, 150];
  var _fontClickBound = false;
  var _lastToggleMs = 0;

  function readTheme() {
    try {
      var v = localStorage.getItem(KEY);
      return v === "dark" ? "dark" : "light";
    } catch (_e) {
      return "light";
    }
  }

  function normalizeFontScale(raw) {
    var n = Number(raw);
    if (!Number.isFinite(n) || n <= 0) return 100;
    var best = 100;
    var bestDiff = Infinity;
    for (var i = 0; i < FONT_STEPS.length; i++) {
      var diff = Math.abs(FONT_STEPS[i] - n);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = FONT_STEPS[i];
      }
    }
    return best;
  }

  function readFontScale() {
    try {
      var v = localStorage.getItem(FONT_KEY);
      if (v === null || v === "") return 100;
      return normalizeFontScale(v);
    } catch (_e) {
      return 100;
    }
  }

  function buildFontCtrlNode() {
    var wrap = document.createElement("div");
    wrap.className = "lms-font-ctrl";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Điều chỉnh cỡ chữ");

    var decBtn = document.createElement("button");
    decBtn.type = "button";
    decBtn.className = "lms-font-btn";
    decBtn.setAttribute("data-lms-font-action", "dec");
    decBtn.setAttribute("aria-label", "Thu nhỏ chữ");
    decBtn.setAttribute("title", "Thu nhỏ chữ");
    decBtn.textContent = "A−";

    var valBtn = document.createElement("button");
    valBtn.type = "button";
    valBtn.className = "lms-font-btn lms-font-val";
    valBtn.setAttribute("data-lms-font-action", "reset");
    valBtn.setAttribute("aria-label", "Cỡ chữ 100%, bấm để về mặc định");
    valBtn.setAttribute("title", "Bấm để đặt lại 100%");
    valBtn.textContent = "100%";

    var incBtn = document.createElement("button");
    incBtn.type = "button";
    incBtn.className = "lms-font-btn";
    incBtn.setAttribute("data-lms-font-action", "inc");
    incBtn.setAttribute("aria-label", "Làm to chữ");
    incBtn.setAttribute("title", "Làm to chữ");
    incBtn.textContent = "A+";

    wrap.appendChild(decBtn);
    wrap.appendChild(valBtn);
    wrap.appendChild(incBtn);
    return wrap;
  }

  function ensureFontControls() {
    try {
      var btns = document.querySelectorAll("[data-lms-theme-toggle]");
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (!b.parentNode) continue;
        var prev = b.previousElementSibling;
        if (prev && prev.classList && prev.classList.contains("lms-font-ctrl")) continue;
        b.parentNode.insertBefore(buildFontCtrlNode(), b);
      }
    } catch (_e) {}
  }

  function applyFontScale(scale) {
    var s = normalizeFontScale(scale);
    document.documentElement.setAttribute("data-font-scale", String(s));
    if (s === 100) {
      document.documentElement.style.removeProperty("font-size");
    } else {
      document.documentElement.style.fontSize = s + "%";
    }
    ensureFontControls();
    try {
      var ctrls = document.querySelectorAll(".lms-font-ctrl");
      var min = FONT_STEPS[0];
      var max = FONT_STEPS[FONT_STEPS.length - 1];
      for (var i = 0; i < ctrls.length; i++) {
        var c = ctrls[i];
        c.classList.toggle("is-scaled", s !== 100);
        var dec = c.querySelector('[data-lms-font-action="dec"]');
        var val = c.querySelector('[data-lms-font-action="reset"]');
        var inc = c.querySelector('[data-lms-font-action="inc"]');
        if (dec) dec.disabled = s <= min;
        if (inc) inc.disabled = s >= max;
        if (val) {
          val.textContent = s + "%";
          val.setAttribute("aria-label", s === 100
            ? "Cỡ chữ 100%, bấm để về mặc định"
            : "Cỡ chữ " + s + "%, bấm để về 100%");
          val.setAttribute("title", s === 100
            ? "Cỡ chữ mặc định 100%"
            : "Đang phóng to " + s + "% — bấm để về 100%");
        }
      }
    } catch (_e) {}
    return s;
  }

  function setFontScale(scale) {
    var s = normalizeFontScale(scale);
    try { localStorage.setItem(FONT_KEY, String(s)); } catch (_e) {}
    return applyFontScale(s);
  }

  function stepFont(delta) {
    var cur = readFontScale();
    var idx = FONT_STEPS.indexOf(cur);
    if (idx < 0) idx = FONT_STEPS.indexOf(100);
    var nextIdx = Math.max(0, Math.min(FONT_STEPS.length - 1, idx + delta));
    return setFontScale(FONT_STEPS[nextIdx]);
  }

  function bindFontDelegation() {
    if (_fontClickBound) return;
    _fontClickBound = true;
    document.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || !target.closest) return;
      var btn = target.closest("[data-lms-font-action]");
      if (!btn || btn.disabled) return;
      var action = btn.getAttribute("data-lms-font-action");
      if (action === "dec") stepFont(-1);
      else if (action === "inc") stepFont(1);
      else if (action === "reset") setFontScale(100);
    });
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

  function syncAll() {
    applyTheme(readTheme());
    applyFontScale(readFontScale());
  }

  function setTheme(theme) {
    var t = theme === "dark" ? "dark" : "light";
    try { localStorage.setItem(KEY, t); } catch (_e) {}
    return applyTheme(t);
  }

  function toggleTheme() {
    var now = Date.now();
    if (now - _lastToggleMs < 35) return readTheme();
    _lastToggleMs = now;
    var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    return setTheme(cur === "dark" ? "light" : "dark");
  }

  // Apply immediately on parse to avoid FOUC
  applyTheme(readTheme());
  applyFontScale(readFontScale());
  bindFontDelegation();

  document.addEventListener("DOMContentLoaded", function () {
    syncAll();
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
    sync: syncAll,
    syncButtons: syncAll
  };

  window.LMSFontSize = {
    get: readFontScale,
    set: setFontScale,
    inc: function () { return stepFont(1); },
    dec: function () { return stepFont(-1); },
    reset: function () { return setFontScale(100); },
    steps: FONT_STEPS.slice(),
    sync: function () { return applyFontScale(readFontScale()); }
  };
})();
