/* LMS Của NDT — Light (Editorial Porcelain Ivory) / Dark (Velvet Obsidian-Wine) Crimson Theme, Reading UX & Text-Size Controller */
(function () {
  "use strict";
  var KEY = "lms_ndt_theme_v1";
  var ACCENT_KEY = "lms_ndt_accent_v1";
  var ACCENT_PRESETS = [
    { id: "crimson", label: "Đỏ Sơn Mài", lightHex: "#9B1C2C", darkHex: "#F26678" },
    { id: "emerald", label: "Ngọc Lục Bảo", lightHex: "#047857", darkHex: "#34D399" },
    { id: "cobalt", label: "Xanh Đại Học", lightHex: "#1D4ED8", darkHex: "#60A5FA" },
    { id: "violet", label: "Tím Thạch Anh", lightHex: "#6D28D9", darkHex: "#C4B5FD" },
    { id: "amber", label: "Hổ Phách", lightHex: "#B45309", darkHex: "#FBBF24" },
    { id: "plum", label: "Hồng Mận", lightHex: "#9D174D", darkHex: "#F472B6" }
  ];
  var FONT_KEY = "lms_ndt_font_scale_v1";
  var FONT_STEPS = [90, 100, 112, 125, 138, 150];
  var _fontClickBound = false;
  var _accentClickBound = false;
  var _lastToggleMs = 0;
  var _lastFaviconHref = "";
  var _favObsQueued = false;
  var _favObserver = null;

  function normalizeAccent(raw) {
    var id = String(raw || "").trim().toLowerCase();
    for (var i = 0; i < ACCENT_PRESETS.length; i++) {
      if (ACCENT_PRESETS[i].id === id) return id;
    }
    return "crimson";
  }

  function readAccent() {
    try {
      return normalizeAccent(localStorage.getItem(ACCENT_KEY));
    } catch (_e) {
      return "crimson";
    }
  }

  function getAccentPreset(id) {
    var clean = normalizeAccent(id);
    for (var i = 0; i < ACCENT_PRESETS.length; i++) {
      if (ACCENT_PRESETS[i].id === clean) return ACCENT_PRESETS[i];
    }
    return ACCENT_PRESETS[0];
  }

  function applyAccent(id) {
    var clean = normalizeAccent(id);
    if (document.documentElement) {
      document.documentElement.setAttribute("data-accent", clean);
    }
    try {
      var swatches = document.querySelectorAll(".lms-accent-swatch[data-lms-accent]");
      for (var i = 0; i < swatches.length; i++) {
        var sw = swatches[i];
        var isAct = sw.getAttribute("data-lms-accent") === clean;
        sw.classList.toggle("active", isAct);
        sw.setAttribute("aria-pressed", String(isAct));
      }
      syncDynamicFavicon(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
    } catch (_e) {}
    return clean;
  }

  function setAccent(id, opts) {
    var clean = normalizeAccent(id);
    try { localStorage.setItem(ACCENT_KEY, clean); } catch (_e) {}
    applyAccent(clean);
    if (!(opts && opts.silent)) {
      try {
        document.dispatchEvent(new CustomEvent("lms-accent-change", { detail: { accent: clean, preset: getAccentPreset(clean) } }));
      } catch (_e) {}
    }
    return clean;
  }

  function closeAllAccentPops() {
    var pops = document.querySelectorAll(".lms-accent-pop");
    for (var i = 0; i < pops.length; i++) pops[i].classList.add("hidden");
    var btns = document.querySelectorAll(".lms-accent-btn");
    for (var j = 0; j < btns.length; j++) btns[j].setAttribute("aria-expanded", "false");
  }

  function buildAccentControl() {
    var wrap = document.createElement("div");
    wrap.className = "lms-accent-wrap";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lms-accent-btn";
    btn.setAttribute("aria-label", "Đổi màu giao diện");
    btn.setAttribute("title", "Đổi màu giao diện");
    btn.setAttribute("aria-expanded", "false");

    var dot = document.createElement("span");
    dot.className = "lms-accent-dot";
    dot.setAttribute("aria-hidden", "true");
    btn.appendChild(dot);

    var pop = document.createElement("div");
    pop.className = "lms-accent-pop hidden";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "Chọn màu giao diện");

    var ttl = document.createElement("div");
    ttl.className = "lms-accent-pop-ttl";
    ttl.textContent = "Màu giao diện";
    pop.appendChild(ttl);

    var grid = document.createElement("div");
    grid.className = "lms-accent-grid";
    var cur = readAccent();
    ACCENT_PRESETS.forEach(function (p) {
      var sw = document.createElement("button");
      sw.type = "button";
      sw.className = "lms-accent-swatch" + (p.id === cur ? " active" : "");
      sw.setAttribute("data-lms-accent", p.id);
      sw.setAttribute("aria-pressed", String(p.id === cur));
      sw.setAttribute("title", p.label);

      var c = document.createElement("span");
      c.className = "lms-accent-swatch-c";
      c.style.background = p.lightHex;
      c.setAttribute("aria-hidden", "true");

      var lb = document.createElement("span");
      lb.textContent = p.label.split(" ").slice(-2).join(" ");

      sw.appendChild(c);
      sw.appendChild(lb);
      grid.appendChild(sw);
    });
    pop.appendChild(grid);

    wrap.appendChild(btn);
    wrap.appendChild(pop);
    return wrap;
  }

  function bindAccentDelegation() {
    if (_accentClickBound) return;
    _accentClickBound = true;
    document.addEventListener("click", function (e) {
      var t = e.target;
      var sw = t && t.closest ? t.closest(".lms-accent-swatch[data-lms-accent]") : null;
      if (sw) {
        e.stopPropagation();
        setAccent(sw.getAttribute("data-lms-accent"));
        closeAllAccentPops();
        return;
      }
      var btn = t && t.closest ? t.closest(".lms-accent-btn") : null;
      if (btn) {
        e.stopPropagation();
        var wrap = btn.parentNode;
        var pop = wrap && wrap.querySelector ? wrap.querySelector(".lms-accent-pop") : null;
        if (!pop) return;
        var willOpen = pop.classList.contains("hidden");
        closeAllAccentPops();
        if (willOpen) {
          pop.classList.remove("hidden");
          btn.setAttribute("aria-expanded", "true");
        }
        return;
      }
      if (!(t && t.closest && t.closest(".lms-accent-wrap"))) {
        closeAllAccentPops();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllAccentPops();
    });
  }

  function clampByte(n) {
    return Math.max(0, Math.min(255, Math.round(n)));
  }

  function parseCssColor(str) {
    var s = String(str || "").trim();
    if (!s) return null;
    var hm = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hm) {
      var h = hm[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return {
        r: parseInt(h.slice(0, 2), 16),
        g: parseInt(h.slice(2, 4), 16),
        b: parseInt(h.slice(4, 6), 16)
      };
    }
    var rm = s.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (rm) {
      return { r: clampByte(Number(rm[1])), g: clampByte(Number(rm[2])), b: clampByte(Number(rm[3])) };
    }
    return null;
  }

  function toHex(rgb) {
    function hx(v) {
      var s = clampByte(v).toString(16).toUpperCase();
      return s.length < 2 ? "0" + s : s;
    }
    return "#" + hx(rgb.r) + hx(rgb.g) + hx(rgb.b);
  }

  function mixRgb(a, b, t) {
    var k = Math.max(0, Math.min(1, Number(t) || 0));
    return {
      r: clampByte(a.r * (1 - k) + b.r * k),
      g: clampByte(a.g * (1 - k) + b.g * k),
      b: clampByte(a.b * (1 - k) + b.b * k)
    };
  }

  function readVarColor(cs, name, fallbackHex) {
    try {
      var raw = cs ? cs.getPropertyValue(name) : "";
      return parseCssColor(raw) || parseCssColor(fallbackHex);
    } catch (_e) {
      return parseCssColor(fallbackHex);
    }
  }

  function readActivePalette(theme) {
    var isDark = theme === "dark";
    var cs = null;
    try {
      if (document.documentElement && window.getComputedStyle) {
        cs = window.getComputedStyle(document.documentElement);
      }
    } catch (_e) {}
    var brand = parseCssColor(cs ? cs.getPropertyValue("--accent") : "") ||
                readVarColor(cs, "--green", isDark ? "#F26678" : "#9B1C2C");
    var accent = parseCssColor(cs ? cs.getPropertyValue("--accent-2") : "") ||
                 readVarColor(cs, "--focus", isDark ? "#FB7185" : "#C92A3E");
    var mint = parseCssColor(cs ? cs.getPropertyValue("--accent-2") : "") ||
               readVarColor(cs, "--mint", isDark ? "#FB7185" : "#F26678");
    return {
      brand: brand,
      brandDeep: mixRgb(brand, { r: 0, g: 0, b: 0 }, 0.29),
      accent: accent,
      mint: mint,
      page: readVarColor(cs, "--page", isDark ? "#151012" : "#FAF6F4"),
      surface: readVarColor(cs, "--surface", isDark ? "#231A1D" : "#FFFFFF"),
      gold: parseCssColor(isDark ? "#E8C87F" : "#FBBF24")
    };
  }

  function buildDynamicFaviconSvg(theme) {
    var isDark = theme === "dark";
    var p = readActivePalette(theme);
    var black = { r: 0, g: 0, b: 0 };
    var white = { r: 255, g: 255, b: 255 };

    var bg1, bg2, bg3, borderCol, borderOp, borderW, haloCol, haloOp;
    var starTop, starMid, starBot, pageL1, pageL2, pageR1, pageR2, crestCol;

    if (isDark) {
      bg1 = toHex(p.page);
      bg2 = toHex(mixRgb(p.surface, p.brand, 0.28));
      bg3 = toHex(mixRgb(p.surface, p.brand, 0.52));
      borderCol = toHex(p.mint);
      borderOp = "0.88";
      borderW = "2.4";
      haloCol = toHex(p.mint);
      haloOp = "0.22";
      starTop = "#FEF9C3";
      starMid = toHex(p.gold);
      starBot = toHex(mixRgb(p.gold, p.brand, 0.35));
      pageL1 = "#FFF8F8";
      pageL2 = toHex(mixRgb(p.mint, white, 0.72));
      pageR1 = toHex(mixRgb(p.mint, white, 0.72));
      pageR2 = toHex(mixRgb(p.mint, white, 0.48));
      crestCol = toHex(p.mint);
    } else {
      bg1 = toHex(p.brandDeep);
      bg2 = toHex(p.brand);
      bg3 = toHex(mixRgb(p.accent, white, 0.04));
      borderCol = toHex(mixRgb(p.brand, white, 0.52));
      borderOp = "0.48";
      borderW = "1.5";
      haloCol = "#FDE047";
      haloOp = "0.30";
      starTop = "#FEF9C3";
      starMid = toHex(p.gold);
      starBot = "#D97706";
      pageL1 = "#FFFFFF";
      pageL2 = toHex(mixRgb(p.brand, white, 0.90));
      pageR1 = toHex(mixRgb(p.brand, white, 0.90));
      pageR2 = toHex(mixRgb(p.brand, white, 0.78));
      crestCol = "#FCD34D";
    }

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">' +
      '<defs>' +
      '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + bg1 + '"/>' +
      '<stop offset="55%" stop-color="' + bg2 + '"/>' +
      '<stop offset="100%" stop-color="' + bg3 + '"/>' +
      '</linearGradient>' +
      '<radialGradient id="halo" cx="50%" cy="30%" r="44%">' +
      '<stop offset="0%" stop-color="' + haloCol + '" stop-opacity="' + haloOp + '"/>' +
      '<stop offset="100%" stop-color="' + haloCol + '" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<linearGradient id="star" x1="0.5" y1="0" x2="0.5" y2="1">' +
      '<stop offset="0%" stop-color="' + starTop + '"/>' +
      '<stop offset="48%" stop-color="' + starMid + '"/>' +
      '<stop offset="100%" stop-color="' + starBot + '"/>' +
      '</linearGradient>' +
      '<linearGradient id="pageL" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + pageL1 + '"/>' +
      '<stop offset="100%" stop-color="' + pageL2 + '"/>' +
      '</linearGradient>' +
      '<linearGradient id="pageR" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + pageR1 + '"/>' +
      '<stop offset="100%" stop-color="' + pageR2 + '"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<rect x="2" y="2" width="60" height="60" rx="15" fill="url(#bg)"/>' +
      '<rect x="2" y="2" width="60" height="60" rx="15" fill="url(#halo)"/>' +
      '<rect x="2.75" y="2.75" width="58.5" height="58.5" rx="14.25" fill="none" stroke="' + borderCol + '" stroke-opacity="' + borderOp + '" stroke-width="' + borderW + '"/>' +
      '<path d="M 32 7.5 C 33.5 14.3 36.7 17.5 43.5 19 C 36.7 20.5 33.5 23.7 32 30.5 C 30.5 23.7 27.3 20.5 20.5 19 C 27.3 17.5 30.5 14.3 32 7.5 Z" fill="url(#star)"/>' +
      '<path d="M 30.5 37.2 C 25.4 32.8 18.8 30.8 12.2 31.2 C 11.2 31.3 10.5 32.1 10.5 33.1 L 10.5 45.6 C 10.5 46.6 11.3 47.4 12.3 47.5 C 18.8 47.9 25.3 49.8 30.5 53.6 Z" fill="url(#pageL)"/>' +
      '<path d="M 33.5 37.2 C 38.6 32.8 45.2 30.8 51.8 31.2 C 52.8 31.3 53.5 32.1 53.5 33.1 L 53.5 45.6 C 53.5 46.6 52.7 47.4 51.7 47.5 C 45.2 47.9 38.7 49.8 33.5 53.6 Z" fill="url(#pageR)"/>' +
      '<path d="M 14.5 50.8 C 21.4 51.2 27.2 53.0 32 56.1 C 36.8 53.0 42.6 51.2 49.5 50.8" fill="none" stroke="' + crestCol + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';
  }

  function syncDynamicFavicon(theme) {
    try {
      var t = theme === "dark" ? "dark" : (theme === "light" ? "light" : (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"));
      var pal = readActivePalette(t);
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute("content", t === "dark" ? toHex(pal.page) : toHex(pal.brand));
      }
      var head = document.head || document.getElementsByTagName("head")[0];
      if (!head) return "";
      var svg = buildDynamicFaviconSvg(t);
      var href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      if (_lastFaviconHref === href && document.getElementById("lms-dynamic-favicon")) return href;
      _lastFaviconHref = href;

      var oldIcons = head.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]');
      for (var i = 0; i < oldIcons.length; i++) {
        var el = oldIcons[i];
        if (el.id !== "lms-dynamic-favicon" && el.parentNode) {
          el.parentNode.removeChild(el);
        }
      }
      var dyn = document.getElementById("lms-dynamic-favicon");
      var link = document.createElement("link");
      link.id = "lms-dynamic-favicon";
      link.rel = "icon";
      link.type = "image/svg+xml";
      link.href = href;
      if (dyn && dyn.parentNode) dyn.parentNode.replaceChild(link, dyn);
      else head.appendChild(link);
      return href;
    } catch (_e) {
      return "";
    }
  }

  function bindFaviconObserver() {
    if (_favObserver || typeof MutationObserver !== "function" || !document.documentElement) return;
    try {
      _favObserver = new MutationObserver(function () {
        if (_favObsQueued) return;
        _favObsQueued = true;
        setTimeout(function () {
          _favObsQueued = false;
          syncDynamicFavicon(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
        }, 0);
      });
      _favObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme", "data-accent", "style", "class"]
      });
    } catch (_e) {}
  }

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
        if (!prev || !prev.classList || !prev.classList.contains("lms-font-ctrl")) {
          var fc = buildFontCtrlNode();
          b.parentNode.insertBefore(fc, b);
          prev = fc;
        }
        var beforeFc = prev.previousElementSibling;
        if (!beforeFc || !beforeFc.classList || !beforeFc.classList.contains("lms-qnav-trigger")) {
          b.parentNode.insertBefore(buildQuickNavTrigger(), prev);
        }
        var afterTheme = b.nextElementSibling;
        if (!afterTheme || !afterTheme.classList || !afterTheme.classList.contains("lms-accent-wrap")) {
          b.parentNode.insertBefore(buildAccentControl(), b.nextSibling);
        }
      }
    } catch (_e) {}
  }

  /* ===== Global Quick Lookup & Switcher (Ctrl+K / /) ===== */
  var RECENT_KEY = "lms_recent_pages_v1";
  var EXCLUDED_RECENT = { hub: true, admin: true, ctv: true, payroll: true };
  var QNAV_CATS = [
    { id: "all", label: "Tất cả" },
    { id: "uni", label: "Đại học" },
    { id: "tourism", label: "Du lịch & VH" },
    { id: "eng", label: "Tiếng Anh" },
    { id: "lookup", label: "Tra cứu nhanh" },
    { id: "games", label: "Game" }
  ];
  var QUICK_NAV_ITEMS = [
    { id: "hub", cat: "all", icon: "🏠", title: "Trang chủ LMS Của NDT", meta: "Danh mục 18 học phần & BXH tháng", href: "index.html", keywords: "trang chu home hub danh muc bxh", always: true },
    { id: "quiz-pldc", cat: "uni", icon: "⚖️", title: "Pháp luật đại cương", meta: "14 TL · 20 Đ/S · 10 BT thừa kế", href: "quiz-phap-luat-dai-cuong/", priceKey: "quiz_pldc", keywords: "pldc phap luat dai cuong thua ke di chuc blds 644 qppl qhpl ket hon toi pham" },
    { id: "quiz-tlhdc", cat: "uni", icon: "🧠", title: "Tâm lý học đại cương", meta: "274 TN · 16 TL · 6 sơ đồ", href: "quiz-tam-ly-hoc-dai-cuong/", priceKey: "quiz_tlhdc", keywords: "tlhdc tam ly dai cuong nguyen quang uan ky xao thoi quen" },
    { id: "quiz-triet", cat: "uni", icon: "📕", title: "Triết học Mác – Lênin", meta: "749 TN · 29 TL · 6 sơ đồ", href: "quiz-triet-hoc/", priceKey: "quiz_triet", keywords: "triet mac lenin llnl1105 duy vat bien chung" },
    { id: "quiz-qth", cat: "uni", icon: "📊", title: "Quản trị học", meta: "1.050 TN · 7 chương · 7 sơ đồ", href: "quiz-quan-tri-hoc/", priceKey: "quiz_qth", keywords: "qth quan tri hoach dinh to chuc lanh dao kiem soat" },
    { id: "quiz-ktcb", cat: "uni", icon: "📑", title: "Kiểm toán căn bản", meta: "382 TN · 28 Đ/S · 24 BCTC", href: "quiz-kiem-toan/", priceKey: "quiz_ktcb", keywords: "ktcb kiem toan bctc rui ro bang chung chuan muc" },
    { id: "quiz-ctdl", cat: "uni", icon: "💻", title: "Cấu trúc Dữ liệu & Giải thuật", meta: "225 TN · Code C/C++ · 5 sơ đồ", href: "quiz-ctdl-gt/", priceKey: "quiz_ctdl", keywords: "ctdl giai thuat c++ stack queue bst kruskal do thi dslk" },
    { id: "quiz-csvh", cat: "tourism", icon: "🏛️", title: "Cơ sở Văn hóa Việt Nam", meta: "1.180 TN · 8 TL · 9 Mind Map", href: "quiz-co-so-van-hoa/", priceKey: "quiz_csvh", keywords: "csvh van hoa viet nam am duong ngu hanh lang xa am thuc cham" },
    { id: "quiz-tlgt", cat: "tourism", icon: "🎭", title: "Tâm lý & Giao tiếp Du lịch", meta: "18 TL · 6 tình huống · 6 sơ đồ", href: "quiz-tam-ly-giao-tiep/", priceKey: "quiz_tlgt", keywords: "tlgt giao tiep du lich cay dinh 7c smart kiss thuyet trinh" },
    { id: "quiz-ktdl", cat: "tourism", icon: "📘", title: "Kinh tế Du lịch", meta: "150 TN · 6 chương", href: "quiz-kinh-te-du-lich/", priceKey: "quiz_ktdl", keywords: "ktdl kinh te du lich combo" },
    { id: "quiz-dldl", cat: "tourism", icon: "🗺", title: "Địa lý Du lịch VN", meta: "135 TN · 34 tỉnh 2025", href: "quiz-dia-ly-du-lich/", priceKey: "quiz_dldl", keywords: "dldl dia ly du lich 34 tinh sap nhap unesco" },
    { id: "toeic-300", cat: "eng", icon: "🎯", title: "Lộ trình TOEIC 0–300+", meta: "40 chủ đề · Đề thi chuẩn IIG", href: "toeic-300/", priceKey: "toeic_300", keywords: "toeic iig 100 cau mat goc tu vung" },
    { id: "ielts-listening", cat: "eng", icon: "🎧", title: "IELTS Listening Actual Tests (10 đề)", meta: "Chuẩn TA3 (20 câu) & Full 40 · 10/10 Bản đồ SVG", href: "ielts-listening/", priceKey: "ielts_listening", keywords: "ielts listening cambridge ta3 english 3 10 de 40 mp3 band map" },
    { id: "listening-tests", cat: "eng", icon: "🎧", title: "Listening A1–C2", meta: "40+ đề chuẩn CEFR · 1.070 câu", href: "listening-tests/", priceKey: "listening_vip", keywords: "listening nghe ket pet fce cefr a1 a2 b1 b2 c1 c2" },
    { id: "speaking-ta12", cat: "eng", icon: "🗣", title: "Speaking TA 1–2", meta: "48 chủ đề · 30 giao tiếp", href: "speaking-ta-12/", priceKey: "speaking_ta12", keywords: "speaking noi ta1 ta2 a2 flashcard" },
    { id: "speaking-ta34", cat: "eng", icon: "🎙", title: "Speaking TA 3–4", meta: "50 đề Test 1–50", href: "speaking-ta-34/", priceKey: "speaking_ta34", keywords: "speaking noi ta3 ta4 cue card" },
    { id: "lk-prov2025", cat: "lookup", icon: "🗺", title: "Tra cứu 34 tỉnh/TP sáp nhập 2025", meta: "Bảng tỉnh cũ → mới & 11 tỉnh giữ nguyên", href: "quiz-dia-ly-du-lich/?lookup=provinces2025", keywords: "34 tinh sap nhap tinh cu tinh moi dia ly 2025" },
    { id: "lk-csvh-4h", cat: "lookup", icon: "⚡", title: "Lộ trình 4 tiếng chinh phục CSVH", meta: "4 chặng × 60p · Bấm giờ & checklist", href: "quiz-co-so-van-hoa/?tab=roadmap4h", keywords: "lo trinh 4 tieng 4h cap toc csvh" },
    { id: "lk-csvh-mm", cat: "lookup", icon: "🧠", title: "9 Mind Map Cơ sở Văn hóa VN", meta: "1 bản tổng hợp & 8 chủ đề vẽ tay", href: "quiz-co-so-van-hoa/?tab=mindmaps", keywords: "mind map so do tu duy csvh" },
    { id: "lk-csvh-prov", cat: "lookup", icon: "📜", title: "50 Tục ngữ – Ca dao dẫn chứng CSVH", meta: "Ví dụ thực tiễn cho bài tự luận", href: "quiz-co-so-van-hoa/?tab=study&ch=proverbs", keywords: "tuc ngu ca dao dan chung csvh" },
    { id: "lk-csvh-deep", cat: "lookup", icon: "📌", title: "5 Chuyên đề phân tích sâu CSVH", meta: "Làng xã, Tín ngưỡng, Chăm, Ẩm thực", href: "quiz-co-so-van-hoa/?tab=study&ch=deep", keywords: "chuyen de sau lang xa tin nguong cham am thuc csvh" },
    { id: "ket-play", cat: "games", icon: "🎮", title: "KET Play", meta: "3.698 từ · 6 chế độ", href: "ket-play/", keywords: "game ket play fast english spelling bee" },
    { id: "ket-fire", cat: "games", icon: "🪂", title: "KET FIRE", meta: "PvP Online 2–8 người", href: "ket-fire/", keywords: "game ket fire pvp battle royale" },
    { id: "ket-krunker", cat: "games", icon: "🧱", title: "KRUNKER.KET", meta: "3D FPS · 100 súng", href: "ket-krunker/", keywords: "game krunker 3d fps sung" }
  ];

  function normalizeVi(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .trim();
  }

  function resolveRootPrefix() {
    try {
      var sc = document.querySelector('script[src*="theme-toggle.js"]');
      if (sc) {
        var src = sc.getAttribute("src") || "";
        if (src.indexOf("../shared/") === 0) return "../";
        if (src.indexOf("./shared/") === 0) return "./";
      }
      var segs = String(location.pathname || "/").split("/").filter(Boolean);
      var last = segs[segs.length - 1] || "";
      if (segs.length === 0) return "./";
      if (segs.length === 1 && /\.html?$/i.test(last)) return "./";
      return "../";
    } catch (_e) {
      return "./";
    }
  }

  function getCurrentPageId() {
    try { return String(document.documentElement.getAttribute("data-ka-page") || "").trim(); } catch (_e) { return ""; }
  }

  function readRecentPages() {
    try {
      var arr = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (x) { return x && typeof x.id === "string" && !EXCLUDED_RECENT[x.id]; }).slice(0, 5);
    } catch (_e) {
      return [];
    }
  }

  function recordCurrentPageVisit() {
    var pid = getCurrentPageId();
    if (!pid || EXCLUDED_RECENT[pid]) return;
    var exists = QUICK_NAV_ITEMS.some(function (it) { return it.id === pid; });
    if (!exists) return;
    try {
      var list = readRecentPages().filter(function (x) { return x.id !== pid; });
      list.unshift({ id: pid, ts: Date.now() });
      localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 5)));
    } catch (_e) {}
  }

  function getRecentItems() {
    var prefix = resolveRootPrefix();
    return readRecentPages().map(function (r) {
      var item = QUICK_NAV_ITEMS.find(function (it) { return it.id === r.id; });
      if (!item) return null;
      return Object.assign({}, item, { fullHref: prefix + item.href, ts: r.ts });
    }).filter(Boolean);
  }

  function buildQuickNavTrigger() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lms-qnav-trigger";
    btn.setAttribute("data-lms-qnav-open", "1");
    btn.setAttribute("aria-label", "Tra cứu nhanh môn học (Ctrl+K)");
    btn.setAttribute("title", "Tra cứu nhanh & chuyển môn (Ctrl+K hoặc /)");

    var ico = document.createTextNode("🔍");
    var lbl = document.createElement("span");
    lbl.className = "lms-qnav-lbl";
    lbl.textContent = "Tra cứu";
    var kbd = document.createElement("kbd");
    kbd.textContent = "Ctrl+K";

    btn.appendChild(ico);
    btn.appendChild(lbl);
    btn.appendChild(kbd);
    return btn;
  }

  var _qnavCat = "all";
  var _qnavActiveIdx = 0;
  var _qnavBound = false;

  function formatItemPrice(priceKey) {
    if (!priceKey || !window.LMSCoursePrices) return "";
    try {
      var v = window.LMSCoursePrices.get(priceKey);
      return window.LMSCoursePrices.formatShort ? window.LMSCoursePrices.formatShort(v) : (Math.round(v / 1000) + "k");
    } catch (_e) {
      return "";
    }
  }

  function ensureQuickNavModal() {
    var existing = document.getElementById("lms-quick-nav-modal");
    if (existing) return existing;

    var ov = document.createElement("div");
    ov.id = "lms-quick-nav-modal";
    ov.className = "lms-qnav-overlay hidden";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", "Tra cứu nhanh LMS Của NDT");

    var dlg = document.createElement("div");
    dlg.className = "lms-qnav-dialog";

    var head = document.createElement("div");
    head.className = "lms-qnav-head";
    var inp = document.createElement("input");
    inp.type = "search";
    inp.id = "lms-qnav-input";
    inp.className = "lms-qnav-input";
    inp.placeholder = "Tìm môn học, 34 tỉnh, Mind Map, lộ trình, CTDL...";
    inp.setAttribute("aria-label", "Từ khóa tra cứu nhanh");
    var clsBtn = document.createElement("button");
    clsBtn.type = "button";
    clsBtn.className = "lms-qnav-close";
    clsBtn.id = "lms-qnav-close";
    clsBtn.textContent = "✕ Đóng";
    head.appendChild(inp);
    head.appendChild(clsBtn);

    var cats = document.createElement("div");
    cats.className = "lms-qnav-cats";
    cats.id = "lms-qnav-cats";
    QNAV_CATS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lms-qnav-cat" + (c.id === "all" ? " active" : "");
      b.setAttribute("data-qnav-cat", c.id);
      b.textContent = c.label;
      cats.appendChild(b);
    });

    var body = document.createElement("div");
    body.className = "lms-qnav-body";
    body.id = "lms-qnav-body";

    var foot = document.createElement("div");
    foot.className = "lms-qnav-foot";
    foot.innerHTML = "<span>↑↓ chọn · Enter mở · Esc đóng</span><span>Mở nhanh bằng Ctrl+K hoặc /</span>";

    dlg.appendChild(head);
    dlg.appendChild(cats);
    dlg.appendChild(body);
    dlg.appendChild(foot);
    ov.appendChild(dlg);
    document.body.appendChild(ov);

    ov.addEventListener("click", function (e) { if (e.target === ov) closeQuickNav(); });
    clsBtn.addEventListener("click", closeQuickNav);
    cats.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-qnav-cat]") : null;
      if (!btn) return;
      _qnavCat = btn.getAttribute("data-qnav-cat") || "all";
      _qnavActiveIdx = 0;
      cats.querySelectorAll("[data-qnav-cat]").forEach(function (x) {
        x.classList.toggle("active", x === btn);
      });
      renderQuickNavList();
      inp.focus();
    });
    inp.addEventListener("input", function () {
      _qnavActiveIdx = 0;
      renderQuickNavList();
    });
    inp.addEventListener("keydown", function (e) {
      var links = Array.from(body.querySelectorAll("a.lms-qnav-item"));
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (links.length) { _qnavActiveIdx = (_qnavActiveIdx + 1) % links.length; syncActiveLink(links); }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (links.length) { _qnavActiveIdx = (_qnavActiveIdx - 1 + links.length) % links.length; syncActiveLink(links); }
      } else if (e.key === "Enter" && links.length) {
        e.preventDefault();
        var target = links[_qnavActiveIdx] || links[0];
        if (target) {
          var href = target.getAttribute("href");
          closeQuickNav();
          if (href) location.href = href;
        }
      }
    });
    return ov;
  }

  function syncActiveLink(links) {
    links.forEach(function (el, idx) {
      var isAct = idx === _qnavActiveIdx;
      el.classList.toggle("active", isAct);
      if (isAct && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
    });
  }

  function buildQuickNavRow(it, curPid, prefix) {
    var a = document.createElement("a");
    a.className = "lms-qnav-item";
    a.href = prefix + it.href;
    a.setAttribute("data-qnav-id", it.id);

    var ico = document.createElement("span");
    ico.className = "lms-qnav-ico";
    ico.setAttribute("aria-hidden", "true");
    ico.textContent = it.icon;

    var main = document.createElement("span");
    main.className = "lms-qnav-main";
    var ttl = document.createElement("span");
    ttl.className = "lms-qnav-title";
    ttl.textContent = it.title;
    var meta = document.createElement("span");
    meta.className = "lms-qnav-meta";
    meta.textContent = it.meta || "";
    main.appendChild(ttl);
    main.appendChild(meta);

    a.appendChild(ico);
    a.appendChild(main);

    if (it.id === curPid) {
      var curBadge = document.createElement("span");
      curBadge.className = "lms-qnav-pill cur";
      curBadge.textContent = "Đang mở";
      a.appendChild(curBadge);
    } else if (it.priceKey) {
      var priceTxt = formatItemPrice(it.priceKey);
      if (priceTxt) {
        var pb = document.createElement("span");
        pb.className = "lms-qnav-pill";
        pb.textContent = priceTxt;
        a.appendChild(pb);
      }
    }
    return a;
  }

  function renderQuickNavList() {
    var body = document.getElementById("lms-qnav-body");
    var inp = document.getElementById("lms-qnav-input");
    if (!body || !inp) return;
    body.innerHTML = "";
    var q = normalizeVi(inp.value);
    var prefix = resolveRootPrefix();
    var curPid = getCurrentPageId();

    if (!q && _qnavCat === "all") {
      var recents = getRecentItems();
      if (recents.length) {
        var rLbl = document.createElement("div");
        rLbl.className = "lms-qnav-sec-lbl";
        rLbl.textContent = "⚡ Học gần đây";
        body.appendChild(rLbl);
        recents.forEach(function (it) { body.appendChild(buildQuickNavRow(it, curPid, prefix)); });
      }
    }

    var matches = QUICK_NAV_ITEMS.filter(function (it) {
      if (_qnavCat !== "all" && it.cat !== _qnavCat) return false;
      if (!q) return true;
      var hay = normalizeVi([it.title, it.meta, it.keywords, it.id].join(" "));
      return q.split(/\s+/).every(function (tok) { return hay.indexOf(tok) >= 0; });
    });

    var secLbl = document.createElement("div");
    secLbl.className = "lms-qnav-sec-lbl";
    secLbl.textContent = q ? ("Kết quả (" + matches.length + ")") : (_qnavCat === "all" ? "Tất cả môn học & tra cứu (" + matches.length + ")" : "Danh mục (" + matches.length + ")");
    body.appendChild(secLbl);

    if (!matches.length) {
      var emp = document.createElement("div");
      emp.className = "lms-qnav-empty";
      emp.textContent = "Không tìm thấy mục nào khớp \"" + inp.value.trim() + "\". Thử gõ: triet, csvh, 34 tinh, toeic, ctdl...";
      body.appendChild(emp);
      return;
    }

    matches.forEach(function (it) { body.appendChild(buildQuickNavRow(it, curPid, prefix)); });
    var allLinks = Array.from(body.querySelectorAll("a.lms-qnav-item"));
    if (_qnavActiveIdx >= allLinks.length) _qnavActiveIdx = 0;
    syncActiveLink(allLinks);
  }

  function openQuickNav() {
    var ov = ensureQuickNavModal();
    ov.classList.remove("hidden");
    _qnavActiveIdx = 0;
    renderQuickNavList();
    var inp = document.getElementById("lms-qnav-input");
    if (inp) {
      setTimeout(function () { try { inp.focus(); inp.select(); } catch (_e) {} }, 20);
    }
  }

  function closeQuickNav() {
    var ov = document.getElementById("lms-quick-nav-modal");
    if (ov) ov.classList.add("hidden");
  }

  function toggleQuickNav() {
    var ov = document.getElementById("lms-quick-nav-modal");
    if (ov && !ov.classList.contains("hidden")) closeQuickNav();
    else openQuickNav();
  }

  function bindQuickNavDelegation() {
    if (_qnavBound) return;
    _qnavBound = true;
    document.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-lms-qnav-open]") : null;
      if (!btn) return;
      e.preventDefault();
      openQuickNav();
    });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && String(e.key || "").toLowerCase() === "k") {
        e.preventDefault();
        toggleQuickNav();
        return;
      }
      if (e.key === "Escape") {
        var ov = document.getElementById("lms-quick-nav-modal");
        if (ov && !ov.classList.contains("hidden")) {
          e.preventDefault();
          closeQuickNav();
        }
        return;
      }
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var t = e.target;
        var tag = t && t.tagName ? t.tagName.toUpperCase() : "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
        e.preventDefault();
        openQuickNav();
      }
    });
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
      syncDynamicFavicon(t);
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
    applyAccent(readAccent());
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

  var _themeClickBound = false;
  function bindThemeDelegation() {
    if (_themeClickBound) return;
    _themeClickBound = true;
    document.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-lms-theme-toggle]") : null;
      if (!btn) return;
      toggleTheme();
    });
  }

  // Apply immediately on parse to avoid FOUC
  applyAccent(readAccent());
  applyTheme(readTheme());
  applyFontScale(readFontScale());
  bindThemeDelegation();
  bindAccentDelegation();
  bindFontDelegation();
  bindQuickNavDelegation();
  bindFaviconObserver();
  recordCurrentPageVisit();

  var _uxInit = false;
  function initReadingUtilities() {
    if (_uxInit) return;
    if (document.documentElement.getAttribute("data-lms-editorial") !== "1") return;
    if (!document.body) return;
    _uxInit = true;

    var bar = document.getElementById("lms-scroll-progress");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "lms-scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }

    var topBtn = document.getElementById("lms-back-to-top");
    if (!topBtn) {
      topBtn = document.createElement("button");
      topBtn.type = "button";
      topBtn.id = "lms-back-to-top";
      topBtn.setAttribute("aria-label", "Cuộn lên đầu trang");
      topBtn.setAttribute("title", "Lên đầu trang");
      topBtn.textContent = "↑";
      topBtn.addEventListener("click", function () {
        try {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (_e) {
          window.scrollTo(0, 0);
        }
      });
      document.body.appendChild(topBtn);
    }

    var ticking = false;
    function updateScrollUi() {
      ticking = false;
      var sy = window.scrollY || document.documentElement.scrollTop || 0;
      var docH = Math.max(document.documentElement.scrollHeight || 0, document.body.scrollHeight || 0);
      var maxScroll = Math.max(0, docH - window.innerHeight);
      var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, sy / maxScroll)) : 0;
      bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      bar.classList.toggle("is-visible", maxScroll > 180 && sy > 24);
      topBtn.classList.toggle("show", sy > 420);
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        if (window.requestAnimationFrame) window.requestAnimationFrame(updateScrollUi);
        else setTimeout(updateScrollUi, 16);
      }
    }, { passive: true });
    window.addEventListener("resize", updateScrollUi, { passive: true });
    updateScrollUi();
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncAll();
    recordCurrentPageVisit();
    initReadingUtilities();
  });

  window.addEventListener("load", function () {
    syncDynamicFavicon(readTheme());
  });

  window.LMSTheme = {
    get: readTheme,
    set: setTheme,
    toggle: toggleTheme,
    sync: syncAll,
    syncButtons: syncAll,
    syncFavicon: syncDynamicFavicon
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

  window.LMSAccent = {
    get: readAccent,
    set: setAccent,
    normalize: normalizeAccent,
    getPreset: getAccentPreset,
    list: function () { return ACCENT_PRESETS.slice(); },
    presets: ACCENT_PRESETS
  };

  window.LMSQuickNav = {
    open: openQuickNav,
    close: closeQuickNav,
    toggle: toggleQuickNav,
    getRecent: getRecentItems,
    items: QUICK_NAV_ITEMS.slice(),
    normalizeVi: normalizeVi
  };
})();
