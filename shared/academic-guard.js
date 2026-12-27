/*
 * LMS Của NDT — Academic Protection Shield & Zalo Support Bar
 * Protects academic pages (Listening, Tourism Quizzes, Speaking, CSVHVN) against
 * casual screenshots, screen recording, printing/PDF export, and text copying.
 * Also renders the consistent Zalo Study Group + Feedback contact bar.
 */
(function () {
  "use strict";

  var ZALO_GROUP_URL = "https://zalo.me/g/nk7upmyfxtf8oxzushj1";
  var ZALO_PERSONAL_URL = "https://zalo.me/0876526310";
  var ZALO_PHONE = "0876526310";
  var ZALO_OWNER = "Nguyễn Đức Thịnh";

  var isGuardEnabled = document.documentElement.getAttribute("data-academic-guard") === "1";
  var _toastTimer = null;
  var _curtainTimer = null;
  var _filePickerGraceUntil = 0;
  var _hadFocus = (typeof document.hasFocus === "function") ? document.hasFocus() : true;
  var _guardObserver = null;

  function isEditableTarget(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = (el.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (el.isContentEditable) return true;
    if (el.closest && el.closest("[data-allow-select], input, textarea, select, [contenteditable='true']")) return true;
    return false;
  }

  function showToast(msg) {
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
    if (_toastTimer) clearTimeout(_toastTimer);
    _toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2600);
  }

  function ensureCurtain() {
    var el = document.getElementById("lms-ag-curtain");
    if (el) return el;
    el = document.createElement("div");
    el.id = "lms-ag-curtain";
    el.setAttribute("role", "alertdialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Nội dung học thuật đang được bảo vệ");
    el.innerHTML =
      '<div class="lms-ag-curtain-box">' +
        '<div class="lms-ag-curtain-ico" aria-hidden="true">🛡️</div>' +
        '<div class="lms-ag-curtain-title">Nội dung học thuật đang được bảo vệ</div>' +
        '<div class="lms-ag-curtain-desc" id="lms-ag-curtain-desc">' +
          'LMS Của NDT tạm ẩn nội dung để hạn chế chụp màn hình, quay màn hình và sao chép trái phép. Hãy quay lại cửa sổ học tập để tiếp tục.' +
        '</div>' +
        '<button type="button" class="lms-ag-curtain-btn" id="lms-ag-curtain-resume">Quay lại học tập</button>' +
      '</div>';
    document.body.appendChild(el);
    var btn = el.querySelector("#lms-ag-curtain-resume");
    if (btn) {
      btn.addEventListener("click", function () {
        hideCurtain();
      });
    }
    return el;
  }

  function showCurtain(reason, autoHideMs) {
    if (!isGuardEnabled || !document.body) return;
    var el = ensureCurtain();
    var desc = el.querySelector("#lms-ag-curtain-desc");
    if (desc && reason) desc.textContent = reason;
    document.body.classList.add("lms-ag-obscured");
    el.classList.add("show");
    if (_curtainTimer) {
      clearTimeout(_curtainTimer);
      _curtainTimer = null;
    }
    if (autoHideMs && autoHideMs > 0) {
      _curtainTimer = setTimeout(function () {
        if (!document.hidden && document.hasFocus()) hideCurtain();
      }, autoHideMs);
    }
  }

  function hideCurtain() {
    var el = document.getElementById("lms-ag-curtain");
    if (el) el.classList.remove("show");
    if (document.body) document.body.classList.remove("lms-ag-obscured");
    if (_curtainTimer) {
      clearTimeout(_curtainTimer);
      _curtainTimer = null;
    }
  }

  function removeWatermarkIfPresent() {
    var oldWm = document.getElementById("lms-ag-wm");
    if (oldWm && oldWm.parentNode) oldWm.parentNode.removeChild(oldWm);
  }

  function ensurePrintNotice() {
    if (!isGuardEnabled || !document.body) return;
    if (document.getElementById("lms-ag-print-notice")) return;
    var pn = document.createElement("div");
    pn.id = "lms-ag-print-notice";
    pn.innerHTML =
      "<h2>🛡️ Tài liệu học thuật thuộc bản quyền LMS Của NDT</h2>" +
      "<p>Hệ thống <strong>lmsndt.ap.vn</strong> không hỗ trợ in ấn, xuất PDF, chụp màn hình hoặc quay màn hình nội dung học thuật.</p>" +
      "<p>Có phản hồi hay ý kiến gì xin nhắn cho Zalo của <strong>" + ZALO_OWNER + "</strong>: <strong>" + ZALO_PHONE + "</strong>.</p>";
    document.body.appendChild(pn);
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

  function installDisplayMediaBlock() {
    if (!isGuardEnabled) return;
    try {
      if (navigator.mediaDevices && typeof navigator.mediaDevices.getDisplayMedia === "function") {
        var blockedFn = function () {
          logCaptureAttempt("screen_record");
          showCurtain("Phát hiện yêu cầu quay / chia sẻ màn hình. Nội dung học thuật trên LMS Của NDT không cho phép ghi hình.", 4500);
          showToast("🛡️ Không cho phép quay hoặc chia sẻ màn hình nội dung học thuật.");
          return Promise.reject(new DOMException("Screen capture is disabled on LMS Của NDT academic pages.", "NotAllowedError"));
        };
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
    } catch (_e) {}
  }

  function installProtectionListeners() {
    if (!isGuardEnabled) return;

    // Allow file picker dialogs (e.g., uploading payment proof screenshot) without false blur curtain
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
      if (t.closest("[data-proof-trigger], .proof-dropzone, #pw-proof-pick")) {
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
          e.clipboardData.setData("text/plain", "Nội dung học thuật thuộc bản quyền LMS Của NDT (https://lmsndt.ap.vn/)");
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

    function onBlockedKey(e) {
      var key = String(e.key || "").toLowerCase();
      var code = e.keyCode || 0;
      var ctrl = Boolean(e.ctrlKey || e.metaKey);
      var shift = Boolean(e.shiftKey);

      // PrintScreen (Windows/Linux)
      if (key === "printscreen" || code === 44) {
        e.preventDefault();
        logCaptureAttempt("printscreen");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText("Nội dung học thuật LMS Của NDT không cho phép chụp màn hình.").catch(function () {});
        }
        showCurtain("Phát hiện phím chụp màn hình (PrintScreen). Nội dung học thuật trên LMS Của NDT được bảo vệ.", 3500);
        showToast("🛡️ Không cho phép chụp màn hình nội dung học thuật.");
        return;
      }

      // macOS screenshot / recording shortcuts (Cmd+Shift+3 / 4 / 5) & Windows/Browser screenshot (Ctrl+Shift+S / Meta+Shift+S)
      if ((e.metaKey && shift && (key === "3" || key === "4" || key === "5" || key === "s")) ||
          (ctrl && shift && key === "s")) {
        e.preventDefault();
        logCaptureAttempt("shortcut");
        showCurtain("Phát hiện phím tắt chụp hoặc quay màn hình. Nội dung học thuật đã được tạm ẩn.", 3500);
        showToast("🛡️ Không cho phép chụp / quay màn hình nội dung học thuật.");
        return;
      }

      // Print / Save / View Source / DevTools
      if ((ctrl && (key === "p" || key === "s" || key === "u")) ||
          key === "f12" ||
          (ctrl && shift && (key === "i" || key === "j" || key === "c"))) {
        e.preventDefault();
        logCaptureAttempt(key === "p" ? "print_pdf" : "save_source");
        showCurtain("Tính năng in, lưu trang và soi mã nguồn bị tắt trên khu vực học thuật LMS Của NDT.", 2800);
        showToast("🛡️ Thao tác bị chặn để bảo vệ tài liệu học thuật.");
        return;
      }

      // Copy / Select All outside editable fields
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
      logCaptureAttempt("print_pdf");
      showCurtain("LMS Của NDT không hỗ trợ in hoặc xuất PDF tài liệu học thuật.", 3000);
    });

    document.addEventListener("visibilitychange", function () {
      if (Date.now() < _filePickerGraceUntil) return;
      if (document.hidden) {
        showCurtain("Nội dung học thuật tạm ẩn khi bạn rời tab hoặc mở công cụ chụp / quay màn hình.");
      } else if (document.hasFocus()) {
        hideCurtain();
      }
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
      if (!document.hidden) hideCurtain();
    });
  }

  function injectSupportBar() {
    if (!document.body) return;
    if (document.getElementById("lms-support-bar")) return;
    if (document.documentElement.getAttribute("data-no-support-bar") === "1") return;

    var bar = document.createElement("aside");
    bar.id = "lms-support-bar";
    bar.className = "lms-support-bar";
    bar.setAttribute("aria-label", "Hỗ trợ học viên và nhóm Zalo LMS Của NDT");

    bar.innerHTML =
      '<div class="lms-support-left">' +
        (isGuardEnabled
          ? '<span class="lms-support-shield">🛡️ Khu vực học thuật được bảo vệ chống chụp / quay màn hình &amp; sao chép</span>'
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
  }

  function init() {
    removeWatermarkIfPresent();
    installDisplayMediaBlock();
    if (isGuardEnabled) {
      ensureCurtain();
      ensurePrintNotice();
      installProtectionListeners();

      // Self-heal print notice if removed from DOM
      if (window.MutationObserver && document.body) {
        _guardObserver = new MutationObserver(function () {
          if (!document.getElementById("lms-ag-print-notice")) ensurePrintNotice();
        });
        _guardObserver.observe(document.body, { childList: true });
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
    hideCurtain: hideCurtain
  };
})();
