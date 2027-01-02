/*
 * LMS Của NDT — Hub Combo & Group VIP Checkout Modal
 * Handles `combo_all_vip` (99.000đ) and `group_class_pack` (199.000đ).
 * Strict CSP: zero inline scripts, zero inline event handlers, XSS-escaped markup.
 */
(function () {
  "use strict";

  var OVERLAY_ID = "hcc-overlay";
  var STYLE_ID = "hcc-styles";

  var PRODUCTS = {
    combo_all_vip: {
      key: "combo_all_vip",
      icon: "👑",
      title: "Combo VIP Trọn Bộ (Toàn web)",
      productLabel: "Combo VIP Trọn Bộ (Toàn web)",
      txPrefix: "COMBOALL",
      defaultPrice: 99000,
      scopeKey: "all",
      isGroup: false,
      subtitle: "Mở khóa toàn bộ 18 học phần hiện có & mọi môn mới cập nhật vĩnh viễn."
    },
    group_class_pack: {
      key: "group_class_pack",
      icon: "👥",
      title: "Gói Nhóm 3–5 Bạn (VIP Toàn web)",
      productLabel: "Gói Nhóm 3–5 Bạn (VIP Toàn web)",
      txPrefix: "NHOMVIP",
      defaultPrice: 199000,
      scopeKey: "all",
      isGroup: true,
      subtitle: "Chỉ ~40k/người — mở VIP Full toàn web cho cả nhóm 3–5 bạn học chung."
    }
  };

  var DEFAULT_PAY_CFG = {
    payMethod: "momo",
    momoPhone: "0876526310",
    momoName: "NGUYEN DUC THINH",
    momoEnabled: true,
    bankId: "",
    bankName: "",
    accountNo: "",
    accountName: "",
    contactZalo: "0876526310"
  };

  var _payCfg = Object.assign({}, DEFAULT_PAY_CFG);
  var _activeCleanup = null;
  var _activeProofState = null;
  var _activeProductKey = "";
  var _activeDraw = null;
  var _configLoadedOnce = false;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatVnd(n) {
    return Math.round(Number(n) || 0).toLocaleString("vi-VN") + "đ";
  }

  function getAuth() {
    return window.KETAuth || null;
  }

  function isConfigured() {
    var a = getAuth();
    return Boolean(a && a.configured && a._fb && a._fb.fsMod && a._fb.db);
  }

  function getUser() {
    var a = getAuth();
    return (a && typeof a.getUser === "function") ? a.getUser() : null;
  }

  function getPrice(productKey) {
    var p = PRODUCTS[productKey];
    var fallback = p ? p.defaultPrice : 99000;
    if (window.LMSCoursePrices && typeof window.LMSCoursePrices.get === "function") {
      return window.LMSCoursePrices.get(productKey, fallback);
    }
    return fallback;
  }

  function getTxCode(prod) {
    var u = getUser();
    var suffix = (u && u.uid)
      ? String(u.uid).replace(/[^a-zA-Z0-9]/g, "").slice(0, 6).toUpperCase()
      : "GUEST";
    return prod.txPrefix + " " + (suffix || "GUEST");
  }

  function isSafeQrUrl(url) {
    return typeof url === "string" && /^https:\/\/img\.vietqr\.io\/image\/[A-Za-z0-9._-]+-compact2\.png(\?.*)?$/i.test(url);
  }

  function applyPaymentConfig(rawDoc) {
    if (!rawDoc || typeof rawDoc !== "object") return;
    if (window.KETProof && typeof window.KETProof.applyReceiveConfig === "function") {
      window.KETProof.applyReceiveConfig(_payCfg, rawDoc);
    } else {
      if (rawDoc.contactZalo !== undefined) _payCfg.contactZalo = String(rawDoc.contactZalo || "");
      if (rawDoc.momoPhone !== undefined) {
        var phone = String(rawDoc.momoPhone || "").replace(/\D+/g, "");
        if (phone.length >= 9 && phone.length <= 12) _payCfg.momoPhone = phone;
      }
      if (rawDoc.momoName !== undefined && String(rawDoc.momoName || "").trim()) {
        _payCfg.momoName = String(rawDoc.momoName).trim();
      }
      if (rawDoc.payMethod === "bank" || rawDoc.payMethod === "momo") {
        _payCfg.payMethod = rawDoc.payMethod;
      }
      if (rawDoc.bankId !== undefined) _payCfg.bankId = String(rawDoc.bankId || "").trim().toUpperCase();
      if (rawDoc.bankName !== undefined) _payCfg.bankName = String(rawDoc.bankName || "").trim();
      if (rawDoc.accountNo !== undefined) _payCfg.accountNo = String(rawDoc.accountNo || "").replace(/[^0-9A-Za-z]/g, "").slice(0, 30);
      if (rawDoc.accountName !== undefined) _payCfg.accountName = String(rawDoc.accountName || "").trim();
    }
    if (window.LMSCoursePrices && typeof window.LMSCoursePrices.applyPaymentConfig === "function") {
      window.LMSCoursePrices.applyPaymentConfig(rawDoc);
    }
    if (window.KETReferral && Array.isArray(rawDoc.referralCodes) && typeof window.KETReferral.setCodesFromConfig === "function") {
      window.KETReferral.setCodesFromConfig(rawDoc.referralCodes);
    }
    if (window.KETOrderNotify && typeof window.KETOrderNotify.setConfigFromPayment === "function") {
      window.KETOrderNotify.setConfigFromPayment(rawDoc);
    }
  }

  function hasBankCfg() {
    var id = String(_payCfg.bankId || "").trim().toUpperCase();
    var acc = String(_payCfg.accountNo || "").trim();
    if (!id || id === "MOMO" || !acc) return false;
    if (window.KETProof && typeof window.KETProof.isValidAccountNo === "function") {
      return window.KETProof.isValidAccountNo(acc, id);
    }
    return /^[0-9A-Za-z]{4,30}$/.test(acc);
  }

  function hasMomoCfg() {
    var p = String(_payCfg.momoPhone || "").replace(/\D+/g, "");
    return p.length >= 9 && p.length <= 12;
  }

  function getReceiveConfigForMethod(method) {
    var cfgCopy = Object.assign({}, _payCfg);
    if (method === "bank" && hasBankCfg()) cfgCopy.payMethod = "bank";
    else if (method === "momo" && hasMomoCfg()) cfgCopy.payMethod = "momo";

    if (window.KETProof && typeof window.KETProof.normalizeReceiveConfig === "function") {
      return window.KETProof.normalizeReceiveConfig(cfgCopy);
    }
    return {
      method: "momo",
      isBank: false,
      bankId: "MOMO",
      bankName: "Ví điện tử MoMo",
      accountNo: cfgCopy.momoPhone,
      accountName: cfgCopy.momoName,
      badgeClass: "kp-momo-badge",
      badgeText: "MoMo",
      methodText: "Ví điện tử MoMo",
      accountLabel: "SĐT MoMo",
      holderLabel: "Chủ ví MoMo",
      scanHint: "Quét mã bằng ứng dụng Ví MoMo",
      kickerSuffix: "VÍ MOMO TỰ ĐỘNG",
      noteLabel: "Ghi chú chuyển tiền (tùy chọn):",
      notePlaceholder: "VD: Tên người chuyển, giờ chuyển",
      submitVerb: "chuyển khoản",
      orderTag: "momo"
    };
  }

  function buildQrUrl(method, amount, txCode) {
    var cfgCopy = Object.assign({}, _payCfg);
    if (method === "bank" && hasBankCfg()) cfgCopy.payMethod = "bank";
    else if (method === "momo" && hasMomoCfg()) cfgCopy.payMethod = "momo";

    var url = "";
    if (window.KETProof && typeof window.KETProof.buildReceiveQrUrl === "function") {
      url = window.KETProof.buildReceiveQrUrl(cfgCopy, amount, txCode);
    } else if (window.KETProof && typeof window.KETProof.buildMomoQrUrl === "function") {
      url = window.KETProof.buildMomoQrUrl(cfgCopy, amount, txCode);
    } else {
      var phone = String(cfgCopy.momoPhone || "").replace(/\D+/g, "");
      if (phone.length >= 9 && phone.length <= 12) {
        url = "https://img.vietqr.io/image/MOMO-" + encodeURIComponent(phone) +
          "-compact2.png?amount=" + encodeURIComponent(String(amount)) +
          "&addInfo=" + encodeURIComponent(txCode) +
          (cfgCopy.momoName ? "&accountName=" + encodeURIComponent(cfgCopy.momoName) : "");
      }
    }
    return isSafeQrUrl(url) ? url : "";
  }

  function loadPaymentConfig(force) {
    var a = getAuth();
    if (!a || !a.configured || typeof a.getPaymentConfig !== "function") {
      return Promise.resolve(_payCfg);
    }
    if (_configLoadedOnce && !force) {
      return Promise.resolve(_payCfg);
    }
    return Promise.resolve(a.getPaymentConfig({ force: Boolean(force) }))
      .then(function (res) {
        if (res && res.exists && res.data) {
          applyPaymentConfig(res.data);
          _configLoadedOnce = true;
        }
        return _payCfg;
      })
      .catch(function () {
        return _payCfg;
      });
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = [
      "#" + OVERLAY_ID + "{position:fixed;inset:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;padding:0.75rem;background:rgba(20,10,14,0.68);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);overflow-y:auto;box-sizing:border-box;}",
      "#" + OVERLAY_ID + " *{box-sizing:border-box;}",
      ".hcc-card{width:100%;max-width:600px;max-height:92vh;overflow-y:auto;overflow-x:hidden;background:var(--surface,#FFFFFF);color:var(--ink,#1B1214);border:1px solid var(--line-strong,#D8C7C4);border-radius:20px;padding:1.15rem 1.2rem 1.25rem;box-shadow:var(--shadow-lg,0 22px 54px rgba(122,20,34,0.18));font-family:var(--ff-body,'Plus Jakarta Sans','Be Vietnam Pro',system-ui,sans-serif);}",
      ".hcc-head{display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;padding-bottom:0.8rem;border-bottom:1px solid var(--line,#EAE0DE);margin-bottom:0.8rem;}",
      ".hcc-kicker{display:inline-block;font-size:0.68rem;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:var(--brand,#9B1C2C);margin-bottom:0.2rem;}",
      ":root[data-theme='dark'] .hcc-kicker{color:var(--brand-ink-dark,#FECDD3);}",
      ".hcc-title{font-family:var(--ff-display,'Bricolage Grotesque','Be Vietnam Pro',system-ui,sans-serif);font-size:1.22rem;font-weight:800;line-height:1.2;color:var(--ink,#1B1214);margin:0;overflow-wrap:anywhere;}",
      ".hcc-sub{font-size:0.83rem;color:var(--ink-soft,#463539);line-height:1.45;margin:0 0 0.75rem;}",
      ".hcc-close{flex-shrink:0;width:34px;height:34px;border-radius:10px;border:1px solid var(--line-strong,#D8C7C4);background:var(--surface-soft,#FFFDFC);color:var(--ink,#1B1214);font-size:0.95rem;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;}",
      ".hcc-close:hover{border-color:var(--brand-2,#C92A3E);background:var(--brand-soft,#FDF0F2);}",
      ".hcc-banner{padding:0.62rem 0.78rem;border-radius:12px;font-size:0.8rem;line-height:1.45;margin-bottom:0.7rem;border:1px solid var(--line,#EAE0DE);background:var(--surface-soft,#FFFDFC);color:var(--ink-soft,#463539);overflow-wrap:anywhere;}",
      ".hcc-banner.warn{background:#FEF6E6;border-color:#D49B2A;color:#6E4306;}",
      ":root[data-theme='dark'] .hcc-banner.warn{background:#342614;border-color:#B47B2B;color:#FDE68A;}",
      ".hcc-banner.info{background:var(--brand-soft,#FDF0F2);border-color:var(--brand-border,#F26678);color:var(--brand,#9B1C2C);}",
      ":root[data-theme='dark'] .hcc-banner.info{background:#351B22;border-color:#FB7185;color:#FECDD3;}",
      ".hcc-banner.ok{background:#ECFDF5;border-color:#10B981;color:#065F46;}",
      ":root[data-theme='dark'] .hcc-banner.ok{background:#112A24;border-color:#34D399;color:#A7F3D0;}",
      ".hcc-banner.err{background:#FEF2F2;border-color:#EF4444;color:#991B1B;}",
      ":root[data-theme='dark'] .hcc-banner.err{background:#3A1D20;border-color:#F87171;color:#FECACA;}",
      ".hcc-auth-actions{display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.5rem;}",
      ".hcc-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.45rem;margin:0 0 0.75rem;}",
      ".hcc-tab{min-height:38px;padding:0.45rem 0.65rem;border-radius:11px;border:1.5px solid var(--line-strong,#D8C7C4);background:var(--surface-soft,#FFFDFC);color:var(--ink-soft,#463539);font-family:inherit;font-size:0.8rem;font-weight:700;cursor:pointer;text-align:center;transition:border-color 0.14s ease,background 0.14s ease,color 0.14s ease;}",
      ".hcc-tab:hover{border-color:var(--brand-2,#C92A3E);background:var(--brand-soft,#FDF0F2);}",
      ".hcc-tab.active{background:var(--brand,#9B1C2C);border-color:var(--brand,#9B1C2C);color:#FFFFFF;}",
      ":root[data-theme='dark'] .hcc-tab.active{background:var(--brand-cta-a,#D42C44);border-color:var(--brand-2,#FB7185);color:#FFFFFF;}",
      ".hcc-ref-box{margin-bottom:0.75rem;padding:0.68rem 0.78rem;border-radius:13px;background:var(--surface-soft,#FFFDFC);border:1px solid var(--line,#EAE0DE);}",
      ".hcc-ref-box label{display:block;font-size:0.78rem;font-weight:700;color:var(--ink,#1B1214);margin-bottom:0.38rem;}",
      ".hcc-ref-row{display:flex;gap:0.45rem;flex-wrap:wrap;}",
      ".hcc-input,.hcc-textarea{width:100%;min-width:0;border-radius:10px;border:1px solid var(--line-strong,#D8C7C4);background:var(--surface,#FFFFFF);color:var(--ink,#1B1214);font-family:inherit;font-size:0.84rem;padding:0.5rem 0.72rem;outline:none;}",
      ".hcc-ref-row .hcc-input{flex:1 1 160px;}",
      ".hcc-input:focus,.hcc-textarea:focus{border-color:var(--brand-2,#C92A3E);box-shadow:0 0 0 3px var(--brand-ring,rgba(155,28,44,0.18));}",
      ".hcc-textarea{resize:vertical;min-height:66px;line-height:1.45;}",
      ".hcc-qr-grid{display:grid;grid-template-columns:196px minmax(0,1fr);gap:0.85rem;align-items:start;margin-bottom:0.85rem;}",
      ".hcc-qr-box{display:flex;flex-direction:column;align-items:center;gap:0.38rem;padding:0.55rem;border-radius:14px;background:#FFFFFF;border:1px solid var(--line,#EAE0DE);text-align:center;}",
      ".hcc-qr-box img{width:100%;max-width:184px;height:auto;border-radius:8px;display:block;}",
      ".hcc-qr-box small{font-size:0.72rem;color:#52525B;line-height:1.3;}",
      ".hcc-info{display:flex;flex-direction:column;gap:0.45rem;min-width:0;}",
      ".hcc-row{display:flex;align-items:center;justify-content:space-between;gap:0.45rem;flex-wrap:wrap;padding:0.48rem 0.62rem;border-radius:10px;background:var(--surface-soft,#FFFDFC);border:1px solid var(--line,#EAE0DE);min-width:0;}",
      ".hcc-row-lbl{font-size:0.73rem;color:var(--muted,#725D62);font-weight:600;flex-shrink:0;}",
      ".hcc-row-val{font-size:0.82rem;font-weight:800;color:var(--ink,#1B1214);overflow-wrap:anywhere;flex:1 1 auto;min-width:0;}",
      ".hcc-mono{font-family:var(--ff-mono,ui-monospace,Consolas,monospace);letter-spacing:0.01em;}",
      ".hcc-price{color:var(--brand,#9B1C2C);font-size:0.96rem;}",
      ":root[data-theme='dark'] .hcc-price{color:var(--brand-ink-dark,#FECDD3);}",
      ".hcc-disc-pill{display:inline-block;padding:1px 6px;border-radius:999px;font-size:0.7rem;font-weight:800;background:#10B981;color:#FFFFFF;margin-left:4px;}",
      ".hcc-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:36px;padding:0.42rem 0.78rem;border-radius:10px;border:1px solid var(--line-strong,#D8C7C4);background:var(--surface-soft,#FFFDFC);color:var(--ink,#1B1214);font-family:inherit;font-size:0.8rem;font-weight:700;cursor:pointer;text-decoration:none;transition:transform 0.12s ease,background 0.14s ease,border-color 0.14s ease;}",
      ".hcc-btn:hover:not(:disabled){border-color:var(--brand-2,#C92A3E);background:var(--brand-soft,#FDF0F2);}",
      ".hcc-btn:disabled{opacity:0.6;cursor:not-allowed;}",
      ".hcc-btn.sm{min-height:28px;padding:0.24rem 0.56rem;font-size:0.73rem;border-radius:8px;}",
      ".hcc-btn.primary{background:linear-gradient(180deg,var(--brand-cta-a,#B32033),var(--brand-cta-b,#831624));border-color:var(--brand-hover,var(--brand-deep,#7A1422));color:#FFFFFF;}",
      ".hcc-btn.primary:hover:not(:disabled){background:var(--brand-hover,var(--brand-deep,#7A1422));transform:translateY(-1px);}",
      ":root[data-theme='dark'] .hcc-btn.primary{background:linear-gradient(180deg,var(--brand-cta-a,#D42C44),var(--brand-cta-b,#AF1C31));border-color:var(--brand-2,#FB7185);color:#FFFFFF;}",
      ".hcc-field{margin-bottom:0.7rem;}",
      ".hcc-field label{display:block;font-size:0.79rem;font-weight:700;color:var(--ink,#1B1214);margin-bottom:0.32rem;}",
      ".hcc-field-hint{display:block;font-size:0.73rem;color:var(--muted,#725D62);margin-top:0.24rem;line-height:1.35;}",
      ".hcc-actions{display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.75rem;}",
      ".hcc-actions .hcc-btn.primary{flex:1 1 220px;min-height:42px;font-size:0.86rem;}",
      ".hcc-zalo{display:block;margin-top:0.6rem;font-size:0.75rem;color:var(--muted,#725D62);text-align:center;line-height:1.4;}",
      ".hcc-zalo strong{color:var(--ink,#1B1214);}",
      "#" + OVERLAY_ID + " .kp-label{color:var(--ink,#1B1214);}",
      "#" + OVERLAY_ID + " .kp-req{background:var(--brand-soft,#FDF0F2);border-color:var(--brand-border,#F26678);color:var(--brand,#9B1C2C);}",
      ":root[data-theme='dark'] #" + OVERLAY_ID + " .kp-req{background:#351B22;border-color:#FB7185;color:#FECDD3;}",
      "#" + OVERLAY_ID + " .kp-drop{background:var(--surface-soft,#FFFDFC);border-color:var(--brand-border,#F26678);color:var(--ink-soft,#463539);}",
      "#" + OVERLAY_ID + " .kp-drop:hover,#" + OVERLAY_ID + " .kp-drop.drag{background:var(--brand-soft,#FDF0F2);border-color:var(--brand,#9B1C2C);}",
      "#" + OVERLAY_ID + " .kp-drop-main{color:var(--ink,#1B1214);}",
      "#" + OVERLAY_ID + " .kp-drop-sub{color:var(--muted,#725D62);}",
      "#" + OVERLAY_ID + " .kp-preview{background:#ECFDF5;border-color:#10B981;}",
      ":root[data-theme='dark'] #" + OVERLAY_ID + " .kp-preview{background:rgba(20,83,45,0.28);border-color:#34D399;}",
      "#" + OVERLAY_ID + " .kp-preview-meta{color:#065F46;}",
      ":root[data-theme='dark'] #" + OVERLAY_ID + " .kp-preview-meta{color:#86EFAC;}",
      "#" + OVERLAY_ID + " .kp-btn{background:var(--surface,#FFFFFF);color:var(--ink,#1B1214);border-color:var(--line-strong,#D8C7C4);}",
      "#" + OVERLAY_ID + " .kp-err-txt{color:#B91C1C;}",
      ":root[data-theme='dark'] #" + OVERLAY_ID + " .kp-err-txt{color:#FCA5A5;}",
      "#" + OVERLAY_ID + " .kp-busy-txt{color:var(--brand,#9B1C2C);}",
      ":root[data-theme='dark'] #" + OVERLAY_ID + " .kp-busy-txt{color:var(--brand-ink-dark,#FECDD3);}",
      "@media (max-width:600px){#" + OVERLAY_ID + "{padding:0.45rem;align-items:flex-start;}.hcc-card{padding:0.95rem 0.88rem 1.05rem;border-radius:16px;margin:auto 0;max-height:94vh;}.hcc-title{font-size:1.08rem;}.hcc-qr-grid{grid-template-columns:1fr;gap:0.68rem;}.hcc-qr-box{max-width:210px;width:100%;margin:0 auto;}.hcc-actions .hcc-btn{width:100%;}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function copyText(text, btn) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        var prev = btn.textContent;
        btn.textContent = "Đã copy!";
        setTimeout(function () { btn.textContent = prev; }, 1200);
      }).catch(function () {});
    }
  }

  function close() {
    if (_activeProofState && typeof _activeProofState._cleanupPaste === "function") {
      _activeProofState._cleanupPaste();
      _activeProofState._cleanupPaste = null;
    }
    _activeProofState = null;
    if (_activeCleanup) {
      _activeCleanup();
      _activeCleanup = null;
    }
    _activeProductKey = "";
    _activeDraw = null;
    var el = document.getElementById(OVERLAY_ID);
    if (el) el.remove();
  }

  function open(productKey) {
    var prod = PRODUCTS[productKey];
    if (!prod) return;
    injectStyles();
    close();
    _activeProductKey = productKey;

    var overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", prod.title);
    overlay.setAttribute("data-allow-select", "1");
    document.body.appendChild(overlay);

    var draftNote = "";
    var draftGroupEmails = "";
    var refMsgText = "";
    var refMsgKind = "";
    var submitDone = false;
    var submitDoneMsg = "";
    var selectedMethod = hasBankCfg() && _payCfg.payMethod === "bank" ? "bank" : "momo";
    var proofState = { dataUrl: "", width: 0, height: 0, sizeKb: 0, error: "", busy: false, _cleanupPaste: null };
    _activeProofState = proofState;

    function resolveActiveMethod() {
      var canBank = hasBankCfg();
      var canMomo = hasMomoCfg();
      if (selectedMethod === "bank" && canBank) return "bank";
      if (selectedMethod === "momo" && canMomo) return "momo";
      if (canBank && _payCfg.payMethod === "bank") return "bank";
      if (canMomo) return "momo";
      return canBank ? "bank" : "momo";
    }

    function draw() {
      var configured = isConfigured();
      var authApi = getAuth();
      var user = getUser();
      var activeMethod = resolveActiveMethod();
      var rc = getReceiveConfigForMethod(activeMethod);
      var curPrice = getPrice(prod.key);
      var refApi = window.KETReferral || null;
      var priceInfo = (refApi && typeof refApi.getPriceInfo === "function")
        ? refApi.getPriceInfo(curPrice, prod.scopeKey)
        : { originalAmount: curPrice, finalAmount: curPrice, savedAmount: 0, discountPct: 0, code: "", applied: false };
      var finalAmount = priceInfo.finalAmount;
      var refObj = (refApi && typeof refApi.getActiveCodeObj === "function") ? refApi.getActiveCodeObj() : null;
      var activeCode = (refObj && refApi && typeof refApi.matchesScope === "function" && refApi.matchesScope(refObj, prod.scopeKey))
        ? String(refObj.code || "")
        : "";
      var baseTxCode = getTxCode(prod);
      var displayTxCode = activeCode ? (baseTxCode + " " + activeCode) : baseTxCode;
      var qrUrl = buildQrUrl(activeMethod, finalAmount, displayTxCode);

      var contactEmail = (user && authApi && typeof authApi.getContactEmail === "function")
        ? authApi.getContactEmail(user)
        : (user && user.email ? String(user.email) : "");
      var isSynthNick = /@nick\.lmsndt\.local$/i.test(contactEmail);
      var needsGmailLink = Boolean(configured && user && (
        isSynthNick ||
        !contactEmail ||
        (authApi && typeof authApi.hasLinkedGmail === "function" && !authApi.hasLinkedGmail(user))
      ));

      var authBannerHtml = "";
      if (!configured) {
        authBannerHtml =
          '<div class="hcc-banner info">Chế độ xem trước offline (chưa kết nối Firebase) — bạn vẫn có thể thử giao diện, nhập mã và gửi duyệt mô phỏng.</div>';
      } else if (!user) {
        authBannerHtml =
          '<div class="hcc-banner warn">' +
            '⚠ Hãy đăng nhập trước để gắn quyền mở khóa VIP đúng tài khoản của bạn. Bạn vẫn xem trước giá và mã QR bình thường.' +
            '<div class="hcc-auth-actions">' +
              '<button type="button" class="hcc-btn sm primary" id="hcc-btn-google">Đăng nhập Google</button>' +
              '<button type="button" class="hcc-btn sm" id="hcc-btn-login-gate">Đăng nhập / Tạo Nick</button>' +
            '</div>' +
          '</div>';
      } else if (needsGmailLink) {
        authBannerHtml =
          '<div class="hcc-banner warn">' +
            '📧 Tài khoản Nick cần liên kết Gmail thật trước khi gửi duyệt để nhận xác nhận mở khóa VIP.' +
            '<div class="hcc-auth-actions">' +
              '<button type="button" class="hcc-btn sm primary" id="hcc-btn-link-gmail">Liên kết Gmail</button>' +
            '</div>' +
          '</div>';
      }

      var tabsHtml = "";
      if (window.KETProof && typeof window.KETProof.renderPayMethodTabs === "function") {
        tabsHtml = window.KETProof.renderPayMethodTabs(activeMethod) || "";
      }
      if (!tabsHtml && hasBankCfg() && hasMomoCfg()) {
        tabsHtml =
          '<div class="hcc-tabs" role="tablist" aria-label="Chọn phương thức thanh toán">' +
            '<button type="button" class="hcc-tab' + (activeMethod === "bank" ? " active" : "") + '" data-hcc-method="bank" role="tab" aria-selected="' + (activeMethod === "bank" ? "true" : "false") + '">🏦 VietQR ' + esc(_payCfg.bankName || _payCfg.bankId) + '</button>' +
            '<button type="button" class="hcc-tab' + (activeMethod === "momo" ? " active" : "") + '" data-hcc-method="momo" role="tab" aria-selected="' + (activeMethod === "momo" ? "true" : "false") + '">📱 Ví MoMo</button>' +
          '</div>';
      }

      var refBannerText = refMsgText;
      var refBannerKind = refMsgKind;
      if (!refBannerText && activeCode && refObj) {
        refBannerText = refObj.type === "discount"
          ? ("✓ Đang áp dụng mã " + activeCode + " (giảm " + (Number(refObj.discountPct) || 0) + "%).")
          : ("✓ Đang áp dụng mã giới thiệu " + activeCode + ".");
        refBannerKind = "ok";
      }

      var refBoxHtml = refApi
        ? ('<div class="hcc-ref-box">' +
            '<label for="hcc-ref-input">🎟 Mã giảm giá / mã giới thiệu CTV (nếu có)</label>' +
            '<div class="hcc-ref-row">' +
              '<input type="text" id="hcc-ref-input" class="hcc-input" maxlength="32" value="' + esc(activeCode) + '" placeholder="Nhập mã..." />' +
              '<button type="button" class="hcc-btn sm primary" id="hcc-ref-apply">Áp dụng</button>' +
              (activeCode ? '<button type="button" class="hcc-btn sm" id="hcc-ref-clear">Xóa mã</button>' : '') +
            '</div>' +
            (refBannerText ? '<div class="hcc-banner ' + esc(refBannerKind) + '" style="margin:0.45rem 0 0;">' + esc(refBannerText) + '</div>' : '') +
          '</div>')
        : "";

      var priceHtml = priceInfo.applied
        ? ('<s style="opacity:.58;font-weight:500;margin-right:5px;">' + esc(formatVnd(priceInfo.originalAmount)) + '</s>' +
            esc(formatVnd(finalAmount)) +
            '<span class="hcc-disc-pill">-' + esc(priceInfo.discountPct) + '%</span>')
        : esc(formatVnd(finalAmount));

      var groupFieldHtml = prod.isGroup
        ? ('<div class="hcc-field">' +
            '<label for="hcc-group-emails">👥 Gmail các bạn trong nhóm (2–4 Gmail)</label>' +
            '<textarea id="hcc-group-emails" class="hcc-textarea" maxlength="160" placeholder="VD: ban1@gmail.com, ban2@gmail.com, ban3@gmail.com">' + esc(draftGroupEmails) + '</textarea>' +
            '<small class="hcc-field-hint">Tài khoản đang đăng nhập mặc định là nhóm trưởng. Ghi thêm 2–4 Gmail bạn học cùng để Admin mở VIP Full cho cả nhóm.</small>' +
          '</div>')
        : "";

      var qrHtml = qrUrl
        ? ('<img src="' + esc(qrUrl) + '" alt="Mã QR ' + esc(rc.bankName) + ' ' + esc(formatVnd(finalAmount)) + '" width="184" height="212" />')
        : '<div style="padding:1.2rem 0.5rem;font-size:0.78rem;color:#52525B;">Chưa tạo được mã QR. Vui lòng chuyển theo thông tin bên cạnh.</div>';

      var doneBannerHtml = submitDone
        ? ('<div class="hcc-banner ok">' + esc(submitDoneMsg) + '</div>')
        : "";

      overlay.innerHTML =
        '<div class="hcc-card">' +
          '<div class="hcc-head">' +
            '<div>' +
              '<span class="hcc-kicker">MỞ KHÓA VIP TOÀN WEB · ' + esc(rc.kickerSuffix) + '</span>' +
              '<h2 class="hcc-title">' + esc(prod.icon) + ' ' + esc(prod.title) + '</h2>' +
            '</div>' +
            '<button type="button" class="hcc-close" id="hcc-close" aria-label="Đóng">✕</button>' +
          '</div>' +
          '<p class="hcc-sub">' + esc(prod.subtitle) + '</p>' +
          authBannerHtml +
          doneBannerHtml +
          tabsHtml +
          refBoxHtml +
          '<div class="hcc-qr-grid">' +
            '<div class="hcc-qr-box">' + qrHtml + '<small>' + esc(rc.scanHint) + '</small></div>' +
            '<div class="hcc-info">' +
              '<div class="hcc-row"><span class="hcc-row-lbl">Thanh toán</span><span class="hcc-row-val">' + esc(rc.methodText) + '</span></div>' +
              '<div class="hcc-row"><span class="hcc-row-lbl">' + esc(rc.accountLabel) + '</span><span class="hcc-row-val hcc-mono" data-allow-select>' + esc(rc.accountNo) + '</span><button type="button" class="hcc-btn sm" data-hcc-copy="' + esc(rc.accountNo) + '">Copy</button></div>' +
              (rc.accountName ? '<div class="hcc-row"><span class="hcc-row-lbl">' + esc(rc.holderLabel) + '</span><span class="hcc-row-val">' + esc(rc.accountName) + '</span></div>' : '') +
              '<div class="hcc-row"><span class="hcc-row-lbl">Số tiền</span><span class="hcc-row-val hcc-price">' + priceHtml + '</span><button type="button" class="hcc-btn sm" data-hcc-copy="' + esc(String(finalAmount)) + '">Copy</button></div>' +
              '<div class="hcc-row"><span class="hcc-row-lbl">Nội dung CK</span><span class="hcc-row-val hcc-mono" data-allow-select>' + esc(displayTxCode) + '</span><button type="button" class="hcc-btn sm" data-hcc-copy="' + esc(displayTxCode) + '">Copy</button></div>' +
            '</div>' +
          '</div>' +
          groupFieldHtml +
          '<div id="hcc-proof-slot"></div>' +
          '<div class="hcc-field">' +
            '<label for="hcc-note">' + esc(rc.noteLabel) + '</label>' +
            '<input type="text" id="hcc-note" class="hcc-input" maxlength="160" value="' + esc(draftNote) + '" placeholder="' + esc(rc.notePlaceholder) + '" />' +
          '</div>' +
          '<div id="hcc-feedback"></div>' +
          '<div class="hcc-actions">' +
            '<button type="button" class="hcc-btn primary" id="hcc-submit"' + (submitDone ? ' disabled' : '') + '>' +
              (submitDone ? '✓ Đã gửi yêu cầu duyệt' : ('✅ Tôi đã chuyển ' + esc(formatVnd(finalAmount)) + ' — Gửi duyệt')) +
            '</button>' +
          '</div>' +
          '<small class="hcc-zalo">Hỗ trợ duyệt nhanh Zalo Nguyễn Đức Thịnh: <strong>' + esc(_payCfg.contactZalo || "0876526310") + '</strong></small>' +
        '</div>';

      var closeBtn = overlay.querySelector("#hcc-close");
      if (closeBtn) closeBtn.addEventListener("click", close);

      var btnGoogle = overlay.querySelector("#hcc-btn-google");
      if (btnGoogle) {
        btnGoogle.addEventListener("click", function () {
          var a = getAuth();
          if (a && typeof a.signIn === "function") {
            btnGoogle.disabled = true;
            Promise.resolve(a.signIn()).then(function () {
              if (document.getElementById(OVERLAY_ID)) draw();
            }).catch(function () {
              btnGoogle.disabled = false;
            });
          }
        });
      }

      var btnGate = overlay.querySelector("#hcc-btn-login-gate");
      if (btnGate) {
        btnGate.addEventListener("click", function () {
          var a = getAuth();
          if (a && typeof a.openLoginGate === "function") {
            a.openLoginGate({ allowClose: true, mode: "voluntary" });
          } else if (a && typeof a.signIn === "function") {
            a.signIn();
          }
        });
      }

      var btnLink = overlay.querySelector("#hcc-btn-link-gmail");
      if (btnLink) {
        btnLink.addEventListener("click", function () {
          var a = getAuth();
          if (a && typeof a.linkGoogleAccount === "function") {
            btnLink.disabled = true;
            Promise.resolve(a.linkGoogleAccount()).then(function () {
              if (document.getElementById(OVERLAY_ID)) draw();
            }).catch(function () {
              btnLink.disabled = false;
            });
          }
        });
      }

      overlay.querySelectorAll("[data-hcc-method]").forEach(function (tab) {
        tab.addEventListener("click", function () {
          selectedMethod = tab.getAttribute("data-hcc-method") || "momo";
          draw();
        });
      });

      overlay.querySelectorAll("[data-hcc-copy]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          copyText(btn.getAttribute("data-hcc-copy"), btn);
        });
      });

      var refInput = overlay.querySelector("#hcc-ref-input");
      var refApply = overlay.querySelector("#hcc-ref-apply");
      var refClear = overlay.querySelector("#hcc-ref-clear");
      if (refApply && refInput && refApi) {
        refApply.addEventListener("click", function () {
          var res = refApi.applyCode(refInput.value, prod.scopeKey);
          refMsgText = res && res.message ? res.message : "";
          refMsgKind = res && res.ok ? "ok" : "err";
          draw();
        });
      }
      if (refClear && refApi) {
        refClear.addEventListener("click", function () {
          refApi.clearCode();
          refMsgText = "";
          refMsgKind = "";
          draw();
        });
      }

      var groupTa = overlay.querySelector("#hcc-group-emails");
      if (groupTa) {
        groupTa.addEventListener("input", function () { draftGroupEmails = this.value; });
      }
      var noteEl = overlay.querySelector("#hcc-note");
      if (noteEl) {
        noteEl.addEventListener("input", function () { draftNote = this.value; });
      }

      var fbBox = overlay.querySelector("#hcc-feedback");
      function setFeedback(kind, msg) {
        if (!fbBox) return;
        fbBox.className = "hcc-banner " + kind;
        fbBox.textContent = msg;
      }

      var proofSlot = overlay.querySelector("#hcc-proof-slot");
      if (window.KETProof && proofSlot && typeof window.KETProof.mountUploader === "function") {
        window.KETProof.mountUploader(proofSlot, proofState, {
          idPrefix: "hcc_" + prod.key,
          isBank: rc.isBank,
          bankName: rc.bankName,
          pasteTarget: overlay,
          onChange: function (st) {
            if (st && st.dataUrl && fbBox && fbBox.className.indexOf("warn") >= 0) {
              fbBox.className = "";
              fbBox.textContent = "";
            }
          }
        });
      } else if (proofSlot) {
        proofSlot.innerHTML = '<div class="hcc-banner warn">Không tải được mô-đun đính kèm ảnh minh chứng. Vui lòng tải lại trang.</div>';
      }

      var submitBtn = overlay.querySelector("#hcc-submit");
      if (submitBtn) {
        submitBtn.addEventListener("click", async function () {
          if (prod.isGroup && !String(draftGroupEmails || "").trim()) {
            setFeedback("warn", "⚠ Vui lòng nhập Gmail của các bạn trong nhóm (2–4 Gmail) để Admin mở VIP Full cho cả nhóm.");
            if (groupTa) groupTa.focus();
            return;
          }

          if (!window.KETProof || !window.KETProof.isSafeDataUrl(proofState.dataUrl)) {
            if (window.KETProof && proofSlot && typeof window.KETProof.highlightError === "function") {
              window.KETProof.highlightError(proofSlot, "Bạn bắt buộc phải tải ảnh minh chứng chuyển khoản trước khi gửi duyệt.");
            }
            setFeedback("warn", "⚠ Vui lòng đính kèm ảnh chụp bill chuyển khoản trước khi gửi duyệt.");
            return;
          }

          var rawGroup = prod.isGroup ? String(draftGroupEmails || "").trim() : "";
          var rawNote = String(draftNote || "").trim();
          var combinedRaw = rawGroup
            ? ("Nhóm: " + rawGroup + (rawNote ? " | " + rawNote : ""))
            : rawNote;
          var finalNote = (window.KETProof && typeof window.KETProof.formatOrderNote === "function")
            ? window.KETProof.formatOrderNote(combinedRaw, rc.orderTag)
            : ("[" + (rc.isBank ? rc.bankId : "MoMo") + "] " + combinedRaw);
          finalNote = String(finalNote || "").trim().slice(0, 200);

          var submitCode = activeCode;
          var submitTxCode = displayTxCode;
          if (!submitCode && refInput && refInput.value.trim() && refApi && typeof refApi.findCodeObj === "function") {
            var typedObj = refApi.findCodeObj(refInput.value);
            if (typedObj && typedObj.active !== false && typedObj.type === "track" && refApi.matchesScope(typedObj, prod.scopeKey)) {
              refApi.applyCode(typedObj.code, prod.scopeKey);
              submitCode = String(typedObj.code || "");
              submitTxCode = baseTxCode + " " + submitCode;
            }
          }

          if (!configured) {
            submitDone = true;
            submitDoneMsg = "✓ [Xem trước offline] Đã mô phỏng gửi duyệt đơn " + prod.productLabel +
              " (" + formatVnd(finalAmount) + " · " + submitTxCode + ")." +
              (rawGroup ? (" Nhóm: " + rawGroup) : "");
            draw();
            return;
          }

          if (!user) {
            setFeedback("warn", "⚠ Vui lòng đăng nhập tài khoản trước khi gửi yêu cầu duyệt thanh toán.");
            return;
          }

          if (needsGmailLink) {
            setFeedback("warn", "⚠ Vui lòng liên kết Gmail thật để nhận thông báo xác nhận khi đơn VIP được duyệt.");
            return;
          }

          if (window.LMSDosGuard && typeof window.LMSDosGuard.checkActionCooldown === "function") {
            var cd = window.LMSDosGuard.checkActionCooldown("payment_submit", 45000);
            if (!cd.ok) {
              setFeedback("warn", "Bạn gửi hơi nhanh. Vui lòng thử lại sau " + cd.retryAfterSec + " giây.");
              return;
            }
          }

          submitBtn.disabled = true;
          submitBtn.textContent = "Đang gửi duyệt...";
          try {
            var fs = authApi._fb.fsMod;
            var db = authApi._fb.db;
            var effProf = (typeof authApi.getEffectiveProfile === "function") ? authApi.getEffectiveProfile(user) : null;
            var payload = {
              uid: user.uid,
              email: contactEmail,
              displayName: (effProf && effProf.displayName) || user.displayName || (contactEmail ? contactEmail.split("@")[0] : "Học viên"),
              amount: Number(finalAmount) || curPrice,
              txCode: submitTxCode,
              referralCode: String(submitCode || ""),
              product: prod.key,
              productLabel: prod.productLabel,
              note: finalNote,
              proofImage: proofState.dataUrl,
              proofMeta: {
                width: Number(proofState.width) || 0,
                height: Number(proofState.height) || 0,
                sizeKb: Number(proofState.sizeKb) || 0
              },
              status: "pending",
              createdAt: fs.serverTimestamp()
            };
            var ref = await fs.addDoc(fs.collection(db, "payment_requests"), payload);
            if (window.KETOrderNotify && typeof window.KETOrderNotify.notifyNewOrder === "function") {
              window.KETOrderNotify.notifyNewOrder({
                reqId: ref.id,
                displayName: payload.displayName,
                email: payload.email,
                product: payload.product,
                productLabel: payload.productLabel,
                amount: payload.amount,
                txCode: payload.txCode,
                referralCode: payload.referralCode,
                note: payload.note,
                proofImage: payload.proofImage
              }).catch(function () {});
            }
            if (typeof authApi.invalidateCache === "function") {
              authApi.invalidateCache("entitlement");
            }
            submitDone = true;
            submitDoneMsg = "✓ Đã gửi yêu cầu duyệt (" + submitTxCode + " · " + formatVnd(finalAmount) + ")! Admin sẽ kiểm tra và mở khóa VIP trong vài phút.";
            draw();
          } catch (err) {
            submitBtn.disabled = false;
            submitBtn.textContent = "✅ Tôi đã chuyển " + formatVnd(finalAmount) + " — Gửi duyệt";
            setFeedback("err", "Gửi yêu cầu chưa thành công: " + (err && err.message ? err.message : String(err)));
          }
        });
      }
    }

    function onBackdrop(e) {
      if (e.target === overlay) close();
    }
    function onKeydown(e) {
      if (e.key === "Escape") {
        if (document.getElementById("kp-lightbox")) return;
        close();
      }
    }
    function onAuthUser() {
      if (document.getElementById(OVERLAY_ID)) draw();
    }

    _activeDraw = draw;
    overlay.addEventListener("click", onBackdrop);
    window.addEventListener("keydown", onKeydown);
    document.addEventListener("ket-auth-user", onAuthUser);
    document.addEventListener("lms-profile-updated", onAuthUser);

    _activeCleanup = function () {
      overlay.removeEventListener("click", onBackdrop);
      window.removeEventListener("keydown", onKeydown);
      document.removeEventListener("ket-auth-user", onAuthUser);
      document.removeEventListener("lms-profile-updated", onAuthUser);
    };

    draw();
    loadPaymentConfig(false).then(function () {
      if (document.getElementById(OVERLAY_ID) && _activeProductKey === productKey) {
        draw();
      }
    });
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || typeof t.closest !== "function") return;
    var trigger = t.closest("[data-hub-combo-buy]");
    if (!trigger) return;
    var key = trigger.getAttribute("data-hub-combo-buy");
    if (!key || !PRODUCTS[key]) return;
    e.preventDefault();
    open(key);
  });

  if (window.LMSCoursePrices && typeof window.LMSCoursePrices.onChange === "function") {
    window.LMSCoursePrices.onChange(function () {
      if (typeof window.LMSCoursePrices.applyDom === "function") {
        window.LMSCoursePrices.applyDom(document);
      }
      if (_activeDraw && document.getElementById(OVERLAY_ID)) {
        _activeDraw();
      }
    });
  }

  window.LMSHubComboCheckout = {
    open: open,
    close: close
  };
})();
