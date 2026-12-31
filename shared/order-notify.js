/*
 * LMS CỦA NDT — Automatic 0d Gmail Order Notifications (Admin + Active CTVs)
 * Uses a Google Apps Script Web App running under the Admin's own Gmail account.
 * Public config/payment stores ONLY { notifyEnabled, notifyWebhookUrl }.
 * Admin-only entitlements/_notify_admin stores { adminKey, adminEmail, extraEmails, includeCtvs }.
 */
(function () {
  "use strict";

  var WEBHOOK_RE = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/i;
  var EMAIL_RE = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
  function getSiteBaseUrl() {
    try {
      if (window.location && /\.github\.io$/i.test(window.location.hostname || "")) {
        var seg = (window.location.pathname || "/").split("/").filter(Boolean)[0] || "";
        return window.location.origin + (seg ? "/" + seg + "/" : "/");
      }
    } catch (_e) {}
    return "https://lmsndt.ap.vn/";
  }

  var DEFAULT_ADMIN_EMAIL = "nguyenducthinh1128@gmail.com";
  var ADMIN_PORTAL_URL = getSiteBaseUrl() + "admin.html";
  var CTV_PORTAL_URL = getSiteBaseUrl() + "ctv.html";

  var _cfg = { enabled: false, webhookUrl: "" };

  function isValidWebhookUrl(url) {
    return typeof url === "string" && WEBHOOK_RE.test(url.trim());
  }

  function generateAdminKey() {
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    var len = 24;
    var out = "";
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      // Rejection sampling avoids modulo bias (256 - 256 % 62 = 248)
      var limit = 248;
      var buf = new Uint8Array(32);
      while (out.length < len) {
        window.crypto.getRandomValues(buf);
        for (var i = 0; i < buf.length && out.length < len; i++) {
          if (buf[i] < limit) out += chars.charAt(buf[i] % chars.length);
        }
      }
      return out;
    }
    throw new Error("Trình duyệt không hỗ trợ Web Crypto để sinh ADMIN_KEY an toàn.");
  }

  function parseEmailList(raw) {
    if (!raw) return [];
    var parts = String(Array.isArray(raw) ? raw.join("\n") : raw)
      .split(/[\s,;]+/)
      .map(function (x) { return x.trim().toLowerCase(); })
      .filter(Boolean);
    var seen = Object.create(null);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var em = parts[i];
      if (!EMAIL_RE.test(em) || seen[em]) continue;
      seen[em] = true;
      out.push(em);
    }
    return out;
  }

  function setConfigFromPayment(cfgObj) {
    var d = cfgObj || {};
    var url = String(d.notifyWebhookUrl || "").trim();
    _cfg = {
      enabled: Boolean(d.notifyEnabled) && isValidWebhookUrl(url),
      webhookUrl: isValidWebhookUrl(url) ? url : ""
    };
  }

  function getConfig() {
    return { enabled: _cfg.enabled, webhookUrl: _cfg.webhookUrl };
  }

  function notifyNewOrder(order) {
    try {
      if (!_cfg.enabled || !isValidWebhookUrl(_cfg.webhookUrl)) {
        return Promise.resolve({ sent: false, reason: "disabled" });
      }
      order = order || {};
      var proofStr = (window.KETProof && typeof window.KETProof.isSafeDataUrl === "function" && window.KETProof.isSafeDataUrl(order.proofImage))
        ? order.proofImage
        : "";
      var payload = {
        action: "new_order",
        reqId: String(order.reqId || ""),
        displayName: String(order.displayName || "Học viên"),
        email: String(order.email || ""),
        product: String(order.product || ""),
        productLabel: String(order.productLabel || ""),
        amount: Number(order.amount) || 0,
        txCode: String(order.txCode || ""),
        referralCode: String(order.referralCode || ""),
        note: String(order.note || ""),
        proofImage: proofStr,
        adminUrl: ADMIN_PORTAL_URL,
        ctvUrl: CTV_PORTAL_URL,
        sentAt: new Date().toISOString()
      };

      return Promise.resolve().then(function () {
        var auth = window.KETAuth && window.KETAuth._fb && window.KETAuth._fb.auth;
        if (auth && auth.currentUser && typeof auth.currentUser.getIdToken === "function") {
          return auth.currentUser.getIdToken().catch(function () { return ""; });
        }
        return "";
      }).then(function (idToken) {
        if (idToken) payload.idToken = idToken;
        var ctrl = typeof AbortController === "function" ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_e) {} }, 8000) : null;
        var opts = {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
          keepalive: false
        };
        if (ctrl) opts.signal = ctrl.signal;

        return fetch(_cfg.webhookUrl, opts)
          .then(function () {
            if (timer) clearTimeout(timer);
            return { sent: true };
          })
          .catch(function (err) {
            if (timer) clearTimeout(timer);
            return { sent: false, reason: err && err.message ? err.message : "network" };
          });
      });
    } catch (err) {
      return Promise.resolve({ sent: false, reason: err && err.message ? err.message : "error" });
    }
  }

  function getPublicFirebaseApiKey() {
    try {
      var k = String((window.KET_FIREBASE_CONFIG && window.KET_FIREBASE_CONFIG.apiKey) || "").trim();
      if (!k || k.length < 20 || k.indexOf("PASTE_") === 0) return "";
      return k;
    } catch (_e) {
      return "";
    }
  }

  function notifyPersonalRequest(req) {
    try {
      if (!_cfg.enabled || !isValidWebhookUrl(_cfg.webhookUrl)) {
        return Promise.resolve({ sent: false, reason: "disabled" });
      }
      req = req || {};
      var MAX_FILES = 8;
      var MAX_B64_TOTAL = 17500000;
      var cleanFiles = [];
      var b64Used = 0;
      if (Array.isArray(req.files)) {
        for (var i = 0; i < req.files.length && cleanFiles.length < MAX_FILES; i++) {
          var f = req.files[i];
          if (!f || typeof f !== "object") continue;
          var b64 = String(f.base64 || "").replace(/\s+/g, "");
          if (!b64 || !/^[A-Za-z0-9+/=]+$/.test(b64)) continue;
          if (b64Used + b64.length > MAX_B64_TOTAL) continue;
          b64Used += b64.length;
          cleanFiles.push({
            name: String(f.name || ("tep-" + (i + 1))).slice(0, 120),
            mimeType: String(f.mimeType || "application/octet-stream").slice(0, 120),
            size: Number(f.size) || 0,
            base64: b64
          });
        }
      }
      var payload = {
        action: "new_personal_request",
        reqId: String(req.reqId || ""),
        displayName: String(req.displayName || "Học viên"),
        email: String(req.email || ""),
        subject: String(req.subject || ""),
        targetScore: String(req.targetScore || "7-8"),
        examDate: String(req.examDate || ""),
        format: String(req.format || "Hỗn hợp (TN + Tự luận)"),
        syllabusPreview: String(req.syllabusText || "").slice(0, 1500),
        syllabusText: String(req.syllabusText || "").slice(0, 25000),
        note: String(req.note || "").slice(0, 500),
        files: cleanFiles,
        sentAt: new Date().toISOString()
      };

      return Promise.resolve().then(function () {
        var auth = window.KETAuth && window.KETAuth._fb && window.KETAuth._fb.auth;
        if (auth && auth.currentUser && typeof auth.currentUser.getIdToken === "function") {
          return auth.currentUser.getIdToken().catch(function () { return ""; });
        }
        return "";
      }).then(function (idToken) {
        if (idToken) payload.idToken = idToken;
        var reqBody = JSON.stringify(payload);
        var ctrl = typeof AbortController === "function" ? new AbortController() : null;
        var timeoutMs = cleanFiles.length > 0 ? 45000 : 12000;
        var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_e) {} }, timeoutMs) : null;
        var opts = {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: reqBody,
          redirect: "follow",
          keepalive: false
        };
        if (ctrl) opts.signal = ctrl.signal;

        return fetch(_cfg.webhookUrl, opts)
          .then(function (res) {
            if (timer) clearTimeout(timer);
            if (!res || typeof res.text !== "function") {
              return { sent: true, verified: false, fileCount: cleanFiles.length };
            }
            return res.text().then(function (txt) {
              try {
                var json = JSON.parse(txt);
                if (json && json.ok === true) {
                  return {
                    sent: true,
                    verified: true,
                    deduped: Boolean(json.deduped),
                    fileCount: json.userFileCount != null ? Number(json.userFileCount) : cleanFiles.length,
                    attachedCount: Number(json.attachedCount || 0)
                  };
                }
                return {
                  sent: false,
                  verified: true,
                  reason: (json && json.error) ? String(json.error) : "Apps Script trả về lỗi."
                };
              } catch (_p) {
                return {
                  sent: false,
                  verified: true,
                  reason: "Apps Script chưa triển khai phiên bản mới (trả về HTML thay vì JSON)."
                };
              }
            });
          })
          .catch(function (err) {
            if (timer) clearTimeout(timer);
            if (err && err.name === "AbortError") {
              return { sent: false, reason: "Tải tệp đính kèm quá thời gian chờ (45s)." };
            }
            var fbCtrl = typeof AbortController === "function" ? new AbortController() : null;
            var fbTimer = fbCtrl ? setTimeout(function () { try { fbCtrl.abort(); } catch (_e) {} }, timeoutMs) : null;
            var fbOpts = {
              method: "POST",
              mode: "no-cors",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: reqBody,
              keepalive: false
            };
            if (fbCtrl) fbOpts.signal = fbCtrl.signal;
            return fetch(_cfg.webhookUrl, fbOpts)
              .then(function () {
                if (fbTimer) clearTimeout(fbTimer);
                return { sent: true, verified: false, fallback: "no-cors", fileCount: cleanFiles.length };
              })
              .catch(function (fbErr) {
                if (fbTimer) clearTimeout(fbTimer);
                return { sent: false, reason: fbErr && fbErr.message ? fbErr.message : (err && err.message ? err.message : "network") };
              });
          });
      });
    } catch (err) {
      return Promise.resolve({ sent: false, reason: err && err.message ? err.message : "error" });
    }
  }

  async function postAdminAction(webhookUrl, bodyObj) {
    var url = String(webhookUrl || "").trim();
    if (!isValidWebhookUrl(url)) {
      return { ok: false, message: "URL Apps Script không hợp lệ (phải dạng https://script.google.com/macros/s/.../exec)." };
    }
    var reqBody = JSON.stringify(bodyObj || {});
    try {
      var res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: reqBody,
        redirect: "follow"
      });
      var txt = await res.text();
      try {
        var json = JSON.parse(txt);
        return json && typeof json === "object"
          ? json
          : { ok: false, error: "Phản hồi Apps Script không hợp lệ." };
      } catch (_p) {
        return {
          ok: false,
          code: "non_json",
          status: res.status,
          error: "Apps Script trả về trang HTML thay vì JSON (HTTP " + res.status + "). Hãy kiểm tra đã dán đủ Code.gs, lưu (Ctrl+S) và chọn Triển khai -> Quản lý các mục triển khai -> Phiên bản mới chưa."
        };
      }
    } catch (_err) {
      return {
        ok: false,
        code: "cors_or_network",
        error: "Trình duyệt bị chặn CORS hoặc không gọi được Apps Script. Nguyên nhân phổ biến nhất: mục 'Ai có quyền truy cập' chưa chọn 'Bất kỳ ai (Anyone)', hoặc URL không phải link /exec mới nhất."
      };
    }
  }

  async function checkWebhookHealth(webhookUrl, adminKey) {
    var url = String(webhookUrl || "").trim();
    if (!isValidWebhookUrl(url)) {
      return { ok: false, message: "URL Apps Script không hợp lệ (phải dạng https://script.google.com/macros/s/.../exec)." };
    }
    if (adminKey) {
      return postAdminAction(url, { action: "health_check", adminKey: String(adminKey) });
    }
    try {
      var res = await fetch(url, { method: "GET", redirect: "follow" });
      var txt = await res.text();
      try {
        var json = JSON.parse(txt);
        if (json && typeof json === "object") {
          return json.ok === true
            ? json
            : Object.assign({ ok: false, error: "Apps Script trả về trạng thái chưa sẵn sàng." }, json);
        }
        return { ok: false, error: "Phản hồi /exec không hợp lệ." };
      } catch (_p) {
        return {
          ok: false,
          code: "non_json",
          status: res.status,
          error: "URL /exec trả về HTML thay vì JSON — kiểm tra đã lưu Code.gs và triển khai phiên bản mới chưa."
        };
      }
    } catch (_err) {
      return {
        ok: false,
        code: "cors_or_network",
        error: "Bị chặn CORS / chuyển hướng đăng nhập Google — hãy vào Apps Script -> Triển khai -> Quản lý các mục triển khai -> sửa 'Ai có quyền truy cập' thành 'Bất kỳ ai (Anyone)' và lưu Phiên bản mới."
      };
    }
  }

  function syncRecipients(webhookUrl, adminKey, opts) {
    opts = opts || {};
    return postAdminAction(webhookUrl, {
      action: "sync_recipients",
      adminKey: String(adminKey || ""),
      adminEmail: String(opts.adminEmail || DEFAULT_ADMIN_EMAIL).trim().toLowerCase(),
      ctvEmails: parseEmailList(opts.ctvEmails || []),
      extraEmails: parseEmailList(opts.extraEmails || []),
      firebaseApiKey: String(opts.firebaseApiKey || getPublicFirebaseApiKey())
    });
  }

  function sendTestEmail(webhookUrl, adminKey, opts) {
    opts = opts || {};
    return postAdminAction(webhookUrl, {
      action: "test_email",
      adminKey: String(adminKey || ""),
      adminEmail: String(opts.adminEmail || DEFAULT_ADMIN_EMAIL).trim().toLowerCase(),
      ctvEmails: parseEmailList(opts.ctvEmails || []),
      extraEmails: parseEmailList(opts.extraEmails || []),
      includeCtvsInTest: Boolean(opts.includeCtvsInTest),
      firebaseApiKey: String(opts.firebaseApiKey || getPublicFirebaseApiKey())
    });
  }

  function generateAppsScriptCode(opts) {
    opts = opts || {};
    var adminKey = String(opts.adminKey || "CHANGE_ME_ADMIN_KEY");
    var adminEmail = String(opts.adminEmail || DEFAULT_ADMIN_EMAIL).trim().toLowerCase() || DEFAULT_ADMIN_EMAIL;
    var ctvList = parseEmailList(opts.ctvEmails || []);
    var extraList = parseEmailList(opts.extraEmails || []);
    var firebaseApiKey = String(opts.firebaseApiKey || getPublicFirebaseApiKey() || "").trim();
    if (firebaseApiKey.indexOf("PASTE_") === 0 || firebaseApiKey.length < 20) firebaseApiKey = "";

    return [
      "// LMS CỦA NDT — Thông báo Gmail tự động (Admin + CTV · 0đ)",
      "// Dán toàn bộ vào https://script.google.com -> Triển khai -> Ứng dụng web (Ai cũng có quyền truy cập).",
      "var ADMIN_KEY = " + JSON.stringify(adminKey) + ";",
      "var DEFAULT_ADMIN_EMAIL = " + JSON.stringify(adminEmail) + ";",
      "var DEFAULT_CTV_EMAILS = " + JSON.stringify(ctvList) + ";",
      "var DEFAULT_EXTRA_EMAILS = " + JSON.stringify(extraList) + ";",
      "var MAX_MAIL_PER_HOUR = 30;",
      "var FIREBASE_PROJECT_ID = 'ket-vocab-games';",
      "var DEFAULT_FIREBASE_API_KEY = " + JSON.stringify(firebaseApiKey) + ";",
      "var FIXED_ADMIN_URL = 'https://lmsndt.ap.vn/admin.html';",
      "var FIXED_CTV_URL = 'https://lmsndt.ap.vn/ctv.html';",
      "var FIXED_PERSONAL_ADMIN_URL = 'https://lmsndt.ap.vn/admin.html#personal-packs-section';",
      "",
      "function cleanLine_(s, maxLen) {",
      "  return String(s || '').replace(/[\\r\\n\\t]+/g, ' ').trim().slice(0, maxLen || 120);",
      "}",
      "",
      "function fsVal_(field) {",
      "  if (!field || typeof field !== 'object') return '';",
      "  if ('stringValue' in field) return String(field.stringValue);",
      "  if ('integerValue' in field) return Number(field.integerValue) || 0;",
      "  if ('doubleValue' in field) return Number(field.doubleValue) || 0;",
      "  return '';",
      "}",
      "",
      "function fetchVerifiedOrder_(reqId, idToken) {",
      "  if (!/^[A-Za-z0-9_-]{8,80}$/.test(reqId) || !idToken || idToken.length < 40) return null;",
      "  var url = 'https://firestore.googleapis.com/v1/projects/' + FIREBASE_PROJECT_ID + '/databases/(default)/documents/payment_requests/' + encodeURIComponent(reqId);",
      "  var res = UrlFetchApp.fetch(url, { method: 'get', headers: { Authorization: 'Bearer ' + idToken }, muteHttpExceptions: true });",
      "  if (res.getResponseCode() !== 200) return null;",
      "  var doc = JSON.parse(res.getContentText());",
      "  var f = (doc && doc.fields) || {};",
      "  if (fsVal_(f.status) !== 'pending') return null;",
      "  return {",
      "    displayName: cleanLine_(fsVal_(f.displayName) || 'Học viên', 80),",
      "    email: cleanLine_(fsVal_(f.email), 120),",
      "    product: cleanLine_(fsVal_(f.product), 40),",
      "    productLabel: cleanLine_(fsVal_(f.productLabel) || fsVal_(f.product) || 'Gói VIP', 80),",
      "    amount: Number(fsVal_(f.amount)) || 0,",
      "    txCode: cleanLine_(fsVal_(f.txCode), 60),",
      "    referralCode: cleanLine_(fsVal_(f.referralCode), 40),",
      "    note: cleanLine_(fsVal_(f.note), 200),",
      "    proofImage: String(fsVal_(f.proofImage) || '')",
      "  };",
      "}",
      "",
      "function verifyFirebaseIdToken_(idToken) {",
      "  if (!idToken || idToken.length < 40) return null;",
      "  var apiKey = PropertiesService.getScriptProperties().getProperty('FIREBASE_API_KEY') || DEFAULT_FIREBASE_API_KEY || '';",
      "  if (!apiKey || apiKey.length < 20 || apiKey.indexOf('PASTE_') === 0) return null;",
      "  var url = 'https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + encodeURIComponent(apiKey);",
      "  var res = UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', payload: JSON.stringify({ idToken: idToken }), muteHttpExceptions: true });",
      "  if (res.getResponseCode() !== 200) return null;",
      "  var body = JSON.parse(res.getContentText() || '{}');",
      "  var u = (body && Array.isArray(body.users) && body.users[0]) || null;",
      "  if (!u || !u.email || u.emailVerified === false) return null;",
      "  return { uid: String(u.localId || ''), email: cleanLine_(u.email, 120), displayName: cleanLine_(u.displayName || '', 80) };",
      "}",
      "",
      "function fetchVerifiedPersonalRequest_(reqId, idToken, fallbackData) {",
      "  if (!/^[A-Za-z0-9_-]{8,80}$/.test(reqId) || !idToken || idToken.length < 40) return null;",
      "  var url = 'https://firestore.googleapis.com/v1/projects/' + FIREBASE_PROJECT_ID + '/databases/(default)/documents/personal_requests/' + encodeURIComponent(reqId);",
      "  var res = UrlFetchApp.fetch(url, { method: 'get', headers: { Authorization: 'Bearer ' + idToken }, muteHttpExceptions: true });",
      "  var code = res.getResponseCode();",
      "  if (code === 200) {",
      "    var doc = JSON.parse(res.getContentText());",
      "    var f = (doc && doc.fields) || {};",
      "    if (fsVal_(f.status) !== 'pending') return null;",
      "    return {",
      "      displayName: cleanLine_(fsVal_(f.displayName) || 'Học viên', 80),",
      "      email: cleanLine_(fsVal_(f.email), 120),",
      "      subject: cleanLine_(fsVal_(f.subject), 160),",
      "      targetScore: cleanLine_(fsVal_(f.targetScore) || '7-8', 24),",
      "      examDate: cleanLine_(fsVal_(f.examDate), 32),",
      "      format: cleanLine_(fsVal_(f.format) || 'Hỗn hợp (TN + Tự luận)', 60),",
      "      note: cleanLine_(fsVal_(f.note), 500),",
      "      syllabusFull: String(fsVal_(f.syllabusText) || '').trim().slice(0, 25000),",
      "      verifiedVia: 'firestore'",
      "    };",
      "  }",
      "  if (code === 429 || code === 503) {",
      "    var authUser = verifyFirebaseIdToken_(idToken);",
      "    var fd = fallbackData || {};",
      "    var subj = cleanLine_(fd.subject, 160);",
      "    if (!authUser || !authUser.email || subj.length < 2) return null;",
      "    return {",
      "      displayName: authUser.displayName || cleanLine_(fd.displayName || 'Học viên', 80),",
      "      email: authUser.email,",
      "      subject: subj,",
      "      targetScore: cleanLine_(fd.targetScore || '7-8', 24),",
      "      examDate: cleanLine_(fd.examDate, 32),",
      "      format: cleanLine_(fd.format || 'Hỗn hợp (TN + Tự luận)', 60),",
      "      note: cleanLine_(fd.note, 500),",
      "      syllabusFull: String(fd.syllabusText || fd.syllabusPreview || '').trim().slice(0, 25000),",
      "      verifiedVia: 'firebase_auth'",
      "    };",
      "  }",
      "  return null;",
      "}",
      "",
      "function fetchReferralOwner_(refCode, idToken) {",
      "  var code = String(refCode || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');",
      "  if (!/^[A-Z0-9_-]{3,32}$/.test(code) || !idToken || idToken.length < 40) return null;",
      "  var url = 'https://firestore.googleapis.com/v1/projects/' + FIREBASE_PROJECT_ID + '/databases/(default)/documents/promo_codes/' + encodeURIComponent(code);",
      "  var res = UrlFetchApp.fetch(url, { method: 'get', headers: { Authorization: 'Bearer ' + idToken }, muteHttpExceptions: true });",
      "  if (res.getResponseCode() !== 200) return null;",
      "  var doc = JSON.parse(res.getContentText());",
      "  var f = (doc && doc.fields) || {};",
      "  if (f.active && 'booleanValue' in f.active && f.active.booleanValue === false) return null;",
      "  if (fsVal_(f.type) !== 'track') return null;",
      "  var owner = cleanEmails_([fsVal_(f.ownerEmail) || fsVal_(f.createdBy)])[0] || '';",
      "  if (!owner) return null;",
      "  return { code: code, email: owner, name: cleanLine_(fsVal_(f.ownerName) || '', 80) };",
      "}",
      "",
      "function jsonOut_(obj) {",
      "  return ContentService.createTextOutput(JSON.stringify(obj))",
      "    .setMimeType(ContentService.MimeType.JSON);",
      "}",
      "",
      "function cleanEmails_(list) {",
      "  var seen = {}, out = [];",
      "  var re = /^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$/i;",
      "  (list || []).forEach(function (e) {",
      "    var s = String(e || '').trim().toLowerCase();",
      "    if (re.test(s) && !seen[s]) { seen[s] = true; out.push(s); }",
      "  });",
      "  return out;",
      "}",
      "",
      "function esc_(s) {",
      "  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;');",
      "}",
      "",
      "function getStoredRecipients_() {",
      "  var props = PropertiesService.getScriptProperties();",
      "  var admin = props.getProperty('ADMIN_EMAIL') || DEFAULT_ADMIN_EMAIL;",
      "  var ctv = DEFAULT_CTV_EMAILS;",
      "  var extra = DEFAULT_EXTRA_EMAILS;",
      "  try { var cRaw = props.getProperty('CTV_EMAILS'); if (cRaw) ctv = JSON.parse(cRaw); } catch (_e) {}",
      "  try { var eRaw = props.getProperty('EXTRA_EMAILS'); if (eRaw) extra = JSON.parse(eRaw); } catch (_e) {}",
      "  return { adminEmail: String(admin).trim().toLowerCase(), ctvEmails: cleanEmails_(ctv), extraEmails: cleanEmails_(extra) };",
      "}",
      "",
      "function saveRecipients_(data) {",
      "  var props = PropertiesService.getScriptProperties();",
      "  var admin = cleanEmails_([data.adminEmail])[0] || DEFAULT_ADMIN_EMAIL;",
      "  var ctv = cleanEmails_(data.ctvEmails || []);",
      "  var extra = cleanEmails_(data.extraEmails || []);",
      "  props.setProperty('ADMIN_EMAIL', admin);",
      "  props.setProperty('CTV_EMAILS', JSON.stringify(ctv));",
      "  props.setProperty('EXTRA_EMAILS', JSON.stringify(extra));",
      "  if (data.firebaseApiKey && String(data.firebaseApiKey).trim().length >= 20 && String(data.firebaseApiKey).trim().indexOf('PASTE_') !== 0) {",
      "    props.setProperty('FIREBASE_API_KEY', String(data.firebaseApiKey).trim());",
      "  }",
      "  return { adminEmail: admin, ctvEmails: ctv, extraEmails: extra };",
      "}",
      "",
      "function checkRateLimit_() {",
      "  var cache = CacheService.getScriptCache();",
      "  var bucket = 'rl_' + Math.floor(Date.now() / 3600000);",
      "  var cnt = Number(cache.get(bucket) || '0');",
      "  if (cnt >= MAX_MAIL_PER_HOUR) return false;",
      "  cache.put(bucket, String(cnt + 1), 3700);",
      "  return true;",
      "}",
      "",
      "function decodeProofBlob_(dataUrl) {",
      "  if (typeof dataUrl !== 'string' || dataUrl.length < 100 || dataUrl.length > 460000) return null;",
      "  var m = dataUrl.match(/^data:(image\\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/i);",
      "  if (!m) return null;",
      "  var bytes = Utilities.base64Decode(m[2]);",
      "  return Utilities.newBlob(bytes, m[1].toLowerCase().replace('image/jpg', 'image/jpeg'), 'minh-chung-ck.jpg');",
      "}",
      "",
      "function cleanFileName_(name) {",
      "  var s = String(name || 'tep-dinh-kem').replace(/[\\u0000-\\u001F\\u007F/\\\\:*?\"<>|]+/g, '_').replace(/\\s+/g, ' ').trim();",
      "  if (!s || s === '.' || s === '..') s = 'tep-dinh-kem';",
      "  return s.slice(0, 100);",
      "}",
      "",
      "function safeAttachmentMime_(mime, fileName) {",
      "  var m = String(mime || '').toLowerCase().split(';')[0].trim();",
      "  var allowed = {",
      "    'application/pdf': true,",
      "    'application/msword': true,",
      "    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': true,",
      "    'application/vnd.ms-powerpoint': true,",
      "    'application/vnd.openxmlformats-officedocument.presentationml.presentation': true,",
      "    'application/vnd.ms-excel': true,",
      "    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': true,",
      "    'text/plain': true,",
      "    'text/markdown': true,",
      "    'text/csv': true,",
      "    'image/jpeg': true,",
      "    'image/png': true,",
      "    'image/webp': true",
      "  };",
      "  var extMap = {",
      "    '.pdf': 'application/pdf',",
      "    '.doc': 'application/msword',",
      "    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',",
      "    '.ppt': 'application/vnd.ms-powerpoint',",
      "    '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',",
      "    '.xls': 'application/vnd.ms-excel',",
      "    '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',",
      "    '.txt': 'text/plain',",
      "    '.md': 'text/markdown',",
      "    '.csv': 'text/csv',",
      "    '.jpg': 'image/jpeg',",
      "    '.jpeg': 'image/jpeg',",
      "    '.png': 'image/png',",
      "    '.webp': 'image/webp'",
      "  };",
      "  var low = String(fileName || '').toLowerCase();",
      "  var dot = low.lastIndexOf('.');",
      "  var ext = dot >= 0 ? low.slice(dot) : '';",
      "  if (!ext || !extMap[ext]) return '';",
      "  if (m && allowed[m]) return m;",
      "  return extMap[ext];",
      "}",
      "",
      "function decodePersonalFiles_(rawFiles) {",
      "  var blobs = [], meta = [];",
      "  if (!Array.isArray(rawFiles) || !rawFiles.length) return { blobs: blobs, meta: meta };",
      "  var maxFiles = 8;",
      "  var maxTotalBytes = 14 * 1024 * 1024;",
      "  var usedBytes = 0;",
      "  for (var i = 0; i < rawFiles.length && blobs.length < maxFiles; i++) {",
      "    var f = rawFiles[i];",
      "    if (!f || typeof f !== 'object') continue;",
      "    var safeName = cleanFileName_(f.name || ('tep-' + (i + 1)));",
      "    var safeMime = safeAttachmentMime_(f.mimeType, safeName);",
      "    if (!safeMime) continue;",
      "    var b64 = String(f.base64 || '').replace(/\\s+/g, '');",
      "    if (!b64 || !/^[A-Za-z0-9+/=]+$/.test(b64)) continue;",
      "    var estBytes = Math.floor(b64.length * 0.75);",
      "    if (estBytes <= 0 || usedBytes + estBytes > maxTotalBytes) continue;",
      "    try {",
      "      var bytes = Utilities.base64Decode(b64);",
      "      if (!bytes || !bytes.length || usedBytes + bytes.length > maxTotalBytes) continue;",
      "      usedBytes += bytes.length;",
      "      blobs.push(Utilities.newBlob(bytes, safeMime, safeName));",
      "      meta.push({ name: safeName, sizeKb: Math.max(1, Math.round(bytes.length / 1024)) });",
      "    } catch (_e) {}",
      "  }",
      "  return { blobs: blobs, meta: meta };",
      "}",
      "",
      "function doGet() {",
      "  return jsonOut_({ ok: true, service: 'LMS CỦA NDT Mailer OK' });",
      "}",
      "",
      "function testGuiThuTrucTiep() {",
      "  var rec = getStoredRecipients_();",
      "  var quota = MailApp.getRemainingDailyQuota();",
      "  Logger.log('Quota con lai: ' + quota + ' | Admin: ' + rec.adminEmail);",
      "  MailApp.sendEmail({",
      "    to: rec.adminEmail,",
      "    name: 'LMS CỦA NDT',",
      "    subject: '[LMS CỦA NDT] ✅ Test gửi trực tiếp từ Apps Script',",
      "    body: 'LMS CUA NDT - Test gui truc tiep thanh cong. Quota con lai: ' + quota,",
      "    htmlBody: '<div style=\"font-family:Segoe UI,Arial,sans-serif;padding:18px;background:#0F172A;color:#F8FAFC;border-radius:12px;\"><h2 style=\"color:#38BDF8;margin:0 0 8px;\">LMS CỦA NDT · Test trực tiếp OK</h2><p style=\"color:#CBD5E1;\">Đã gửi thành công tới <b>' + esc_(rec.adminEmail) + '</b>. Quota còn lại: <b>' + quota + '</b> email/ngày.</p></div>'",
      "  });",
      "  Logger.log('Da gui email test toi ' + rec.adminEmail);",
      "}",
      "",
      "function doPost(e) {",
      "  try {",
      "    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');",
      "    var action = String(data.action || 'new_order');",
      "",
      "    if (action === 'health_check') {",
      "      if (String(data.adminKey || '') !== ADMIN_KEY) return jsonOut_({ ok: false, error: 'Sai ADMIN_KEY' });",
      "      var q = -1;",
      "      try { q = MailApp.getRemainingDailyQuota(); } catch (_e) {}",
      "      return jsonOut_({ ok: true, service: 'LMS CỦA NDT Mailer OK', quotaLeft: q });",
      "    }",
      "",
      "    if (action === 'sync_recipients') {",
      "      if (String(data.adminKey || '') !== ADMIN_KEY) return jsonOut_({ ok: false, error: 'Sai ADMIN_KEY' });",
      "      var saved = saveRecipients_(data);",
      "      return jsonOut_({ ok: true, synced: saved });",
      "    }",
      "",
      "    if (action === 'test_email') {",
      "      if (String(data.adminKey || '') !== ADMIN_KEY) return jsonOut_({ ok: false, error: 'Sai ADMIN_KEY' });",
      "      var rec = saveRecipients_(data);",
      "      var bccTest = data.includeCtvsInTest ? cleanEmails_(rec.ctvEmails.concat(rec.extraEmails)).filter(function (x) { return x !== rec.adminEmail; }) : [];",
      "      var htmlTest = '<div style=\"font-family:Segoe UI,Arial,sans-serif;max-width:560px;margin:auto;padding:20px;background:#0F172A;color:#F8FAFC;border-radius:14px;\">' +",
      "        '<h2 style=\"margin:0 0 8px;color:#38BDF8;\">LMS CỦA NDT · Email Test Thành Công</h2>' +",
      "        '<p style=\"color:#CBD5E1;font-size:14px;\">Hệ thống thông báo đơn hàng tự động đã kết nối thành công.</p>' +",
      "        '<p style=\"color:#94A3B8;font-size:13px;\">Admin: <b>' + esc_(rec.adminEmail) + '</b><br>CTV đã đồng bộ (' + rec.ctvEmails.length + '): ' + esc_(rec.ctvEmails.join(', ') || 'Chưa có') + '</p>' +",
      "        '</div>';",
      "      var plainTest = 'LMS CUA NDT - Email Test thanh cong. Admin: ' + rec.adminEmail + '. CTV (' + rec.ctvEmails.length + '): ' + (rec.ctvEmails.join(', ') || 'Chua co');",
      "      var mailOpts = { to: rec.adminEmail, name: 'LMS CỦA NDT', subject: '[LMS CỦA NDT] ✅ Email Test thông báo đơn hàng', body: plainTest, htmlBody: htmlTest };",
      "      if (bccTest.length) mailOpts.bcc = bccTest.join(',');",
      "      MailApp.sendEmail(mailOpts);",
      "      return jsonOut_({ ok: true, sentTo: [rec.adminEmail].concat(bccTest) });",
      "    }",
      "",
      "    if (action === 'new_order') {",
      "      var reqId = String(data.reqId || '').trim();",
      "      var idToken = String(data.idToken || '').trim();",
      "      var verified = fetchVerifiedOrder_(reqId, idToken);",
      "      if (!verified || !verified.txCode || verified.amount <= 0) return jsonOut_({ ok: false, error: 'Đơn hàng không xác thực được từ Firestore' });",
      "",
      "      var cache = CacheService.getScriptCache();",
      "      if (cache.get('ord_' + reqId)) return jsonOut_({ ok: true, deduped: true });",
      "      if (!checkRateLimit_()) return jsonOut_({ ok: false, error: 'Vượt giới hạn giờ' });",
      "      cache.put('ord_' + reqId, '1', 3600);",
      "",
      "      var r = getStoredRecipients_();",
      "      var refOwner = verified.referralCode ? fetchReferralOwner_(verified.referralCode, idToken) : null;",
      "      var isExclusiveRef = Boolean(refOwner && refOwner.email);",
      "      var allOthers = isExclusiveRef ? [] : cleanEmails_(r.ctvEmails.concat(r.extraEmails)).filter(function (x) { return x !== r.adminEmail; });",
      "      var amtStr = verified.amount.toLocaleString('vi-VN') + 'đ';",
      "      var prodLbl = verified.productLabel;",
      "      var buyerName = verified.displayName;",
      "      var blob = decodeProofBlob_(verified.proofImage);",
      "",
      "      var kickerTxt = isExclusiveRef",
      "        ? ('LMS CỦA NDT · ĐƠN TỪ MÃ GIỚI THIỆU RIÊNG (' + esc_(refOwner.code) + ')')",
      "        : 'LMS CỦA NDT · ĐƠN HÀNG MỚI';",
      "      var exclusiveBanner = isExclusiveRef",
      "        ? '<div style=\"margin:0 0 12px;padding:10px 12px;border-radius:10px;background:rgba(20,184,166,0.16);border:1px solid rgba(45,212,191,0.45);color:#99F6E4;font-size:13px;\">🏷 Khách hàng đã nhập mã giới thiệu riêng <b>' + esc_(refOwner.code) + '</b>. Thông báo đơn này <b>chỉ gửi riêng về Gmail của bạn</b> để bạn chủ động duyệt đơn.</div>'",
      "        : '';",
      "      var actionBtnsHtml = isExclusiveRef",
      "        ? '<a href=\"' + esc_(FIXED_CTV_URL) + '\" style=\"display:inline-block;padding:10px 16px;border-radius:10px;background:#14B8A6;color:#042F2E;font-weight:800;text-decoration:none;\">🤝 Mở Cổng CTV duyệt ngay</a>'",
      "        : ('<a href=\"' + esc_(FIXED_CTV_URL) + '\" style=\"display:inline-block;padding:10px 16px;margin-right:8px;border-radius:10px;background:#14B8A6;color:#042F2E;font-weight:800;text-decoration:none;\">🤝 Mở Cổng CTV duyệt</a>' +",
      "           '<a href=\"' + esc_(FIXED_ADMIN_URL) + '\" style=\"display:inline-block;padding:10px 16px;border-radius:10px;background:#FBBF24;color:#0F172A;font-weight:800;text-decoration:none;\">📊 Mở Admin duyệt</a>');",
      "",
      "      var html = '<div style=\"font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:auto;padding:22px;background:#0F172A;color:#F8FAFC;border-radius:16px;\">' +",
      "        '<div style=\"font-size:12px;font-weight:800;letter-spacing:1px;color:#38BDF8;\">' + kickerTxt + '</div>' +",
      "        '<h2 style=\"margin:6px 0 14px;color:#FDE047;\">💳 ' + esc_(amtStr) + ' — ' + esc_(prodLbl) + '</h2>' +",
      "        exclusiveBanner +",
      "        '<table style=\"width:100%;border-collapse:collapse;font-size:14px;color:#E2E8F0;margin-bottom:14px;\">' +",
      "        '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Học viên</td><td style=\"padding:6px 0;font-weight:700;\">' + esc_(buyerName) + '</td></tr>' +",
      "        '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Gmail học viên</td><td style=\"padding:6px 0;\">' + esc_(verified.email || '—') + '</td></tr>' +",
      "        '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Mã CK</td><td style=\"padding:6px 0;font-family:monospace;color:#7DD3FC;font-weight:700;\">' + esc_(verified.txCode) + '</td></tr>' +",
      "        (verified.referralCode ? '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Mã giới thiệu / CTV</td><td style=\"padding:6px 0;color:#86EFAC;font-weight:700;\">' + esc_(verified.referralCode) + '</td></tr>' : '') +",
      "        '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Ghi chú</td><td style=\"padding:6px 0;\">' + esc_(verified.note || '—') + '</td></tr>' +",
      "        '</table>' +",
      "        (blob ? '<div style=\"margin:14px 0;\"><div style=\"font-size:12px;color:#94A3B8;margin-bottom:6px;\">Ảnh minh chứng chuyển khoản:</div><img src=\"cid:billck\" style=\"max-width:100%;border-radius:10px;border:1px solid #334155;\" alt=\"Minh chứng CK\" /></div>' : '') +",
      "        '<div style=\"margin-top:16px;\">' + actionBtnsHtml + '</div></div>';",
      "",
      "      var plainBody = isExclusiveRef",
      "        ? ('LMS CUA NDT - Don tu ma gioi thieu rieng ' + refOwner.code + ' (' + amtStr + ' - ' + prodLbl + ') | Hoc vien: ' + buyerName + ' (' + (verified.email || '-') + ') | Ma CK: ' + verified.txCode + ' | Duyet tai: ' + FIXED_CTV_URL)",
      "        : ('LMS CUA NDT - Don moi ' + amtStr + ' - ' + prodLbl + ' | Hoc vien: ' + buyerName + ' (' + (verified.email || '-') + ') | Ma CK: ' + verified.txCode + ' | Duyet tai: ' + FIXED_ADMIN_URL);",
      "      var opts = {",
      "        to: isExclusiveRef ? refOwner.email : r.adminEmail,",
      "        name: 'LMS CỦA NDT',",
      "        subject: isExclusiveRef",
      "          ? ('[LMS CỦA NDT] 🏷 Đơn mã ' + refOwner.code + ' · ' + amtStr + ' — ' + prodLbl + ' (' + buyerName + ')')",
      "          : ('[LMS CỦA NDT] 💳 Đơn mới ' + amtStr + ' — ' + prodLbl + ' (' + buyerName + ')'),",
      "        body: plainBody,",
      "        htmlBody: html",
      "      };",
      "      if (!isExclusiveRef && allOthers.length) opts.bcc = allOthers.join(',');",
      "      if (blob) { opts.inlineImages = { billck: blob }; opts.attachments = [blob]; }",
      "      MailApp.sendEmail(opts);",
      "      return jsonOut_(isExclusiveRef ? { ok: true, notified: 1, routedTo: 'ctv_ref_owner', refCode: refOwner.code } : { ok: true, notified: 1 + allOthers.length, routedTo: 'broadcast' });",
      "    }",
      "",
      "    if (action === 'new_personal_request') {",
      "      var pReqId = String(data.reqId || '').trim();",
      "      var pIdToken = String(data.idToken || '').trim();",
      "      var pv = fetchVerifiedPersonalRequest_(pReqId, pIdToken, data);",
      "      if (!pv || !pv.subject) return jsonOut_({ ok: false, error: 'Yêu cầu bài cá nhân không xác thực được từ Firestore' });",
      "",
      "      var pCache = CacheService.getScriptCache();",
      "      if (pCache.get('preq_' + pReqId)) return jsonOut_({ ok: true, deduped: true });",
      "      if (!checkRateLimit_()) return jsonOut_({ ok: false, error: 'Vượt giới hạn giờ' });",
      "      pCache.put('preq_' + pReqId, '1', 3600);",
      "",
      "      var pr = getStoredRecipients_();",
      "      var extraOnly = cleanEmails_(pr.extraEmails || []).filter(function (x) { return x !== pr.adminEmail; });",
      "      var replyEmail = cleanEmails_([pv.email])[0] || '';",
      "      var sylLen = pv.syllabusFull.length;",
      "      var sylPreview = sylLen > 2500 ? (pv.syllabusFull.slice(0, 2500) + '\\n... (Xem đầy đủ trong file đính kèm hoặc mục Bài cá nhân trên Admin)') : pv.syllabusFull;",
      "      var decoded = decodePersonalFiles_(data.files);",
      "      var allAttachments = decoded.blobs.slice();",
      "      if (sylLen > 0) {",
      "        allAttachments.push(Utilities.newBlob(pv.syllabusFull, 'text/plain; charset=utf-8', 'de-cuong-' + pReqId.slice(0, 12) + '.txt'));",
      "      }",
      "      var filesSummary = decoded.meta.map(function (fm) { return fm.name + ' (' + fm.sizeKb + ' KB)'; }).join(', ');",
      "",
      "      var pHtml = '<div style=\"font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:auto;padding:22px;background:#0F172A;color:#F8FAFC;border-radius:16px;\">' +",
      "        '<div style=\"font-size:12px;font-weight:800;letter-spacing:1px;color:#5EEAD4;\">LMS CỦA NDT · YÊU CẦU BÀI ÔN CÁ NHÂN HÓA</div>' +",
      "        '<h2 style=\"margin:6px 0 14px;color:#FDE047;\">🔒 ' + esc_(pv.subject) + '</h2>' +",
      "        '<div style=\"margin:0 0 12px;padding:10px 12px;border-radius:10px;background:rgba(20,184,166,0.16);border:1px solid rgba(45,212,191,0.45);color:#99F6E4;font-size:13px;\">Email này <b>chỉ gửi riêng cho Admin</b> để bảo mật đề cương cá nhân của học viên (không gửi cho CTV).</div>' +",
      "        (pv.verifiedVia === 'firebase_auth' ? '<div style=\"margin:0 0 12px;padding:8px 12px;border-radius:10px;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.45);color:#FDE68A;font-size:12.5px;\">Đã xác thực trực tiếp qua Google Firebase Auth do Firestore tạm chạm giới hạn đọc trong ngày.</div>' : '') +",
      "        '<table style=\"width:100%;border-collapse:collapse;font-size:14px;color:#E2E8F0;margin-bottom:14px;\">' +",
      "        '<tr><td style=\"padding:6px 0;color:#94A3B8;width:150px;\">Học viên</td><td style=\"padding:6px 0;font-weight:700;\">' + esc_(pv.displayName) + '</td></tr>' +",
      "        '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Gmail học viên</td><td style=\"padding:6px 0;color:#7DD3FC;font-weight:700;\">' + esc_(pv.email || '—') + '</td></tr>' +",
      "        '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Mục tiêu điểm</td><td style=\"padding:6px 0;color:#86EFAC;font-weight:700;\">' + esc_(pv.targetScore) + 'đ</td></tr>' +",
      "        '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Định dạng</td><td style=\"padding:6px 0;\">' + esc_(pv.format) + '</td></tr>' +",
      "        '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Ngày thi dự kiến</td><td style=\"padding:6px 0;\">' + esc_(pv.examDate || 'Chưa ghi') + '</td></tr>' +",
      "        '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Ghi chú thêm</td><td style=\"padding:6px 0;\">' + esc_(pv.note || '—') + '</td></tr>' +",
      "        (decoded.meta.length ? '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Tệp đính kèm (' + decoded.meta.length + ')</td><td style=\"padding:6px 0;color:#FDE68A;font-weight:700;\">📎 ' + esc_(filesSummary) + '</td></tr>' : '') +",
      "        '</table>' +",
      "        (sylLen ? '<div style=\"margin:12px 0;\"><div style=\"font-size:12px;color:#94A3B8;margin-bottom:6px;\">Nội dung đề cương (' + sylLen + ' ký tự, có file .txt đính kèm):</div><pre style=\"white-space:pre-wrap;word-break:break-word;margin:0;padding:12px;border-radius:10px;background:#1E293B;color:#E2E8F0;border:1px solid #334155;font-size:12.5px;line-height:1.5;\">' + esc_(sylPreview) + '</pre></div>' : '<div style=\"margin:12px 0;color:#94A3B8;font-size:13px;\">Học viên chưa dán nội dung đề cương văn bản.</div>') +",
      "        '<div style=\"margin-top:16px;\"><a href=\"' + esc_(FIXED_PERSONAL_ADMIN_URL) + '\" style=\"display:inline-block;padding:11px 18px;border-radius:10px;background:#14B8A6;color:#042F2E;font-weight:800;text-decoration:none;\">🔒 Mở Admin tạo bài cá nhân ngay</a></div></div>';",
      "",
      "      var plainPersonal = 'LMS CUA NDT - Yeu cau Bai ca nhan moi: ' + pv.subject + ' | Muc tieu: ' + pv.targetScore + 'd | Dinh dang: ' + pv.format + ' | Ngay thi: ' + (pv.examDate || 'Chua ghi') + ' | Hoc vien: ' + pv.displayName + ' (' + (pv.email || '-') + ') | Ghi chu: ' + (pv.note || '-') + (decoded.meta.length ? (' | Tep dinh kem (' + decoded.meta.length + '): ' + filesSummary) : '') + ' | De cuong: ' + sylLen + ' ky tu | Mo Admin tao bai: ' + FIXED_PERSONAL_ADMIN_URL;",
      "      var pOpts = {",
      "        to: pr.adminEmail,",
      "        name: 'LMS CỦA NDT',",
      "        subject: '[LMS CỦA NDT] 🔒 Yêu cầu Bài cá nhân: ' + pv.subject + ' (' + pv.displayName + (decoded.meta.length ? (' · ' + decoded.meta.length + ' tệp') : '') + ')',",
      "        body: plainPersonal,",
      "        htmlBody: pHtml",
      "      };",
      "      if (extraOnly.length) pOpts.bcc = extraOnly.join(',');",
      "      if (replyEmail) pOpts.replyTo = replyEmail;",
      "      if (allAttachments.length > 0) pOpts.attachments = allAttachments;",
      "      MailApp.sendEmail(pOpts);",
      "      return jsonOut_({ ok: true, notified: 1 + extraOnly.length, routedTo: 'admin_personal_request', reqId: pReqId, attachedCount: allAttachments.length, userFileCount: decoded.blobs.length, verifiedVia: pv.verifiedVia || 'firestore' });",
      "    }",
      "",
      "    return jsonOut_({ ok: false, error: 'Action không hợp lệ' });",
      "  } catch (err) {",
      "    return jsonOut_({ ok: false, error: String(err) });",
      "  }",
      "}"
    ].join("\n");
  }

  window.KETOrderNotify = {
    WEBHOOK_RE: WEBHOOK_RE,
    DEFAULT_ADMIN_EMAIL: DEFAULT_ADMIN_EMAIL,
    isValidWebhookUrl: isValidWebhookUrl,
    generateAdminKey: generateAdminKey,
    parseEmailList: parseEmailList,
    setConfigFromPayment: setConfigFromPayment,
    getConfig: getConfig,
    notifyNewOrder: notifyNewOrder,
    notifyPersonalRequest: notifyPersonalRequest,
    postAdminAction: postAdminAction,
    checkWebhookHealth: checkWebhookHealth,
    syncRecipients: syncRecipients,
    sendTestEmail: sendTestEmail,
    generateAppsScriptCode: generateAppsScriptCode
  };
})();
