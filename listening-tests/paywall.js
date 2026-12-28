/*
 * CEFR Listening A1–C2 — Free Tier (2 tests/level = 12 free),
 * 20.000đ VietQR Paywall, Firestore Entitlements & Custom Admin Tests Loader.
 */
(function () {
  "use strict";

  var DEFAULT_PRICE = 20000;
  var FREE_PER_LEVEL = 2;

  var DEFAULT_PAYMENT_CFG = {
    bankId: "MB",
    bankName: "MBBank",
    accountNo: "0876526310",
    accountName: "NGUYEN DUC THINH",
    amount: DEFAULT_PRICE,
    notePrefix: "KETVIP",
    contactZalo: "0876526310",
    momoPhone: "",
    momoName: "",
    momoEnabled: false
  };

  var _entitlement = { active: false, vipAll: false, loaded: false, plan: "free", note: "" };
  var _payCfg = Object.assign({}, DEFAULT_PAYMENT_CFG);
  var _requests = [];
  var _customTests = [];
  var _simulateFree = false;
  var _onUpdateCbs = [];
  var _activeProofState = null;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatVnd(n) {
    return (Number(n) || DEFAULT_PRICE).toLocaleString("vi-VN") + "đ";
  }

  function getAuth() {
    return window.KETAuth || null;
  }

  function getFb() {
    var a = getAuth();
    return a && a._fb ? a._fb : null;
  }

  function getUser() {
    var a = getAuth();
    return a && typeof a.getUser === "function" ? a.getUser() : null;
  }

  function isAdminReal() {
    var a = getAuth();
    var u = getUser();
    return Boolean(a && typeof a.isAdmin === "function" && u && a.isAdmin(u));
  }

  function isCtvReal() {
    var a = getAuth();
    var u = getUser();
    return Boolean(a && typeof a.isCtv === "function" && u && a.isCtv(u));
  }

  function isVipActive() {
    if (_simulateFree) return false;
    if (window.LMSAutoVip && window.LMSAutoVip.isUnlocked(_entitlement)) return true;
    if (isAdminReal() || isCtvReal() || _entitlement.active || _entitlement.vipAll) return true;
    if (window.KETMonthlyVip && window.KETMonthlyVip.isCurrentUserVip()) return true;
    return Boolean(window.KETReferral && window.KETReferral.isFreeUnlocked("listening"));
  }

  function isTestUnlocked(test) {
    if (!test) return false;
    if (test.free === true || Number(test.index) <= FREE_PER_LEVEL) return true;
    return isVipActive();
  }

  function getTxCode() {
    var u = getUser();
    var prefix = String(_payCfg.notePrefix || "KETVIP").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8) || "KETVIP";
    var suffix = u && u.uid ? u.uid.replace(/[^a-zA-Z0-9]/g, "").slice(0, 6).toUpperCase() : "GUEST";
    return prefix + " " + suffix;
  }

  function buildVietQrUrl(cfg, txCode) {
    cfg = cfg || _payCfg;
    var bankId = String(cfg.bankId || "").trim();
    var acc = String(cfg.accountNo || "").trim().replace(/\s+/g, "");
    if (!bankId || !acc) return "";
    var amt = Number(cfg.amount) || DEFAULT_PRICE;
    var name = String(cfg.accountName || "").trim();
    return "https://img.vietqr.io/image/" + encodeURIComponent(bankId) + "-" + encodeURIComponent(acc) +
      "-compact2.png?amount=" + encodeURIComponent(String(amt)) +
      "&addInfo=" + encodeURIComponent(txCode || getTxCode()) +
      (name ? "&accountName=" + encodeURIComponent(name) : "");
  }

  function emitChange() {
    _onUpdateCbs.forEach(function (fn) {
      try { fn(); } catch (_e) {}
    });
  }

  function onChange(cb) {
    if (typeof cb === "function") _onUpdateCbs.push(cb);
  }

  function setSimulateFree(val) {
    _simulateFree = Boolean(val);
    emitChange();
  }

  function applyPaymentConfig(d) {
    if (!d || typeof d !== "object") return;
    if (d.bankId !== undefined && d.bankId) _payCfg.bankId = String(d.bankId);
    if (d.bankName !== undefined && d.bankName) _payCfg.bankName = String(d.bankName);
    if (d.accountNo !== undefined && d.accountNo) _payCfg.accountNo = String(d.accountNo);
    if (d.accountName !== undefined && d.accountName) _payCfg.accountName = String(d.accountName);
    if (d.notePrefix !== undefined && d.notePrefix) _payCfg.notePrefix = String(d.notePrefix);
    if (d.contactZalo !== undefined) _payCfg.contactZalo = String(d.contactZalo || "");
    if (d.amount !== undefined && Number(d.amount) >= 1000) _payCfg.amount = Number(d.amount);
    if (d.momoPhone !== undefined) {
      _payCfg.momoPhone = window.KETProof && window.KETProof.cleanMomoPhone
        ? window.KETProof.cleanMomoPhone(d.momoPhone)
        : String(d.momoPhone || "").replace(/\D+/g, "");
    }
    if (d.momoName !== undefined) _payCfg.momoName = String(d.momoName || "").trim();
    if (d.momoEnabled !== undefined) _payCfg.momoEnabled = Boolean(d.momoEnabled);
    if (!Number(_payCfg.amount) || Number(_payCfg.amount) < 1000) _payCfg.amount = DEFAULT_PRICE;
  }

  async function refreshFromCloud() {
    var fb = getFb();
    if (!fb) {
      _entitlement.loaded = true;
      emitChange();
      return;
    }
    var fs = fb.fsMod;
    var db = fb.db;
    var user = getUser();

    var jobs = [
      fs.getDoc(fs.doc(db, "config", "payment")).then(function (snap) {
        if (snap.exists()) {
          var d = snap.data() || {};
          applyPaymentConfig(d);
          if (window.KETReferral && Array.isArray(d.referralCodes)) {
            window.KETReferral.setCodesFromConfig(d.referralCodes);
          }
          if (window.KETMonthlyVip && Array.isArray(d.monthlyVipHashes)) {
            window.KETMonthlyVip.setHashesFromConfig(d.monthlyVipHashes);
          }
          if (window.KETOrderNotify && typeof window.KETOrderNotify.setConfigFromPayment === "function") {
            window.KETOrderNotify.setConfigFromPayment(d);
          }
        }
      }).catch(function () {}),
      fs.getDocs(fs.collection(db, "custom_tests")).then(function (qs) {
        var list = [];
        qs.forEach(function (d) {
          var data = d.data() || {};
          if (data && data.id && data.level && Array.isArray(data.parts)) {
            data._docId = d.id;
            data.isCustom = true;
            list.push(data);
          }
        });
        _customTests = list;
      }).catch(function () {})
    ];

    if (user && user.uid) {
      if (getAuth() && typeof getAuth().refreshCtvStatus === "function") {
        jobs.push(getAuth().refreshCtvStatus(user).catch(function () {}));
      }
      jobs.push(
        fs.getDoc(fs.doc(db, "entitlements", user.uid)).then(function (snap) {
          if (snap.exists()) {
            var d = snap.data() || {};
            _entitlement = {
              active: Boolean(d.active),
              vipAll: Boolean(d.vipAll),
              loaded: true,
              plan: d.plan || (d.active || d.vipAll ? "vip_20k" : "free"),
              note: d.note || ""
            };
          } else {
            _entitlement = { active: false, vipAll: false, loaded: true, plan: "free", note: "" };
          }
        }).catch(function () {
          _entitlement.loaded = true;
        })
      );
      jobs.push(
        fs.getDocs(fs.query(
          fs.collection(db, "payment_requests"),
          fs.where("uid", "==", user.uid)
        )).then(function (qs) {
          var list = [];
          qs.forEach(function (d) {
            var row = d.data() || {};
            row.id = d.id;
            list.push(row);
          });
          list.sort(function (a, b) {
            var ta = a.createdAt && a.createdAt.seconds ? a.createdAt.seconds : 0;
            var tb = b.createdAt && b.createdAt.seconds ? b.createdAt.seconds : 0;
            return tb - ta;
          });
          _requests = list;
        }).catch(function () {})
      );
    } else {
      _entitlement = { active: false, vipAll: false, loaded: true, plan: "free", note: "" };
      _requests = [];
    }

    await Promise.all(jobs);
    emitChange();
  }

  async function submitPaymentRequest(noteText, finalAmount, referralCode, proof) {
    var proofApi = window.KETProof;
    if (!proofApi || !proofApi.isSafeDataUrl(proof && proof.dataUrl)) {
      return { ok: false, message: "⚠ Bạn bắt buộc phải đính kèm ảnh chụp minh chứng chuyển khoản trước khi gửi duyệt." };
    }
    var fb = getFb();
    var user = getUser();
    if (!fb || !user) {
      return { ok: false, message: "Bạn cần đăng nhập Google và bật Firebase thật để gửi yêu cầu duyệt 20.000đ." };
    }
    try {
      var fs = fb.fsMod;
      var amt = Number(finalAmount) || Number(_payCfg.amount) || DEFAULT_PRICE;
      var payload = {
        uid: user.uid,
        email: user.email || "",
        displayName: user.displayName || (user.email ? user.email.split("@")[0] : "Học viên"),
        amount: amt,
        txCode: getTxCode() + (referralCode ? (" " + referralCode) : ""),
        referralCode: String(referralCode || ""),
        note: String(noteText || "").trim().slice(0, 200),
        proofImage: proof.dataUrl,
        proofMeta: {
          width: Number(proof.width) || 0,
          height: Number(proof.height) || 0,
          sizeKb: Number(proof.sizeKb) || 0
        },
        status: "pending",
        createdAt: fs.serverTimestamp()
      };
      var docRef = await fs.addDoc(fs.collection(fb.db, "payment_requests"), payload);
      if (window.KETOrderNotify && typeof window.KETOrderNotify.notifyNewOrder === "function") {
        window.KETOrderNotify.notifyNewOrder({
          reqId: docRef.id,
          displayName: payload.displayName,
          email: payload.email,
          product: "listening_vip",
          productLabel: "Listening A1–C2 VIP",
          amount: payload.amount,
          txCode: payload.txCode,
          referralCode: payload.referralCode,
          note: payload.note,
          proofImage: payload.proofImage
        }).catch(function () {});
      }
      payload.id = docRef.id;
      payload.createdAt = { seconds: Math.floor(Date.now() / 1000) };
      _requests.unshift(payload);
      emitChange();
      return { ok: true, id: docRef.id };
    } catch (err) {
      return { ok: false, message: "Gửi yêu cầu thất bại: " + (err && err.message ? err.message : "kiểm tra Firestore Rules.") };
    }
  }

  function copyText(txt, btnEl) {
    var orig = btnEl ? btnEl.textContent : "";
    function done() {
      if (btnEl) {
        btnEl.textContent = "✓ Đã copy";
        setTimeout(function () { btnEl.textContent = orig; }, 1600);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done).catch(fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_e) {}
      ta.remove();
      done();
    }
  }

  function closeModal() {
    if (_activeProofState && typeof _activeProofState._cleanupPaste === "function") {
      _activeProofState._cleanupPaste();
      _activeProofState._cleanupPaste = null;
    }
    _activeProofState = null;
    var m = document.getElementById("paywall-modal");
    if (m) m.remove();
  }

  function openUpgradeModal(triggerTest) {
    closeModal();
    var basePrice = Number(_payCfg.amount) || DEFAULT_PRICE;
    var initHasBank = Boolean(_payCfg.bankId && _payCfg.accountNo);
    var initMomoReady = Boolean(window.KETProof && typeof window.KETProof.isMomoReady === "function" && window.KETProof.isMomoReady(_payCfg));
    var payMethod = (!initHasBank && initMomoReady) ? "momo" : "bank";
    var draftNote = "";
    var refMsgText = "";
    var refMsgKind = "";
    var proofState = { dataUrl: "", width: 0, height: 0, sizeKb: 0, error: "", busy: false, _cleanupPaste: null };
    _activeProofState = proofState;

    var overlay = document.createElement("div");
    overlay.id = "paywall-modal";
    overlay.className = "lt-modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "pw-title");
    document.body.appendChild(overlay);

    var triggerText = triggerTest
      ? 'Đề <strong>' + esc(triggerTest.level) + ' · ' + esc(triggerTest.title) + '</strong> thuộc gói Full VIP.'
      : 'Mỗi cấp độ có <strong>2 đề miễn phí</strong> (tổng 12 đề free từ A1 đến C2).';

    function draw() {
      var user = getUser();
      var refApi = window.KETReferral;
      var priceInfo = refApi
        ? refApi.getPriceInfo(basePrice, "listening")
        : { originalAmount: basePrice, finalAmount: basePrice, savedAmount: 0, discountPct: 0, code: "", applied: false };
      var price = priceInfo.finalAmount;
      var activeObj = refApi ? refApi.getActiveCodeObj() : null;
      var activeCode = (activeObj && refApi.matchesScope(activeObj, "listening")) ? activeObj.code : "";
      var txCode = getTxCode() + (activeCode ? (" " + activeCode) : "");
      var hasBank = Boolean(_payCfg.bankId && _payCfg.accountNo);
      var momoReady = Boolean(window.KETProof && typeof window.KETProof.isMomoReady === "function" && window.KETProof.isMomoReady(_payCfg));
      if (!momoReady) payMethod = "bank";
      if (!hasBank && momoReady) payMethod = "momo";
      var isMomo = momoReady && payMethod === "momo";
      var methodTabsHtml = (hasBank && momoReady) ? window.KETProof.renderPayMethodTabs(_payCfg, payMethod) : "";
      var qrCfg = Object.assign({}, _payCfg, { amount: price });
      var qrUrl = isMomo
        ? window.KETProof.buildMomoQrUrl(_payCfg, price, txCode)
        : buildVietQrUrl(qrCfg, txCode);
      var qrAlt = isMomo ? ("Mã VietQR MoMo " + formatVnd(price)) : ("Mã VietQR chuyển khoản " + formatVnd(price));
      var qrCap = isMomo ? "Quét bằng app MoMo hoặc app Ngân hàng (VietQR)" : "Quét bằng app Ngân hàng / MoMo / ZaloPay";
      var latestPending = _requests.find(function (r) { return r.status === "pending"; });
      var latestRejected = !latestPending ? _requests.find(function (r) { return r.status === "rejected"; }) : null;

      var priceDisplay = priceInfo.applied
        ? '<s class="ref-old-price">' + esc(formatVnd(priceInfo.originalAmount)) + '</s> ' + esc(formatVnd(price)) + ' <span class="ref-disc-tag">-' + priceInfo.discountPct + '%</span>'
        : esc(formatVnd(price));

      var autoRefInfo = (!refMsgText && activeObj && activeObj.type === "track" && activeCode)
        ? ("✓ Đang áp dụng mã giới thiệu " + activeCode + (activeObj.ownerEmail ? " — Đơn hàng sẽ gửi thông báo trực tiếp tới CTV phụ trách." : "."))
        : "";
      var refBannerText = refMsgText || autoRefInfo;
      var refBannerKind = refMsgText ? (refMsgKind || "info") : "ok";

      var refHtml =
        '<div class="ref-box">' +
          '<label for="lt-ref-input">🎟 Mã giới thiệu / mã CTV (nếu có):</label>' +
          '<div class="ref-row">' +
            '<input type="text" id="lt-ref-input" class="lt-input" maxlength="32" value="' + esc(activeCode) + '" placeholder="Nhập mã giới thiệu / mã CTV..." />' +
            '<button type="button" class="lt-btn sky sm" id="lt-ref-apply">Áp dụng</button>' +
          '</div>' +
          (refBannerText ? '<div id="lt-ref-msg" class="lt-banner ' + esc(refBannerKind) + '" style="margin:0.45rem 0 0;padding:0.45rem 0.7rem;font-size:0.78rem;">' + esc(refBannerText) + '</div>' : '<div id="lt-ref-msg"></div>') +
        '</div>';

      var infoRowsHtml = isMomo
        ? (
            '<div class="pw-row"><span>Ví nhận</span><strong><span class="kp-momo-badge">MoMo</span> Ví điện tử MoMo</strong></div>' +
            '<div class="pw-row"><span>SĐT MoMo</span><strong class="pw-mono">' + esc(_payCfg.momoPhone) + '</strong><button type="button" class="lt-btn xs" data-copy="' + esc(_payCfg.momoPhone) + '">Copy</button></div>' +
            ((_payCfg.momoName || _payCfg.accountName) ? '<div class="pw-row"><span>Chủ ví</span><strong>' + esc(_payCfg.momoName || _payCfg.accountName) + '</strong></div>' : '')
          )
        : (
            '<div class="pw-row"><span>Ngân hàng</span><strong>' + esc(_payCfg.bankName || _payCfg.bankId) + '</strong></div>' +
            '<div class="pw-row"><span>Số tài khoản</span><strong class="pw-mono">' + esc(_payCfg.accountNo) + '</strong><button type="button" class="lt-btn xs" data-copy="' + esc(_payCfg.accountNo) + '">Copy</button></div>' +
            (_payCfg.accountName ? '<div class="pw-row"><span>Chủ tài khoản</span><strong>' + esc(_payCfg.accountName) + '</strong></div>' : '')
          );

      var bankBlock = (hasBank || momoReady)
        ? (
          methodTabsHtml +
          '<div class="pw-qr-grid">' +
            '<div class="pw-qr-box">' +
              '<img id="lt-qr-img" src="' + esc(qrUrl) + '" alt="' + esc(qrAlt) + '" width="192" height="220" />' +
              '<small>' + esc(qrCap) + '</small>' +
            '</div>' +
            '<div class="pw-info-list">' +
              infoRowsHtml +
              '<div class="pw-row"><span>Số tiền</span><strong class="pw-price" id="lt-pw-amount">' + priceDisplay + '</strong><button type="button" class="lt-btn xs" data-copy="' + esc(String(price)) + '">Copy</button></div>' +
              '<div class="pw-row"><span>Nội dung CK</span><strong class="pw-code" id="lt-pw-code">' + esc(txCode) + '</strong><button type="button" class="lt-btn xs" data-copy="' + esc(txCode) + '">Copy</button></div>' +
            '</div>' +
          '</div>'
        )
        : (
          '<div class="lt-banner warn"><span>' +
            '<strong>Admin chưa điền STK VietQR trên trang quản trị.</strong> ' +
            'Vào <code>admin.html</code> → mục <strong>Cấu hình VietQR 20.000đ</strong> để nhập ngân hàng &amp; số tài khoản (sẽ hiện mã QR tự động ngay tại đây). ' +
            'Học viên vẫn có thể bấm gửi yêu cầu kích hoạt bên dưới.' +
          '</span></div>'
        );

      var reqStatusHtml = "";
      if (latestPending) {
        var sentProofBtn = (window.KETProof && window.KETProof.isSafeDataUrl(latestPending.proofImage))
          ? ' <button type="button" class="lt-btn xs" id="lt-view-sent-proof" style="margin-left:6px;">🔍 Xem ảnh CK đã gửi</button>'
          : '';
        reqStatusHtml = '<div class="lt-banner info"><span>⏳ <strong>Đã gửi yêu cầu duyệt!</strong> Mã chuyển khoản: <code>' + esc(latestPending.txCode) + '</code>. Admin sẽ duyệt trong <code>admin.html</code> và mở Full ngay cho Gmail của bạn.' + sentProofBtn + '</span></div>';
      } else if (latestRejected) {
        reqStatusHtml = '<div class="lt-banner err"><span>✕ Yêu cầu gần nhất bị từ chối. Vui lòng kiểm tra lại đúng số tiền ' + esc(formatVnd(price)) + ' và nội dung CK <code>' + esc(txCode) + '</code> rồi gửi lại.</span></div>';
      }

      var loginNotice = !user && getAuth() && getAuth().configured
        ? '<div class="lt-banner warn">⚠ Vui lòng đăng nhập Google trước để hệ thống gắn gói VIP vào đúng tài khoản của bạn.</div>'
        : '';

      overlay.innerHTML =
        '<div class="lt-modal-card">' +
          '<div class="lt-modal-head">' +
            '<div>' +
              '<span class="pw-kicker">MỞ KHÓA TRỌN ĐỜI · CHỈ 1 LẦN DUY NHẤT</span>' +
              '<h2 id="pw-title">👑 Gói Full Listening A1–C2 — ' + esc(formatVnd(price)) + '</h2>' +
            '</div>' +
            '<button type="button" class="lt-btn xs" id="pw-close" aria-label="Đóng">✕</button>' +
          '</div>' +
          '<p class="pw-sub">' + triggerText + ' Nâng cấp để mở khóa <strong>toàn bộ 30+ đề từ A1 đến C2</strong> (bao gồm đề mới Admin bổ sung), không giới hạn lượt làm.</p>' +
          '<div class="pw-perks">' +
            '<span>✓ 18 đề VIP A1–C2 + đề mới</span>' +
            '<span>✓ Chỉ lỗi sai &amp; cách sửa chi tiết</span>' +
            '<span>✓ Lộ trình 7 ngày tự động</span>' +
            '<span>✓ Đồng bộ trên mọi thiết bị</span>' +
          '</div>' +
          loginNotice +
          reqStatusHtml +
          refHtml +
          bankBlock +
          '<div class="pw-form">' +
            '<div id="lt-proof-slot"></div>' +
            '<label for="pw-note">Ghi chú (tùy chọn — VD: tên người chuyển hoặc giờ CK):</label>' +
            '<input type="text" id="pw-note" class="lt-input" maxlength="200" value="' + esc(draftNote) + '" placeholder="VD: Nguyen Van A da CK luc 09:30" />' +
            '<div class="pw-actions">' +
              '<button type="button" class="lt-btn amber" id="pw-submit">' + (isMomo ? '✅ Tôi đã chuyển MoMo ' : '✅ Tôi đã chuyển khoản ') + esc(formatVnd(price)) + ' — Gửi Admin duyệt</button>' +
              '<button type="button" class="lt-btn sky" id="pw-recheck">↻ Kiểm tra lại trạng thái VIP</button>' +
            '</div>' +
            (_payCfg.contactZalo ? '<small class="pw-contact">Hỗ trợ duyệt nhanh: <strong>' + esc(_payCfg.contactZalo) + '</strong></small>' : '') +
            '<div id="pw-feedback"></div>' +
          '</div>' +
        '</div>';

      overlay.querySelector("#pw-close").addEventListener("click", closeModal);
      var noteEl = overlay.querySelector("#pw-note");
      if (noteEl) {
        noteEl.addEventListener("input", function () { draftNote = noteEl.value; });
      }
      overlay.querySelectorAll("[data-pay-method]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (noteEl) draftNote = noteEl.value;
          payMethod = btn.getAttribute("data-pay-method") === "momo" ? "momo" : "bank";
          draw();
        });
      });
      overlay.querySelectorAll("[data-copy]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          copyText(btn.getAttribute("data-copy"), btn);
        });
      });

      var refApply = overlay.querySelector("#lt-ref-apply");
      var refInput = overlay.querySelector("#lt-ref-input");
      if (refApply && refInput) {
        refApply.addEventListener("click", function () {
          if (!window.KETReferral) return;
          var res = window.KETReferral.applyCode(refInput.value, "listening");
          refMsgText = res.message;
          refMsgKind = res.ok ? "ok" : "err";
          if (res.ok && res.codeObj.type === "free") {
            draw();
            setTimeout(closeModal, 900);
          } else {
            draw();
          }
        });
      }

      var fbBox = overlay.querySelector("#pw-feedback");
      var proofSlot = overlay.querySelector("#lt-proof-slot");
      if (window.KETProof && proofSlot) {
        window.KETProof.mountUploader(proofSlot, proofState, {
          idPrefix: "lt",
          pasteTarget: overlay,
          onChange: function (st) {
            if (st && st.dataUrl && fbBox && fbBox.className.indexOf("warn") >= 0) {
              fbBox.className = "";
              fbBox.textContent = "";
            }
          }
        });
      }
      var viewSentBtn = overlay.querySelector("#lt-view-sent-proof");
      if (viewSentBtn && latestPending && window.KETProof) {
        viewSentBtn.addEventListener("click", function () {
          window.KETProof.openLightbox(latestPending.proofImage, {
            title: "Ảnh minh chứng CK đã gửi",
            txCode: latestPending.txCode,
            amount: latestPending.amount
          });
        });
      }

      overlay.querySelector("#pw-submit").addEventListener("click", async function () {
        if (!window.KETProof || !window.KETProof.isSafeDataUrl(proofState.dataUrl)) {
          if (window.KETProof && proofSlot) {
            window.KETProof.highlightError(proofSlot, "Bạn bắt buộc phải tải ảnh minh chứng chuyển khoản trước khi gửi duyệt.");
          }
          fbBox.className = "lt-banner warn";
          fbBox.textContent = "⚠ Vui lòng đính kèm ảnh chụp bill chuyển khoản trước khi bấm gửi duyệt.";
          return;
        }
        var btn = this;
        btn.disabled = true;
        var submitCode = activeCode;
        if (!submitCode && refInput && refInput.value.trim() && window.KETReferral) {
          var typedObj = window.KETReferral.findCodeObj(refInput.value);
          if (typedObj && typedObj.active !== false && typedObj.type === "track" && window.KETReferral.matchesScope(typedObj, "listening")) {
            window.KETReferral.applyCode(typedObj.code, "listening");
            submitCode = typedObj.code;
          }
        }
        var rawNote = overlay.querySelector("#pw-note").value;
        var noteVal = window.KETProof && window.KETProof.formatOrderNote
          ? window.KETProof.formatOrderNote(rawNote, isMomo ? "momo" : "bank")
          : rawNote;
        var res = await submitPaymentRequest(noteVal, price, submitCode, proofState);
        if (res.ok) {
          fbBox.className = "lt-banner ok";
          fbBox.textContent = "✓ Đã gửi yêu cầu thành công! Admin sẽ bấm duyệt 1 click trong admin.html để mở khóa vĩnh viễn.";
          btn.textContent = "✓ Đã gửi yêu cầu duyệt";
        } else {
          btn.disabled = false;
          fbBox.className = "lt-banner warn";
          fbBox.textContent = res.message;
        }
      });

      overlay.querySelector("#pw-recheck").addEventListener("click", async function () {
        var btn = this;
        btn.disabled = true;
        btn.textContent = "Đang kiểm tra...";
        await refreshFromCloud();
        btn.disabled = false;
        btn.textContent = "↻ Kiểm tra lại trạng thái VIP";
        if (isVipActive()) {
          fbBox.className = "lt-banner ok";
          fbBox.textContent = "🎉 Tài khoản đã được mở khóa FULL VIP! Đang cập nhật danh sách đề...";
          setTimeout(closeModal, 900);
        } else {
          fbBox.className = "lt-banner info";
          fbBox.textContent = "Tài khoản hiện vẫn ở gói Miễn phí (2 đề/cấp). Nếu vừa CK, vui lòng chờ Admin duyệt.";
        }
      });
    }

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });
    function onEsc(e) {
      if (e.key === "Escape") {
        closeModal();
        window.removeEventListener("keydown", onEsc);
      }
    }
    window.addEventListener("keydown", onEsc);
    draw();
  }

  if (window.KETReferral && typeof window.KETReferral.onChange === "function") {
    window.KETReferral.onChange(emitChange);
  }
  if (window.KETMonthlyVip && typeof window.KETMonthlyVip.onChange === "function") {
    window.KETMonthlyVip.onChange(emitChange);
  }

  window.LTPaywall = {
    DEFAULT_PRICE: DEFAULT_PRICE,
    FREE_PER_LEVEL: FREE_PER_LEVEL,
    formatVnd: formatVnd,
    buildVietQrUrl: buildVietQrUrl,
    getTxCode: getTxCode,
    getConfig: function () { return _payCfg; },
    applyPaymentConfig: applyPaymentConfig,
    getEntitlement: function () { return _entitlement; },
    getRequests: function () { return _requests; },
    getCustomTests: function () { return _customTests; },
    isAdminReal: isAdminReal,
    isCtvReal: isCtvReal,
    isSimulateFree: function () { return _simulateFree; },
    setSimulateFree: setSimulateFree,
    isVipActive: isVipActive,
    isTestUnlocked: isTestUnlocked,
    refresh: refreshFromCloud,
    onChange: onChange,
    openUpgradeModal: openUpgradeModal,
    closeModal: closeModal
  };
})();
