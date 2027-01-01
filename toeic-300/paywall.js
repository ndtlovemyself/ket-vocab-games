/*
 * Paywall & Entitlement Manager — Lộ trình TOEIC 0–300+ Mất gốc (LMS Của NDT)
 * Free trial: First 2 topics (Topics 1 & 2, 62 words).
 * Full unlock (Topics 3–40, 1,034 words total): 60.000đ lifetime via VietQR + receipt proof.
 * Auto-VIP: Super Admin, active CTV, active Monthly/Permanent VIP, entitlements.vipAll, entitlements.toeic300, or free referral.
 */
(function () {
  "use strict";

  var DEFAULT_PRICE_VND = 60000;
  var FREE_TOPICS = 2;
  var PRODUCT_ID = "toeic_300";
  var PRODUCT_LABEL = "Lộ trình TOEIC 0–300+ Mất gốc (Full 40 chủ đề)";
  var SCOPE_KEY = "toeic300";
  var NOTE_PREFIX = "TOEIC300";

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
    contactZalo: "Zalo Nguyễn Đức Thịnh · 0876526310"
  };

  var _bankCfg = Object.assign({}, DEFAULT_BANK);
  var _ent = { toeic300: false, vipAll: false, loaded: false };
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
    return (Number(n) || 0).toLocaleString("vi-VN") + "đ";
  }

  function getAuth() { return window.KETAuth || null; }
  function getFb() { var a = getAuth(); return a && a._fb ? a._fb : null; }
  function getUser() { var a = getAuth(); return a && typeof a.getUser === "function" ? a.getUser() : null; }

  function isAdminReal() {
    var a = getAuth();
    var u = getUser();
    return Boolean(a && u && typeof a.isAdmin === "function" && a.isAdmin(u));
  }

  function isCtvReal() {
    var a = getAuth();
    var u = getUser();
    return Boolean(a && u && typeof a.isCtv === "function" && a.isCtv(u));
  }

  function isUnlocked() {
    if (_simulateFree) return false;
    if (isAdminReal()) return true;
    if (isCtvReal()) return true;
    if (window.KETMonthlyVip && typeof window.KETMonthlyVip.isCurrentUserActive === "function" && window.KETMonthlyVip.isCurrentUserActive()) {
      return true;
    }
    if (Boolean(_ent.vipAll)) return true;
    if (Boolean(_ent.toeic300)) return true;
    if (window.KETReferral && typeof window.KETReferral.isFreeUnlocked === "function" && window.KETReferral.isFreeUnlocked(SCOPE_KEY)) {
      return true;
    }
    return false;
  }

  function isTopicUnlocked(topicNum) {
    return Number(topicNum) <= FREE_TOPICS || isUnlocked();
  }

  function getUnlockReason() {
    if (_simulateFree) return "sim_free";
    if (isAdminReal()) return "admin";
    if (isCtvReal()) return "ctv";
    if (window.KETMonthlyVip && window.KETMonthlyVip.isCurrentUserActive && window.KETMonthlyVip.isCurrentUserActive()) return "monthly_vip";
    if (_ent.vipAll) return "vip_all";
    if (_ent.toeic300) return "purchased";
    if (window.KETReferral && window.KETReferral.isFreeUnlocked && window.KETReferral.isFreeUnlocked(SCOPE_KEY)) return "referral";
    return "locked";
  }

  function setSimulateFree(val) {
    _simulateFree = Boolean(val);
    emit();
  }

  function onChange(fn) {
    if (typeof fn === "function") _listeners.push(fn);
  }

  function emit() {
    _listeners.forEach(function (fn) {
      try { fn(); } catch (_e) {}
    });
  }

  function getTxCode() {
    var u = getUser();
    var shortUid = u && u.uid ? u.uid.slice(0, 6).toUpperCase() : "GUEST";
    return NOTE_PREFIX + " " + shortUid;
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
    var params = [
      "amount=" + encodeURIComponent(String(Number(amount) || getPrice())),
      "addInfo=" + encodeURIComponent(txCode)
    ];
    if (_bankCfg.momoName) params.push("accountName=" + encodeURIComponent(_bankCfg.momoName));
    return "https://img.vietqr.io/image/MOMO-" + encodeURIComponent(p) + "-compact2.png?" + params.join("&");
  }

  function getPendingRequest() {
    return _requests.find(function (r) { return r.status === "pending" && r.product === PRODUCT_ID; }) || null;
  }

  function getRejectedRequest() {
    return _requests.find(function (r) { return r.status === "rejected" && r.product === PRODUCT_ID; }) || null;
  }

  function applyPaymentConfig(d) {
    if (!d || typeof d !== "object") return;
    if (window.KETProof && typeof window.KETProof.applyReceiveConfig === "function") {
      window.KETProof.applyReceiveConfig(_bankCfg, d);
    } else {
      if (d.contactZalo) _bankCfg.contactZalo = String(d.contactZalo);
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
    if (window.LMSCoursePrices) window.LMSCoursePrices.applyPaymentConfig(d);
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
    var jobs = [];

    var cfgP = (auth && typeof auth.getPaymentConfig === "function")
      ? auth.getPaymentConfig({ force: force })
      : fs.getDoc(fs.doc(db, "config", "payment")).then(function (snap) {
          return (snap && snap.exists && snap.exists()) ? { exists: true, data: snap.data() || {} } : { exists: false, data: {} };
        });
    jobs.push(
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
    );

    if (user) {
      var entP = (auth && typeof auth.getUserEntitlement === "function")
        ? auth.getUserEntitlement(user.uid, { force: force })
        : fs.getDoc(fs.doc(db, "entitlements", user.uid)).then(function (snap) {
            return (snap && snap.exists && snap.exists()) ? { exists: true, data: snap.data() || {} } : { exists: false, data: {} };
          });
      jobs.push(
        entP.then(function (res) {
          if (res && res.exists) {
            var d = res.data || {};
            _ent = {
              toeic300: Boolean(d.toeic300 || d.vipAll),
              vipAll: Boolean(d.vipAll),
              loaded: true
            };
          } else {
            _ent = { toeic300: false, vipAll: false, loaded: true };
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
      _ent = { toeic300: false, vipAll: false, loaded: true };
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
    var old = document.getElementById("toeic-paywall-modal");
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
    overlay.id = "toeic-paywall-modal";
    overlay.className = "tr-modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "tr-pw-title");
    document.body.appendChild(overlay);

    var triggerReason = opts.topicTitle
      ? ('Nội dung <strong>' + esc(opts.topicTitle) + '</strong> thuộc gói Full TOEIC 0–300+ (40 chủ đề + Kho 100 đề chuẩn IIG).')
      : 'Bạn đang học thử miễn phí <strong>2 chủ đề đầu tiên (62 từ) &amp; 2 đề thi mẫu chuẩn IIG</strong>.';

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
        ? '<s class="tr-ref-old">' + esc(formatVnd(priceInfo.originalAmount)) + '</s> ' + esc(formatVnd(finalAmount)) + ' <span class="tr-ref-disc">-' + priceInfo.discountPct + '%</span>'
        : esc(formatVnd(finalAmount));

      var autoRefInfo = (!refMsgText && activeObj && activeObj.type === "track" && activeCode)
        ? ("✓ Đang áp dụng mã giới thiệu " + activeCode + (activeObj.ownerEmail ? " — Đơn hàng sẽ gửi thông báo trực tiếp tới CTV phụ trách." : "."))
        : "";
      var refBannerText = refMsgText || autoRefInfo;
      var refBannerKind = refMsgText ? (refMsgKind || "info") : "ok";

      var sentProofBtn = (pending && window.KETProof && window.KETProof.isSafeDataUrl(pending.proofImage))
        ? ' <button type="button" class="tr-btn xs" id="tr-view-sent-proof" style="margin-left:6px;">🔍 Xem ảnh CK đã gửi</button>'
        : '';
      var statusHtml = pending
        ? '<div class="tr-pw-banner info"><span>⏳ <strong>Đã gửi yêu cầu duyệt!</strong> Mã CK: <code>' + esc(pending.txCode) + '</code>. Admin/CTV sẽ mở khóa nhanh trong vài phút.' + sentProofBtn + '</span></div>'
        : rejected
          ? '<div class="tr-pw-banner err"><span>✕ Yêu cầu trước chưa được duyệt. Vui lòng kiểm tra đúng số tiền <strong>' + esc(formatVnd(finalAmount)) + '</strong> và nội dung <code>' + esc(displayTxCode) + '</code> rồi gửi lại.</span></div>'
          : '';

      var authApi = getAuth();
      var needsGmailLink = Boolean(user && authApi && typeof authApi.hasLinkedGmail === "function" && !authApi.hasLinkedGmail(user));
      var loginWarn = (!user && authApi && authApi.configured)
        ? '<div class="tr-pw-banner warn">⚠ Hãy đăng nhập / tạo nick trước để hệ thống gắn quyền mở khóa TOEIC 0–300+ vào đúng tài khoản của bạn.</div>'
        : needsGmailLink
          ? '<div class="tr-pw-banner info" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><span>📧 Liên kết Gmail để nhận thông báo tự động khi đơn được duyệt.</span><button type="button" class="tr-btn sm primary" data-pw-link-gmail="1">Liên kết Gmail</button></div>'
          : '';

      overlay.innerHTML =
        '<div class="tr-modal-card">' +
          '<div class="tr-modal-head">' +
            '<div>' +
              '<span class="tr-pw-kicker">MỞ KHÓA TRỌN ĐỜI · ' + esc(rc.kickerSuffix) + '</span>' +
              '<h2 id="tr-pw-title">🔓 Mở Full Lộ Trình TOEIC 0–300+ (' + esc(formatVnd(curPrice)) + ')</h2>' +
            '</div>' +
            '<button type="button" class="tr-btn xs" id="tr-pw-close" aria-label="Đóng">✕</button>' +
          '</div>' +
          '<div class="tr-pw-reason">' +
            triggerReason + ' Mở khóa <strong>trọn bộ 40 chủ đề (1.034 từ TOEIC chia 4 giai đoạn) + Toàn bộ kho Đề thi mẫu chuẩn IIG (100 câu/đề · đủ 7 Parts · tự cập nhật +10 đề mỗi tuần tới đủ 100 đề)</strong> — chỉ <strong>' + esc(formatVnd(curPrice)) + ' trọn đời</strong>.' +
          '</div>' +
          loginWarn +
          statusHtml +
          '<div class="tr-ref-box">' +
            '<label for="tr-ref-input">🎟 Mã giới thiệu / mã CTV (nếu có):</label>' +
            '<div class="tr-ref-row">' +
              '<input type="text" id="tr-ref-input" class="tr-input" maxlength="32" value="' + esc(activeCode) + '" placeholder="Nhập mã giới thiệu / mã CTV..." />' +
              '<button type="button" class="tr-btn sm primary" id="tr-ref-apply">Áp dụng</button>' +
            '</div>' +
            (refBannerText ? '<div id="tr-ref-msg" class="tr-pw-banner ' + esc(refBannerKind) + '" style="margin-top:0.45rem;margin-bottom:0;">' + esc(refBannerText) + '</div>' : '<div id="tr-ref-msg"></div>') +
          '</div>' +
          (window.KETProof && typeof window.KETProof.renderAutoBanner === "function" ? window.KETProof.renderAutoBanner(rc) : '') +
          '<div class="tr-pw-qr-grid">' +
            '<div class="tr-pw-qr-box">' +
              '<img id="tr-qr-img" src="' + esc(qrUrl) + '" alt="Mã QR ' + esc(rc.bankName) + ' ' + esc(formatVnd(finalAmount)) + '" width="192" height="220" />' +
              '<small>' + esc(rc.scanHint) + '</small>' +
            '</div>' +
            '<div class="tr-pw-info">' +
              '<div class="tr-pw-row"><span>Thanh toán</span><strong><span class="' + esc(rc.badgeClass) + '">' + esc(rc.badgeText) + '</span> ' + esc(rc.methodText) + '</strong></div>' +
              '<div class="tr-pw-row"><span>' + esc(rc.accountLabel) + '</span><strong class="tr-pw-code" data-allow-select>' + esc(rc.accountNo) + '</strong><button type="button" class="tr-btn xs" data-copy="' + esc(rc.accountNo) + '">Copy</button></div>' +
              (rc.accountName ? '<div class="tr-pw-row"><span>' + esc(rc.holderLabel) + '</span><strong>' + esc(rc.accountName) + '</strong></div>' : '') +
              '<div class="tr-pw-row"><span>Số tiền</span><strong class="tr-pw-price" id="tr-pw-amount">' + priceHtml + '</strong><button type="button" class="tr-btn xs" data-copy="' + esc(String(finalAmount)) + '">Copy</button></div>' +
              '<div class="tr-pw-row"><span>Nội dung CK</span><strong class="tr-pw-code" id="tr-pw-code" data-allow-select>' + esc(displayTxCode) + '</strong><button type="button" class="tr-btn xs" data-copy="' + esc(displayTxCode) + '">Copy</button></div>' +
            '</div>' +
          '</div>' +
          '<div class="tr-pw-form">' +
            '<div id="tr-proof-slot"></div>' +
            '<label for="tr-pw-note">' + esc(rc.noteLabel) + '</label>' +
            '<input type="text" id="tr-pw-note" class="tr-input" maxlength="200" value="' + esc(draftNote) + '" placeholder="' + esc(rc.notePlaceholder) + '" />' +
            '<div class="tr-pw-actions">' +
              '<button type="button" class="tr-btn amber" id="tr-pw-submit">✅ Tôi đã ' + esc(rc.submitVerb) + ' ' + esc(formatVnd(finalAmount)) + ' — Gửi duyệt</button>' +
              '<button type="button" class="tr-btn primary" id="tr-pw-recheck">↻ Kiểm tra mở khóa</button>' +
            '</div>' +
            (_bankCfg.contactZalo ? '<small class="tr-pw-zalo">Hỗ trợ duyệt nhanh: <strong>' + esc(_bankCfg.contactZalo) + '</strong></small>' : '') +
            '<div id="tr-pw-fb"></div>' +
          '</div>' +
        '</div>';

      overlay.querySelector("#tr-pw-close").addEventListener("click", closeModal);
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
      var noteEl = overlay.querySelector("#tr-pw-note");
      if (noteEl) {
        noteEl.addEventListener("input", function () { draftNote = noteEl.value; });
      }
      overlay.querySelectorAll("[data-copy]").forEach(function (b) {
        b.addEventListener("click", function () { copyText(b.getAttribute("data-copy"), b); });
      });

      var refApply = overlay.querySelector("#tr-ref-apply");
      var refInput = overlay.querySelector("#tr-ref-input");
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

      var fbBox = overlay.querySelector("#tr-pw-fb");
      var proofSlot = overlay.querySelector("#tr-proof-slot");
      if (window.KETProof && proofSlot) {
        window.KETProof.mountUploader(proofSlot, proofState, {
          idPrefix: "tr",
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
      var viewSentBtn = overlay.querySelector("#tr-view-sent-proof");
      if (viewSentBtn && pending && window.KETProof) {
        viewSentBtn.addEventListener("click", function () {
          window.KETProof.openLightbox(pending.proofImage, {
            title: "Ảnh minh chứng CK đã gửi",
            txCode: pending.txCode,
            amount: pending.amount
          });
        });
      }

      overlay.querySelector("#tr-pw-submit").addEventListener("click", async function () {
        if (!window.KETProof || !window.KETProof.isSafeDataUrl(proofState.dataUrl)) {
          if (window.KETProof && proofSlot) {
            window.KETProof.highlightError(proofSlot, "Bạn bắt buộc phải tải ảnh minh chứng chuyển khoản trước khi gửi duyệt.");
          }
          fbBox.className = "tr-pw-banner warn";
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
        var rawNote = overlay.querySelector("#tr-pw-note").value;
        var finalNote = window.KETProof && window.KETProof.formatOrderNote
          ? window.KETProof.formatOrderNote(rawNote, rc.orderTag)
          : ("[" + (rc.isBank ? rc.bankId : "MoMo") + "] " + String(rawNote || "").trim()).slice(0, 200);
        var res = await submitRequest(submitTxCode, finalNote, finalAmount, submitCode, proofState);
        if (res.ok) {
          fbBox.className = "tr-pw-banner ok";
          fbBox.textContent = "✓ Đã gửi yêu cầu duyệt! Admin/CTV sẽ mở khóa trọn bộ 40 chủ đề trong vài phút.";
          btn.textContent = "✓ Đã gửi yêu cầu";
        } else {
          btn.disabled = false;
          fbBox.className = "tr-pw-banner warn";
          fbBox.textContent = res.message;
        }
      });

      overlay.querySelector("#tr-pw-recheck").addEventListener("click", async function () {
        var btn = this;
        btn.disabled = true;
        btn.textContent = "Đang kiểm tra...";
        await refresh({ force: true, includeRequests: true });
        btn.disabled = false;
        btn.textContent = "↻ Kiểm tra mở khóa";
        if (isUnlocked()) {
          fbBox.className = "tr-pw-banner ok";
          fbBox.textContent = "🎉 Đã mở khóa trọn bộ 40 chủ đề TOEIC 0–300+! Đang cập nhật...";
          setTimeout(closeModal, 700);
        } else {
          fbBox.className = "tr-pw-banner info";
          fbBox.textContent = "Tài khoản hiện đang ở gói Học thử (2 chủ đề đầu). Nếu vừa chuyển khoản " + formatVnd(getPrice()) + ", vui lòng chờ Admin/CTV bấm duyệt.";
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
              fbBox.className = "tr-pw-banner ok";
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
        if (document.getElementById("toeic-paywall-modal")) draw();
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

  var toeicApi = {
    FREE_TOPICS: FREE_TOPICS,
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
    isTopicUnlocked: isTopicUnlocked,
    getUnlockReason: getUnlockReason,
    getPendingRequest: getPendingRequest,
    refresh: refresh,
    onChange: onChange,
    openUpgradeModal: openUpgradeModal,
    closeModal: closeModal
  };
  Object.defineProperty(toeicApi, "PRICE_VND", { enumerable: true, get: getPrice });
  window.TOEICPaywall = toeicApi;
})();
