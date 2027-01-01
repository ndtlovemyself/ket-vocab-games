/*
 * LMS Của NDT — Private Course Visibility Registry (Salted SHA-256)
 * Keeps personalized courses hidden from guests and non-owners without leaking owner emails in client JS.
 */
(function () {
  "use strict";

  var SALT = "LMS_NDT_PRIV_V1:";

  // Pure-JS synchronous FIPS 180-4 SHA-256 (UTF-8 aware)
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

  function rotr(x, n) {
    return (x >>> n) | (x << (32 - n));
  }

  function utf8Bytes(str) {
    var s = String(str == null ? "" : str);
    var out = [];
    for (var i = 0; i < s.length; i++) {
      var code = s.charCodeAt(i);
      if (code < 0x80) {
        out.push(code);
      } else if (code < 0x800) {
        out.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
      } else if (code >= 0xd800 && code <= 0xdbff && i + 1 < s.length) {
        var next = s.charCodeAt(++i);
        var cp = 0x10000 + (((code & 0x3ff) << 10) | (next & 0x3ff));
        out.push(
          0xf0 | (cp >> 18),
          0x80 | ((cp >> 12) & 0x3f),
          0x80 | ((cp >> 6) & 0x3f),
          0x80 | (cp & 0x3f)
        );
      } else {
        out.push(
          0xe0 | (code >> 12),
          0x80 | ((code >> 6) & 0x3f),
          0x80 | (code & 0x3f)
        );
      }
    }
    return out;
  }

  function sha256Hex(str) {
    var msg = utf8Bytes(str);
    var bitLen = msg.length * 8;
    msg.push(0x80);
    while ((msg.length % 64) !== 56) msg.push(0);
    var hi = Math.floor(bitLen / 0x100000000);
    var lo = bitLen >>> 0;
    msg.push(
      (hi >>> 24) & 0xff, (hi >>> 16) & 0xff, (hi >>> 8) & 0xff, hi & 0xff,
      (lo >>> 24) & 0xff, (lo >>> 16) & 0xff, (lo >>> 8) & 0xff, lo & 0xff
    );

    var h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    var h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    var w = new Array(64);

    for (var offset = 0; offset < msg.length; offset += 64) {
      for (var i = 0; i < 16; i++) {
        var j = offset + i * 4;
        w[i] = ((msg[j] << 24) | (msg[j + 1] << 16) | (msg[j + 2] << 8) | msg[j + 3]) >>> 0;
      }
      for (var t = 16; t < 64; t++) {
        var s0 = (rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3)) >>> 0;
        var s1 = (rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10)) >>> 0;
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
      }

      var a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (var r = 0; r < 64; r++) {
        var S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
        var ch = ((e & f) ^ ((~e) & g)) >>> 0;
        var temp1 = (h + S1 + ch + K[r] + w[r]) >>> 0;
        var S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
        var maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
        var temp2 = (S0 + maj) >>> 0;

        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }

      h0 = (h0 + a) >>> 0;
      h1 = (h1 + b) >>> 0;
      h2 = (h2 + c) >>> 0;
      h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0;
      h5 = (h5 + f) >>> 0;
      h6 = (h6 + g) >>> 0;
      h7 = (h7 + h) >>> 0;
    }

    function hex8(n) {
      return ("00000000" + (n >>> 0).toString(16)).slice(-8);
    }
    return hex8(h0) + hex8(h1) + hex8(h2) + hex8(h3) + hex8(h4) + hex8(h5) + hex8(h6) + hex8(h7);
  }

  var REGISTRY = [
    {
      id: "priv_ctcn2_p168",
      slug: "p-ctcn2-8f4a",
      href: "./p-ctcn2-8f4a/",
      ownerHash: "a53b42694b83a0b93d127bbd2aa3987f56b42439387cd05c733454f56f30ff82",
      entitlementFlag: "privCtcn2P168",
      title: "Cấu tạo & chức năng cơ thể người 2",
      subtitle: "Cao đẳng Điều dưỡng · 10 chương giáo trình · 280 câu MCQ · Mở khóa 20k",
      badge: "🔒 Môn riêng dành cho bạn",
      priceVnd: 20000,
      icon: "🧬"
    }
  ];

  function hashEmail(email) {
    var norm = String(email || "").trim().toLowerCase();
    if (!norm) return "";
    return sha256Hex(SALT + norm);
  }

  function getById(id) {
    var key = String(id || "");
    for (var i = 0; i < REGISTRY.length; i++) {
      if (REGISTRY[i].id === key) return REGISTRY[i];
    }
    return null;
  }

  function matchesOwner(id, email) {
    var course = getById(id);
    if (!course) return false;
    var h = hashEmail(email);
    return Boolean(h && h === course.ownerHash);
  }

  function isAuthConfigured() {
    return Boolean(typeof window !== "undefined" && window.KETAuth && window.KETAuth.configured);
  }

  function getDemoMode() {
    // Strictly disabled in production whenever Firebase Auth is configured
    if (isAuthConfigured()) return "";
    if (typeof window === "undefined" || !window.location) return "";
    try {
      var sp = new URLSearchParams(window.location.search || "");
      if (sp.get("demo_owner") === "1") return "owner";
      if (sp.get("demo_other") === "1") return "other";
    } catch (_e) {}
    return "";
  }

  function resolveUserEmail(user) {
    var u = user;
    if (!u && typeof window !== "undefined" && window.KETAuth && typeof window.KETAuth.getUser === "function") {
      u = window.KETAuth.getUser();
    }
    if (!u) return "";
    if (typeof window !== "undefined" && window.KETAuth && typeof window.KETAuth.getContactEmail === "function") {
      var ce = String(window.KETAuth.getContactEmail(u) || "").trim();
      if (ce) return ce;
    }
    return String(u.email || "").trim();
  }

  function isAdminUser(user) {
    if (typeof window === "undefined" || !window.KETAuth || typeof window.KETAuth.isAdmin !== "function") return false;
    var u = user || (typeof window.KETAuth.getUser === "function" ? window.KETAuth.getUser() : null);
    return Boolean(u && window.KETAuth.isAdmin(u));
  }

  function getAccessibleForUser(user) {
    var demo = getDemoMode();
    if (demo === "owner") return REGISTRY.slice();
    if (demo === "other") return [];
    var u = user || (typeof window !== "undefined" && window.KETAuth && typeof window.KETAuth.getUser === "function" ? window.KETAuth.getUser() : null);
    if (!u) return [];
    if (isAdminUser(u)) return REGISTRY.slice();
    var em = resolveUserEmail(u);
    if (!em) return [];
    return REGISTRY.filter(function (c) { return matchesOwner(c.id, em); });
  }

  function checkPageAccess(id, user) {
    var course = getById(id);
    if (!course) {
      return { allowed: false, reason: "denied", signedIn: false, isAdmin: false, course: null };
    }
    var demo = getDemoMode();
    if (demo === "owner") {
      return { allowed: true, reason: "owner", signedIn: true, isAdmin: false, course: course };
    }
    if (demo === "other") {
      return { allowed: false, reason: "denied", signedIn: true, isAdmin: false, course: course };
    }
    var u = user || (typeof window !== "undefined" && window.KETAuth && typeof window.KETAuth.getUser === "function" ? window.KETAuth.getUser() : null);
    if (!u) {
      return { allowed: false, reason: "guest", signedIn: false, isAdmin: false, course: course };
    }
    if (isAdminUser(u)) {
      return { allowed: true, reason: "admin", signedIn: true, isAdmin: true, course: course };
    }
    var em = resolveUserEmail(u);
    if (matchesOwner(id, em)) {
      return { allowed: true, reason: "owner", signedIn: true, isAdmin: false, course: course };
    }
    return { allowed: false, reason: "denied", signedIn: true, isAdmin: false, course: course };
  }

  var api = {
    hashEmail: hashEmail,
    getById: getById,
    matchesOwner: matchesOwner,
    isAdminUser: isAdminUser,
    getAccessibleForUser: getAccessibleForUser,
    checkPageAccess: checkPageAccess
  };

  if (typeof window !== "undefined") window.LMSPrivateCourses = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
