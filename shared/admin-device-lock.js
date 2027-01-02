/*
 * LMS Của NDT — 2-Device Admin Hardware Lock (ECDSA P-256 non-extractable + WebAuthn + Offline SVG QR)
 * Locks admin.html & payroll.html to at most 2 registered devices (e.g. PC Windows + iPhone XS Max).
 * Zero external QR/CDN calls; strict CSP compatible.
 */
(function () {
  "use strict";

  var DOC_COL = "entitlements";
  var DOC_ID = "_admin_device_lock";
  var MAX_DEVICES = 2;
  var PAIR_TTL_MS = 5 * 60 * 1000;
  var LAST_SEEN_THROTTLE_MS = 12 * 60 * 60 * 1000;
  var MAX_BLOCKED_LOGS = 12;
  var MAX_REC_FAILS = 3;
  var REC_LOCKOUT_MS = 5 * 60 * 1000;

  var DB_NAME = "lms_admin_vault_v1";
  var STORE_NAME = "keys";
  var KEY_REC = "device_keypair_v1";
  var DEVICE_ID_LS_KEY = "lms_adm_dev_id_v1";
  var SESSION_UNLOCK_KEY = "lms_adm_dev_unlocked_v1";
  var PENDING_PAIR_KEY = "lms_adm_pair_pending_v1";
  var REC_ATTEMPT_KEY = "lms_adm_rec_fail_v1";

  var PAIR_SALT = "LMS_ADM_PAIR_V1:";
  var REC_SALT = "LMS_ADM_REC_V1:";
  var REC_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  var _guardSeq = 0;

  // Capture #pair=<token> immediately before Firebase Auth / OAuth redirect strips the hash
  if (typeof window !== "undefined" && window.location) {
    try {
      var initHash = String(window.location.hash || "");
      var mPair = initHash.match(/^#pair=([A-Za-z0-9_-]{16,64})$/);
      if (mPair && mPair[1]) {
        try { window.sessionStorage.setItem(PENDING_PAIR_KEY, mPair[1]); } catch (_e) {}
        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      }
    } catch (_e) {}
  }

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function bytesToBase64Url(bytes) {
    var u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    var bin = "";
    for (var i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
    var b64 = (typeof btoa === "function")
      ? btoa(bin)
      : Buffer.from(u8).toString("base64");
    return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function base64UrlToBytes(str) {
    var s = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    if (typeof atob === "function") {
      var bin = atob(s);
      var out = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }
    return new Uint8Array(Buffer.from(s, "base64"));
  }

  function utf8Encode(str) {
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(String(str == null ? "" : str));
    var s = String(str == null ? "" : str);
    var out = [];
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
        var n = s.charCodeAt(++i);
        var cp = 0x10000 + (((c & 0x3ff) << 10) | (n & 0x3ff));
        out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return new Uint8Array(out);
  }

  function getSubtle() {
    if (typeof crypto !== "undefined" && crypto.subtle) return crypto.subtle;
    return null;
  }

  function getRandomBytes(len) {
    var arr = new Uint8Array(len);
    if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
      crypto.getRandomValues(arr);
      return arr;
    }
    throw new Error("Trình duyệt không hỗ trợ crypto.getRandomValues.");
  }

  function randomBase64Url(byteLen) {
    return bytesToBase64Url(getRandomBytes(byteLen));
  }

  async function sha256Hex(str) {
    var subtle = getSubtle();
    if (!subtle) throw new Error("Trình duyệt không hỗ trợ Web Crypto SHA-256.");
    var digest = await subtle.digest("SHA-256", utf8Encode(str));
    var u8 = new Uint8Array(digest);
    var hex = "";
    for (var i = 0; i < u8.length; i++) {
      hex += (u8[i] < 16 ? "0" : "") + u8[i].toString(16);
    }
    return hex;
  }

  function normalizeRecoveryCode(raw) {
    return String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  }

  function formatRecoveryCode(norm) {
    var clean = normalizeRecoveryCode(norm).slice(0, 24);
    var parts = [];
    for (var i = 0; i < clean.length; i += 4) parts.push(clean.slice(i, i + 4));
    return parts.join("-");
  }

  function generateRecoveryCode() {
    var bytes = getRandomBytes(24);
    var raw = "";
    for (var i = 0; i < 24; i++) raw += REC_ALPHABET[bytes[i] % REC_ALPHABET.length];
    return formatRecoveryCode(raw);
  }

  function hashRecoveryCode(code) {
    return sha256Hex(REC_SALT + normalizeRecoveryCode(code));
  }

  function hashPairToken(token) {
    return sha256Hex(PAIR_SALT + String(token || "").trim());
  }

  function getPendingPairToken() {
    if (typeof window === "undefined") return "";
    try {
      return String(window.sessionStorage.getItem(PENDING_PAIR_KEY) || "").trim();
    } catch (_e) {
      return "";
    }
  }

  function hasPendingPairToken() {
    return /^[A-Za-z0-9_-]{16,64}$/.test(getPendingPairToken());
  }

  function clearPendingPairToken() {
    if (typeof window === "undefined") return;
    try { window.sessionStorage.removeItem(PENDING_PAIR_KEY); } catch (_e) {}
  }

  function detectDeviceProfile() {
    if (typeof navigator === "undefined") {
      return { osFamily: "other", osLabel: "Thiết bị", browser: "Unknown", screen: "", suggestedLabel: "Thiết bị Admin", uaSummary: "Unknown" };
    }
    var ua = String(navigator.userAgent || "");
    var platform = String(navigator.platform || "");
    var maxTouch = Number(navigator.maxTouchPoints || 0);
    var sw = (typeof screen !== "undefined" && screen.width) ? Number(screen.width) : 0;
    var sh = (typeof screen !== "undefined" && screen.height) ? Number(screen.height) : 0;
    var minS = Math.min(sw, sh);
    var maxS = Math.max(sw, sh);

    var osFamily = "other";
    var osLabel = "Thiết bị";
    if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && maxTouch > 1)) {
      osFamily = "ios";
      osLabel = /iPad/i.test(ua) ? "iPad (iOS)" : "iPhone (iOS)";
    } else if (/Windows/i.test(ua) || /Win/i.test(platform)) {
      osFamily = "windows";
      osLabel = "Windows PC";
    } else if (/Android/i.test(ua)) {
      osFamily = "android";
      osLabel = "Android";
    } else if (/Macintosh|Mac OS X/i.test(ua) || /Mac/i.test(platform)) {
      osFamily = "macos";
      osLabel = "macOS";
    } else if (/Linux/i.test(ua)) {
      osFamily = "linux";
      osLabel = "Linux";
    }

    var browser = "Browser";
    if (/Edg\//i.test(ua)) browser = "Edge";
    else if (/CriOS\//i.test(ua)) browser = "Chrome iOS";
    else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = "Chrome";
    else if (/FxiOS\/|Firefox\//i.test(ua)) browser = "Firefox";
    else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = "Safari";

    var suggestedLabel = "Thiết bị Admin";
    if (osFamily === "ios") {
      suggestedLabel = (minS === 414 && maxS === 896) ? "iPhone XS Max" : (/iPad/i.test(ua) ? "iPad" : "iPhone / iPad");
    } else if (osFamily === "windows") {
      suggestedLabel = "PC Windows (Máy chính)";
    } else if (osFamily === "macos") {
      suggestedLabel = "Mac (Admin)";
    } else if (osFamily === "android") {
      suggestedLabel = "Android";
    }

    var screenStr = (sw > 0 && sh > 0) ? (sw + "×" + sh) : "";
    var uaSummary = osLabel + " · " + browser + (screenStr ? (" · " + screenStr) : "");
    return {
      osFamily: osFamily,
      osLabel: osLabel,
      browser: browser,
      screen: screenStr,
      suggestedLabel: suggestedLabel,
      uaSummary: uaSummary
    };
  }

  function osMatchesExpected(actualOs, expectedOs) {
    var exp = String(expectedOs || "any").toLowerCase();
    if (!exp || exp === "any") return true;
    return String(actualOs || "").toLowerCase() === exp;
  }

  // ===== IndexedDB Vault (ECDSA P-256 non-extractable) =====
  function openVaultDb() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        reject(new Error("Trình duyệt không hỗ trợ IndexedDB."));
        return;
      }
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error("Không mở được kho khóa thiết bị.")); };
    });
  }

  function idbGet(key) {
    return openVaultDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, "readonly");
        var st = tx.objectStore(STORE_NAME);
        var req = st.get(key);
        req.onsuccess = function () { db.close(); resolve(req.result || null); };
        req.onerror = function () { db.close(); reject(req.error || new Error("Lỗi đọc kho khóa.")); };
      });
    });
  }

  function idbPut(key, val) {
    return openVaultDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, "readwrite");
        var st = tx.objectStore(STORE_NAME);
        var req = st.put(val, key);
        req.onsuccess = function () { db.close(); resolve(val); };
        req.onerror = function () { db.close(); reject(req.error || new Error("Lỗi lưu kho khóa.")); };
      });
    });
  }

  function idbDelete(key) {
    return openVaultDb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_NAME, "readwrite");
        var req = tx.objectStore(STORE_NAME).delete(key);
        req.onsuccess = function () { db.close(); resolve(true); };
        req.onerror = function () { db.close(); resolve(false); };
      });
    }).catch(function () { return false; });
  }

  function getCachedDeviceId() {
    try { return String(window.localStorage.getItem(DEVICE_ID_LS_KEY) || ""); } catch (_e) { return ""; }
  }

  async function getLocalKeypair() {
    try {
      var rec = await idbGet(KEY_REC);
      if (rec && rec.deviceId && rec.privateKey && rec.publicKeyJwk) return rec;
    } catch (_e) {}
    return null;
  }

  async function getOrCreateLocalKeypair() {
    var existing = await getLocalKeypair();
    if (existing) return existing;
    var subtle = getSubtle();
    if (!subtle) throw new Error("Trình duyệt không hỗ trợ Web Crypto ECDSA P-256.");
    // MUST remain extractable: false so privateKey cannot be exported or copied via DevTools
    var kp = await subtle.generateKey(
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["sign", "verify"]
    );
    var rawPub = await subtle.exportKey("jwk", kp.publicKey);
    var publicKeyJwk = { kty: rawPub.kty, crv: rawPub.crv, x: rawPub.x, y: rawPub.y };
    var deviceId = "dev_" + randomBase64Url(12);
    var record = {
      deviceId: deviceId,
      privateKey: kp.privateKey,
      publicKeyJwk: publicKeyJwk,
      createdAtMs: Date.now()
    };
    await idbPut(KEY_REC, record);
    try { window.localStorage.setItem(DEVICE_ID_LS_KEY, deviceId); } catch (_e) {}
    return record;
  }

  async function signChallenge(privateKey, challengeBytes) {
    var subtle = getSubtle();
    var buf = await subtle.sign({ name: "ECDSA", hash: "SHA-256" }, privateKey, challengeBytes);
    return new Uint8Array(buf);
  }

  async function verifyChallenge(publicKeyJwk, challengeBytes, signatureBytes) {
    try {
      var subtle = getSubtle();
      if (!subtle || !publicKeyJwk || !publicKeyJwk.x || !publicKeyJwk.y) return false;
      var pubKey = await subtle.importKey(
        "jwk",
        { kty: "EC", crv: "P-256", x: publicKeyJwk.x, y: publicKeyJwk.y, ext: true },
        { name: "ECDSA", namedCurve: "P-256" },
        false,
        ["verify"]
      );
      return await subtle.verify({ name: "ECDSA", hash: "SHA-256" }, pubKey, signatureBytes, challengeBytes);
    } catch (_e) {
      return false;
    }
  }

  // ===== WebAuthn Platform Biometric (Face ID / Windows Hello) =====
  async function isPlatformBiometricAvailable() {
    try {
      if (typeof window === "undefined" || !window.PublicKeyCredential || typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !== "function") {
        return false;
      }
      return Boolean(await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable());
    } catch (_e) {
      return false;
    }
  }

  async function enrollBiometric(user, slotLabel) {
    if (typeof navigator === "undefined" || !navigator.credentials || typeof navigator.credentials.create !== "function") {
      throw new Error("Thiết bị chưa hỗ trợ WebAuthn / sinh trắc học.");
    }
    var uidBytes = utf8Encode((user && user.uid ? user.uid : "admin") + ":" + Date.now());
    var challenge = getRandomBytes(32);
    var rpId = (typeof window !== "undefined" && window.location && window.location.hostname) ? window.location.hostname : "localhost";
    var cred = await navigator.credentials.create({
      publicKey: {
        challenge: challenge,
        rp: { name: "LMS Của NDT · Admin", id: rpId },
        user: {
          id: uidBytes.slice(0, 64),
          name: (user && user.email) ? String(user.email) : "admin@lmsndt.ap.vn",
          displayName: String(slotLabel || "Admin LMS NDT").slice(0, 60)
        },
        pubKeyCredParams: [
          { type: "public-key", alg: -7 },
          { type: "public-key", alg: -257 }
        ],
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          userVerification: "required",
          residentKey: "preferred"
        },
        timeout: 60000,
        attestation: "none"
      }
    });
    if (!cred || !cred.rawId) throw new Error("Không tạo được khóa sinh trắc học.");
    return bytesToBase64Url(new Uint8Array(cred.rawId));
  }

  async function verifyBiometric(credId) {
    if (typeof navigator === "undefined" || !navigator.credentials || typeof navigator.credentials.get !== "function") {
      throw new Error("Thiết bị chưa hỗ trợ WebAuthn / sinh trắc học.");
    }
    var challenge = getRandomBytes(32);
    var rpId = (typeof window !== "undefined" && window.location && window.location.hostname) ? window.location.hostname : "localhost";
    var assertion = await navigator.credentials.get({
      publicKey: {
        challenge: challenge,
        rpId: rpId,
        allowCredentials: [
          { type: "public-key", id: base64UrlToBytes(credId), transports: ["internal"] }
        ],
        userVerification: "required",
        timeout: 60000
      }
    });
    return Boolean(assertion && assertion.rawId);
  }

  // ===== Session Unlock & Recovery Attempt Lockout =====
  function getSessionUnlockKey(uid, deviceId) {
    return String(uid || "") + "|" + String(deviceId || "");
  }

  function isSessionUnlocked(uid, deviceId) {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(SESSION_UNLOCK_KEY) === getSessionUnlockKey(uid, deviceId);
    } catch (_e) {
      return false;
    }
  }

  function markSessionUnlocked(uid, deviceId) {
    if (typeof window === "undefined") return;
    try { window.sessionStorage.setItem(SESSION_UNLOCK_KEY, getSessionUnlockKey(uid, deviceId)); } catch (_e) {}
  }

  function clearSessionUnlock() {
    if (typeof window === "undefined") return;
    try { window.sessionStorage.removeItem(SESSION_UNLOCK_KEY); } catch (_e) {}
  }

  function readRecFailState() {
    try {
      var raw = window.localStorage.getItem(REC_ATTEMPT_KEY);
      if (!raw) return { count: 0, untilMs: 0 };
      var obj = JSON.parse(raw);
      return { count: Number(obj.count) || 0, untilMs: Number(obj.untilMs) || 0 };
    } catch (_e) {
      return { count: 0, untilMs: 0 };
    }
  }

  function writeRecFailState(st) {
    try { window.localStorage.setItem(REC_ATTEMPT_KEY, JSON.stringify(st)); } catch (_e) {}
  }

  function clearRecFailState() {
    try { window.localStorage.removeItem(REC_ATTEMPT_KEY); } catch (_e) {}
  }

  // ===== Offline ISO/IEC 18004 QR SVG Generator (Byte Mode, EC Level M, Version 4-M & 6-M) =====
  var GF_EXP = new Uint8Array(512);
  var GF_LOG = new Uint8Array(256);
  (function initGf() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) GF_EXP[j] = GF_EXP[j - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var g = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(g.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < g.length; j++) {
        next[j] ^= g[j];
        next[j + 1] ^= gfMul(g[j], factor);
      }
      g = next;
    }
    return g;
  }

  function rsComputeEc(data, ecLen) {
    var gen = rsGeneratorPoly(ecLen);
    var rem = new Uint8Array(ecLen);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ rem[0];
      for (var j = 0; j < ecLen - 1; j++) rem[j] = rem[j + 1];
      rem[ecLen - 1] = 0;
      if (factor !== 0) {
        for (var k = 0; k < ecLen; k++) rem[k] ^= gfMul(gen[k + 1], factor);
      }
    }
    return rem;
  }

  var QR_SPECS = {
    4: { version: 4, size: 33, align: 26, dataBytes: 64, blocks: 2, blockData: 32, ecPerBlock: 18, maxChars: 62 },
    6: { version: 6, size: 41, align: 34, dataBytes: 108, blocks: 4, blockData: 27, ecPerBlock: 16, maxChars: 106 }
  };

  function encodeQrCodewords(bytes, spec) {
    var bits = [];
    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    }
    pushBits(4, 4); // Byte mode
    pushBits(bytes.length, 8); // Char count indicator (v1..9)
    for (var i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    var maxBits = spec.dataBytes * 8;
    var termLen = Math.min(4, maxBits - bits.length);
    for (var t = 0; t < termLen; t++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    var data = [];
    for (var b = 0; b < bits.length; b += 8) {
      var v = 0;
      for (var k = 0; k < 8; k++) v = (v << 1) | bits[b + k];
      data.push(v);
    }
    var padIdx = 0;
    while (data.length < spec.dataBytes) {
      data.push((padIdx % 2 === 0) ? 0xEC : 0x11);
      padIdx++;
    }

    var dataBlocks = [];
    var ecBlocks = [];
    for (var blk = 0; blk < spec.blocks; blk++) {
      var start = blk * spec.blockData;
      var slice = data.slice(start, start + spec.blockData);
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeEc(slice, spec.ecPerBlock));
    }

    var out = [];
    for (var di = 0; di < spec.blockData; di++) {
      for (var db = 0; db < spec.blocks; db++) out.push(dataBlocks[db][di]);
    }
    for (var ei = 0; ei < spec.ecPerBlock; ei++) {
      for (var eb = 0; eb < spec.blocks; eb++) out.push(ecBlocks[eb][ei]);
    }
    return out;
  }

  function makeQrMatrix(spec) {
    var size = spec.size;
    var modules = [];
    var isFunc = [];
    for (var r = 0; r < size; r++) {
      modules.push(new Array(size).fill(false));
      isFunc.push(new Array(size).fill(false));
    }

    function setFunc(rr, cc, dark) {
      if (rr < 0 || rr >= size || cc < 0 || cc >= size) return;
      modules[rr][cc] = Boolean(dark);
      isFunc[rr][cc] = true;
    }

    function placeFinder(top, left) {
      for (var dr = -1; dr <= 7; dr++) {
        for (var dc = -1; dc <= 7; dc++) {
          var rr = top + dr;
          var cc = left + dc;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          var inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          var dark = false;
          if (inOuter) {
            if (dr === 0 || dr === 6 || dc === 0 || dc === 6) dark = true;
            else if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) dark = true;
          }
          setFunc(rr, cc, dark);
        }
      }
    }

    function placeAlignment(cr, cc) {
      for (var dr = -2; dr <= 2; dr++) {
        for (var dc = -2; dc <= 2; dc++) {
          var dist = Math.max(Math.abs(dr), Math.abs(dc));
          setFunc(cr + dr, cc + dc, dist === 2 || dist === 0);
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);
    placeAlignment(spec.align, spec.align);

    // Timing patterns
    for (var i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Dark module (4*v + 9, 8)
    setFunc(4 * spec.version + 9, 8, true);

    // Reserve format info modules
    for (var f1 = 0; f1 <= 8; f1++) {
      if (!isFunc[8][f1]) setFunc(8, f1, false);
      if (!isFunc[f1][8]) setFunc(f1, 8, false);
    }
    for (var f2 = 0; f2 < 8; f2++) {
      if (!isFunc[8][size - 1 - f2]) setFunc(8, size - 1 - f2, false);
      if (f2 < 7 && !isFunc[size - 1 - f2][8]) setFunc(size - 1 - f2, 8, false);
    }

    return { size: size, modules: modules, isFunc: isFunc };
  }

  function applyFormatBits(matrix, maskId) {
    var size = matrix.size;
    var data = (0 << 3) | (maskId & 7); // EC level M = 00
    var rem = data << 10;
    for (var i = 4; i >= 0; i--) {
      if ((rem >>> (i + 10)) & 1) rem ^= (0x537 << i);
    }
    var fmt = ((data << 10) | rem) ^ 0x5412;

    function bit(pos) { return ((fmt >>> pos) & 1) === 1; }

    var m = matrix.modules;
    // Top-left horizontal: bits 14..7
    m[8][0] = bit(14);
    m[8][1] = bit(13);
    m[8][2] = bit(12);
    m[8][3] = bit(11);
    m[8][4] = bit(10);
    m[8][5] = bit(9);
    m[8][7] = bit(8);
    m[8][8] = bit(7);
    // Top-left vertical: bits 6..0
    m[7][8] = bit(6);
    m[5][8] = bit(5);
    m[4][8] = bit(4);
    m[3][8] = bit(3);
    m[2][8] = bit(2);
    m[1][8] = bit(1);
    m[0][8] = bit(0);
    // Bottom-left vertical: bits 14..8
    for (var j = 0; j < 7; j++) m[size - 1 - j][8] = bit(14 - j);
    // Top-right horizontal: bits 7..0
    for (var k = 0; k < 8; k++) m[8][size - 8 + k] = bit(7 - k);
  }

  function maskBit(maskId, r, c) {
    switch (maskId) {
      case 0: return ((r + c) % 2) === 0;
      case 1: return (r % 2) === 0;
      case 2: return (c % 3) === 0;
      case 3: return ((r + c) % 3) === 0;
      case 4: return ((Math.floor(r / 2) + Math.floor(c / 3)) % 2) === 0;
      case 5: return (((r * c) % 2) + ((r * c) % 3)) === 0;
      case 6: return ((((r * c) % 2) + ((r * c) % 3)) % 2) === 0;
      case 7: return ((((r + c) % 2) + ((r * c) % 3)) % 2) === 0;
      default: return false;
    }
  }

  function computeQrPenalty(modules) {
    var size = modules.length;
    var score = 0;
    // Rule 1: runs of >= 5 same color
    for (var r = 0; r < size; r++) {
      var runR = 1, runC = 1;
      for (var c = 1; c < size; c++) {
        if (modules[r][c] === modules[r][c - 1]) runR++;
        else { if (runR >= 5) score += runR - 2; runR = 1; }
        if (modules[c][r] === modules[c - 1][r]) runC++;
        else { if (runC >= 5) score += runC - 2; runC = 1; }
      }
      if (runR >= 5) score += runR - 2;
      if (runC >= 5) score += runC - 2;
    }
    // Rule 2: 2x2 blocks
    for (var r2 = 0; r2 < size - 1; r2++) {
      for (var c2 = 0; c2 < size - 1; c2++) {
        var v = modules[r2][c2];
        if (v === modules[r2][c2 + 1] && v === modules[r2 + 1][c2] && v === modules[r2 + 1][c2 + 1]) score += 3;
      }
    }
    // Rule 3: finder-like pattern
    function matchesFinder(arr, idx) {
      var p1 = [true, false, true, true, true, false, true, false, false, false, false];
      var p2 = [false, false, false, false, true, false, true, true, true, false, true];
      var ok1 = true, ok2 = true;
      for (var i = 0; i < 11; i++) {
        if (arr[idx + i] !== p1[i]) ok1 = false;
        if (arr[idx + i] !== p2[i]) ok2 = false;
      }
      return ok1 || ok2;
    }
    for (var rr = 0; rr < size; rr++) {
      var colArr = [];
      for (var cc = 0; cc < size; cc++) colArr.push(modules[cc][rr]);
      for (var p = 0; p <= size - 11; p++) {
        if (matchesFinder(modules[rr], p)) score += 40;
        if (matchesFinder(colArr, p)) score += 40;
      }
    }
    // Rule 4: dark ratio balance
    var dark = 0;
    for (var rd = 0; rd < size; rd++) {
      for (var cd = 0; cd < size; cd++) if (modules[rd][cd]) dark++;
    }
    var pct = (dark * 100) / (size * size);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function encodeQrMatrix(text) {
    var bytes = utf8Encode(text);
    var spec = bytes.length <= QR_SPECS[4].maxChars
      ? QR_SPECS[4]
      : (bytes.length <= QR_SPECS[6].maxChars ? QR_SPECS[6] : null);
    if (!spec) throw new Error("Dữ liệu QR quá dài (" + bytes.length + " byte, tối đa 106 byte).");
    var codewords = encodeQrCodewords(bytes, spec);
    var totalBits = codewords.length * 8;

    var base = makeQrMatrix(spec);
    var size = base.size;
    var bestModules = null;
    var bestScore = Infinity;

    for (var maskId = 0; maskId < 8; maskId++) {
      var mat = {
        size: size,
        isFunc: base.isFunc,
        modules: base.modules.map(function (row) { return row.slice(); })
      };
      var bitIdx = 0;
      var up = true;
      for (var col = size - 1; col >= 0; col -= 2) {
        if (col === 6) col = 5;
        for (var step = 0; step < size; step++) {
          var row = up ? (size - 1 - step) : step;
          for (var dx = 0; dx < 2; dx++) {
            var cc = col - dx;
            if (cc < 0 || mat.isFunc[row][cc]) continue;
            var dark = false;
            if (bitIdx < totalBits) {
              var cw = codewords[bitIdx >>> 3];
              dark = ((cw >>> (7 - (bitIdx & 7))) & 1) === 1;
              bitIdx++;
            }
            if (maskBit(maskId, row, cc)) dark = !dark;
            mat.modules[row][cc] = dark;
          }
        }
        up = !up;
      }
      applyFormatBits(mat, maskId);
      var pen = computeQrPenalty(mat.modules);
      if (pen < bestScore) {
        bestScore = pen;
        bestModules = mat.modules;
      }
    }
    return bestModules;
  }

  function renderQrSvg(text, sizePx) {
    var modules = encodeQrMatrix(text);
    var n = modules.length;
    var quiet = 4;
    var view = n + quiet * 2;
    var sz = Math.max(120, Math.min(480, Number(sizePx) || 220));
    var d = "";
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (modules[r][c]) {
          d += "M" + (c + quiet) + "," + (r + quiet) + "h1v1h-1z";
        }
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + view + ' ' + view + '" width="' + sz + '" height="' + sz + '" shape-rendering="crispEdges" role="img" aria-label="Mã QR ghép nối thiết bị">' +
      '<rect width="' + view + '" height="' + view + '" fill="#FFFFFF"/>' +
      '<path d="' + d + '" fill="#0F172A"/></svg>';
  }

  // ===== Firestore Adapter (supports mock injection for automated tests) =====
  function normalizeDoc(raw) {
    var d = (raw && typeof raw === "object") ? raw : {};
    var devs = Array.isArray(d.devices) ? d.devices.filter(Boolean).slice(0, MAX_DEVICES) : [];
    var logs = Array.isArray(d.blockedAttempts) ? d.blockedAttempts.filter(Boolean).slice(0, MAX_BLOCKED_LOGS) : [];
    return {
      locked: Boolean(d.locked),
      devices: devs,
      pairing: (d.pairing && typeof d.pairing === "object") ? Object.assign({}, d.pairing) : null,
      recoveryHash: typeof d.recoveryHash === "string" ? d.recoveryHash : "",
      blockedAttempts: logs,
      updatedAtMs: Number(d.updatedAtMs) || 0,
      updatedBy: typeof d.updatedBy === "string" ? d.updatedBy : ""
    };
  }

  function getDefaultFsAdapter() {
    var api = (typeof window !== "undefined") ? window.KETAuth : null;
    if (!api || !api._fb || !api._fb.db || !api._fb.fsMod) return null;
    var db = api._fb.db;
    var fs = api._fb.fsMod;
    return {
      get: async function () {
        var snap = await fs.getDoc(fs.doc(db, DOC_COL, DOC_ID));
        return snap.exists() ? normalizeDoc(snap.data()) : normalizeDoc(null);
      },
      set: async function (docObj) {
        var payload = Object.assign({}, normalizeDoc(docObj), {
          updatedAtMs: Date.now(),
          updatedAt: fs.serverTimestamp ? fs.serverTimestamp() : Date.now()
        });
        await fs.setDoc(fs.doc(db, DOC_COL, DOC_ID), payload, { merge: false });
        return normalizeDoc(payload);
      }
    };
  }

  async function fetchLockDoc(fsAdapter) {
    var ad = fsAdapter || getDefaultFsAdapter();
    if (!ad) return normalizeDoc(null);
    return normalizeDoc(await ad.get());
  }

  async function saveLockDoc(docObj, fsAdapter) {
    var ad = fsAdapter || getDefaultFsAdapter();
    if (!ad) throw new Error("Chưa kết nối Firestore.");
    return normalizeDoc(await ad.set(docObj));
  }

  // ===== Verification & Enrollment Operations =====
  async function verifyCurrentDevice(docObj, opts) {
    var doc = normalizeDoc(docObj);
    var kp = (opts && opts.keypair) ? opts.keypair : await getLocalKeypair();
    if (!kp) return { matched: false, reason: "no_local_key", slot: null, deviceId: "" };
    var slot = null;
    for (var i = 0; i < doc.devices.length; i++) {
      if (doc.devices[i] && doc.devices[i].deviceId === kp.deviceId) {
        slot = doc.devices[i];
        break;
      }
    }
    if (!slot) return { matched: false, reason: "unregistered", slot: null, deviceId: kp.deviceId };

    var challenge = getRandomBytes(32);
    var sig = await signChallenge(kp.privateKey, challenge);
    var validSig = await verifyChallenge(slot.publicKeyJwk, challenge, sig);
    if (!validSig) return { matched: false, reason: "bad_signature", slot: slot, deviceId: kp.deviceId };

    var prof = (opts && opts.profile) ? opts.profile : detectDeviceProfile();
    if (slot.osFamily && prof.osFamily && slot.osFamily !== "other" && prof.osFamily !== "other" && slot.osFamily !== prof.osFamily) {
      return { matched: false, reason: "os_mismatch", slot: slot, deviceId: kp.deviceId };
    }

    return {
      matched: true,
      reason: "ok",
      slot: slot,
      deviceId: kp.deviceId,
      hasBiometric: Boolean(slot.webauthnCredId)
    };
  }

  function findNextFreeSlot(docObj) {
    var doc = normalizeDoc(docObj);
    var used = {};
    doc.devices.forEach(function (d) { used[Number(d.slot)] = true; });
    if (!used[1]) return 1;
    if (!used[2]) return 2;
    return 0;
  }

  async function enrollCurrentDevice(opts) {
    var o = opts || {};
    var fsAdapter = o.fsAdapter;
    var doc = normalizeDoc(o.doc || await fetchLockDoc(fsAdapter));
    var kp = o.keypair || await getOrCreateLocalKeypair();
    var prof = o.profile || detectDeviceProfile();
    var label = String(o.label || prof.suggestedLabel || "Thiết bị Admin").trim().slice(0, 48);
    if (!label) label = "Thiết bị Admin";

    var existingIdx = -1;
    for (var i = 0; i < doc.devices.length; i++) {
      if (doc.devices[i].deviceId === kp.deviceId) { existingIdx = i; break; }
    }

    var targetSlot = Number(o.slot) || (existingIdx >= 0 ? Number(doc.devices[existingIdx].slot) : findNextFreeSlot(doc));
    if (targetSlot < 1 || targetSlot > MAX_DEVICES) {
      throw new Error("Đã đủ tối đa 2 thiết bị. Hãy gỡ 1 máy cũ trước khi thêm máy mới.");
    }

    var slotOwnerIdx = -1;
    for (var j = 0; j < doc.devices.length; j++) {
      if (Number(doc.devices[j].slot) === targetSlot) { slotOwnerIdx = j; break; }
    }
    if (existingIdx < 0 && doc.devices.length >= MAX_DEVICES && slotOwnerIdx < 0) {
      throw new Error("Đã đủ tối đa 2 thiết bị. Không thể thêm thiết bị thứ 3.");
    }
    if (slotOwnerIdx >= 0 && doc.devices[slotOwnerIdx].deviceId !== kp.deviceId && !o.replaceSlot) {
      throw new Error("Slot " + targetSlot + " đã có thiết bị \"" + (doc.devices[slotOwnerIdx].label || "") + "\".");
    }

    var webauthnCredId = o.webauthnCredId || "";
    if (!webauthnCredId && o.enableBiometric) {
      webauthnCredId = await enrollBiometric(o.user, label);
    } else if (!webauthnCredId && existingIdx >= 0 && !o.clearBiometric) {
      webauthnCredId = doc.devices[existingIdx].webauthnCredId || "";
    }

    var now = Date.now();
    var entry = {
      slot: targetSlot,
      deviceId: kp.deviceId,
      label: label,
      osFamily: prof.osFamily,
      uaSummary: prof.uaSummary,
      publicKeyJwk: kp.publicKeyJwk,
      webauthnCredId: webauthnCredId || "",
      addedAtMs: existingIdx >= 0 ? (Number(doc.devices[existingIdx].addedAtMs) || now) : now,
      lastSeenMs: now
    };

    var nextDevices = doc.devices.filter(function (d) {
      return d.deviceId !== kp.deviceId && Number(d.slot) !== targetSlot;
    });
    nextDevices.push(entry);
    nextDevices.sort(function (a, b) { return Number(a.slot) - Number(b.slot); });
    doc.devices = nextDevices.slice(0, MAX_DEVICES);
    doc.updatedBy = (o.user && o.user.email) ? String(o.user.email) : "";

    if (o.markPairingUsed && doc.pairing) {
      doc.pairing = Object.assign({}, doc.pairing, { used: true, tokenHash: "" });
    }

    var saved = o.skipSave ? normalizeDoc(doc) : await saveLockDoc(doc, fsAdapter);
    if (o.user && o.user.uid) markSessionUnlocked(o.user.uid, kp.deviceId);
    return { doc: saved, entry: entry, biometricEnabled: Boolean(entry.webauthnCredId) };
  }

  async function removeDeviceSlot(slotNum, opts) {
    var o = opts || {};
    var doc = normalizeDoc(o.doc || await fetchLockDoc(o.fsAdapter));
    var target = Number(slotNum);
    var nextDevices = doc.devices.filter(function (d) { return Number(d.slot) !== target; });
    if (doc.locked && nextDevices.length === 0) {
      throw new Error("Không thể gỡ thiết bị cuối cùng khi đang bật khóa cứng.");
    }
    doc.devices = nextDevices;
    if (doc.pairing && Number(doc.pairing.slot) === target) {
      doc.pairing = Object.assign({}, doc.pairing, { used: true, tokenHash: "" });
    }
    doc.updatedBy = (o.user && o.user.email) ? String(o.user.email) : "";
    return o.skipSave ? normalizeDoc(doc) : await saveLockDoc(doc, o.fsAdapter);
  }

  async function createPairingSession(opts) {
    var o = opts || {};
    var doc = normalizeDoc(o.doc || await fetchLockDoc(o.fsAdapter));
    var slot = Number(o.slot) || findNextFreeSlot(doc) || 2;
    if (slot < 1 || slot > MAX_DEVICES) throw new Error("Slot ghép nối không hợp lệ.");
    var expectedOs = (o.expectedOs === "ios" || o.expectedOs === "windows" || o.expectedOs === "any") ? o.expectedOs : "ios";
    var label = String(o.label || (expectedOs === "ios" ? "iPhone XS Max" : "Thiết bị Admin")).trim().slice(0, 48);
    var token = randomBase64Url(16); // 22 base64url chars -> URL fits QR Version 4-M cleanly (59 bytes)
    var tokenHash = await hashPairToken(token);
    var expiresAtMs = Date.now() + PAIR_TTL_MS;
    doc.pairing = {
      slot: slot,
      expectedOs: expectedOs,
      label: label,
      tokenHash: tokenHash,
      expiresAtMs: expiresAtMs,
      used: false,
      createdAtMs: Date.now()
    };
    doc.updatedBy = (o.user && o.user.email) ? String(o.user.email) : "";
    var saved = o.skipSave ? normalizeDoc(doc) : await saveLockDoc(doc, o.fsAdapter);
    var baseUrl = o.baseUrl || "https://lmsndt.ap.vn/admin.html";
    var pairUrl = baseUrl + "#pair=" + token;
    var qrSvg = renderQrSvg(pairUrl, o.qrSize || 220);
    return { doc: saved, token: token, pairUrl: pairUrl, qrSvg: qrSvg, expiresAtMs: expiresAtMs, slot: slot, expectedOs: expectedOs, label: label };
  }

  async function checkPendingPairing(docObj, opts) {
    var o = opts || {};
    var token = o.token != null ? String(o.token).trim() : getPendingPairToken();
    if (!token) return { valid: false, reason: "none" };
    var doc = normalizeDoc(docObj);
    var p = doc.pairing;
    if (!p) return { valid: false, reason: "missing" };
    if (p.used) return { valid: false, reason: "used" };
    if (!p.tokenHash) return { valid: false, reason: "missing" };
    var now = Number(o.nowMs) || Date.now();
    if (now >= (Number(p.expiresAtMs) || 0)) return { valid: false, reason: "expired" };
    var h = await hashPairToken(token);
    if (h !== p.tokenHash) return { valid: false, reason: "mismatch" };
    var prof = o.profile || detectDeviceProfile();
    if (!osMatchesExpected(prof.osFamily, p.expectedOs)) {
      return { valid: false, reason: "os_mismatch", expectedOs: p.expectedOs, actualOs: prof.osFamily };
    }
    return { valid: true, reason: "ok", pairing: p, profile: prof };
  }

  async function completePairingEnrollment(opts) {
    var o = opts || {};
    var doc = normalizeDoc(o.doc || await fetchLockDoc(o.fsAdapter));
    var check = await checkPendingPairing(doc, { token: o.token, profile: o.profile, nowMs: o.nowMs });
    if (!check.valid) {
      var map = {
        missing: "Không tìm thấy phiên ghép nối đang mở.",
        used: "Mã QR ghép nối này đã được sử dụng.",
        expired: "Mã QR ghép nối đã hết hạn 5 phút. Hãy tạo mã mới trên PC.",
        mismatch: "Mã ghép nối không hợp lệ.",
        os_mismatch: "Mã QR này chỉ dành cho thiết bị " + (check.expectedOs === "ios" ? "iPhone / iPad (iOS)" : check.expectedOs) + "."
      };
      throw new Error(map[check.reason] || "Không thể ghép nối thiết bị này.");
    }
    var p = check.pairing;
    var res = await enrollCurrentDevice({
      doc: doc,
      user: o.user,
      slot: Number(p.slot),
      label: String(o.label || p.label || check.profile.suggestedLabel).trim().slice(0, 48),
      enableBiometric: Boolean(o.enableBiometric),
      webauthnCredId: o.webauthnCredId || "",
      replaceSlot: true,
      markPairingUsed: true,
      profile: o.profile,
      keypair: o.keypair,
      fsAdapter: o.fsAdapter,
      skipSave: o.skipSave
    });
    if (!o.keepPendingToken) clearPendingPairToken();
    return res;
  }

  async function enableHardLock(opts) {
    var o = opts || {};
    var doc = normalizeDoc(o.doc || await fetchLockDoc(o.fsAdapter));
    var ver = await verifyCurrentDevice(doc, { keypair: o.keypair, profile: o.profile });
    if (!ver.matched) {
      throw new Error("Hãy đăng ký chính thiết bị này vào Slot 1 hoặc 2 trước khi bật khóa cứng.");
    }
    var newRecoveryCode = "";
    if (!doc.recoveryHash || o.regenerateRecovery) {
      newRecoveryCode = generateRecoveryCode();
      doc.recoveryHash = await hashRecoveryCode(newRecoveryCode);
    }
    doc.locked = true;
    doc.updatedBy = (o.user && o.user.email) ? String(o.user.email) : "";
    var saved = o.skipSave ? normalizeDoc(doc) : await saveLockDoc(doc, o.fsAdapter);
    if (o.user && o.user.uid) markSessionUnlocked(o.user.uid, ver.deviceId);
    return { doc: saved, recoveryCode: newRecoveryCode };
  }

  async function disableHardLock(opts) {
    var o = opts || {};
    var doc = normalizeDoc(o.doc || await fetchLockDoc(o.fsAdapter));
    doc.locked = false;
    doc.updatedBy = (o.user && o.user.email) ? String(o.user.email) : "";
    return o.skipSave ? normalizeDoc(doc) : await saveLockDoc(doc, o.fsAdapter);
  }

  async function regenerateRecoveryCode(opts) {
    var o = opts || {};
    var doc = normalizeDoc(o.doc || await fetchLockDoc(o.fsAdapter));
    var newCode = generateRecoveryCode();
    doc.recoveryHash = await hashRecoveryCode(newCode);
    doc.updatedBy = (o.user && o.user.email) ? String(o.user.email) : "";
    var saved = o.skipSave ? normalizeDoc(doc) : await saveLockDoc(doc, o.fsAdapter);
    return { doc: saved, recoveryCode: newCode };
  }

  async function unlockWithRecoveryCode(codeInput, opts) {
    var o = opts || {};
    var now = Number(o.nowMs) || Date.now();
    var failSt = o.bypassLocalRateLimit ? { count: 0, untilMs: 0 } : readRecFailState();
    if (failSt.untilMs > now) {
      var waitSec = Math.ceil((failSt.untilMs - now) / 1000);
      return { ok: false, error: "Bạn nhập sai 3 lần. Vui lòng thử lại sau " + waitSec + " giây." };
    }
    var doc = normalizeDoc(o.doc || await fetchLockDoc(o.fsAdapter));
    if (!doc.recoveryHash) {
      return { ok: false, error: "Chưa có Mã khôi phục. Bạn có thể tắt trường locked trong Firebase Console." };
    }
    var norm = normalizeRecoveryCode(codeInput);
    if (norm.length < 16) {
      return { ok: false, error: "Mã khôi phục gồm 24 ký tự." };
    }
    var h = await hashRecoveryCode(norm);
    if (h !== doc.recoveryHash) {
      if (!o.bypassLocalRateLimit) {
        var nextCount = (failSt.untilMs > 0 && now >= failSt.untilMs) ? 1 : (failSt.count + 1);
        var nextUntil = nextCount >= MAX_REC_FAILS ? (now + REC_LOCKOUT_MS) : 0;
        writeRecFailState({ count: nextCount, untilMs: nextUntil });
        if (nextUntil > 0) {
          return { ok: false, error: "Sai Mã khôi phục 3 lần liên tiếp. Đã khóa thử lại 5 phút." };
        }
        return { ok: false, error: "Mã khôi phục không đúng (" + nextCount + "/" + MAX_REC_FAILS + " lần)." };
      }
      return { ok: false, error: "Mã khôi phục không đúng." };
    }
    if (!o.bypassLocalRateLimit) clearRecFailState();
    doc.locked = false;
    doc.updatedBy = "recovery_code";
    var saved = o.skipSave ? normalizeDoc(doc) : await saveLockDoc(doc, o.fsAdapter);
    return { ok: true, doc: saved };
  }

  async function recordBlockedAttempt(docObj, pageKey, opts) {
    var o = opts || {};
    var doc = normalizeDoc(docObj);
    var prof = o.profile || detectDeviceProfile();
    var logs = doc.blockedAttempts.slice();
    var now = Date.now();
    // Avoid spamming duplicate logs from same UA inside 30s
    if (logs[0] && logs[0].uaSummary === prof.uaSummary && (now - (Number(logs[0].atMs) || 0)) < 30000) {
      return doc;
    }
    logs.unshift({
      atMs: now,
      page: String(pageKey || "admin").slice(0, 20),
      uaSummary: prof.uaSummary,
      osFamily: prof.osFamily,
      deviceIdHint: String(o.deviceId || getCachedDeviceId() || "none").slice(0, 12)
    });
    doc.blockedAttempts = logs.slice(0, MAX_BLOCKED_LOGS);
    try {
      return o.skipSave ? normalizeDoc(doc) : await saveLockDoc(doc, o.fsAdapter);
    } catch (_e) {
      return doc;
    }
  }

  async function clearBlockedAttempts(opts) {
    var o = opts || {};
    var doc = normalizeDoc(o.doc || await fetchLockDoc(o.fsAdapter));
    doc.blockedAttempts = [];
    doc.updatedBy = (o.user && o.user.email) ? String(o.user.email) : "";
    return o.skipSave ? normalizeDoc(doc) : await saveLockDoc(doc, o.fsAdapter);
  }

  // ===== Gate UI Rendering (Strict CSP: no inline scripts/handlers) =====
  function renderPairingGate(gateEl, check, user, doc, opts) {
    var p = check.pairing || {};
    var suggested = p.label || check.profile.suggestedLabel || "iPhone XS Max";
    var bioSupport = false;
    gateEl.innerHTML =
      '<div class="dlg-icon">📲</div>' +
      '<h2>Ghép nối thiết bị Admin (Slot ' + escHtml(p.slot || 2) + '/2)</h2>' +
      '<p>Bạn đang mở mã ghép nối 1 lần trên <strong>' + escHtml(check.profile.uaSummary) + '</strong>. Xác nhận để cấp quyền vĩnh viễn cho máy này.</p>' +
      '<div class="dlg-form">' +
        '<label class="dlg-lbl" for="dlg-pair-label">Tên thiết bị</label>' +
        '<input type="text" id="dlg-pair-label" class="input" maxlength="48" value="' + escHtml(suggested) + '" />' +
        '<label class="dlg-check hidden" id="dlg-pair-bio-wrap">' +
          '<input type="checkbox" id="dlg-pair-bio" checked />' +
          '<span>Bật xác thực <strong>Face ID / Windows Hello</strong> mỗi phiên (khuyên dùng)</span>' +
        '</label>' +
        '<button type="button" class="btn primary dlg-btn" id="btn-dlg-pair-confirm">✓ Xác nhận ghép nối thiết bị này</button>' +
        '<button type="button" class="btn dlg-btn" id="btn-dlg-pair-cancel">Hủy ghép nối</button>' +
      '</div>' +
      '<div id="dlg-msg" class="banner hidden" style="margin-top:0.85rem;margin-bottom:0;text-align:left;"></div>';
    gateEl.classList.remove("hidden");

    isPlatformBiometricAvailable().then(function (ok) {
      bioSupport = ok;
      var wrap = gateEl.querySelector("#dlg-pair-bio-wrap");
      if (wrap) wrap.classList.toggle("hidden", !ok);
    });

    var msgEl = gateEl.querySelector("#dlg-msg");
    function setMsg(kind, txt) {
      msgEl.className = "banner " + kind;
      msgEl.textContent = txt;
      msgEl.classList.remove("hidden");
    }

    gateEl.querySelector("#btn-dlg-pair-cancel").addEventListener("click", function () {
      clearPendingPairToken();
      if (typeof opts.onRetry === "function") opts.onRetry();
    });

    gateEl.querySelector("#btn-dlg-pair-confirm").addEventListener("click", async function () {
      var btn = this;
      btn.disabled = true;
      setMsg("info", "Đang tạo khóa phần cứng ECDSA P-256 trên máy này...");
      try {
        var useBio = Boolean(bioSupport && gateEl.querySelector("#dlg-pair-bio") && gateEl.querySelector("#dlg-pair-bio").checked);
        var label = (gateEl.querySelector("#dlg-pair-label").value || suggested).trim();
        var res = await completePairingEnrollment({
          doc: doc,
          user: user,
          label: label,
          enableBiometric: useBio,
          fsAdapter: opts.fsAdapter
        });
        gateEl.classList.add("hidden");
        if (typeof opts.onAllowed === "function") opts.onAllowed(res.doc, { matched: true, reason: "paired", slot: res.entry, deviceId: res.entry.deviceId, hasBiometric: res.biometricEnabled });
      } catch (err) {
        btn.disabled = false;
        setMsg("err", err && err.message ? err.message : "Ghép nối thất bại.");
      }
    });
  }

  function renderBiometricGate(gateEl, doc, ver, user, opts) {
    var slot = ver.slot || {};
    var bioName = (slot.osFamily === "ios") ? "Face ID / Touch ID" : (slot.osFamily === "windows" ? "Windows Hello" : "Sinh trắc học");
    gateEl.innerHTML =
      '<div class="dlg-icon">🔐</div>' +
      '<h2>Xác thực ' + escHtml(bioName) + '</h2>' +
      '<p>Thiết bị khớp <strong>Slot ' + escHtml(slot.slot || "?") + ' · ' + escHtml(slot.label || "Admin") + '</strong>. Bấm nút bên dưới để mở phiên quản trị.</p>' +
      '<button type="button" class="btn primary dlg-btn" id="btn-dlg-bio-unlock">🔓 Xác thực ' + escHtml(bioName) + ' để vào</button>' +
      '<div id="dlg-msg" class="banner hidden" style="margin-top:0.85rem;margin-bottom:0;text-align:left;"></div>' +
      '<details class="dlg-rec-details">' +
        '<summary>Quên / lỗi sinh trắc học? Mở bằng Mã khôi phục</summary>' +
        '<div class="dlg-form" style="margin-top:0.65rem;">' +
          '<input type="text" id="dlg-rec-input" class="input dlg-rec-input" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX" maxlength="32" autocomplete="off" />' +
          '<button type="button" class="btn amber dlg-btn" id="btn-dlg-rec-unlock">🔑 Mở khóa bằng Mã khôi phục</button>' +
        '</div>' +
      '</details>';
    gateEl.classList.remove("hidden");

    var msgEl = gateEl.querySelector("#dlg-msg");
    function setMsg(kind, txt) {
      msgEl.className = "banner " + kind;
      msgEl.textContent = txt;
      msgEl.classList.remove("hidden");
    }

    gateEl.querySelector("#btn-dlg-bio-unlock").addEventListener("click", async function () {
      var btn = this;
      btn.disabled = true;
      try {
        var ok = await verifyBiometric(slot.webauthnCredId);
        if (!ok) throw new Error("Xác thực sinh trắc học bị hủy hoặc chưa hợp lệ.");
        if (user && user.uid) markSessionUnlocked(user.uid, ver.deviceId);
        gateEl.classList.add("hidden");
        if (typeof opts.onAllowed === "function") opts.onAllowed(doc, ver);
      } catch (err) {
        btn.disabled = false;
        setMsg("err", err && err.message ? err.message : "Chưa xác thực được " + bioName + ".");
      }
    });

    gateEl.querySelector("#btn-dlg-rec-unlock").addEventListener("click", async function () {
      var btn = this;
      btn.disabled = true;
      var code = gateEl.querySelector("#dlg-rec-input").value;
      var res = await unlockWithRecoveryCode(code, { doc: doc, fsAdapter: opts.fsAdapter });
      if (!res.ok) {
        btn.disabled = false;
        setMsg("err", res.error);
        return;
      }
      if (user && user.uid) markSessionUnlocked(user.uid, ver.deviceId);
      gateEl.classList.add("hidden");
      if (typeof opts.onAllowed === "function") opts.onAllowed(res.doc, { matched: false, reason: "recovered", slot: null, deviceId: ver.deviceId });
    });
  }

  function renderBlockedGate(gateEl, doc, ver, user, opts, pairErrText) {
    var allowedLabels = doc.devices.map(function (d) {
      return "<li><strong>Slot " + escHtml(d.slot) + ":</strong> " + escHtml(d.label || "Thiết bị") + " <small>(" + escHtml(d.uaSummary || d.osFamily || "") + ")</small></li>";
    }).join("") || "<li>Chưa đọc được danh sách thiết bị.</li>";
    var reasonNote = pairErrText
      ? ('<div class="banner warn" style="margin:0.75rem 0;text-align:left;">' + escHtml(pairErrText) + '</div>')
      : "";
    gateEl.innerHTML =
      '<div class="dlg-icon blocked">⛔</div>' +
      '<h2>Thiết bị này không được phép vào Admin</h2>' +
      '<p>Trang quản trị đang <strong>khóa cứng</strong> và chỉ mở trên đúng thiết bị đã cấp phép:</p>' +
      '<ul class="dlg-allowed-list">' + allowedLabels + '</ul>' +
      reasonNote +
      '<div id="dlg-msg" class="banner hidden" style="margin-top:0.75rem;margin-bottom:0;text-align:left;"></div>' +
      '<div style="display:flex;gap:0.5rem;justify-content:center;flex-wrap:wrap;margin-top:0.85rem;">' +
        '<a class="btn" href="./index.html">← Về trang chủ</a>' +
        '<button type="button" class="btn red" id="btn-dlg-signout">↪ Đăng xuất tài khoản</button>' +
      '</div>' +
      '<details class="dlg-rec-details">' +
        '<summary>🔑 Bạn là chủ web bị mất máy / đổi trình duyệt? Nhập Mã khôi phục</summary>' +
        '<div class="dlg-form" style="margin-top:0.65rem;">' +
          '<input type="text" id="dlg-rec-input" class="input dlg-rec-input" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX" maxlength="32" autocomplete="off" />' +
          '<button type="button" class="btn amber dlg-btn" id="btn-dlg-rec-unlock">Tạm mở khóa Admin</button>' +
        '</div>' +
      '</details>';
    gateEl.classList.remove("hidden");

    gateEl.querySelector("#btn-dlg-signout").addEventListener("click", function () {
      clearSessionUnlock();
      if (typeof window !== "undefined" && window.KETAuth && typeof window.KETAuth.signOut === "function") {
        window.KETAuth.signOut();
      }
    });

    gateEl.querySelector("#btn-dlg-rec-unlock").addEventListener("click", async function () {
      var btn = this;
      btn.disabled = true;
      var msgEl = gateEl.querySelector("#dlg-msg");
      var code = gateEl.querySelector("#dlg-rec-input").value;
      var res = await unlockWithRecoveryCode(code, { doc: doc, fsAdapter: opts.fsAdapter });
      if (!res.ok) {
        btn.disabled = false;
        msgEl.className = "banner err";
        msgEl.textContent = res.error;
        msgEl.classList.remove("hidden");
        return;
      }
      gateEl.classList.add("hidden");
      if (typeof opts.onAllowed === "function") opts.onAllowed(res.doc, { matched: false, reason: "recovered", slot: null, deviceId: ver.deviceId || "" });
    });
  }

  async function guardPage(opts) {
    var o = opts || {};
    var seq = ++_guardSeq;
    var gateEl = o.gateEl;
    var user = o.user;
    var pageKey = o.pageKey || "admin";
    function isStale() { return seq !== _guardSeq; }

    if (gateEl) {
      gateEl.innerHTML = '<div class="dlg-icon">🛡️</div><h2>Đang xác minh thiết bị Admin...</h2><p>Đang đối chiếu khóa phần cứng trên máy này với danh sách 2 thiết bị được phép.</p>';
      gateEl.classList.remove("hidden");
    }

    var doc;
    try {
      doc = await fetchLockDoc(o.fsAdapter);
    } catch (err) {
      if (isStale()) return;
      if (gateEl) {
        gateEl.innerHTML = '<div class="dlg-icon blocked">⚠️</div><h2>Chưa kiểm tra được khóa thiết bị</h2><p>' + escHtml(err && err.message ? err.message : "Lỗi kết nối Firestore") + '</p><button type="button" class="btn primary dlg-btn" id="btn-dlg-retry">↻ Thử lại</button>';
        gateEl.classList.remove("hidden");
        gateEl.querySelector("#btn-dlg-retry").addEventListener("click", function () { guardPage(o); });
      }
      if (typeof o.onBlocked === "function") o.onBlocked(null, { matched: false, reason: "fetch_error" });
      return;
    }
    if (isStale()) return;

    // 1. Pending QR pairing flow (only on admin.html)
    var pairErrText = "";
    if (pageKey === "admin" && hasPendingPairToken()) {
      var check = await checkPendingPairing(doc, { profile: o.profile });
      if (isStale()) return;
      if (check.valid && gateEl) {
        renderPairingGate(gateEl, check, user, doc, Object.assign({}, o, {
          onRetry: function () { guardPage(o); }
        }));
        if (typeof o.onStatus === "function") o.onStatus("pairing");
        return;
      }
      if (check.reason === "expired") pairErrText = "Mã QR ghép nối đã hết hạn 5 phút. Hãy tạo mã mới trên PC.";
      else if (check.reason === "used") pairErrText = "Mã QR ghép nối này đã được dùng rồi.";
      else if (check.reason === "os_mismatch") pairErrText = "Mã QR này chỉ cho phép thiết bị iOS (iPhone / iPad).";
      else if (check.reason === "mismatch" || check.reason === "missing") pairErrText = "Mã ghép nối không hợp lệ hoặc đã bị hủy.";
      clearPendingPairToken();
    }

    // 2. Verify local ECDSA P-256 hardware key
    var ver = await verifyCurrentDevice(doc, { keypair: o.keypair, profile: o.profile });
    if (isStale()) return;

    // 3. Not locked yet -> allow Admin in (they can enroll PC + iPhone XS Max + turn on Hard Lock)
    if (!doc.locked) {
      if (gateEl) gateEl.classList.add("hidden");
      if (typeof o.onAllowed === "function") o.onAllowed(doc, ver);
      return;
    }

    // 4. Hard lock ON + device NOT matched -> block hard BEFORE loading any Firestore data
    if (!ver.matched) {
      var loggedDoc = await recordBlockedAttempt(doc, pageKey, { profile: o.profile, deviceId: ver.deviceId, fsAdapter: o.fsAdapter });
      if (isStale()) return;
      if (gateEl) renderBlockedGate(gateEl, loggedDoc, ver, user, o, pairErrText);
      if (typeof o.onBlocked === "function") o.onBlocked(loggedDoc, ver);
      return;
    }

    // 5. Matched + biometric required for this session -> prompt 1-tap Face ID / Windows Hello
    if (ver.slot && ver.slot.webauthnCredId && !isSessionUnlocked(user && user.uid, ver.deviceId)) {
      if (gateEl) renderBiometricGate(gateEl, doc, ver, user, o);
      if (typeof o.onStatus === "function") o.onStatus("biometric");
      return;
    }

    // 6. Verified & allowed -> throttle lastSeenMs update (at most once per 12h)
    var now = Date.now();
    if (ver.slot && (now - (Number(ver.slot.lastSeenMs) || 0)) > LAST_SEEN_THROTTLE_MS) {
      doc.devices = doc.devices.map(function (d) {
        return d.deviceId === ver.deviceId ? Object.assign({}, d, { lastSeenMs: now }) : d;
      });
      saveLockDoc(doc, o.fsAdapter).catch(function () {});
    }

    if (gateEl) gateEl.classList.add("hidden");
    if (typeof o.onAllowed === "function") o.onAllowed(doc, ver);
  }

  var api = {
    DOC_COL: DOC_COL,
    DOC_ID: DOC_ID,
    MAX_DEVICES: MAX_DEVICES,
    PAIR_TTL_MS: PAIR_TTL_MS,
    DB_NAME: DB_NAME,
    sha256Hex: sha256Hex,
    randomBase64Url: randomBase64Url,
    generateRecoveryCode: generateRecoveryCode,
    normalizeRecoveryCode: normalizeRecoveryCode,
    formatRecoveryCode: formatRecoveryCode,
    hashRecoveryCode: hashRecoveryCode,
    hashPairToken: hashPairToken,
    detectDeviceProfile: detectDeviceProfile,
    osMatchesExpected: osMatchesExpected,
    getLocalKeypair: getLocalKeypair,
    getOrCreateLocalKeypair: getOrCreateLocalKeypair,
    clearLocalKeypair: function () { return idbDelete(KEY_REC); },
    signChallenge: signChallenge,
    verifyChallenge: verifyChallenge,
    isPlatformBiometricAvailable: isPlatformBiometricAvailable,
    enrollBiometric: enrollBiometric,
    verifyBiometric: verifyBiometric,
    hasPendingPairToken: hasPendingPairToken,
    getPendingPairToken: getPendingPairToken,
    clearPendingPairToken: clearPendingPairToken,
    isSessionUnlocked: isSessionUnlocked,
    markSessionUnlocked: markSessionUnlocked,
    clearSessionUnlock: clearSessionUnlock,
    renderQrSvg: renderQrSvg,
    encodeQrMatrix: encodeQrMatrix,
    normalizeDoc: normalizeDoc,
    fetchLockDoc: fetchLockDoc,
    saveLockDoc: saveLockDoc,
    verifyCurrentDevice: verifyCurrentDevice,
    findNextFreeSlot: findNextFreeSlot,
    enrollCurrentDevice: enrollCurrentDevice,
    removeDeviceSlot: removeDeviceSlot,
    createPairingSession: createPairingSession,
    checkPendingPairing: checkPendingPairing,
    completePairingEnrollment: completePairingEnrollment,
    enableHardLock: enableHardLock,
    disableHardLock: disableHardLock,
    regenerateRecoveryCode: regenerateRecoveryCode,
    unlockWithRecoveryCode: unlockWithRecoveryCode,
    recordBlockedAttempt: recordBlockedAttempt,
    clearBlockedAttempts: clearBlockedAttempts,
    guardPage: guardPage
  };

  if (typeof window !== "undefined") window.LMSAdminDeviceLock = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
