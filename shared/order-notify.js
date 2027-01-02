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
      if (!EMAIL_RE.test(em) || /@nick\.lmsndt\.local$/i.test(em) || seen[em]) continue;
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

  function ensureConfigLoaded() {
    if (_cfg.enabled && isValidWebhookUrl(_cfg.webhookUrl)) {
      return Promise.resolve(_cfg);
    }
    var auth = (typeof window !== "undefined") ? window.KETAuth : null;
    if (auth && typeof auth.getPaymentConfig === "function") {
      return Promise.resolve(auth.getPaymentConfig({ force: true }))
        .then(function (res) {
          if (res && res.exists && res.data) setConfigFromPayment(res.data);
          return _cfg;
        })
        .catch(function () { return _cfg; });
    }
    return Promise.resolve(_cfg);
  }

  function notifyNewOrder(order) {
    try {
      order = order || {};
      return ensureConfigLoaded().then(function () {
        if (!_cfg.enabled || !isValidWebhookUrl(_cfg.webhookUrl)) {
          return { sent: false, reason: "disabled" };
        }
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
          var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_e) {} }, 15000) : null;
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
    var body = {
      action: "sync_recipients",
      adminKey: String(adminKey || ""),
      adminEmail: String(opts.adminEmail || DEFAULT_ADMIN_EMAIL).trim().toLowerCase(),
      ctvEmails: parseEmailList(opts.ctvEmails || []),
      extraEmails: parseEmailList(opts.extraEmails || []),
      firebaseApiKey: String(opts.firebaseApiKey || getPublicFirebaseApiKey())
    };
    return postAdminAction(webhookUrl, body);
  }

  function notifyOrderApproved(webhookUrl, opts) {
    opts = opts || {};
    var body = {
      action: "notify_order_approved",
      reqId: String(opts.reqId || "").trim(),
      idToken: String(opts.idToken || "").trim()
    };
    if (opts.adminKey) body.adminKey = String(opts.adminKey);
    if (opts.fallbackOrder && typeof opts.fallbackOrder === "object") {
      body.fallbackOrder = opts.fallbackOrder;
    }
    return postAdminAction(webhookUrl, body);
  }

  function notifyCourseUnlocked(webhookUrl, adminKey, opts) {
    opts = opts || {};
    return postAdminAction(webhookUrl, {
      action: "notify_course_unlocked",
      adminKey: String(adminKey || ""),
      studentEmail: String(opts.studentEmail || "").trim().toLowerCase(),
      displayName: String(opts.displayName || "").trim(),
      product: String(opts.product || "").trim(),
      productLabel: String(opts.productLabel || "").trim(),
      reason: String(opts.reason || "").trim()
    });
  }

  function broadcastStudents(webhookUrl, adminKey, opts) {
    opts = opts || {};
    return postAdminAction(webhookUrl, {
      action: "broadcast_students",
      adminKey: String(adminKey || ""),
      title: String(opts.title || "").trim(),
      body: String(opts.body || "").trim(),
      badgeLabel: String(opts.badgeLabel || "").trim(),
      ctaUrl: String(opts.ctaUrl || "").trim(),
      ctaLabel: String(opts.ctaLabel || "").trim(),
      recipients: parseEmailList(opts.recipients || []),
      testOnly: Boolean(opts.testOnly)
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
      "// LMS CỦA NDT — Thông báo Gmail tự động (v5.4 · Chống DoS + Admin + CTV + Học viên · 0đ)",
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
      "var FIXED_HOME_URL = 'https://lmsndt.ap.vn/';",
      "var PRODUCT_LINK_MAP_ = {",
      "  listening_vip: 'https://lmsndt.ap.vn/listening-tests/',",
      "  quiz_ktdl: 'https://lmsndt.ap.vn/quiz-kinh-te-du-lich/',",
      "  quiz_dldl: 'https://lmsndt.ap.vn/quiz-dia-ly-du-lich/',",
      "  quiz_tourism_combo: 'https://lmsndt.ap.vn/quiz-kinh-te-du-lich/',",
      "  speaking_ta12: 'https://lmsndt.ap.vn/speaking-ta-12/',",
      "  speaking_ta34: 'https://lmsndt.ap.vn/speaking-ta-34/',",
      "  speaking_ta_combo: 'https://lmsndt.ap.vn/speaking-ta-12/',",
      "  quiz_csvh: 'https://lmsndt.ap.vn/quiz-co-so-van-hoa/',",
      "  toeic_300: 'https://lmsndt.ap.vn/toeic-300/',",
      "  ielts_listening: 'https://lmsndt.ap.vn/ielts-listening/',",
      "  quiz_qth: 'https://lmsndt.ap.vn/quiz-quan-tri-hoc/',",
      "  quiz_ktcb: 'https://lmsndt.ap.vn/quiz-kiem-toan/',",
      "  quiz_ctdl: 'https://lmsndt.ap.vn/quiz-ctdl-gt/',",
      "  quiz_triet: 'https://lmsndt.ap.vn/quiz-triet-hoc/',",
      "  quiz_tlgt: 'https://lmsndt.ap.vn/quiz-tam-ly-giao-tiep/',",
      "  quiz_tlhdc: 'https://lmsndt.ap.vn/quiz-tam-ly-hoc-dai-cuong/',",
      "  quiz_pldc: 'https://lmsndt.ap.vn/quiz-phap-luat-dai-cuong/',",
      "  priv_ctcn2_p168: 'https://lmsndt.ap.vn/p-ctcn2-8f4a/',",
      "  vip_all_lifetime: 'https://lmsndt.ap.vn/',",
      "  combo_all_vip: 'https://lmsndt.ap.vn/#lms-pricing-tiers',",
      "  group_class_pack: 'https://lmsndt.ap.vn/#lms-pricing-tiers'",
      "};",
      "",
      "function safeLmsUrl_(rawUrl) {",
      "  var u = String(rawUrl || '').trim();",
      "  return /^https:\\/\\/lmsndt\\.ap\\.vn(\\/[^\\s\"'<>]*)?$/i.test(u) ? u : FIXED_HOME_URL;",
      "}",
      "",
      "function getCourseUrl_(product) {",
      "  var k = String(product || '').trim();",
      "  return PRODUCT_LINK_MAP_[k] || FIXED_HOME_URL;",
      "}",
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
      "function fetchApprovedOrder_(reqId, idToken) {",
      "  if (!/^[A-Za-z0-9_-]{4,80}$/.test(reqId) || !idToken || idToken.length < 40) return { ok: false, status: 0, order: null };",
      "  var url = 'https://firestore.googleapis.com/v1/projects/' + FIREBASE_PROJECT_ID + '/databases/(default)/documents/payment_requests/' + encodeURIComponent(reqId);",
      "  var res = UrlFetchApp.fetch(url, { method: 'get', headers: { Authorization: 'Bearer ' + idToken }, muteHttpExceptions: true });",
      "  var code = res.getResponseCode();",
      "  if (code !== 200) return { ok: false, status: code, order: null };",
      "  var doc = JSON.parse(res.getContentText() || '{}');",
      "  var f = (doc && doc.fields) || {};",
      "  if (fsVal_(f.status) !== 'approved') return { ok: false, status: 409, order: null };",
      "  return {",
      "    ok: true,",
      "    status: 200,",
      "    order: {",
      "      displayName: cleanLine_(fsVal_(f.displayName) || 'Học viên', 80),",
      "      email: cleanLine_(fsVal_(f.email), 120),",
      "      product: cleanLine_(fsVal_(f.product), 40),",
      "      productLabel: cleanLine_(fsVal_(f.productLabel) || fsVal_(f.product) || 'Khóa học VIP', 80),",
      "      amount: Number(fsVal_(f.amount)) || 0,",
      "      txCode: cleanLine_(fsVal_(f.txCode), 60),",
      "      reviewedBy: cleanLine_(fsVal_(f.reviewedBy), 120),",
      "      reviewedByRole: cleanLine_(fsVal_(f.reviewedByRole), 20)",
      "    }",
      "  };",
      "}",
      "",
      "function sendCourseUnlockedEmail_(info) {",
      "  var stEmail = cleanEmails_([info && info.email])[0] || '';",
      "  if (!stEmail) return false;",
      "  var stName = cleanLine_((info && info.displayName) || 'Học viên', 80);",
      "  var prod = String((info && info.product) || '').trim();",
      "  var label = cleanLine_((info && (info.productLabel || info.product)) || 'Khóa học VIP', 100);",
      "  var amt = Number((info && info.amount) || 0);",
      "  var txCode = cleanLine_((info && info.txCode) || '', 60);",
      "  var reason = cleanLine_((info && info.reason) || '', 160);",
      "  var courseUrl = getCourseUrl_(prod);",
      "  var rowsHtml = '<tr><td style=\"padding:6px 0;color:#94A3B8;width:130px;\">Khóa học</td><td style=\"padding:6px 0;color:#FDE047;font-weight:700;\">' + esc_(label) + '</td></tr>' +",
      "    '<tr><td style=\"padding:6px 0;color:#94A3B8;\">Gmail học viên</td><td style=\"padding:6px 0;color:#7DD3FC;font-weight:700;\">' + esc_(stEmail) + '</td></tr>' +",
      "    (amt > 0 ? ('<tr><td style=\"padding:6px 0;color:#94A3B8;\">Số tiền</td><td style=\"padding:6px 0;color:#86EFAC;font-weight:700;\">' + esc_(amt.toLocaleString('vi-VN') + 'đ') + '</td></tr>') : '') +",
      "    (txCode ? ('<tr><td style=\"padding:6px 0;color:#94A3B8;\">Mã CK</td><td style=\"padding:6px 0;font-family:monospace;color:#CBD5E1;\">' + esc_(txCode) + '</td></tr>') : '') +",
      "    (reason ? ('<tr><td style=\"padding:6px 0;color:#94A3B8;\">Ghi chú</td><td style=\"padding:6px 0;color:#CBD5E1;\">' + esc_(reason) + '</td></tr>') : '');",
      "  var html = '<div style=\"font-family:Segoe UI,Arial,sans-serif;max-width:580px;margin:auto;padding:22px;background:#0F172A;color:#F8FAFC;border-radius:16px;\">' +",
      "    '<div style=\"font-size:12px;font-weight:800;letter-spacing:1px;color:#5EEAD4;\">LMS CỦA NDT · XÁC NHẬN MỞ KHÓA</div>' +",
      "    '<h2 style=\"margin:8px 0 10px;color:#FDE047;\">🎉 Chúc mừng ' + esc_(stName) + '!</h2>' +",
      "    '<p style=\"color:#E2E8F0;font-size:14px;line-height:1.5;margin:0 0 12px;\">Yêu cầu của bạn đã được duyệt và <b>mở khóa độc quyền cho Gmail ' + esc_(stEmail) + '</b>. Đăng nhập đúng Gmail này để học ngay:</p>' +",
      "    '<table style=\"width:100%;border-collapse:collapse;font-size:13.5px;margin-bottom:16px;\">' + rowsHtml + '</table>' +",
      "    '<a href=\"' + esc_(courseUrl) + '\" style=\"display:inline-block;padding:11px 18px;border-radius:10px;background:#14B8A6;color:#042F2E;font-weight:800;text-decoration:none;margin-right:8px;\">🚀 Vào học ngay</a>' +",
      "    '<a href=\"' + esc_(FIXED_HOME_URL) + '\" style=\"display:inline-block;padding:11px 16px;border-radius:10px;background:#1E293B;color:#E2E8F0;font-weight:700;text-decoration:none;border:1px solid #334155;\">🏠 Trang chủ LMS</a>' +",
      "    '</div>';",
      "  var plain = 'LMS CUA NDT - Chuc mung ' + stName + '! Khoa hoc ' + label + ' da duoc mo khoa doc quyen cho Gmail ' + stEmail + '. Vao hoc ngay tai: ' + courseUrl + ' | Trang chu: ' + FIXED_HOME_URL;",
      "  MailApp.sendEmail({ to: stEmail, name: 'LMS CỦA NDT', subject: '[LMS CỦA NDT] 🎉 Đã mở khóa: ' + label + ' — Vào học ngay!', body: plain, htmlBody: html });",
      "  return true;",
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
      "    if (re.test(s) && !/@nick\\.lmsndt\\.local$/i.test(s) && !seen[s]) { seen[s] = true; out.push(s); }",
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
      "function checkBurstLimit_(bucketPrefix, maxCount, ttlSec) {",
      "  var cache = CacheService.getScriptCache();",
      "  var windowSec = Math.max(10, Number(ttlSec) || 60);",
      "  var key = String(bucketPrefix || 'burst_') + Math.floor(Date.now() / (windowSec * 1000));",
      "  var cnt = Number(cache.get(key) || '0');",
      "  if (cnt >= (Number(maxCount) || 12)) return false;",
      "  cache.put(key, String(cnt + 1), windowSec + 10);",
      "  return true;",
      "}",
      "",
      "function verifyAdminKey_(suppliedKey) {",
      "  var cache = CacheService.getScriptCache();",
      "  if (cache.get('adm_fail_lock') === '1') {",
      "    return { ok: false, locked: true, error: 'Tạm khóa thao tác Admin 15 phút do sai ADMIN_KEY quá 5 lần.' };",
      "  }",
      "  if (String(suppliedKey || '') === ADMIN_KEY) {",
      "    if (typeof cache.remove === 'function') cache.remove('adm_fail_cnt');",
      "    else cache.put('adm_fail_cnt', '0', 10);",
      "    return { ok: true, locked: false, error: '' };",
      "  }",
      "  var fails = Number(cache.get('adm_fail_cnt') || '0') + 1;",
      "  if (fails >= 5) {",
      "    cache.put('adm_fail_lock', '1', 900);",
      "    if (typeof cache.remove === 'function') cache.remove('adm_fail_cnt');",
      "    else cache.put('adm_fail_cnt', '0', 10);",
      "    return { ok: false, locked: true, error: 'Sai ADMIN_KEY 5 lần liên tiếp — đã khóa tạm 15 phút.' };",
      "  }",
      "  cache.put('adm_fail_cnt', String(fails), 900);",
      "  return { ok: false, locked: false, error: 'Sai ADMIN_KEY' };",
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
      "    var rawContents = (e && e.postData && e.postData.contents) || '';",
      "    if (rawContents.length > 550000) return jsonOut_({ ok: false, error: 'Payload quá lớn' });",
      "    var data = JSON.parse(rawContents || '{}');",
      "    var action = String(data.action || 'new_order');",
      "",
      "    if (action === 'health_check') {",
      "      var hcAuth = verifyAdminKey_(data.adminKey);",
      "      if (!hcAuth.ok) return jsonOut_({ ok: false, error: hcAuth.error, locked: hcAuth.locked });",
      "      var q = -1;",
      "      try { q = MailApp.getRemainingDailyQuota(); } catch (_e) {}",
      "      return jsonOut_({ ok: true, version: 'v5.4-dos-shield', studentMailerEnabled: true, service: 'LMS CỦA NDT Mailer OK', quotaLeft: q });",
      "    }",
      "",
      "    if (action === 'sync_recipients') {",
      "      var srAuth = verifyAdminKey_(data.adminKey);",
      "      if (!srAuth.ok) return jsonOut_({ ok: false, error: srAuth.error, locked: srAuth.locked });",
      "      var saved = saveRecipients_(data);",
      "      return jsonOut_({ ok: true, synced: saved });",
      "    }",
      "",
      "    if (action === 'test_email') {",
      "      var teAuth = verifyAdminKey_(data.adminKey);",
      "      if (!teAuth.ok) return jsonOut_({ ok: false, error: teAuth.error, locked: teAuth.locked });",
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
      "      if (!checkBurstLimit_('burst_new_', 12, 60)) return jsonOut_({ ok: false, error: 'Quá nhiều yêu cầu trong 1 phút, vui lòng thử lại sau.' });",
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
      "      var isPrivateOrder = verified.product === 'priv_ctcn2_p168';",
      "      var refOwner = (!isPrivateOrder && verified.referralCode) ? fetchReferralOwner_(verified.referralCode, idToken) : null;",
      "      var isExclusiveRef = Boolean(refOwner && refOwner.email);",
      "      var allOthers = (isExclusiveRef || isPrivateOrder) ? [] : cleanEmails_(r.ctvEmails.concat(r.extraEmails)).filter(function (x) { return x !== r.adminEmail; });",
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
      "        : isPrivateOrder",
      "          ? '<a href=\"' + esc_(FIXED_ADMIN_URL) + '\" style=\"display:inline-block;padding:10px 16px;border-radius:10px;background:#FBBF24;color:#0F172A;font-weight:800;text-decoration:none;\">📊 Mở Admin duyệt đơn riêng</a>'",
      "          : ('<a href=\"' + esc_(FIXED_CTV_URL) + '\" style=\"display:inline-block;padding:10px 16px;margin-right:8px;border-radius:10px;background:#14B8A6;color:#042F2E;font-weight:800;text-decoration:none;\">🤝 Mở Cổng CTV duyệt</a>' +",
      "             '<a href=\"' + esc_(FIXED_ADMIN_URL) + '\" style=\"display:inline-block;padding:10px 16px;border-radius:10px;background:#FBBF24;color:#0F172A;font-weight:800;text-decoration:none;\">📊 Mở Admin duyệt</a>');",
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
      "    if (action === 'notify_order_approved') {",
      "      if (!checkBurstLimit_('burst_apv_', 12, 60)) return jsonOut_({ ok: false, error: 'Quá nhiều yêu cầu duyệt trong 1 phút.' });",
      "      var aOrdReqId = String(data.reqId || '').trim();",
      "      var aOrdToken = String(data.idToken || '').trim();",
      "      var aIsAdmin = false;",
      "      if (data.adminKey) {",
      "        var apvKeyChk = verifyAdminKey_(data.adminKey);",
      "        if (!apvKeyChk.ok && apvKeyChk.locked) return jsonOut_({ ok: false, error: apvKeyChk.error, locked: true });",
      "        aIsAdmin = apvKeyChk.ok;",
      "      }",
      "      if (!/^[A-Za-z0-9_-]{4,80}$/.test(aOrdReqId)) return jsonOut_({ ok: false, error: 'reqId không hợp lệ' });",
      "      var aFetched = aOrdToken ? fetchApprovedOrder_(aOrdReqId, aOrdToken) : { ok: false, status: 0, order: null };",
      "      var aOrd = aFetched.ok ? aFetched.order : null;",
      "      if (!aOrd) {",
      "        var allowFallback = aIsAdmin;",
      "        if (!allowFallback && (aFetched.status === 429 || aFetched.status === 503) && aOrdToken) {",
      "          var aUser = verifyFirebaseIdToken_(aOrdToken);",
      "          var aRecCheck = getStoredRecipients_();",
      "          var allowedReviewers = cleanEmails_([aRecCheck.adminEmail].concat(aRecCheck.ctvEmails || []));",
      "          if (aUser && aUser.email && allowedReviewers.indexOf(aUser.email.toLowerCase()) >= 0) allowFallback = true;",
      "        }",
      "        if (allowFallback && data.fallbackOrder && typeof data.fallbackOrder === 'object') {",
      "          var fbo = data.fallbackOrder;",
      "          aOrd = {",
      "            displayName: cleanLine_(fbo.displayName || 'Học viên', 80),",
      "            email: cleanLine_(fbo.email || '', 120),",
      "            product: cleanLine_(fbo.product || '', 40),",
      "            productLabel: cleanLine_(fbo.productLabel || fbo.product || 'Khóa học VIP', 80),",
      "            amount: Number(fbo.amount) || 0,",
      "            txCode: cleanLine_(fbo.txCode || '', 60)",
      "          };",
      "        }",
      "      }",
      "      if (!aOrd) return jsonOut_({ ok: false, error: 'Đơn chưa ở trạng thái đã duyệt trên Firestore' });",
      "      var aStEmail = cleanEmails_([aOrd.email])[0] || '';",
      "      if (!aStEmail) return jsonOut_({ ok: false, error: 'Đơn không có Gmail học viên hợp lệ' });",
      "      var aCache = CacheService.getScriptCache();",
      "      if (aCache.get('apv_' + aOrdReqId)) return jsonOut_({ ok: true, deduped: true, notifiedStudent: false, to: aStEmail });",
      "      if (!checkRateLimit_()) return jsonOut_({ ok: false, error: 'Vượt giới hạn gửi mail trong giờ' });",
      "      if (MailApp.getRemainingDailyQuota() < 1) return jsonOut_({ ok: false, error: 'Hết hạn mức Gmail miễn phí trong ngày' });",
      "      sendCourseUnlockedEmail_(aOrd);",
      "      aCache.put('apv_' + aOrdReqId, '1', 21600);",
      "      return jsonOut_({ ok: true, notifiedStudent: true, to: aStEmail, courseUrl: getCourseUrl_(aOrd.product), quotaLeft: MailApp.getRemainingDailyQuota() });",
      "    }",
      "",
      "    if (action === 'notify_course_unlocked') {",
      "      var ncAuth = verifyAdminKey_(data.adminKey);",
      "      if (!ncAuth.ok) return jsonOut_({ ok: false, error: ncAuth.error, locked: ncAuth.locked });",
      "      var uStEmail = cleanEmails_([data.studentEmail])[0] || '';",
      "      if (!uStEmail) return jsonOut_({ ok: false, error: 'Gmail học viên không hợp lệ' });",
      "      if (MailApp.getRemainingDailyQuota() < 1) return jsonOut_({ ok: false, error: 'Hết hạn mức Gmail miễn phí trong ngày' });",
      "      sendCourseUnlockedEmail_({",
      "        email: uStEmail,",
      "        displayName: data.displayName || 'Học viên',",
      "        product: data.product || '',",
      "        productLabel: data.productLabel || data.product || 'Khóa học VIP',",
      "        reason: data.reason || ''",
      "      });",
      "      return jsonOut_({ ok: true, notifiedStudent: true, to: uStEmail, courseUrl: getCourseUrl_(data.product), quotaLeft: MailApp.getRemainingDailyQuota() });",
      "    }",
      "",
      "    if (action === 'broadcast_students') {",
      "      var bcAuth = verifyAdminKey_(data.adminKey);",
      "      if (!bcAuth.ok) return jsonOut_({ ok: false, error: bcAuth.error, locked: bcAuth.locked });",
      "      var bcTitle = cleanLine_(data.title || '', 160);",
      "      var bcBody = String(data.body || '').trim().slice(0, 4000);",
      "      var bcBadge = cleanLine_(data.badgeLabel || 'MÔN MỚI & CẬP NHẬT', 60);",
      "      var bcCtaUrl = safeLmsUrl_(data.ctaUrl);",
      "      var bcCtaLbl = cleanLine_(data.ctaLabel || '🚀 Xem ngay trên LMS CỦA NDT', 60);",
      "      var bcTestOnly = Boolean(data.testOnly);",
      "      if (bcTitle.length < 3 || bcBody.length < 6) {",
      "        return jsonOut_({ ok: false, error: 'Tiêu đề hoặc nội dung thông báo quá ngắn.' });",
      "      }",
      "      var bcRec = getStoredRecipients_();",
      "      var bcQuota = MailApp.getRemainingDailyQuota();",
      "      var bcHtml = '<div style=\"font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:auto;padding:22px;background:#0F172A;color:#F8FAFC;border-radius:16px;\">' +",
      "        '<div style=\"font-size:12px;font-weight:800;letter-spacing:1px;color:#5EEAD4;\">LMS CỦA NDT · ' + esc_(bcBadge) + '</div>' +",
      "        '<h2 style=\"margin:8px 0 12px;color:#FDE047;\">' + esc_(bcTitle) + '</h2>' +",
      "        '<div style=\"color:#E2E8F0;font-size:14px;line-height:1.65;margin-bottom:18px;\">' + esc_(bcBody).replace(/\\r?\\n/g, '<br>') + '</div>' +",
      "        '<a href=\"' + esc_(bcCtaUrl) + '\" style=\"display:inline-block;padding:11px 18px;border-radius:10px;background:#14B8A6;color:#042F2E;font-weight:800;text-decoration:none;\">' + esc_(bcCtaLbl) + '</a>' +",
      "        '<p style=\"color:#64748B;font-size:11.5px;margin-top:18px;\">Email gửi riêng dạng BCC để bảo mật danh sách học viên. Hệ thống: https://lmsndt.ap.vn/</p></div>';",
      "      var bcPlain = 'LMS CUA NDT - ' + bcTitle + '\\n\\n' + bcBody + '\\n\\nXem ngay: ' + bcCtaUrl;",
      "      if (bcTestOnly) {",
      "        if (bcQuota < 1) return jsonOut_({ ok: false, error: 'Hết hạn mức Gmail miễn phí trong ngày.' });",
      "        MailApp.sendEmail({ to: bcRec.adminEmail, name: 'LMS CỦA NDT', subject: '[TEST · LMS CỦA NDT] ' + bcTitle, body: bcPlain, htmlBody: bcHtml });",
      "        return jsonOut_({ ok: true, testOnly: true, sentCount: 1, to: bcRec.adminEmail, quotaLeft: MailApp.getRemainingDailyQuota() });",
      "      }",
      "      var bcList = cleanEmails_(data.recipients || []).filter(function (x) { return x !== bcRec.adminEmail; });",
      "      if (!bcList.length) return jsonOut_({ ok: false, error: 'Không có Gmail học viên hợp lệ để gửi.' });",
      "      var maxCanSend = Math.max(0, Math.min(80, bcQuota - 10));",
      "      if (maxCanSend <= 0) {",
      "        return jsonOut_({ ok: false, error: 'Hạn mức Gmail hôm nay còn ' + bcQuota + ' lượt (giữ tối thiểu 10 lượt dự phòng cho duyệt đơn). Hãy gửi tiếp vào ngày mai.' });",
      "      }",
      "      var toSend = bcList.slice(0, maxCanSend);",
      "      var batchSize = 35;",
      "      var batchCount = 0;",
      "      for (var bi = 0; bi < toSend.length; bi += batchSize) {",
      "        var chunk = toSend.slice(bi, bi + batchSize);",
      "        MailApp.sendEmail({ to: bcRec.adminEmail, bcc: chunk.join(','), name: 'LMS CỦA NDT', subject: '[LMS CỦA NDT] ' + bcTitle, body: bcPlain, htmlBody: bcHtml });",
      "        batchCount++;",
      "      }",
      "      return jsonOut_({ ok: true, testOnly: false, sentCount: toSend.length, remainingCount: bcList.length - toSend.length, batches: batchCount, quotaLeft: MailApp.getRemainingDailyQuota() });",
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
    postAdminAction: postAdminAction,
    checkWebhookHealth: checkWebhookHealth,
    syncRecipients: syncRecipients,
    sendTestEmail: sendTestEmail,
    notifyOrderApproved: notifyOrderApproved,
    notifyCourseUnlocked: notifyCourseUnlocked,
    broadcastStudents: broadcastStudents,
    generateAppsScriptCode: generateAppsScriptCode
  };
})();
