/*
 * Cơ Sở Văn Hóa Việt Nam (3 TC - 2026) — VietQR Paywall (35.000đ)
 * Full access gate: requires 35.000đ lifetime unlock (or Monthly VIP / Admin / active CTV / free ref code for scope "csvh").
 * Uses independent Firestore flag entitlements/{uid}.quizCsvh = true.
 * Mandatory transfer-bill proof (KETProof) + instant Gmail notify (KETOrderNotify).
 */
(function () {
  "use strict";

  var DEFAULT_PRICE_VND = 35000;
  var PRODUCT_ID = "quiz_csvh";
  var SCOPE_KEY = "csvh";
  var TX_PREFIX = "CSVH";
  var PRODUCT_LABEL = "Mở Full Cơ Sở Văn Hóa VN (1.180 câu TN + 8 Dàn ý Tự luận + Tài liệu 5 chương)";

  function getPrice() {
    return window.LMSCoursePrices ? window.LMSCoursePrices.get(PRODUCT_ID, DEFAULT_PRICE_VND) : DEFAULT_PRICE_VND;
  }

  function formatShort(n) {
    var v = n == null ? getPrice() : n;
    if (window.LMSCoursePrices) return window.LMSCoursePrices.formatShort(v);
    var r = Math.round(Number(v) || 0);
    return (r >= 1000 && r % 1000 === 0) ? ((r / 1000) + "k") : formatVnd(r);
  }

  var DEFAULT_BANK = {
    momoPhone: "0876526310",
    momoName: "NGUYEN DUC THINH",
    momoEnabled: true,
    contactZalo: "0876526310"
  };

  var _ent = { quizCsvh: false, vipAll: false, loaded: false };
  var _bankCfg = Object.assign({}, DEFAULT_BANK);
  var _requests = [];
  var _requestsLoadedAt = 0;
  var _simulateFree = false;
  var _listeners = [];
  var _activeProofState = null;
  var _stopAutoPoll = null;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatVnd(n) {
    var v = (n === undefined || n === null || n === "") ? getPrice() : (Number(n) || getPrice());
    return Math.round(v).toLocaleString("vi-VN") + "đ";
  }

  function getAuth() { return window.KETAuth || null; }
  function getFb() { var a = getAuth(); return a && a._fb ? a._fb : null; }
  function getUser() { var a = getAuth(); return a && typeof a.getUser === "function" ? a.getUser() : null; }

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

  function isUnlocked() {
    if (_simulateFree) return false;
    if (window.LMSAutoVip && window.LMSAutoVip.isUnlocked(_ent)) return true;
    if (isAdminReal() || isCtvReal()) return true;
    if (_ent.quizCsvh || _ent.vipAll) return true;
    if (window.KETMonthlyVip && window.KETMonthlyVip.isCurrentUserVip()) return true;
    return Boolean(window.KETReferral && window.KETReferral.isFreeUnlocked(SCOPE_KEY));
  }

  function getUnlockReason() {
    if (_simulateFree) return "locked";
    if (window.LMSAutoVip) {
      var autoReason = window.LMSAutoVip.getReason(_ent);
      if (autoReason) return autoReason;
    }
    if (isAdminReal()) return "admin";
    if (isCtvReal()) return "ctv";
    if (_ent.quizCsvh) return "purchased";
    if (_ent.vipAll) return "vip_all";
    if (window.KETMonthlyVip && window.KETMonthlyVip.isCurrentUserVip()) return "monthly_vip";
    if (window.KETReferral && window.KETReferral.isFreeUnlocked(SCOPE_KEY)) return "referral";
    return "locked";
  }

  function getTxCode() {
    var u = getUser();
    var suffix = u && u.uid ? u.uid.replace(/[^a-zA-Z0-9]/g, "").slice(0, 6).toUpperCase() : "GUEST";
    return TX_PREFIX + " " + suffix;
  }

  function buildMomoQrUrl(amount, txCode) {
    if (window.KETProof && typeof window.KETProof.buildReceiveQrUrl === "function") {
      return window.KETProof.buildReceiveQrUrl(_bankCfg, amount, txCode);
    }
    if (window.KETProof && typeof window.KETProof.buildMomoQrUrl === "function") {
      return window.KETProof.buildMomoQrUrl(_bankCfg, amount, txCode);
    }
    var p = String(_bankCfg.momoPhone || "").replace(/\D+/g, "");
    if (p.length < 9 || p.length > 12) return "";
    var name = String(_bankCfg.momoName || "").trim();
    return "https://img.vietqr.io/image/MOMO-" + encodeURIComponent(p) +
      "-compact2.png?amount=" + encodeURIComponent(String(amount)) +
      "&addInfo=" + encodeURIComponent(txCode) +
      (name ? "&accountName=" + encodeURIComponent(name) : "");
  }

  function emit() {
    _listeners.forEach(function (fn) { try { fn(); } catch (_e) {} });
  }

  function onChange(fn) {
    if (typeof fn === "function") _listeners.push(fn);
  }

  function setSimulateFree(val) {
    _simulateFree = Boolean(val);
    emit();
  }

  function getPendingRequest() {
    return _requests.find(function (r) {
      return r.status === "pending" && r.product === PRODUCT_ID;
    }) || null;
  }

  function getRejectedRequest() {
    return _requests.find(function (r) {
      return r.status === "rejected" && r.product === PRODUCT_ID;
    }) || null;
  }

  function applyPaymentConfig(d) {
    if (!d || typeof d !== "object") return;
    // Keep receiving account details; CSVH price comes from coursePrices.quiz_csvh (default 35.000đ)
    if (window.LMSCoursePrices) window.LMSCoursePrices.applyPaymentConfig(d);
    if (window.KETProof && typeof window.KETProof.applyReceiveConfig === "function") {
      window.KETProof.applyReceiveConfig(_bankCfg, d);
    } else {
      if (d.contactZalo !== undefined) _bankCfg.contactZalo = d.contactZalo;
      if (d.momoPhone !== undefined) {
        var clean = window.KETProof && window.KETProof.cleanMomoPhone
          ? window.KETProof.cleanMomoPhone(d.momoPhone)
          : String(d.momoPhone || "").replace(/\D+/g, "");
        if (clean.length >= 9 && clean.length <= 12) {
          _bankCfg.momoPhone = clean;
        }
      }
      if (d.momoName !== undefined && String(d.momoName || "").trim()) {
        _bankCfg.momoName = String(d.momoName).trim();
      } else if (!String(_bankCfg.momoName || "").trim() && d.accountName) {
        _bankCfg.momoName = String(d.accountName).trim();
      }
      _bankCfg.momoEnabled = true;
    }
  }

  async function refresh(opts) {
    var auth = getAuth();
    var fb = getFb();
    if (!fb) {
      _ent.loaded = true;
      emit();
      return;
    }
    var force = Boolean(opts && opts.force);
    var includeRequests = Boolean(opts && opts.includeRequests) || force;
    var fs = fb.fsMod;
    var db = fb.db;
    var user = getUser();
    var cfgP = (auth && typeof auth.getPaymentConfig === "function")
      ? auth.getPaymentConfig({ force: force })
      : fs.getDoc(fs.doc(db, "config", "payment")).then(function (snap) {
          return (snap && snap.exists && snap.exists()) ? { exists: true, data: snap.data() || {} } : { exists: false, data: {} };
        });
    var jobs = [
      cfgP.then(function (res) {
        if (res && res.exists) {
          var d = res.data || {};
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
      }).catch(function () {})
    ];

    if (user && user.uid) {
      if (force && auth && typeof auth.refreshCtvStatus === "function") {
        jobs.push(auth.refreshCtvStatus(user, { force: true }).catch(function () {}));
      }
      var entP = (auth && typeof auth.getUserEntitlement === "function")
        ? auth.getUserEntitlement(user.uid, { force: force })
        : fs.getDoc(fs.doc(db, "entitlements", user.uid)).then(function (snap) {
            return (snap && snap.exists && snap.exists()) ? { exists: true, data: snap.data() || {} } : { exists: false, data: {} };
          });
      jobs.push(
        entP.then(function (res) {
          if (res && res.exists) {
            var d = res.data || {};
            _ent = { quizCsvh: Boolean(d.quizCsvh), vipAll: Boolean(d.vipAll), loaded: true };
          } else {
            _ent = { quizCsvh: false, vipAll: false, loaded: true };
          }
        }).catch(function () { _ent.loaded = true; })
      );
      if (includeRequests && (force || !_requestsLoadedAt || (Date.now() - _requestsLoadedAt) > 120000)) {
        jobs.push(
          fs.getDocs(fs.query(fs.collection(db, "payment_requests"), fs.where("uid", "==", user.uid))).then(function (qs) {
            var list = [];
            qs.forEach(function (docSnap) {
              var row = docSnap.data() || {};
              row.id = docSnap.id;
              list.push(row);
            });
            list.sort(function (a, b) {
              var ta = a.createdAt && a.createdAt.seconds ? a.createdAt.seconds : 0;
              var tb = b.createdAt && b.createdAt.seconds ? b.createdAt.seconds : 0;
              return tb - ta;
            });
            _requests = list;
            _requestsLoadedAt = Date.now();
          }).catch(function () {})
        );
      }
    } else {
      _ent = { quizCsvh: false, vipAll: false, loaded: true };
      _requests = [];
      _requestsLoadedAt = 0;
    }

    await Promise.all(jobs);
    emit();
  }

  async function submitRequest(txCode, noteText, finalAmount, referralCode, proof) {
    var proofApi = window.KETProof;
    if (!proofApi || !proofApi.isSafeDataUrl(proof && proof.dataUrl)) {
      return { ok: false, message: "⚠ Bạn bắt buộc phải đính kèm ảnh chụp minh chứng chuyển khoản trước khi gửi duyệt." };
    }
    var fb = getFb();
    var user = getUser();
    var authApi = getAuth();
    if (!fb || !user) {
      return { ok: false, message: "Bạn cần đăng nhập / tạo nick trước khi gửi yêu cầu duyệt thanh toán." };
    }
    if (window.LMSDosGuard && typeof window.LMSDosGuard.checkActionCooldown === "function") {
      var cd = window.LMSDosGuard.checkActionCooldown("payment_submit", 45000);
      if (!cd.ok) {
        return { ok: false, message: "Bạn gửi hơi nhanh. Vui lòng thử lại sau " + cd.retryAfterSec + " giây." };
      }
    }
    var contactEmail = (authApi && typeof authApi.getContactEmail === "function") ? authApi.getContactEmail(user) : (user.email || "");
    var needsGmail = Boolean(authApi && typeof authApi.hasLinkedGmail === "function" && !authApi.hasLinkedGmail(user));
    if (needsGmail || !contactEmail) {
      return { ok: false, needGmailLink: true, message: "Bạn cần liên kết Gmail để nhận thông báo xác nhận khi đơn VIP được duyệt." };
    }
    var effProf = (authApi && typeof authApi.getEffectiveProfile === "function") ? authApi.getEffectiveProfile(user) : null;
    try {
      var fs = fb.fsMod;
      var payload = {
        uid: user.uid,
        email: contactEmail,
        displayName: (effProf && effProf.displayName) || user.displayName || (contactEmail ? contactEmail.split("@")[0] : "Học viên"),
        amount: Number(finalAmount) || getPrice(),
        txCode: txCode,
        referralCode: String(referralCode || ""),
        product: PRODUCT_ID,
        productLabel: PRODUCT_LABEL,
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
      var ref = await fs.addDoc(fs.collection(fb.db, "payment_requests"), payload);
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
      payload.id = ref.id;
      payload.createdAt = { seconds: Math.floor(Date.now() / 1000) };
      _requests.unshift(payload);
      _requestsLoadedAt = 0;
      if (getAuth() && typeof getAuth().invalidateCache === "function") getAuth().invalidateCache("entitlement");
      emit();
      return { ok: true, id: ref.id };
    } catch (err) {
      return { ok: false, message: "Gửi yêu cầu thất bại: " + (err && err.message ? err.message : "kiểm tra mạng/Firestore.") };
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
    if (typeof _stopAutoPoll === "function") {
      _stopAutoPoll();
      _stopAutoPoll = null;
    }
    if (_activeProofState && typeof _activeProofState._cleanupPaste === "function") {
      _activeProofState._cleanupPaste();
      _activeProofState._cleanupPaste = null;
    }
    _activeProofState = null;
    var old = document.getElementById("csvh-paywall-modal");
    if (old) old.remove();
  }

  function openUpgradeModal(opts) {
    closeModal();
    opts = opts || {};
    var proofState = { dataUrl: "", width: 0, height: 0, sizeKb: 0, error: "", busy: false, _cleanupPaste: null };
    _activeProofState = proofState;
    var refMsgText = "";
    var refMsgKind = "";
    var draftNote = "";

    var overlay = document.createElement("div");
    overlay.id = "csvh-paywall-modal";
    overlay.className = "csvh-modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "csvh-pw-title");
    document.body.appendChild(overlay);

    function draw() {
      if (typeof _stopAutoPoll === "function") {
        _stopAutoPoll();
        _stopAutoPoll = null;
      }
      var baseTxCode = getTxCode();
      var refApi = window.KETReferral;
      var curPrice = getPrice();
      var priceInfo = refApi
        ? refApi.getPriceInfo(curPrice, SCOPE_KEY)
        : { originalAmount: curPrice, finalAmount: curPrice, savedAmount: 0, discountPct: 0, code: "", applied: false };
      var finalAmount = priceInfo.finalAmount;
      var activeObj = refApi ? refApi.getActiveCodeObj() : null;
      var activeCode = (activeObj && refApi.matchesScope(activeObj, SCOPE_KEY)) ? activeObj.code : "";
      var displayTxCode = baseTxCode + (activeCode ? (" " + activeCode) : "");
      var qrUrl = buildMomoQrUrl(finalAmount, displayTxCode);
      var rc = (window.KETProof && typeof window.KETProof.normalizeReceiveConfig === "function")
        ? window.KETProof.normalizeReceiveConfig(_bankCfg)
        : {
            isBank: false, bankId: "MOMO", bankName: "Ví điện tử MoMo",
            accountNo: _bankCfg.momoPhone, accountName: _bankCfg.momoName,
            badgeClass: "kp-momo-badge", badgeText: "MoMo", methodText: "Ví điện tử MoMo",
            accountLabel: "SĐT MoMo", holderLabel: "Chủ ví MoMo",
            scanHint: "Quét mã bằng ứng dụng Ví MoMo", kickerSuffix: "VÍ MOMO TỰ ĐỘNG",
            noteLabel: "Ghi chú chuyển tiền MoMo (tùy chọn):",
            notePlaceholder: "VD: Tên người chuyển MoMo, giờ chuyển",
            submitVerb: "chuyển MoMo", orderTag: "momo"
          };
      var pending = getPendingRequest();
      var rejected = !pending ? getRejectedRequest() : null;
      var user = getUser();

      var priceHtml = priceInfo.applied
        ? '<s class="csvh-ref-old">' + esc(formatVnd(priceInfo.originalAmount)) + '</s> ' + esc(formatVnd(finalAmount)) + ' <span class="csvh-ref-disc">-' + priceInfo.discountPct + '%</span>'
        : esc(formatVnd(finalAmount));

      var autoRefInfo = (!refMsgText && activeObj && activeObj.type === "track" && activeCode)
        ? ("✓ Đang áp dụng mã giới thiệu " + activeCode + (activeObj.ownerEmail ? " — Đơn hàng sẽ gửi thông báo trực tiếp tới CTV phụ trách." : "."))
        : "";
      var refBannerText = refMsgText || autoRefInfo;
      var refBannerKind = refMsgText ? (refMsgKind || "info") : "ok";

      var sentProofBtn = (pending && window.KETProof && window.KETProof.isSafeDataUrl(pending.proofImage))
        ? ' <button type="button" class="csvh-btn sm" id="csvh-view-sent-proof" style="margin-left:6px;">🔍 Xem ảnh CK đã gửi</button>'
        : '';
      var statusHtml = pending
        ? '<div class="csvh-pw-banner info"><span>⏳ <strong>Đã gửi yêu cầu duyệt!</strong> Mã CK: <code>' + esc(pending.txCode) + '</code>. Admin/CTV sẽ mở khóa nhanh trong vài phút.' + sentProofBtn + '</span></div>'
        : rejected
          ? '<div class="csvh-pw-banner err"><span>✕ Yêu cầu trước chưa được duyệt. Vui lòng kiểm tra đúng số tiền <strong>' + esc(formatVnd(finalAmount)) + '</strong> và nội dung <code>' + esc(displayTxCode) + '</code> rồi gửi lại.</span></div>'
          : '';

      var authApi = getAuth();
      var needsGmailLink = Boolean(user && authApi && typeof authApi.hasLinkedGmail === "function" && !authApi.hasLinkedGmail(user));
      var loginWarn = (!user && authApi && authApi.configured)
        ? '<div class="csvh-pw-banner warn">⚠ Hãy đăng nhập / tạo nick trước để hệ thống gắn quyền mở khóa Cơ Sở Văn Hóa VN vào đúng tài khoản của bạn.</div>'
        : needsGmailLink
          ? '<div class="csvh-pw-banner info" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><span>📧 Liên kết Gmail để nhận thông báo tự động khi đơn được duyệt.</span><button type="button" class="csvh-btn sm primary" data-pw-link-gmail="1">Liên kết Gmail</button></div>'
          : '';

      overlay.innerHTML =
        '<div class="csvh-modal-card">' +
          '<div class="csvh-modal-head">' +
            '<div>' +
              '<span class="csvh-pw-kicker">MỞ KHÓA TRỌN ĐỜI · ' + esc(rc.kickerSuffix) + '</span>' +
              '<h2 id="csvh-pw-title">🔓 Mở Full Cơ Sở Văn Hóa Việt Nam (' + esc(formatVnd(curPrice)) + ')</h2>' +
            '</div>' +
            '<button type="button" class="csvh-btn sm" id="csvh-pw-close" aria-label="Đóng">✕</button>' +
          '</div>' +
          '<div class="csvh-pw-reason">' +
            '<strong>💡 Vì sao học phí học phần này là ' + esc(formatVnd(curPrice)) + '?</strong><br>' +
            'Học phần <strong>Cơ Sở Văn Hóa Việt Nam (3 TC — 2026)</strong> có khối lượng ôn thi cực lớn gồm <strong>rất nhiều câu Trắc nghiệm và Tự luận</strong>: trọn bộ <strong>1.180 câu trắc nghiệm</strong> có đáp án &amp; giải thích chi tiết (10 bộ đề gốc), <strong>8 dàn ý Tự luận trọng tâm</strong> kèm bảng điểm tự chấm, <strong>đề thi thử chuẩn cấu trúc 2026 (15 TN 3đ + 2 TL 7đ)</strong> và <strong>tài liệu ôn tập 5 chương + 18 hình minh họa</strong>.' +
          '</div>' +
          loginWarn +
          statusHtml +
          '<div class="csvh-ref-box">' +
            '<label for="csvh-ref-input">🎟 Mã giới thiệu / mã CTV (nếu có):</label>' +
            '<div class="csvh-ref-row">' +
              '<input type="text" id="csvh-ref-input" class="csvh-input" maxlength="32" value="' + esc(activeCode) + '" placeholder="Nhập mã giới thiệu / mã CTV..." />' +
              '<button type="button" class="csvh-btn sm primary" id="csvh-ref-apply">Áp dụng</button>' +
            '</div>' +
            (refBannerText ? '<div id="csvh-ref-msg" class="csvh-pw-banner ' + esc(refBannerKind) + '" style="margin-top:0.45rem;">' + esc(refBannerText) + '</div>' : '<div id="csvh-ref-msg"></div>') +
          '</div>' +
          (window.KETProof && typeof window.KETProof.renderAutoBanner === "function" ? window.KETProof.renderAutoBanner(rc) : '') +
          '<div class="csvh-pw-qr-grid">' +
            '<div class="csvh-pw-qr-box">' +
              '<img id="csvh-qr-img" src="' + esc(qrUrl) + '" alt="Mã QR ' + esc(rc.bankName) + ' ' + esc(formatVnd(finalAmount)) + '" width="192" height="220" />' +
              '<small>' + esc(rc.scanHint) + '</small>' +
            '</div>' +
            '<div class="csvh-pw-info">' +
              '<div class="csvh-pw-row"><span>Thanh toán</span><strong><span class="' + esc(rc.badgeClass) + '">' + esc(rc.badgeText) + '</span> ' + esc(rc.methodText) + '</strong></div>' +
              '<div class="csvh-pw-row"><span>' + esc(rc.accountLabel) + '</span><strong class="csvh-mono" data-allow-select>' + esc(rc.accountNo) + '</strong><button type="button" class="csvh-btn sm" data-copy="' + esc(rc.accountNo) + '">Copy</button></div>' +
              (rc.accountName ? '<div class="csvh-pw-row"><span>' + esc(rc.holderLabel) + '</span><strong>' + esc(rc.accountName) + '</strong></div>' : '') +
              '<div class="csvh-pw-row"><span>Số tiền</span><strong class="csvh-pw-price" id="csvh-pw-amount">' + priceHtml + '</strong><button type="button" class="csvh-btn sm" data-copy="' + esc(String(finalAmount)) + '">Copy</button></div>' +
              '<div class="csvh-pw-row"><span>Nội dung CK</span><strong class="csvh-pw-code" id="csvh-pw-code" data-allow-select>' + esc(displayTxCode) + '</strong><button type="button" class="csvh-btn sm" data-copy="' + esc(displayTxCode) + '">Copy</button></div>' +
            '</div>' +
          '</div>' +
          '<div class="csvh-pw-form">' +
            '<div id="csvh-proof-slot"></div>' +
            '<label for="csvh-pw-note">' + esc(rc.noteLabel) + '</label>' +
            '<input type="text" id="csvh-pw-note" class="csvh-input" maxlength="200" value="' + esc(draftNote) + '" placeholder="' + esc(rc.notePlaceholder) + '" />' +
            '<div class="csvh-pw-actions">' +
              '<button type="button" class="csvh-btn amber" id="csvh-pw-submit">✅ Tôi đã ' + esc(rc.submitVerb) + ' ' + esc(formatVnd(finalAmount)) + ' — Gửi duyệt</button>' +
              '<button type="button" class="csvh-btn primary" id="csvh-pw-recheck">↻ Kiểm tra mở khóa</button>' +
            '</div>' +
            (_bankCfg.contactZalo ? '<small class="csvh-pw-zalo">Hỗ trợ duyệt nhanh Zalo Nguyễn Đức Thịnh: <strong>' + esc(_bankCfg.contactZalo) + '</strong></small>' : '') +
            '<div id="csvh-pw-fb"></div>' +
          '</div>' +
        '</div>';

      overlay.querySelector("#csvh-pw-close").addEventListener("click", closeModal);
      var linkGmailBtn = overlay.querySelector("[data-pw-link-gmail]");
      if (linkGmailBtn) {
        linkGmailBtn.addEventListener("click", function () {
          var a = getAuth();
          if (a && typeof a.linkGoogleAccount === "function") {
            linkGmailBtn.disabled = true;
            a.linkGoogleAccount().then(function () { draw(); }).catch(function () { linkGmailBtn.disabled = false; });
          }
        });
      }
      var noteEl = overlay.querySelector("#csvh-pw-note");
      if (noteEl) {
        noteEl.addEventListener("input", function () { draftNote = noteEl.value; });
      }
      overlay.querySelectorAll("[data-copy]").forEach(function (b) {
        b.addEventListener("click", function () { copyText(b.getAttribute("data-copy"), b); });
      });

      var refApply = overlay.querySelector("#csvh-ref-apply");
      var refInput = overlay.querySelector("#csvh-ref-input");
      if (refApply && refInput) {
        refApply.addEventListener("click", function () {
          if (!window.KETReferral) return;
          var res = window.KETReferral.applyCode(refInput.value, SCOPE_KEY);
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

      var fbBox = overlay.querySelector("#csvh-pw-fb");
      var proofSlot = overlay.querySelector("#csvh-proof-slot");
      if (window.KETProof && proofSlot) {
        window.KETProof.mountUploader(proofSlot, proofState, {
          idPrefix: "csvh",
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
      }
      var viewSentBtn = overlay.querySelector("#csvh-view-sent-proof");
      if (viewSentBtn && pending && window.KETProof) {
        viewSentBtn.addEventListener("click", function () {
          window.KETProof.openLightbox(pending.proofImage, {
            title: "Ảnh minh chứng CK đã gửi",
            txCode: pending.txCode,
            amount: pending.amount
          });
        });
      }

      overlay.querySelector("#csvh-pw-submit").addEventListener("click", async function () {
        if (!window.KETProof || !window.KETProof.isSafeDataUrl(proofState.dataUrl)) {
          if (window.KETProof && proofSlot) {
            window.KETProof.highlightError(proofSlot, "Bạn bắt buộc phải tải ảnh minh chứng chuyển khoản trước khi gửi duyệt.");
          }
          fbBox.className = "csvh-pw-banner warn";
          fbBox.textContent = "⚠ Vui lòng đính kèm ảnh chụp bill chuyển khoản trước khi bấm gửi duyệt.";
          return;
        }
        var btn = this;
        btn.disabled = true;
        var submitCode = activeCode;
        var submitTxCode = displayTxCode;
        if (!submitCode && refInput && refInput.value.trim() && window.KETReferral) {
          var typedObj = window.KETReferral.findCodeObj(refInput.value);
          if (typedObj && typedObj.active !== false && typedObj.type === "track" && window.KETReferral.matchesScope(typedObj, SCOPE_KEY)) {
            window.KETReferral.applyCode(typedObj.code, SCOPE_KEY);
            submitCode = typedObj.code;
            submitTxCode = baseTxCode + " " + submitCode;
          }
        }
        var rawNote = overlay.querySelector("#csvh-pw-note").value;
        var finalNote = window.KETProof && window.KETProof.formatOrderNote
          ? window.KETProof.formatOrderNote(rawNote, rc.orderTag)
          : ("[" + (rc.isBank ? rc.bankId : "MoMo") + "] " + String(rawNote || "").trim()).slice(0, 200);
        var res = await submitRequest(submitTxCode, finalNote, finalAmount, submitCode, proofState);
        if (res.ok) {
          fbBox.className = "csvh-pw-banner ok";
          fbBox.textContent = "✓ Đã gửi yêu cầu duyệt! Admin/CTV sẽ mở khóa trong vài phút.";
          btn.textContent = "✓ Đã gửi yêu cầu";
        } else {
          btn.disabled = false;
          fbBox.className = "csvh-pw-banner warn";
          fbBox.textContent = res.message;
        }
      });

      overlay.querySelector("#csvh-pw-recheck").addEventListener("click", async function () {
        var btn = this;
        btn.disabled = true;
        btn.textContent = "Đang kiểm tra...";
        await refresh({ force: true, includeRequests: true });
        btn.disabled = false;
        btn.textContent = "↻ Kiểm tra mở khóa";
        if (isUnlocked()) {
          fbBox.className = "csvh-pw-banner ok";
          fbBox.textContent = "🎉 Đã mở khóa trọn bộ Cơ Sở Văn Hóa Việt Nam! Đang vào học...";
          setTimeout(closeModal, 700);
        } else {
          fbBox.className = "csvh-pw-banner info";
          fbBox.textContent = "Tài khoản chưa được mở khóa CSVH (" + formatVnd(getPrice()) + "). Nếu bạn vừa chuyển khoản, vui lòng chờ Admin/CTV bấm duyệt.";
        }
      });

      if (rc.sepayAutoEnabled && user && !isUnlocked() && window.KETProof && typeof window.KETProof.startAutoPoll === "function") {
        _stopAutoPoll = window.KETProof.startAutoPoll({
          enabled: true,
          isLoggedIn: true,
          isUnlocked: isUnlocked,
          refresh: refresh,
          onUnlocked: function () {
            if (fbBox) {
              fbBox.className = "csvh-pw-banner ok";
              fbBox.textContent = "🎉 SePay đã xác nhận chuyển khoản & mở khóa tự động!";
            }
            setTimeout(closeModal, 1200);
          }
        });
      }
    }

    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(); });
    function onEsc(e) { if (e.key === "Escape") { closeModal(); window.removeEventListener("keydown", onEsc); } }
    window.addEventListener("keydown", onEsc);
    draw();
    if (getUser() && !isUnlocked() && (!_requestsLoadedAt || (Date.now() - _requestsLoadedAt) > 120000)) {
      refresh({ includeRequests: true }).then(function () {
        if (document.getElementById("csvh-paywall-modal")) draw();
      }).catch(function () {});
    }
  }

  if (window.LMSCoursePrices && typeof window.LMSCoursePrices.onChange === "function") {
    window.LMSCoursePrices.onChange(emit);
  }
  if (window.KETReferral && typeof window.KETReferral.onChange === "function") {
    window.KETReferral.onChange(emit);
  }
  if (window.KETMonthlyVip && typeof window.KETMonthlyVip.onChange === "function") {
    window.KETMonthlyVip.onChange(emit);
  }
  document.addEventListener("ket-auth-ready", function () { if (!getUser()) refresh(); });
  document.addEventListener("ket-auth-user", function () { refresh(); });

  var csvhApi = {
    PRODUCT_ID: PRODUCT_ID,
    SCOPE_KEY: SCOPE_KEY,
    getPrice: getPrice,
    formatVnd: formatVnd,
    formatShort: formatShort,
    getBankConfig: function () { return _bankCfg; },
    applyPaymentConfig: applyPaymentConfig,
    isAdminReal: isAdminReal,
    isCtvReal: isCtvReal,
    isSimulateFree: function () { return _simulateFree; },
    setSimulateFree: setSimulateFree,
    isUnlocked: isUnlocked,
    getUnlockReason: getUnlockReason,
    getPendingRequest: getPendingRequest,
    refresh: refresh,
    onChange: onChange,
    openUpgradeModal: openUpgradeModal,
    closeModal: closeModal
  };
  Object.defineProperty(csvhApi, "PRICE_VND", { enumerable: true, get: getPrice });
  window.CSVHPaywall = csvhApi;
})();
