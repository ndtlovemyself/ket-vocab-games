/*
 * A2 & KET Vocab Games — Mandatory Google Sign-In Gate, Firestore Study Sync
 * and Live Visitor Analytics (Firebase Spark Plan 0đ).
 *
 * Classic script (safe on file://). Dynamically imports Firebase Modular ESM
 * only when window.KET_FIREBASE_CONFIG has real values (not PASTE_*).
 */
(function () {
  "use strict";

  var STORAGE_KEYS = [
    "ket_play_v1_state",
    "ket_fire_br_v1",
    "ket_krunker_v1",
    "ket_listening_v1",
    "ket_quiz_ktdl_v1",
    "ket_quiz_dldl_v1",
    "ket_speaking_ta12_v1",
    "ket_speaking_ta34_v1",
    "lms_csvh_2026_v1",
    "lms_toeic300_v1",
    "lms_ielts_listening_v1",
    "lms_qth_v1",
    "lms_ktcb_v1",
    "lms_ctdl_v1",
    "lms_triet_v1",
    "lms_tlgt_v1",
    "lms_tlhdc_v1",
    "lms_pldc_v1",
    "lms_priv_ctcn2_v1",
    "lms_study_activity_v1",
    "ket_referral_v1"
  ];
  var STUDY_PROGRESS_KEYS = [
    "ket_play_v1_state",
    "ket_fire_br_v1",
    "ket_krunker_v1",
    "ket_listening_v1",
    "ket_quiz_ktdl_v1",
    "ket_quiz_dldl_v1",
    "ket_speaking_ta12_v1",
    "ket_speaking_ta34_v1",
    "lms_csvh_2026_v1",
    "lms_toeic300_v1",
    "lms_ielts_listening_v1",
    "lms_qth_v1",
    "lms_ktcb_v1",
    "lms_ctdl_v1",
    "lms_triet_v1",
    "lms_tlgt_v1",
    "lms_tlhdc_v1",
    "lms_pldc_v1",
    "lms_priv_ctcn2_v1"
  ];
  var ACTIVITY_KEY = "lms_study_activity_v1";
  var CAPTURE_LOG_KEY = "lms_capture_log_v1";
  var PROFILE_KEY = "lms_user_profile_v1";
  var DEMO_ACCOUNTS_KEY = "lms_demo_nick_accounts_v1";
  var DEMO_SESSION_KEY = "lms_demo_nick_session_v1";
  var AUTH_RL_KEY = "lms_auth_rl_v1";
  var FS_CB_KEY = "lms_fs_cb_until_v1";
  var NICK_DOMAIN = "@nick.lmsndt.local";
  var RESERVED_NICKS = ["admin", "root", "support", "system", "lmsndt", "administrator", "mod", "owner", "ctv", "staff"];
  var AVATAR_PRESETS = [
    { id: "ndt", label: "NDT", emoji: "🎓", bg1: "#9B1C2C", bg2: "#C92A3E" },
    { id: "scholar", label: "Chăm học", emoji: "📚", bg1: "#1D4ED8", bg2: "#3B82F6" },
    { id: "owl", label: "Cú đêm", emoji: "🦉", bg1: "#4338CA", bg2: "#6366F1" },
    { id: "cat", label: "Mèo", emoji: "🐱", bg1: "#BE185D", bg2: "#EC4899" },
    { id: "shiba", label: "Shiba", emoji: "🐶", bg1: "#B45309", bg2: "#F59E0B" },
    { id: "fox", label: "Cáo", emoji: "🦊", bg1: "#C2410C", bg2: "#F97316" },
    { id: "panda", label: "Gấu trúc", emoji: "🐼", bg1: "#047857", bg2: "#10B981" },
    { id: "lotus", label: "Hoa sen", emoji: "🪷", bg1: "#6D28D9", bg2: "#A78BFA" }
  ];
  var USER_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="8" r="4"/>' +
    '<path d="M4 20c1.8-3.8 5-5.5 8-5.5s6.2 1.7 8 5.5"/>' +
    '</svg>';
  var TOTAL_VOCAB = (window.KET_VOCAB_DATA && Array.isArray(window.KET_VOCAB_DATA.words)) ? window.KET_VOCAB_DATA.words.length : 3698;
  var ACTIVE_UID_KEY = "ket_active_uid";
  var BROWSER_FLAG_KEY = "ket_browser_counted_v1";
  var SETUP_DISMISS_KEY = "ket_setup_pill_dismissed";
  var MAX_NICK_LEN = 16;

  var cfg = window.KET_FIREBASE_CONFIG || {};
  var settings = window.KET_AUTH_SETTINGS || {};
  var firebaseVersion = settings.firebaseVersion || "10.14.1";
  var requireLogin = settings.requireLogin !== false;
  var guestPreviewEnabled = settings.guestPreview !== false;
  var GUEST_PREVIEW_KEY = "lms_guest_preview_v1";
  var GUEST_PREVIEW_SECONDS = Math.max(5, Number(settings.guestPreviewSeconds) || 45);
  var GUEST_PREVIEW_SCROLL_PCT = Math.min(95, Math.max(20, Number(settings.guestPreviewScrollPct) || 60));
  var GUEST_PREVIEW_SCROLL_MIN_SEC = Math.max(0, settings.guestPreviewScrollMinSec !== undefined ? Number(settings.guestPreviewScrollMinSec) : 6);
  var rawSiteName = String(settings.siteName || "").trim();
  var siteName = (!rawSiteName || rawSiteName === "A2 & KET Vocab Games") ? "LMS Của NDT" : rawSiteName;

  var GOOGLE_SVG =
    '<svg viewBox="0 0 48 48" aria-hidden="true">' +
    '<path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.4-.4-3.5z"/>' +
    '<path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>' +
    '<path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>' +
    '<path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>' +
    "</svg>";

  var pageKey = detectPage();
  var configured = isConfigured();
  var gateEl = null;
  var gateKeyHandler = null;
  var prevBodyOverflow = "";
  var guestTickTimer = null;
  var guestScrollHandler = null;
  var guestVisHandler = null;
  var guestGateObserver = null;
  var guestHasScrolled = false;
  var guestLockedReason = "";
  var guestReRendering = false;
  var pillWrapEl = null;
  var syncDotEl = null;
  var syncStatusTextEl = null;
  var currentUser = null;
  var currentCtvStaff = null;
  var lastCtvCheckError = null;
  var fb = null; // { auth, db, authMod, fsMod }
  var fbInitPromise = null;
  var authSettled = false;
  var lastAuthDetail = null;
  var lastAuthError = null;
  var lastRedirectNotice = "";
  var REDIRECT_FLAG_KEY = "ka_redirect_pending_ts";
  var syncTimer = null;
  var syncInFlight = false;
  var syncQueued = false;
  var rawSetItem = Storage.prototype.setItem;
  var storageHooked = false;
  var internalWrite = false;
  var lastSyncedText = "Chưa đồng bộ";
  var lastCaptureSentMs = 0;
  var knownCloudCaptureCount = 0;
  var knownCloudCaptureRecord = 0;
  var knownCloudCaptureShot = 0;
  var knownCloudCapturePrint = 0;
  var knownFirstSeenMs = 0;
  var knownCloudLbDoc = null;
  var knownProfileDirty = false;
  var profileModalEl = null;
  var _lastLbWriteMs = 0;
  var _lastLbWriteSig = "";
  var _lastSyncWriteMs = 0;
  var _lastSyncWriteHash = "";
  var _actionCooldowns = Object.create(null);
  var _bc = null;
  try {
    if (typeof BroadcastChannel === "function") {
      _bc = new BroadcastChannel("lms_ndt_sync_v1");
      _bc.onmessage = function (ev) {
        var msg = ev && ev.data;
        if (!msg || typeof msg !== "object") return;
        if (msg.type === "cb_trip" && Number(msg.until) > Date.now()) {
          try { sessionStorage.setItem(FS_CB_KEY, String(msg.until)); } catch (_e) {}
        } else if (msg.type === "cache_put" && msg.key && msg.entry) {
          _memCache[msg.key] = msg.entry;
        }
      };
    }
  } catch (_e) {}

  function _bcPost(payload) {
    try { if (_bc) _bc.postMessage(payload); } catch (_e) {}
  }

  // ===== DoS & Quota Circuit-Breaker Shield =====
  function readAuthRl() {
    var l = null, s = null;
    try { l = JSON.parse(localStorage.getItem(AUTH_RL_KEY) || "null"); } catch (_e) {}
    try { s = JSON.parse(sessionStorage.getItem(AUTH_RL_KEY) || "null"); } catch (_e) {}
    l = l && typeof l === "object" ? l : {};
    s = s && typeof s === "object" ? s : {};
    var now = Date.now();
    var fails = Array.isArray(l.fails) ? l.fails : [];
    if (Array.isArray(s.fails) && s.fails.length > fails.length) fails = s.fails;
    fails = fails.filter(function (t) { return Number(t) > now - 15 * 60 * 1000; });
    var signups = Array.isArray(l.signups) ? l.signups : [];
    if (Array.isArray(s.signups) && s.signups.length > signups.length) signups = s.signups;
    signups = signups.filter(function (t) { return Number(t) > now - 10 * 60 * 1000; });
    var lockUntil = Math.max(Number(l.lockUntil) || 0, Number(s.lockUntil) || 0);
    return { fails: fails, signups: signups, lockUntil: lockUntil };
  }

  function writeAuthRl(obj) {
    var raw = JSON.stringify(obj);
    internalWrite = true;
    try { rawSetItem.call(localStorage, AUTH_RL_KEY, raw); } catch (_e) {}
    finally { internalWrite = false; }
    try { sessionStorage.setItem(AUTH_RL_KEY, raw); } catch (_e) {}
  }

  var LMSDosGuard = {
    isCircuitOpen: function () {
      var until = 0;
      try { until = Math.max(Number(sessionStorage.getItem(FS_CB_KEY) || 0), Number(localStorage.getItem(FS_CB_KEY) || 0)); } catch (_e) {}
      return until > Date.now();
    },
    getCircuitRemainingSec: function () {
      var until = 0;
      try { until = Math.max(Number(sessionStorage.getItem(FS_CB_KEY) || 0), Number(localStorage.getItem(FS_CB_KEY) || 0)); } catch (_e) {}
      return Math.max(0, Math.ceil((until - Date.now()) / 1000));
    },
    tripCircuitBreaker: function (err, durationMs) {
      var txt = String((err && (err.code || err.message || err)) || "");
      var isQuotaErr = /resource-exhausted|quota|429|too-many-requests/i.test(txt);
      if (!isQuotaErr && !durationMs) return false;
      var until = Date.now() + (Number(durationMs) || 5 * 60 * 1000);
      internalWrite = true;
      try { rawSetItem.call(localStorage, FS_CB_KEY, String(until)); } catch (_e) {}
      finally { internalWrite = false; }
      try { sessionStorage.setItem(FS_CB_KEY, String(until)); } catch (_e) {}
      _bcPost({ type: "cb_trip", until: until });
      return true;
    },
    checkAuthLock: function () {
      var rl = readAuthRl();
      var rem = Math.max(0, Math.ceil((rl.lockUntil - Date.now()) / 1000));
      return { locked: rem > 0, retryAfterSec: rem, failCount: rl.fails.length };
    },
    recordAuthFailure: function () {
      var rl = readAuthRl();
      var now = Date.now();
      rl.fails.push(now);
      if (rl.fails.length >= 10) rl.lockUntil = Math.max(rl.lockUntil, now + 900 * 1000);
      else if (rl.fails.length >= 8) rl.lockUntil = Math.max(rl.lockUntil, now + 120 * 1000);
      else if (rl.fails.length >= 5) rl.lockUntil = Math.max(rl.lockUntil, now + 30 * 1000);
      writeAuthRl(rl);
      return { failCount: rl.fails.length, retryAfterSec: Math.max(0, Math.ceil((rl.lockUntil - now) / 1000)) };
    },
    resetAuthFailures: function () {
      var rl = readAuthRl();
      rl.fails = [];
      rl.lockUntil = 0;
      writeAuthRl(rl);
    },
    canSignUp: function () {
      var rl = readAuthRl();
      if (rl.signups.length >= 3) {
        var oldest = Math.min.apply(null, rl.signups);
        return { ok: false, retryAfterSec: Math.max(1, Math.ceil((oldest + 10 * 60 * 1000 - Date.now()) / 1000)) };
      }
      return { ok: true, retryAfterSec: 0 };
    },
    recordSignUp: function () {
      var rl = readAuthRl();
      rl.signups.push(Date.now());
      writeAuthRl(rl);
    },
    checkActionCooldown: function (actionKey, cooldownMs) {
      var k = String(actionKey || "default");
      var ms = Math.max(500, Number(cooldownMs) || 3000);
      var now = Date.now();
      var last = Number(_actionCooldowns[k] || 0);
      if (now - last < ms) {
        return { ok: false, retryAfterSec: Math.max(1, Math.ceil((last + ms - now) / 1000)) };
      }
      _actionCooldowns[k] = now;
      return { ok: true, retryAfterSec: 0 };
    },
    broadcastCache: function (key, entry) {
      _bcPost({ type: "cache_put", key: key, entry: entry });
    },
    _resetAllForTest: function () {
      internalWrite = true;
      try {
        localStorage.removeItem(AUTH_RL_KEY);
        localStorage.removeItem(FS_CB_KEY);
      } catch (_e) {}
      finally { internalWrite = false; }
      try {
        sessionStorage.removeItem(AUTH_RL_KEY);
        sessionStorage.removeItem(FS_CB_KEY);
      } catch (_e) {}
      _actionCooldowns = Object.create(null);
    }
  };
  window.LMSDosGuard = LMSDosGuard;

  function isConfigured() {
    var apiKey = String(cfg.apiKey || "").trim();
    var projectId = String(cfg.projectId || "").trim();
    if (!apiKey || !projectId) return false;
    if (apiKey.indexOf("PASTE_") === 0) return false;
    if (projectId.indexOf("PASTE_") === 0) return false;
    return true;
  }

  function detectPage() {
    var bodyAttr = document.body && document.body.getAttribute("data-ka-page");
    var htmlAttr = document.documentElement && document.documentElement.getAttribute("data-ka-page");
    var attr = bodyAttr || htmlAttr;
    if (attr) return attr;
    var p = (location.pathname || "").toLowerCase();
    if (p.indexOf("admin.html") >= 0) return "admin";
    if (p.indexOf("ctv.html") >= 0) return "ctv";
    if (p.indexOf("payroll.html") >= 0) return "payroll";
    if (p.indexOf("/ket-play") >= 0 || p.indexOf("/web-game") >= 0) return "ket-play";
    if (p.indexOf("/ket-fire") >= 0) return "ket-fire";
    if (p.indexOf("/ket-krunker") >= 0) return "ket-krunker";
    if (p.indexOf("/listening-tests") >= 0) return "listening-tests";
    if (p.indexOf("/quiz-kinh-te-du-lich") >= 0) return "quiz-ktdl";
    if (p.indexOf("/quiz-dia-ly-du-lich") >= 0) return "quiz-dldl";
    if (p.indexOf("/speaking-ta-12") >= 0) return "speaking-ta12";
    if (p.indexOf("/speaking-ta-34") >= 0) return "speaking-ta34";
    if (p.indexOf("/quiz-co-so-van-hoa") >= 0) return "quiz-csvh";
    if (p.indexOf("/quiz-quan-tri-hoc") >= 0) return "quiz-qth";
    if (p.indexOf("/quiz-kiem-toan") >= 0) return "quiz-ktcb";
    if (p.indexOf("/quiz-ctdl-gt") >= 0) return "quiz-ctdl";
    if (p.indexOf("/quiz-triet-hoc") >= 0) return "quiz-triet";
    if (p.indexOf("/quiz-tam-ly-giao-tiep") >= 0) return "quiz-tlgt";
    if (p.indexOf("/quiz-tam-ly-hoc-dai-cuong") >= 0) return "quiz-tlhdc";
    if (p.indexOf("/quiz-phap-luat-dai-cuong") >= 0) return "quiz-pldc";
    if (p.indexOf("/p-ctcn2-8f4a") >= 0) return "priv-ctcn2";
    if (p.indexOf("/toeic-300") >= 0) return "toeic-300";
    if (p.indexOf("/ielts-listening") >= 0) return "ielts-listening";
    return "hub";
  }

  function isPortalPage(k) {
    return k === "admin" || k === "ctv" || k === "payroll";
  }

  function isPrivateCoursePage(k) {
    var bAttr = document.body && document.body.getAttribute("data-ka-private");
    var hAttr = document.documentElement && document.documentElement.getAttribute("data-ka-private");
    if (bAttr === "1" || hAttr === "1") return true;
    return Boolean(k && String(k).indexOf("priv-") === 0);
  }

  function isStudyPreviewPage(k) {
    return Boolean(k && k !== "hub" && !isPortalPage(k) && !isPrivateCoursePage(k));
  }

  function getHomeUrl() {
    if (pageKey === "hub" || isPortalPage(pageKey)) return "./index.html";
    return "../index.html";
  }

  function getAdminUrl() {
    if (pageKey === "hub" || isPortalPage(pageKey)) return "./admin.html";
    return "../admin.html";
  }

  function getCtvUrl() {
    if (pageKey === "hub" || isPortalPage(pageKey)) return "./ctv.html";
    return "../ctv.html";
  }

  function getPayrollUrl() {
    if (pageKey === "hub" || isPortalPage(pageKey)) return "./payroll.html";
    return "../payroll.html";
  }

  function isCtvUser(user) {
    if (!currentCtvStaff || currentCtvStaff.active !== true) return false;
    var u = user || currentUser;
    if (u && u.email) {
      return String(u.email).trim().toLowerCase() === currentCtvStaff.email;
    }
    return true;
  }

  // ===== Central L1 + L2 Firestore Read Cache (Spark 0d Quota Saver) =====
  var CACHE_CFG_PAYMENT_KEY = "lms_cache_cfg_payment_v1";
  var CACHE_CFG_PAYMENT_TTL = 10 * 60 * 1000;
  var CACHE_PROMO_KEY = "lms_cache_promo_codes_v1";
  var CACHE_PROMO_TTL = 15 * 60 * 1000;
  var CACHE_CUSTOM_TESTS_KEY = "lms_cache_custom_tests_v1";
  var CACHE_CUSTOM_TESTS_TTL = 15 * 60 * 1000;
  var CACHE_ENT_TTL = 3 * 60 * 1000;
  var CACHE_CTV_TTL = 10 * 60 * 1000;
  var CACHE_RECONCILE_TTL = 5 * 60 * 1000;

  var _memCache = Object.create(null);
  var _inFlightCache = Object.create(null);

  function _activeFb() {
    return fb || (window.KETAuth && window.KETAuth._fb) || null;
  }

  function _readJsonStorage(store, key) {
    try {
      var raw = store.getItem(key);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === "object" && Number(parsed.ts) > 0) ? parsed : null;
    } catch (_e) { return null; }
  }

  function _writeJsonStorage(store, key, obj) {
    try { store.setItem(key, JSON.stringify(obj)); } catch (_e) {}
  }

  function _removeStorage(store, key) {
    try { store.removeItem(key); } catch (_e) {}
  }

  function _entCacheKey(uid) { return "lms_cache_ent_" + String(uid || "") + "_v1"; }
  function _ctvCacheKey(emailLower) { return "lms_cache_ctv_" + String(emailLower || "") + "_v1"; }
  function _reconcileKey(uid) { return "lms_reconcile_ts_" + String(uid || ""); }
  function _lbSelfKey(uid) { return "lms_lb_self_" + String(uid || "") + "_v1"; }

  function invalidateCache(scope) {
    var sc = String(scope || "all").toLowerCase();
    if (sc === "all" || sc === "payment") {
      delete _memCache[CACHE_CFG_PAYMENT_KEY];
      delete _inFlightCache[CACHE_CFG_PAYMENT_KEY];
      _removeStorage(localStorage, CACHE_CFG_PAYMENT_KEY);
    }
    if (sc === "all" || sc === "promo") {
      delete _memCache[CACHE_PROMO_KEY];
      delete _inFlightCache[CACHE_PROMO_KEY];
      _removeStorage(localStorage, CACHE_PROMO_KEY);
    }
    if (sc === "all" || sc === "custom_tests") {
      delete _memCache[CACHE_CUSTOM_TESTS_KEY];
      delete _inFlightCache[CACHE_CUSTOM_TESTS_KEY];
      _removeStorage(localStorage, CACHE_CUSTOM_TESTS_KEY);
    }
    if (sc === "all" || sc === "user" || sc === "entitlement" || sc === "ctv") {
      Object.keys(_memCache).forEach(function (k) {
        if ((sc === "all" || sc === "user" || sc === "entitlement") && k.indexOf("lms_cache_ent_") === 0) delete _memCache[k];
        if ((sc === "all" || sc === "user" || sc === "ctv") && k.indexOf("lms_cache_ctv_") === 0) delete _memCache[k];
      });
      Object.keys(_inFlightCache).forEach(function (k) {
        if ((sc === "all" || sc === "user" || sc === "entitlement") && k.indexOf("lms_cache_ent_") === 0) delete _inFlightCache[k];
        if ((sc === "all" || sc === "user" || sc === "ctv") && k.indexOf("lms_cache_ctv_") === 0) delete _inFlightCache[k];
      });
      try {
        for (var i = sessionStorage.length - 1; i >= 0; i--) {
          var sk = sessionStorage.key(i) || "";
          if ((sc === "all" || sc === "user" || sc === "entitlement") && sk.indexOf("lms_cache_ent_") === 0) _removeStorage(sessionStorage, sk);
          if ((sc === "all" || sc === "user" || sc === "ctv") && sk.indexOf("lms_cache_ctv_") === 0) _removeStorage(sessionStorage, sk);
          if ((sc === "all" || sc === "user") && (sk.indexOf("lms_reconcile_ts_") === 0 || sk.indexOf("lms_lb_self_") === 0)) _removeStorage(sessionStorage, sk);
        }
      } catch (_e) {}
    }
  }

  function _readCachedEntry(store, key, ttlMs) {
    var now = Date.now();
    var m = _memCache[key];
    if (m && (now - m.ts) < ttlMs) return { fresh: true, entry: m };
    var s = _readJsonStorage(store, key);
    if (s) {
      _memCache[key] = s;
      if ((now - s.ts) < ttlMs) return { fresh: true, entry: s };
      return { fresh: false, entry: s };
    }
    return { fresh: false, entry: m || null };
  }

  function getPaymentConfig(opts) {
    var force = Boolean(opts && opts.force);
    var afb = _activeFb();
    if (!afb || !afb.fsMod || !afb.db) {
      var off = _readCachedEntry(localStorage, CACHE_CFG_PAYMENT_KEY, CACHE_CFG_PAYMENT_TTL);
      if (off.entry && off.entry.payload) return Promise.resolve(off.entry.payload);
      return Promise.resolve({ exists: false, data: {} });
    }
    if (afb.auth && !afb.auth.currentUser) {
      var guestPay = _readCachedEntry(localStorage, CACHE_CFG_PAYMENT_KEY, CACHE_CFG_PAYMENT_TTL);
      if (guestPay.entry && guestPay.entry.payload) return Promise.resolve(guestPay.entry.payload);
      return Promise.resolve({ exists: false, data: {} });
    }
    var cached = _readCachedEntry(localStorage, CACHE_CFG_PAYMENT_KEY, CACHE_CFG_PAYMENT_TTL);
    if (!force && cached.fresh && cached.entry && cached.entry.payload) {
      return Promise.resolve(cached.entry.payload);
    }
    if (LMSDosGuard.isCircuitOpen()) {
      return Promise.resolve((cached.entry && cached.entry.payload) || { exists: false, data: {} });
    }
    if (!force && _inFlightCache[CACHE_CFG_PAYMENT_KEY]) return _inFlightCache[CACHE_CFG_PAYMENT_KEY];
    var p = afb.fsMod.getDoc(afb.fsMod.doc(afb.db, "config", "payment")).then(function (snap) {
      var payload = (snap && snap.exists && snap.exists())
        ? { exists: true, data: snap.data() || {} }
        : { exists: false, data: {} };
      var entry = { ts: Date.now(), payload: payload };
      _memCache[CACHE_CFG_PAYMENT_KEY] = entry;
      _writeJsonStorage(localStorage, CACHE_CFG_PAYMENT_KEY, entry);
      LMSDosGuard.broadcastCache(CACHE_CFG_PAYMENT_KEY, entry);
      return payload;
    }).catch(function (err) {
      LMSDosGuard.tripCircuitBreaker(err);
      if (cached.entry && cached.entry.payload) return cached.entry.payload;
      return { exists: false, data: {} };
    }).then(function (res) {
      delete _inFlightCache[CACHE_CFG_PAYMENT_KEY];
      return res;
    });
    _inFlightCache[CACHE_CFG_PAYMENT_KEY] = p;
    return p;
  }

  function getPromoCodes(opts) {
    var force = Boolean(opts && opts.force);
    var afb = _activeFb();
    if (!afb || !afb.fsMod || !afb.db) {
      var off = _readCachedEntry(localStorage, CACHE_PROMO_KEY, CACHE_PROMO_TTL);
      if (off.entry && Array.isArray(off.entry.list)) return Promise.resolve(off.entry.list);
      return Promise.resolve([]);
    }
    if (afb.auth && !afb.auth.currentUser) {
      var guestPromo = _readCachedEntry(localStorage, CACHE_PROMO_KEY, CACHE_PROMO_TTL);
      if (guestPromo.entry && Array.isArray(guestPromo.entry.list)) return Promise.resolve(guestPromo.entry.list);
      return Promise.resolve([]);
    }
    var cached = _readCachedEntry(localStorage, CACHE_PROMO_KEY, CACHE_PROMO_TTL);
    if (!force && cached.fresh && cached.entry && Array.isArray(cached.entry.list)) {
      return Promise.resolve(cached.entry.list);
    }
    if (LMSDosGuard.isCircuitOpen()) {
      return Promise.resolve((cached.entry && Array.isArray(cached.entry.list)) ? cached.entry.list : []);
    }
    if (!force && _inFlightCache[CACHE_PROMO_KEY]) return _inFlightCache[CACHE_PROMO_KEY];
    var p = afb.fsMod.getDocs(afb.fsMod.collection(afb.db, "promo_codes")).then(function (qs) {
      var list = [];
      if (qs && typeof qs.forEach === "function") {
        qs.forEach(function (ds) {
          var row = ds.data() || {};
          row.id = ds.id;
          list.push(row);
        });
      }
      var entry = { ts: Date.now(), list: list };
      _memCache[CACHE_PROMO_KEY] = entry;
      _writeJsonStorage(localStorage, CACHE_PROMO_KEY, entry);
      LMSDosGuard.broadcastCache(CACHE_PROMO_KEY, entry);
      return list;
    }).catch(function (err) {
      LMSDosGuard.tripCircuitBreaker(err);
      if (cached.entry && Array.isArray(cached.entry.list)) return cached.entry.list;
      return [];
    }).then(function (res) {
      delete _inFlightCache[CACHE_PROMO_KEY];
      return res;
    });
    _inFlightCache[CACHE_PROMO_KEY] = p;
    return p;
  }

  function getCustomTests(opts) {
    var force = Boolean(opts && opts.force);
    var afb = _activeFb();
    if (!afb || !afb.fsMod || !afb.db) {
      var off = _readCachedEntry(localStorage, CACHE_CUSTOM_TESTS_KEY, CACHE_CUSTOM_TESTS_TTL);
      if (off.entry && Array.isArray(off.entry.list)) return Promise.resolve(off.entry.list);
      return Promise.resolve([]);
    }
    if (afb.auth && !afb.auth.currentUser) {
      var guestTests = _readCachedEntry(localStorage, CACHE_CUSTOM_TESTS_KEY, CACHE_CUSTOM_TESTS_TTL);
      if (guestTests.entry && Array.isArray(guestTests.entry.list)) return Promise.resolve(guestTests.entry.list);
      return Promise.resolve([]);
    }
    var cached = _readCachedEntry(localStorage, CACHE_CUSTOM_TESTS_KEY, CACHE_CUSTOM_TESTS_TTL);
    if (!force && cached.fresh && cached.entry && Array.isArray(cached.entry.list)) {
      return Promise.resolve(cached.entry.list);
    }
    if (LMSDosGuard.isCircuitOpen()) {
      return Promise.resolve((cached.entry && Array.isArray(cached.entry.list)) ? cached.entry.list : []);
    }
    if (!force && _inFlightCache[CACHE_CUSTOM_TESTS_KEY]) return _inFlightCache[CACHE_CUSTOM_TESTS_KEY];
    var p = afb.fsMod.getDocs(afb.fsMod.collection(afb.db, "custom_tests")).then(function (qs) {
      var list = [];
      if (qs && typeof qs.forEach === "function") {
        qs.forEach(function (ds) {
          var row = ds.data() || {};
          row._docId = ds.id;
          list.push(row);
        });
      }
      var entry = { ts: Date.now(), list: list };
      _memCache[CACHE_CUSTOM_TESTS_KEY] = entry;
      _writeJsonStorage(localStorage, CACHE_CUSTOM_TESTS_KEY, entry);
      LMSDosGuard.broadcastCache(CACHE_CUSTOM_TESTS_KEY, entry);
      return list;
    }).catch(function (err) {
      LMSDosGuard.tripCircuitBreaker(err);
      if (cached.entry && Array.isArray(cached.entry.list)) return cached.entry.list;
      return [];
    }).then(function (res) {
      delete _inFlightCache[CACHE_CUSTOM_TESTS_KEY];
      return res;
    });
    _inFlightCache[CACHE_CUSTOM_TESTS_KEY] = p;
    return p;
  }

  function getUserEntitlement(uid, opts) {
    var cleanUid = String(uid || "").trim();
    var afb = _activeFb();
    if (!cleanUid || !afb || !afb.fsMod || !afb.db) return Promise.resolve({ exists: false, data: {} });
    var force = Boolean(opts && opts.force);
    var key = _entCacheKey(cleanUid);
    var cached = _readCachedEntry(sessionStorage, key, CACHE_ENT_TTL);
    if (!force && cached.fresh && cached.entry && cached.entry.payload) {
      return Promise.resolve(cached.entry.payload);
    }
    if (!force && _inFlightCache[key]) return _inFlightCache[key];
    var p = afb.fsMod.getDoc(afb.fsMod.doc(afb.db, "entitlements", cleanUid)).then(function (snap) {
      var payload = (snap && snap.exists && snap.exists())
        ? { exists: true, data: snap.data() || {} }
        : { exists: false, data: {} };
      var entry = { ts: Date.now(), payload: payload };
      _memCache[key] = entry;
      _writeJsonStorage(sessionStorage, key, entry);
      return payload;
    }).catch(function () {
      if (cached.entry && cached.entry.payload) return cached.entry.payload;
      return { exists: false, data: {} };
    }).then(function (res) {
      delete _inFlightCache[key];
      return res;
    });
    _inFlightCache[key] = p;
    return p;
  }

  async function refreshCtvStatus(user, opts) {
    var u = user || currentUser;
    var force = Boolean(opts && opts.force);
    var afb = _activeFb();
    lastCtvCheckError = null;
    if (!afb || !u || !u.email) {
      currentCtvStaff = null;
      document.dispatchEvent(new CustomEvent("ket-ctv-updated", { detail: { isCtv: false, ctvStaff: null, error: null } }));
      return false;
    }
    var emailLower = String(u.email).trim().toLowerCase();
    var cKey = _ctvCacheKey(emailLower);
    if (!force) {
      var cached = _readCachedEntry(sessionStorage, cKey, CACHE_CTV_TTL);
      if (cached.fresh && cached.entry) {
        currentCtvStaff = cached.entry.staff || null;
        lastCtvCheckError = cached.entry.errCode || null;
        var okCached = Boolean(currentCtvStaff && currentCtvStaff.active === true);
        document.dispatchEvent(new CustomEvent("ket-ctv-updated", { detail: { isCtv: okCached, ctvStaff: currentCtvStaff, error: lastCtvCheckError } }));
        return okCached;
      }
      if (_inFlightCache[cKey]) return _inFlightCache[cKey];
    }
    var job = (async function () {
      for (var attempt = 0; attempt < 2; attempt++) {
        try {
          var snap = await afb.fsMod.getDoc(afb.fsMod.doc(afb.db, "ctv_staff", emailLower));
          if (snap.exists() && snap.data() && snap.data().active === true) {
            currentCtvStaff = Object.assign({ email: emailLower }, snap.data());
            lastCtvCheckError = null;
            var okEntry = { ts: Date.now(), staff: currentCtvStaff, errCode: null };
            _memCache[cKey] = okEntry;
            _writeJsonStorage(sessionStorage, cKey, okEntry);
            document.dispatchEvent(new CustomEvent("ket-ctv-updated", { detail: { isCtv: true, ctvStaff: currentCtvStaff, error: null } }));
            return true;
          }
          currentCtvStaff = null;
          lastCtvCheckError = snap.exists() && snap.data() && snap.data().active === false ? "inactive" : null;
          var noEntry = { ts: Date.now(), staff: null, errCode: lastCtvCheckError };
          _memCache[cKey] = noEntry;
          _writeJsonStorage(sessionStorage, cKey, noEntry);
          document.dispatchEvent(new CustomEvent("ket-ctv-updated", { detail: { isCtv: false, ctvStaff: null, error: lastCtvCheckError } }));
          return false;
        } catch (err) {
          lastCtvCheckError = err;
          var msg = String((err && (err.code || err.message)) || "");
          if (attempt === 0 && /unavailable|network|offline|timeout|deadline/i.test(msg)) {
            await new Promise(function (r) { window.setTimeout(r, 700); });
            continue;
          }
          currentCtvStaff = null;
          document.dispatchEvent(new CustomEvent("ket-ctv-updated", { detail: { isCtv: false, ctvStaff: null, error: err } }));
          return false;
        }
      }
      return false;
    })();
    _inFlightCache[cKey] = job;
    try {
      return await job;
    } finally {
      delete _inFlightCache[cKey];
    }
  }

  function getTodayKey() {
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Ho_Chi_Minh",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(new Date());
    } catch (_e) {
      var d = new Date();
      var y = d.getFullYear();
      var m = String(d.getMonth() + 1).padStart(2, "0");
      var day = String(d.getDate()).padStart(2, "0");
      return y + "-" + m + "-" + day;
    }
  }

  function isIOSDevice() {
    var ua = navigator.userAgent || "";
    return /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  function isAndroidDevice() {
    return /Android/i.test(navigator.userAgent || "");
  }

  function isMobileDevice() {
    return isIOSDevice() || isAndroidDevice() || /Mobile|Tablet/i.test(navigator.userAgent || "");
  }

  function isInAppWebView() {
    var ua = navigator.userAgent || "";
    if (/Zalo|ZaloTheme|FBAN|FBAV|FB_IAB|FBIOS|Messenger|Instagram|Line\/|TikTok|Bytedance|Musical_ly|MicroMessenger|Barcelona|Telegram|GSA\/|; wv\)|\bwv\)/i.test(ua)) {
      return true;
    }
    // Generic iOS embedded WKWebView (missing Safari/ and not Chrome/Firefox/Edge/Opera iOS)
    if (/(iPhone|iPod|iPad).*AppleWebKit/i.test(ua) && !/Safari\/|CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua)) {
      return true;
    }
    return false;
  }

  function getExternalBrowserIntentUrl(targetUrl) {
    if (!isAndroidDevice()) return "";
    try {
      var u = new URL(targetUrl || location.href);
      var stripped = u.href.replace(/^https?:\/\//i, "");
      return "intent://" + stripped + "#Intent;scheme=" + u.protocol.replace(":", "") + ";package=com.android.chrome;end";
    } catch (_e) {
      return "";
    }
  }

  function isCrossDomainAuth() {
    try {
      var ad = String(cfg.authDomain || "").trim().toLowerCase();
      var host = String(location.hostname || "").trim().toLowerCase();
      return Boolean(ad && host && host !== "localhost" && host !== "127.0.0.1" && host !== ad);
    } catch (_e) {
      return false;
    }
  }

  function formatAuthError(err) {
    var code = (err && err.code) || "";
    var rawMsg = (err && err.message) ? String(err.message) : "";
    if (code === "auth/in-app-webview") {
      return isIOSDevice()
        ? "Google chặn đăng nhập trong trình duyệt Zalo/Messenger/Facebook. Hãy bấm nút ⋯ hoặc biểu tượng la bàn góc màn hình → chọn Mở bằng Safari rồi đăng nhập lại."
        : "Google chặn đăng nhập trong trình duyệt Zalo/Messenger/Facebook. Hãy bấm nút Mở bằng Chrome bên trên hoặc bấm ⋮ góc phải → Mở bằng Chrome.";
    }
    if (code === "auth/popup-blocked") {
      return isIOSDevice()
        ? "Safari trên iPhone đang chặn cửa sổ đăng nhập Google. Hãy bấm Cho phép (Allow) khi Safari hỏi, hoặc vào Cài đặt → Safari → tắt 'Chặn cửa sổ bật lên' rồi bấm lại."
        : "Trình duyệt điện thoại đang chặn cửa sổ bật lên (Pop-up). Hãy bấm Cho phép bật cửa sổ rồi bấm lại Đăng nhập bằng Google.";
    }
    if (code === "auth/popup-closed-by-user") {
      return "Bạn đã đóng cửa sổ chọn tài khoản Google. Bấm lại để tiếp tục.";
    }
    if (code === "auth/cancelled-popup-request") {
      return "Đang có cửa sổ đăng nhập khác đang mở. Vui lòng hoàn tất hoặc bấm lại sau 1 giây.";
    }
    if (code === "auth/unauthorized-domain") {
      return "Tên miền " + location.hostname + " chưa được thêm vào Firebase Authentication → Authorized domains.";
    }
    if (code === "auth/network-request-failed") {
      return "Mạng điện thoại đang chập chờn không kết nối được máy chủ Google. Hãy kiểm tra 4G/Wi-Fi rồi thử lại.";
    }
    if (code === "auth/web-storage-unsupported" || code === "auth/missing-initial-state") {
      return "Trình duyệt đang tắt Cookie hoặc ở chế độ Ẩn danh chặn phiên đăng nhập. Hãy mở bằng trình duyệt Chrome/Safari thường (không ẩn danh).";
    }
    return "Không đăng nhập được: " + (rawMsg || "lỗi kết nối.");
  }

  function getAdminEmails() {
    var list = Array.isArray(settings.adminEmails) ? settings.adminEmails : [];
    return list
      .map(function (e) { return String(e || "").trim().toLowerCase(); })
      .filter(function (e) { return e && e.indexOf("paste_") !== 0 && e.indexOf("@") > 0; });
  }

  function isAdminUser(user) {
    if (!user || !user.email) return false;
    var admins = getAdminEmails();
    return admins.indexOf(String(user.email).trim().toLowerCase()) >= 0;
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeParse(str) {
    if (!str || typeof str !== "string") return null;
    try {
      var obj = JSON.parse(str);
      return obj && typeof obj === "object" ? obj : null;
    } catch (_e) {
      return null;
    }
  }

  function unionStrings(a, b) {
    var set = Object.create(null);
    var out = [];
    var lists = [a, b];
    for (var i = 0; i < lists.length; i++) {
      var arr = Array.isArray(lists[i]) ? lists[i] : [];
      for (var j = 0; j < arr.length; j++) {
        var k = String(arr[j]);
        if (!set[k]) {
          set[k] = true;
          out.push(arr[j]);
        }
      }
    }
    return out;
  }

  function isSyntheticNickEmail(email) {
    return typeof email === "string" && email.trim().toLowerCase().endsWith(NICK_DOMAIN);
  }

  function normalizeNickSlug(raw) {
    var s = String(raw || "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/\s+/g, "_")
      .replace(/[^a-z0-9._-]/g, "");
    if (s.length < 3 || s.length > 24) return "";
    if (/^[._-]|[._-]$|\.\./.test(s)) return "";
    if (RESERVED_NICKS.indexOf(s) >= 0) return "";
    return s;
  }

  function toNickAuthEmail(slug) {
    return slug + NICK_DOMAIN;
  }

  function isSafeAvatarDataUrl(url) {
    return typeof url === "string" && /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]{60,48000}$/i.test(url);
  }

  function isPresetAvatar(url) {
    return typeof url === "string" && /^preset:[a-z0-9_-]{2,24}$/i.test(url);
  }

  function getAvatarPreset(idOrUrl) {
    var id = String(idOrUrl || "").replace(/^preset:/i, "").trim().toLowerCase();
    for (var i = 0; i < AVATAR_PRESETS.length; i++) {
      if (AVATAR_PRESETS[i].id === id) return AVATAR_PRESETS[i];
    }
    return null;
  }

  function isSafePhotoUrl(url) {
    if (typeof url !== "string" || !url) return false;
    if (/^https:\/\/(lh\d+\.googleusercontent\.com|[\w.-]+\.gstatic\.com)\//i.test(url)) return true;
    if (isPresetAvatar(url)) return Boolean(getAvatarPreset(url));
    if (isSafeAvatarDataUrl(url)) return true;
    return false;
  }

  function renderAvatarMarkup(photoURL, fallbackName, cls) {
    var c = cls || "ka-avatar";
    var initial = String(fallbackName || "H").trim().charAt(0).toUpperCase() || "H";
    if (isPresetAvatar(photoURL)) {
      var pr = getAvatarPreset(photoURL);
      if (pr) {
        return '<span class="' + escapeHtml(c) + ' ka-ava-preset" style="background:linear-gradient(135deg,' + pr.bg1 + ',' + pr.bg2 + ');" aria-hidden="true">' + pr.emoji + "</span>";
      }
    }
    if (isSafePhotoUrl(photoURL)) {
      return '<img class="' + escapeHtml(c) + '" src="' + escapeHtml(photoURL) + '" alt="" referrerpolicy="no-referrer" />';
    }
    return '<span class="' + escapeHtml(c) + '" aria-hidden="true">' + escapeHtml(initial) + "</span>";
  }

  function processAvatarFile(file) {
    return new Promise(function (resolve) {
      if (!file) { resolve({ ok: false, error: "Chưa chọn ảnh." }); return; }
      var mime = String(file.type || "").toLowerCase();
      if (/svg/i.test(mime) || /\.svg$/i.test(file.name || "")) {
        resolve({ ok: false, error: "Không hỗ trợ tệp SVG để đảm bảo bảo mật. Hãy chọn PNG, JPG hoặc WebP." });
        return;
      }
      if (!/^image\/(png|jpeg|jpg|webp)$/.test(mime)) {
        resolve({ ok: false, error: "Chỉ hỗ trợ ảnh định dạng PNG, JPG hoặc WebP." });
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        resolve({ ok: false, error: "Ảnh quá lớn (tối đa 5MB)." });
        return;
      }
      var reader = new FileReader();
      reader.onerror = function () { resolve({ ok: false, error: "Không đọc được tệp ảnh." }); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { resolve({ ok: false, error: "Tệp ảnh không hợp lệ hoặc bị hỏng." }); };
        img.onload = function () {
          try {
            var size = 128;
            var canvas = document.createElement("canvas");
            canvas.width = size;
            canvas.height = size;
            var ctx = canvas.getContext("2d");
            var side = Math.min(img.width, img.height);
            var sx = Math.max(0, Math.round((img.width - side) / 2));
            var sy = Math.max(0, Math.round((img.height - side) / 2));
            ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
            var qualities = [0.78, 0.65, 0.52];
            var outUrl = "";
            for (var i = 0; i < qualities.length; i++) {
              var cand = canvas.toDataURL("image/webp", qualities[i]);
              if (!cand || cand.indexOf("data:image/webp") !== 0) {
                cand = canvas.toDataURL("image/jpeg", qualities[i]);
              }
              if (cand && cand.length <= 38000) { outUrl = cand; break; }
            }
            if (!outUrl || !isSafeAvatarDataUrl(outUrl)) {
              resolve({ ok: false, error: "Không thể nén ảnh đủ nhỏ (dưới 38KB). Hãy chọn ảnh khác." });
              return;
            }
            resolve({ ok: true, dataUrl: outUrl, sizeKb: Math.round((outUrl.length * 0.75) / 1024) });
          } catch (_e) {
            resolve({ ok: false, error: "Lỗi xử lý ảnh trên trình duyệt." });
          }
        };
        img.src = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });
  }

  function generateRecoveryCode() {
    var alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var pick = function (n) {
      var out = "";
      var buf = new Uint8Array(n * 2);
      if (window.crypto && typeof window.crypto.getRandomValues === "function") {
        window.crypto.getRandomValues(buf);
      } else {
        for (var k = 0; k < buf.length; k++) buf[k] = Math.floor(Math.random() * 256);
      }
      for (var i = 0; i < buf.length && out.length < n; i++) {
        if (buf[i] < 224) out += alphabet.charAt(buf[i] % alphabet.length);
      }
      while (out.length < n) out += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
      return out;
    };
    return "NDT-" + pick(4) + "-" + pick(4);
  }

  async function sha256HexAsync(str) {
    var s = String(str || "");
    try {
      if (window.crypto && window.crypto.subtle && typeof TextEncoder === "function") {
        var bytes = new TextEncoder().encode(s);
        var digest = await window.crypto.subtle.digest("SHA-256", bytes);
        return Array.from(new Uint8Array(digest)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      }
    } catch (_e) {}
    if (window.KETMonthlyVip && typeof window.KETMonthlyVip.sha256 === "function") {
      return window.KETMonthlyVip.sha256(s);
    }
    var h1 = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h1 ^= s.charCodeAt(i);
      h1 = Math.imul(h1, 0x01000193) >>> 0;
    }
    return ("00000000" + h1.toString(16)).slice(-8);
  }

  function hashRecoveryCode(code, uid) {
    return sha256HexAsync("lmsndt_rec:" + String(uid || "") + ":" + String(code || "").trim().toUpperCase());
  }

  function readLocalProfile(uid) {
    try {
      var map = safeParse(localStorage.getItem(PROFILE_KEY)) || {};
      var key = String(uid || (currentUser && currentUser.uid) || "");
      return (key && map[key] && typeof map[key] === "object") ? map[key] : {};
    } catch (_e) {
      return {};
    }
  }

  function writeLocalProfile(uid, patch) {
    var key = String(uid || (currentUser && currentUser.uid) || "");
    if (!key) return {};
    var map = safeParse(localStorage.getItem(PROFILE_KEY)) || {};
    var next = Object.assign({}, map[key] || {}, patch || {});
    map[key] = next;
    internalWrite = true;
    try { rawSetItem.call(localStorage, PROFILE_KEY, JSON.stringify(map)); } catch (_e) {}
    finally { internalWrite = false; }
    return next;
  }

  function getContactEmail(user) {
    var u = user || currentUser;
    if (!u) return "";
    var p = readLocalProfile(u.uid);
    var linked = String(p.linkedEmail || "").trim().toLowerCase();
    if (linked && linked.indexOf("@") > 0 && !isSyntheticNickEmail(linked)) return linked;
    if (Array.isArray(u.providerData)) {
      for (var i = 0; i < u.providerData.length; i++) {
        var pd = u.providerData[i];
        if (pd && pd.providerId === "google.com" && pd.email && !isSyntheticNickEmail(pd.email)) {
          return String(pd.email).trim().toLowerCase();
        }
      }
    }
    if (u.email && !isSyntheticNickEmail(u.email)) return String(u.email).trim().toLowerCase();
    return "";
  }

  function hasLinkedGmail(user) {
    return Boolean(getContactEmail(user));
  }

  function getEffectiveProfile(user) {
    var u = user || currentUser;
    if (!u) return { displayName: "", photoURL: "", themeAccent: "crimson", linkedEmail: "", usernameSlug: "", authProvider: "google" };
    var p = readLocalProfile(u.uid);
    var rawMail = String(u.email || "").trim().toLowerCase();
    var isNick = isSyntheticNickEmail(rawMail) || String(p.authProvider || "").indexOf("nickname") === 0;
    var slug = p.usernameSlug || (isSyntheticNickEmail(rawMail) ? rawMail.slice(0, -NICK_DOMAIN.length) : "");
    var displayName = String(p.displayName || u.displayName || slug || (rawMail && !isNick ? rawMail.split("@")[0] : "") || "Học viên").trim().slice(0, 32);
    var photoURL = isSafePhotoUrl(p.photoURL) ? p.photoURL : (isSafePhotoUrl(u.photoURL) ? u.photoURL : "");
    var accent = p.themeAccent || (window.LMSAccent && typeof window.LMSAccent.get === "function" ? window.LMSAccent.get() : "crimson");
    var linkedEmail = getContactEmail(u);
    var authProvider = p.authProvider || (isNick ? (linkedEmail ? "nickname+google" : "nickname") : "google");
    return {
      displayName: displayName,
      photoURL: photoURL,
      themeAccent: accent,
      linkedEmail: linkedEmail,
      usernameSlug: slug,
      authProvider: authProvider,
      recoveryHint: String(p.recoveryHint || ""),
      recoveryCodeHash: String(p.recoveryCodeHash || ""),
      createdAtMs: Number(p.createdAtMs) || 0
    };
  }

  function readDemoNickAccounts() {
    var arr = safeParse(localStorage.getItem(DEMO_ACCOUNTS_KEY));
    return Array.isArray(arr) ? arr : [];
  }

  function writeDemoNickAccounts(list) {
    internalWrite = true;
    try { rawSetItem.call(localStorage, DEMO_ACCOUNTS_KEY, JSON.stringify(list)); } catch (_e) {}
    finally { internalWrite = false; }
  }

  async function signUpNickname(nickRaw, passRaw, honeypot) {
    if (honeypot) return { ok: false, error: "Yêu cầu bị từ chối." };
    var rate = LMSDosGuard.canSignUp();
    if (!rate.ok) {
      return { ok: false, error: "Bạn tạo tài khoản quá nhanh. Vui lòng chờ " + rate.retryAfterSec + " giây rồi thử lại." };
    }
    var slug = normalizeNickSlug(nickRaw);
    if (!slug) {
      return { ok: false, error: "Nickname dài 3–24 ký tự (chữ không dấu, số, . _ -), không dùng tên hệ thống." };
    }
    var cleanDisplay = String(nickRaw || slug).trim().replace(/@/g, "").slice(0, 32) || slug;
    var pass = String(passRaw || "");
    if (pass.length < 6 || pass.length > 64) {
      return { ok: false, error: "Mật khẩu cần từ 6 đến 64 ký tự." };
    }

    var recCode = generateRecoveryCode();
    var recHint = recCode.slice(-4);
    var nowMs = Date.now();

    if (!configured && !fb) {
      var list = readDemoNickAccounts();
      if (list.some(function (a) { return a.slug === slug; })) {
        return { ok: false, error: "Nickname @" + slug + " đã có người sử dụng. Hãy chọn tên khác." };
      }
      var demoUid = "nick_demo_" + slug + "_" + nowMs.toString(36).slice(-4);
      var passHash = await sha256HexAsync("demo_pw:" + slug + ":" + pass);
      var recHash = await hashRecoveryCode(recCode, demoUid);
      var demoAcc = {
        uid: demoUid,
        slug: slug,
        email: toNickAuthEmail(slug),
        displayName: cleanDisplay,
        photoURL: "",
        themeAccent: (window.LMSAccent && window.LMSAccent.get()) || "crimson",
        authProvider: "nickname",
        linkedEmail: "",
        passHash: passHash,
        recoveryCodeHash: recHash,
        recoveryHint: recHint,
        createdAtMs: nowMs,
        disabled: false
      };
      list.push(demoAcc);
      writeDemoNickAccounts(list);
      LMSDosGuard.recordSignUp();
      LMSDosGuard.resetAuthFailures();
      writeLocalProfile(demoUid, {
        displayName: cleanDisplay,
        photoURL: "",
        themeAccent: demoAcc.themeAccent,
        authProvider: "nickname",
        linkedEmail: "",
        usernameSlug: slug,
        recoveryHint: recHint,
        recoveryCodeHash: recHash,
        createdAtMs: nowMs
      });
      var demoUser = { uid: demoUid, email: demoAcc.email, displayName: cleanDisplay, photoURL: "", isDemoNick: true };
      internalWrite = true;
      try { sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(demoUser)); } catch (_e) {}
      finally { internalWrite = false; }
      currentUser = demoUser;
      stopGuestExperience();
      renderUserPill(currentUser);
      document.dispatchEvent(new CustomEvent("ket-auth-user", { detail: { user: currentUser, isAdmin: false, isCtv: false, ctvStaff: null } }));
      return { ok: true, user: currentUser, recoveryCode: recCode, slug: slug };
    }

    if (!fb && fbInitPromise) await fbInitPromise;
    if (!fb || !fb.authMod || typeof fb.authMod.createUserWithEmailAndPassword !== "function") {
      return { ok: false, error: "Chưa kết nối xong Firebase. Hãy thử lại sau 1–2 giây." };
    }
    try {
      var cred = await fb.authMod.createUserWithEmailAndPassword(fb.auth, toNickAuthEmail(slug), pass);
      var u = cred.user;
      var uRecHash = await hashRecoveryCode(recCode, u.uid);
      var curAccent = (window.LMSAccent && window.LMSAccent.get()) || "crimson";
      try {
        if (typeof fb.authMod.updateProfile === "function") {
          await fb.authMod.updateProfile(u, { displayName: cleanDisplay });
        }
      } catch (_pErr) {}
      writeLocalProfile(u.uid, {
        displayName: cleanDisplay,
        photoURL: "",
        themeAccent: curAccent,
        authProvider: "nickname",
        linkedEmail: "",
        usernameSlug: slug,
        recoveryHint: recHint,
        recoveryCodeHash: uRecHash,
        createdAtMs: nowMs
      });
      knownProfileDirty = true;
      LMSDosGuard.recordSignUp();
      LMSDosGuard.resetAuthFailures();
      try {
        await fb.fsMod.setDoc(fb.fsMod.doc(fb.db, "users", u.uid), {
          uid: u.uid,
          email: u.email || toNickAuthEmail(slug),
          displayName: cleanDisplay,
          nickname: cleanDisplay,
          usernameSlug: slug,
          authProvider: "nickname",
          linkedEmail: "",
          photoURL: "",
          themeAccent: curAccent,
          recoveryCodeHash: uRecHash,
          recoveryHint: recHint,
          createdAtMs: nowMs,
          lastPage: pageKey,
          lastSeenAt: fb.fsMod.serverTimestamp(),
          updatedAt: fb.fsMod.serverTimestamp()
        }, { merge: true });
      } catch (_wErr) {}
      return { ok: true, user: u, recoveryCode: recCode, slug: slug };
    } catch (err) {
      LMSDosGuard.tripCircuitBreaker(err);
      var code = (err && err.code) || "";
      if (code === "auth/email-already-in-use") return { ok: false, error: "Nickname @" + slug + " đã tồn tại. Hãy chọn tên khác." };
      if (code === "auth/weak-password") return { ok: false, error: "Mật khẩu yếu (cần ít nhất 6 ký tự)." };
      if (code === "auth/operation-not-allowed") return { ok: false, error: "Admin chưa bật phương thức Email/Password trên Firebase Console." };
      if (code === "auth/too-many-requests") return { ok: false, error: "Hệ thống đang giới hạn thao tác. Hãy thử lại sau vài phút." };
      return { ok: false, error: "Không tạo được nick: " + (err && err.message ? err.message : code) };
    }
  }

  async function signInNickname(nickRaw, passRaw, honeypot) {
    if (honeypot) return { ok: false, error: "Yêu cầu bị từ chối." };
    var lock = LMSDosGuard.checkAuthLock();
    if (lock.locked) {
      return { ok: false, error: "Nhập sai quá nhiều lần. Vui lòng thử lại sau " + lock.retryAfterSec + " giây." };
    }
    var slug = normalizeNickSlug(nickRaw);
    var pass = String(passRaw || "");
    if (!slug || !pass) {
      return { ok: false, error: "Nhập đúng Nickname (3–24 ký tự) và mật khẩu." };
    }

    if (!configured && !fb) {
      var list = readDemoNickAccounts();
      var acc = list.find(function (a) { return a.slug === slug; });
      var tryHash = await sha256HexAsync("demo_pw:" + slug + ":" + pass);
      if (!acc || acc.passHash !== tryHash) {
        var f = LMSDosGuard.recordAuthFailure();
        var lockNote = f.retryAfterSec > 0 ? (" Tạm khóa " + f.retryAfterSec + " giây.") : "";
        return { ok: false, error: "Sai Nickname hoặc mật khẩu." + lockNote, retryAfterSec: f.retryAfterSec };
      }
      if (acc.disabled) {
        return { ok: false, error: "Tài khoản này đã bị quản trị viên tạm khóa." };
      }
      LMSDosGuard.resetAuthFailures();
      var demoUser = { uid: acc.uid, email: acc.email, displayName: acc.displayName, photoURL: acc.photoURL || "", isDemoNick: true };
      internalWrite = true;
      try { sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(demoUser)); } catch (_e) {}
      finally { internalWrite = false; }
      currentUser = demoUser;
      var prof = getEffectiveProfile(currentUser);
      if (prof.themeAccent && window.LMSAccent && typeof window.LMSAccent.set === "function") {
        window.LMSAccent.set(prof.themeAccent, { silent: true });
      }
      stopGuestExperience();
      removeLoginGate();
      renderUserPill(currentUser);
      document.dispatchEvent(new CustomEvent("ket-auth-user", { detail: { user: currentUser, isAdmin: false, isCtv: false, ctvStaff: null } }));
      return { ok: true, user: currentUser };
    }

    if (!fb && fbInitPromise) await fbInitPromise;
    if (!fb || !fb.authMod || typeof fb.authMod.signInWithEmailAndPassword !== "function") {
      return { ok: false, error: "Chưa kết nối xong Firebase. Hãy thử lại sau 1–2 giây." };
    }
    try {
      var cred = await fb.authMod.signInWithEmailAndPassword(fb.auth, toNickAuthEmail(slug), pass);
      LMSDosGuard.resetAuthFailures();
      return { ok: true, user: cred.user };
    } catch (err) {
      LMSDosGuard.tripCircuitBreaker(err);
      var code = (err && err.code) || "";
      if (code === "auth/operation-not-allowed") return { ok: false, error: "Admin chưa bật phương thức Email/Password trên Firebase Console." };
      if (code === "auth/too-many-requests") return { ok: false, error: "Quá nhiều lần thử. Vui lòng chờ vài phút." };
      var f2 = LMSDosGuard.recordAuthFailure();
      var note2 = f2.retryAfterSec > 0 ? (" Tạm khóa " + f2.retryAfterSec + " giây.") : "";
      return { ok: false, error: "Sai Nickname hoặc mật khẩu." + note2, retryAfterSec: f2.retryAfterSec };
    }
  }

  async function linkGoogleAccount() {
    if (!currentUser) return { ok: false, error: "Bạn cần đăng nhập trước." };
    if (!configured && !fb) {
      return { ok: false, error: "Đang ở chế độ xem thử cục bộ (chưa bật Firebase thật nên chưa thể liên kết Gmail)." };
    }
    if (!fb && fbInitPromise) await fbInitPromise;
    if (!fb || !fb.auth.currentUser || !fb.authMod.linkWithPopup) {
      return { ok: false, error: "Chưa kết nối được Google để liên kết Gmail." };
    }
    var prevAllowBlur = window.__LMS_GUARD_ALLOW_BLUR;
    window.__LMS_GUARD_ALLOW_BLUR = true;
    try {
      var provider = new fb.authMod.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      var cred = await fb.authMod.linkWithPopup(fb.auth.currentUser, provider);
      var linked = "";
      if (cred && cred.user && Array.isArray(cred.user.providerData)) {
        for (var i = 0; i < cred.user.providerData.length; i++) {
          var pd = cred.user.providerData[i];
          if (pd && pd.providerId === "google.com" && pd.email) { linked = String(pd.email).trim().toLowerCase(); break; }
        }
      }
      if (!linked && cred && cred.user && cred.user.email && !isSyntheticNickEmail(cred.user.email)) {
        linked = String(cred.user.email).trim().toLowerCase();
      }
      if (!linked) return { ok: false, error: "Không lấy được Gmail từ tài khoản vừa chọn." };
      writeLocalProfile(currentUser.uid, { linkedEmail: linked, authProvider: "nickname+google" });
      knownProfileDirty = true;
      await fb.fsMod.setDoc(fb.fsMod.doc(fb.db, "users", currentUser.uid), {
        linkedEmail: linked,
        authProvider: "nickname+google",
        updatedAt: fb.fsMod.serverTimestamp()
      }, { merge: true }).catch(function () {});
      renderUserPill(currentUser);
      showToast("✓ Đã liên kết Gmail " + linked + "!");
      return { ok: true, email: linked };
    } catch (err) {
      var code = (err && err.code) || "";
      if (code === "auth/credential-already-in-use") {
        return { ok: false, error: "Gmail này đã gắn với một tài khoản khác. Hãy chọn Gmail khác hoặc đăng nhập thẳng bằng Google." };
      }
      if (code === "auth/popup-closed-by-user") {
        return { ok: false, error: "Bạn đã đóng cửa sổ chọn Gmail." };
      }
      return { ok: false, error: formatAuthError(err) };
    } finally {
      window.__LMS_GUARD_ALLOW_BLUR = prevAllowBlur;
    }
  }

  async function updateUserProfile(patch) {
    if (!currentUser) return { ok: false, error: "Chưa đăng nhập." };
    var cd = LMSDosGuard.checkActionCooldown("profile_save", 3000);
    if (!cd.ok) return { ok: false, error: "Chờ " + cd.retryAfterSec + " giây trước khi lưu tiếp." };
    patch = patch || {};
    var nextPatch = {};
    if (patch.displayName !== undefined) {
      var nm = String(patch.displayName || "").replace(/@/g, "").replace(/\s+/g, " ").trim().slice(0, 32);
      if (nm.length < 2) return { ok: false, error: "Tên hiển thị tối thiểu 2 ký tự." };
      nextPatch.displayName = nm;
    }
    if (patch.photoURL !== undefined) {
      var pu = String(patch.photoURL || "").trim();
      if (pu && !isSafePhotoUrl(pu)) return { ok: false, error: "Định dạng ảnh đại diện không hợp lệ." };
      nextPatch.photoURL = pu;
    }
    if (patch.themeAccent !== undefined) {
      var acc = window.LMSAccent && typeof window.LMSAccent.normalize === "function"
        ? window.LMSAccent.normalize(patch.themeAccent)
        : String(patch.themeAccent || "crimson");
      nextPatch.themeAccent = acc;
      if (window.LMSAccent && typeof window.LMSAccent.set === "function") {
        window.LMSAccent.set(acc, { silent: true });
      }
    }
    var saved = writeLocalProfile(currentUser.uid, nextPatch);
    if (currentUser.isDemoNick) {
      var list = readDemoNickAccounts();
      list.forEach(function (a) {
        if (a.uid === currentUser.uid) {
          if (nextPatch.displayName !== undefined) a.displayName = nextPatch.displayName;
          if (nextPatch.photoURL !== undefined) a.photoURL = nextPatch.photoURL;
          if (nextPatch.themeAccent !== undefined) a.themeAccent = nextPatch.themeAccent;
        }
      });
      writeDemoNickAccounts(list);
      if (nextPatch.displayName !== undefined) currentUser.displayName = nextPatch.displayName;
      if (nextPatch.photoURL !== undefined) currentUser.photoURL = nextPatch.photoURL;
      internalWrite = true;
      try { sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(currentUser)); } catch (_e) {}
      finally { internalWrite = false; }
    }
    knownProfileDirty = true;
    renderUserPill(currentUser);
    if (fb && fb.auth && fb.auth.currentUser) {
      try {
        var authUpd = {};
        if (nextPatch.displayName !== undefined) authUpd.displayName = nextPatch.displayName;
        if (nextPatch.photoURL !== undefined && nextPatch.photoURL.length < 500 && !isPresetAvatar(nextPatch.photoURL)) {
          authUpd.photoURL = nextPatch.photoURL;
        }
        if (Object.keys(authUpd).length && typeof fb.authMod.updateProfile === "function") {
          await fb.authMod.updateProfile(fb.auth.currentUser, authUpd).catch(function () {});
        }
      } catch (_e) {}
      await syncNow({ force: true }).catch(function () {});
    }
    document.dispatchEvent(new CustomEvent("lms-profile-updated", { detail: getEffectiveProfile(currentUser) }));
    return { ok: true, profile: saved };
  }

  function mergeMistakes(a, b) {
    var out = Object.create(null);
    var maps = [a, b];
    for (var i = 0; i < maps.length; i++) {
      var m = maps[i];
      if (!m || typeof m !== "object") continue;
      var keys = Object.keys(m);
      for (var j = 0; j < keys.length; j++) {
        var k = keys[j];
        if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
        var val = Number(m[k]) || 0;
        if (val > (out[k] || 0)) out[k] = val;
      }
    }
    return out;
  }

  function numMax(a, b) {
    return Math.max(Number(a) || 0, Number(b) || 0);
  }

  function isGenericNick(nick) {
    var n = String(nick || "").trim().toLowerCase();
    return !n || /^(player|guest|soldier|bot|người chơi|ket_\w+|user\d*)$/i.test(n);
  }

  function mergeGameData(localObj, cloudObj, key) {
    var hasLocal = localObj && typeof localObj === "object";
    var hasCloud = cloudObj && typeof cloudObj === "object";
    if (!hasLocal && !hasCloud) return null;
    if (!hasLocal) return JSON.parse(JSON.stringify(cloudObj));
    if (!hasCloud) return JSON.parse(JSON.stringify(localObj));

    var out = Object.assign({}, cloudObj, localObj);
    out.mastered = unionStrings(localObj.mastered, cloudObj.mastered);

    if (key === "ket_play_v1_state") {
      out.mistakes = mergeMistakes(localObj.mistakes, cloudObj.mistakes);
      out.score = numMax(localObj.score, cloudObj.score);
      out.streak = numMax(localObj.streak, cloudObj.streak);
      out.bestStreak = numMax(localObj.bestStreak, cloudObj.bestStreak);
      if (typeof localObj.sprintSec === "number" && typeof cloudObj.sprintSec === "number") {
        out.sprintSec = Math.min(localObj.sprintSec, cloudObj.sprintSec);
      }
    } else if (key === "ket_fire_br_v1") {
      out.mistakes = mergeMistakes(localObj.mistakes, cloudObj.mistakes);
      out.kills = numMax(localObj.kills, cloudObj.kills);
      out.headshots = numMax(localObj.headshots, cloudObj.headshots);
      out.booyahs = numMax(localObj.booyahs, cloudObj.booyahs);
      if (!localObj.nickname && cloudObj.nickname) out.nickname = cloudObj.nickname;
    } else if (key === "ket_krunker_v1") {
      out.kr = numMax(localObj.kr, cloudObj.kr);
      out.totalKills = numMax(localObj.totalKills, cloudObj.totalKills);
      out.totalHs = numMax(localObj.totalHs, cloudObj.totalHs);
      out.matches = numMax(localObj.matches, cloudObj.matches);
      var lBatch = Array.isArray(localObj.batchIds) ? localObj.batchIds : [];
      var cBatch = Array.isArray(cloudObj.batchIds) ? cloudObj.batchIds : [];
      var lPassed = Array.isArray(localObj.passedInBatch) ? localObj.passedInBatch : [];
      var cPassed = Array.isArray(cloudObj.passedInBatch) ? cloudObj.passedInBatch : [];
      if (cBatch.length > 0 && (lBatch.length === 0 || cPassed.length > lPassed.length)) {
        out.batchIds = cBatch;
        out.passedInBatch = cPassed;
        out.matchUnlocked = Boolean(cloudObj.matchUnlocked || localObj.matchUnlocked);
      } else {
        out.batchIds = lBatch;
        out.passedInBatch = lPassed;
        out.matchUnlocked = Boolean(localObj.matchUnlocked || (cBatch.length === lBatch.length && cloudObj.matchUnlocked));
      }
      // Mode 100-word Marathon progress merge
      var lB100 = Array.isArray(localObj.batch100Ids) ? localObj.batch100Ids : [];
      var cB100 = Array.isArray(cloudObj.batch100Ids) ? cloudObj.batch100Ids : [];
      var lP100 = Array.isArray(localObj.passed100) ? localObj.passed100 : [];
      var cP100 = Array.isArray(cloudObj.passed100) ? cloudObj.passed100 : [];
      if (cB100.length > 0 && (lB100.length === 0 || cP100.length > lP100.length)) {
        out.batch100Ids = cB100;
        out.passed100 = cP100;
        out.unlocked100 = Boolean(cloudObj.unlocked100 || localObj.unlocked100);
      } else {
        out.batch100Ids = lB100;
        out.passed100 = lP100;
        out.unlocked100 = Boolean(localObj.unlocked100 || (cB100.length === lB100.length && cloudObj.unlocked100));
      }
      // 100-Gun Arsenal unlocks (union) & active 20-word unlock progress
      out.unlockedGunIds = unionStrings(localObj.unlockedGunIds, cloudObj.unlockedGunIds);
      var lGP = Array.isArray(localObj.gunUnlockPassed) ? localObj.gunUnlockPassed : [];
      var cGP = Array.isArray(cloudObj.gunUnlockPassed) ? cloudObj.gunUnlockPassed : [];
      if (cloudObj.gunUnlockTargetId && (!localObj.gunUnlockTargetId || cGP.length > lGP.length)) {
        out.gunUnlockTargetId = cloudObj.gunUnlockTargetId;
        out.gunUnlockBatchIds = Array.isArray(cloudObj.gunUnlockBatchIds) ? cloudObj.gunUnlockBatchIds : [];
        out.gunUnlockPassed = cGP;
      } else {
        out.gunUnlockTargetId = localObj.gunUnlockTargetId || "";
        out.gunUnlockBatchIds = Array.isArray(localObj.gunUnlockBatchIds) ? localObj.gunUnlockBatchIds : [];
        out.gunUnlockPassed = lGP;
      }
      if (Array.isArray(localObj.loadout30) && localObj.loadout30.length) out.loadout30 = localObj.loadout30.slice(0, 3);
      else if (Array.isArray(cloudObj.loadout30) && cloudObj.loadout30.length) out.loadout30 = cloudObj.loadout30.slice(0, 3);
      if (Array.isArray(localObj.loadout100) && localObj.loadout100.length) out.loadout100 = localObj.loadout100.slice(0, 3);
      else if (Array.isArray(cloudObj.loadout100) && cloudObj.loadout100.length) out.loadout100 = cloudObj.loadout100.slice(0, 3);
      out.gateMode = localObj.gateMode === "100" || cloudObj.gateMode === "100"
        ? (localObj.gateMode || cloudObj.gateMode)
        : "30";
      if (!localObj.nickname && cloudObj.nickname) out.nickname = cloudObj.nickname;
    } else if (key === "ket_listening_v1") {
      // Merge attempts keeping best score/pct and latest answers
      var mergedAtt = Object.assign({}, cloudObj.attempts || {});
      var lAtt = localObj.attempts && typeof localObj.attempts === "object" ? localObj.attempts : {};
      Object.keys(lAtt).forEach(function (tid) {
        var la = lAtt[tid];
        var ca = mergedAtt[tid];
        if (!ca) {
          mergedAtt[tid] = la;
          return;
        }
        var bestPct = numMax(la.bestPct, ca.bestPct);
        var bestScore = bestPct === (Number(la.bestPct) || 0) && (Number(la.bestPct) || 0) >= (Number(ca.bestPct) || 0)
          ? Number(la.bestScore) || 0
          : Number(ca.bestScore) || 0;
        var pickLatest = (Number(la.lastAt) || 0) >= (Number(ca.lastAt) || 0) ? la : ca;
        mergedAtt[tid] = Object.assign({}, pickLatest, {
          bestPct: bestPct,
          bestScore: bestScore,
          total: numMax(la.total, ca.total),
          count: numMax(la.count, ca.count)
        });
      });
      out.attempts = mergedAtt;

      // Merge wrongBank keeping latest mastery status
      var mergedWb = Object.assign({}, cloudObj.wrongBank || {});
      var lWb = localObj.wrongBank && typeof localObj.wrongBank === "object" ? localObj.wrongBank : {};
      Object.keys(lWb).forEach(function (qid) {
        var lw = lWb[qid];
        var cw = mergedWb[qid];
        if (!cw) {
          mergedWb[qid] = lw;
        } else {
          mergedWb[qid] = {
            testId: lw.testId || cw.testId,
            level: lw.level || cw.level,
            skill: lw.skill || cw.skill,
            count: numMax(lw.count, cw.count),
            mastered: (Number(lw.lastAt) || 0) >= (Number(cw.lastAt) || 0) ? Boolean(lw.mastered) : Boolean(cw.mastered),
            lastAt: numMax(lw.lastAt, cw.lastAt)
          };
        }
      });
      out.wrongBank = mergedWb;

      // Union roadmapChecks
      var mergedChk = Object.assign({}, cloudObj.roadmapChecks || {});
      var lChk = localObj.roadmapChecks && typeof localObj.roadmapChecks === "object" ? localObj.roadmapChecks : {};
      Object.keys(lChk).forEach(function (k2) { if (lChk[k2]) mergedChk[k2] = true; });
      out.roadmapChecks = mergedChk;

      // Keep most recent history entries deduplicated by testId+ts
      var histMap = Object.create(null);
      var combinedHist = (Array.isArray(cloudObj.history) ? cloudObj.history : []).concat(
        Array.isArray(localObj.history) ? localObj.history : []
      );
      combinedHist.forEach(function (h) {
        if (!h || !h.testId) return;
        histMap[h.testId + "_" + (h.ts || 0)] = h;
      });
      out.history = Object.keys(histMap).map(function (hk) { return histMap[hk]; })
        .sort(function (a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); })
        .slice(-120);
    } else if (key === "ket_quiz_ktdl_v1" || key === "ket_quiz_dldl_v1") {
      delete out.mastered;
      out.masteredIds = unionStrings(localObj.masteredIds, cloudObj.masteredIds);
      out.wrongIds = unionStrings(localObj.wrongIds, cloudObj.wrongIds);
      var mergedBest = Object.assign({}, cloudObj.bestScores || {});
      var lBest = localObj.bestScores && typeof localObj.bestScores === "object" ? localObj.bestScores : {};
      Object.keys(lBest).forEach(function (secId) {
        var lb = lBest[secId];
        var cb = mergedBest[secId];
        if (!cb || (Number(lb && lb.pct) || 0) >= (Number(cb && cb.pct) || 0)) {
          mergedBest[secId] = lb;
        }
      });
      out.bestScores = mergedBest;
      var qHistMap = Object.create(null);
      var qCombined = (Array.isArray(cloudObj.history) ? cloudObj.history : []).concat(
        Array.isArray(localObj.history) ? localObj.history : []
      );
      qCombined.forEach(function (h) {
        if (!h) return;
        qHistMap[String(h.label || "") + "_" + (h.ts || 0)] = h;
      });
      out.history = Object.keys(qHistMap).map(function (hk) { return qHistMap[hk]; })
        .sort(function (a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); })
        .slice(-60);
    } else if (key === "ket_speaking_ta12_v1" || key === "ket_speaking_ta34_v1") {
      delete out.mastered;
      out.learnedIds = unionStrings(localObj.learnedIds, cloudObj.learnedIds);
      out.bookmarkedIds = unionStrings(localObj.bookmarkedIds, cloudObj.bookmarkedIds);
    } else if (key === "lms_csvh_2026_v1") {
      delete out.mastered;
      out.masteredIds = unionStrings(localObj.masteredIds, cloudObj.masteredIds);
      out.wrongIds = unionStrings(localObj.wrongIds, cloudObj.wrongIds);
      out.bookmarkedIds = unionStrings(localObj.bookmarkedIds, cloudObj.bookmarkedIds);
      var exL = Array.isArray(localObj.examHistory) ? localObj.examHistory : [];
      var exC = Array.isArray(cloudObj.examHistory) ? cloudObj.examHistory : [];
      var exMap = Object.create(null);
      exC.concat(exL).forEach(function (h) {
        if (!h) return;
        exMap[String(h.ts || 0) + "_" + String(h.total || 0)] = h;
      });
      out.examHistory = Object.keys(exMap).map(function (ek) { return exMap[ek]; })
        .sort(function (a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); })
        .slice(-40);
    } else if (key === "lms_qth_v1" || key === "lms_ktcb_v1" || key === "lms_ctdl_v1" || key === "lms_triet_v1" || key === "lms_tlgt_v1" || key === "lms_tlhdc_v1" || key === "lms_pldc_v1" || key === "lms_priv_ctcn2_v1") {
      delete out.mastered;
      out.masteredIds = unionStrings(localObj.masteredIds, cloudObj.masteredIds);
      out.wrongIds = unionStrings(localObj.wrongIds, cloudObj.wrongIds);
      out.attempts = numMax(localObj.attempts, cloudObj.attempts);
      out.correctAttempts = numMax(localObj.correctAttempts, cloudObj.correctAttempts);
      var rcMerged = Object.assign({}, cloudObj.recallDone || {});
      var rcLocal = localObj.recallDone && typeof localObj.recallDone === "object" ? localObj.recallDone : {};
      Object.keys(rcLocal).forEach(function (rk) {
        if (rk === "__proto__" || rk === "constructor" || rk === "prototype") return;
        if (rcLocal[rk]) rcMerged[rk] = true;
      });
      out.recallDone = rcMerged;
      var acExL = Array.isArray(localObj.examHistory) ? localObj.examHistory : [];
      var acExC = Array.isArray(cloudObj.examHistory) ? cloudObj.examHistory : [];
      var acExMap = Object.create(null);
      acExC.concat(acExL).forEach(function (h) {
        if (!h) return;
        acExMap[String(h.ts || 0) + "_" + String(h.score || 0) + "_" + String(h.total || 0)] = h;
      });
      out.examHistory = Object.keys(acExMap).map(function (ek) { return acExMap[ek]; })
        .sort(function (a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); })
        .slice(-25);
    } else if (key === "lms_toeic300_v1") {
      delete out.mastered;
      var t3Mastered = unionStrings(localObj.masteredWords, cloudObj.masteredWords);
      var t3MasteredSet = Object.create(null);
      t3Mastered.forEach(function (w) { t3MasteredSet[w] = true; });
      out.masteredWords = t3Mastered;
      out.reviewWords = unionStrings(localObj.reviewWords, cloudObj.reviewWords)
        .filter(function (w) { return !t3MasteredSet[w]; });
      out.completedTopics = unionStrings(localObj.completedTopics, cloudObj.completedTopics);
      var t3Best = Object.assign({}, cloudObj.quizBest || {});
      var t3LocalBest = localObj.quizBest && typeof localObj.quizBest === "object" ? localObj.quizBest : {};
      Object.keys(t3LocalBest).forEach(function (tid) {
        var lb = t3LocalBest[tid];
        var cb = t3Best[tid];
        if (!cb || (Number(lb && lb.pct) || 0) >= (Number(cb && cb.pct) || 0)) t3Best[tid] = lb;
      });
      out.quizBest = t3Best;
      var t3HistMap = Object.create(null);
      (Array.isArray(cloudObj.history) ? cloudObj.history : []).concat(
        Array.isArray(localObj.history) ? localObj.history : []
      ).forEach(function (h) {
        if (!h) return;
        t3HistMap[String(h.topicId || "") + "_" + String(h.ts || 0)] = h;
      });
      out.history = Object.keys(t3HistMap).map(function (hk) { return t3HistMap[hk]; })
        .sort(function (a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); })
        .slice(-80);
      var t3ExBest = Object.assign({}, cloudObj.examBest || {});
      var t3LocalExBest = localObj.examBest && typeof localObj.examBest === "object" ? localObj.examBest : {};
      Object.keys(t3LocalExBest).forEach(function (eid) {
        var lb = t3LocalExBest[eid];
        var cb = t3ExBest[eid];
        if (!cb || (Number(lb && lb.totalScore) || 0) >= (Number(cb && cb.totalScore) || 0)) t3ExBest[eid] = lb;
      });
      out.examBest = t3ExBest;
      var t3ExHistMap = Object.create(null);
      (Array.isArray(cloudObj.examHistory) ? cloudObj.examHistory : []).concat(
        Array.isArray(localObj.examHistory) ? localObj.examHistory : []
      ).forEach(function (h) {
        if (!h) return;
        t3ExHistMap[String(h.examId || "") + "_" + String(h.ts || 0)] = h;
      });
      out.examHistory = Object.keys(t3ExHistMap).map(function (hk) { return t3ExHistMap[hk]; })
        .sort(function (a, b) { return (Number(a.ts) || 0) - (Number(b.ts) || 0); })
        .slice(-80);
      var lPlan = localObj.plan && typeof localObj.plan === "object" ? localObj.plan : null;
      var cPlan = cloudObj.plan && typeof cloudObj.plan === "object" ? cloudObj.plan : null;
      if (lPlan && cPlan) {
        out.plan = (Number(lPlan.createdAt) || 0) >= (Number(cPlan.createdAt) || 0) ? lPlan : cPlan;
      } else {
        out.plan = lPlan || cPlan || out.plan;
      }
      if (localObj.accent === "en-GB" || localObj.accent === "en-US") out.accent = localObj.accent;
      else if (cloudObj.accent === "en-GB" || cloudObj.accent === "en-US") out.accent = cloudObj.accent;
    } else if (key === "lms_ielts_listening_v1") {
      delete out.mastered;
      var ilAtt = Object.assign({}, cloudObj.attempts || {});
      var ilLocAtt = localObj.attempts && typeof localObj.attempts === "object" ? localObj.attempts : {};
      Object.keys(ilLocAtt).forEach(function (tid) {
        var la = ilLocAtt[tid] || {};
        var ca = ilAtt[tid] || {};
        var lLastAt = Number(la.lastAt) || 0;
        var cLastAt = Number(ca.lastAt) || 0;
        var pickLatest = lLastAt >= cLastAt ? la : ca;
        ilAtt[tid] = {
          bestRaw: numMax(la.bestRaw, ca.bestRaw),
          bestBand: numMax(la.bestBand, ca.bestBand),
          count: numMax(la.count, ca.count),
          lastRaw: pickLatest.lastRaw !== undefined ? pickLatest.lastRaw : (la.lastRaw || ca.lastRaw || 0),
          lastBand: pickLatest.lastBand !== undefined ? pickLatest.lastBand : (la.lastBand || ca.lastBand || 0),
          lastAt: numMax(lLastAt, cLastAt)
        };
      });
      out.attempts = ilAtt;
      var ilDrafts = Object.assign({}, cloudObj.drafts || {});
      var ilLocDrafts = localObj.drafts && typeof localObj.drafts === "object" ? localObj.drafts : {};
      function countFilledDraft(d) {
        if (!d || typeof d !== "object") return 0;
        return Object.keys(d).filter(function (k) { return String(d[k] || "").trim().length > 0; }).length;
      }
      Object.keys(ilLocDrafts).forEach(function (tid) {
        if (countFilledDraft(ilLocDrafts[tid]) >= countFilledDraft(ilDrafts[tid])) {
          ilDrafts[tid] = ilLocDrafts[tid];
        }
      });
      out.drafts = ilDrafts;
      var lMaxTs = 0, cMaxTs = 0;
      Object.keys(ilLocAtt).forEach(function (k) { lMaxTs = Math.max(lMaxTs, Number(ilLocAtt[k] && ilLocAtt[k].lastAt) || 0); });
      Object.keys(cloudObj.attempts || {}).forEach(function (k) { cMaxTs = Math.max(cMaxTs, Number(cloudObj.attempts[k] && cloudObj.attempts[k].lastAt) || 0); });
      out.lastTestId = lMaxTs >= cMaxTs
        ? (localObj.lastTestId || cloudObj.lastTestId || "")
        : (cloudObj.lastTestId || localObj.lastTestId || "");
    } else if (key === "lms_study_activity_v1") {
      delete out.mastered;
      out.studyDays = unionStrings(localObj.studyDays, cloudObj.studyDays)
        .filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(String(d)); })
        .sort()
        .slice(-365);
      out.visitDays = unionStrings(localObj.visitDays, cloudObj.visitDays)
        .filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(String(d)); })
        .sort()
        .slice(-365);
      out.visitCount = numMax(localObj.visitCount, cloudObj.visitCount);
      out.lastStudyMs = numMax(localObj.lastStudyMs, cloudObj.lastStudyMs);
      var lf = Number(localObj.firstSeenMs) || 0;
      var cf = Number(cloudObj.firstSeenMs) || 0;
      out.firstSeenMs = (lf && cf) ? Math.min(lf, cf) : (lf || cf || Date.now());
      out.sessions = numMax(localObj.sessions, cloudObj.sessions);
    } else if (key === "ket_referral_v1") {
      delete out.mastered;
      var pickLocalRef = (Number(localObj.appliedAt) || 0) >= (Number(cloudObj.appliedAt) || 0);
      out.code = pickLocalRef
        ? (localObj.code || cloudObj.code || "")
        : (cloudObj.code || localObj.code || "");
      out.appliedAt = Math.max(Number(localObj.appliedAt) || 0, Number(cloudObj.appliedAt) || 0);
      out.history = unionStrings(localObj.history, cloudObj.history);
    }
    return out;
  }

  function summarizeTourismQuiz(obj) {
    var bs = obj && obj.bestScores && typeof obj.bestScores === "object" ? obj.bestScores : {};
    var keys = Object.keys(bs);
    var pctSum = 0;
    keys.forEach(function (k) { pctSum += Number(bs[k] && bs[k].pct) || 0; });
    return {
      mastered: obj && Array.isArray(obj.masteredIds) ? obj.masteredIds.length : 0,
      wrong: obj && Array.isArray(obj.wrongIds) ? obj.wrongIds.length : 0,
      bestAvg: keys.length ? Math.round(pctSum / keys.length) : 0,
      attempts: obj && Array.isArray(obj.history) ? obj.history.length : 0
    };
  }

  function summarizeSpeaking(obj) {
    return {
      learned: obj && Array.isArray(obj.learnedIds) ? obj.learnedIds.length : 0,
      bookmarked: obj && Array.isArray(obj.bookmarkedIds) ? obj.bookmarkedIds.length : 0
    };
  }

  function summarizeCsvh(obj) {
    var hist = obj && Array.isArray(obj.examHistory) ? obj.examHistory : [];
    var best10 = 0;
    hist.forEach(function (h) {
      var t = Number(h && h.total) || 0;
      if (t > best10) best10 = t;
    });
    return {
      mastered: obj && Array.isArray(obj.masteredIds) ? obj.masteredIds.length : 0,
      wrong: obj && Array.isArray(obj.wrongIds) ? obj.wrongIds.length : 0,
      exams: hist.length,
      best10: Math.round(best10 * 10) / 10
    };
  }

  function summarizeAcademicCourse(obj) {
    var hist = obj && Array.isArray(obj.examHistory) ? obj.examHistory : [];
    var bestPct = 0;
    hist.forEach(function (h) {
      var tot = Number(h && h.total) || 0;
      var sc = Number(h && h.score) || 0;
      var pct = Number(h && h.pct) || (tot > 0 ? Math.round((sc / tot) * 100) : 0);
      if (pct > bestPct) bestPct = pct;
    });
    return {
      mastered: obj && Array.isArray(obj.masteredIds) ? obj.masteredIds.length : 0,
      wrong: obj && Array.isArray(obj.wrongIds) ? obj.wrongIds.length : 0,
      attempts: Number(obj && obj.attempts) || 0,
      exams: hist.length,
      bestPct: bestPct
    };
  }

  function summarizeToeic300(obj) {
    var hist = obj && Array.isArray(obj.history) ? obj.history : [];
    var exBest = obj && obj.examBest && typeof obj.examBest === "object" ? obj.examBest : {};
    var exIds = Object.keys(exBest);
    var bestExScore = 0;
    exIds.forEach(function (id) {
      var sc = Number(exBest[id] && exBest[id].totalScore) || 0;
      if (sc > bestExScore) bestExScore = sc;
    });
    return {
      mastered: obj && Array.isArray(obj.masteredWords) ? obj.masteredWords.length : 0,
      completedTopics: obj && Array.isArray(obj.completedTopics) ? obj.completedTopics.length : 0,
      reviewCount: obj && Array.isArray(obj.reviewWords) ? obj.reviewWords.length : 0,
      quizzes: hist.length,
      examsDone: exIds.length,
      bestExamScore: bestExScore
    };
  }

  function getCurrentMonthKey() {
    return getTodayKey().slice(0, 7);
  }

  function monthKeyFromMs(ms) {
    var n = Number(ms) || 0;
    if (!n) return getCurrentMonthKey();
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Ho_Chi_Minh",
        year: "numeric",
        month: "2-digit"
      }).format(new Date(n));
    } catch (_e) {
      var d = new Date(n + 7 * 3600000);
      return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0");
    }
  }

  function safePublicDisplayName(displayName, uid) {
    var raw = String(displayName || "").replace(/\s+/g, " ").trim();
    var suffix = String(uid || "LMS").replace(/[^a-zA-Z0-9]/g, "").slice(-4).toUpperCase() || "0001";
    if (!raw || raw.indexOf("@") >= 0 || /(gmail|googlemail|yahoo|outlook|hotmail|icloud)\./i.test(raw)) {
      return "Học viên #" + suffix;
    }
    return raw.slice(0, 60);
  }

  function parseDayToUtcNum(dayStr) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dayStr || ""));
    if (!m) return NaN;
    return Math.floor(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86400000);
  }

  function computeStreakFromDays(daysArr, todayKey) {
    var uniqMap = Object.create(null);
    var nums = [];
    (Array.isArray(daysArr) ? daysArr : []).forEach(function (d) {
      var n = parseDayToUtcNum(d);
      if (!isNaN(n) && !uniqMap[n]) {
        uniqMap[n] = true;
        nums.push(n);
      }
    });
    nums.sort(function (a, b) { return a - b; });
    if (!nums.length) return { streakDays: 0, longestStreak: 0, activeDays: 0 };

    var longest = 1;
    var cur = 1;
    for (var i = 1; i < nums.length; i++) {
      if (nums[i] === nums[i - 1] + 1) {
        cur += 1;
        if (cur > longest) longest = cur;
      } else {
        cur = 1;
      }
    }
    var todayNum = parseDayToUtcNum(todayKey || getTodayKey());
    var lastNum = nums[nums.length - 1];
    var streak = 0;
    if (!isNaN(todayNum) && (lastNum === todayNum || lastNum === todayNum - 1)) {
      streak = 1;
      for (var j = nums.length - 1; j > 0; j--) {
        if (nums[j] === nums[j - 1] + 1) streak += 1;
        else break;
      }
    }
    return { streakDays: streak, longestStreak: longest, activeDays: nums.length };
  }

  function readLocalActivity() {
    var a = safeParse(localStorage.getItem(ACTIVITY_KEY)) || {};
    var days = Array.isArray(a.studyDays) ? a.studyDays.filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(String(d)); }) : [];
    var vDays = Array.isArray(a.visitDays) ? a.visitDays.filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(String(d)); }) : [];
    return {
      studyDays: days,
      visitDays: vDays,
      visitCount: Math.max(Number(a.visitCount) || 0, vDays.length),
      lastStudyMs: Number(a.lastStudyMs) || 0,
      firstSeenMs: Number(a.firstSeenMs) || knownFirstSeenMs || 0,
      sessions: Number(a.sessions) || 0
    };
  }

  function recordWebVisitTouch() {
    if (isPortalPage(pageKey)) return readLocalActivity();
    try {
      var today = getTodayKey();
      var flagKey = "lms_user_visit_session_" + today;
      var alreadyThisSession = sessionStorage.getItem(flagKey) === "1";
      var a = readLocalActivity();
      var changed = false;
      if (!a.firstSeenMs) { a.firstSeenMs = Date.now(); changed = true; }
      if (a.visitDays.indexOf(today) < 0) {
        a.visitDays.push(today);
        a.visitDays = a.visitDays.sort().slice(-365);
        changed = true;
      }
      if (!alreadyThisSession) {
        a.visitCount = (Number(a.visitCount) || 0) + 1;
        sessionStorage.setItem(flagKey, "1");
        changed = true;
      }
      if (changed) {
        internalWrite = true;
        try {
          rawSetItem.call(localStorage, ACTIVITY_KEY, JSON.stringify(a));
        } finally {
          internalWrite = false;
        }
      }
      return a;
    } catch (_e) {
      return readLocalActivity();
    }
  }

  function recordStudyTouch(reasonKey) {
    try {
      var a = readLocalActivity();
      var today = getTodayKey();
      if (a.studyDays.indexOf(today) < 0) {
        a.studyDays.push(today);
        a.studyDays = a.studyDays.sort().slice(-365);
      }
      var now = Date.now();
      if (!a.firstSeenMs) a.firstSeenMs = now;
      if (now - (a.lastStudyMs || 0) > 20 * 60000) a.sessions = (a.sessions || 0) + 1;
      a.lastStudyMs = now;
      if (reasonKey) a.lastKey = String(reasonKey);
      internalWrite = true;
      try {
        rawSetItem.call(localStorage, ACTIVITY_KEY, JSON.stringify(a));
      } finally {
        internalWrite = false;
      }
      return a;
    } catch (_e) {
      return readLocalActivity();
    }
  }

  function readLocalCaptureLog() {
    var c = safeParse(localStorage.getItem(CAPTURE_LOG_KEY)) || {};
    var byMonth = c.byMonth && typeof c.byMonth === "object" ? c.byMonth : {};
    return {
      captureCount: Math.max(Number(c.captureCount) || 0, knownCloudCaptureCount),
      captureRecordCount: Math.max(Number(c.captureRecordCount) || 0, knownCloudCaptureRecord),
      captureShotCount: Math.max(Number(c.captureShotCount) || 0, knownCloudCaptureShot),
      capturePrintCount: Math.max(Number(c.capturePrintCount) || 0, knownCloudCapturePrint),
      lastCaptureMs: Number(c.lastCaptureMs) || 0,
      lastCaptureType: String(c.lastCaptureType || "").slice(0, 32),
      lastCapturePage: String(c.lastCapturePage || "").slice(0, 40),
      byMonth: byMonth
    };
  }

  function ensureMonthBucket(map, ym) {
    if (!/^\d{4}-\d{2}$/.test(String(ym || ""))) return null;
    if (!map[ym]) {
      map[ym] = { points: 0, mastered: 0, visits: 0, activeDays: 0, captures: 0, rec: 0, shot: 0, prt: 0 };
    }
    return map[ym];
  }

  function trimMonthlyStats(map) {
    var keys = Object.keys(map || {}).filter(function (k) { return /^\d{4}-\d{2}$/.test(k); }).sort().slice(-24);
    var out = {};
    keys.forEach(function (k) {
      var m = map[k] || {};
      out[k] = {
        points: Math.min(500000, Math.max(0, Math.round(Number(m.points) || 0))),
        mastered: Math.min(100000, Math.max(0, Math.round(Number(m.mastered) || 0))),
        visits: Math.min(100000, Math.max(0, Math.round(Number(m.visits) || 0))),
        activeDays: Math.min(31, Math.max(0, Math.round(Number(m.activeDays) || 0))),
        captures: Math.min(100000, Math.max(0, Math.round(Number(m.captures) || 0))),
        rec: Math.min(100000, Math.max(0, Math.round(Number(m.rec) || 0))),
        shot: Math.min(100000, Math.max(0, Math.round(Number(m.shot) || 0))),
        prt: Math.min(100000, Math.max(0, Math.round(Number(m.prt) || 0)))
      };
    });
    return out;
  }

  function computeLeaderboardPayload(profile, snap, activity, capInfo, existingPub) {
    var u = profile || {};
    var s = snap || {};
    var act = activity || {};
    var cap = capInfo || {};
    var prevPub = existingPub || {};
    var today = getTodayKey();
    var curMonth = getCurrentMonthKey();
    var uniqueM = Number(s.uniqueMastered) || 0;
    var ltTests = Number(s.ketListening && s.ketListening.testsCompleted) || 0;
    var ltAttempts = Number(s.ketListening && s.ketListening.totalAttempts) || 0;
    var krMatches = Number(s.ketKrunker && s.ketKrunker.matches) || 0;
    var ktdlM = Number(s.quizKtdl && s.quizKtdl.mastered) || 0;
    var ktdlAtt = Number(s.quizKtdl && s.quizKtdl.attempts) || 0;
    var dldlM = Number(s.quizDldl && s.quizDldl.mastered) || 0;
    var dldlAtt = Number(s.quizDldl && s.quizDldl.attempts) || 0;
    var sp12L = Number(s.speakingTa12 && s.speakingTa12.learned) || 0;
    var sp34L = Number(s.speakingTa34 && s.speakingTa34.learned) || 0;
    var csvhM = Number(s.quizCsvh && s.quizCsvh.mastered) || 0;
    var csvhEx = Number(s.quizCsvh && s.quizCsvh.exams) || 0;
    var qthM = Number(s.quizQth && s.quizQth.mastered) || 0;
    var qthEx = Number(s.quizQth && s.quizQth.exams) || 0;
    var ktcbM = Number(s.quizKtcb && s.quizKtcb.mastered) || 0;
    var ktcbEx = Number(s.quizKtcb && s.quizKtcb.exams) || 0;
    var ctdlM = Number(s.quizCtdl && s.quizCtdl.mastered) || 0;
    var ctdlEx = Number(s.quizCtdl && s.quizCtdl.exams) || 0;
    var trietM = Number(s.quizTriet && s.quizTriet.mastered) || 0;
    var trietEx = Number(s.quizTriet && s.quizTriet.exams) || 0;
    var tlgtM = Number(s.quizTlgt && s.quizTlgt.mastered) || 0;
    var tlhdcM = Number(s.quizTlhdc && s.quizTlhdc.mastered) || 0;
    var tlhdcEx = Number(s.quizTlhdc && s.quizTlhdc.exams) || 0;
    var pldcM = Number(s.quizPldc && s.quizPldc.mastered) || 0;
    var toeicM = Number(s.toeic300 && s.toeic300.mastered) || 0;
    var toeicQ = Number(s.toeic300 && s.toeic300.quizzes) || 0;
    var toeicEx = Number(s.toeic300 && s.toeic300.examsDone) || 0;
    var quizTotal = ktdlM + dldlM + csvhM + qthM + ktcbM + ctdlM + trietM + tlgtM + tlhdcM + pldcM;
    var speakingTotal = sp12L + sp34L;
    var totalMastered = uniqueM + quizTotal + speakingTotal + ltTests + toeicM + toeicEx;

    var days = Array.isArray(act.studyDays) ? act.studyDays.slice() : [];
    var vDays = Array.isArray(act.visitDays) ? act.visitDays.slice() : [];
    var st = computeStreakFromDays(days, today);
    var activeDays = st.activeDays;
    var streakDays = st.streakDays;
    var longestStreak = st.longestStreak;
    if (totalMastered > 0 && activeDays === 0) {
      activeDays = 1;
      streakDays = 1;
      longestStreak = 1;
    }

    var nowMs = Date.now();
    var lastSeenMs = Number(u.lastSeenMs) || nowMs;
    var lastStudyMs = Number(act.lastStudyMs) || (totalMastered > 0 ? lastSeenMs : 0);
    var firstSeenMs = Number(act.firstSeenMs) || Number(u.firstSeenMs) || lastSeenMs || nowMs;
    var histAttempts = ltAttempts + krMatches + ktdlAtt + dldlAtt + csvhEx + qthEx + ktcbEx + ctdlEx + trietEx + tlhdcEx + toeicQ;
    var visitCount = Math.min(100000, Math.max(
      1,
      Number(act.visitCount) || 0,
      Number(u.visitCount) || 0,
      Number(prevPub.visitCount) || 0,
      vDays.length,
      activeDays,
      histAttempts > 0 ? histAttempts : 1
    ));

    // Reconstruct per-month historical stats from existingPub + studyDays/visitDays + rawJson histories + lastSeenMs
    var mMap = {};
    if (prevPub.monthlyStats && typeof prevPub.monthlyStats === "object") {
      Object.keys(prevPub.monthlyStats).forEach(function (ym) {
        var b = ensureMonthBucket(mMap, ym);
        var pm = prevPub.monthlyStats[ym] || {};
        if (b) {
          b.points = Math.max(b.points, Number(pm.points) || 0);
          b.mastered = Math.max(b.mastered, Number(pm.mastered) || 0);
          b.visits = Math.max(b.visits, Number(pm.visits) || 0);
          b.activeDays = Math.max(b.activeDays, Number(pm.activeDays) || 0);
          b.captures = Math.max(b.captures, Number(pm.captures) || 0);
          b.rec = Math.max(b.rec, Number(pm.rec) || 0);
          b.shot = Math.max(b.shot, Number(pm.shot) || 0);
          b.prt = Math.max(b.prt, Number(pm.prt) || 0);
        }
      });
    }

    // Count distinct studyDays & visitDays per month
    var studyDaysByMonth = Object.create(null);
    days.forEach(function (d) {
      var ym = String(d).slice(0, 7);
      if (!/^\d{4}-\d{2}$/.test(ym)) return;
      if (!studyDaysByMonth[ym]) studyDaysByMonth[ym] = Object.create(null);
      studyDaysByMonth[ym][d] = true;
    });
    Object.keys(studyDaysByMonth).forEach(function (ym) {
      var b = ensureMonthBucket(mMap, ym);
      var cnt = Object.keys(studyDaysByMonth[ym]).length;
      if (b) {
        b.activeDays = Math.max(b.activeDays, cnt);
        b.visits = Math.max(b.visits, cnt);
      }
    });

    var visitDaysByMonth = Object.create(null);
    vDays.forEach(function (d) {
      var ym = String(d).slice(0, 7);
      if (!/^\d{4}-\d{2}$/.test(ym)) return;
      if (!visitDaysByMonth[ym]) visitDaysByMonth[ym] = Object.create(null);
      visitDaysByMonth[ym][d] = true;
    });
    Object.keys(visitDaysByMonth).forEach(function (ym) {
      var b = ensureMonthBucket(mMap, ym);
      var cnt = Object.keys(visitDaysByMonth[ym]).length;
      if (b) b.visits = Math.max(b.visits, cnt);
    });

    // Extract historical timestamps from rawJson (Listening, KTDL, DLDL, CSVH)
    var rawJson = (s.rawJson && typeof s.rawJson === "object") ? s.rawJson : ((u.rawJson && typeof u.rawJson === "object") ? u.rawJson : null);
    if (rawJson) {
      var ltRaw = safeParse(rawJson.ket_listening_v1);
      if (ltRaw && Array.isArray(ltRaw.history)) {
        ltRaw.history.forEach(function (h) {
          if (!h || !h.ts) return;
          var ym = monthKeyFromMs(h.ts);
          var b = ensureMonthBucket(mMap, ym);
          if (b) {
            b.visits = Math.max(b.visits, 1);
            b.activeDays = Math.max(b.activeDays, 1);
          }
          if (Number(h.ts) > 0 && Number(h.ts) < firstSeenMs) firstSeenMs = Number(h.ts);
        });
      }
      ["ket_quiz_ktdl_v1", "ket_quiz_dldl_v1"].forEach(function (qk) {
        var qr = safeParse(rawJson[qk]);
        if (qr && Array.isArray(qr.history)) {
          qr.history.forEach(function (h) {
            if (!h || !h.ts) return;
            var ym = monthKeyFromMs(h.ts);
            var b = ensureMonthBucket(mMap, ym);
            if (b) {
              b.visits = Math.max(b.visits, 1);
              b.activeDays = Math.max(b.activeDays, 1);
            }
            if (Number(h.ts) > 0 && Number(h.ts) < firstSeenMs) firstSeenMs = Number(h.ts);
          });
        }
      });
      var csRaw = safeParse(rawJson.lms_csvh_2026_v1);
      if (csRaw && Array.isArray(csRaw.examHistory)) {
        csRaw.examHistory.forEach(function (h) {
          if (!h || !h.ts) return;
          var ym = monthKeyFromMs(h.ts);
          var b = ensureMonthBucket(mMap, ym);
          if (b) {
            b.visits = Math.max(b.visits, 1);
            b.activeDays = Math.max(b.activeDays, 1);
          }
          if (Number(h.ts) > 0 && Number(h.ts) < firstSeenMs) firstSeenMs = Number(h.ts);
        });
      }
      ["lms_qth_v1", "lms_ktcb_v1", "lms_ctdl_v1", "lms_triet_v1", "lms_tlgt_v1", "lms_tlhdc_v1", "lms_pldc_v1", "lms_priv_ctcn2_v1"].forEach(function (ak) {
        var ar = safeParse(rawJson[ak]);
        if (ar && Array.isArray(ar.examHistory)) {
          ar.examHistory.forEach(function (h) {
            if (!h || !h.ts) return;
            var ym = monthKeyFromMs(h.ts);
            var b = ensureMonthBucket(mMap, ym);
            if (b) {
              b.visits = Math.max(b.visits, 1);
              b.activeDays = Math.max(b.activeDays, 1);
            }
            if (Number(h.ts) > 0 && Number(h.ts) < firstSeenMs) firstSeenMs = Number(h.ts);
          });
        }
      });
      var t3Raw = safeParse(rawJson.lms_toeic300_v1);
      if (t3Raw && Array.isArray(t3Raw.history)) {
        t3Raw.history.forEach(function (h) {
          if (!h || !h.ts) return;
          var ym = monthKeyFromMs(h.ts);
          var b = ensureMonthBucket(mMap, ym);
          if (b) {
            b.visits = Math.max(b.visits, 1);
            b.activeDays = Math.max(b.activeDays, 1);
          }
          if (Number(h.ts) > 0 && Number(h.ts) < firstSeenMs) firstSeenMs = Number(h.ts);
        });
      }
    }

    // Merge local/cloud per-month captures
    if (cap.byMonth && typeof cap.byMonth === "object") {
      Object.keys(cap.byMonth).forEach(function (ym) {
        var b = ensureMonthBucket(mMap, ym);
        var cm = cap.byMonth[ym] || {};
        if (b) {
          b.captures = Math.max(b.captures, Number(cm.captures) || 0);
          b.rec = Math.max(b.rec, Number(cm.rec) || 0);
          b.shot = Math.max(b.shot, Number(cm.shot) || 0);
          b.prt = Math.max(b.prt, Number(cm.prt) || 0);
        }
      });
    }

    var primaryMonth = monthKeyFromMs(lastStudyMs || lastSeenMs || nowMs);
    var pBucket = ensureMonthBucket(mMap, primaryMonth);

    // Count active study months
    var monthKeysAll = Object.keys(mMap);
    var activeMonthsCount = monthKeysAll.filter(function (k) {
      return (mMap[k].activeDays || 0) > 0 || (mMap[k].points || 0) > 0 || (mMap[k].mastered || 0) > 0;
    }).length;
    if (totalMastered > 0 && activeMonthsCount === 0) activeMonthsCount = 1;

    var studyPoints = Math.min(500000, Math.round(
      uniqueM * 2 +
      ltTests * 25 +
      ktdlM * 3 +
      dldlM * 3 +
      csvhM * 2 +
      csvhEx * 30 +
      (qthM + ktcbM + ctdlM + trietM + tlhdcM) * 2 +
      (qthEx + ktcbEx + ctdlEx + trietEx + tlhdcEx) * 30 +
      toeicM * 2 +
      toeicQ * 15 +
      toeicEx * 40 +
      sp12L * 4 +
      sp34L * 5 +
      activeDays * 20 +
      activeMonthsCount * 40 +
      visitCount * 3
    ));

    // Ensure primaryMonth holds at least the unallocated delta vs prior months so monthly totals stay faithful to all-time history
    if (pBucket) {
      var otherPts = 0;
      var otherMastered = 0;
      var otherVisits = 0;
      var otherCap = 0;
      var otherRec = 0;
      var otherShot = 0;
      var otherPrt = 0;
      Object.keys(mMap).forEach(function (ym) {
        if (ym === primaryMonth) return;
        otherPts += mMap[ym].points || 0;
        otherMastered += mMap[ym].mastered || 0;
        otherVisits += mMap[ym].visits || 0;
        otherCap += mMap[ym].captures || 0;
        otherRec += mMap[ym].rec || 0;
        otherShot += mMap[ym].shot || 0;
        otherPrt += mMap[ym].prt || 0;
      });
      pBucket.points = Math.max(pBucket.points, Math.max(0, studyPoints - otherPts));
      pBucket.mastered = Math.max(pBucket.mastered, Math.max(0, totalMastered - otherMastered));
      pBucket.visits = Math.max(pBucket.visits, Math.max(1, visitCount - otherVisits));
      if (pBucket.points > 0 || pBucket.mastered > 0) {
        pBucket.activeDays = Math.max(pBucket.activeDays, 1);
      }
      var capMonth = cap.lastCaptureMs ? monthKeyFromMs(cap.lastCaptureMs) : primaryMonth;
      var cBucket = ensureMonthBucket(mMap, capMonth) || pBucket;
      var totalCap = Math.max(0, Math.round(Number(cap.captureCount) || 0));
      var totalRec = Math.max(0, Math.round(Number(cap.captureRecordCount) || 0));
      var totalShot = Math.max(0, Math.round(Number(cap.captureShotCount) || 0));
      var totalPrt = Math.max(0, Math.round(Number(cap.capturePrintCount) || 0));
      var capDelta = Math.max(0, totalCap - otherCap);
      if (totalCap > 0 && capMonth === primaryMonth) {
        cBucket.captures = Math.max(cBucket.captures, capDelta);
        cBucket.rec = Math.max(cBucket.rec, Math.max(0, totalRec - otherRec));
        cBucket.shot = Math.max(cBucket.shot, Math.max(0, totalShot - otherShot));
        cBucket.prt = Math.max(cBucket.prt, Math.max(0, totalPrt - otherPrt));
      } else if (totalCap > 0) {
        cBucket.captures = Math.max(cBucket.captures, totalCap);
        cBucket.rec = Math.max(cBucket.rec, totalRec);
        cBucket.shot = Math.max(cBucket.shot, totalShot);
        cBucket.prt = Math.max(cBucket.prt, totalPrt);
      }
    }

    var cleanMonthly = trimMonthlyStats(mMap);
    var activeMonths = Object.keys(cleanMonthly).filter(function (k) {
      return (cleanMonthly[k].points || 0) > 0 || (cleanMonthly[k].mastered || 0) > 0;
    }).length;
    var lastMonth = Object.keys(cleanMonthly).sort().slice(-1)[0] || curMonth;
    var rawName = safePublicDisplayName(u.displayName, u.uid);
    var safePhoto = isSafePhotoUrl(u.photoURL) ? u.photoURL : "";

    return {
      uid: String(u.uid || ""),
      displayName: rawName,
      photoURL: safePhoto,
      visitCount: visitCount,
      studyPoints: studyPoints,
      streakDays: Math.min(1000, streakDays),
      longestStreak: Math.min(1000, longestStreak),
      activeDays: Math.min(1000, activeDays),
      activeMonths: Math.min(120, activeMonths),
      lastMonth: lastMonth,
      monthlyStats: cleanMonthly,
      totalMastered: Math.min(100000, totalMastered),
      uniqueMastered: Math.min(50000, uniqueM),
      quizTotal: Math.min(50000, quizTotal),
      listeningTests: Math.min(5000, ltTests),
      speakingTotal: Math.min(5000, speakingTotal),
      csvhMastered: Math.min(50000, csvhM),
      lastPage: String(u.lastPage || pageKey || "hub").slice(0, 40),
      lastSeenMs: lastSeenMs,
      lastStudyMs: lastStudyMs,
      firstSeenMs: firstSeenMs,
      captureCount: Math.max(0, Math.round(Number(cap.captureCount) || 0)),
      captureRecordCount: Math.max(0, Math.round(Number(cap.captureRecordCount) || 0)),
      captureShotCount: Math.max(0, Math.round(Number(cap.captureShotCount) || 0)),
      capturePrintCount: Math.max(0, Math.round(Number(cap.capturePrintCount) || 0)),
      lastCaptureMs: Number(cap.lastCaptureMs) || 0,
      lastCaptureType: String(cap.lastCaptureType || "").slice(0, 32),
      lastCapturePage: String(cap.lastCapturePage || "").slice(0, 40)
    };
  }

  function computeUserSnapshot() {
    var play = safeParse(localStorage.getItem("ket_play_v1_state")) || {};
    var fire = safeParse(localStorage.getItem("ket_fire_br_v1")) || {};
    var krunker = safeParse(localStorage.getItem("ket_krunker_v1")) || {};
    var listening = safeParse(localStorage.getItem("ket_listening_v1")) || {};
    var qKtdl = safeParse(localStorage.getItem("ket_quiz_ktdl_v1")) || {};
    var qDldl = safeParse(localStorage.getItem("ket_quiz_dldl_v1")) || {};
    var spTa12 = safeParse(localStorage.getItem("ket_speaking_ta12_v1")) || {};
    var spTa34 = safeParse(localStorage.getItem("ket_speaking_ta34_v1")) || {};
    var qCsvh = safeParse(localStorage.getItem("lms_csvh_2026_v1")) || {};
    var qQth = safeParse(localStorage.getItem("lms_qth_v1")) || {};
    var qKtcb = safeParse(localStorage.getItem("lms_ktcb_v1")) || {};
    var qCtdl = safeParse(localStorage.getItem("lms_ctdl_v1")) || {};
    var qTriet = safeParse(localStorage.getItem("lms_triet_v1")) || {};
    var qTlgt = safeParse(localStorage.getItem("lms_tlgt_v1")) || {};
    var qTlhdc = safeParse(localStorage.getItem("lms_tlhdc_v1")) || {};
    var qPldc = safeParse(localStorage.getItem("lms_pldc_v1")) || {};
    var qPrivCtcn2 = safeParse(localStorage.getItem("lms_priv_ctcn2_v1")) || {};
    var t300 = safeParse(localStorage.getItem("lms_toeic300_v1")) || {};
    var actObj = readLocalActivity();
    var refObj = safeParse(localStorage.getItem("ket_referral_v1")) || {};

    var ltAtt = listening.attempts && typeof listening.attempts === "object" ? listening.attempts : {};
    var ltIds = Object.keys(ltAtt).filter(function (tid) { return ltAtt[tid] && (Number(ltAtt[tid].count) || 0) > 0; });
    var ltTotalAttempts = 0;
    var ltPctSum = 0;
    var ltFreeDone = 0;
    ltIds.forEach(function (tid) {
      ltTotalAttempts += Number(ltAtt[tid].count) || 0;
      ltPctSum += Number(ltAtt[tid].bestPct) || 0;
      if (/-t[12]$/.test(tid)) ltFreeDone += 1;
    });
    var ltHist = Array.isArray(listening.history) ? listening.history : [];
    var ltSkOk = {};
    var ltSkTot = {};
    ltHist.forEach(function (h) {
      if (!h || !h.bySkill) return;
      Object.keys(h.bySkill).forEach(function (sk) {
        ltSkOk[sk] = (ltSkOk[sk] || 0) + (Number(h.bySkill[sk].ok) || 0);
        ltSkTot[sk] = (ltSkTot[sk] || 0) + (Number(h.bySkill[sk].total) || 0);
      });
    });
    var weakestSkill = "";
    var weakestPct = 101;
    Object.keys(ltSkTot).forEach(function (sk) {
      if (!ltSkTot[sk]) return;
      var p = Math.round(((ltSkOk[sk] || 0) / ltSkTot[sk]) * 100);
      if (p < weakestPct) { weakestPct = p; weakestSkill = sk; }
    });

    var uniqueSet = Object.create(null);
    var lists = [play.mastered, fire.mastered, krunker.mastered];
    for (var i = 0; i < lists.length; i++) {
      var arr = Array.isArray(lists[i]) ? lists[i] : [];
      for (var j = 0; j < arr.length; j++) {
        uniqueSet[String(arr[j])] = true;
      }
    }

    var mistakeSet = Object.create(null);
    [play.mistakes, fire.mistakes].forEach(function (map) {
      if (!map || typeof map !== "object") return;
      Object.keys(map).forEach(function (k) {
        if ((Number(map[k]) || 0) > 0) mistakeSet[k] = true;
      });
    });

    var rawJson = {};
    STORAGE_KEYS.forEach(function (k) {
      var v = localStorage.getItem(k);
      if (v && safeParse(v)) rawJson[k] = v;
    });

    return {
      uniqueMastered: Object.keys(uniqueSet).length,
      mistakesCount: Object.keys(mistakeSet).length,
      ketPlay: {
        mastered: Array.isArray(play.mastered) ? play.mastered.length : 0,
        score: Number(play.score) || 0,
        streak: Number(play.streak) || 0,
        bestStreak: Number(play.bestStreak) || 0,
        mistakes: play.mistakes && typeof play.mistakes === "object" ? Object.keys(play.mistakes).length : 0
      },
      ketFire: {
        mastered: Array.isArray(fire.mastered) ? fire.mastered.length : 0,
        kills: Number(fire.kills) || 0,
        headshots: Number(fire.headshots) || 0,
        booyahs: Number(fire.booyahs) || 0,
        mistakes: fire.mistakes && typeof fire.mistakes === "object" ? Object.keys(fire.mistakes).length : 0
      },
      ketKrunker: {
        mastered: Array.isArray(krunker.mastered) ? krunker.mastered.length : 0,
        kr: Number(krunker.kr) || 0,
        totalKills: Number(krunker.totalKills) || 0,
        totalHs: Number(krunker.totalHs) || 0,
        matches: Number(krunker.matches) || 0,
        batchCount: Array.isArray(krunker.batchIds) ? krunker.batchIds.length : 0,
        passedCount: Array.isArray(krunker.passedInBatch) ? krunker.passedInBatch.length : 0,
        matchUnlocked: Boolean(krunker.matchUnlocked)
      },
      ketListening: {
        testsCompleted: ltIds.length,
        avgAccuracy: ltIds.length ? Math.round(ltPctSum / ltIds.length) : 0,
        totalAttempts: ltTotalAttempts,
        weakestSkill: weakestSkill,
        freeDone: ltFreeDone
      },
      quizKtdl: summarizeTourismQuiz(qKtdl),
      quizDldl: summarizeTourismQuiz(qDldl),
      speakingTa12: summarizeSpeaking(spTa12),
      speakingTa34: summarizeSpeaking(spTa34),
      quizCsvh: summarizeCsvh(qCsvh),
      quizQth: summarizeAcademicCourse(qQth),
      quizKtcb: summarizeAcademicCourse(qKtcb),
      quizCtdl: summarizeAcademicCourse(qCtdl),
      quizTriet: summarizeAcademicCourse(qTriet),
      quizTlgt: summarizeAcademicCourse(qTlgt),
      quizTlhdc: summarizeAcademicCourse(qTlhdc),
      quizPldc: summarizeAcademicCourse(qPldc),
      privCtcn2: summarizeAcademicCourse(qPrivCtcn2),
      toeic300: summarizeToeic300(t300),
      studyActivity: actObj,
      referralCode: String(refObj.code || "").trim().toUpperCase(),
      referralAppliedAt: Number(refObj.appliedAt) || 0,
      rawJson: rawJson
    };
  }

  function showToast(text, duration) {
    var existing = document.querySelector(".ka-toast");
    if (existing) existing.remove();
    var el = document.createElement("div");
    el.className = "ka-toast";
    el.textContent = text;
    document.body.appendChild(el);
    window.setTimeout(function () {
      if (el.parentNode) el.remove();
    }, duration || 2800);
  }

  function isGameplayActive() {
    var fpsHud = document.getElementById("fps-hud");
    if (fpsHud && !fpsHud.classList.contains("hidden")) return true;
    var gameScreen = document.getElementById("game-screen");
    if (gameScreen && !gameScreen.classList.contains("hidden")) return true;
    return false;
  }

  function updatePillVisibility() {
    if (!pillWrapEl) return;
    if (isGameplayActive()) {
      pillWrapEl.classList.add("ka-hidden-in-game");
    } else {
      pillWrapEl.classList.remove("ka-hidden-in-game");
    }
  }

  function watchGameplayVisibility() {
    var targets = [
      document.getElementById("fps-hud"),
      document.getElementById("game-screen")
    ].filter(Boolean);
    if (!targets.length || typeof MutationObserver !== "function") return;
    var observer = new MutationObserver(updatePillVisibility);
    targets.forEach(function (t) {
      observer.observe(t, { attributes: true, attributeFilter: ["class"] });
    });
  }

  function blockKeyBehindGate(e) {
    if (!gateEl) return;
    if (gateEl.contains(e.target)) return;
    e.stopPropagation();
    if (
      e.key === " " || e.key === "Tab" || e.key === "ArrowUp" || e.key === "ArrowDown" ||
      e.key === "PageUp" || e.key === "PageDown" || e.key === "Home" || e.key === "End" || e.key === "F1"
    ) {
      e.preventDefault();
    }
  }

  function removeLoginGate() {
    if (gateEl && gateEl.parentNode) gateEl.parentNode.removeChild(gateEl);
    gateEl = null;
    if (gateKeyHandler) {
      window.removeEventListener("keydown", gateKeyHandler, true);
      window.removeEventListener("keyup", gateKeyHandler, true);
      gateKeyHandler = null;
    }
    document.body.style.overflow = prevBodyOverflow;
  }

  function readGuestPreviewStore() {
    var l = null;
    var s = null;
    try { l = safeParse(localStorage.getItem(GUEST_PREVIEW_KEY)); } catch (_e1) {}
    try { s = safeParse(sessionStorage.getItem(GUEST_PREVIEW_KEY)); } catch (_e2) {}
    l = l || {};
    s = s || {};
    var elapsedMs = Math.max(0, Number(l.elapsedMs) || 0, Number(s.elapsedMs) || 0);
    var locked = Boolean(l.locked || s.locked);
    var reason = String(l.reason || s.reason || "");
    var lockedAt = Math.max(0, Number(l.lockedAt) || 0, Number(s.lockedAt) || 0);
    return { elapsedMs: elapsedMs, locked: locked, reason: reason, lockedAt: lockedAt };
  }

  function writeGuestPreviewStore(st) {
    var clean = {
      elapsedMs: Math.max(0, Math.round(Number(st && st.elapsedMs) || 0)),
      locked: Boolean(st && st.locked),
      reason: String((st && st.reason) || ""),
      lockedAt: Math.max(0, Math.round(Number(st && st.lockedAt) || 0))
    };
    var raw = JSON.stringify(clean);
    internalWrite = true;
    try {
      rawSetItem.call(localStorage, GUEST_PREVIEW_KEY, raw);
    } catch (_e1) {}
    finally {
      internalWrite = false;
    }
    try { sessionStorage.setItem(GUEST_PREVIEW_KEY, raw); } catch (_e2) {}
    return clean;
  }

  function isGuestPreviewExhausted(st) {
    var cur = st || readGuestPreviewStore();
    return Boolean(cur.locked || cur.elapsedMs >= GUEST_PREVIEW_SECONDS * 1000);
  }

  function formatCountdown(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var mm = String(Math.floor(s / 60)).padStart(2, "0");
    var ss = String(s % 60).padStart(2, "0");
    return mm + ":" + ss;
  }

  function getGuestPreviewState() {
    var st = readGuestPreviewStore();
    var limitMs = GUEST_PREVIEW_SECONDS * 1000;
    return {
      enabled: Boolean(requireLogin && guestPreviewEnabled),
      isStudyPage: isStudyPreviewPage(pageKey),
      pageKey: pageKey,
      signedIn: Boolean(currentUser),
      elapsedMs: st.elapsedMs,
      remainingSec: Math.max(0, Math.ceil((limitMs - st.elapsedMs) / 1000)),
      limitSec: GUEST_PREVIEW_SECONDS,
      scrollPctThreshold: GUEST_PREVIEW_SCROLL_PCT,
      locked: isGuestPreviewExhausted(st),
      reason: st.reason || guestLockedReason || ""
    };
  }

  function updateGuestTimerUi() {
    var el = document.getElementById("ka-guest-timer");
    if (!el) return;
    var st = readGuestPreviewStore();
    var rem = Math.max(0, Math.ceil((GUEST_PREVIEW_SECONDS * 1000 - st.elapsedMs) / 1000));
    el.textContent = "Xem thử " + formatCountdown(rem);
  }

  function pauseActiveMediaBehindGate() {
    try {
      var media = document.querySelectorAll("audio, video");
      for (var i = 0; i < media.length; i++) {
        try { media[i].pause(); } catch (_e1) {}
      }
    } catch (_e2) {}
    try {
      if (window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
        window.speechSynthesis.cancel();
      }
    } catch (_e3) {}
  }

  function clearGuestTimersAndListeners() {
    if (guestTickTimer) {
      window.clearInterval(guestTickTimer);
      guestTickTimer = null;
    }
    if (guestScrollHandler) {
      window.removeEventListener("scroll", guestScrollHandler);
      guestScrollHandler = null;
    }
    if (guestVisHandler) {
      document.removeEventListener("visibilitychange", guestVisHandler);
      guestVisHandler = null;
    }
  }

  function disconnectGuestGateObserver() {
    if (guestGateObserver) {
      try { guestGateObserver.disconnect(); } catch (_e) {}
      guestGateObserver = null;
    }
  }

  function stopGuestExperience() {
    clearGuestTimersAndListeners();
    disconnectGuestGateObserver();
    guestHasScrolled = false;
    guestLockedReason = "";
  }

  function installGuestGateSelfHeal() {
    if (typeof MutationObserver !== "function" || !document.body) return;
    disconnectGuestGateObserver();
    var observer = new MutationObserver(function () {
      if (guestReRendering || currentUser || !isStudyPreviewPage(pageKey)) return;
      var st = readGuestPreviewStore();
      if (!isGuestPreviewExhausted(st)) return;
      var existing = document.querySelector(".ka-gate-overlay");
      var hiddenViaStyle = false;
      if (existing) {
        var inlineOp = String(existing.style && existing.style.opacity || "").trim();
        var cs = null;
        try { cs = window.getComputedStyle(existing); } catch (_e) {}
        if (
          existing.hidden ||
          inlineOp === "0" ||
          existing.style.display === "none" ||
          existing.style.visibility === "hidden" ||
          !cs || cs.display === "none" || cs.visibility === "hidden"
        ) {
          hiddenViaStyle = true;
        }
      }
      if (!existing || hiddenViaStyle) {
        guestReRendering = true;
        try {
          observer.disconnect();
          renderLoginGate(false, { allowClose: false, mode: "preview_limit", reason: st.reason || guestLockedReason || "time" });
          observer.observe(document.body, { childList: true });
          if (gateEl) observer.observe(gateEl, { attributes: true, attributeFilter: ["style", "class", "hidden"] });
        } finally {
          guestReRendering = false;
        }
      }
    });
    observer.observe(document.body, { childList: true });
    if (gateEl) observer.observe(gateEl, { attributes: true, attributeFilter: ["style", "class", "hidden"] });
    guestGateObserver = observer;
  }

  function triggerGuestPreviewLock(reason) {
    if (currentUser || !isStudyPreviewPage(pageKey)) return;
    var cleanReason = reason === "scroll" ? "scroll" : "time";
    guestLockedReason = cleanReason;
    var st = readGuestPreviewStore();
    writeGuestPreviewStore({
      elapsedMs: Math.max(st.elapsedMs, cleanReason === "time" ? GUEST_PREVIEW_SECONDS * 1000 : st.elapsedMs),
      locked: true,
      reason: st.reason || cleanReason,
      lockedAt: st.lockedAt || Date.now()
    });
    clearGuestTimersAndListeners();
    if (pillWrapEl && pillWrapEl.parentNode) {
      pillWrapEl.parentNode.removeChild(pillWrapEl);
      pillWrapEl = null;
    }
    pauseActiveMediaBehindGate();
    guestReRendering = true;
    try {
      renderLoginGate(false, { allowClose: false, mode: "preview_limit", reason: cleanReason });
    } finally {
      guestReRendering = false;
    }
    installGuestGateSelfHeal();
  }

  function renderGuestPill() {
    if (isPortalPage(pageKey)) return;
    if (pillWrapEl && pillWrapEl.parentNode) pillWrapEl.parentNode.removeChild(pillWrapEl);

    var wrap = document.createElement("div");
    wrap.className = "ka-user-pill-wrap";
    var isStudy = isStudyPreviewPage(pageKey);
    var st = readGuestPreviewStore();
    var rem = Math.max(0, Math.ceil((GUEST_PREVIEW_SECONDS * 1000 - st.elapsedMs) / 1000));
    wrap.innerHTML =
      '<button type="button" class="ka-guest-pill" id="ka-guest-signin-pill" aria-label="Đăng nhập hoặc tạo tài khoản">' +
      USER_SVG +
      (isStudy
        ? '<span class="ka-guest-timer" id="ka-guest-timer">Xem thử ' + formatCountdown(rem) + '</span><span class="ka-guest-pill-cta">Đăng nhập</span>'
        : '<span class="ka-guest-pill-txt">Đăng nhập / Tạo nick</span>') +
      "</button>";

    document.body.appendChild(wrap);
    pillWrapEl = wrap;

    var btn = wrap.querySelector("#ka-guest-signin-pill");
    if (btn) {
      btn.addEventListener("click", function () {
        renderLoginGate(false, { allowClose: true, mode: "voluntary" });
      });
    }
    updatePillVisibility();
    watchGameplayVisibility();
  }

  function startGuestExperience() {
    stopGuestExperience();
    if (isPortalPage(pageKey) || !requireLogin) return;
    if (!guestPreviewEnabled) {
      renderLoginGate(false);
      return;
    }
    if (pageKey === "hub") {
      renderGuestPill();
      return;
    }

    var st = readGuestPreviewStore();
    if (isGuestPreviewExhausted(st)) {
      triggerGuestPreviewLock(st.reason || "time");
      return;
    }

    renderGuestPill();
    updateGuestTimerUi();

    guestTickTimer = window.setInterval(function () {
      if (currentUser || gateEl || document.visibilityState !== "visible") return;
      var cur = readGuestPreviewStore();
      if (isGuestPreviewExhausted(cur)) {
        triggerGuestPreviewLock(cur.reason || "time");
        return;
      }
      cur.elapsedMs = Math.min(GUEST_PREVIEW_SECONDS * 1000, cur.elapsedMs + 1000);
      writeGuestPreviewStore(cur);
      updateGuestTimerUi();
      if (cur.elapsedMs >= GUEST_PREVIEW_SECONDS * 1000) {
        triggerGuestPreviewLock("time");
      }
    }, 1000);

    guestVisHandler = function () {
      if (!currentUser && !gateEl && document.visibilityState === "visible") {
        var cur = readGuestPreviewStore();
        if (isGuestPreviewExhausted(cur)) {
          triggerGuestPreviewLock(cur.reason || "time");
        } else {
          updateGuestTimerUi();
        }
      }
    };
    document.addEventListener("visibilitychange", guestVisHandler);

    guestScrollHandler = function () {
      if (currentUser || gateEl) return;
      var docH = Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0);
      var maxScroll = docH - window.innerHeight;
      if (maxScroll < 320) return;
      var y = window.scrollY || window.pageYOffset || 0;
      if (y >= 240) guestHasScrolled = true;
      var pct = (y / maxScroll) * 100;
      var curSt = readGuestPreviewStore();
      if (guestHasScrolled && pct >= GUEST_PREVIEW_SCROLL_PCT && curSt.elapsedMs >= GUEST_PREVIEW_SCROLL_MIN_SEC * 1000) {
        triggerGuestPreviewLock("scroll");
      }
    };
    window.addEventListener("scroll", guestScrollHandler, { passive: true });
  }

  function renderLoginGate(previewMode, opts) {
    removeLoginGate();
    opts = opts || {};
    var isLimitMode = opts.mode === "preview_limit";
    var allowClose = isLimitMode ? false : Boolean(previewMode || opts.allowClose);
    var initialTab = opts.tab === "signup" ? "signup" : "signin";

    var overlay = document.createElement("div");
    overlay.className = "ka-gate-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "ka-gate-title");

    var card = document.createElement("div");
    card.className = "ka-gate-card";

    var intentUrl = getExternalBrowserIntentUrl(location.href);
    var webviewWarning = isInAppWebView()
      ? '<div class="ka-gate-msg warn">⚠ Bạn đang mở bằng trình duyệt trong app (Zalo/Messenger/FB) nên Google có thể chặn đăng nhập Google. Bạn vẫn dùng được <strong>Nickname + Mật khẩu</strong> bình thường!<br>' +
        (intentUrl
          ? '<a class="ka-ext-btn" href="' + escapeHtml(intentUrl) + '">🌐 Mở bằng Chrome</a> '
          : 'Hoặc bấm <strong>⋯ → Mở bằng Safari</strong>. ') +
        '<button type="button" class="ka-ext-btn" id="ka-copy-cur-url">📋 Copy link</button></div>'
      : "";

    var previewTop = isLimitMode
      ? ('<div class="ka-limit-badge">' + (opts.reason === "scroll" ? "📖 Đã xem hết đoạn đọc thử" : "⏱ Hết lượt xem thử") + "</div>")
      : (previewMode ? '<div class="ka-preview-badge">👁 Xem thử giao diện</div>' : "");

    var titleText = isLimitMode
      ? "Đăng nhập để xem tiếp miễn phí"
      : ("Đăng nhập " + escapeHtml(siteName));

    var subHtml = isLimitMode
      ? "Tạo nhanh Nickname &amp; mật khẩu (không cần Gmail) để mở tiếp phần Free và lưu tiến độ."
      : "Tạo Nickname &amp; mật khẩu để lưu tiến độ học — chỉ cần gắn Gmail khi mua VIP hoặc nhận thông báo.";

    var footHtml = isLimitMode
      ? ('<a class="ka-gate-home-link" href="' + escapeHtml(getHomeUrl()) + '">← Quay lại Trang chủ</a> · Miễn phí 0đ.')
      : (previewMode
        ? 'Chế độ xem thử cục bộ. <a href="' + escapeHtml(getAdminUrl()) + '">Quản trị</a>'
        : 'Tài khoản cá nhân bảo mật · <a href="' + escapeHtml(getAdminUrl()) + '">Quản trị</a>');

    card.innerHTML =
      (allowClose ? '<button type="button" class="ka-gate-close" id="ka-gate-close" aria-label="Đóng">✕</button>' : "") +
      previewTop +
      '<div class="ka-gate-logo" aria-hidden="true">🎓</div>' +
      '<h1 class="ka-gate-title" id="ka-gate-title">' + titleText + "</h1>" +
      '<p class="ka-gate-sub">' + subHtml + "</p>" +
      '<div class="ka-auth-tabs" role="tablist" aria-label="Chế độ tài khoản">' +
      '<button type="button" class="ka-auth-tab' + (initialTab === "signin" ? " active" : "") + '" data-ka-auth-tab="signin" role="tab" aria-selected="' + (initialTab === "signin") + '">Đăng nhập</button>' +
      '<button type="button" class="ka-auth-tab' + (initialTab === "signup" ? " active" : "") + '" data-ka-auth-tab="signup" role="tab" aria-selected="' + (initialTab === "signup") + '">Tạo nick mới</button>' +
      "</div>" +
      '<form id="ka-nick-form" class="ka-nick-form" autocomplete="on" novalidate>' +
      '<input type="text" id="ka-hp-field" class="ka-hp-field" tabindex="-1" autocomplete="off" aria-hidden="true" />' +
      '<label class="ka-field"><span>Nickname (3–24 ký tự)</span>' +
      '<input type="text" id="ka-nick-input" class="ka-input" placeholder="vd: minhanh2027" maxlength="24" autocomplete="username" required /></label>' +
      '<label class="ka-field"><span>Mật khẩu</span>' +
      '<div class="ka-pw-wrap"><input type="password" id="ka-pass-input" class="ka-input" placeholder="Ít nhất 6 ký tự" maxlength="64" autocomplete="' + (initialTab === "signup" ? "new-password" : "current-password") + '" required />' +
      '<button type="button" class="ka-pw-eye" id="ka-pw-toggle" aria-label="Hiện/ẩn mật khẩu">👁</button></div></label>' +
      '<label class="ka-field' + (initialTab === "signup" ? "" : " hidden") + '" id="ka-pass2-wrap"><span>Nhập lại mật khẩu</span>' +
      '<input type="password" id="ka-pass2-input" class="ka-input" placeholder="Nhập lại mật khẩu" maxlength="64" autocomplete="new-password" /></label>' +
      '<button type="submit" class="ka-nick-submit" id="ka-nick-submit-btn">' + (initialTab === "signup" ? "Tạo tài khoản ngay" : "Đăng nhập") + "</button>" +
      "</form>" +
      '<div id="ka-recovery-stage" class="ka-recovery-box hidden"></div>' +
      '<div class="ka-divider"><span>hoặc</span></div>' +
      '<button type="button" class="ka-google-btn" id="ka-google-signin-btn">' +
      GOOGLE_SVG +
      "<span>Đăng nhập bằng Google</span>" +
      "</button>" +
      webviewWarning +
      '<div id="ka-gate-status"></div>' +
      '<div class="ka-gate-foot">' + footHtml + "</div>";

    overlay.appendChild(card);
    document.body.appendChild(overlay);
    gateEl = overlay;

    prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    gateKeyHandler = blockKeyBehindGate;
    window.addEventListener("keydown", gateKeyHandler, true);
    window.addEventListener("keyup", gateKeyHandler, true);

    var closeBtn = card.querySelector("#ka-gate-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        removeLoginGate();
      });
    }

    var copyUrlBtn = card.querySelector("#ka-copy-cur-url");
    if (copyUrlBtn) {
      copyUrlBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(location.href).then(function () {
            copyUrlBtn.textContent = "✓ Đã copy!";
          }).catch(function () {
            window.prompt("Copy đường link này dán vào Chrome hoặc Safari:", location.href);
          });
        } else {
          window.prompt("Copy đường link này dán vào Chrome hoặc Safari:", location.href);
        }
      });
    }

    var curTab = initialTab;
    var statusBox = card.querySelector("#ka-gate-status");
    var formEl = card.querySelector("#ka-nick-form");
    var pass2Wrap = card.querySelector("#ka-pass2-wrap");
    var passInput = card.querySelector("#ka-pass-input");
    var pass2Input = card.querySelector("#ka-pass2-input");
    var nickInput = card.querySelector("#ka-nick-input");
    var hpInput = card.querySelector("#ka-hp-field");
    var submitBtn = card.querySelector("#ka-nick-submit-btn");
    var recStage = card.querySelector("#ka-recovery-stage");
    var signBtn = card.querySelector("#ka-google-signin-btn");

    function setGateMsg(kind, text) {
      if (!statusBox) return;
      statusBox.className = text ? ("ka-gate-msg " + kind) : "";
      statusBox.textContent = text || "";
    }

    if (opts.initialError) setGateMsg("err", opts.initialError);
    else if (lastRedirectNotice) setGateMsg("warn", lastRedirectNotice);

    card.querySelectorAll("[data-ka-auth-tab]").forEach(function (tb) {
      tb.addEventListener("click", function () {
        curTab = tb.getAttribute("data-ka-auth-tab") === "signup" ? "signup" : "signin";
        card.querySelectorAll("[data-ka-auth-tab]").forEach(function (x) {
          var act = x === tb;
          x.classList.toggle("active", act);
          x.setAttribute("aria-selected", String(act));
        });
        pass2Wrap.classList.toggle("hidden", curTab !== "signup");
        passInput.setAttribute("autocomplete", curTab === "signup" ? "new-password" : "current-password");
        submitBtn.textContent = curTab === "signup" ? "Tạo tài khoản ngay" : "Đăng nhập";
        setGateMsg("", "");
      });
    });

    var pwEye = card.querySelector("#ka-pw-toggle");
    if (pwEye && passInput) {
      pwEye.addEventListener("click", function () {
        var nextType = passInput.type === "password" ? "text" : "password";
        passInput.type = nextType;
        if (pass2Input) pass2Input.type = nextType;
        pwEye.textContent = nextType === "password" ? "👁" : "🙈";
      });
    }

    if (formEl) {
      formEl.addEventListener("submit", async function (e) {
        e.preventDefault();
        var nickVal = nickInput ? nickInput.value : "";
        var pwVal = passInput ? passInput.value : "";
        var hpVal = hpInput ? hpInput.value : "";
        if (hpVal) { setGateMsg("err", "Yêu cầu bị từ chối."); return; }

        if (curTab === "signup") {
          var pw2Val = pass2Input ? pass2Input.value : "";
          if (pwVal !== pw2Val) {
            setGateMsg("err", "Hai lần nhập mật khẩu chưa khớp.");
            return;
          }
          submitBtn.disabled = true;
          setGateMsg("info", "Đang tạo tài khoản...");
          var resUp = await signUpNickname(nickVal, pwVal, hpVal);
          submitBtn.disabled = false;
          if (!resUp.ok) {
            setGateMsg("err", resUp.error || "Không tạo được tài khoản.");
            return;
          }
          setGateMsg("", "");
          formEl.classList.add("hidden");
          card.querySelector(".ka-divider").classList.add("hidden");
          signBtn.classList.add("hidden");
          card.querySelector(".ka-auth-tabs").classList.add("hidden");
          recStage.classList.remove("hidden");
          recStage.innerHTML =
            '<div class="ka-rec-title">🎉 Tạo nick <strong>@' + escapeHtml(resUp.slug) + '</strong> thành công!</div>' +
            '<p class="ka-rec-desc">Lưu lại <strong>Mã khôi phục 1 lần</strong> này (chỉ hiện duy nhất lần này) để Admin hỗ trợ chuyển VIP nếu bạn quên mật khẩu:</p>' +
            '<div class="ka-rec-code" id="ka-rec-code-val">' + escapeHtml(resUp.recoveryCode) + "</div>" +
            '<div class="ka-rec-actions">' +
            '<button type="button" class="ka-rec-btn" id="ka-rec-copy">📋 Copy mã</button>' +
            '<button type="button" class="ka-rec-btn primary" id="ka-rec-done">Vào học ngay</button>' +
            "</div>";
          recStage.querySelector("#ka-rec-copy").addEventListener("click", function () {
            var b = this;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(resUp.recoveryCode).then(function () { b.textContent = "✓ Đã copy!"; }).catch(function () {});
            }
          });
          recStage.querySelector("#ka-rec-done").addEventListener("click", function () {
            removeLoginGate();
            showToast("Chào mừng @" + resUp.slug + "!");
          });
          return;
        }

        submitBtn.disabled = true;
        setGateMsg("info", "Đang đăng nhập...");
        var resIn = await signInNickname(nickVal, pwVal, hpVal);
        submitBtn.disabled = false;
        if (!resIn.ok) {
          setGateMsg("err", resIn.error || "Sai Nickname hoặc mật khẩu.");
          return;
        }
        removeLoginGate();
        showToast("Đã đăng nhập thành công!");
      });
    }

    signBtn.addEventListener("click", function () {
      if (previewMode && !configured) {
        setGateMsg(
          "info",
          "Đang ở chế độ xem thử cục bộ. Bạn có thể tạo & đăng nhập Nickname trực tiếp ở trên, hoặc bật Firebase để dùng Google Login."
        );
        return;
      }
      signBtn.disabled = true;
      setGateMsg("info", "Đang mở cửa sổ đăng nhập Google...");
      signInGoogle().catch(function (err) {
        signBtn.disabled = false;
        var code = (err && err.code) || "";
        var kind = (code === "auth/popup-closed-by-user" || code === "auth/popup-blocked" || code === "auth/in-app-webview") ? "warn" : "err";
        setGateMsg(kind, formatAuthError(err));
      });
    });
  }

  function renderSetupPill() {
    if (isPortalPage(pageKey)) return;
    if (sessionStorage.getItem(SETUP_DISMISS_KEY) === "1") return;
    if (pillWrapEl && pillWrapEl.parentNode) pillWrapEl.parentNode.removeChild(pillWrapEl);

    var pill = document.createElement("div");
    pill.className = "ka-setup-pill";
    pill.setAttribute("role", "region");
    pill.setAttribute("aria-label", "Trạng thái đăng nhập Google");
    pill.innerHTML =
      '<span class="ka-setup-dot" aria-hidden="true"></span>' +
      '<span class="ka-setup-label">Chưa bật Google Login</span>' +
      '<button type="button" class="ka-setup-btn" id="ka-btn-preview">👁 Xem thử</button>' +
      '<a class="ka-setup-btn amber" href="' + escapeHtml(getAdminUrl()) + '">⚙ Hướng dẫn</a>' +
      '<button type="button" class="ka-setup-x" id="ka-btn-dismiss" aria-label="Ẩn thông báo">✕</button>';

    document.body.appendChild(pill);
    pillWrapEl = pill;

    pill.querySelector("#ka-btn-preview").addEventListener("click", function () {
      renderLoginGate(true);
    });
    pill.querySelector("#ka-btn-dismiss").addEventListener("click", function () {
      sessionStorage.setItem(SETUP_DISMISS_KEY, "1");
      pill.remove();
      pillWrapEl = null;
    });

    updatePillVisibility();
    watchGameplayVisibility();
  }

  function closeProfileModal() {
    if (profileModalEl && profileModalEl.parentNode) profileModalEl.parentNode.removeChild(profileModalEl);
    profileModalEl = null;
  }

  function openProfileModal() {
    if (!currentUser) {
      renderLoginGate(false, { allowClose: true, mode: "voluntary" });
      return;
    }
    closeProfileModal();
    var eff = getEffectiveProfile(currentUser);
    var pendingPhoto = eff.photoURL || "";
    var pendingAccent = (window.LMSAccent && window.LMSAccent.get()) || eff.themeAccent || "crimson";
    var accents = (window.LMSAccent && typeof window.LMSAccent.list === "function")
      ? window.LMSAccent.list()
      : [{ id: "crimson", label: "Đỏ Sơn Mài", lightHex: "#9B1C2C" }];

    var ov = document.createElement("div");
    ov.className = "ka-profile-overlay";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", "Hồ sơ cá nhân, Avatar và Màu giao diện");

    var avaGridHtml = AVATAR_PRESETS.map(function (p) {
      var val = "preset:" + p.id;
      var active = pendingPhoto === val ? " active" : "";
      return '<button type="button" class="ka-ava-opt' + active + '" data-ava-preset="' + p.id + '" title="' + escapeHtml(p.label) + '" style="background:linear-gradient(135deg,' + p.bg1 + ',' + p.bg2 + ');">' + p.emoji + "</button>";
    }).join("");

    var accGridHtml = accents.map(function (a) {
      var active = pendingAccent === a.id ? " active" : "";
      return '<button type="button" class="ka-acc-opt' + active + '" data-acc-pick="' + a.id + '">' +
        '<span class="ka-acc-dot" style="background:' + a.lightHex + ';"></span>' +
        '<span>' + escapeHtml(a.label) + "</span></button>";
    }).join("");

    var gmailSectionHtml = eff.linkedEmail
      ? ('<div class="ka-link-gmail-box ok">📧 Đã liên kết Gmail: <strong>' + escapeHtml(eff.linkedEmail) + "</strong></div>")
      : ('<div class="ka-link-gmail-box"><span>Chưa liên kết Gmail — chỉ cần gắn khi mua VIP hoặc nhận thông báo.</span>' +
         '<button type="button" class="ka-rec-btn" id="ka-prof-link-gmail">📧 Liên kết Gmail</button></div>');

    ov.innerHTML =
      '<div class="ka-profile-card">' +
      '<div class="ka-prof-head"><h3>🎨 Hồ sơ, Avatar &amp; Màu sắc</h3>' +
      '<button type="button" class="ka-gate-close" id="ka-prof-close" aria-label="Đóng">✕</button></div>' +
      '<div class="ka-prof-ava-row">' +
      '<div id="ka-prof-ava-preview">' + renderAvatarMarkup(pendingPhoto, eff.displayName, "ka-avatar-lg") + "</div>" +
      '<div class="ka-prof-ava-actions">' +
      '<label class="ka-rec-btn" for="ka-prof-file">📷 Tải ảnh của bạn</label>' +
      '<input type="file" id="ka-prof-file" accept="image/png,image/jpeg,image/webp" class="ka-hp-field" />' +
      '<button type="button" class="ka-rec-btn" id="ka-prof-ava-clear">Xóa ảnh</button>' +
      '<small>PNG/JPG/WebP, tự cắt vuông 128px (&lt;38KB)</small>' +
      "</div></div>" +
      '<div class="ka-prof-lbl">Chọn nhanh Avatar có sẵn</div>' +
      '<div class="ka-ava-grid">' + avaGridHtml + "</div>" +
      '<label class="ka-field"><span>Tên hiển thị (không chứa @)</span>' +
      '<input type="text" id="ka-prof-name" class="ka-input" maxlength="32" value="' + escapeHtml(eff.displayName) + '" /></label>' +
      '<div class="ka-prof-lbl">Màu giao diện toàn web</div>' +
      '<div class="ka-accent-pick-grid">' + accGridHtml + "</div>" +
      gmailSectionHtml +
      '<div id="ka-prof-msg" class="ka-gate-msg hidden"></div>' +
      '<div class="ka-prof-foot">' +
      '<button type="button" class="ka-rec-btn" id="ka-prof-cancel">Hủy</button>' +
      '<button type="button" class="ka-rec-btn primary" id="ka-prof-save">💾 Lưu hồ sơ</button>' +
      "</div></div>";

    document.body.appendChild(ov);
    profileModalEl = ov;

    var msgBox = ov.querySelector("#ka-prof-msg");
    var previewBox = ov.querySelector("#ka-prof-ava-preview");
    var nameInp = ov.querySelector("#ka-prof-name");
    var fileInp = ov.querySelector("#ka-prof-file");

    function setProfMsg(kind, txt) {
      msgBox.className = txt ? ("ka-gate-msg " + kind) : "ka-gate-msg hidden";
      msgBox.textContent = txt || "";
    }
    function refreshPreview() {
      previewBox.innerHTML = renderAvatarMarkup(pendingPhoto, nameInp.value || eff.displayName, "ka-avatar-lg");
      ov.querySelectorAll("[data-ava-preset]").forEach(function (b) {
        b.classList.toggle("active", ("preset:" + b.getAttribute("data-ava-preset")) === pendingPhoto);
      });
    }

    ov.addEventListener("click", function (e) { if (e.target === ov) closeProfileModal(); });
    ov.querySelector("#ka-prof-close").addEventListener("click", closeProfileModal);
    ov.querySelector("#ka-prof-cancel").addEventListener("click", closeProfileModal);

    ov.querySelectorAll("[data-ava-preset]").forEach(function (b) {
      b.addEventListener("click", function () {
        pendingPhoto = "preset:" + b.getAttribute("data-ava-preset");
        refreshPreview();
        setProfMsg("", "");
      });
    });

    ov.querySelector("#ka-prof-ava-clear").addEventListener("click", function () {
      pendingPhoto = "";
      refreshPreview();
      setProfMsg("", "");
    });

    if (fileInp) {
      fileInp.addEventListener("change", async function () {
        var f = fileInp.files && fileInp.files[0];
        if (!f) return;
        setProfMsg("info", "Đang nén ảnh...");
        var r = await processAvatarFile(f);
        if (!r.ok) {
          setProfMsg("err", r.error || "Ảnh không hợp lệ.");
          return;
        }
        pendingPhoto = r.dataUrl;
        refreshPreview();
        setProfMsg("info", "✓ Đã nén ảnh (" + r.sizeKb + "KB). Bấm Lưu hồ sơ để áp dụng.");
      });
    }

    ov.querySelectorAll("[data-acc-pick]").forEach(function (b) {
      b.addEventListener("click", function () {
        pendingAccent = b.getAttribute("data-acc-pick") || "crimson";
        ov.querySelectorAll("[data-acc-pick]").forEach(function (x) { x.classList.toggle("active", x === b); });
        if (window.LMSAccent && typeof window.LMSAccent.set === "function") {
          window.LMSAccent.set(pendingAccent, { silent: true });
        }
      });
    });

    var linkBtn = ov.querySelector("#ka-prof-link-gmail");
    if (linkBtn) {
      linkBtn.addEventListener("click", async function () {
        linkBtn.disabled = true;
        setProfMsg("info", "Đang mở cửa sổ liên kết Gmail...");
        var r = await linkGoogleAccount();
        linkBtn.disabled = false;
        if (!r.ok) setProfMsg("err", r.error || "Không liên kết được Gmail.");
        else openProfileModal();
      });
    }

    ov.querySelector("#ka-prof-save").addEventListener("click", async function () {
      var saveBtn = this;
      saveBtn.disabled = true;
      var res = await updateUserProfile({
        displayName: nameInp.value,
        photoURL: pendingPhoto,
        themeAccent: pendingAccent
      });
      saveBtn.disabled = false;
      if (!res.ok) {
        setProfMsg("err", res.error || "Không lưu được hồ sơ.");
        return;
      }
      closeProfileModal();
      showToast("✓ Đã lưu hồ sơ cá nhân!");
    });
  }

  function renderUserPill(user) {
    if (pillWrapEl && pillWrapEl.parentNode) pillWrapEl.parentNode.removeChild(pillWrapEl);

    var wrap = document.createElement("div");
    wrap.className = "ka-user-pill-wrap";

    var snap = computeUserSnapshot();
    var eff = getEffectiveProfile(user);
    var displayName = eff.displayName || "Học viên";
    var avatarHtml = renderAvatarMarkup(eff.photoURL, displayName, "ka-avatar");
    var subMailHtml = eff.linkedEmail
      ? ("📧 " + escapeHtml(eff.linkedEmail))
      : ("@" + escapeHtml(eff.usernameSlug || "hocvien") + " · Chưa gắn Gmail");
    var adminLink = isAdminUser(user)
      ? '<a class="ka-menu-item" href="' + escapeHtml(getAdminUrl()) + '">📊 Quản trị</a>'
        + '<a class="ka-menu-item" href="' + escapeHtml(getPayrollUrl()) + '">💸 Lương CTV</a>'
      : "";
    var ctvLink = (!isAdminUser(user) && isCtvUser(user))
      ? '<a class="ka-menu-item" href="' + escapeHtml(getCtvUrl()) + '">🤝 Cổng CTV · VIP Full</a>'
      : "";
    var linkGmailItem = eff.linkedEmail
      ? ""
      : '<button type="button" class="ka-menu-item" id="ka-btn-link-gmail">📧 Liên kết Gmail thông báo</button>';

    wrap.innerHTML =
      '<div class="ka-user-menu hidden" id="ka-user-menu">' +
      '<div class="ka-menu-head">' +
      "<strong>" + escapeHtml(displayName) + "</strong>" +
      "<small>" + subMailHtml + "</small>" +
      "</div>" +
      '<div class="ka-menu-stat">' +
      '<span>Đã thuộc: <strong id="ka-menu-mastered">' + snap.uniqueMastered + " / " + TOTAL_VOCAB.toLocaleString("vi-VN") + "</strong></span>" +
      '<span id="ka-sync-status">' + escapeHtml(lastSyncedText) + "</span>" +
      "</div>" +
      '<button type="button" class="ka-menu-item" id="ka-btn-open-profile">🎨 Hồ sơ, Avatar &amp; Màu sắc</button>' +
      linkGmailItem +
      adminLink +
      ctvLink +
      '<button type="button" class="ka-menu-item" id="ka-btn-sync-now">☁ Đồng bộ ngay</button>' +
      '<button type="button" class="ka-menu-item danger" id="ka-btn-signout">↪ Đăng xuất</button>' +
      "</div>" +
      '<button type="button" class="ka-user-pill" id="ka-user-pill-btn" aria-expanded="false">' +
      avatarHtml +
      '<span class="ka-pill-name">' + escapeHtml(displayName) + "</span>" +
      '<span class="ka-sync-dot" id="ka-sync-dot" title="Trạng thái đồng bộ đám mây"></span>' +
      "</button>";

    document.body.appendChild(wrap);
    pillWrapEl = wrap;
    syncDotEl = wrap.querySelector("#ka-sync-dot");
    syncStatusTextEl = wrap.querySelector("#ka-sync-status");

    var menu = wrap.querySelector("#ka-user-menu");
    var btn = wrap.querySelector("#ka-user-pill-btn");

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = menu.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", String(!open));
      var mEl = wrap.querySelector("#ka-menu-mastered");
      if (mEl) mEl.textContent = computeUserSnapshot().uniqueMastered + " / " + TOTAL_VOCAB;
    });

    document.addEventListener("click", function (e) {
      if (!wrap.contains(e.target)) {
        menu.classList.add("hidden");
        btn.setAttribute("aria-expanded", "false");
      }
    });

    wrap.querySelector("#ka-btn-open-profile").addEventListener("click", function () {
      menu.classList.add("hidden");
      openProfileModal();
    });

    var lgBtn = wrap.querySelector("#ka-btn-link-gmail");
    if (lgBtn) {
      lgBtn.addEventListener("click", function () {
        menu.classList.add("hidden");
        linkGoogleAccount().then(function (r) {
          if (!r.ok && r.error) showToast(r.error, 3500);
        });
      });
    }

    wrap.querySelector("#ka-btn-sync-now").addEventListener("click", function () {
      syncNow({ force: true }).then(function () {
        showToast("☁ Đã đồng bộ tiến độ học lên đám mây!");
      }).catch(function () {
        showToast("⚠ Đồng bộ thất bại, sẽ tự thử lại.");
      });
    });

    wrap.querySelector("#ka-btn-signout").addEventListener("click", function () {
      signOutGoogle();
    });

    updatePillVisibility();
    watchGameplayVisibility();
  }

  function setSyncVisual(state, text) {
    lastSyncedText = text || lastSyncedText;
    if (syncDotEl) {
      syncDotEl.className = "ka-sync-dot" + (state === "syncing" ? " syncing" : state === "err" ? " err" : "");
    }
    if (syncStatusTextEl) syncStatusTextEl.textContent = lastSyncedText;
  }

  function applyNicknameFromGoogle(user) {
    if (!user || !user.displayName) return;
    var cleanName = String(user.displayName).trim().slice(0, MAX_NICK_LEN);
    if (!cleanName) return;

    internalWrite = true;
    try {
      ["ket_fire_br_v1", "ket_krunker_v1"].forEach(function (k) {
        var obj = safeParse(localStorage.getItem(k));
        if (!obj) return;
        if (isGenericNick(obj.nickname)) {
          obj.nickname = cleanName;
          rawSetItem.call(localStorage, k, JSON.stringify(obj));
        }
      });
    } finally {
      internalWrite = false;
    }
  }

  function hookStorageSync() {
    if (storageHooked) return;
    storageHooked = true;
    Storage.prototype.setItem = function (key, value) {
      rawSetItem.call(this, key, value);
      if (this === localStorage && !internalWrite) {
        if (STUDY_PROGRESS_KEYS.indexOf(key) >= 0) {
          recordStudyTouch(key);
        }
        if (currentUser && STORAGE_KEYS.indexOf(key) >= 0) {
          scheduleSync();
        }
      }
    };

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden" && currentUser && syncTimer) {
        window.clearTimeout(syncTimer);
        syncTimer = null;
        syncNow().catch(function () {});
      }
    });

    window.addEventListener("pagehide", function () {
      if (currentUser && syncTimer) {
        window.clearTimeout(syncTimer);
        syncTimer = null;
        syncNow().catch(function () {});
      }
    });
  }

  function scheduleSync() {
    setSyncVisual("syncing", "Đang chờ lưu...");
    if (syncTimer) window.clearTimeout(syncTimer);
    syncTimer = window.setTimeout(function () {
      syncTimer = null;
      syncNow().catch(function () {});
    }, 8000);
  }

  async function syncNow(opts) {
    if (!fb || !currentUser || currentUser.isDemoNick) return null;
    if (LMSDosGuard.isCircuitOpen()) return null;
    var force = Boolean(opts && opts.force);
    if (syncInFlight) {
      syncQueued = true;
      return null;
    }
    var snap = computeUserSnapshot();
    var eff = getEffectiveProfile(currentUser);
    var syncHash = JSON.stringify({
      d: eff.displayName,
      p: eff.photoURL,
      a: eff.themeAccent,
      l: eff.linkedEmail,
      u: snap.uniqueMastered,
      m: snap.mistakesCount,
      r: snap.rawJson
    });
    if (!force && !knownProfileDirty && _lastSyncWriteHash === syncHash && (Date.now() - _lastSyncWriteMs) < 10 * 60 * 1000) {
      return snap;
    }
    syncInFlight = true;
    setSyncVisual("syncing", "Đang đồng bộ...");
    try {
      var fs = fb.fsMod;
      var ref = fs.doc(fb.db, "users", currentUser.uid);
      var userDoc = {
        uid: currentUser.uid,
        email: currentUser.email || "",
        displayName: eff.displayName || currentUser.displayName || "",
        photoURL: eff.photoURL || currentUser.photoURL || "",
        themeAccent: eff.themeAccent || "crimson",
        authProvider: eff.authProvider || "google",
        linkedEmail: eff.linkedEmail || "",
        usernameSlug: eff.usernameSlug || "",
        lastPage: pageKey,
        lastSeenAt: fs.serverTimestamp(),
        updatedAt: fs.serverTimestamp(),
        uniqueMastered: snap.uniqueMastered,
        mistakesCount: snap.mistakesCount,
        ketPlay: snap.ketPlay,
        ketFire: snap.ketFire,
        ketKrunker: snap.ketKrunker,
        ketListening: snap.ketListening,
        quizKtdl: snap.quizKtdl,
        quizDldl: snap.quizDldl,
        speakingTa12: snap.speakingTa12,
        speakingTa34: snap.speakingTa34,
        quizCsvh: snap.quizCsvh,
        quizQth: snap.quizQth,
        quizKtcb: snap.quizKtcb,
        quizCtdl: snap.quizCtdl,
        quizTriet: snap.quizTriet,
        quizTlgt: snap.quizTlgt,
        quizTlhdc: snap.quizTlhdc,
        quizPldc: snap.quizPldc,
        privCtcn2: snap.privCtcn2,
        toeic300: snap.toeic300,
        studyActivity: snap.studyActivity,
        referralCode: snap.referralCode,
        referralAppliedAt: snap.referralAppliedAt,
        rawJson: snap.rawJson
      };
      if (eff.usernameSlug) userDoc.nickname = eff.displayName;
      if (eff.recoveryHint) userDoc.recoveryHint = eff.recoveryHint;
      if (eff.recoveryCodeHash) userDoc.recoveryCodeHash = eff.recoveryCodeHash;
      if (eff.createdAtMs) userDoc.createdAtMs = eff.createdAtMs;

      await fs.setDoc(ref, userDoc, { merge: true });
      _lastSyncWriteHash = syncHash;
      _lastSyncWriteMs = Date.now();
      knownProfileDirty = false;
      try { sessionStorage.setItem("lms_sync_hash_" + currentUser.uid, syncHash); } catch (_e) {}

      // Sync privacy-safe public summary to leaderboard_public/{uid} (throttled 90s unless key fields change)
      try {
        var capInfo = readLocalCaptureLog();
        var publicPageKey = isPrivateCoursePage(pageKey) ? "hub" : pageKey;
        var lbPayload = computeLeaderboardPayload({
          uid: currentUser.uid,
          email: currentUser.email || "",
          displayName: eff.displayName || currentUser.displayName || "",
          photoURL: eff.photoURL || currentUser.photoURL || "",
          lastPage: publicPageKey,
          lastSeenMs: Date.now(),
          firstSeenMs: knownFirstSeenMs || Date.now()
        }, snap, snap.studyActivity, capInfo, knownCloudLbDoc);
        var lbSig = [lbPayload.studyPoints, lbPayload.displayName, lbPayload.photoURL, lbPayload.captureCount].join("|");
        if (force || lbSig !== _lastLbWriteSig || (Date.now() - _lastLbWriteMs) >= 90000) {
          knownCloudLbDoc = lbPayload;
          lbPayload.updatedAt = fs.serverTimestamp();
          await fs.setDoc(fs.doc(fb.db, "leaderboard_public", currentUser.uid), lbPayload, { merge: true });
          _lastLbWriteSig = lbSig;
          _lastLbWriteMs = Date.now();
        }
      } catch (_lbErr) {
        // Non-fatal if Firestore Rules haven't published leaderboard_public yet
      }

      var now = new Date();
      var hh = String(now.getHours()).padStart(2, "0");
      var mm = String(now.getMinutes()).padStart(2, "0");
      setSyncVisual("ok", "Đã lưu " + hh + ":" + mm);
      document.dispatchEvent(new CustomEvent("ket-auth-synced", { detail: snap }));
      return snap;
    } catch (err) {
      LMSDosGuard.tripCircuitBreaker(err);
      setSyncVisual("err", "Lỗi đồng bộ");
      throw err;
    } finally {
      syncInFlight = false;
      if (syncQueued) {
        syncQueued = false;
        scheduleSync();
      }
    }
  }

  async function recordPageVisit() {
    if (!fb || isPortalPage(pageKey) || LMSDosGuard.isCircuitOpen()) return;
    var dayKey = getTodayKey();
    var dayFlagKey = "ket_visit_day_v2_" + dayKey;
    try { if (localStorage.getItem(dayFlagKey) === "1") return; } catch (_e) {}
    try { localStorage.setItem(dayFlagKey, "1"); } catch (_e) {}

    var jitterMs = 800 + Math.floor(Math.random() * 2700);
    window.setTimeout(async function () {
      if (!fb || LMSDosGuard.isCircuitOpen()) return;
      try {
        var fs = fb.fsMod;
        var isNewBrowser = localStorage.getItem(BROWSER_FLAG_KEY) !== "1";
        var summaryPayload = {
          totalVisits: fs.increment(1),
          pages: {},
          lastVisitAt: fs.serverTimestamp()
        };
        summaryPayload.pages[pageKey] = fs.increment(1);
        if (isNewBrowser) summaryPayload.uniqueBrowsers = fs.increment(1);

        var dailyPayload = {
          date: dayKey,
          total: fs.increment(1),
          pages: {},
          updatedAt: fs.serverTimestamp()
        };
        dailyPayload.pages[pageKey] = fs.increment(1);
        if (isNewBrowser) dailyPayload.uniqueBrowsers = fs.increment(1);

        await Promise.all([
          fs.setDoc(fs.doc(fb.db, "analytics", "summary"), summaryPayload, { merge: true }),
          fs.setDoc(fs.doc(fb.db, "analytics_daily", dayKey), dailyPayload, { merge: true })
        ]);

        if (isNewBrowser) localStorage.setItem(BROWSER_FLAG_KEY, "1");
      } catch (err) {
        LMSDosGuard.tripCircuitBreaker(err);
      }
    }, jitterMs);
  }

  async function recordCaptureAttempt(type, sourcePage) {
    var now = Date.now();
    if (now - lastCaptureSentMs < 2500) return false;
    lastCaptureSentMs = now;

    var cleanType = String(type || "screenshot").slice(0, 32);
    var cleanPage = String(sourcePage || pageKey || "academic").slice(0, 40);
    var isRec = cleanType === "screen_record";
    var isShot = cleanType === "printscreen" || cleanType === "shortcut";
    var isPrint = !isRec && !isShot;

    var log = readLocalCaptureLog();
    var ymNow = getCurrentMonthKey();
    if (!log.byMonth || typeof log.byMonth !== "object") log.byMonth = {};
    if (!log.byMonth[ymNow]) log.byMonth[ymNow] = { captures: 0, rec: 0, shot: 0, prt: 0 };
    log.captureCount += 1;
    log.byMonth[ymNow].captures = (Number(log.byMonth[ymNow].captures) || 0) + 1;
    if (isRec) {
      log.captureRecordCount += 1;
      log.byMonth[ymNow].rec = (Number(log.byMonth[ymNow].rec) || 0) + 1;
    } else if (isShot) {
      log.captureShotCount += 1;
      log.byMonth[ymNow].shot = (Number(log.byMonth[ymNow].shot) || 0) + 1;
    } else {
      log.capturePrintCount += 1;
      log.byMonth[ymNow].prt = (Number(log.byMonth[ymNow].prt) || 0) + 1;
    }
    log.lastCaptureMs = now;
    log.lastCaptureType = cleanType;
    log.lastCapturePage = cleanPage;

    knownCloudCaptureCount = Math.max(knownCloudCaptureCount, log.captureCount);
    knownCloudCaptureRecord = Math.max(knownCloudCaptureRecord, log.captureRecordCount);
    knownCloudCaptureShot = Math.max(knownCloudCaptureShot, log.captureShotCount);
    knownCloudCapturePrint = Math.max(knownCloudCapturePrint, log.capturePrintCount);

    internalWrite = true;
    try {
      rawSetItem.call(localStorage, CAPTURE_LOG_KEY, JSON.stringify(log));
    } catch (_e) {}
    finally { internalWrite = false; }

    document.dispatchEvent(new CustomEvent("lms-capture-recorded", { detail: log }));

    if (!fb || !currentUser) return true;
    try {
      var fs = fb.fsMod;
      var snap = computeUserSnapshot();
      var lbPayload = computeLeaderboardPayload({
        uid: currentUser.uid,
        email: currentUser.email || "",
        displayName: currentUser.displayName || "",
        photoURL: currentUser.photoURL || "",
        lastPage: isPrivateCoursePage(cleanPage) ? "hub" : cleanPage,
        lastSeenMs: now,
        firstSeenMs: knownFirstSeenMs || now
      }, snap, snap.studyActivity, log, knownCloudLbDoc);
      knownCloudLbDoc = lbPayload;
      lbPayload.updatedAt = fs.serverTimestamp();

      await Promise.all([
        fs.setDoc(fs.doc(fb.db, "users", currentUser.uid), {
          captureCount: log.captureCount,
          captureRecordCount: log.captureRecordCount,
          captureShotCount: log.captureShotCount,
          capturePrintCount: log.capturePrintCount,
          lastCaptureMs: now,
          lastCaptureType: cleanType,
          lastCapturePage: cleanPage,
          lastCaptureAt: fs.serverTimestamp()
        }, { merge: true }).catch(function () {}),
        fs.setDoc(fs.doc(fb.db, "leaderboard_public", currentUser.uid), lbPayload, { merge: true }).catch(function () {})
      ]);
    } catch (_err) {}
    return true;
  }

  async function reconcileUserStorage(user) {
    var fs = fb.fsMod;
    var prevUid = localStorage.getItem(ACTIVE_UID_KEY) || "";
    var switchedAccount = Boolean(prevUid && prevUid !== user.uid);

    if (switchedAccount) {
      internalWrite = true;
      try {
        STORAGE_KEYS.forEach(function (k) { localStorage.removeItem(k); });
        localStorage.removeItem(CAPTURE_LOG_KEY);
      } finally {
        internalWrite = false;
      }
      knownCloudCaptureCount = 0;
      knownCloudCaptureRecord = 0;
      knownCloudCaptureShot = 0;
      knownCloudCapturePrint = 0;
      knownFirstSeenMs = 0;
      knownCloudLbDoc = null;
      invalidateCache("user");
    }
    rawSetItem.call(localStorage, ACTIVE_UID_KEY, user.uid);

    // Skip redundant users/{uid} + leaderboard_public/{uid} reads within 5 min in same session
    var lastReconcileTs = 0;
    try { lastReconcileTs = Number(sessionStorage.getItem(_reconcileKey(user.uid)) || 0); } catch (_e) {}
    if (!switchedAccount && lastReconcileTs > 0 && (Date.now() - lastReconcileTs) < CACHE_RECONCILE_TTL) {
      var cachedLbSelf = _readJsonStorage(sessionStorage, _lbSelfKey(user.uid));
      if (cachedLbSelf && cachedLbSelf.doc) knownCloudLbDoc = cachedLbSelf.doc;
      applyNicknameFromGoogle(user);
      recordWebVisitTouch();
      return;
    }

    var cloudRaw = {};
    var hasCloudDoc = false;
    try {
      var docSnap = await fs.getDoc(fs.doc(fb.db, "users", user.uid));
      if (docSnap.exists()) {
        hasCloudDoc = true;
        var data = docSnap.data() || {};
        if (data.disabled === true) {
          showToast("Tài khoản này đã bị quản trị viên tạm khóa. Liên hệ Admin Zalo 0876526310.", 4500);
          try { await fb.authMod.signOut(fb.auth); } catch (_eOut) {}
          return;
        }
        var profPatch = {};
        if (data.displayName) profPatch.displayName = String(data.displayName).slice(0, 32);
        if (data.photoURL && isSafePhotoUrl(data.photoURL)) profPatch.photoURL = data.photoURL;
        if (data.themeAccent) {
          profPatch.themeAccent = String(data.themeAccent);
          if (window.LMSAccent && typeof window.LMSAccent.set === "function") {
            window.LMSAccent.set(data.themeAccent, { silent: true });
          }
        }
        if (data.linkedEmail) profPatch.linkedEmail = String(data.linkedEmail).toLowerCase();
        if (data.usernameSlug) profPatch.usernameSlug = String(data.usernameSlug);
        if (data.authProvider) profPatch.authProvider = String(data.authProvider);
        if (data.recoveryHint) profPatch.recoveryHint = String(data.recoveryHint);
        if (data.recoveryCodeHash) profPatch.recoveryCodeHash = String(data.recoveryCodeHash);
        if (Number(data.createdAtMs) > 0) profPatch.createdAtMs = Number(data.createdAtMs);
        if (Object.keys(profPatch).length) writeLocalProfile(user.uid, profPatch);
        if (data.rawJson && typeof data.rawJson === "object") {
          cloudRaw = data.rawJson;
        }
        knownCloudCaptureCount = Math.max(knownCloudCaptureCount, Number(data.captureCount) || 0);
        knownCloudCaptureRecord = Math.max(knownCloudCaptureRecord, Number(data.captureRecordCount) || 0);
        knownCloudCaptureShot = Math.max(knownCloudCaptureShot, Number(data.captureShotCount) || 0);
        knownCloudCapturePrint = Math.max(knownCloudCapturePrint, Number(data.capturePrintCount) || 0);
        var actFirst = Number(data.studyActivity && data.studyActivity.firstSeenMs) || 0;
        if (actFirst) knownFirstSeenMs = actFirst;
      }
      var lbSelfCache = _readJsonStorage(sessionStorage, _lbSelfKey(user.uid));
      if (lbSelfCache && lbSelfCache.doc) {
        knownCloudLbDoc = lbSelfCache.doc;
        knownCloudCaptureCount = Math.max(knownCloudCaptureCount, Number(knownCloudLbDoc.captureCount) || 0);
        knownCloudCaptureRecord = Math.max(knownCloudCaptureRecord, Number(knownCloudLbDoc.captureRecordCount) || 0);
        knownCloudCaptureShot = Math.max(knownCloudCaptureShot, Number(knownCloudLbDoc.captureShotCount) || 0);
        knownCloudCapturePrint = Math.max(knownCloudCapturePrint, Number(knownCloudLbDoc.capturePrintCount) || 0);
        if (Number(knownCloudLbDoc.firstSeenMs) > 0 && (!knownFirstSeenMs || Number(knownCloudLbDoc.firstSeenMs) < knownFirstSeenMs)) {
          knownFirstSeenMs = Number(knownCloudLbDoc.firstSeenMs);
        }
      } else {
        var lbSnap = await fs.getDoc(fs.doc(fb.db, "leaderboard_public", user.uid)).catch(function () { return null; });
        if (lbSnap && lbSnap.exists()) {
          var lbD = lbSnap.data() || {};
          knownCloudLbDoc = lbD;
          _writeJsonStorage(sessionStorage, _lbSelfKey(user.uid), { ts: Date.now(), doc: lbD });
          knownCloudCaptureCount = Math.max(knownCloudCaptureCount, Number(lbD.captureCount) || 0);
          knownCloudCaptureRecord = Math.max(knownCloudCaptureRecord, Number(lbD.captureRecordCount) || 0);
          knownCloudCaptureShot = Math.max(knownCloudCaptureShot, Number(lbD.captureShotCount) || 0);
          knownCloudCapturePrint = Math.max(knownCloudCapturePrint, Number(lbD.capturePrintCount) || 0);
          if (Number(lbD.firstSeenMs) > 0 && (!knownFirstSeenMs || Number(lbD.firstSeenMs) < knownFirstSeenMs)) {
            knownFirstSeenMs = Number(lbD.firstSeenMs);
          }
        }
      }
      try { sessionStorage.setItem(_reconcileKey(user.uid), String(Date.now())); } catch (_e) {}
    } catch (_err) {
      setSyncVisual("err", "Không đọc được cloud");
      return;
    }

    var localChanged = false;
    internalWrite = true;
    try {
      STORAGE_KEYS.forEach(function (k) {
        var beforeStr = localStorage.getItem(k);
        var localObj = safeParse(beforeStr);
        var cloudObj = safeParse(cloudRaw[k]);
        var merged = mergeGameData(localObj, cloudObj, k);
        if (!merged) return;
        var mergedStr = JSON.stringify(merged);
        if (mergedStr !== beforeStr) {
          rawSetItem.call(localStorage, k, mergedStr);
          if (cloudObj) localChanged = true;
        }
      });
    } finally {
      internalWrite = false;
    }

    applyNicknameFromGoogle(user);
    recordWebVisitTouch();

    // Reload once if cloud brought newer data into an active game page
    var reloadFlag = "ket_reloaded_" + pageKey;
    if ((localChanged || switchedAccount) && pageKey !== "hub" && !isPortalPage(pageKey) && sessionStorage.getItem(reloadFlag) !== "1") {
      sessionStorage.setItem(reloadFlag, "1");
      await syncNow().catch(function () {});
      location.reload();
      return;
    }

    if (!hasCloudDoc || localChanged || knownProfileDirty) {
      await syncNow().catch(function () {});
    }
  }

  async function signInGoogle() {
    if (isInAppWebView()) {
      var wvErr = new Error("Google chặn đăng nhập trong trình duyệt Zalo/Messenger/Facebook.");
      wvErr.code = "auth/in-app-webview";
      throw wvErr;
    }
    if (!fb && fbInitPromise) {
      await fbInitPromise;
    }
    if (!fb) throw new Error("Chưa kết nối xong Firebase. Hãy đợi 1–2 giây rồi bấm lại.");
    var provider = new fb.authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    var prevAllowBlur = window.__LMS_GUARD_ALLOW_BLUR;
    window.__LMS_GUARD_ALLOW_BLUR = true;
    try {
      return await fb.authMod.signInWithPopup(fb.auth, provider);
    } catch (err) {
      var code = (err && err.code) || "";
      // On custom domain (e.g. lmsndt.ap.vn != firebaseapp.com), auto-falling back to
      // signInWithRedirect causes infinite login loops on iOS Safari ITP & mobile Chrome 3P cookie blocking.
      // Only auto-redirect when NOT cross-domain and environment doesn't support popup.
      if (
        !isCrossDomainAuth() &&
        (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment")
      ) {
        return signInGoogleRedirect();
      }
      throw err;
    } finally {
      window.__LMS_GUARD_ALLOW_BLUR = prevAllowBlur;
    }
  }

  async function signInGoogleRedirect() {
    if (isInAppWebView()) {
      var wvErr = new Error("Google chặn đăng nhập trong trình duyệt Zalo/Messenger/Facebook.");
      wvErr.code = "auth/in-app-webview";
      throw wvErr;
    }
    if (!fb && fbInitPromise) {
      await fbInitPromise;
    }
    if (!fb) throw new Error("Chưa kết nối xong Firebase. Hãy đợi 1–2 giây rồi bấm lại.");
    var provider = new fb.authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try { sessionStorage.setItem(REDIRECT_FLAG_KEY, String(Date.now())); } catch (_e) {}
    return fb.authMod.signInWithRedirect(fb.auth, provider);
  }

  async function signOutGoogle() {
    if (currentUser && currentUser.isDemoNick) {
      currentUser = null;
      internalWrite = true;
      try { sessionStorage.removeItem(DEMO_SESSION_KEY); } catch (_e) {}
      finally { internalWrite = false; }
      if (pillWrapEl && pillWrapEl.parentNode) { pillWrapEl.parentNode.removeChild(pillWrapEl); pillWrapEl = null; }
      if (settings.simulateGuestPreview === true && requireLogin && !isPortalPage(pageKey)) {
        startGuestExperience();
      } else {
        renderSetupPill();
      }
      document.dispatchEvent(new CustomEvent("ket-auth-user", { detail: { user: null, isAdmin: false, isCtv: false, ctvStaff: null } }));
      showToast("Đã đăng xuất.");
      return;
    }
    if (!fb) return;
    if (syncTimer) {
      window.clearTimeout(syncTimer);
      syncTimer = null;
      await syncNow().catch(function () {});
    }
    await fb.authMod.signOut(fb.auth);
    invalidateCache("user");
    try { sessionStorage.removeItem("ket_notify_admin_key_v1"); } catch (_e) {}
    try { localStorage.removeItem("ket_notify_admin_key_v1"); } catch (_e) {}
    sessionStorage.removeItem("ket_reloaded_" + pageKey);
    showToast("Đã đăng xuất.");
  }

  async function initLiveFirebase() {
    var base = "https://www.gstatic.com/firebasejs/" + firebaseVersion + "/";
    try {
      var mods = await Promise.all([
        import(base + "firebase-app.js"),
        import(base + "firebase-auth.js"),
        import(base + "firebase-firestore.js")
      ]);
      var appMod = mods[0];
      var authMod = mods[1];
      var fsMod = mods[2];

      var app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
      var auth = authMod.getAuth(app);
      var db;
      try {
        if (typeof fsMod.initializeFirestore === "function") {
          db = fsMod.initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
        } else {
          db = fsMod.getFirestore(app);
        }
      } catch (_fsInitErr) {
        db = fsMod.getFirestore(app);
      }
      fb = { app: app, auth: auth, db: db, authMod: authMod, fsMod: fsMod };

      window.KETAuth._fb = fb;
      document.dispatchEvent(new CustomEvent("ket-auth-ready", { detail: window.KETAuth }));

      // Handle redirect sign-in result (and detect Safari/Chrome cross-domain redirect cookie drop)
      var pendingRedirectTs = 0;
      try { pendingRedirectTs = Number(sessionStorage.getItem(REDIRECT_FLAG_KEY) || 0); } catch (_e) {}
      var redirectCheckPromise = authMod.getRedirectResult(auth).then(function (res) {
        if (res && res.user) {
          try { sessionStorage.removeItem(REDIRECT_FLAG_KEY); } catch (_e) {}
          lastRedirectNotice = "";
        } else if (pendingRedirectTs && (Date.now() - pendingRedirectTs) < 180000) {
          try { sessionStorage.removeItem(REDIRECT_FLAG_KEY); } catch (_e) {}
          if (!auth.currentUser) {
            lastRedirectNotice = isIOSDevice()
              ? "Safari trên iPhone đã chặn phiên đăng nhập chuyển trang do tên miền riêng. Hãy dùng nút 'Đăng nhập bằng Google' (cửa sổ bật lên) và chọn Cho phép (Allow)."
              : "Trình duyệt điện thoại vừa chặn phiên chuyển trang (Cookie bên thứ 3). Hãy bấm lại nút 'Đăng nhập bằng Google' và cho phép cửa sổ bật lên.";
          }
        }
        return res;
      }).catch(function (rErr) {
        try { sessionStorage.removeItem(REDIRECT_FLAG_KEY); } catch (_e) {}
        lastRedirectNotice = formatAuthError(rErr);
        return null;
      });

      // Count visit once per session/day (runs even before login)
      recordPageVisit();
      hookStorageSync();

      authMod.onAuthStateChanged(auth, async function (user) {
        if (!user && pendingRedirectTs) {
          await redirectCheckPromise.catch(function () {});
          user = auth.currentUser || null;
        }
        currentUser = user || null;
        if (!user) {
          currentCtvStaff = null;
          lastCtvCheckError = null;
          if (pillWrapEl && pillWrapEl.parentNode) {
            pillWrapEl.parentNode.removeChild(pillWrapEl);
            pillWrapEl = null;
          }
          authSettled = true;
          lastAuthDetail = { user: null, isAdmin: false, isCtv: false, ctvStaff: null, ctvError: null, redirectNotice: lastRedirectNotice };
          document.dispatchEvent(new CustomEvent("ket-auth-user", { detail: lastAuthDetail }));
          if (requireLogin && !isPortalPage(pageKey)) {
            startGuestExperience();
          }
          return;
        }

        lastRedirectNotice = "";
        stopGuestExperience();
        removeLoginGate();
        await refreshCtvStatus(user);
        renderUserPill(user);
        if (window.LMSCoursePrices && typeof window.LMSCoursePrices.refresh === "function") {
          window.LMSCoursePrices.refresh().catch(function () {});
        }

        // On Admin & CTV portals, dispatch ket-auth-user immediately without blocking
        // on full game localStorage/Firestore sync (critical on slow mobile 4G/5G networks!)
        if (isPortalPage(pageKey)) {
          var fastSnap = computeUserSnapshot();
          authSettled = true;
          lastAuthDetail = {
            user: user,
            isAdmin: isAdminUser(user),
            isCtv: isCtvUser(user),
            ctvStaff: currentCtvStaff,
            ctvError: lastCtvCheckError,
            snapshot: fastSnap
          };
          document.dispatchEvent(new CustomEvent("ket-auth-user", { detail: lastAuthDetail }));
          reconcileUserStorage(user).then(function () {
            var updatedSnap = computeUserSnapshot();
            var mEl2 = document.getElementById("ka-menu-mastered");
            if (mEl2) mEl2.textContent = updatedSnap.uniqueMastered + " / " + TOTAL_VOCAB.toLocaleString("vi-VN");
          }).catch(function () {});
          return;
        }

        await reconcileUserStorage(user);
        var snap = computeUserSnapshot();
        var mEl = document.getElementById("ka-menu-mastered");
        if (mEl) mEl.textContent = snap.uniqueMastered + " / " + TOTAL_VOCAB.toLocaleString("vi-VN");
        authSettled = true;
        lastAuthDetail = {
          user: user,
          isAdmin: isAdminUser(user),
          isCtv: isCtvUser(user),
          ctvStaff: currentCtvStaff,
          ctvError: lastCtvCheckError,
          snapshot: snap
        };
        document.dispatchEvent(new CustomEvent("ket-auth-user", { detail: lastAuthDetail }));
      });
    } catch (err) {
      lastAuthError = err;
      if (!isPortalPage(pageKey)) {
        renderLoginGate(true, {
          initialError: "Không tải được Firebase SDK (" + (err && err.message ? err.message : "offline") + "). Kiểm tra kết nối mạng."
        });
      }
      document.dispatchEvent(new CustomEvent("ket-auth-error", { detail: err }));
    }
  }

  document.addEventListener("lms-accent-change", function (ev) {
    if (!currentUser || !ev || !ev.detail || !ev.detail.accent) return;
    writeLocalProfile(currentUser.uid, { themeAccent: ev.detail.accent });
    if (currentUser.isDemoNick) {
      var list = readDemoNickAccounts();
      list.forEach(function (a) { if (a.uid === currentUser.uid) a.themeAccent = ev.detail.accent; });
      writeDemoNickAccounts(list);
      return;
    }
    knownProfileDirty = true;
    scheduleSync();
  });

  function init() {
    if (!configured) {
      document.dispatchEvent(new CustomEvent("ket-auth-ready", { detail: window.KETAuth }));
      var demoSess = safeParse(sessionStorage.getItem(DEMO_SESSION_KEY));
      if (demoSess && demoSess.uid && demoSess.isDemoNick) {
        currentUser = demoSess;
        var effD = getEffectiveProfile(currentUser);
        if (effD.themeAccent && window.LMSAccent && typeof window.LMSAccent.set === "function") {
          window.LMSAccent.set(effD.themeAccent, { silent: true });
        }
        renderUserPill(currentUser);
        document.dispatchEvent(new CustomEvent("ket-auth-user", { detail: { user: currentUser, isAdmin: false, isCtv: false, ctvStaff: null } }));
        return;
      }
      var params = new URLSearchParams(location.search || "");
      if (params.get("preview_auth") === "1" && !isPortalPage(pageKey)) {
        renderLoginGate(true);
      }
      if (settings.simulateGuestPreview === true && requireLogin && !isPortalPage(pageKey)) {
        startGuestExperience();
        return;
      }
      renderSetupPill();
      return;
    }
    fbInitPromise = initLiveFirebase();
  }

  window.KETAuth = {
    configured: configured,
    pageKey: pageKey,
    totalVocab: TOTAL_VOCAB,
    _fb: null,
    getUser: function () { return currentUser; },
    getAuthState: function () {
      return {
        settled: authSettled,
        detail: lastAuthDetail,
        error: lastAuthError,
        redirectNotice: lastRedirectNotice
      };
    },
    isInAppWebView: isInAppWebView,
    isIOS: isIOSDevice,
    isAndroid: isAndroidDevice,
    isMobile: isMobileDevice,
    getExternalBrowserIntentUrl: getExternalBrowserIntentUrl,
    formatAuthError: formatAuthError,
    isAdmin: function (u) { return isAdminUser(u || currentUser); },
    isCtv: function (u) { return isCtvUser(u || currentUser); },
    getCtvStaff: function () { return currentCtvStaff; },
    refreshCtvStatus: refreshCtvStatus,
    getPaymentConfig: getPaymentConfig,
    getPromoCodes: getPromoCodes,
    getCustomTests: getCustomTests,
    getUserEntitlement: getUserEntitlement,
    invalidateCache: invalidateCache,
    getAdminUrl: getAdminUrl,
    getCtvUrl: getCtvUrl,
    getPayrollUrl: getPayrollUrl,
    computeUserSnapshot: computeUserSnapshot,
    computeLeaderboardPayload: computeLeaderboardPayload,
    safePublicDisplayName: safePublicDisplayName,
    recordCaptureAttempt: recordCaptureAttempt,
    getLocalCaptureLog: readLocalCaptureLog,
    openPreviewGate: function () { renderLoginGate(true); },
    openLoginGate: function (opts) { renderLoginGate(false, Object.assign({ allowClose: true, mode: "voluntary" }, opts || {})); },
    openProfileModal: openProfileModal,
    signUpNickname: signUpNickname,
    signInNickname: signInNickname,
    linkGoogleAccount: linkGoogleAccount,
    updateUserProfile: updateUserProfile,
    getEffectiveProfile: getEffectiveProfile,
    getContactEmail: getContactEmail,
    hasLinkedGmail: hasLinkedGmail,
    isSyntheticNickEmail: isSyntheticNickEmail,
    normalizeNickSlug: normalizeNickSlug,
    isSafePhotoUrl: isSafePhotoUrl,
    isSafeAvatarDataUrl: isSafeAvatarDataUrl,
    isPresetAvatar: isPresetAvatar,
    renderAvatarMarkup: renderAvatarMarkup,
    AVATAR_PRESETS: AVATAR_PRESETS,
    processAvatarFile: processAvatarFile,
    dosGuard: LMSDosGuard,
    getGuestPreviewState: getGuestPreviewState,
    signIn: signInGoogle,
    signInRedirect: signInGoogleRedirect,
    signOut: signOutGoogle,
    syncNow: syncNow,
    getTodayKey: getTodayKey,
    getCurrentMonthKey: getCurrentMonthKey,
    monthKeyFromMs: monthKeyFromMs
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
