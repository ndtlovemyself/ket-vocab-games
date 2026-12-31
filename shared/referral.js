/*
 * Unified Multi-Mode Referral Code System (ket-vocab-games)
 * Modes per code (managed in admin.html -> config/payment.referralCodes):
 *   - "free":     Unlocks 100% of matching scopes immediately at 0đ
 *   - "discount": Applies % off to VietQR price for matching scopes
 *   - "track":    Records referrer/CTV code for stats (no price change)
 *
 * Pre-loaded default code is stored as a salted SHA-256 hash (free, listening only).
 * Zero Firestore Rules changes needed: codes live in config/payment.referralCodes,
 * user's applied code syncs via auth-sync.js into users/{uid}.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "ket_referral_v1";
  var ALL_SCOPES = ["listening", "ktdl", "dldl", "ta12", "ta34", "csvh", "toeic300", "ielts_listening", "qth", "ktcb", "ctdl", "triet", "tlgt", "tlhdc", "study_planner", "personal_hub"];
  var SCOPE_LABELS = {
    all: "Toàn bộ web (16 mục)",
    listening: "Listening A1–C2",
    ktdl: "Kinh tế DL",
    dldl: "Địa lý DL VN",
    ta12: "Speaking TA 1–2",
    ta34: "Speaking TA 3–4",
    csvh: "Cơ sở VH VN (35k)",
    toeic300: "TOEIC 0–300+ (60k)",
    ielts_listening: "IELTS Listening (60k)",
    qth: "Quản trị học (25k)",
    ktcb: "Kiểm toán CB (30k)",
    ctdl: "CTDL&GT (20k)",
    triet: "Triết học MLN (20k)",
    tlgt: "Tâm lý & GT DL (25k)",
    tlhdc: "Tâm lý học ĐC (25k)",
    study_planner: "Tự tạo lộ trình (50k)",
    personal_hub: "Bài cá nhân hóa (50k)"
  };

  var _K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function _rotr(x, n) { return (x >>> n) | (x << (32 - n)); }

  function sha256Hex(str) {
    var s = String(str || "");
    var bytes = typeof TextEncoder !== "undefined" ? new TextEncoder().encode(s) : [];
    if (!bytes.length && s.length) {
      var arr = [];
      for (var ii = 0; ii < s.length; ii++) arr.push(s.charCodeAt(ii) & 0xff);
      bytes = arr;
    }
    var bitLenHi = Math.floor((bytes.length * 8) / 0x100000000) >>> 0;
    var bitLenLo = (bytes.length * 8) >>> 0;
    var totalLen = Math.ceil((bytes.length + 9) / 64) * 64;
    var buf = new Uint8Array(totalLen);
    for (var i = 0; i < bytes.length; i++) buf[i] = bytes[i];
    buf[bytes.length] = 0x80;
    buf[totalLen - 8] = (bitLenHi >>> 24) & 0xff; buf[totalLen - 7] = (bitLenHi >>> 16) & 0xff;
    buf[totalLen - 6] = (bitLenHi >>> 8) & 0xff;  buf[totalLen - 5] = bitLenHi & 0xff;
    buf[totalLen - 4] = (bitLenLo >>> 24) & 0xff; buf[totalLen - 3] = (bitLenLo >>> 16) & 0xff;
    buf[totalLen - 2] = (bitLenLo >>> 8) & 0xff;  buf[totalLen - 1] = bitLenLo & 0xff;
    var H0 = 0x6a09e667, H1 = 0xbb67ae85, H2 = 0x3c6ef372, H3 = 0xa54ff53a;
    var H4 = 0x510e527f, H5 = 0x9b05688c, H6 = 0x1f83d9ab, H7 = 0x5be0cd19;
    var W = new Uint32Array(64);
    for (var off = 0; off < totalLen; off += 64) {
      for (var t = 0; t < 16; t++) {
        var j = off + t * 4;
        W[t] = ((buf[j] << 24) | (buf[j + 1] << 16) | (buf[j + 2] << 8) | buf[j + 3]) >>> 0;
      }
      for (var t2 = 16; t2 < 64; t2++) {
        var s0 = (_rotr(W[t2 - 15], 7) ^ _rotr(W[t2 - 15], 18) ^ (W[t2 - 15] >>> 3)) >>> 0;
        var s1 = (_rotr(W[t2 - 2], 17) ^ _rotr(W[t2 - 2], 19) ^ (W[t2 - 2] >>> 10)) >>> 0;
        W[t2] = (W[t2 - 16] + s0 + W[t2 - 7] + s1) >>> 0;
      }
      var a = H0, b = H1, c = H2, d = H3, e = H4, f = H5, g = H6, h = H7;
      for (var r = 0; r < 64; r++) {
        var S1 = (_rotr(e, 6) ^ _rotr(e, 11) ^ _rotr(e, 25)) >>> 0;
        var ch = ((e & f) ^ ((~e) & g)) >>> 0;
        var tmp1 = (h + S1 + ch + _K[r] + W[r]) >>> 0;
        var S0 = (_rotr(a, 2) ^ _rotr(a, 13) ^ _rotr(a, 22)) >>> 0;
        var maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
        var tmp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + tmp1) >>> 0; d = c; c = b; b = a; a = (tmp1 + tmp2) >>> 0;
      }
      H0 = (H0 + a) >>> 0; H1 = (H1 + b) >>> 0; H2 = (H2 + c) >>> 0; H3 = (H3 + d) >>> 0;
      H4 = (H4 + e) >>> 0; H5 = (H5 + f) >>> 0; H6 = (H6 + g) >>> 0; H7 = (H7 + h) >>> 0;
    }
    return [H0, H1, H2, H3, H4, H5, H6, H7].map(function (v) {
      return ("00000000" + (v >>> 0).toString(16)).slice(-8);
    }).join("");
  }

  function hashFreeCode(raw) {
    var norm = normalizeCode(raw);
    return norm ? sha256Hex("LMS_NDT_REF_V1:" + norm) : "";
  }

  var DEFAULT_CODES = [
    {
      code: "",
      codeHash: "bd7866cd6bac5182fd13ef739ec3ae72712a3d30d56011fe769645ed8a48a479",
      type: "free",
      discountPct: 100,
      scopes: ["listening"],
      active: true,
      note: "Sinh viên ưu đãi — Mở FREE 100% Listening A1–C2"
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
      if (!c) return;
      var k = c.code || (c.codeHash ? ("h:" + c.codeHash) : "");
      if (!k || seen[k]) return;
      seen[k] = true;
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
    var codeHash = /^[a-f0-9]{64}$/i.test(String(c.codeHash || "")) ? String(c.codeHash).toLowerCase() : "";
    if (!code && !codeHash) return null;
    var type = c.type === "discount" || c.type === "track" ? c.type : "free";
    var pct = type === "free" ? 100 : (type === "discount" ? Math.min(95, Math.max(5, Math.round(Number(c.discountPct) || 50))) : 0);
    var rawScopes = Array.isArray(c.scopes) ? c.scopes : ["all"];
    var scopes = rawScopes.indexOf("all") >= 0
      ? ["all"]
      : rawScopes.filter(function (s) { return ALL_SCOPES.indexOf(s) >= 0; });
    if (!scopes.length) scopes = ["all"];
    var out = {
      code: code,
      type: type,
      discountPct: pct,
      scopes: scopes,
      active: c.active !== false,
      note: String(c.note || "").trim().slice(0, 120)
    };
    if (codeHash) out.codeHash = codeHash;
    else if (type === "free" && code) out.codeHash = hashFreeCode(code);
    return out;
  }

  function toPublicConfig(list) {
    return (Array.isArray(list) ? list : []).map(sanitizeCodeEntry).filter(Boolean).map(function (c) {
      if (c.type === "free") {
        return {
          code: "",
          codeHash: c.codeHash || hashFreeCode(c.code),
          type: "free",
          discountPct: 100,
          scopes: c.scopes.slice(),
          active: c.active !== false,
          note: c.note
        };
      }
      return {
        code: c.code,
        type: c.type,
        discountPct: c.discountPct,
        scopes: c.scopes.slice(),
        active: c.active !== false,
        note: c.note
      };
    });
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
    // Strict defense-in-depth: CTV codes are personal referral tracking codes ONLY (NO free, NO % discount).
    if (c.type !== "track") return null;
    var ownerEmail = String(c.ownerEmail || c.createdBy || "").trim().toLowerCase();
    return {
      code: code,
      type: "track",
      discountPct: 0,
      scopes: ["all"],
      active: c.active !== false,
      note: String(c.note || "").trim().slice(0, 120),
      source: "ctv_ref",
      ownerEmail: ownerEmail,
      ownerName: String(c.ownerName || "").trim().slice(0, 80),
      createdBy: String(c.createdBy || ownerEmail).trim().toLowerCase()
    };
  }

  function getCodeOwnerEmail(rawCode) {
    var obj = findCodeObj(rawCode);
    if (!obj || obj.active === false || obj.type !== "track") return "";
    return String(obj.ownerEmail || "").trim().toLowerCase();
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
    var h = hashFreeCode(code);
    for (var i = 0; i < _codes.length; i++) {
      var item = _codes[i];
      if (item.code && item.code === code) return item;
      if (item.codeHash && item.codeHash === h) return item;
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
    if (codeObj.ownerEmail) return "Mã giới thiệu riêng CTV (" + codeObj.ownerEmail + ")";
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
    var appliedLabel = obj.code || code;
    var prev = readSaved();
    var hist = Array.isArray(prev.history) ? prev.history.slice() : [];
    if (hist.indexOf(appliedLabel) < 0) hist.push(appliedLabel);
    writeSaved({ code: appliedLabel, appliedAt: Date.now(), history: hist.slice(-20) });
    emit();

    var msg = "";
    if (obj.type === "free") {
      msg = "✓ Đã áp dụng mã " + appliedLabel + " — Mở khóa FREE 100% (" + describeScopes(obj.scopes) + ")!";
    } else if (obj.type === "discount") {
      msg = "✓ Đã áp dụng mã " + appliedLabel + " — Giảm " + obj.discountPct + "% khi chuyển khoản Ví MoMo!";
    } else if (obj.ownerEmail) {
      msg = "✓ Đã áp dụng mã giới thiệu " + appliedLabel + " — Đơn hàng sẽ gửi thông báo trực tiếp tới CTV phụ trách!";
    } else {
      msg = "✓ Đã ghi nhận mã giới thiệu " + appliedLabel + "!";
    }
    return { ok: true, codeObj: obj, message: msg };
  }

  function clearCode() {
    var prev = readSaved();
    writeSaved({ code: "", appliedAt: Date.now(), history: prev.history || [] });
    emit();
  }

  async function refresh(opts) {
    var a = window.KETAuth;
    if (!a || !a._fb) {
      if (_pendingUrlRef) {
        var r = _pendingUrlRef;
        _pendingUrlRef = "";
        applyCode(r);
      }
      return;
    }
    var force = Boolean(opts && opts.force);
    try {
      var fs = a._fb.fsMod;
      var db = a._fb.db;
      var cfgP = typeof a.getPaymentConfig === "function"
        ? a.getPaymentConfig({ force: force })
        : fs.getDoc(fs.doc(db, "config", "payment")).then(function (snap) {
            return (snap && snap.exists && snap.exists()) ? { exists: true, data: snap.data() || {} } : { exists: false, data: {} };
          }).catch(function () { return null; });
      var promoP = typeof a.getPromoCodes === "function"
        ? a.getPromoCodes({ force: force })
        : fs.getDocs(fs.collection(db, "promo_codes")).then(function (qs) {
            var out = [];
            if (qs && Array.isArray(qs.docs)) {
              qs.docs.forEach(function (ds) {
                var row = ds.data() || {};
                row.id = ds.id;
                out.push(row);
              });
            }
            return out;
          }).catch(function () { return null; });
      var results = await Promise.all([cfgP, promoP]);
      var cfgRes = results[0];
      var promoList = results[1];
      if (cfgRes && cfgRes.exists) {
        var d = cfgRes.data || {};
        if (Array.isArray(d.referralCodes)) {
          _adminCodes = d.referralCodes.map(sanitizeCodeEntry).filter(Boolean);
          _loadedCloud = true;
        }
      }
      if (Array.isArray(promoList)) {
        _ctvCodes = promoList.map(function (raw) {
          var row = Object.assign({}, raw || {});
          row.code = row.code || row.id;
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
  document.addEventListener("ket-auth-user", function () {
    if (!_loadedCloud) refresh();
  });

  window.KETReferral = {
    STORAGE_KEY: STORAGE_KEY,
    ALL_SCOPES: ALL_SCOPES,
    SCOPE_LABELS: SCOPE_LABELS,
    CTV_MAX_DISCOUNT_PCT: CTV_MAX_DISCOUNT_PCT,
    normalizeCode: normalizeCode,
    hashFreeCode: hashFreeCode,
    toPublicConfig: toPublicConfig,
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
    getCodeOwnerEmail: getCodeOwnerEmail,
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
