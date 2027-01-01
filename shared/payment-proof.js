/*
 * Mandatory Bank Transfer Proof (Minh chứng CK) Helper
 * Client-side canvas JPEG compression for Firebase Spark 0d (no Storage needed).
 * Stores validated Data URL directly on payment_requests/{reqId}.proofImage.
 */
(function () {
  "use strict";

  var MAX_INPUT_BYTES = 15 * 1024 * 1024;
  var MIN_DATA_URL_LEN = 100;
  var MAX_DATA_URL_LEN = 450000;
  var PASS1_EDGE = 960;
  var PASS1_QUALITY = 0.72;
  var PASS1_TARGET_LEN = 220000;
  var PASS2_EDGE = 720;
  var PASS2_QUALITY = 0.55;
  var PASS2_TARGET_LEN = 320000;
  var PASS3_EDGE = 600;
  var PASS3_QUALITY = 0.45;
  var SAFE_DATA_URL_RE = /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i;
  var IMG_EXT_RE = /\.(jpe?g|png|webp|gif|bmp|heic|heif)$/i;

  var _demoCache = {};
  var _activeLightboxCleanup = null;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isSafeDataUrl(str) {
    return (
      typeof str === "string" &&
      str.length >= MIN_DATA_URL_LEN &&
      str.length <= MAX_DATA_URL_LEN &&
      SAFE_DATA_URL_RE.test(str)
    );
  }

  function ensureStyles() {
    if (document.getElementById("ket-proof-styles")) return;
    var style = document.createElement("style");
    style.id = "ket-proof-styles";
    style.textContent = [
      ".kp-wrap{margin:0.55rem 0 0.7rem;box-sizing:border-box;max-width:100%;min-width:0;}",
      ".kp-wrap *{box-sizing:border-box;}",
      ".kp-label{display:flex;align-items:center;gap:6px;font-size:0.8rem;font-weight:700;color:#F8FAFC;margin-bottom:0.4rem;flex-wrap:wrap;}",
      ".kp-req{font-size:0.68rem;font-weight:800;padding:1px 7px;border-radius:999px;background:rgba(245,158,11,0.2);border:1px solid rgba(251,191,36,0.55);color:#FDE68A;}",
      ".kp-file-input{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}",
      ".kp-drop{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center;width:100%;max-width:100%;min-height:92px;padding:0.85rem 0.75rem;border-radius:12px;border:1.5px dashed rgba(56,189,248,0.55);background:rgba(15,23,42,0.72);color:#E2E8F0;cursor:pointer;transition:border-color 0.14s ease,background 0.14s ease;}",
      ".kp-drop:hover,.kp-drop.drag{border-color:#38BDF8;background:rgba(14,165,233,0.14);}",
      ".kp-drop:focus-visible{outline:2px solid #38BDF8;outline-offset:2px;}",
      ".kp-drop.err{border-color:#F87171 !important;background:rgba(239,68,68,0.14) !important;box-shadow:0 0 0 2px rgba(248,113,113,0.32);}",
      ".kp-drop-ico{font-size:1.35rem;line-height:1;}",
      ".kp-drop-main{font-size:0.8rem;font-weight:700;color:#F8FAFC;line-height:1.35;}",
      ".kp-drop-sub{font-size:0.71rem;color:#94A3B8;line-height:1.3;}",
      ".kp-preview{display:flex;align-items:center;gap:0.7rem;flex-wrap:wrap;padding:0.6rem;border-radius:12px;border:1px solid rgba(74,222,128,0.45);background:rgba(20,83,45,0.22);max-width:100%;min-width:0;}",
      ".kp-preview-img{width:64px;height:80px;object-fit:cover;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:#0F172A;flex-shrink:0;cursor:zoom-in;}",
      ".kp-preview-info{flex:1;min-width:140px;display:flex;flex-direction:column;gap:0.35rem;}",
      ".kp-preview-meta{font-size:0.77rem;font-weight:700;color:#86EFAC;line-height:1.35;}",
      ".kp-preview-actions{display:flex;flex-wrap:wrap;gap:0.4rem;}",
      ".kp-btn{display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:0.32rem 0.65rem;border-radius:8px;border:1px solid rgba(148,163,184,0.38);background:rgba(30,41,59,0.92);color:#F8FAFC;font-family:inherit;font-size:0.73rem;font-weight:700;cursor:pointer;}",
      ".kp-btn:hover{border-color:#38BDF8;background:rgba(51,65,85,0.95);}",
      ".kp-btn.danger{border-color:rgba(248,113,113,0.5);background:rgba(239,68,68,0.18);color:#FECACA;}",
      ".kp-err-txt{margin-top:0.35rem;font-size:0.75rem;font-weight:700;color:#FCA5A5;line-height:1.35;}",
      ".kp-busy-txt{margin-top:0.35rem;font-size:0.75rem;font-weight:700;color:#7DD3FC;}",
      ".kp-bill-btn{display:inline-flex;align-items:center;gap:6px;padding:3px 7px 3px 3px;border-radius:9px;border:1px solid rgba(56,189,248,0.42);background:rgba(15,23,42,0.88);color:#BAE6FD;font-family:inherit;font-size:0.71rem;font-weight:700;cursor:pointer;white-space:nowrap;}",
      ".kp-bill-btn:hover{border-color:#FBBF24;color:#FDE68A;}",
      ".kp-bill-btn img{width:34px;height:44px;object-fit:cover;border-radius:6px;display:block;background:#0F172A;}",
      ".kp-no-bill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:0.69rem;font-weight:600;background:rgba(148,163,184,0.12);border:1px solid rgba(148,163,184,0.28);color:#94A3B8;white-space:nowrap;}",
      "#kp-lightbox{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:0.9rem;background:rgba(2,6,23,0.86);backdrop-filter:blur(4px);}",
      ".kp-lb-card{width:100%;max-width:560px;max-height:92vh;display:flex;flex-direction:column;gap:0.65rem;padding:0.9rem;border-radius:16px;background:#0F172A;border:1px solid rgba(148,163,184,0.32);color:#F8FAFC;box-shadow:0 24px 60px rgba(0,0,0,0.65);}",
      ".kp-lb-head{display:flex;align-items:flex-start;justify-content:space-between;gap:0.65rem;}",
      ".kp-lb-title{font-size:0.92rem;font-weight:800;color:#F8FAFC;line-height:1.3;}",
      ".kp-lb-sub{font-size:0.74rem;color:#94A3B8;margin-top:2px;line-height:1.35;word-break:break-word;}",
      ".kp-lb-body{overflow:auto;display:flex;align-items:center;justify-content:center;background:#020617;border-radius:10px;border:1px solid rgba(148,163,184,0.18);padding:0.45rem;max-height:calc(92vh - 96px);}",
      ".kp-lb-body img{max-width:100%;max-height:calc(92vh - 116px);width:auto;height:auto;border-radius:6px;display:block;object-fit:contain;}",
      ".kp-method-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.5rem;margin:0.6rem 0 0.75rem;box-sizing:border-box;max-width:100%;}",
      ".kp-method-tab{display:flex;align-items:center;justify-content:center;gap:6px;padding:0.56rem 0.72rem;border-radius:11px;border:1.5px solid rgba(148,163,184,0.34);background:rgba(15,23,42,0.72);color:#E2E8F0;font-family:inherit;font-size:0.81rem;font-weight:700;cursor:pointer;transition:border-color 0.14s ease,background 0.14s ease,color 0.14s ease;min-width:0;text-align:center;line-height:1.25;}",
      ".kp-method-tab:hover{border-color:#38BDF8;background:rgba(14,165,233,0.14);}",
      ".kp-method-tab:focus-visible{outline:2px solid #38BDF8;outline-offset:2px;}",
      ".kp-method-tab.active{border-color:#38BDF8;background:rgba(14,165,233,0.22);color:#FFFFFF;box-shadow:0 0 0 1px rgba(56,189,248,0.35);}",
      ".kp-method-tab.momo:hover{border-color:#D82D8B;background:rgba(165,0,100,0.18);}",
      ".kp-method-tab.momo.active{border-color:#EC4899;background:linear-gradient(135deg,#A50064,#D82D8B);color:#FFFFFF;box-shadow:0 0 0 1px rgba(244,114,182,0.45);}",
      ".kp-momo-badge{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:999px;font-size:0.68rem;font-weight:800;background:#A50064;color:#FFFFFF;}",
      ".kp-bank-badge{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:999px;font-size:0.68rem;font-weight:800;background:#1D4ED8;color:#FFFFFF;letter-spacing:0.02em;}",
      ".kp-sepay-pill{margin:0.5rem 0 0.7rem;padding:0.58rem 0.75rem;border-radius:11px;border:1px solid rgba(16,185,129,0.45);background:rgba(16,185,129,0.12);color:#065F46;font-size:0.78rem;line-height:1.42;font-weight:600;}",
      "html[data-theme='dark'] .kp-sepay-pill{background:rgba(16,185,129,0.16);border-color:rgba(52,211,153,0.45);color:#A7F3D0;}",
      ".kp-sepay-pill strong{font-weight:800;}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function encodeAt(img, maxEdge, quality) {
    var srcW = img.naturalWidth || img.width || 1;
    var srcH = img.naturalHeight || img.height || 1;
    var longest = Math.max(srcW, srcH);
    var scale = longest > maxEdge ? maxEdge / longest : 1;
    var w = Math.max(1, Math.round(srcW * scale));
    var h = Math.max(1, Math.round(srcH * scale));
    var canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    var dataUrl = canvas.toDataURL("image/jpeg", quality);
    return {
      dataUrl: dataUrl,
      width: w,
      height: h,
      sizeKb: Math.max(1, Math.round((dataUrl.length * 0.75) / 1024))
    };
  }

  function compressFile(file) {
    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error("Chưa chọn file ảnh."));
        return;
      }
      var mime = String(file.type || "").toLowerCase();
      var name = String(file.name || "");
      var looksImage = mime ? /^image\//.test(mime) : IMG_EXT_RE.test(name);
      if (!looksImage) {
        reject(new Error("Vui lòng chọn file ảnh (JPG, PNG, WEBP)."));
        return;
      }
      if (Number(file.size) > MAX_INPUT_BYTES) {
        reject(new Error("Ảnh gốc vượt quá 15 MB. Hãy chọn ảnh chụp màn hình nhẹ hơn."));
        return;
      }
      var reader = new FileReader();
      reader.onerror = function () {
        reject(new Error("Không đọc được file ảnh này. Vui lòng thử ảnh khác."));
      };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () {
          reject(new Error("File ảnh bị lỗi hoặc định dạng không được hỗ trợ."));
        };
        img.onload = function () {
          try {
            var out = encodeAt(img, PASS1_EDGE, PASS1_QUALITY);
            if (out.dataUrl.length > PASS1_TARGET_LEN) {
              out = encodeAt(img, PASS2_EDGE, PASS2_QUALITY);
            }
            if (out.dataUrl.length > PASS2_TARGET_LEN) {
              out = encodeAt(img, PASS3_EDGE, PASS3_QUALITY);
            }
            if (!isSafeDataUrl(out.dataUrl)) {
              reject(new Error("Ảnh sau khi nén vẫn quá lớn. Hãy cắt gọn ảnh chụp bill rồi thử lại."));
              return;
            }
            resolve(out);
          } catch (_err) {
            reject(new Error("Trình duyệt không nén được ảnh này. Hãy thử ảnh JPG/PNG."));
          }
        };
        img.src = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });
  }

  function closeLightbox() {
    if (_activeLightboxCleanup) {
      _activeLightboxCleanup();
      _activeLightboxCleanup = null;
    }
    var old = document.getElementById("kp-lightbox");
    if (old) old.remove();
  }

  function openLightbox(dataUrl, meta) {
    ensureStyles();
    if (!isSafeDataUrl(dataUrl)) return;
    closeLightbox();
    meta = meta || {};

    var title = meta.title || "Minh chứng chuyển khoản";
    var subParts = [];
    if (meta.subtitle) subParts.push(meta.subtitle);
    if (meta.txCode) subParts.push("Mã CK: " + meta.txCode);
    if (meta.amount) subParts.push((Number(meta.amount) || 0).toLocaleString("vi-VN") + "đ");
    if (meta.displayName) subParts.push(meta.displayName);
    var sub = subParts.join(" · ");

    var overlay = document.createElement("div");
    overlay.id = "kp-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", title);
    overlay.innerHTML =
      '<div class="kp-lb-card">' +
        '<div class="kp-lb-head">' +
          '<div>' +
            '<div class="kp-lb-title">' + esc(title) + '</div>' +
            (sub ? '<div class="kp-lb-sub">' + esc(sub) + '</div>' : '') +
          '</div>' +
          '<button type="button" class="kp-btn" id="kp-lb-close" aria-label="Đóng xem ảnh">✕ Đóng</button>' +
        '</div>' +
        '<div class="kp-lb-body">' +
          '<img src="' + dataUrl + '" alt="' + esc(title) + '" />' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    var closeBtn = overlay.querySelector("#kp-lb-close");
    if (closeBtn) closeBtn.focus();

    function onKey(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeLightbox();
      }
    }
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeLightbox();
    });
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    window.addEventListener("keydown", onKey, true);
    _activeLightboxCleanup = function () {
      window.removeEventListener("keydown", onKey, true);
    };
  }

  function renderThumbButton(proofImage, itemId) {
    ensureStyles();
    if (!isSafeDataUrl(proofImage)) {
      return '<span class="kp-no-bill">Chưa có ảnh</span>';
    }
    return (
      '<button type="button" class="kp-bill-btn" data-kp-view="' + esc(itemId) + '" title="Xem ảnh minh chứng CK">' +
        '<img src="' + proofImage + '" alt="Bill CK" />' +
        '<span>Xem</span>' +
      '</button>'
    );
  }

  function bindThumbButtons(rootEl, lookupFn) {
    if (!rootEl || typeof lookupFn !== "function") return;
    ensureStyles();
    rootEl.querySelectorAll("[data-kp-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-kp-view");
        var info = lookupFn(id);
        if (!info) return;
        if (typeof info === "string") {
          openLightbox(info, { title: "Minh chứng chuyển khoản" });
        } else {
          openLightbox(info.dataUrl || info.proofImage, info);
        }
      });
    });
  }

  function highlightError(containerEl, message) {
    ensureStyles();
    if (!containerEl) return;
    var drop = containerEl.querySelector(".kp-drop");
    if (drop) drop.classList.add("err");
    var errEl = containerEl.querySelector(".kp-err-txt");
    if (!errEl) {
      errEl = document.createElement("div");
      errEl.className = "kp-err-txt";
      var wrap = containerEl.querySelector(".kp-wrap") || containerEl;
      wrap.appendChild(errEl);
    }
    errEl.textContent = message || "Bạn cần tải ảnh minh chứng chuyển khoản trước khi gửi duyệt.";
    if (typeof containerEl.scrollIntoView === "function") {
      try {
        containerEl.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (_e) {
        containerEl.scrollIntoView();
      }
    }
  }

  function mountUploader(containerEl, stateRef, opts) {
    ensureStyles();
    if (!containerEl || !stateRef) return function () {};
    opts = opts || {};
    var idPrefix = String(opts.idPrefix || "kp").replace(/[^a-z0-9_-]/gi, "");
    var inputId = idPrefix + "-proof-file";
    var pasteTarget = opts.pasteTarget || containerEl;

    if (typeof stateRef._cleanupPaste === "function") {
      stateRef._cleanupPaste();
      stateRef._cleanupPaste = null;
    }

    function notify() {
      if (typeof opts.onChange === "function") {
        try { opts.onChange(stateRef); } catch (_e) {}
      }
    }

    function processFile(file) {
      if (!file) return;
      stateRef.busy = true;
      stateRef.error = "";
      render();
      compressFile(file).then(function (out) {
        stateRef.dataUrl = out.dataUrl;
        stateRef.width = out.width;
        stateRef.height = out.height;
        stateRef.sizeKb = out.sizeKb;
        stateRef.error = "";
        stateRef.busy = false;
        render();
        notify();
      }).catch(function (err) {
        stateRef.dataUrl = "";
        stateRef.width = 0;
        stateRef.height = 0;
        stateRef.sizeKb = 0;
        stateRef.busy = false;
        stateRef.error = err && err.message ? err.message : "Không xử lý được ảnh.";
        render();
        notify();
      });
    }

    function render() {
      var hasImg = isSafeDataUrl(stateRef.dataUrl);
      var isBank = Boolean(opts && opts.isBank);
      var bankLabel = String((opts && opts.bankName) || "").trim();
      var lblText = isBank
        ? ("📸 Minh chứng chuyển khoản" + (bankLabel ? (" (" + esc(bankLabel) + ")") : ""))
        : "📸 Minh chứng chuyển tiền MoMo";
      var dropAria = isBank
        ? "Chọn ảnh minh chứng chuyển khoản ngân hàng"
        : "Chọn ảnh minh chứng chuyển tiền MoMo";
      var dropMain = isBank
        ? "Chọn ảnh bill chuyển khoản ngân hàng, kéo thả hoặc nhấn Ctrl+V để dán"
        : "Chọn ảnh bill chuyển tiền MoMo, kéo thả hoặc nhấn Ctrl+V để dán";
      var bodyHtml;
      if (hasImg) {
        bodyHtml =
          '<div class="kp-preview">' +
            '<img class="kp-preview-img" id="' + esc(idPrefix) + '-proof-thumb" src="' + stateRef.dataUrl + '" alt="Ảnh minh chứng CK đã chọn" />' +
            '<div class="kp-preview-info">' +
              '<div class="kp-preview-meta">✓ Đã đính kèm (' + esc(stateRef.sizeKb) + ' KB · ' + esc(stateRef.width) + '×' + esc(stateRef.height) + ')</div>' +
              '<div class="kp-preview-actions">' +
                '<button type="button" class="kp-btn" id="' + esc(idPrefix) + '-proof-zoom">🔍 Xem lớn</button>' +
                '<button type="button" class="kp-btn danger" id="' + esc(idPrefix) + '-proof-clear">✕ Đổi ảnh</button>' +
              '</div>' +
            '</div>' +
          '</div>';
      } else {
        bodyHtml =
          '<div class="kp-drop' + (stateRef.error ? " err" : "") + '" id="' + esc(idPrefix) + '-proof-drop" role="button" tabindex="0" aria-label="' + esc(dropAria) + '">' +
            '<div class="kp-drop-ico" aria-hidden="true">🧾</div>' +
            '<div class="kp-drop-main">' + esc(dropMain) + '</div>' +
            '<div class="kp-drop-sub">Hỗ trợ JPG, PNG, WEBP · Tự động nén nhẹ để duyệt nhanh</div>' +
          '</div>';
      }

      containerEl.innerHTML =
        '<div class="kp-wrap">' +
          '<label class="kp-label" for="' + esc(inputId) + '">' + lblText + ' <span class="kp-req">*Bắt buộc</span></label>' +
          '<input type="file" accept="image/*" id="' + esc(inputId) + '" class="kp-file-input" />' +
          bodyHtml +
          (stateRef.busy ? '<div class="kp-busy-txt">⏳ Đang nén ảnh...</div>' : '') +
          (stateRef.error ? '<div class="kp-err-txt">' + esc(stateRef.error) + '</div>' : '') +
        '</div>';

      var fileInput = containerEl.querySelector("#" + inputId);
      if (fileInput) {
        fileInput.addEventListener("change", function () {
          var f = fileInput.files && fileInput.files[0];
          if (f) processFile(f);
        });
      }

      if (hasImg) {
        var zoomFn = function () {
          openLightbox(stateRef.dataUrl, {
            title: "Ảnh minh chứng CK đã chọn",
            subtitle: stateRef.sizeKb + " KB · " + stateRef.width + "×" + stateRef.height
          });
        };
        var thumb = containerEl.querySelector("#" + idPrefix + "-proof-thumb");
        var zoomBtn = containerEl.querySelector("#" + idPrefix + "-proof-zoom");
        var clearBtn = containerEl.querySelector("#" + idPrefix + "-proof-clear");
        if (thumb) thumb.addEventListener("click", zoomFn);
        if (zoomBtn) zoomBtn.addEventListener("click", zoomFn);
        if (clearBtn) {
          clearBtn.addEventListener("click", function () {
            stateRef.dataUrl = "";
            stateRef.width = 0;
            stateRef.height = 0;
            stateRef.sizeKb = 0;
            stateRef.error = "";
            stateRef.busy = false;
            if (fileInput) fileInput.value = "";
            render();
            notify();
          });
        }
      } else {
        var drop = containerEl.querySelector("#" + idPrefix + "-proof-drop");
        if (drop && fileInput) {
          drop.addEventListener("click", function () { fileInput.click(); });
          drop.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInput.click();
            }
          });
          drop.addEventListener("dragover", function (e) {
            e.preventDefault();
            drop.classList.add("drag");
          });
          drop.addEventListener("dragleave", function () {
            drop.classList.remove("drag");
          });
          drop.addEventListener("drop", function (e) {
            e.preventDefault();
            drop.classList.remove("drag");
            var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
            if (f) processFile(f);
          });
        }
      }
    }

    function onPaste(e) {
      if (!document.body.contains(containerEl)) return;
      var cd = e.clipboardData;
      if (!cd || !cd.items) return;
      for (var i = 0; i < cd.items.length; i++) {
        var it = cd.items[i];
        if (it && it.kind === "file" && /^image\//i.test(it.type || "")) {
          var f = it.getAsFile();
          if (f) {
            e.preventDefault();
            processFile(f);
            break;
          }
        }
      }
    }

    pasteTarget.addEventListener("paste", onPaste);
    var cleanup = function () {
      pasteTarget.removeEventListener("paste", onPaste);
    };
    stateRef._cleanupPaste = cleanup;
    render();
    return cleanup;
  }

  function makeDemoReceiptDataUrl(info) {
    info = info || {};
    var key = [info.txCode || "", info.amount || "", info.displayName || "", info.bank || ""].join("|");
    if (_demoCache[key]) return _demoCache[key];
    var canvas = document.createElement("canvas");
    canvas.width = 420;
    canvas.height = 600;
    var ctx = canvas.getContext("2d");

    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(0, 0, 420, 600);

    var isCustomBank = Boolean(info.bank && !/momo/i.test(String(info.bank)));
    var grad = ctx.createLinearGradient(0, 0, 420, 145);
    if (isCustomBank) {
      grad.addColorStop(0, "#0B3B8C");
      grad.addColorStop(1, "#0EA5E9");
    } else {
      grad.addColorStop(0, "#A50064");
      grad.addColorStop(1, "#D82D8B");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 420, 145);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 22px system-ui, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(isCustomBank ? (String(info.bank) + " · eBanking") : "Ví MoMo · Chuyển tiền", 210, 48);

    ctx.beginPath();
    ctx.arc(210, 102, 26, 0, Math.PI * 2);
    ctx.fillStyle = "#22C55E";
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(197, 102);
    ctx.lineTo(207, 112);
    ctx.lineTo(225, 92);
    ctx.stroke();

    ctx.fillStyle = "#0F172A";
    ctx.font = "bold 17px system-ui, Segoe UI, sans-serif";
    ctx.fillText("Chuyển tiền thành công", 210, 182);

    var amtText = (Number(info.amount) || 20000).toLocaleString("vi-VN") + " VND";
    ctx.fillStyle = isCustomBank ? "#0284C7" : "#A50064";
    ctx.font = "bold 34px system-ui, Segoe UI, sans-serif";
    ctx.fillText(amtText, 210, 228);

    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(28, 254);
    ctx.lineTo(392, 254);
    ctx.stroke();

    var rows = [
      ["Người nhận", "NGUYEN DUC THINH"],
      [isCustomBank ? "Số tài khoản" : "Ví nhận", isCustomBank ? ("0876526310 (" + String(info.bank) + ")") : "0876526310 (Ví MoMo)"],
      ["Người chuyển", String(info.displayName || "Học viên Demo")],
      ["Nội dung CK", String(info.txCode || "KETVIP DEMO")],
      ["Thời gian", String(info.time || "Hôm nay · 10:15")],
      ["Mã giao dịch", "FT" + String(Math.abs(key.length * 91827 + 441235)).slice(0, 10)]
    ];

    var y = 290;
    rows.forEach(function (pair) {
      ctx.textAlign = "left";
      ctx.fillStyle = "#64748B";
      ctx.font = "600 13px system-ui, Segoe UI, sans-serif";
      ctx.fillText(pair[0], 30, y);

      ctx.textAlign = "right";
      ctx.fillStyle = "#0F172A";
      ctx.font = "bold 14px system-ui, Segoe UI, sans-serif";
      ctx.fillText(pair[1], 390, y);

      y += 42;
    });

    ctx.fillStyle = "#E2E8F0";
    ctx.fillRect(28, 535, 364, 42);
    ctx.textAlign = "center";
    ctx.fillStyle = "#475569";
    ctx.font = "bold 12px system-ui, Segoe UI, sans-serif";
    ctx.fillText("MINH CHỨNG MẪU DEMO · KHÔNG PHẢI GIAO DỊCH THẬT", 210, 560);

    var url = canvas.toDataURL("image/jpeg", 0.78);
    _demoCache[key] = url;
    return url;
  }

  var BANK_LIST = [
    { id: "MOMO", name: "Ví điện tử MoMo", shortName: "MoMo", isWallet: true },
    { id: "MB", name: "MBBank", shortName: "MBBank" },
    { id: "VCB", name: "Vietcombank", shortName: "Vietcombank" },
    { id: "TCB", name: "Techcombank", shortName: "Techcombank" },
    { id: "ACB", name: "ACB", shortName: "ACB" },
    { id: "BIDV", name: "BIDV", shortName: "BIDV" },
    { id: "ICB", name: "VietinBank", shortName: "VietinBank" },
    { id: "VPB", name: "VPBank", shortName: "VPBank" },
    { id: "TPB", name: "TPBank", shortName: "TPBank" },
    { id: "STB", name: "Sacombank", shortName: "Sacombank" },
    { id: "VBA", name: "Agribank", shortName: "Agribank" },
    { id: "MSB", name: "MSB", shortName: "MSB" },
    { id: "OCB", name: "OCB", shortName: "OCB" },
    { id: "SHB", name: "SHB", shortName: "SHB" },
    { id: "VIB", name: "VIB", shortName: "VIB" },
    { id: "HDB", name: "HDBank", shortName: "HDBank" },
    { id: "LPB", name: "LPBank", shortName: "LPBank" },
    { id: "CAKE", name: "CAKE by VPBank", shortName: "CAKE" },
    { id: "TIMO", name: "Timo by BVBank", shortName: "Timo" },
    { id: "SCB", name: "SCB", shortName: "SCB" },
    { id: "EIB", name: "Eximbank", shortName: "Eximbank" },
    { id: "NAB", name: "Nam A Bank", shortName: "Nam A Bank" },
    { id: "BAB", name: "Bac A Bank", shortName: "Bac A Bank" },
    { id: "SEAB", name: "SeABank", shortName: "SeABank" },
    { id: "VIETBANK", name: "VietBank", shortName: "VietBank" },
    { id: "ABB", name: "ABBank", shortName: "ABBank" },
    { id: "KLB", name: "KienlongBank", shortName: "KienlongBank" },
    { id: "PVCB", name: "PVcomBank", shortName: "PVcomBank" },
    { id: "WVN", name: "Woori Bank", shortName: "Woori Bank" },
    { id: "SHBVN", name: "Shinhan Bank", shortName: "Shinhan Bank" },
    { id: "OCEANBANK", name: "MBV / OceanBank", shortName: "MBV / OceanBank" }
  ];

  var BANK_NAMES = {};
  BANK_LIST.forEach(function (b) { BANK_NAMES[b.id] = b.name; });

  function getBankName(bankId) {
    var id = String(bankId || "").trim().toUpperCase();
    return BANK_NAMES[id] || id;
  }

  function toAsciiUpper(raw) {
    var s = String(raw || "");
    if (typeof s.normalize === "function") {
      s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    return s
      .replace(/[đĐ]/g, "D")
      .toUpperCase()
      .replace(/[^A-Z0-9 ]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 80);
  }

  function cleanMomoPhone(raw) {
    return String(raw || "").replace(/\D+/g, "");
  }

  function cleanAccountNo(raw, bankId) {
    var id = String(bankId || "").trim().toUpperCase();
    if (!id || id === "MOMO") return cleanMomoPhone(raw);
    return String(raw || "").replace(/[^0-9A-Za-z]/g, "").slice(0, 30);
  }

  function isValidAccountNo(raw, bankId) {
    var id = String(bankId || "").trim().toUpperCase();
    var cleaned = cleanAccountNo(raw, id);
    if (!id || id === "MOMO") {
      return cleaned.length >= 9 && cleaned.length <= 12;
    }
    return /^[0-9A-Za-z]{4,30}$/.test(cleaned);
  }

  function applyReceiveConfig(targetCfg, rawDoc) {
    if (!targetCfg || typeof targetCfg !== "object" || !rawDoc || typeof rawDoc !== "object") {
      return targetCfg;
    }
    if (rawDoc.contactZalo !== undefined) targetCfg.contactZalo = String(rawDoc.contactZalo || "");
    if (rawDoc.momoPhone !== undefined) {
      var cleanPhone = cleanMomoPhone(rawDoc.momoPhone);
      if (cleanPhone.length >= 9 && cleanPhone.length <= 12) {
        targetCfg.momoPhone = cleanPhone;
      }
    }
    if (rawDoc.momoName !== undefined && String(rawDoc.momoName || "").trim()) {
      targetCfg.momoName = String(rawDoc.momoName).trim();
    } else if (!String(targetCfg.momoName || "").trim() && rawDoc.accountName) {
      targetCfg.momoName = String(rawDoc.accountName).trim();
    }
    targetCfg.momoEnabled = true;

    if (rawDoc.payMethod === "bank" || rawDoc.payMethod === "momo") {
      targetCfg.payMethod = rawDoc.payMethod;
    }
    if (rawDoc.bankId !== undefined) {
      targetCfg.bankId = String(rawDoc.bankId || "").trim().toUpperCase();
    }
    if (rawDoc.bankName !== undefined) {
      targetCfg.bankName = String(rawDoc.bankName || "").trim();
    }
    if (rawDoc.accountNo !== undefined) {
      targetCfg.accountNo = cleanAccountNo(
        rawDoc.accountNo,
        targetCfg.bankId || (targetCfg.payMethod === "bank" ? "BANK" : "MOMO")
      );
    }
    if (rawDoc.accountName !== undefined) {
      targetCfg.accountName = toAsciiUpper(rawDoc.accountName);
    }
    if (rawDoc.sepayAutoEnabled !== undefined) {
      targetCfg.sepayAutoEnabled = Boolean(rawDoc.sepayAutoEnabled);
    }
    return targetCfg;
  }

  function normalizeReceiveConfig(cfg) {
    cfg = cfg || {};
    var explicitMethod = String(cfg.payMethod || "").trim().toLowerCase();
    var rawBankId = String(cfg.bankId || "").trim().toUpperCase();
    var wantBank = (explicitMethod === "bank") || (!explicitMethod && Boolean(rawBankId) && rawBankId !== "MOMO");
    if (wantBank && rawBankId && rawBankId !== "MOMO") {
      var bankAcc = cleanAccountNo(cfg.accountNo, rawBankId);
      if (isValidAccountNo(bankAcc, rawBankId)) {
        var resolvedName = String(cfg.bankName || "").trim() || getBankName(rawBankId);
        return {
          method: "bank",
          isBank: true,
          sepayAutoEnabled: Boolean(cfg.sepayAutoEnabled),
          bankId: rawBankId,
          bankName: resolvedName,
          accountNo: bankAcc,
          accountName: toAsciiUpper(cfg.accountName || cfg.momoName || ""),
          badgeClass: "kp-bank-badge",
          badgeText: rawBankId,
          methodText: resolvedName,
          accountLabel: "Số tài khoản",
          holderLabel: "Chủ tài khoản",
          scanHint: "Quét mã bằng app Ngân hàng (VietQR)",
          kickerSuffix: "VIETQR TỰ ĐỘNG",
          noteLabel: "Ghi chú chuyển khoản (tùy chọn):",
          notePlaceholder: "VD: Tên người chuyển, ngân hàng, giờ chuyển",
          submitVerb: "chuyển khoản",
          orderTag: rawBankId
        };
      }
    }
    return {
      method: "momo",
      isBank: false,
      sepayAutoEnabled: false,
      bankId: "MOMO",
      bankName: "Ví điện tử MoMo",
      accountNo: cleanMomoPhone(cfg.momoPhone),
      accountName: toAsciiUpper(cfg.momoName || cfg.accountName || ""),
      badgeClass: "kp-momo-badge",
      badgeText: "MoMo",
      methodText: "Ví điện tử MoMo",
      accountLabel: "SĐT MoMo",
      holderLabel: "Chủ ví MoMo",
      scanHint: "Quét mã bằng ứng dụng Ví MoMo",
      kickerSuffix: "VÍ MOMO TỰ ĐỘNG",
      noteLabel: "Ghi chú chuyển tiền MoMo (tùy chọn):",
      notePlaceholder: "VD: Tên người chuyển MoMo, giờ chuyển",
      submitVerb: "chuyển MoMo",
      orderTag: "momo"
    };
  }

  function isMomoReady(cfg) {
    if (!cfg || cfg.momoEnabled === false) return false;
    var p = cleanMomoPhone(cfg.momoPhone);
    return p.length >= 9 && p.length <= 12;
  }

  function buildReceiveQrUrl(cfg, amount, txCode) {
    if (!cfg) return "";
    var rc = normalizeReceiveConfig(cfg);
    if (!isValidAccountNo(rc.accountNo, rc.bankId)) return "";
    var params = [
      "amount=" + encodeURIComponent(String(Number(amount) || 0)),
      "addInfo=" + encodeURIComponent(String(txCode || ""))
    ];
    if (rc.accountName) params.push("accountName=" + encodeURIComponent(rc.accountName));
    return "https://img.vietqr.io/image/" + encodeURIComponent(rc.bankId) + "-" + encodeURIComponent(rc.accountNo) + "-compact2.png?" + params.join("&");
  }

  function buildMomoQrUrl(cfg, amount, txCode) {
    return buildReceiveQrUrl(cfg, amount, txCode);
  }

  function renderPayMethodTabs() {
    // Active payment method is managed centrally by Admin in config/payment.
    return "";
  }

  function formatOrderNote(noteText, payMethod) {
    var clean = String(noteText || "").trim();
    var m = String(payMethod || "").trim();
    if (!m) return clean.slice(0, 200);
    if (m.toLowerCase() === "momo") {
      if (!/^\[MoMo\]/i.test(clean)) {
        clean = clean ? ("[MoMo] " + clean) : "[MoMo]";
      }
    } else if (!/^\[[^\]]+\]/.test(clean)) {
      var tag = m.toLowerCase() === "bank"
        ? "VietQR"
        : m.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
      if (tag) clean = clean ? ("[" + tag + "] " + clean) : ("[" + tag + "]");
    }
    return clean.slice(0, 200);
  }

  function renderAutoBanner(rc) {
    ensureStyles();
    if (!rc || !rc.isBank || !rc.sepayAutoEnabled) return "";
    return '<div class="kp-sepay-pill" role="status">' +
      '⚡ <strong>Tự duyệt tự động qua SePay (15–45 giây):</strong> chuyển đúng số tiền &amp; nội dung CK để hệ thống tự mở khóa ngay (chỉ cần tải ảnh bill bên dưới nếu sau 2 phút chưa tự mở).' +
    '</div>';
  }

  function startAutoPoll(opts) {
    opts = opts || {};
    if (!opts.enabled || !opts.isLoggedIn) return function () {};
    if (typeof opts.refresh !== "function" || typeof opts.isUnlocked !== "function") return function () {};
    if (opts.isUnlocked()) return function () {};
    var intervalMs = Math.max(4000, Number(opts.intervalMs) || 8000);
    var maxAttempts = Math.max(1, Number(opts.maxAttempts) || 25);
    var stopped = false;
    var busy = false;
    var attempts = 0;
    var timer = setInterval(function () {
      if (stopped || busy) return;
      if (attempts >= maxAttempts) {
        stop();
        return;
      }
      if (opts.isUnlocked()) {
        stop();
        if (typeof opts.onUnlocked === "function") {
          try { opts.onUnlocked(); } catch (_e) {}
        }
        return;
      }
      attempts += 1;
      busy = true;
      Promise.resolve()
        .then(function () { return opts.refresh({ force: true, includeRequests: false }); })
        .catch(function () {})
        .then(function () {
          busy = false;
          if (stopped) return;
          if (opts.isUnlocked()) {
            stop();
            if (typeof opts.onUnlocked === "function") {
              try { opts.onUnlocked(); } catch (_e) {}
            }
          }
        });
    }, intervalMs);

    function stop() {
      if (stopped) return;
      stopped = true;
      clearInterval(timer);
    }
    return stop;
  }

  window.KETProof = {
    MAX_DATA_URL_LEN: MAX_DATA_URL_LEN,
    BANK_LIST: BANK_LIST,
    BANK_NAMES: BANK_NAMES,
    getBankName: getBankName,
    toAsciiUpper: toAsciiUpper,
    cleanAccountNo: cleanAccountNo,
    isValidAccountNo: isValidAccountNo,
    applyReceiveConfig: applyReceiveConfig,
    normalizeReceiveConfig: normalizeReceiveConfig,
    buildReceiveQrUrl: buildReceiveQrUrl,
    renderAutoBanner: renderAutoBanner,
    startAutoPoll: startAutoPoll,
    isSafeDataUrl: isSafeDataUrl,
    compressFile: compressFile,
    mountUploader: mountUploader,
    highlightError: highlightError,
    renderThumbButton: renderThumbButton,
    bindThumbButtons: bindThumbButtons,
    openLightbox: openLightbox,
    closeLightbox: closeLightbox,
    makeDemoReceiptDataUrl: makeDemoReceiptDataUrl,
    cleanMomoPhone: cleanMomoPhone,
    isMomoReady: isMomoReady,
    buildMomoQrUrl: buildMomoQrUrl,
    renderPayMethodTabs: renderPayMethodTabs,
    formatOrderNote: formatOrderNote
  };
})();
