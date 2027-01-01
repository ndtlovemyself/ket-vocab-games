/*
 * LMS Của NDT — Shared Academic Course Paywall Factory (MoMo-only)
 * Supports Quản trị học (25k), Kiểm toán căn bản (30k), CTDL&GT (20k) and future courses.
 * Auto-VIP cascade: Admin -> Active CTV -> Monthly/Permanent VIP -> vipAll -> entitlementFlag -> Referral scope.
 */
(function () {
  "use strict";

  var DEFAULT_MOMO = {
    momoPhone: "0876526310",
    momoName: "NGUYEN DUC THINH",
    momoEnabled: true,
    contactZalo: "0876526310"
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function createCoursePaywall(cfg) {
    var DEFAULT_PRICE_VND = Number(cfg.priceVnd) || 20000;
    var PRODUCT_ID = String(cfg.productKey || "");
    var ENT_FLAG = String(cfg.entitlementFlag || "");
    var SCOPE_KEY = String(cfg.refScope || "");
    var TX_PREFIX = String(cfg.txPrefix || "COURSE").toUpperCase();
    var PRODUCT_LABEL = String(cfg.productLabel || cfg.title || PRODUCT_ID);
    var COURSE_TITLE = String(cfg.title || PRODUCT_LABEL);
    var REASON_HTML = String(cfg.priceReasonHtml || ("Trọn bộ tài liệu ôn tập có hình minh họa và toàn bộ câu hỏi môn <strong>" + esc(COURSE_TITLE) + "</strong>."));
    var STRICT_PAID_ONLY = Boolean(cfg.strictPaidOnly);
    var HIDE_REFERRAL = Boolean(cfg.hideReferralBox);
    var MODAL_ID = "acpw-overlay-" + SCOPE_KEY;

    function getPrice() {
      if (STRICT_PAID_ONLY) return DEFAULT_PRICE_VND;
      return (window.LMSCoursePrices && PRODUCT_ID)
        ? window.LMSCoursePrices.get(PRODUCT_ID, DEFAULT_PRICE_VND)
        : DEFAULT_PRICE_VND;
    }

    function formatShort(n) {
      var v = n == null ? getPrice() : n;
      if (window.LMSCoursePrices) return window.LMSCoursePrices.formatShort(v);
      var r = Math.round(Number(v) || 0);
      return (r >= 1000 && r % 1000 === 0) ? ((r / 1000) + "k") : formatVnd(r);
    }

    var _ent = { vipAll: false, loaded: false };
    _ent[ENT_FLAG] = false;
    var _bankCfg = Object.assign({}, DEFAULT_MOMO);
    var _requests = [];
    var _requestsLoadedAt = 0;
    var _simulateFree = false;
    var _listeners = [];
    var _activeProofState = null;
    var _stopAutoPoll = null;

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

    function isMonthlyVip() {
      if (!window.KETMonthlyVip) return false;
      if (typeof window.KETMonthlyVip.isCurrentUserVip === "function") return Boolean(window.KETMonthlyVip.isCurrentUserVip());
      if (typeof window.KETMonthlyVip.isCurrentUserActive === "function") return Boolean(window.KETMonthlyVip.isCurrentUserActive());
      return false;
    }

    function isUnlocked() {
      if (_simulateFree) return false;
      if (STRICT_PAID_ONLY) {
        if (isAdminReal()) return true;
        return Boolean(_ent[ENT_FLAG]);
      }
      if (window.LMSAutoVip && typeof window.LMSAutoVip.isUnlocked === "function" && window.LMSAutoVip.isUnlocked(_ent)) return true;
      if (isAdminReal() || isCtvReal()) return true;
      if (isMonthlyVip()) return true;
      if (Boolean(_ent.vipAll)) return true;
      if (Boolean(_ent[ENT_FLAG])) return true;
      return Boolean(window.KETReferral && window.KETReferral.isFreeUnlocked(SCOPE_KEY));
    }

    function getUnlockReason() {
      if (_simulateFree) return "locked";
      if (STRICT_PAID_ONLY) {
        if (isAdminReal()) return "admin";
        if (_ent[ENT_FLAG]) return "purchased";
        return "locked";
      }
      if (window.LMSAutoVip && typeof window.LMSAutoVip.getReason === "function") {
        var r = window.LMSAutoVip.getReason(_ent);
        if (r) return r;
      }
      if (isAdminReal()) return "admin";
      if (isCtvReal()) return "ctv";
      if (isMonthlyVip()) return "monthly_vip";
      if (_ent.vipAll) return "vip_all";
      if (_ent[ENT_FLAG]) return "purchased";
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
      if (window.KETProof && typeof window.KETProof.applyReceiveConfig === "function") {
        window.KETProof.applyReceiveConfig(_bankCfg, d);
      } else {
        if (d.contactZalo !== undefined) _bankCfg.contactZalo = d.contactZalo;
        if (d.momoPhone !== undefined) {
          var clean = window.KETProof && window.KETProof.cleanMomoPhone
            ? window.KETProof.cleanMomoPhone(d.momoPhone)
            : String(d.momoPhone || "").replace(/\D+/g, "");
          if (clean.length >= 9 && clean.length <= 12) _bankCfg.momoPhone = clean;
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
            var next = { vipAll: false, loaded: true };
            next[ENT_FLAG] = false;
            if (res && res.exists) {
              var d = res.data || {};
              next[ENT_FLAG] = Boolean(d[ENT_FLAG]);
              next.vipAll = Boolean(d.vipAll);
            }
            _ent = next;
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
        _ent = { vipAll: false, loaded: true };
        _ent[ENT_FLAG] = false;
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
      } catch (e) {
        return { ok: false, message: "Gửi yêu cầu chưa thành công: " + (e && e.message ? e.message : String(e)) };
      }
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
      var el = document.getElementById(MODAL_ID);
      if (el) el.remove();
    }

    function openUpgradeModal() {
      closeModal();
      var overlay = document.createElement("div");
      overlay.id = MODAL_ID;
      overlay.className = "ac-modal-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("data-allow-select", "1");
      document.body.appendChild(overlay);

      var draftNote = "";
      var refMsgText = "";
      var refMsgKind = "";
      var proofState = { dataUrl: "", width: 0, height: 0, sizeKb: 0, error: "", busy: false, _cleanupPaste: null };
      _activeProofState = proofState;

      function draw() {
        if (typeof _stopAutoPoll === "function") {
          _stopAutoPoll();
          _stopAutoPoll = null;
        }
        var user = getUser();
        var pending = getPendingRequest();
        var rejected = !pending ? getRejectedRequest() : null;
        var refApi = HIDE_REFERRAL ? null : window.KETReferral;
        var curPrice = getPrice();
        var priceInfo = refApi && typeof refApi.getPriceInfo === "function"
          ? refApi.getPriceInfo(curPrice, SCOPE_KEY)
          : { originalAmount: curPrice, finalAmount: curPrice, savedAmount: 0, discountPct: 0, code: "", applied: false };
        var finalAmount = priceInfo.finalAmount;
        var refObj = refApi && typeof refApi.getActiveCodeObj === "function" ? refApi.getActiveCodeObj() : null;
        var activeCode = (refObj && refApi && refApi.matchesScope(refObj, SCOPE_KEY)) ? refObj.code : "";
        var baseTxCode = getTxCode();
        var displayTxCode = activeCode ? (baseTxCode + " " + activeCode) : baseTxCode;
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

        var priceHtml = priceInfo.applied
          ? ('<s style="opacity:.6;font-weight:500;margin-right:6px;">' + esc(formatVnd(priceInfo.originalAmount)) + '</s>' + esc(formatVnd(finalAmount)) + ' <span class="ac-ref-disc">-' + priceInfo.discountPct + '%</span>')
          : esc(formatVnd(finalAmount));

        var statusHtml = "";
        if (pending) {
          statusHtml = '<div class="ac-pw-banner info">⏳ Bạn đang có yêu cầu chờ duyệt (<strong>' + esc(pending.txCode) + '</strong> · ' + esc(formatVnd(pending.amount)) + '). ' +
            (pending.proofImage ? '<button type="button" class="ac-btn sm" id="ac-view-sent-proof">Xem bill đã gửi</button>' : '') + '</div>';
        } else if (rejected) {
          statusHtml = '<div class="ac-pw-banner warn">⚠ Yêu cầu gần nhất bị từ chối: ' + esc(rejected.rejectReason || "Vui lòng kiểm tra lại ảnh bill chuyển khoản.") + '</div>';
        }

        var authApi = getAuth();
        var needsGmailLink = Boolean(user && authApi && typeof authApi.hasLinkedGmail === "function" && !authApi.hasLinkedGmail(user));
        var loginWarn = (!user && authApi && authApi.configured)
          ? '<div class="ac-pw-banner warn">⚠ Hãy đăng nhập / tạo nick trước để hệ thống gắn quyền mở khóa vào đúng tài khoản của bạn.</div>'
          : needsGmailLink
            ? '<div class="ac-pw-banner info" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><span>📧 Liên kết Gmail để nhận thông báo tự động khi đơn được duyệt.</span><button type="button" class="ac-btn sm primary" data-pw-link-gmail="1">Liên kết Gmail</button></div>'
            : '';

        var refBannerText = refMsgText;
        var refBannerKind = refMsgKind;
        if (!refBannerText && activeCode && refObj) {
          refBannerText = refObj.type === "discount"
            ? ("✓ Đang áp dụng mã " + activeCode + " (giảm " + (Number(refObj.discountPct) || 0) + "%).")
            : ("✓ Đang áp dụng mã giới thiệu " + activeCode + (refObj.ownerEmail ? " — Đơn hàng sẽ gửi thông báo trực tiếp tới CTV phụ trách." : "."));
          refBannerKind = "ok";
        }

        var refBoxHtml = HIDE_REFERRAL
          ? ""
          : ('<div class="ac-ref-box">' +
              '<label for="ac-ref-input">🎟 Mã giới thiệu / mã CTV (nếu có):</label>' +
              '<div class="ac-ref-row">' +
                '<input type="text" id="ac-ref-input" class="ac-input" maxlength="32" value="' + esc(activeCode) + '" placeholder="Nhập mã giới thiệu / mã CTV..." />' +
                '<button type="button" class="ac-btn sm primary" id="ac-ref-apply">Áp dụng</button>' +
              '</div>' +
              (refBannerText ? '<div class="ac-pw-banner ' + esc(refBannerKind) + '" style="margin-top:.45rem;">' + esc(refBannerText) + '</div>' : '') +
            '</div>');

        overlay.innerHTML =
          '<div class="ac-modal-card">' +
            '<div class="ac-modal-head">' +
              '<div>' +
                '<span class="ac-pw-kicker">MỞ KHÓA TRỌN ĐỜI · ' + esc(rc.kickerSuffix) + '</span>' +
                '<h2>🔓 Mở Full ' + esc(COURSE_TITLE) + ' (' + esc(formatVnd(curPrice)) + ')</h2>' +
              '</div>' +
              '<button type="button" class="ac-btn sm" id="ac-pw-close" aria-label="Đóng">✕</button>' +
            '</div>' +
            '<div class="ac-pw-reason">' + REASON_HTML + '</div>' +
            loginWarn +
            statusHtml +
            refBoxHtml +
            (window.KETProof && typeof window.KETProof.renderAutoBanner === "function" ? window.KETProof.renderAutoBanner(rc) : '') +
            '<div class="ac-pw-qr-grid">' +
              '<div class="ac-pw-qr-box">' +
                '<img src="' + esc(qrUrl) + '" alt="Mã QR ' + esc(rc.bankName) + ' ' + esc(formatVnd(finalAmount)) + '" width="192" height="220" />' +
                '<small>' + esc(rc.scanHint) + '</small>' +
              '</div>' +
              '<div class="ac-pw-info">' +
                '<div class="ac-pw-row"><span>Thanh toán</span><strong><span class="' + esc(rc.badgeClass) + '">' + esc(rc.badgeText) + '</span> ' + esc(rc.methodText) + '</strong></div>' +
                '<div class="ac-pw-row"><span>' + esc(rc.accountLabel) + '</span><strong class="ac-mono" data-allow-select>' + esc(rc.accountNo) + '</strong><button type="button" class="ac-btn sm" data-copy="' + esc(rc.accountNo) + '">Copy</button></div>' +
                (rc.accountName ? '<div class="ac-pw-row"><span>' + esc(rc.holderLabel) + '</span><strong>' + esc(rc.accountName) + '</strong></div>' : '') +
                '<div class="ac-pw-row"><span>Số tiền</span><strong class="ac-pw-price">' + priceHtml + '</strong><button type="button" class="ac-btn sm" data-copy="' + esc(String(finalAmount)) + '">Copy</button></div>' +
                '<div class="ac-pw-row"><span>Nội dung CK</span><strong class="ac-pw-code" data-allow-select>' + esc(displayTxCode) + '</strong><button type="button" class="ac-btn sm" data-copy="' + esc(displayTxCode) + '">Copy</button></div>' +
              '</div>' +
            '</div>' +
            '<div class="ac-pw-form">' +
              '<div id="ac-proof-slot"></div>' +
              '<label for="ac-pw-note">' + esc(rc.noteLabel) + '</label>' +
              '<input type="text" id="ac-pw-note" class="ac-input" maxlength="200" value="' + esc(draftNote) + '" placeholder="' + esc(rc.notePlaceholder) + '" />' +
              '<div class="ac-pw-actions">' +
                '<button type="button" class="ac-btn amber" id="ac-pw-submit">✅ Tôi đã ' + esc(rc.submitVerb) + ' ' + esc(formatVnd(finalAmount)) + ' — Gửi duyệt</button>' +
                '<button type="button" class="ac-btn primary" id="ac-pw-recheck">↻ Kiểm tra mở khóa</button>' +
              '</div>' +
              '<small class="ac-pw-zalo">Hỗ trợ duyệt nhanh Zalo Nguyễn Đức Thịnh: <strong>' + esc(_bankCfg.contactZalo || "0876526310") + '</strong></small>' +
              '<div id="ac-pw-fb"></div>' +
            '</div>' +
          '</div>';

        overlay.querySelector("#ac-pw-close").addEventListener("click", closeModal);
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
        overlay.querySelector("#ac-pw-note").addEventListener("input", function () { draftNote = this.value; });
        overlay.querySelectorAll("[data-copy]").forEach(function (b) {
          b.addEventListener("click", function () { copyText(b.getAttribute("data-copy"), b); });
        });

        var refApply = overlay.querySelector("#ac-ref-apply");
        var refInput = overlay.querySelector("#ac-ref-input");
        if (refApply && refInput) {
          refApply.addEventListener("click", function () {
            if (!window.KETReferral) return;
            var res = window.KETReferral.applyCode(refInput.value, SCOPE_KEY);
            refMsgText = res.message;
            refMsgKind = res.ok ? "ok" : "err";
            if (res.ok && res.codeObj && res.codeObj.type === "free") {
              draw();
              setTimeout(closeModal, 900);
            } else {
              draw();
            }
          });
        }

        var fbBox = overlay.querySelector("#ac-pw-fb");
        var proofSlot = overlay.querySelector("#ac-proof-slot");
        if (window.KETProof && proofSlot) {
          window.KETProof.mountUploader(proofSlot, proofState, {
            idPrefix: "ac_" + SCOPE_KEY,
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
        var viewSentBtn = overlay.querySelector("#ac-view-sent-proof");
        if (viewSentBtn && pending && window.KETProof) {
          viewSentBtn.addEventListener("click", function () {
            window.KETProof.openLightbox(pending.proofImage, {
              title: "Ảnh minh chứng CK đã gửi",
              txCode: pending.txCode,
              amount: pending.amount
            });
          });
        }

        overlay.querySelector("#ac-pw-submit").addEventListener("click", async function () {
          if (!window.KETProof || !window.KETProof.isSafeDataUrl(proofState.dataUrl)) {
            if (window.KETProof && proofSlot) {
              window.KETProof.highlightError(proofSlot, "Bạn bắt buộc phải tải ảnh minh chứng chuyển khoản trước khi gửi duyệt.");
            }
            fbBox.className = "ac-pw-banner warn";
            fbBox.textContent = "⚠ Vui lòng đính kèm ảnh chụp bill chuyển khoản trước khi gửi duyệt.";
            return;
          }
          var btn = this;
          btn.disabled = true;
          var submitCode = activeCode;
          var submitTxCode = displayTxCode;
        if (!submitCode && refInput && refInput.value.trim() && refApi && typeof refApi.findCodeObj === "function") {
          var typedObj = refApi.findCodeObj(refInput.value);
          if (typedObj && typedObj.active !== false && typedObj.type === "track" && refApi.matchesScope(typedObj, SCOPE_KEY)) {
            refApi.applyCode(typedObj.code, SCOPE_KEY);
            submitCode = typedObj.code;
            submitTxCode = baseTxCode + " " + submitCode;
          }
        }
          var rawNote = overlay.querySelector("#ac-pw-note").value;
          var finalNote = window.KETProof && window.KETProof.formatOrderNote
            ? window.KETProof.formatOrderNote(rawNote, rc.orderTag)
            : ("[" + (rc.isBank ? rc.bankId : "MoMo") + "] " + String(rawNote || "").trim()).slice(0, 200);
          var res = await submitRequest(submitTxCode, finalNote, finalAmount, submitCode, proofState);
          if (res.ok) {
            fbBox.className = "ac-pw-banner ok";
            fbBox.textContent = STRICT_PAID_ONLY
              ? "✓ Đã gửi yêu cầu duyệt! Admin sẽ duyệt và mở khóa trong vài phút."
              : "✓ Đã gửi yêu cầu duyệt! Admin/CTV sẽ mở khóa trong vài phút.";
            btn.textContent = "✓ Đã gửi yêu cầu";
          } else {
            btn.disabled = false;
            fbBox.className = "ac-pw-banner warn";
            fbBox.textContent = res.message;
          }
        });

        overlay.querySelector("#ac-pw-recheck").addEventListener("click", async function () {
          var btn = this;
          btn.disabled = true;
          btn.textContent = "Đang kiểm tra...";
          await refresh({ force: true, includeRequests: true });
          btn.disabled = false;
          btn.textContent = "↻ Kiểm tra mở khóa";
          if (isUnlocked()) {
            fbBox.className = "ac-pw-banner ok";
            fbBox.textContent = "🎉 Đã mở khóa trọn bộ " + COURSE_TITLE + "! Đang tải dữ liệu...";
            setTimeout(closeModal, 700);
          } else {
            fbBox.className = "ac-pw-banner info";
            fbBox.textContent = STRICT_PAID_ONLY
              ? ("Tài khoản chưa được mở khóa " + COURSE_TITLE + " (" + formatVnd(getPrice()) + "). Nếu vừa chuyển khoản, vui lòng chờ Admin duyệt.")
              : ("Tài khoản chưa được mở khóa " + COURSE_TITLE + " (" + formatVnd(getPrice()) + "). Nếu vừa chuyển khoản, vui lòng chờ Admin/CTV duyệt.");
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
                fbBox.className = "ac-pw-banner ok";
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
          if (document.getElementById(MODAL_ID)) draw();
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

    var api = {
      PRODUCT_ID: PRODUCT_ID,
      ENT_FLAG: ENT_FLAG,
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
    Object.defineProperty(api, "PRICE_VND", { enumerable: true, get: getPrice });
    return api;
  }

  window.LMSCoursePaywall = { create: createCoursePaywall };
})();
