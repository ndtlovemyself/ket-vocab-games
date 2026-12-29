/*
 * LMS Của NDT — Ultra Academic Protection Shield & Zalo Support Bar
 * Multi-layer defense on academic pages (Listening, TOEIC, Tourism Quizzes, Speaking, CSVHVN):
 *  - Daily rotating shield token (Manifest + Vietnam UTC+7 midnight rotation)
 *  - Total window.print() kill-switch + matchMedia('print') + @media print DOM suppression
 *  - Anti-screenshot (PrintScreen, Alt+PrtSc, Win+Shift+S, Cmd+Shift+3/4/5, 3-finger touch)
 *  - Anti-screen-recording (getDisplayMedia + legacy getDisplayMedia lock)
 *  - App-switcher/background blackout (blur, visibilitychange, pagehide, freeze)
 *  - Anti-tamper self-healing MutationObserver (runtime <style>, curtain, print notice, html attr)
 *  - Escalating strike cooldown lockout starting at Strike 4 (Strikes 1–3 stay dismissible)
 *  - ZERO visible diagonal watermark tiles during normal reading
 */
(function () {
  "use strict";

  var ZALO_GROUP_URL = "https://zalo.me/g/nk7upmyfxtf8oxzushj1";
  var ZALO_PERSONAL_URL = "https://zalo.me/0876526310";
  var ZALO_PHONE = "0876526310";
  var ZALO_OWNER = "Nguyễn Đức Thịnh";
  var STRIKE_STORAGE_KEY = "lms_ag_strikes_v2";

  var MANIFEST = (window.LMS_SECURITY_MANIFEST && typeof window.LMS_SECURITY_MANIFEST === "object")
    ? window.LMS_SECURITY_MANIFEST
    : null;
  var POLICY = (MANIFEST && MANIFEST.policy && typeof MANIFEST.policy === "object")
    ? MANIFEST.policy
    : {};
  var LOCK_AFTER_STRIKES = Math.max(4, Number(POLICY.lockAfterStrikes) || 4);

  function getVnDateKey() {
    var d = new Date(Date.now() + 7 * 3600000);
    var y = d.getUTCFullYear();
    var m = String(d.getUTCMonth() + 1).padStart(2, "0");
    var day = String(d.getUTCDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function fnv1aHex(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return ((h >>> 0).toString(16)).padStart(8, "0");
  }

  var _vnDate = getVnDateKey();
  var _manifestToken = MANIFEST && MANIFEST.shieldToken ? String(MANIFEST.shieldToken) : "local";
  var _activeToken = "ag-" + fnv1aHex(_manifestToken + "|" + _vnDate);
  var _shieldClass = "lms-sh-" + _activeToken;
  var _shieldVersion = (MANIFEST && MANIFEST.version ? String(MANIFEST.version) : (_vnDate.replace(/-/g, ".") + "-auto"));
  var _updatedDate = (MANIFEST && MANIFEST.updatedDate ? String(MANIFEST.updatedDate) : _vnDate);

  var isGuardEnabled = document.documentElement.getAttribute("data-academic-guard") === "1";
  var _toastTimer = null;
  var _curtainTimer = null;
  var _cooldownTimer = null;
  var _cooldownUntil = 0;
  var _filePickerGraceUntil = 0;
  var _hadFocus = (typeof document.hasFocus === "function") ? document.hasFocus() : true;
  var _internalMutating = false;
  var _printLocked = false;
  var _lastDevToolsLogMs = 0;
  var _hadGuardCssLink = false;
  var _guardCssHref = "";
  var _observers = [];
  var _devToolsTimer = null;
  var _strikeCount = loadStrikeCount();

  function loadStrikeCount() {
    try {
      var raw = sessionStorage.getItem(STRIKE_STORAGE_KEY);
      if (!raw) return 0;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.date === _vnDate && Number(parsed.count) >= 0) {
        return Math.min(999, Math.floor(Number(parsed.count)));
      }
    } catch (_e) {}
    return 0;
  }

  function saveStrikeCount(count) {
    try {
      sessionStorage.setItem(STRIKE_STORAGE_KEY, JSON.stringify({ date: _vnDate, count: count }));
    } catch (_e) {}
  }

  function isAdminUser() {
    try {
      var a = window.KETAuth;
      var u = a && typeof a.getUser === "function" ? a.getUser() : null;
      return Boolean(a && u && typeof a.isAdmin === "function" && a.isAdmin(u));
    } catch (_e) {
      return false;
    }
  }

  function isEditableTarget(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = (el.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (el.isContentEditable) return true;
    if (el.closest && el.closest("[data-allow-select], input, textarea, select, [contenteditable='true']")) return true;
    return false;
  }

  function withInternalMutation(fn) {
    _internalMutating = true;
    try {
      fn();
    } finally {
      _internalMutating = false;
    }
  }

  function showToast(msg) {
    if (!document.body) return;
    withInternalMutation(function () {
      var toast = document.getElementById("lms-ag-toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "lms-ag-toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
      }
      toast.textContent = msg;
      toast.classList.add("show");
    });
    if (_toastTimer) clearTimeout(_toastTimer);
    _toastTimer = setTimeout(function () {
      var t = document.getElementById("lms-ag-toast");
      if (t) {
        withInternalMutation(function () { t.classList.remove("show"); });
      }
    }, 2800);
  }

  function injectRuntimeShieldStyle() {
    if (!isGuardEnabled || !document.head) return;
    var existing = document.head.querySelector('style[data-ag-shield="' + _activeToken + '"]');
    if (existing) return;
    withInternalMutation(function () {
      var st = document.createElement("style");
      st.setAttribute("data-ag-shield", _activeToken);
      st.textContent = [
        "body.lms-ag-obscured > *:not(#lms-ag-curtain):not(#lms-ag-toast):not(#lms-ag-print-notice):not(." + _shieldClass + "){filter:blur(28px) brightness(0.1)!important;opacity:0.06!important;pointer-events:none!important;}",
        "body.lms-ag-print-locked > *:not(#lms-ag-print-notice):not(#lms-ag-curtain):not(." + _shieldClass + "){display:none!important;visibility:hidden!important;}",
        "." + _shieldClass + ".show{display:flex!important;visibility:visible!important;opacity:1!important;z-index:2147483640!important;}",
        "@media print{@page{size:auto;margin:0;}html[data-academic-guard='1'] body > *:not(#lms-ag-print-notice){display:none!important;visibility:hidden!important;opacity:0!important;height:0!important;overflow:hidden!important;}html[data-academic-guard='1'] #lms-ag-print-notice{display:block!important;visibility:visible!important;opacity:1!important;color:#0F172A!important;background:#FFFFFF!important;}}"
      ].join("\n");
      document.head.appendChild(st);
    });
  }

  function restoreGuardCssLinkIfNeeded() {
    if (!_hadGuardCssLink || !_guardCssHref || !document.head) return;
    var links = document.head.querySelectorAll('link[rel="stylesheet"]');
    for (var i = 0; i < links.length; i++) {
      if ((links[i].getAttribute("href") || "").indexOf("academic-guard.css") >= 0) return;
    }
    withInternalMutation(function () {
      var lnk = document.createElement("link");
      lnk.rel = "stylesheet";
      lnk.href = _guardCssHref;
      document.head.appendChild(lnk);
    });
  }

  function getCooldownSeconds(strikes) {
    if (strikes < LOCK_AFTER_STRIKES) return 0;
    if (strikes === LOCK_AFTER_STRIKES) return 15;
    if (strikes === LOCK_AFTER_STRIKES + 1) return 30;
    return 60;
  }

  function updateCooldownUi() {
    var btn = document.getElementById("lms-ag-curtain-resume");
    var pill = document.getElementById("lms-ag-strike-pill");
    if (pill) {
      withInternalMutation(function () {
        pill.textContent = "Cảnh báo: " + _strikeCount + "/" + LOCK_AFTER_STRIKES;
        if (_strikeCount >= LOCK_AFTER_STRIKES) {
          pill.classList.add("locked");
        } else {
          pill.classList.remove("locked");
        }
      });
    }
    if (!btn) return;
    var remaining = Math.ceil((_cooldownUntil - Date.now()) / 1000);
    withInternalMutation(function () {
      if (remaining > 0) {
        btn.disabled = true;
        btn.textContent = "Tạm khóa (" + remaining + "s)";
      } else {
        btn.disabled = false;
        btn.textContent = "Quay lại học tập";
      }
    });
  }

  function startCooldown(seconds) {
    if (seconds <= 0) {
      updateCooldownUi();
      return;
    }
    var target = Date.now() + seconds * 1000;
    if (target > _cooldownUntil) _cooldownUntil = target;
    updateCooldownUi();
    if (_cooldownTimer) clearInterval(_cooldownTimer);
    _cooldownTimer = setInterval(function () {
      if (Date.now() >= _cooldownUntil) {
        clearInterval(_cooldownTimer);
        _cooldownTimer = null;
        _cooldownUntil = 0;
      }
      updateCooldownUi();
    }, 500);
  }

  function incrementStrike(logType) {
    if (!isGuardEnabled) return _strikeCount;
    _strikeCount += 1;
    saveStrikeCount(_strikeCount);
    if (logType) logCaptureAttempt(logType);
    var cd = getCooldownSeconds(_strikeCount);
    if (cd > 0) startCooldown(cd);
    else updateCooldownUi();
    return _strikeCount;
  }

  function ensureCurtain() {
    var el = document.getElementById("lms-ag-curtain");
    if (el) {
      if (!el.classList.contains(_shieldClass)) {
        withInternalMutation(function () { el.classList.add(_shieldClass); });
      }
      return el;
    }
    withInternalMutation(function () {
      el = document.createElement("div");
      el.id = "lms-ag-curtain";
      el.className = _shieldClass;
      el.setAttribute("role", "alertdialog");
      el.setAttribute("aria-modal", "true");
      el.setAttribute("aria-label", "Nội dung học thuật đang được bảo vệ");
      el.innerHTML =
        '<div class="lms-ag-curtain-box">' +
          '<div class="lms-ag-curtain-ico" aria-hidden="true">🛡️</div>' +
          '<div class="lms-ag-curtain-title">Nội dung học thuật đang được bảo vệ</div>' +
          '<div class="lms-ag-curtain-desc" id="lms-ag-curtain-desc">' +
            'LMS Của NDT tạm ẩn nội dung để chặn chụp màn hình, quay màn hình, in ấn và sao chép trái phép. Hãy quay lại cửa sổ học tập để tiếp tục.' +
          '</div>' +
          '<div class="lms-ag-curtain-meta">' +
            '<span class="lms-ag-meta-pill">Lá chắn ' + _shieldVersion + ' · ' + _activeToken + '</span>' +
            '<span class="lms-ag-strike-pill" id="lms-ag-strike-pill">Cảnh báo: ' + _strikeCount + '/' + LOCK_AFTER_STRIKES + '</span>' +
          '</div>' +
          '<button type="button" class="lms-ag-curtain-btn" id="lms-ag-curtain-resume">Quay lại học tập</button>' +
        '</div>';
      document.body.appendChild(el);
      var btn = el.querySelector("#lms-ag-curtain-resume");
      if (btn) {
        btn.addEventListener("click", function () {
          if (Date.now() < _cooldownUntil) return;
          hideCurtain();
        });
      }
    });
    watchCurtainElement(el);
    return el;
  }

  function showCurtain(reason, autoHideMs) {
    if (!isGuardEnabled || !document.body) return;
    var el = ensureCurtain();
    withInternalMutation(function () {
      var desc = el.querySelector("#lms-ag-curtain-desc");
      if (desc && reason) desc.textContent = reason;
      el.removeAttribute("style");
      document.body.classList.add("lms-ag-obscured");
      el.classList.add("show");
    });
    updateCooldownUi();
    if (_curtainTimer) {
      clearTimeout(_curtainTimer);
      _curtainTimer = null;
    }
    if (autoHideMs && autoHideMs > 0 && Date.now() >= _cooldownUntil) {
      _curtainTimer = setTimeout(function () {
        if (!document.hidden && document.hasFocus() && Date.now() >= _cooldownUntil && !_printLocked) {
          hideCurtain();
        }
      }, autoHideMs);
    }
  }

  function hideCurtain() {
    if (Date.now() < _cooldownUntil) {
      updateCooldownUi();
      return;
    }
    var el = document.getElementById("lms-ag-curtain");
    withInternalMutation(function () {
      if (el) el.classList.remove("show");
      if (document.body) document.body.classList.remove("lms-ag-obscured");
    });
    if (_curtainTimer) {
      clearTimeout(_curtainTimer);
      _curtainTimer = null;
    }
  }

  function removeWatermarkIfPresent() {
    var oldWm = document.getElementById("lms-ag-wm");
    if (oldWm && oldWm.parentNode) {
      withInternalMutation(function () { oldWm.parentNode.removeChild(oldWm); });
    }
  }

  function ensurePrintNotice() {
    if (!isGuardEnabled || !document.body) return;
    if (document.getElementById("lms-ag-print-notice")) return;
    withInternalMutation(function () {
      var pn = document.createElement("div");
      pn.id = "lms-ag-print-notice";
      pn.innerHTML =
        "<h2>🛡️ Tài liệu học thuật thuộc bản quyền LMS Của NDT</h2>" +
        "<p>Hệ thống <strong>lmsndt.ap.vn</strong> khóa hoàn toàn tính năng <strong>in ấn, xuất PDF, chụp màn hình và quay màn hình</strong> nội dung học thuật.</p>" +
        "<p>Có phản hồi hay ý kiến gì xin nhắn cho Zalo của <strong>" + ZALO_OWNER + "</strong>: <strong>" + ZALO_PHONE + "</strong>.</p>" +
        '<div class="lms-ag-pn-tag">Lá chắn ' + _shieldVersion + " · Mã phiên " + _activeToken + " · " + _vnDate + "</div>";
      document.body.appendChild(pn);
    });
  }

  function logCaptureAttempt(type) {
    if (!isGuardEnabled) return;
    try {
      var pKey = (window.KETAuth && window.KETAuth.pageKey) ||
        document.documentElement.getAttribute("data-ka-page") ||
        "academic";
      if (window.KETAuth && typeof window.KETAuth.recordCaptureAttempt === "function") {
        window.KETAuth.recordCaptureAttempt(type, pKey);
      }
    } catch (_e) {}
  }

  function activatePrintLock(reason) {
    _printLocked = true;
    ensurePrintNotice();
    if (document.body) {
      withInternalMutation(function () { document.body.classList.add("lms-ag-print-locked"); });
    }
    showCurtain(reason || "LMS Của NDT khóa hoàn toàn tính năng in hoặc xuất PDF tài liệu học thuật.", 3500);
  }

  function deactivatePrintLock() {
    _printLocked = false;
    if (document.body) {
      withInternalMutation(function () { document.body.classList.remove("lms-ag-print-locked"); });
    }
  }

  function installPrintKillSwitch() {
    if (!isGuardEnabled) return;
    var blockedPrint = function () {
      incrementStrike("print_pdf");
      activatePrintLock("Phát hiện lệnh in trang (window.print / Ctrl+P). Tài liệu học thuật LMS Của NDT cấm in ấn và xuất PDF.");
      showToast("🛡️ Tính năng in trang & xuất PDF bị khóa vĩnh viễn trên khu vực học thuật.");
      return false;
    };
    try {
      Object.defineProperty(window, "print", {
        value: blockedPrint,
        writable: false,
        configurable: false
      });
    } catch (_e1) {
      try { window.print = blockedPrint; } catch (_e2) {}
    }

    try {
      if (typeof window.matchMedia === "function") {
        var mql = window.matchMedia("print");
        var onMediaChange = function (ev) {
          if (ev && ev.matches) {
            incrementStrike("print_pdf");
            activatePrintLock("Phát hiện chế độ xem trước khi in. Nội dung học thuật đã được ẩn hoàn toàn.");
          } else {
            deactivatePrintLock();
          }
        };
        if (typeof mql.addEventListener === "function") {
          mql.addEventListener("change", onMediaChange);
        } else if (typeof mql.addListener === "function") {
          mql.addListener(onMediaChange);
        }
      }
    } catch (_e3) {}
  }

  function installDisplayMediaBlock() {
    if (!isGuardEnabled) return;
    var blockedFn = function () {
      incrementStrike("screen_record");
      showCurtain("Phát hiện yêu cầu quay / chia sẻ màn hình. Nội dung học thuật trên LMS Của NDT không cho phép ghi hình.", 4500);
      showToast("🛡️ Không cho phép quay hoặc chia sẻ màn hình nội dung học thuật.");
      return Promise.reject(new DOMException("Screen capture is disabled on LMS Của NDT academic pages.", "NotAllowedError"));
    };
    try {
      if (navigator.mediaDevices && typeof navigator.mediaDevices.getDisplayMedia === "function") {
        try {
          Object.defineProperty(navigator.mediaDevices, "getDisplayMedia", {
            value: blockedFn,
            configurable: false,
            writable: false
          });
        } catch (_e1) {
          navigator.mediaDevices.getDisplayMedia = blockedFn;
        }
      }
      if (typeof navigator.getDisplayMedia === "function") {
        try {
          Object.defineProperty(navigator, "getDisplayMedia", {
            value: blockedFn,
            configurable: false,
            writable: false
          });
        } catch (_e2) {
          navigator.getDisplayMedia = blockedFn;
        }
      }
    } catch (_e) {}
  }

  function overwriteClipboardWarning(text) {
    try {
      var forensicTag = "\u200B\u200C" + _activeToken + "\u200B";
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(text + forensicTag).catch(function () {});
      }
    } catch (_e) {}
  }

  function handleTamper(reason) {
    if (!isGuardEnabled) return;
    incrementStrike("save_source");
    injectRuntimeShieldStyle();
    restoreGuardCssLinkIfNeeded();
    ensurePrintNotice();
    showCurtain(reason || "Phát hiện thao tác can thiệp lớp bảo vệ trang học thuật. Hệ thống đã tự khôi phục lá chắn.", 4000);
    showToast("🛡️ Phát hiện can thiệp bảo mật — đã tự khôi phục lá chắn!");
  }

  function watchCurtainElement(el) {
    if (!window.MutationObserver || !el) return;
    var ob = new MutationObserver(function (mutations) {
      if (_internalMutating) return;
      for (var i = 0; i < mutations.length; i++) {
        if (mutations[i].type === "attributes" && mutations[i].attributeName === "style") {
          var st = String(el.getAttribute("style") || "").toLowerCase();
          if (/display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0/.test(st)) {
            withInternalMutation(function () { el.removeAttribute("style"); });
            handleTamper("Phát hiện can thiệp ẩn màn chắn bảo vệ. Lá chắn đã tự khôi phục.");
            break;
          }
        }
      }
    });
    ob.observe(el, { attributes: true, attributeFilter: ["style"] });
    _observers.push(ob);
  }

  function installAntiTamperObservers() {
    if (!isGuardEnabled || !window.MutationObserver) return;

    var links = document.head ? document.head.querySelectorAll('link[rel="stylesheet"]') : [];
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (href.indexOf("academic-guard.css") >= 0) {
        _hadGuardCssLink = true;
        _guardCssHref = href;
        break;
      }
    }

    // Watch html[data-academic-guard] attribute
    var htmlOb = new MutationObserver(function () {
      if (_internalMutating) return;
      if (document.documentElement.getAttribute("data-academic-guard") !== "1") {
        withInternalMutation(function () {
          document.documentElement.setAttribute("data-academic-guard", "1");
        });
        handleTamper("Không thể tắt thuộc tính bảo vệ học thuật. Hệ thống đã tự khôi phục.");
      }
    });
    htmlOb.observe(document.documentElement, { attributes: true, attributeFilter: ["data-academic-guard"] });
    _observers.push(htmlOb);

    // Watch <head> for removal of runtime <style> shield or academic-guard.css
    if (document.head) {
      var headOb = new MutationObserver(function () {
        if (_internalMutating) return;
        var hasShield = Boolean(document.head.querySelector('style[data-ag-shield="' + _activeToken + '"]'));
        var missingCss = false;
        if (_hadGuardCssLink) {
          missingCss = true;
          var curLinks = document.head.querySelectorAll('link[rel="stylesheet"]');
          for (var j = 0; j < curLinks.length; j++) {
            if ((curLinks[j].getAttribute("href") || "").indexOf("academic-guard.css") >= 0) {
              missingCss = false;
              break;
            }
          }
        }
        if (!hasShield || missingCss) {
          handleTamper("Phát hiện xóa CSS bảo vệ trang học thuật. Lá chắn đã tự khôi phục.");
        }
      });
      headOb.observe(document.head, { childList: true });
      _observers.push(headOb);
    }

    // Watch <body> for removal of curtain or print notice
    if (document.body) {
      var bodyOb = new MutationObserver(function () {
        if (_internalMutating) return;
        var missingCurtain = !document.getElementById("lms-ag-curtain");
        var missingPrint = !document.getElementById("lms-ag-print-notice");
        if (missingCurtain || missingPrint) {
          handleTamper("Phát hiện xóa màn chắn bảo mật hoặc thông báo chặn in. Hệ thống đã tự khôi phục.");
        }
      });
      bodyOb.observe(document.body, { childList: true });
      _observers.push(bodyOb);
    }
  }

  function startDevToolsWatchdog() {
    if (!isGuardEnabled || _devToolsTimer) return;
    _devToolsTimer = setInterval(function () {
      if (isAdminUser()) return;
      if (window.innerWidth < 768 || window.outerWidth <= 0) return;
      var wDiff = window.outerWidth - window.innerWidth;
      var hDiff = window.outerHeight - window.innerHeight;
      if (wDiff > 190 || hDiff > 190) {
        var now = Date.now();
        if (now - _lastDevToolsLogMs >= 15000) {
          _lastDevToolsLogMs = now;
          incrementStrike("save_source");
        }
        showCurtain("Phát hiện công cụ kiểm tra trình duyệt (DevTools) đang mở. Hãy đóng DevTools để tiếp tục học tập.");
      }
    }, 1500);
  }

  function installProtectionListeners() {
    if (!isGuardEnabled) return;

    // Allow OS file picker dialogs (including MoMo proof uploaders .kp-drop / .kp-wrap / .kp-btn) without false blur
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.matches && t.matches('input[type="file"]')) {
        _filePickerGraceUntil = Date.now() + 20000;
        return;
      }
      var lbl = t.closest("label");
      if (lbl) {
        var forId = lbl.getAttribute("for");
        var inp = forId ? document.getElementById(forId) : lbl.querySelector('input[type="file"]');
        if (inp && inp.type === "file") _filePickerGraceUntil = Date.now() + 20000;
      }
      if (t.closest("[data-proof-trigger], .proof-dropzone, #pw-proof-pick, .kp-drop, .kp-wrap, .kp-btn")) {
        _filePickerGraceUntil = Date.now() + 20000;
      }
    }, true);

    document.addEventListener("contextmenu", function (e) {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      showToast("🛡️ Chuột phải bị tắt để bảo vệ nội dung học thuật LMS Của NDT.");
    });

    document.addEventListener("copy", function (e) {
      if (isEditableTarget(e.target) || isEditableTarget(document.activeElement)) return;
      e.preventDefault();
      if (e.clipboardData) {
        try {
          e.clipboardData.setData("text/plain", "Nội dung học thuật thuộc bản quyền LMS Của NDT (https://lmsndt.ap.vn/)\u200B\u200C" + _activeToken + "\u200B");
        } catch (_err) {}
      }
      showToast("🛡️ Không cho phép sao chép nội dung học thuật.");
    });

    document.addEventListener("cut", function (e) {
      if (isEditableTarget(e.target) || isEditableTarget(document.activeElement)) return;
      e.preventDefault();
    });

    document.addEventListener("dragstart", function (e) {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    });

    // Mobile 3-finger screenshot gesture trap
    document.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length >= 3) {
        incrementStrike("shortcut");
        showCurtain("Phát hiện thao tác 3 ngón chụp màn hình trên thiết bị di động. Nội dung học thuật đã được ẩn ngay.", 3500);
        showToast("🛡️ Không cho phép chụp màn hình nội dung học thuật.");
      }
    }, { passive: true });

    function onBlockedKey(e) {
      var key = String(e.key || "").toLowerCase();
      var code = e.keyCode || 0;
      var ctrl = Boolean(e.ctrlKey || e.metaKey);
      var shift = Boolean(e.shiftKey);

      // PrintScreen / Alt+PrintScreen (Windows/Linux)
      if (key === "printscreen" || code === 44) {
        e.preventDefault();
        incrementStrike("printscreen");
        overwriteClipboardWarning("Nội dung học thuật LMS Của NDT không cho phép chụp màn hình.");
        showCurtain("Phát hiện phím chụp màn hình (PrintScreen). Nội dung học thuật trên LMS Của NDT được bảo vệ.", 3500);
        showToast("🛡️ Không cho phép chụp màn hình nội dung học thuật.");
        return;
      }

      // Immediate Meta+Shift block (Win+Shift+S, Cmd+Shift+3/4/5) + Ctrl+Shift+S
      if ((e.metaKey && shift) || (ctrl && shift && key === "s")) {
        e.preventDefault();
        incrementStrike("shortcut");
        overwriteClipboardWarning("Nội dung học thuật LMS Của NDT không cho phép chụp hoặc quay màn hình.");
        showCurtain("Phát hiện phím tắt chụp hoặc quay màn hình. Nội dung học thuật đã được ẩn tức thì.", 3500);
        showToast("🛡️ Không cho phép chụp / quay màn hình nội dung học thuật.");
        return;
      }

      // Print / Print Dialog (Ctrl+P, Cmd+P, Ctrl+Shift+P, Cmd+Shift+P)
      if (ctrl && key === "p") {
        e.preventDefault();
        e.stopPropagation();
        incrementStrike("print_pdf");
        activatePrintLock("Phát hiện phím tắt in trang (Ctrl/Cmd + P). Tài liệu học thuật LMS Của NDT cấm in ấn và xuất PDF.");
        showToast("🛡️ Chặn in trang & xuất PDF trên khu vực học thuật.");
        return;
      }

      // Save / View Source / DevTools
      if ((ctrl && (key === "s" || key === "u")) ||
          key === "f12" ||
          (ctrl && shift && (key === "i" || key === "j" || key === "c" || key === "m" || key === "e"))) {
        e.preventDefault();
        incrementStrike("save_source");
        showCurtain("Tính năng lưu trang, xem mã nguồn và DevTools bị khóa trên khu vực học thuật LMS Của NDT.", 3000);
        showToast("🛡️ Thao tác bị chặn để bảo vệ tài liệu học thuật.");
        return;
      }

      // Copy / Cut / Select All outside editable fields
      if (ctrl && (key === "c" || key === "x" || key === "a") && !isEditableTarget(document.activeElement)) {
        e.preventDefault();
        showToast("🛡️ Không cho phép sao chép nội dung học thuật.");
      }
    }

    document.addEventListener("keydown", onBlockedKey, true);
    document.addEventListener("keyup", function (e) {
      if (String(e.key || "").toLowerCase() === "printscreen" || (e.keyCode || 0) === 44) {
        onBlockedKey(e);
      }
    }, true);

    window.addEventListener("beforeprint", function () {
      incrementStrike("print_pdf");
      activatePrintLock("LMS Của NDT không hỗ trợ in hoặc xuất PDF tài liệu học thuật.");
    });

    window.addEventListener("afterprint", function () {
      deactivatePrintLock();
    });

    document.addEventListener("visibilitychange", function () {
      if (Date.now() < _filePickerGraceUntil) return;
      if (document.hidden) {
        showCurtain("Nội dung học thuật tạm ẩn khi bạn rời tab hoặc mở công cụ chụp / quay màn hình.");
      } else if (document.hasFocus() && Date.now() >= _cooldownUntil && !_printLocked) {
        hideCurtain();
      }
    });

    window.addEventListener("pagehide", function () {
      if (Date.now() < _filePickerGraceUntil) return;
      showCurtain("Nội dung học thuật tạm ẩn để bảo vệ bản quyền khi rời ứng dụng.");
    });

    document.addEventListener("freeze", function () {
      if (Date.now() < _filePickerGraceUntil) return;
      showCurtain("Nội dung học thuật tạm ẩn để tránh chụp ảnh nền thiết bị.");
    });

    window.addEventListener("pointerdown", function () { _hadFocus = true; }, true);
    document.addEventListener("keydown", function () { _hadFocus = true; }, true);

    window.addEventListener("blur", function () {
      if (Date.now() < _filePickerGraceUntil) return;
      if (window.__LMS_GUARD_ALLOW_BLUR) return;
      if (!_hadFocus && !window.__LMS_GUARD_FORCE_BLUR) return;
      // Do not falsely obscure when focus enters embedded music iframe inside Pomodoro widget
      var ae = document.activeElement;
      if (ae && ae.closest && ae.closest("#ndt-pomo-root")) return;
      showCurtain("Cửa sổ học tập vừa mất tiêu điểm (có thể do mở công cụ chụp/quay màn hình). Bấm vào trang để tiếp tục học.");
    });

    window.addEventListener("focus", function () {
      _hadFocus = true;
      if (!document.hidden && Date.now() >= _cooldownUntil && !_printLocked) hideCurtain();
    });
  }

  function injectSupportBar() {
    if (!document.body) return;
    if (document.getElementById("lms-support-bar")) return;
    if (document.documentElement.getAttribute("data-no-support-bar") === "1") return;

    withInternalMutation(function () {
      var bar = document.createElement("aside");
      bar.id = "lms-support-bar";
      bar.className = "lms-support-bar";
      bar.setAttribute("aria-label", "Hỗ trợ học viên và nhóm Zalo LMS Của NDT");

      bar.innerHTML =
        '<div class="lms-support-left">' +
          (isGuardEnabled
            ? '<span class="lms-support-shield">🛡️ Siêu bảo vệ chống chụp / quay màn hình &amp; chống in · <span class="lms-ag-daily-tag">Tự nâng cấp ' + _shieldVersion + '</span></span>'
            : '<span class="lms-support-shield">🎓 Cộng đồng hỗ trợ học viên LMS Của NDT</span>') +
          '<div class="lms-support-feedback">' +
            'Có phản hồi hay ý kiến gì xin nhắn cho Zalo của <strong>' + ZALO_OWNER + '</strong>: ' +
            '<a href="' + ZALO_PERSONAL_URL + '" target="_blank" rel="noopener noreferrer" data-allow-select>' + ZALO_PHONE + '</a>' +
            ' (báo lỗi câu hỏi, đáp án hoặc góp ý).' +
          '</div>' +
        '</div>' +
        '<div class="lms-support-actions">' +
          '<a class="lms-zalo-group-btn" href="' + ZALO_GROUP_URL + '" target="_blank" rel="noopener noreferrer">💬 Vào Nhóm Zalo học tập</a>' +
          '<button type="button" class="lms-zalo-copy-btn" id="lms-copy-zalo-phone">📋 Copy SĐT Zalo</button>' +
        '</div>';

      document.body.appendChild(bar);

      var copyBtn = bar.querySelector("#lms-copy-zalo-phone");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          var orig = copyBtn.textContent;
          function done() {
            copyBtn.textContent = "✓ Đã copy " + ZALO_PHONE;
            setTimeout(function () { copyBtn.textContent = orig; }, 1800);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(ZALO_PHONE).then(done).catch(done);
          } else {
            done();
          }
        });
      }
    });
  }

  function getSecurityStatus() {
    return {
      version: _shieldVersion,
      updatedDate: _updatedDate,
      activeToken: _activeToken,
      protected: isGuardEnabled,
      strikes: _strikeCount,
      lockAfterStrikes: LOCK_AFTER_STRIKES,
      printLocked: _printLocked,
      features: {
        strictPrintDomPurge: true,
        lockWindowPrint: true,
        blockScreenRecord: true,
        blockPrintScreen: true,
        blockMetaShift: true,
        blockThreeFingerTouch: true,
        blockDevToolsDock: true,
        antiTamperSelfHeal: true
      }
    };
  }

  function init() {
    removeWatermarkIfPresent();
    installDisplayMediaBlock();
    if (isGuardEnabled) {
      injectRuntimeShieldStyle();
      ensureCurtain();
      ensurePrintNotice();
      installPrintKillSwitch();
      installProtectionListeners();
      installAntiTamperObservers();
      startDevToolsWatchdog();
      if (_strikeCount >= LOCK_AFTER_STRIKES) {
        startCooldown(getCooldownSeconds(_strikeCount));
      }
    }
    injectSupportBar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.LMSAcademicGuard = {
    ZALO_GROUP_URL: ZALO_GROUP_URL,
    ZALO_PERSONAL_URL: ZALO_PERSONAL_URL,
    ZALO_PHONE: ZALO_PHONE,
    ZALO_OWNER: ZALO_OWNER,
    isProtected: function () { return isGuardEnabled; },
    showCurtain: showCurtain,
    hideCurtain: hideCurtain,
    getSecurityStatus: getSecurityStatus,
    getStrikeCount: function () { return _strikeCount; }
  };
})();
