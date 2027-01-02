/*
 * LMS Của NDT — Dynamic Course Pricing Registry (Single Source of Truth)
 * Reads/caches Firestore `config/payment.coursePrices` (and legacy `config/payment.amount` for listening_vip).
 * Zero Firestore Rules changes needed (config/payment is already auth-read & admin-write).
 */
(function () {
  "use strict";

  var STORAGE_KEY = "lms_course_prices_v1";
  var MIN_PRICE = 1000;
  var MAX_PRICE = 500000;

  var CATALOG = [
    { key: "toeic_300", icon: "🎯", name: "Lộ trình TOEIC 0–300+", short: "TOEIC 0–300+", cls: "toeic", defaultPrice: 60000, scopeKey: "toeic300", category: "Tiếng Anh & TOEIC" },
    { key: "ielts_listening", icon: "🎧", name: "IELTS Listening Actual Tests (10 đề)", short: "IELTS Listening", cls: "ielts", defaultPrice: 60000, scopeKey: "ielts_listening", category: "Tiếng Anh & TOEIC" },
    { key: "quiz_csvh", icon: "🏛️", name: "Cơ sở Văn hóa Việt Nam", short: "Cơ sở VH VN", cls: "csvh", defaultPrice: 35000, scopeKey: "csvh", category: "Du lịch & Văn hóa" },
    { key: "quiz_ktcb", icon: "📑", name: "Kiểm toán căn bản", short: "Kiểm toán CB", cls: "ktcb", defaultPrice: 30000, scopeKey: "ktcb", category: "Kinh tế, Triết & CNTT" },
    { key: "quiz_qth", icon: "📊", name: "Quản trị học", short: "Quản trị học", cls: "qth", defaultPrice: 25000, scopeKey: "qth", category: "Kinh tế, Triết & CNTT" },
    { key: "quiz_tlgt", icon: "🎭", name: "Tâm lý & Nghệ thuật giao tiếp DL", short: "Tâm lý & GT DL", cls: "tlgt", defaultPrice: 25000, scopeKey: "tlgt", category: "Du lịch & Văn hóa" },
    { key: "quiz_tlhdc", icon: "🧠", name: "Tâm lý học đại cương", short: "Tâm lý học ĐC", cls: "tlhdc", defaultPrice: 25000, scopeKey: "tlhdc", category: "Kinh tế, Triết & CNTT" },
    { key: "quiz_pldc", icon: "⚖️", name: "Pháp luật đại cương", short: "Pháp luật ĐC", cls: "pldc", defaultPrice: 25000, scopeKey: "pldc", category: "Kinh tế, Triết & CNTT" },
    { key: "quiz_ctdl", icon: "💻", name: "Cấu trúc Dữ liệu & Giải thuật", short: "CTDL&GT", cls: "ctdl", defaultPrice: 20000, scopeKey: "ctdl", category: "Kinh tế, Triết & CNTT" },
    { key: "quiz_triet", icon: "📕", name: "Triết học Mác – Lênin", short: "Triết học MLN", cls: "triet", defaultPrice: 20000, scopeKey: "triet", category: "Kinh tế, Triết & CNTT" },
    { key: "listening_vip", icon: "🎧", name: "Listening A1–C2 (40+ đề)", short: "Listening VIP", cls: "vip", defaultPrice: 20000, scopeKey: "listening", category: "Tiếng Anh & TOEIC" },
    { key: "quiz_ktdl", icon: "📘", name: "Kinh tế Du lịch", short: "Kinh tế DL", cls: "ktdl", defaultPrice: 10000, scopeKey: "ktdl", category: "Du lịch & Văn hóa" },
    { key: "quiz_dldl", icon: "🗺", name: "Địa lý Du lịch VN", short: "Địa lý DL", cls: "dldl", defaultPrice: 10000, scopeKey: "dldl", category: "Du lịch & Văn hóa" },
    { key: "quiz_tourism_combo", icon: "🔥", name: "Combo 2 môn Du lịch (KTDL + ĐLDL)", short: "Combo 2 môn DL", cls: "combo", defaultPrice: 15000, scopeKey: "tourism_combo", category: "Combo tiết kiệm" },
    { key: "speaking_ta12", icon: "🗣", name: "Speaking Tiếng Anh 1–2", short: "Speaking TA 1–2", cls: "sp12", defaultPrice: 10000, scopeKey: "ta12", category: "Tiếng Anh & TOEIC" },
    { key: "speaking_ta34", icon: "🎙", name: "Speaking Tiếng Anh 3–4", short: "Speaking TA 3–4", cls: "sp34", defaultPrice: 10000, scopeKey: "ta34", category: "Tiếng Anh & TOEIC" },
    { key: "speaking_ta_combo", icon: "🔥", name: "Combo Speaking TA 1–4", short: "Combo Speaking 1–4", cls: "combo", defaultPrice: 15000, scopeKey: "speaking_combo", category: "Combo tiết kiệm" },
    { key: "combo_all_vip", icon: "👑", name: "Combo VIP Trọn Bộ (Toàn web)", short: "Combo VIP Full", cls: "combo", defaultPrice: 99000, scopeKey: "all", category: "Combo tiết kiệm" },
    { key: "group_class_pack", icon: "👥", name: "Gói Nhóm 3–5 Bạn (VIP Toàn web)", short: "Gói Nhóm 3–5 bạn", cls: "combo", defaultPrice: 199000, scopeKey: "all", category: "Combo tiết kiệm" }
  ];

  var BY_KEY = Object.create(null);
  CATALOG.forEach(function (item) { BY_KEY[item.key] = item; });

  var _overrides = {};
  var _listeners = [];
  var _refreshPromise = null;

  function normalizePrice(raw) {
    if (raw === null || raw === undefined || raw === "") return null;
    var n = Math.round(Number(raw));
    if (!isFinite(n) || n < MIN_PRICE || n > MAX_PRICE) return null;
    return n;
  }

  function sanitizeMap(rawMap) {
    var out = {};
    if (!rawMap || typeof rawMap !== "object") return out;
    CATALOG.forEach(function (item) {
      if (Object.prototype.hasOwnProperty.call(rawMap, item.key)) {
        var v = normalizePrice(rawMap[item.key]);
        if (v !== null) out[item.key] = v;
      }
    });
    return out;
  }

  function loadCache() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw && typeof raw === "object") {
        _overrides = sanitizeMap(raw);
      }
    } catch (_e) {
      _overrides = {};
    }
  }

  function saveCache(map) {
    try {
      var clean = sanitizeMap(map);
      if (Object.keys(clean).length) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_e) {}
  }

  function getDefault(key) {
    var it = BY_KEY[key];
    return it ? it.defaultPrice : 20000;
  }

  function get(key, fallback) {
    if (Object.prototype.hasOwnProperty.call(_overrides, key)) {
      var ov = normalizePrice(_overrides[key]);
      if (ov !== null) return ov;
    }
    var it = BY_KEY[key];
    if (it) return it.defaultPrice;
    var fb = normalizePrice(fallback);
    return fb !== null ? fb : 20000;
  }

  function getAll() {
    var out = {};
    CATALOG.forEach(function (item) { out[item.key] = get(item.key); });
    return out;
  }

  function getCatalog() {
    return CATALOG.map(function (item) { return Object.assign({}, item); });
  }

  function formatVnd(n) {
    return Math.round(Number(n) || 0).toLocaleString("vi-VN") + "đ";
  }

  function formatShort(n) {
    var v = Math.round(Number(n) || 0);
    if (v >= 1000 && v % 1000 === 0) return (v / 1000) + "k";
    return formatVnd(v);
  }

  function formatShortUpper(n) {
    return formatShort(n).toUpperCase();
  }

  function emit() {
    _listeners.forEach(function (fn) {
      try { fn(getAll()); } catch (_e) {}
    });
  }

  function onChange(fn) {
    if (typeof fn === "function") _listeners.push(fn);
  }

  function applyDom(root) {
    var scope = root || document;
    if (!scope || typeof scope.querySelectorAll !== "function") return;
    var nodes = scope.querySelectorAll("[data-price-key]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-price-key");
      if (!key) continue;
      var fmt = el.getAttribute("data-price-fmt") || "vnd";
      var val = get(key);
      var txt = fmt === "short" ? formatShort(val)
        : fmt === "short-upper" ? formatShortUpper(val)
        : fmt === "paren-short" ? ("(" + formatShort(val) + ")")
        : formatVnd(val);
      if (el.textContent !== txt) el.textContent = txt;
    }
  }

  function applyPaymentConfig(payDoc, opts) {
    if (!payDoc || typeof payDoc !== "object") return getAll();
    var next = sanitizeMap(payDoc.coursePrices);
    var hasExplicitListening = Boolean(
      payDoc.coursePrices &&
      typeof payDoc.coursePrices === "object" &&
      payDoc.coursePrices.listening_vip != null &&
      normalizePrice(payDoc.coursePrices.listening_vip) !== null
    );
    if (!hasExplicitListening) {
      var legacyAmt = normalizePrice(payDoc.amount);
      if (legacyAmt !== null) next.listening_vip = legacyAmt;
    }
    _overrides = next;
    if (!(opts && opts.persist === false)) saveCache(next);
    applyDom(document);
    emit();
    return getAll();
  }

  function resetCache() {
    _overrides = {};
    try { localStorage.removeItem(STORAGE_KEY); } catch (_e) {}
    applyDom(document);
    emit();
  }

  function refresh(opts) {
    var auth = window.KETAuth;
    if (!auth || !auth._fb || !auth._fb.fsMod || !auth._fb.db) {
      return Promise.resolve(getAll());
    }
    var force = Boolean(opts && opts.force);
    if (!force && _refreshPromise) return _refreshPromise;
    var readP = typeof auth.getPaymentConfig === "function"
      ? auth.getPaymentConfig({ force: force })
      : auth._fb.fsMod.getDoc(auth._fb.fsMod.doc(auth._fb.db, "config", "payment")).then(function (snap) {
          return (snap && snap.exists && snap.exists()) ? { exists: true, data: snap.data() || {} } : { exists: false, data: {} };
        });
    _refreshPromise = readP.then(function (res) {
      if (res && res.exists) return applyPaymentConfig(res.data || {});
      return getAll();
    }).catch(function () {
      return getAll();
    }).then(function (res) {
      _refreshPromise = null;
      return res;
    });
    return _refreshPromise;
  }

  loadCache();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { applyDom(document); });
  } else {
    applyDom(document);
  }
  document.addEventListener("ket-auth-ready", function () { refresh(); });

  window.LMSCoursePrices = {
    STORAGE_KEY: STORAGE_KEY,
    MIN_PRICE: MIN_PRICE,
    MAX_PRICE: MAX_PRICE,
    normalizePrice: normalizePrice,
    sanitizeMap: sanitizeMap,
    get: get,
    getDefault: getDefault,
    getAll: getAll,
    getCatalog: getCatalog,
    formatVnd: formatVnd,
    formatShort: formatShort,
    formatShortUpper: formatShortUpper,
    applyPaymentConfig: applyPaymentConfig,
    resetCache: resetCache,
    applyDom: applyDom,
    refresh: refresh,
    onChange: onChange
  };
})();
