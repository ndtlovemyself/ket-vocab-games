/*
 * Speaking Topics Shared VietQR Paywall (TA 1–2 & TA 3–4)
 * Single set: 10.000đ (speaking_ta12 / speaking_ta34) | Combo both: 15.000đ (speaking_ta_combo)
 * Independent flags: entitlements/{uid}.speakingTa12 & .speakingTa34 (never clobbers active/quizKtdl/quizDldl).
 */
(function () {
  "use strict";

  var SINGLE_PRICE = 10000;
  var COMBO_PRICE = 15000;

  var DEFAULT_BANK = {
    momoPhone: "0876526310",
    momoName: "NGUYEN DUC THINH",
    momoEnabled: true,
    contactZalo: "0876526310"
  };

  var _ent = { speakingTa12: false, speakingTa34: false, vipAll: false, loaded: false };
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

  function getSinglePrice(dataCfg) {
    var pid = (dataCfg && dataCfg.productId) || "speaking_ta12";
    var fb = (dataCfg && Number(dataCfg.singlePrice)) || SINGLE_PRICE;
    return window.LMSCoursePrices ? window.LMSCoursePrices.get(pid, fb) : fb;
  }

  function getComboPrice(dataCfg) {
    var pid = (dataCfg && dataCfg.comboProductId) || "speaking_ta_combo";
    var fb = (dataCfg && Number(dataCfg.comboPrice)) || COMBO_PRICE;
    return window.LMSCoursePrices ? window.LMSCoursePrices.get(pid, fb) : fb;
  }

  function formatShort(n) {
    if (window.LMSCoursePrices) return window.LMSCoursePrices.formatShort(n);
    var v = Math.round(Number(n) || 0);
    return (v >= 1000 && v % 1000 === 0) ? ((v / 1000) + "k") : formatVnd(v);
  }

  function formatVnd(n) {
    return (Number(n) || SINGLE_PRICE).toLocaleString("vi-VN") + "đ";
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

  function isSubjectUnlocked(subjectKey) {
    if (_simulateFree) return false;
    if (window.LMSAutoVip && window.LMSAutoVip.isUnlocked(_ent)) return true;
    if (isAdminReal() || isCtvReal()) return true;
    if (_ent.vipAll || (subjectKey === "ta12" ? Boolean(_ent.speakingTa12) : Boolean(_ent.speakingTa34))) return true;
    if (window.KETMonthlyVip && window.KETMonthlyVip.isCurrentUserVip()) return true;
    return Boolean(window.KETReferral && window.KETReferral.isFreeUnlocked(subjectKey));
  }

  function isItemUnlocked(subjectKey, item) {
    if (!item) return false;
    if (item.free) return true;
    return isSubjectUnlocked(subjectKey);
  }

  function getTxCode(prefix) {
    var u = getUser();
    var cleanPrefix = String(prefix || "TA12").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8) || "TA12";
    var suffix = u && u.uid ? u.uid.replace(/[^a-zA-Z0-9]/g, "").slice(0, 6).toUpperCase() : "GUEST";
    return cleanPrefix + " " + suffix;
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

  function applyPaymentConfig(d) {
    if (!d || typeof d !== "object") return;
    // Receiving account info only; NEVER pull Listening's 20.000đ price!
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
            _ent = { speakingTa12: Boolean(d.speakingTa12), speakingTa34: Boolean(d.speakingTa34), vipAll: Boolean(d.vipAll), loaded: true };
          } else {
            _ent = { speakingTa12: false, speakingTa34: false, vipAll: false, loaded: true };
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
      _ent = { speakingTa12: false, speakingTa34: false, vipAll: false, loaded: true };
      _requests = [];
      _requestsLoadedAt = 0;
    }

    await Promise.all(jobs);
    emit();
  }

  async function submitRequest(planObj, noteText, finalAmount, referralCode, proof) {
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
        amount: Number(finalAmount) || planObj.amount,
        txCode: planObj.txCode + (referralCode ? (" " + referralCode) : ""),
        referralCode: String(referralCode || ""),
        product: planObj.productId,
        productLabel: planObj.label,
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
    var old = document.getElementById("sp-paywall-modal");
    if (old) old.remove();
  }

  function openUpgradeModal(dataCfg, opts) {
    closeModal();
    opts = opts || {};
    var proofState = { dataUrl: "", width: 0, height: 0, sizeKb: 0, error: "", busy: false, _cleanupPaste: null };
    _activeProofState = proofState;
    var otherUnlocked = isSubjectUnlocked(dataCfg.otherSubjectKey);
    var singlePlan = {
      key: "single",
      productId: dataCfg.productId,
      label: "Mở Full " + dataCfg.title,
      shortLabel: dataCfg.shortTitle + " — " + formatVnd(getSinglePrice(dataCfg)),
      amount: getSinglePrice(dataCfg),
      txCode: getTxCode(dataCfg.notePrefix)
    };
    var comboPlan = {
      key: "combo",
      productId: dataCfg.comboProductId || "speaking_ta_combo",
      label: "Combo Full Speaking TA 1–4 (2 bộ)",
      shortLabel: "Combo TA 1–4 — " + formatVnd(getComboPrice(dataCfg)),
      amount: getComboPrice(dataCfg),
      txCode: getTxCode(dataCfg.comboPrefix || "COMBOTA")
    };
    var activePlanKey = (!otherUnlocked && opts.defaultPlan === "combo") ? "combo" : "single";
    var refMsgText = "";
    var refMsgKind = "";
    var draftNote = "";

    var overlay = document.createElement("div");
    overlay.id = "sp-paywall-modal";
    overlay.className = "tq-modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    document.body.appendChild(overlay);

    function draw() {
      if (typeof _stopAutoPoll === "function") {
        _stopAutoPoll();
        _stopAutoPoll = null;
      }
      var curSingleAmt = getSinglePrice(dataCfg);
      var curComboAmt = getComboPrice(dataCfg);
      var otherPid = dataCfg.otherSubjectKey === "ta34" ? "speaking_ta34" : "speaking_ta12";
      var otherSingleAmt = window.LMSCoursePrices ? window.LMSCoursePrices.get(otherPid, SINGLE_PRICE) : SINGLE_PRICE;
      var saveAmt = (curSingleAmt + otherSingleAmt) - curComboAmt;
      singlePlan.amount = curSingleAmt;
      singlePlan.shortLabel = dataCfg.shortTitle + " — " + formatVnd(curSingleAmt);
      comboPlan.amount = curComboAmt;
      comboPlan.shortLabel = "Combo TA 1–4 — " + formatVnd(curComboAmt);

      var plan = activePlanKey === "combo" ? comboPlan : singlePlan;
      var scopeKey = activePlanKey === "combo" ? "speaking_combo" : dataCfg.subjectKey;
      var refApi = window.KETReferral;
      var priceInfo = refApi
        ? refApi.getPriceInfo(plan.amount, scopeKey)
        : { originalAmount: plan.amount, finalAmount: plan.amount, savedAmount: 0, discountPct: 0, code: "", applied: false };
      var finalAmount = priceInfo.finalAmount;
      var activeObj = refApi ? refApi.getActiveCodeObj() : null;
      var activeCode = (activeObj && refApi.matchesScope(activeObj, scopeKey)) ? activeObj.code : "";
      var displayTxCode = plan.txCode + (activeCode ? (" " + activeCode) : "");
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
      var pending = _requests.find(function (r) {
        return r.status === "pending" && (r.product === plan.productId || r.product === comboPlan.productId);
      });
      var rejected = !pending ? _requests.find(function (r) {
        return r.status === "rejected" && r.product === plan.productId;
      }) : null;
      var user = getUser();

      var priceHtml = priceInfo.applied
        ? '<s class="ref-old-price">' + esc(formatVnd(priceInfo.originalAmount)) + '</s> ' + esc(formatVnd(finalAmount)) + ' <span class="ref-disc-tag">-' + priceInfo.discountPct + '%</span>'
        : esc(formatVnd(finalAmount));

      var autoRefInfo = (!refMsgText && activeObj && activeObj.type === "track" && activeCode)
        ? ("✓ Đang áp dụng mã giới thiệu " + activeCode + (activeObj.ownerEmail ? " — Đơn hàng sẽ gửi thông báo trực tiếp tới CTV phụ trách." : "."))
        : "";
      var refBannerText = refMsgText || autoRefInfo;
      var refBannerKind = refMsgText ? (refMsgKind || "info") : "ok";

      var refHtml =
        '<div class="ref-box">' +
          '<label for="sp-ref-input">🎟 Mã giới thiệu / mã CTV (nếu có):</label>' +
          '<div class="ref-row">' +
            '<input type="text" id="sp-ref-input" class="sp-input" maxlength="32" value="' + esc(activeCode) + '" placeholder="Nhập mã giới thiệu / mã CTV..." />' +
            '<button type="button" class="sp-btn sm primary" id="sp-ref-apply">Áp dụng</button>' +
          '</div>' +
          (refBannerText ? '<div id="sp-ref-msg" class="sp-banner ' + esc(refBannerKind) + '" style="margin:0.45rem 0 0;padding:0.45rem 0.7rem;font-size:0.78rem;">' + esc(refBannerText) + '</div>' : '<div id="sp-ref-msg"></div>') +
        '</div>';

      var tabsHtml = !otherUnlocked
        ? '<div class="plan-tabs">' +
            '<button type="button" class="plan-tab ' + (activePlanKey === "single" ? "active" : "") + '" data-plan="single">' +
              '<strong>' + esc(dataCfg.icon) + ' ' + esc(singlePlan.shortLabel) + '</strong>' +
              '<small>Mở trọn bộ ' + esc(dataCfg.shortTitle) + '</small>' +
            '</button>' +
            '<button type="button" class="plan-tab ' + (activePlanKey === "combo" ? "active" : "") + '" data-plan="combo">' +
              (saveAmt > 0 ? '<span class="plan-save">TIẾT KIỆM ' + esc(formatShort(saveAmt).toUpperCase()) + '</span>' : '') +
              '<strong>🔥 ' + esc(comboPlan.shortLabel) + '</strong>' +
              '<small>Mở cả TA 1–2 (48 chủ đề + 7 + 30) &amp; TA 3–4 (50 đề)</small>' +
            '</button>' +
          '</div>'
        : '';

      var sentProofBtn = (pending && window.KETProof && window.KETProof.isSafeDataUrl(pending.proofImage))
        ? ' <button type="button" class="sp-btn xs" id="sp-view-sent-proof" style="margin-left:6px;">🔍 Xem ảnh CK đã gửi</button>'
        : '';
      var statusHtml = pending
        ? '<div class="sp-banner info"><span>⏳ Đã gửi yêu cầu duyệt! Mã CK: <code>' + esc(pending.txCode) + '</code>. Admin sẽ mở khóa trong trang quản trị.' + sentProofBtn + '</span></div>'
        : rejected
          ? '<div class="sp-banner err"><span>✕ Yêu cầu trước chưa được duyệt. Kiểm tra đúng số tiền ' + esc(formatVnd(plan.amount)) + ' và nội dung ' + esc(plan.txCode) + ' rồi gửi lại.</span></div>'
          : '';

      var authApi = getAuth();
      var needsGmailLink = Boolean(user && authApi && typeof authApi.hasLinkedGmail === "function" && !authApi.hasLinkedGmail(user));
      var loginWarn = (!user && authApi && authApi.configured)
        ? '<div class="sp-banner warn">⚠ Hãy đăng nhập / tạo nick trước để hệ thống gắn quyền mở khóa vào đúng tài khoản của bạn.</div>'
        : needsGmailLink
          ? '<div class="sp-banner info" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><span>📧 Liên kết Gmail để nhận thông báo tự động khi đơn được duyệt.</span><button type="button" class="sp-btn sm primary" data-pw-link-gmail="1">Liên kết Gmail</button></div>'
          : '';

      var reasonText = opts.reason
        ? esc(opts.reason)
        : ("Bạn đang học miễn phí 1/3 đầu (" + esc(dataCfg.freeSummary) + "). Mở khóa trọn bộ chỉ " + formatVnd(singlePlan.amount) + (!otherUnlocked ? (" hoặc Combo cả 2 bộ " + formatVnd(comboPlan.amount) + ".") : "."));

      overlay.innerHTML =
        '<div class="tq-modal-card">' +
          '<div class="tq-modal-head">' +
            '<div>' +
              '<span class="pw-kicker">MỞ KHÓA VĨNH VIỄN · ' + esc(rc.kickerSuffix) + '</span>' +
              '<h2 id="sp-pw-title">🔓 ' + esc(plan.label) + '</h2>' +
            '</div>' +
            '<button type="button" class="sp-btn xs" id="sp-pw-close" aria-label="Đóng">✕</button>' +
          '</div>' +
          '<p style="font-size:0.86rem;color:#CBD5E1;margin-bottom:0.75rem;">' + reasonText + '</p>' +
          tabsHtml +
          loginWarn +
          statusHtml +
          refHtml +
          (window.KETProof && typeof window.KETProof.renderAutoBanner === "function" ? window.KETProof.renderAutoBanner(rc) : '') +
          '<div class="pw-qr-grid">' +
            '<div class="pw-qr-box">' +
              '<img id="sp-qr-img" src="' + esc(qrUrl) + '" alt="Mã QR ' + esc(rc.bankName) + ' ' + esc(formatVnd(finalAmount)) + '" width="192" height="220" />' +
              '<small>' + esc(rc.scanHint) + '</small>' +
            '</div>' +
            '<div class="pw-info">' +
              '<div class="pw-row"><span>Thanh toán</span><strong><span class="' + esc(rc.badgeClass) + '">' + esc(rc.badgeText) + '</span> ' + esc(rc.methodText) + '</strong></div>' +
              '<div class="pw-row"><span>' + esc(rc.accountLabel) + '</span><strong class="pw-mono">' + esc(rc.accountNo) + '</strong><button type="button" class="sp-btn xs" data-copy="' + esc(rc.accountNo) + '">Copy</button></div>' +
              (rc.accountName ? '<div class="pw-row"><span>' + esc(rc.holderLabel) + '</span><strong>' + esc(rc.accountName) + '</strong></div>' : '') +
              '<div class="pw-row"><span>Số tiền</span><strong class="pw-price" id="sp-pw-amount">' + priceHtml + '</strong><button type="button" class="sp-btn xs" data-copy="' + esc(String(finalAmount)) + '">Copy</button></div>' +
              '<div class="pw-row"><span>Nội dung CK</span><strong class="pw-code" id="sp-pw-code">' + esc(displayTxCode) + '</strong><button type="button" class="sp-btn xs" data-copy="' + esc(displayTxCode) + '">Copy</button></div>' +
            '</div>' +
          '</div>' +
          '<div class="pw-form">' +
            '<div id="sp-proof-slot"></div>' +
            '<label for="sp-pw-note">' + esc(rc.noteLabel) + '</label>' +
            '<input type="text" id="sp-pw-note" class="sp-input" maxlength="200" value="' + esc(draftNote) + '" placeholder="' + esc(rc.notePlaceholder) + '" />' +
            '<div class="pw-actions">' +
              '<button type="button" class="sp-btn amber" id="sp-pw-submit">✅ Tôi đã ' + esc(rc.submitVerb) + ' ' + esc(formatVnd(finalAmount)) + ' — Gửi duyệt</button>' +
              '<button type="button" class="sp-btn primary" id="sp-pw-recheck">↻ Kiểm tra mở khóa</button>' +
            '</div>' +
            (_bankCfg.contactZalo ? '<small style="font-size:0.75rem;color:#94A3B8;">Hỗ trợ duyệt nhanh Zalo/SĐT: <strong>' + esc(_bankCfg.contactZalo) + '</strong></small>' : '') +
            '<div id="sp-pw-fb"></div>' +
          '</div>' +
        '</div>';

      overlay.querySelector("#sp-pw-close").addEventListener("click", closeModal);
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
      var noteEl = overlay.querySelector("#sp-pw-note");
      if (noteEl) {
        noteEl.addEventListener("input", function () { draftNote = noteEl.value; });
      }
      overlay.querySelectorAll("[data-plan]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (noteEl) draftNote = noteEl.value;
          activePlanKey = b.getAttribute("data-plan");
          draw();
        });
      });
      overlay.querySelectorAll("[data-copy]").forEach(function (b) {
        b.addEventListener("click", function () { copyText(b.getAttribute("data-copy"), b); });
      });

      var refApply = overlay.querySelector("#sp-ref-apply");
      var refInput = overlay.querySelector("#sp-ref-input");
      if (refApply && refInput) {
        refApply.addEventListener("click", function () {
          if (!window.KETReferral) return;
          var res = window.KETReferral.applyCode(refInput.value, scopeKey);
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

      var fbBox = overlay.querySelector("#sp-pw-fb");
      var proofSlot = overlay.querySelector("#sp-proof-slot");
      if (window.KETProof && proofSlot) {
        window.KETProof.mountUploader(proofSlot, proofState, {
          idPrefix: "sp",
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
      var viewSentBtn = overlay.querySelector("#sp-view-sent-proof");
      if (viewSentBtn && pending && window.KETProof) {
        viewSentBtn.addEventListener("click", function () {
          window.KETProof.openLightbox(pending.proofImage, {
            title: "Ảnh minh chứng CK đã gửi",
            txCode: pending.txCode,
            amount: pending.amount
          });
        });
      }

      overlay.querySelector("#sp-pw-submit").addEventListener("click", async function () {
        if (!window.KETProof || !window.KETProof.isSafeDataUrl(proofState.dataUrl)) {
          if (window.KETProof && proofSlot) {
            window.KETProof.highlightError(proofSlot, "Bạn bắt buộc phải tải ảnh minh chứng chuyển khoản trước khi gửi duyệt.");
          }
          fbBox.className = "sp-banner warn";
          fbBox.textContent = "⚠ Vui lòng đính kèm ảnh chụp bill chuyển khoản trước khi bấm gửi duyệt.";
          return;
        }
        var btn = this;
        btn.disabled = true;
        var submitCode = activeCode;
        if (!submitCode && refInput && refInput.value.trim() && window.KETReferral) {
          var typedObj = window.KETReferral.findCodeObj(refInput.value);
          if (typedObj && typedObj.active !== false && typedObj.type === "track" && window.KETReferral.matchesScope(typedObj, scopeKey)) {
            window.KETReferral.applyCode(typedObj.code, scopeKey);
            submitCode = typedObj.code;
          }
        }
        var rawNote = overlay.querySelector("#sp-pw-note").value;
        var finalNote = window.KETProof && window.KETProof.formatOrderNote
          ? window.KETProof.formatOrderNote(rawNote, rc.orderTag)
          : ("[" + (rc.isBank ? rc.bankId : "MoMo") + "] " + String(rawNote || "").trim()).slice(0, 200);
        var res = await submitRequest(plan, finalNote, finalAmount, submitCode, proofState);
        if (res.ok) {
          fbBox.className = "sp-banner ok";
          fbBox.textContent = "✓ Đã gửi yêu cầu duyệt! Admin sẽ mở khóa trong vài phút.";
          btn.textContent = "✓ Đã gửi yêu cầu";
        } else {
          btn.disabled = false;
          fbBox.className = "sp-banner warn";
          fbBox.textContent = res.message;
        }
      });

      overlay.querySelector("#sp-pw-recheck").addEventListener("click", async function () {
        var btn = this;
        btn.disabled = true;
        btn.textContent = "Đang kiểm tra...";
        await refresh({ force: true, includeRequests: true });
        btn.disabled = false;
        btn.textContent = "↻ Kiểm tra mở khóa";
        if (isSubjectUnlocked(dataCfg.subjectKey)) {
          fbBox.className = "sp-banner ok";
          fbBox.textContent = "🎉 Đã mở khóa trọn bộ " + dataCfg.title + "! Đang tải lại...";
          setTimeout(closeModal, 800);
        } else {
          fbBox.className = "sp-banner info";
          fbBox.textContent = "Tài khoản hiện vẫn ở gói Free 1/3. Nếu vừa chuyển khoản, vui lòng chờ Admin bấm duyệt.";
        }
      });

      if (rc.sepayAutoEnabled && user && !isSubjectUnlocked(dataCfg.subjectKey) && window.KETProof && typeof window.KETProof.startAutoPoll === "function") {
        _stopAutoPoll = window.KETProof.startAutoPoll({
          enabled: true,
          isLoggedIn: true,
          isUnlocked: function () { return isSubjectUnlocked(dataCfg.subjectKey); },
          refresh: refresh,
          onUnlocked: function () {
            if (fbBox) {
              fbBox.className = "sp-banner ok";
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
    if (getUser() && !isSubjectUnlocked(dataCfg.subjectKey) && (!_requestsLoadedAt || (Date.now() - _requestsLoadedAt) > 120000)) {
      refresh({ includeRequests: true }).then(function () {
        if (document.getElementById("sp-paywall-modal")) draw();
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

  window.SPPaywall = {
    SINGLE_PRICE: SINGLE_PRICE,
    COMBO_PRICE: COMBO_PRICE,
    getSinglePrice: getSinglePrice,
    getComboPrice: getComboPrice,
    formatVnd: formatVnd,
    formatShort: formatShort,
    getBankConfig: function () { return _bankCfg; },
    applyPaymentConfig: applyPaymentConfig,
    isAdminReal: isAdminReal,
    isCtvReal: isCtvReal,
    isSimulateFree: function () { return _simulateFree; },
    setSimulateFree: setSimulateFree,
    isSubjectUnlocked: isSubjectUnlocked,
    isItemUnlocked: isItemUnlocked,
    refresh: refresh,
    onChange: onChange,
    openUpgradeModal: openUpgradeModal,
    closeModal: closeModal
  };
})();
