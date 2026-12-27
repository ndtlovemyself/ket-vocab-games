/*
 * Unified Multi-Mode Referral Code System (ket-vocab-games)
 * Modes per code (managed in admin.html -> config/payment.referralCodes):
 *   - "free":     Unlocks 100% of matching scopes immediately at 0đ
 *   - "discount": Applies % off to VietQR price for matching scopes
 *   - "track":    Records referrer/CTV code for stats (no price change)
 *
 * Pre-loaded default code: DAIHOCHALONGUHL (free, listening only).
 * Zero Firestore Rules changes needed: codes live in config/payment.referralCodes,
 * user's applied code syncs via auth-sync.js into users/{uid}.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "ket_referral_v1";
  var ALL_SCOPES = ["listening", "ktdl", "dldl", "ta12", "ta34"];
  var SCOPE_LABELS = {
    all: "Toàn bộ web (5 mục)",
    listening: "Listening A1–C2",
    ktdl: "Kinh tế DL",
    dldl: "Địa lý DL VN",
    ta12: "Speaking TA 1–2",
    ta34: "Speaking TA 3–4"
  };

  var DEFAULT_CODES = [
    {
      code: "DAIHOCHALONGUHL",
      type: "free",
      discountPct: 100,
      scopes: ["listening"],
      active: true,
      note: "Sinh viên Đại học Hạ Long (UHL) — Mở FREE 100% Listening A1–C2"
    }
  ];

  var CTV_MAX_DISCOUNT_PCT = 50;
  var _adminCodes = DEFAULT_CODES.map(function (c) { return Object.assign({}, c, { scopes: c.scopes.slice() }); });
  var _ctvCodes = [];
  var _codes = [];
  var _loadedCloud = false;
  var _pendingUrlRef = "";
  var _listeners = [];

  function cloneDefaults() {
    return DEFAULT_CODES.map(function (c) { return Object.assign({}, c, { scopes: c.scopes.slice() }); });
  }

  function rebuildCodes() {
    var seen = Object.create(null);
    var merged = [];
    _adminCodes.forEach(function (c) {
      if (!c || !c.code || seen[c.code]) return;
      seen[c.code] = true;
      merged.push(c);
    });
    _ctvCodes.forEach(function (c) {
      if (!c || !c.code || seen[c.code]) return;
      seen[c.code] = true;
      merged.push(c);
    });
    _codes = merged;
  }
  rebuildCodes();

  function normalizeCode(raw) {
    return String(raw || "")
      .trim()
      .toUpperCase()
      .replace(/\s+/g, "")
      .replace(/[^A-Z0-9_-]/g, "")
      .slice(0, 32);
  }

  function sanitizeCodeEntry(c) {
    if (!c || typeof c !== "object") return null;
    var code = normalizeCode(c.code);
    if (!code) return null;
    var type = c.type === "discount" || c.type === "track" ? c.type : "free";
    var pct = type === "free" ? 100 : (type === "discount" ? Math.min(95, Math.max(5, Math.round(Number(c.discountPct) || 50))) : 0);
    var rawScopes = Array.isArray(c.scopes) ? c.scopes : ["all"];
    var scopes = rawScopes.indexOf("all") >= 0
      ? ["all"]
      : rawScopes.filter(function (s) { return ALL_SCOPES.indexOf(s) >= 0; });
    if (!scopes.length) scopes = ["all"];
    return {
      code: code,
      type: type,
      discountPct: pct,
      scopes: scopes,
      active: c.active !== false,
      note: String(c.note || "").trim().slice(0, 120)
    };
  }

  function readSaved() {
    var base = { code: "", appliedAt: 0, history: [] };
    try {
      var obj = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!obj || typeof obj !== "object") return base;
      base.code = normalizeCode(obj.code);
      base.appliedAt = Number(obj.appliedAt) || 0;
      base.history = Array.isArray(obj.history) ? obj.history : [];
    } catch (_e) {}
    return base;
  }

  function writeSaved(obj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (_e) {}
  }

  function emit() {
    _listeners.forEach(function (fn) {
      try { fn(); } catch (_e) {}
    });
  }

  function onChange(fn) {
    if (typeof fn === "function") _listeners.push(fn);
  }

  function sanitizeCtvCodeEntry(c) {
    if (!c || typeof c !== "object") return null;
    var code = normalizeCode(c.code);
    if (!code) return null;
    // Strict defense-in-depth: CTV promo codes can NEVER be "free" and discount caps at 50%
    if (c.type !== "discount" && c.type !== "track") return null;
    var type = c.type;
    var pct = type === "discount" ? Math.min(CTV_MAX_DISCOUNT_PCT, Math.max(5, Math.round(Number(c.discountPct) || 10))) : 0;
    var rawScopes = Array.isArray(c.scopes) ? c.scopes : ["all"];
    var scopes = rawScopes.indexOf("all") >= 0
      ? ["all"]
      : rawScopes.filter(function (s) { return ALL_SCOPES.indexOf(s) >= 0; });
    if (!scopes.length) scopes = ["all"];
    return {
      code: code,
      type: type,
      discountPct: pct,
      scopes: scopes,
      active: c.active !== false,
      note: String(c.note || "").trim().slice(0, 120),
      source: "ctv",
      createdBy: String(c.createdBy || "").trim().toLowerCase()
    };
  }

  function getCodes() {
    return _codes.map(function (c) { return Object.assign({}, c, { scopes: c.scopes.slice() }); });
  }

  function getCtvCodes() {
    return _ctvCodes.map(function (c) { return Object.assign({}, c, { scopes: c.scopes.slice() }); });
  }

  function setCodesFromConfig(arr) {
    if (!Array.isArray(arr)) return;
    _adminCodes = arr.map(sanitizeCodeEntry).filter(Boolean);
    rebuildCodes();
    _loadedCloud = true;
    if (_pendingUrlRef) {
      var ref = _pendingUrlRef;
      _pendingUrlRef = "";
      applyCode(ref);
      return;
    }
    emit();
  }

  function setCtvCodesFromCloud(arr) {
    if (!Array.isArray(arr)) return;
    _ctvCodes = arr.map(sanitizeCtvCodeEntry).filter(Boolean);
    rebuildCodes();
    if (_pendingUrlRef && findCodeObj(_pendingUrlRef)) {
      var ref = _pendingUrlRef;
      _pendingUrlRef = "";
      applyCode(ref);
      return;
    }
    emit();
  }

  function findCodeObj(rawCode) {
    var code = normalizeCode(rawCode);
    if (!code) return null;
    for (var i = 0; i < _codes.length; i++) {
      if (_codes[i].code === code) return _codes[i];
    }
    return null;
  }

  function getAppliedCode() {
    return readSaved().code;
  }

  function getActiveCodeObj() {
    var code = getAppliedCode();
    if (!code) return null;
    var found = findCodeObj(code);
    if (!found || found.active === false) return null;
    return found;
  }

  function matchesScope(codeObj, scope) {
    if (!codeObj || codeObj.active === false) return false;
    var scopes = Array.isArray(codeObj.scopes) ? codeObj.scopes : [];
    if (scopes.indexOf("all") >= 0) return true;
    if (!scope || scope === "all") return true;
    if (scope === "tourism_combo") return scopes.indexOf("ktdl") >= 0 || scopes.indexOf("dldl") >= 0;
    if (scope === "speaking_combo") return scopes.indexOf("ta12") >= 0 || scopes.indexOf("ta34") >= 0;
    return scopes.indexOf(scope) >= 0;
  }

  function describeScopes(scopes) {
    if (!Array.isArray(scopes) || !scopes.length || scopes.indexOf("all") >= 0) return SCOPE_LABELS.all;
    return scopes.map(function (s) { return SCOPE_LABELS[s] || s; }).join(", ");
  }

  function describeBenefit(codeObj) {
    if (!codeObj) return "";
    if (codeObj.type === "free") return "Mở FREE 100% (" + describeScopes(codeObj.scopes) + ")";
    if (codeObj.type === "discount") return "Giảm " + codeObj.discountPct + "% (" + describeScopes(codeObj.scopes) + ")";
    return "Ghi nhận CTV / giới thiệu (" + describeScopes(codeObj.scopes) + ")";
  }

  function isFreeUnlocked(scope) {
    var obj = getActiveCodeObj();
    if (!obj || obj.type !== "free") return false;
    return matchesScope(obj, scope);
  }

  function getPriceInfo(baseAmount, scope) {
    var base = Math.max(0, Number(baseAmount) || 0);
    var obj = getActiveCodeObj();
    if (obj && obj.type === "discount" && matchesScope(obj, scope)) {
      var pct = Math.min(95, Math.max(5, Number(obj.discountPct) || 0));
      var finalAmt = Math.max(1000, Math.round((base * (100 - pct) / 100) / 1000) * 1000);
      if (finalAmt > base) finalAmt = base;
      return {
        originalAmount: base,
        finalAmount: finalAmt,
        savedAmount: base - finalAmt,
        discountPct: pct,
        code: obj.code,
        applied: true
      };
    }
    return {
      originalAmount: base,
      finalAmount: base,
      savedAmount: 0,
      discountPct: 0,
      code: obj ? obj.code : "",
      applied: false
    };
  }

  function applyCode(rawCode, scopeOptional) {
    var code = normalizeCode(rawCode);
    if (!code) {
      return { ok: false, message: "Vui lòng nhập mã giới thiệu." };
    }
    var obj = findCodeObj(code);
    if (!obj) {
      return { ok: false, message: "Mã \"" + code + "\" không tồn tại. Kiểm tra lại chính tả." };
    }
    if (obj.active === false) {
      return { ok: false, message: "Mã \"" + code + "\" hiện đang tạm khóa." };
    }
    if (scopeOptional && !matchesScope(obj, scopeOptional)) {
      return { ok: false, message: "Mã \"" + code + "\" chỉ áp dụng cho: " + describeScopes(obj.scopes) + "." };
    }
    var prev = readSaved();
    var hist = Array.isArray(prev.history) ? prev.history.slice() : [];
    if (hist.indexOf(obj.code) < 0) hist.push(obj.code);
    writeSaved({ code: obj.code, appliedAt: Date.now(), history: hist.slice(-20) });
    emit();

    var msg = "";
    if (obj.type === "free") {
      msg = "✓ Đã áp dụng mã " + obj.code + " — Mở khóa FREE 100% (" + describeScopes(obj.scopes) + ")!";
    } else if (obj.type === "discount") {
      msg = "✓ Đã áp dụng mã " + obj.code + " — Giảm " + obj.discountPct + "% khi chuyển khoản VietQR!";
    } else {
      msg = "✓ Đã ghi nhận mã giới thiệu " + obj.code + "!";
    }
    return { ok: true, codeObj: obj, message: msg };
  }

  function clearCode() {
    var prev = readSaved();
    writeSaved({ code: "", appliedAt: Date.now(), history: prev.history || [] });
    emit();
  }

  async function refresh() {
    var a = window.KETAuth;
    if (!a || !a._fb) {
      if (_pendingUrlRef) {
        var r = _pendingUrlRef;
        _pendingUrlRef = "";
        applyCode(r);
      }
      return;
    }
    try {
      var fs = a._fb.fsMod;
      var db = a._fb.db;
      var results = await Promise.all([
        fs.getDoc(fs.doc(db, "config", "payment")).catch(function () { return null; }),
        fs.getDocs(fs.collection(db, "promo_codes")).catch(function () { return null; })
      ]);
      var cfgSnap = results[0];
      var promoSnap = results[1];
      if (cfgSnap && cfgSnap.exists && cfgSnap.exists()) {
        var d = cfgSnap.data() || {};
        if (Array.isArray(d.referralCodes)) {
          _adminCodes = d.referralCodes.map(sanitizeCodeEntry).filter(Boolean);
          _loadedCloud = true;
        }
      }
      if (promoSnap && Array.isArray(promoSnap.docs)) {
        _ctvCodes = promoSnap.docs.map(function (ds) {
          var row = ds.data() || {};
          row.code = row.code || ds.id;
          return sanitizeCtvCodeEntry(row);
        }).filter(Boolean);
      }
      rebuildCodes();
      if (_pendingUrlRef) {
        var r1 = _pendingUrlRef;
        _pendingUrlRef = "";
        applyCode(r1);
        return;
      }
      emit();
      return;
    } catch (_e) {}
    if (_pendingUrlRef) {
      var r2 = _pendingUrlRef;
      _pendingUrlRef = "";
      applyCode(r2);
    }
  }

  function initUrlAutoApply() {
    try {
      var ref = new URLSearchParams(location.search || "").get("ref");
      if (ref) {
        var clean = normalizeCode(ref);
        if (clean) {
          _pendingUrlRef = clean;
          // Optimistically apply against default codes immediately so UI unlocks right away
          if (findCodeObj(clean)) applyCode(clean);
        }
      }
    } catch (_e) {}
  }

  initUrlAutoApply();
  document.addEventListener("ket-auth-ready", function () { refresh(); });
  document.addEventListener("ket-auth-user", function () { refresh(); });

  window.KETReferral = {
    STORAGE_KEY: STORAGE_KEY,
    ALL_SCOPES: ALL_SCOPES,
    SCOPE_LABELS: SCOPE_LABELS,
    CTV_MAX_DISCOUNT_PCT: CTV_MAX_DISCOUNT_PCT,
    normalizeCode: normalizeCode,
    getDefaultCodes: cloneDefaults,
    getCodes: getCodes,
    getCtvCodes: getCtvCodes,
    isCloudLoaded: function () { return _loadedCloud; },
    setCodesFromConfig: setCodesFromConfig,
    setCtvCodesFromCloud: setCtvCodesFromCloud,
    getSavedState: readSaved,
    getAppliedCode: getAppliedCode,
    findCodeObj: findCodeObj,
    getActiveCodeObj: getActiveCodeObj,
    matchesScope: matchesScope,
    describeScopes: describeScopes,
    describeBenefit: describeBenefit,
    isFreeUnlocked: isFreeUnlocked,
    getPriceInfo: getPriceInfo,
    applyCode: applyCode,
    clearCode: clearCode,
    refresh: refresh,
    onChange: onChange
  };
})();
