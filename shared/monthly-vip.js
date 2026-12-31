/*
 * LMS Của NDT — Unified Auto-VIP System (ALL Current & Future Subjects)
 * Dual-storage zero-rules-change architecture:
 *   - Plaintext Admin ledger: entitlements/_monthly_vip_admin (Admin read/write only)
 *   - Public hashed lookup:   config/payment.monthlyVipHashes ([{ s, h, exp, perm? }])
 *
 * Automatically unlocks ALL current AND any future subjects added to lmsndt.ap.vn for:
 *   1) Super Admin (isAdmin)
 *   2) Active CTV (ctv_staff/{email}.active === true)
 *   3) Bulk Gmail VIP list — BOTH 1-month auto-reset (30days / calendar_month) AND Lifetime (vĩnh viễn)
 *   4) Lifetime All-Subjects entitlement (entitlements/{uid}.vipAll === true)
 *
 * Any new subject added to LMS Của NDT simply loads this file and calls:
 *   window.LMSAutoVip.isUnlocked(entitlementDoc)
 * Classic IIFE script (safe on https://, http://127.0.0.1, and file://).
 */
(function () {
  "use strict";

  var DAY_MS = 86400000;
  var DAYS_30_MS = 30 * DAY_MS;
  var VN_OFFSET_MS = 7 * 3600000;
  var DEFAULT_CYCLE_MODE = "30days";
  var LIFETIME_EXP_MS = 4102444800000;       // 2100-01-01T00:00:00Z (backward-compatible exp > now)
  var LIFETIME_THRESHOLD_MS = 3786825600000; // 2090-01-01T00:00:00Z

  var _hashes = [];
  var _loadedCloud = false;
  var _listeners = [];

  // Standard FIPS 180-4 SHA-256 initial hash values & round constants
  var K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function toUtf8Bytes(str) {
    var s = String(str || "");
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(s);
    }
    var out = [];
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 0x80) {
        out.push(c);
      } else if (c < 0x800) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
        var c2 = s.charCodeAt(++i);
        var cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        out.push(
          0xf0 | (cp >> 18),
          0x80 | ((cp >> 12) & 0x3f),
          0x80 | ((cp >> 6) & 0x3f),
          0x80 | (cp & 0x3f)
        );
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  function rotr(x, n) {
    return (x >>> n) | (x << (32 - n));
  }

  function sha256Hex(str) {
    var bytes = toUtf8Bytes(str);
    var bitLenHi = Math.floor((bytes.length * 8) / 0x100000000) >>> 0;
    var bitLenLo = (bytes.length * 8) >>> 0;
    var totalLen = Math.ceil((bytes.length + 9) / 64) * 64;
    var buf = new Uint8Array(totalLen);
    for (var i = 0; i < bytes.length; i++) buf[i] = bytes[i];
    buf[bytes.length] = 0x80;
    buf[totalLen - 8] = (bitLenHi >>> 24) & 0xff;
    buf[totalLen - 7] = (bitLenHi >>> 16) & 0xff;
    buf[totalLen - 6] = (bitLenHi >>> 8) & 0xff;
    buf[totalLen - 5] = bitLenHi & 0xff;
    buf[totalLen - 4] = (bitLenLo >>> 24) & 0xff;
    buf[totalLen - 3] = (bitLenLo >>> 16) & 0xff;
    buf[totalLen - 2] = (bitLenLo >>> 8) & 0xff;
    buf[totalLen - 1] = bitLenLo & 0xff;

    var H0 = 0x6a09e667, H1 = 0xbb67ae85, H2 = 0x3c6ef372, H3 = 0xa54ff53a;
    var H4 = 0x510e527f, H5 = 0x9b05688c, H6 = 0x1f83d9ab, H7 = 0x5be0cd19;
    var W = new Uint32Array(64);

    for (var offset = 0; offset < totalLen; offset += 64) {
      for (var t = 0; t < 16; t++) {
        var j = offset + t * 4;
        W[t] = ((buf[j] << 24) | (buf[j + 1] << 16) | (buf[j + 2] << 8) | buf[j + 3]) >>> 0;
      }
      for (var t2 = 16; t2 < 64; t2++) {
        var s0 = (rotr(W[t2 - 15], 7) ^ rotr(W[t2 - 15], 18) ^ (W[t2 - 15] >>> 3)) >>> 0;
        var s1 = (rotr(W[t2 - 2], 17) ^ rotr(W[t2 - 2], 19) ^ (W[t2 - 2] >>> 10)) >>> 0;
        W[t2] = (W[t2 - 16] + s0 + W[t2 - 7] + s1) >>> 0;
      }

      var a = H0, b = H1, c = H2, d = H3, e = H4, f = H5, g = H6, h = H7;
      for (var r = 0; r < 64; r++) {
        var S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
        var ch = ((e & f) ^ ((~e) & g)) >>> 0;
        var temp1 = (h + S1 + ch + K[r] + W[r]) >>> 0;
        var S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
        var maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
        var temp2 = (S0 + maj) >>> 0;

        h = g; g = f; f = e;
        e = (d + temp1) >>> 0;
        d = c; c = b; b = a;
        a = (temp1 + temp2) >>> 0;
      }

      H0 = (H0 + a) >>> 0; H1 = (H1 + b) >>> 0; H2 = (H2 + c) >>> 0; H3 = (H3 + d) >>> 0;
      H4 = (H4 + e) >>> 0; H5 = (H5 + f) >>> 0; H6 = (H6 + g) >>> 0; H7 = (H7 + h) >>> 0;
    }

    return [H0, H1, H2, H3, H4, H5, H6, H7].map(function (v) {
      return ("00000000" + (v >>> 0).toString(16)).slice(-8);
    }).join("");
  }

  function normalizeEmail(raw) {
    return String(raw || "").trim().toLowerCase();
  }

  function hashEmail(raw) {
    var norm = normalizeEmail(raw);
    return norm ? sha256Hex(norm) : "";
  }

  function isPermanentExp(expiresAt, permFlag) {
    return Boolean(permFlag === true || Number(expiresAt) >= LIFETIME_THRESHOLD_MS);
  }

  function parseEmails(rawText) {
    var text = String(rawText || "");
    var segments = text.split(/[\r\n,;]+/);
    var emailRe = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    var seen = Object.create(null);
    var valid = [];
    var invalid = [];
    var duplicates = 0;

    for (var i = 0; i < segments.length; i++) {
      var seg = segments[i].trim();
      if (!seg) continue;
      var matches = seg.match(emailRe);
      if (matches && matches.length) {
        for (var j = 0; j < matches.length; j++) {
          var em = normalizeEmail(matches[j]);
          if (seen[em]) {
            duplicates += 1;
          } else {
            seen[em] = true;
            valid.push(em);
          }
        }
      } else {
        invalid.push(seg.slice(0, 80));
      }
    }
    return { valid: valid, invalid: invalid, duplicates: duplicates };
  }

  function computeExpiresAt(mode, baseMs) {
    if (mode === "lifetime") return LIFETIME_EXP_MS;
    var base = Number(baseMs) || Date.now();
    if (mode === "calendar_month") {
      var vn = new Date(base + VN_OFFSET_MS);
      return Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth() + 1, 1, 0, 0, 0, 0) - VN_OFFSET_MS;
    }
    return base + DAYS_30_MS;
  }

  function extendExpiresAt(currentExpMs, mode, nowMs) {
    if (mode === "lifetime" || isPermanentExp(currentExpMs)) return LIFETIME_EXP_MS;
    var now = Number(nowMs) || Date.now();
    var anchor = Math.max(now, Number(currentExpMs) || 0);
    return computeExpiresAt(mode, anchor);
  }

  function formatDateVi(ms) {
    if (isPermanentExp(ms)) return "♾ Vĩnh viễn";
    var n = Number(ms) || 0;
    if (!n) return "—";
    try {
      return new Intl.DateTimeFormat("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      }).format(new Date(n));
    } catch (_e) {
      var vn = new Date(n + VN_OFFSET_MS);
      var dd = String(vn.getUTCDate()).padStart(2, "0");
      var mm = String(vn.getUTCMonth() + 1).padStart(2, "0");
      return dd + "/" + mm + "/" + vn.getUTCFullYear();
    }
  }

  function formatExpiryVi(expiresAt, permFlag) {
    return isPermanentExp(expiresAt, permFlag) ? "♾ Vĩnh viễn" : formatDateVi(expiresAt);
  }

  function daysLeft(expiresAt, nowMs) {
    if (isPermanentExp(expiresAt)) return Infinity;
    var diff = (Number(expiresAt) || 0) - (Number(nowMs) || Date.now());
    return diff > 0 ? Math.ceil(diff / DAY_MS) : 0;
  }

  function randomSalt() {
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      var buf = new Uint8Array(8);
      window.crypto.getRandomValues(buf);
      var out = "";
      for (var i = 0; i < buf.length; i++) out += ("0" + buf[i].toString(16)).slice(-2);
      return out;
    }
    return ("00000000" + Math.floor(Math.random() * 0xffffffff).toString(16)).slice(-8);
  }

  function hashEmailSalted(raw, salt) {
    var norm = normalizeEmail(raw);
    var s = String(salt || "").trim();
    return norm ? (s ? sha256Hex(s + ":" + norm) : sha256Hex(norm)) : "";
  }

  function sanitizeHashEntry(item) {
    if (!item || typeof item !== "object") return null;
    var h = String(item.h || "").trim().toLowerCase();
    var perm = isPermanentExp(item.exp, item.perm);
    var exp = perm ? LIFETIME_EXP_MS : Number(item.exp);
    var s = typeof item.s === "string" ? item.s.trim() : "";
    if (!/^[a-f0-9]{64}$/.test(h) || !isFinite(exp) || exp <= 0) return null;
    var out = s ? { s: s, h: h, exp: exp } : { h: h, exp: exp };
    if (perm) out.perm = true;
    return out;
  }

  function emit() {
    _listeners.forEach(function (fn) {
      try { fn(); } catch (_e) {}
    });
  }

  function onChange(fn) {
    if (typeof fn === "function") _listeners.push(fn);
  }

  function setHashesFromConfig(arr) {
    if (!Array.isArray(arr)) return;
    _hashes = arr.map(sanitizeHashEntry).filter(Boolean);
    _loadedCloud = true;
    emit();
  }

  function buildPublicHashes(entries, nowMs) {
    var now = Number(nowMs) || Date.now();
    var out = [];
    var seen = Object.create(null);
    (Array.isArray(entries) ? entries : []).forEach(function (e) {
      if (!e || typeof e !== "object") return;
      var perm = isPermanentExp(e.expiresAt, e.permanent);
      var exp = perm ? LIFETIME_EXP_MS : (Number(e.expiresAt) || 0);
      if (!perm && exp <= now) return;
      var norm = normalizeEmail(e.email);
      if (norm) {
        var salt = (typeof e.salt === "string" && e.salt.trim().length >= 8) ? e.salt.trim() : randomSalt();
        e.salt = salt;
        var sh = hashEmailSalted(norm, salt);
        var key = salt + ":" + sh;
        if (!seen[key] || exp > seen[key].exp || (perm && !seen[key].perm)) {
          var rec = { s: salt, h: sh, exp: exp };
          if (perm) rec.perm = true;
          seen[key] = rec;
        }
        return;
      }
      var h = /^[a-f0-9]{64}$/i.test(String(e.hash || "")) ? String(e.hash).toLowerCase() : "";
      if (!h) return;
      if (!seen[h] || exp > seen[h].exp || (perm && !seen[h].perm)) {
        var rec2 = { h: h, exp: exp };
        if (perm) rec2.perm = true;
        seen[h] = rec2;
      }
    });
    Object.keys(seen).forEach(function (k) { out.push(seen[k]); });
    return out;
  }

  function getStatusForEmail(email, nowMs) {
    var now = Number(nowMs) || Date.now();
    var norm = normalizeEmail(email);
    var unsalted = norm ? sha256Hex(norm) : "";
    if (!unsalted) return { active: false, permanent: false, expiresAt: 0, daysLeft: 0 };
    var maxExp = 0;
    var isPerm = false;
    for (var i = 0; i < _hashes.length; i++) {
      var entry = _hashes[i];
      var match = entry.s
        ? (sha256Hex(entry.s + ":" + norm) === entry.h)
        : (entry.h === unsalted);
      if (match) {
        if (isPermanentExp(entry.exp, entry.perm)) {
          isPerm = true;
          maxExp = LIFETIME_EXP_MS;
        } else if (entry.exp > maxExp) {
          maxExp = entry.exp;
        }
      }
    }
    var active = isPerm || maxExp > now;
    return {
      active: active,
      permanent: isPerm,
      expiresAt: maxExp,
      daysLeft: isPerm ? Infinity : (active ? Math.ceil((maxExp - now) / DAY_MS) : 0)
    };
  }

  function getCurrentUserStatus(nowMs) {
    var a = window.KETAuth;
    var u = a && typeof a.getUser === "function" ? a.getUser() : null;
    if (!u || !u.email) return { active: false, permanent: false, expiresAt: 0, daysLeft: 0 };
    return getStatusForEmail(u.email, nowMs);
  }

  function isCurrentUserVip(nowMs) {
    return getCurrentUserStatus(nowMs).active;
  }

  // ===== Single Source of Truth for ALL Current & Future Subjects =====
  function getAutoAllSubjectsVipReason(entitlementDoc, nowMs) {
    var a = window.KETAuth;
    var u = a && typeof a.getUser === "function" ? a.getUser() : null;
    if (a && typeof a.isAdmin === "function" && u && a.isAdmin(u)) return "admin";
    if (a && typeof a.isCtv === "function" && u && a.isCtv(u)) return "ctv";
    var st = getCurrentUserStatus(nowMs);
    if (st && st.active) return st.permanent ? "email_vip_lifetime" : "monthly_vip";
    if (entitlementDoc && typeof entitlementDoc === "object" && entitlementDoc.vipAll === true) return "vip_all";
    return "";
  }

  function isAutoAllSubjectsVip(entitlementDoc, nowMs) {
    return Boolean(getAutoAllSubjectsVipReason(entitlementDoc, nowMs));
  }

  async function refresh(opts) {
    var a = window.KETAuth;
    if (!a || !a._fb) return;
    var force = Boolean(opts && opts.force);
    try {
      var res = typeof a.getPaymentConfig === "function"
        ? await a.getPaymentConfig({ force: force })
        : await a._fb.fsMod.getDoc(a._fb.fsMod.doc(a._fb.db, "config", "payment")).then(function (snap) {
            return (snap && snap.exists && snap.exists()) ? { exists: true, data: snap.data() || {} } : { exists: false, data: {} };
          });
      if (res && res.exists) {
        var d = res.data || {};
        if (Array.isArray(d.monthlyVipHashes)) {
          setHashesFromConfig(d.monthlyVipHashes);
        } else {
          setHashesFromConfig([]);
        }
      }
    } catch (_e) {}
  }

  document.addEventListener("ket-auth-ready", function () { refresh(); });
  document.addEventListener("ket-auth-user", function () {
    emit();
    if (!_loadedCloud) refresh();
  });
  document.addEventListener("ket-ctv-updated", function () { emit(); });

  window.KETMonthlyVip = {
    DAY_MS: DAY_MS,
    DAYS_30_MS: DAYS_30_MS,
    DEFAULT_CYCLE_MODE: DEFAULT_CYCLE_MODE,
    LIFETIME_EXP_MS: LIFETIME_EXP_MS,
    LIFETIME_THRESHOLD_MS: LIFETIME_THRESHOLD_MS,
    sha256Hex: sha256Hex,
    normalizeEmail: normalizeEmail,
    hashEmail: hashEmail,
    hashEmailSalted: hashEmailSalted,
    isPermanentExp: isPermanentExp,
    parseEmails: parseEmails,
    computeExpiresAt: computeExpiresAt,
    extendExpiresAt: extendExpiresAt,
    formatDateVi: formatDateVi,
    formatExpiryVi: formatExpiryVi,
    daysLeft: daysLeft,
    getHashes: function () { return _hashes.slice(); },
    isCloudLoaded: function () { return _loadedCloud; },
    setHashesFromConfig: setHashesFromConfig,
    buildPublicHashes: buildPublicHashes,
    getStatusForEmail: getStatusForEmail,
    getCurrentUserStatus: getCurrentUserStatus,
    isCurrentUserVip: isCurrentUserVip,
    getAutoAllSubjectsVipReason: getAutoAllSubjectsVipReason,
    isAutoAllSubjectsVip: isAutoAllSubjectsVip,
    refresh: refresh,
    onChange: onChange
  };

  // Standard global contract for EVERY current & future subject paywall on LMS Của NDT
  window.LMSAutoVip = {
    LIFETIME_EXP_MS: LIFETIME_EXP_MS,
    isPermanentExp: isPermanentExp,
    getReason: getAutoAllSubjectsVipReason,
    isUnlocked: isAutoAllSubjectsVip,
    getEmailStatus: getCurrentUserStatus,
    onChange: onChange,
    refresh: refresh
  };
})();
