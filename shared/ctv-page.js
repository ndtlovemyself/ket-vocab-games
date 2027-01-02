(function () {
      "use strict";

      var CTV_COMMISSION_PCT = 25;
      var REF_CODE_RE = /^[A-Z0-9_-]{3,20}$/;

      function getSiteBaseUrl() {
        try {
          if (window.location && /\.github\.io$/i.test(window.location.hostname || "")) {
            var seg = (window.location.pathname || "/").split("/").filter(Boolean)[0] || "";
            return window.location.origin + (seg ? "/" + seg + "/" : "/");
          }
        } catch (_e) {}
        return "https://lmsndt.ap.vn/";
      }
      var BANK_NAMES = {
        MB: "MBBank", VCB: "Vietcombank", TCB: "Techcombank", ACB: "ACB",
        BIDV: "BIDV", ICB: "VietinBank", VPB: "VPBank", TPB: "TPBank",
        STB: "Sacombank", VBA: "Agribank", MSB: "MSB", OCB: "OCB", SHB: "SHB",
        VIB: "VIB", HDB: "HDBank", LPB: "LPBank", CAKE: "CAKE by VPBank",
        TIMO: "Timo by BVBank", SCB: "SCB"
      };

      function toAsciiUpper(s) {
        return String(s || "")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d")
          .replace(/Đ/g, "D")
          .toUpperCase()
          .replace(/[^A-Z0-9 ]+/g, " ")
          .replace(/\s+/g, " ")
          .trim();
      }

      function buildVietQrUrl(bankId, accNo, accName, amount, addInfo) {
        var b = String(bankId || "").trim().toUpperCase();
        var a = String(accNo || "").trim().replace(/\s+/g, "");
        if (!/^[A-Z0-9]{2,12}$/.test(b) || !/^[0-9A-Za-z]{4,30}$/.test(a)) return "";
        var params = [];
        var amt = Math.round(Number(amount) || 0);
        if (amt > 0) params.push("amount=" + encodeURIComponent(String(amt)));
        if (addInfo) params.push("addInfo=" + encodeURIComponent(String(addInfo).slice(0, 60)));
        var nm = toAsciiUpper(accName).slice(0, 80);
        if (nm) params.push("accountName=" + encodeURIComponent(nm));
        return "https://img.vietqr.io/image/" + encodeURIComponent(b) + "-" + encodeURIComponent(a) +
          "-compact2.png" + (params.length ? "?" + params.join("&") : "");
      }

      function normalizeCommPct(v) {
        if (v === "" || v === null || v === undefined) return CTV_COMMISSION_PCT;
        var n = Number(v);
        if (!Number.isFinite(n)) return CTV_COMMISSION_PCT;
        return Math.min(80, Math.max(0, Math.round(n)));
      }

      function getOwnCommissionPct() {
        return normalizeCommPct(state.staff && state.staff.commissionPct);
      }

      function calcOwnOrderCommission(order) {
        if (!order) return 0;
        if (order.commissionSettled && (Number(order.commissionAmount) > 0 || order.commissionAmount === 0)) {
          return Math.round(Number(order.commissionAmount));
        }
        return Math.round((Number(order.amount) || 0) * getOwnCommissionPct() / 100);
      }

      var PRODUCT_META = {
        combo_all_vip: { label: "👑 Combo VIP 99k", labelBase: "👑 Combo VIP", short: "Combo VIP", cls: "vip", defaultPrice: 99000, patch: { vipAll: true, active: true, plan: "combo_all_vip", quizKtdl: true, quizDldl: true, speakingTa12: true, speakingTa34: true, quizCsvh: true, toeic300: true, ieltsListening: true, quizQth: true, quizKtcb: true, quizCtdl: true, quizTriet: true, quizTlgt: true, quizTlhdc: true, quizPldc: true } },
        group_class_pack: { label: "👥 Gói Nhóm 199k", labelBase: "👥 Gói Nhóm 3–5", short: "Gói Nhóm 3–5", cls: "combo", defaultPrice: 199000, patch: { vipAll: true, active: true, plan: "group_class_pack", quizKtdl: true, quizDldl: true, speakingTa12: true, speakingTa34: true, quizCsvh: true, toeic300: true, ieltsListening: true, quizQth: true, quizKtcb: true, quizCtdl: true, quizTriet: true, quizTlgt: true, quizTlhdc: true, quizPldc: true } },
        listening_vip: { label: "🎧 Listening 20k", labelBase: "🎧 Listening", short: "Listening VIP", cls: "vip", patch: { active: true, plan: "vip_20k" } },
        quiz_ktdl: { label: "📘 Kinh tế DL 10k", labelBase: "📘 Kinh tế DL", short: "Kinh tế DL", cls: "ktdl", patch: { quizKtdl: true } },
        quiz_dldl: { label: "🗺 Địa lý DL 10k", labelBase: "🗺 Địa lý DL", short: "Địa lý DL", cls: "dldl", patch: { quizDldl: true } },
        quiz_tourism_combo: { label: "🔥 Combo 2 môn 15k", labelBase: "🔥 Combo 2 môn", short: "Combo 2 môn DL", cls: "combo", patch: { quizKtdl: true, quizDldl: true } },
        speaking_ta12: { label: "🗣 Speaking 1–2 10k", labelBase: "🗣 Speaking 1–2", short: "Speaking TA 1–2", cls: "sp12", patch: { speakingTa12: true } },
        speaking_ta34: { label: "🎙 Speaking 3–4 10k", labelBase: "🎙 Speaking 3–4", short: "Speaking TA 3–4", cls: "sp34", patch: { speakingTa34: true } },
        speaking_ta_combo: { label: "🔥 Combo Speaking 15k", labelBase: "🔥 Combo Speaking", short: "Combo Speaking 1–4", cls: "combo", patch: { speakingTa12: true, speakingTa34: true } },
        quiz_csvh: { label: "🏛️ Cơ sở VH VN 35k", labelBase: "🏛️ Cơ sở VH VN", short: "Cơ sở VH VN", cls: "csvh", patch: { quizCsvh: true } },
        toeic_300: { label: "🎯 TOEIC 0–300+ 60k", labelBase: "🎯 TOEIC 0–300+", short: "TOEIC 0–300+", cls: "toeic", patch: { toeic300: true } },
        ielts_listening: { label: "🎧 IELTS Listening 60k", labelBase: "🎧 IELTS Listening", short: "IELTS Listening", cls: "ielts", patch: { ieltsListening: true } },
        quiz_qth: { label: "📊 Quản trị học 25k", labelBase: "📊 Quản trị học", short: "Quản trị học", cls: "qth", patch: { quizQth: true } },
        quiz_ktcb: { label: "📑 Kiểm toán CB 30k", labelBase: "📑 Kiểm toán CB", short: "Kiểm toán CB", cls: "ktcb", patch: { quizKtcb: true } },
        quiz_ctdl: { label: "💻 CTDL&GT 20k", labelBase: "💻 CTDL&GT", short: "CTDL&GT", cls: "ctdl", patch: { quizCtdl: true } },
        quiz_triet: { label: "📕 Triết học MLN 20k", labelBase: "📕 Triết học MLN", short: "Triết học MLN", cls: "triet", patch: { quizTriet: true } },
        quiz_tlgt: { label: "🎭 Tâm lý & GT DL 25k", labelBase: "🎭 Tâm lý & GT DL", short: "Tâm lý & GT DL", cls: "tlgt", patch: { quizTlgt: true } },
        quiz_tlhdc: { label: "🧠 Tâm lý học ĐC 25k", labelBase: "🧠 Tâm lý học ĐC", short: "Tâm lý học ĐC", cls: "tlhdc", patch: { quizTlhdc: true } },
        quiz_pldc: { label: "⚖️ Pháp luật ĐC 25k", labelBase: "⚖️ Pháp luật ĐC", short: "Pháp luật ĐC", cls: "pldc", patch: { quizPldc: true } }
      };

      var state = {
        demo: false,
        isAdmin: false,
        staff: null,             // { email, name, refCode, promoCode, commissionPct, active }
        orders: [],              // [{ id, uid, displayName, email, product, amount, txCode, referralCode, note, status, createdMs, reviewedMs, reviewedBy }]
        ctvCodes: [],            // All promo_codes docs (for global uniqueness check & finding my personal refCode)
        adminReservedCodes: [],  // All uppercase admin codes (incl. hidden free codes) to prevent collision
        adminReservedHashes: [], // SHA-256 hashes of hidden free admin codes to prevent collision
        notifyCfg: { enabled: false, webhookUrl: "" },
        payFilter: "pending",
        _fullLoadedAt: 0
      };

      var $ = function (id) { return document.getElementById(id); };

      function esc(s) {
        return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      }

      function formatVnd(n) {
        return (Number(n) || 0).toLocaleString("vi-VN") + "đ";
      }

      function getProductMeta(prod) {
        var key = PRODUCT_META[prod] ? prod : "listening_vip";
        var base = PRODUCT_META[key];
        if (window.LMSCoursePrices && typeof window.LMSCoursePrices.get === "function") {
          var p = base.defaultPrice != null
            ? window.LMSCoursePrices.get(key, base.defaultPrice)
            : window.LMSCoursePrices.get(key);
          var s = typeof window.LMSCoursePrices.formatShort === "function"
            ? window.LMSCoursePrices.formatShort(p)
            : (Math.round(p / 1000) + "k");
          return Object.assign({}, base, { label: (base.labelBase || base.short) + " " + s });
        }
        return base;
      }

      function showMsg(id, kind, text) {
        var el = $(id);
        if (!el) return;
        el.className = "banner " + kind;
        el.textContent = text;
        el.classList.remove("hidden");
      }

      function tsToMs(v) {
        if (!v) return 0;
        if (typeof v === "number") return v;
        if (typeof v.toMillis === "function") return v.toMillis();
        if (v.seconds) return v.seconds * 1000;
        var parsed = Date.parse(String(v));
        return isNaN(parsed) ? 0 : parsed;
      }

      function formatDateTimeVi(ms) {
        if (!ms) return "—";
        try {
          return new Intl.DateTimeFormat("vi-VN", {
            timeZone: "Asia/Ho_Chi_Minh",
            day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit"
          }).format(new Date(ms));
        } catch (_e) {
          var vn = new Date(ms + 7 * 3600000);
          return String(vn.getUTCDate()).padStart(2, "0") + "/" + String(vn.getUTCMonth() + 1).padStart(2, "0");
        }
      }

      function getCurrentUserEmail() {
        if (state.demo && state.staff && state.staff.email) return state.staff.email;
        var u = window.KETAuth && typeof window.KETAuth.getUser === "function" ? window.KETAuth.getUser() : null;
        return u && u.email ? String(u.email).trim().toLowerCase() : "";
      }

      function extractOrderCode(o) {
        return String(o.referralCode || "").trim().toUpperCase();
      }

      function getOrderRefOwner(order) {
        var code = extractOrderCode(order);
        if (!code) return null;
        var matched = (state.ctvCodes || []).find(function (c) {
          return c && c.code === code && c.type === "track" && c.active !== false && c.ownerEmail;
        });
        if (!matched) return null;
        return {
          code: matched.code,
          email: String(matched.ownerEmail || "").trim().toLowerCase(),
          name: String(matched.ownerName || "").trim()
        };
      }

      function canCurrentCtvHandleOrder(order) {
        if (!order) return false;
        if (state.isAdmin) return true;
        var owner = getOrderRefOwner(order);
        if (!owner) return true; // Không nhập mã CTV riêng -> CTV nào duyệt cũng được
        var myEmail = getCurrentUserEmail();
        return Boolean(myEmail && owner.email === myEmail);
      }

      function isOrderVisibleToCurrentCtv(order) {
        if (!order) return false;
        if (state.isAdmin) return true;
        var myEmail = getCurrentUserEmail();
        if (myEmail && String(order.reviewedBy || "").trim().toLowerCase() === myEmail) return true;
        return canCurrentCtvHandleOrder(order);
      }

      function normalizeRefCode(raw) {
        if (window.KETReferral && typeof window.KETReferral.normalizeCode === "function") {
          return window.KETReferral.normalizeCode(raw).slice(0, 20);
        }
        return String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 20);
      }

      function getMyRefCodeObj() {
        var myEmail = getCurrentUserEmail();
        var staffCode = normalizeRefCode(state.staff && state.staff.refCode);
        if (staffCode) {
          var matched = (state.ctvCodes || []).find(function (c) { return c && c.code === staffCode; });
          if (matched) return matched;
          return {
            code: staffCode,
            type: "track",
            discountPct: 0,
            scopes: ["all"],
            active: state.staff ? state.staff.active !== false : true,
            note: "",
            ownerEmail: myEmail,
            createdBy: myEmail,
            source: "ctv_ref"
          };
        }
        if (myEmail) {
          var owned = (state.ctvCodes || []).find(function (c) {
            return c && c.type === "track" && (
              String(c.ownerEmail || "").toLowerCase() === myEmail ||
              (c.source === "ctv_ref" && String(c.createdBy || "").toLowerCase() === myEmail)
            );
          });
          if (owned) return owned;
        }
        return null;
      }

      function getMyRefCode() {
        var obj = getMyRefCodeObj();
        return obj && obj.code ? obj.code : "";
      }

      function renderSalesKit() {
        if (!window.LMSCTVSalesKit || typeof window.LMSCTVSalesKit.render !== "function") return;
        window.LMSCTVSalesKit.render({
          refCode: getMyRefCode(),
          staffName: (state.staff && state.staff.name) || "",
          baseUrl: getSiteBaseUrl(),
          containerId: "ctv-sales-kit-root"
        });
      }

      function buildDemoData() {
        var now = Date.now();
        var orders = [
          { id: "ord-p4", uid: "u-106", displayName: "Bùi Thanh Tùng", email: "tung.demo@gmail.com", product: "combo_all_vip", amount: 99000, txCode: "COMBOVIP TUNG06", referralCode: "", note: "Em CK 99k Combo VIP trọn bộ", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "COMBOVIP TUNG06", amount: 99000, displayName: "Bùi Thanh Tùng", bank: "MBBank", time: "Hôm nay · 10:28" }) : "", status: "pending", createdMs: now - 8 * 60000, reviewedMs: 0 },
          { id: "ord-p1", uid: "u-101", displayName: "Nguyễn Minh Khoa", email: "khoa.demo@gmail.com", product: "quiz_tourism_combo", amount: 15000, txCode: "COMBODL KHOA01 LANANH", referralCode: "LANANH", note: "CK MB luc 10:15", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "COMBODL KHOA01 LANANH", amount: 15000, displayName: "Nguyễn Minh Khoa", bank: "MBBank", time: "Hôm nay · 10:15" }) : "", status: "pending", createdMs: now - 15 * 60000, reviewedMs: 0 },
          { id: "ord-p2", uid: "u-102", displayName: "Phạm Thảo Vy", email: "vy.demo@gmail.com", product: "listening_vip", amount: 20000, txCode: "KETVIP VY02", referralCode: "", note: "Em vua CK 20k", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "KETVIP VY02", amount: 20000, displayName: "Phạm Thảo Vy", bank: "MBBank", time: "Hôm nay · 09:42" }) : "", status: "pending", createdMs: now - 42 * 60000, reviewedMs: 0 },
          { id: "ord-p3", uid: "u-105", displayName: "Vũ Gia Bảo", email: "giabao.demo@gmail.com", product: "quiz_csvh", amount: 35000, txCode: "CSVH BAO05 BAONHI", referralCode: "BAONHI", note: "Nhập mã BAONHI (đơn riêng CTV khác)", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "CSVH BAO05 BAONHI", amount: 35000, displayName: "Vũ Gia Bảo", bank: "MBBank", time: "Hôm nay · 09:50" }) : "", status: "pending", createdMs: now - 30 * 60000, reviewedMs: 0 },
          { id: "ord-a1", uid: "u-103", displayName: "Lê Hoàng Nam", email: "nam.demo@gmail.com", product: "speaking_ta_combo", amount: 15000, txCode: "COMBOTA NAM03 LANANH", referralCode: "LANANH", note: "Nhập mã giới thiệu LANANH", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "COMBOTA NAM03 LANANH", amount: 15000, displayName: "Lê Hoàng Nam", bank: "MBBank", time: "2 ngày trước" }) : "", status: "approved", createdMs: now - 2 * 86400000, reviewedMs: now - 2 * 86400000, reviewedBy: "ctv.demo@gmail.com", reviewedByRole: "ctv", commissionSettled: false },
          { id: "ord-a2", uid: "u-104", displayName: "Đỗ Gia Hân", email: "han.demo@gmail.com", product: "listening_vip", amount: 20000, txCode: "KETVIP HAN04", referralCode: "", note: "VCB 20k", proofImage: window.KETProof ? window.KETProof.makeDemoReceiptDataUrl({ txCode: "KETVIP HAN04", amount: 20000, displayName: "Đỗ Gia Hân", bank: "Vietcombank", time: "3 ngày trước" }) : "", status: "approved", createdMs: now - 3 * 86400000, reviewedMs: now - 3 * 86400000, reviewedBy: "admin" },
          { id: "ord-r1", uid: "u-109", displayName: "Trương Hải Đăng", email: "dang.demo@gmail.com", product: "speaking_ta12", amount: 10000, txCode: "TA12 DANG09", referralCode: "", note: "Sai số tiền", status: "rejected", createdMs: now - 4 * 86400000, reviewedMs: now - 4 * 86400000, reviewedBy: "ctv.demo@gmail.com" }
        ];
        return {
          demo: true,
          isAdmin: false,
          staff: { email: "ctv.demo@gmail.com", name: "Trần Lan Anh (CTV)", refCode: "", commissionPct: 25, active: true, payoutBankId: "MB", payoutBankName: "MBBank", payoutAccNo: "0912345678", payoutAccName: "TRAN LAN ANH" },
          orders: orders,
          ctvCodes: [
            { code: "BAONHI", type: "track", discountPct: 0, scopes: ["all"], active: true, note: "Mã giới thiệu CTV Bảo Nhi", ownerEmail: "baonhi.demo@gmail.com", ownerName: "Bảo Nhi", createdBy: "baonhi.demo@gmail.com", source: "ctv_ref" }
          ],
          adminReservedCodes: (window.KETReferral ? window.KETReferral.getDefaultCodes().map(function (c) { return c.code; }).filter(Boolean) : []).concat(["UHL50"]),
          adminReservedHashes: window.KETReferral ? window.KETReferral.getDefaultCodes().map(function (c) { return String(c.codeHash || "").toLowerCase(); }).filter(function (h) { return /^[a-f0-9]{64}$/.test(h); }) : []
        };
      }

      function renderPayments() {
        var myRefObj = getMyRefCodeObj();
        var myRefCode = myRefObj ? myRefObj.code : "";
        var visibleOrders = (state.orders || []).filter(isOrderVisibleToCurrentCtv);
        var pendAll = visibleOrders.filter(function (o) { return o.status === "pending"; }).length;
        var mineAll = myRefCode ? visibleOrders.filter(function (o) { return extractOrderCode(o) === myRefCode; }).length : 0;
        if ($("btn-pf-pending")) $("btn-pf-pending").textContent = "⏳ Chờ duyệt (" + pendAll + ")";
        if ($("btn-pf-mine")) $("btn-pf-mine").textContent = "🏷 Mã của tôi (" + mineAll + ")";
        var q = String($("ctv-pay-search").value || "").trim().toLowerCase();
        var filtered = visibleOrders.filter(function (o) {
          if (state.payFilter === "mine") {
            if (!myRefCode || extractOrderCode(o) !== myRefCode) return false;
          } else if (state.payFilter !== "all" && o.status !== state.payFilter) {
            return false;
          }
          if (!q) return true;
          return (String(o.displayName || "") + " " + String(o.email || "") + " " + String(o.txCode || "") + " " + String(o.referralCode || "")).toLowerCase().indexOf(q) >= 0;
        }).slice().sort(function (a, b) { return (Number(b.createdMs) || 0) - (Number(a.createdMs) || 0); });

        $("ctv-pay-count").textContent = filtered.length + " đơn hiển thị";
        if (!filtered.length) {
          $("ctv-pay-tbody").innerHTML = '<tr><td colspan="9" class="empty-row">' + (state.payFilter === "mine" && !myRefCode ? "Bạn chưa tạo mã giới thiệu riêng ở khung bên dưới." : "Không có đơn nào trong mục lọc này.") + '</td></tr>';
          return;
        }
        $("ctv-pay-tbody").innerHTML = filtered.map(function (r) {
          var pm = getProductMeta(r.product);
          var ordRef = extractOrderCode(r);
          var refOwner = getOrderRefOwner(r);
          var isMineRef = Boolean(myRefCode && ordRef && ordRef === myRefCode);
          var canHandle = canCurrentCtvHandleOrder(r);
          var stBadge = r.status === "approved"
            ? '<span class="badge approved">✓ Đã duyệt</span>'
            : r.status === "rejected"
              ? '<span class="badge rejected">✕ Từ chối</span>'
              : '<span class="badge pending">⏳ Chờ duyệt</span>';
          var byTxt = r.reviewedBy ? ('<br><small style="color:#94A3B8;">bởi ' + esc(r.reviewedBy) + '</small>') : "";
          var proofCell = window.KETProof ? window.KETProof.renderThumbButton(r.proofImage, r.id) : '<span style="color:#94A3B8;">—</span>';
          var acts = r.status === "pending"
            ? (canHandle
              ? '<button type="button" class="btn xs green" data-ctv-ok="' + esc(r.id) + '" data-ctv-uid="' + esc(r.uid) + '" data-ctv-prod="' + esc(r.product || "listening_vip") + '">✓ Duyệt &amp; Mở VIP</button> ' +
                '<button type="button" class="btn xs red" data-ctv-no="' + esc(r.id) + '">✕ Từ chối</button>'
              : '<span class="badge admin-ro">🔒 Chỉ CTV ' + esc((refOwner && (refOwner.name || refOwner.email)) || ordRef) + ' duyệt</span>')
            : '<small style="color:#94A3B8;">Đã xử lý</small>';
          var refTagHtml = "";
          if (isMineRef) {
            refTagHtml = '<br><span class="badge approved" style="margin-top:3px;">🔒 Đơn riêng của bạn: ' + esc(ordRef) + '</span>';
          } else if (refOwner) {
            refTagHtml = '<br><span class="badge admin-ro" style="margin-top:3px;">🔒 Riêng CTV: ' + esc(refOwner.name || refOwner.email) + ' (' + esc(ordRef) + ')</span>';
          } else if (ordRef) {
            refTagHtml = '<br><span class="badge ref-tag" style="margin-top:3px;">🎟 ' + esc(ordRef) + '</span>';
          } else if (r.status === "pending") {
            refTagHtml = '<br><span class="badge pending" style="margin-top:3px;">🌐 Đơn chung · CTV nào duyệt cũng được</span>';
          }
          return '<tr data-ord-id="' + esc(r.id) + '"' + (isMineRef ? ' class="ord-mine-row"' : '') + '>' +
            '<td><strong>' + esc(r.displayName || "Học viên") + '</strong><br><small style="color:#94A3B8;">' + esc(r.email || r.uid) + '</small></td>' +
            '<td><span class="badge ' + pm.cls + '">' + esc(pm.label) + '</span>' + refTagHtml + '</td>' +
            '<td><code>' + esc(r.txCode) + '</code></td>' +
            '<td><strong>' + esc(formatVnd(r.amount)) + '</strong></td>' +
            '<td>' + esc(r.note || "—") + '</td>' +
            '<td>' + proofCell + '</td>' +
            '<td><small>' + esc(formatDateTimeVi(r.createdMs)) + '</small></td>' +
            '<td>' + stBadge + byTxt + '</td>' +
            '<td style="white-space:nowrap;">' + acts + '</td>' +
          '</tr>';
        }).join("");

        if (window.KETProof) {
          window.KETProof.bindThumbButtons($("ctv-pay-tbody"), function (id) {
            var row = filtered.find(function (x) { return x.id === id; });
            if (!row) return null;
            return {
              dataUrl: row.proofImage,
              title: "Minh chứng CK · " + (row.displayName || "Học viên"),
              txCode: row.txCode,
              amount: row.amount
            };
          });
        }

        $("ctv-pay-tbody").querySelectorAll("[data-ctv-ok]").forEach(function (b) {
          b.addEventListener("click", function () {
            approveOrder(b.getAttribute("data-ctv-ok"), b.getAttribute("data-ctv-uid"), b.getAttribute("data-ctv-prod"));
          });
        });
        $("ctv-pay-tbody").querySelectorAll("[data-ctv-no]").forEach(function (b) {
          b.addEventListener("click", function () {
            rejectOrder(b.getAttribute("data-ctv-no"));
          });
        });
      }

      async function approveOrder(reqId, uid, product) {
        var targetOrder = (state.orders || []).find(function (o) { return o && o.id === reqId; });
        if (targetOrder && !canCurrentCtvHandleOrder(targetOrder)) {
          showMsg("ctv-pay-msg", "err", "⛔ Đơn này dùng mã giới thiệu riêng của CTV khác — chỉ CTV sở hữu mã đó mới được duyệt.");
          return { ok: false, reason: "forbidden_ref_owner" };
        }
        var pm = getProductMeta(product);
        var reviewer = getCurrentUserEmail() || "ctv";
        var now = Date.now();
        try {
          if (state.demo) {
            state.orders = state.orders.map(function (o) {
              return o.id === reqId ? Object.assign({}, o, { status: "approved", reviewedMs: now, reviewedBy: reviewer }) : o;
            });
            showMsg("ctv-pay-msg", "ok", "✓ (Demo) Đã duyệt và mở " + pm.short + " cho đơn " + reqId + ".");
            renderAll();
            return { ok: true };
          }
          var api = window.KETAuth;
          var fs = api._fb.fsMod;
          var db = api._fb.db;
          var entPayload = Object.assign({}, pm.patch, {
            requestId: reqId,
            grantedBy: reviewer,
            grantedAt: fs.serverTimestamp(),
            updatedAt: fs.serverTimestamp()
          });
          var reqPayload = {
            status: "approved",
            reviewedAt: fs.serverTimestamp(),
            reviewedBy: reviewer,
            reviewedByRole: state.isAdmin ? "admin" : "ctv"
          };
          if (typeof fs.writeBatch === "function") {
            var batch = fs.writeBatch(db);
            batch.set(fs.doc(db, "entitlements", uid), entPayload, { merge: true });
            batch.set(fs.doc(db, "payment_requests", reqId), reqPayload, { merge: true });
            await batch.commit();
          } else {
            await fs.setDoc(fs.doc(db, "entitlements", uid), entPayload, { merge: true });
            await fs.setDoc(fs.doc(db, "payment_requests", reqId), reqPayload, { merge: true });
          }
          state.orders = state.orders.map(function (o) {
            return o.id === reqId ? Object.assign({}, o, { status: "approved", reviewedMs: now, reviewedBy: reviewer }) : o;
          });
          var mailNote = "";
          if (window.KETOrderNotify && state.notifyCfg.enabled && window.KETOrderNotify.isValidWebhookUrl(state.notifyCfg.webhookUrl)) {
            var idToken = (api && typeof api.getIdToken === "function")
              ? await api.getIdToken().catch(function () { return ""; })
              : "";
            var mRes = await window.KETOrderNotify.notifyOrderApproved(state.notifyCfg.webhookUrl, {
              reqId: reqId,
              idToken: idToken
            }).catch(function () { return { ok: false }; });
            if (mRes && mRes.ok && (mRes.notifiedStudent || mRes.deduped)) {
              mailNote = mRes.deduped ? " (Mail học viên đã gửi trước đó)" : " · 📧 Đã gửi Gmail báo học viên!";
            }
          }
          showMsg("ctv-pay-msg", "ok", "✓ Đã duyệt và mở khóa " + pm.short + " thành công!" + mailNote);
          renderAll();
          return { ok: true };
        } catch (err) {
          var errMsg = err && err.message ? err.message : String(err);
          showMsg("ctv-pay-msg", "err", "Lỗi duyệt đơn: " + errMsg + (/permission|insufficient/i.test(errMsg) ? " (Đơn có thể thuộc mã giới thiệu riêng của CTV khác hoặc đã được xử lý.)" : ""));
          return { ok: false, error: errMsg };
        }
      }

      async function rejectOrder(reqId) {
        var targetOrder = (state.orders || []).find(function (o) { return o && o.id === reqId; });
        if (targetOrder && !canCurrentCtvHandleOrder(targetOrder)) {
          showMsg("ctv-pay-msg", "err", "⛔ Đơn này dùng mã giới thiệu riêng của CTV khác — chỉ CTV sở hữu mã đó mới được xử lý.");
          return { ok: false, reason: "forbidden_ref_owner" };
        }
        var reviewer = getCurrentUserEmail() || "ctv";
        var now = Date.now();
        try {
          if (state.demo) {
            state.orders = state.orders.map(function (o) {
              return o.id === reqId ? Object.assign({}, o, { status: "rejected", reviewedMs: now, reviewedBy: reviewer }) : o;
            });
            showMsg("ctv-pay-msg", "warn", "(Demo) Đã từ chối đơn " + reqId + ".");
            renderAll();
            return { ok: true };
          }
          var api = window.KETAuth;
          var fs = api._fb.fsMod;
          await fs.setDoc(fs.doc(api._fb.db, "payment_requests", reqId), {
            status: "rejected",
            reviewedAt: fs.serverTimestamp(),
            reviewedBy: reviewer,
            reviewedByRole: state.isAdmin ? "admin" : "ctv"
          }, { merge: true });
          state.orders = state.orders.map(function (o) {
            return o.id === reqId ? Object.assign({}, o, { status: "rejected", reviewedMs: now, reviewedBy: reviewer }) : o;
          });
          showMsg("ctv-pay-msg", "warn", "Đã từ chối đơn.");
          renderAll();
          return { ok: true };
        } catch (err) {
          var errMsg = err && err.message ? err.message : String(err);
          showMsg("ctv-pay-msg", "err", "Lỗi từ chối đơn: " + errMsg);
          return { ok: false, error: errMsg };
        }
      }

      function updateRefLinkPreview() {
        var inp = $("ctv-ref-input");
        var out = $("ctv-ref-preview-url");
        if (!inp || !out) return;
        var norm = normalizeRefCode(inp.value);
        out.textContent = getSiteBaseUrl() + "?ref=" + (norm || "MACTV");
      }

      function renderPersonalRef() {
        var myRef = getMyRefCodeObj();
        var myEmail = getCurrentUserEmail();
        var badge = $("ctv-ref-status-badge");
        var createBox = $("ctv-ref-create-box");
        var card = $("ctv-ref-card");
        if (!createBox || !card) return;

        if (!myRef) {
          createBox.classList.remove("hidden");
          card.classList.add("hidden");
          if (badge) {
            badge.className = "badge pending";
            badge.textContent = "⚪ Chưa tạo mã (0/1)";
          }
          updateRefLinkPreview();
          return;
        }

        createBox.classList.add("hidden");
        card.classList.remove("hidden");
        var isActive = myRef.active !== false;
        if (badge) {
          badge.className = "badge " + (isActive ? "approved" : "rejected");
          badge.textContent = isActive ? "✓ Đã tạo (1/1 mã)" : "⏸ Đang tạm khóa";
        }
        if ($("ctv-my-ref-code")) $("ctv-my-ref-code").textContent = myRef.code;
        var shareUrl = getSiteBaseUrl() + "?ref=" + encodeURIComponent(myRef.code);
        if ($("ctv-my-ref-link")) $("ctv-my-ref-link").textContent = shareUrl;
        if ($("ctv-my-ref-active-badge")) {
          $("ctv-my-ref-active-badge").className = "badge " + (isActive ? "approved" : "rejected");
          $("ctv-my-ref-active-badge").textContent = isActive ? "✓ Đang hoạt động" : "⏸ Đang tạm khóa";
        }
        if ($("ctv-my-ref-email")) $("ctv-my-ref-email").textContent = myRef.ownerEmail || myEmail || "—";

        var pendCnt = state.orders.filter(function (o) {
          return o.status === "pending" && extractOrderCode(o) === myRef.code;
        }).length;
        var apprCnt = state.orders.filter(function (o) {
          return o.status === "approved" && extractOrderCode(o) === myRef.code;
        }).length;
        if ($("ctv-my-ref-pend")) $("ctv-my-ref-pend").textContent = pendCnt + " đơn";
        if ($("ctv-my-ref-appr")) $("ctv-my-ref-appr").textContent = apprCnt + " đơn";
      }

      async function createPersonalRefCode() {
        var existingMine = getMyRefCodeObj();
        if (existingMine) {
          showMsg("ctv-ref-msg", "warn", "Bạn đã có mã giới thiệu riêng \"" + existingMine.code + "\". Mỗi CTV chỉ tạo tối đa 1 mã duy nhất.");
          renderPersonalRef();
          return;
        }
        var raw = $("ctv-ref-input") ? $("ctv-ref-input").value : "";
        var code = normalizeRefCode(raw);
        if (!REF_CODE_RE.test(code)) {
          showMsg("ctv-ref-msg", "warn", "Mã giới thiệu phải dài 3–20 ký tự, chỉ gồm chữ cái không dấu A–Z, số 0–9, dấu _ hoặc -.");
          return;
        }
        var refApi = window.KETReferral;
        var codeHash = refApi && typeof refApi.hashFreeCode === "function" ? refApi.hashFreeCode(code) : "";
        var defaultHashes = refApi && typeof refApi.getDefaultCodes === "function"
          ? refApi.getDefaultCodes().map(function (c) { return String(c.codeHash || "").toLowerCase(); })
          : [];
        var reservedByHash = Boolean(codeHash && (state.adminReservedHashes.indexOf(codeHash) >= 0 || defaultHashes.indexOf(codeHash) >= 0));
        if (state.adminReservedCodes.indexOf(code) >= 0 || reservedByHash) {
          showMsg("ctv-ref-msg", "err", "Mã \"" + code + "\" thuộc quyền quản trị hệ thống. Hãy chọn mã khác.");
          return;
        }
        var takenByOther = (state.ctvCodes || []).some(function (c) { return c && c.code === code; });
        if (takenByOther) {
          showMsg("ctv-ref-msg", "err", "Mã \"" + code + "\" đã có CTV khác sử dụng. Hãy chọn tên mã riêng khác.");
          return;
        }

        var myEmail = getCurrentUserEmail();
        var myName = (state.staff && state.staff.name) || (myEmail ? myEmail.split("@")[0] : "CTV");
        var note = ($("ctv-ref-note") ? $("ctv-ref-note").value.trim().slice(0, 100) : "") || ("Mã giới thiệu CTV " + myName);
        var entry = {
          code: code,
          type: "track",
          discountPct: 0,
          scopes: ["all"],
          active: true,
          note: note,
          ownerEmail: myEmail,
          ownerName: myName,
          source: "ctv_ref",
          createdBy: myEmail
        };

        if (state.demo) {
          state.staff = Object.assign({}, state.staff || { email: myEmail }, { refCode: code });
          state.ctvCodes = state.ctvCodes.filter(function (c) { return c.code !== code; }).concat([entry]);
          if (refApi) refApi.setCtvCodesFromCloud(state.ctvCodes);
          if ($("ctv-ref-input")) $("ctv-ref-input").value = "";
          if ($("ctv-ref-note")) $("ctv-ref-note").value = "";
          renderAll(false);
          showMsg("ctv-ref-msg", "ok", "✓ (Demo) Đã tạo mã giới thiệu riêng " + code + "! Khách nhập mã này sẽ chỉ gửi thông báo về Gmail " + myEmail + ".");
          return;
        }

        if (state.isAdmin && !state.staff) {
          showMsg("ctv-ref-msg", "warn", "Bạn đang đăng nhập bằng Super Admin (chưa có hồ sơ CTV). Hãy tạo mã trong admin.html hoặc tự thêm mình vào danh sách CTV nếu cần mã cá nhân.");
          return;
        }

        var btn = $("btn-ctv-create-ref");
        if (btn) btn.disabled = true;
        try {
          var api = window.KETAuth;
          var fs = api._fb.fsMod;
          var db = api._fb.db;
          var promoRef = fs.doc(db, "promo_codes", code);
          var staffRef = fs.doc(db, "ctv_staff", myEmail);
          var promoPayload = {
            code: code,
            type: "track",
            discountPct: 0,
            scopes: ["all"],
            active: true,
            note: note,
            ownerEmail: myEmail,
            ownerName: myName,
            source: "ctv_ref",
            createdBy: myEmail,
            createdAt: fs.serverTimestamp(),
            updatedBy: myEmail,
            updatedAt: fs.serverTimestamp()
          };
          var staffPayload = {
            refCode: code,
            refCodeCreatedAt: fs.serverTimestamp()
          };

          if (typeof fs.writeBatch === "function") {
            var batch = fs.writeBatch(db);
            batch.set(promoRef, promoPayload);
            batch.update(staffRef, staffPayload);
            await batch.commit();
          } else {
            await fs.setDoc(promoRef, promoPayload);
            await fs.setDoc(staffRef, staffPayload, { merge: true });
          }

          state.staff = Object.assign({ email: myEmail }, state.staff || {}, { refCode: code });
          state.ctvCodes = state.ctvCodes.filter(function (c) { return c.code !== code; }).concat([entry]);
          if (refApi) refApi.setCtvCodesFromCloud(state.ctvCodes);
          if ($("ctv-ref-input")) $("ctv-ref-input").value = "";
          if ($("ctv-ref-note")) $("ctv-ref-note").value = "";
          renderAll(false);
          showMsg("ctv-ref-msg", "ok", "✓ Đã tạo thành công mã giới thiệu riêng " + code + "! Khi khách nhập mã này, thông báo đơn sẽ chỉ gửi về Gmail " + myEmail + ".");
        } catch (err) {
          var errStr = err && err.message ? err.message : String(err);
          showMsg("ctv-ref-msg", "err", "Không tạo được mã " + code + ": " + errStr + (/permission|insufficient/i.test(errStr) ? " (Mã có thể đã trùng người khác, bạn đã có mã, hoặc Admin chưa Publish Firestore Rules mới nhất.)" : ""));
        } finally {
          if (btn) btn.disabled = false;
        }
      }

      function getOwnCommissionStats() {
        var myEmail = getCurrentUserEmail();
        var ownApproved = state.orders.filter(function (o) {
          return o && o.status === "approved" &&
            String(o.reviewedByRole || "").toLowerCase() !== "admin" &&
            myEmail &&
            String(o.reviewedBy || "").trim().toLowerCase() === myEmail;
        });
        var unpaid = ownApproved.filter(function (o) { return !o.commissionSettled; });
        var settled = ownApproved.filter(function (o) { return Boolean(o.commissionSettled); });
        return {
          unpaidCount: unpaid.length,
          unpaidComm: unpaid.reduce(function (s, o) { return s + calcOwnOrderCommission(o); }, 0),
          settledCount: settled.length,
          settledComm: settled.reduce(function (s, o) { return s + calcOwnOrderCommission(o); }, 0)
        };
      }

      function updateCtvQrPreview() {
        var bankEl = $("ctv-qr-bank");
        var accEl = $("ctv-qr-acc-no");
        var nameEl = $("ctv-qr-acc-name");
        var img = $("ctv-qr-preview-img");
        var empty = $("ctv-qr-preview-empty");
        var lbl = $("ctv-qr-preview-lbl");
        var badge = $("ctv-qr-status-badge");
        if (!bankEl || !accEl || !nameEl || !img) return;

        var bankId = bankEl.value.trim().toUpperCase();
        var accNo = accEl.value.trim().replace(/\s+/g, "");
        var accName = toAsciiUpper(nameEl.value);
        var stats = getOwnCommissionStats();
        var ctvName = (state.staff && state.staff.name) || getCurrentUserEmail().split("@")[0] || "CTV";
        var addInfo = ("TT HOA HONG CTV " + toAsciiUpper(ctvName).slice(0, 18)).trim();
        var qrUrl = buildVietQrUrl(bankId, accNo, accName, stats.unpaidComm > 0 ? stats.unpaidComm : 0, addInfo);

        var savedOk = Boolean(state.staff && state.staff.payoutBankId && state.staff.payoutAccNo);
        if (badge) {
          badge.className = "badge " + (savedOk ? "approved" : "free");
          badge.textContent = savedOk ? "✓ Đã lưu VietQR" : "⚠ Chưa thiết lập";
        }
        if (!qrUrl) {
          img.removeAttribute("src");
          img.classList.add("hidden");
          if (empty) empty.classList.remove("hidden");
          if (lbl) lbl.textContent = "Chưa có STK";
          return;
        }
        img.src = qrUrl;
        img.classList.remove("hidden");
        if (empty) empty.classList.add("hidden");
        if (lbl) {
          lbl.textContent = (BANK_NAMES[bankId] || bankId) + " · " + accNo +
            (accName ? " · " + accName : "") +
            (stats.unpaidComm > 0 ? (" · " + formatVnd(stats.unpaidComm)) : " · QR tĩnh");
        }
      }

      function renderPayoutQr(fillInputs) {
        var sumEl = $("ctv-own-comm-summary");
        if (sumEl) {
          var st = getOwnCommissionStats();
          sumEl.innerHTML =
            "<span>💸 Hoa hồng duyệt đơn của bạn: <strong>" + st.unpaidCount + " đơn chưa tất toán</strong> · " +
            "Cần nhận: <strong>" + esc(formatVnd(st.unpaidComm)) + "</strong> (" + getOwnCommissionPct() + "%/đơn bạn bấm duyệt) · " +
            "Đã tất toán: <strong>" + esc(formatVnd(st.settledComm)) + "</strong> (" + st.settledCount + " đơn).</span>";
        }
        if (fillInputs && state.staff) {
          if ($("ctv-qr-bank")) $("ctv-qr-bank").value = String(state.staff.payoutBankId || "").toUpperCase();
          if ($("ctv-qr-acc-no")) $("ctv-qr-acc-no").value = String(state.staff.payoutAccNo || "");
          if ($("ctv-qr-acc-name")) $("ctv-qr-acc-name").value = String(state.staff.payoutAccName || "");
        }
        updateCtvQrPreview();
      }

      function hideLoadingCard() {
        var el = $("ctv-loading-card");
        if (el) el.classList.add("hidden");
      }

      function renderAll(fillQrInputs) {
        hideLoadingCard();
        $("ctv-dashboard").classList.remove("hidden");
        $("ctv-demo-banner").classList.toggle("hidden", !state.demo);
        $("btn-go-admin").classList.toggle("hidden", !state.isAdmin);
        renderPayments();
        renderPersonalRef();
        renderSalesKit();
        renderPayoutQr(Boolean(fillQrInputs));
      }

      var AUTO_REFRESH_MS = 120000;
      var AUTO_REFRESH_KEY = "lms_ctv_auto_refresh_2m";
      var autoRefresh = {
        enabled: (function () {
          try { return localStorage.getItem(AUTO_REFRESH_KEY) !== "0"; } catch (_e) { return true; }
        })(),
        active: false,
        inFlight: false,
        nextAt: 0,
        timerId: null,
        refreshCount: 0
      };

      function fmtCountdown(ms) {
        var totalSec = Math.max(0, Math.ceil(ms / 1000));
        var m = Math.floor(totalSec / 60);
        var s = totalSec % 60;
        return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
      }

      function isCtvBusyEditing() {
        if (document.querySelector(".kp-lightbox.open, #kp-lightbox:not(.hidden)")) return true;
        var ae = document.activeElement;
        if (!ae || ae === document.body) return false;
        var tag = (ae.tagName || "").toUpperCase();
        if ((tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") && !ae.readOnly && !ae.disabled) {
          return true;
        }
        return false;
      }

      function updateAutoRefreshUi() {
        var btn = $("btn-ctv-auto-refresh");
        if (!btn) return;
        btn.classList.toggle("hidden", !autoRefresh.active);
        btn.setAttribute("aria-pressed", autoRefresh.enabled ? "true" : "false");
        btn.classList.toggle("green", autoRefresh.enabled);
        if (!autoRefresh.enabled) {
          btn.textContent = "⏱ Tự làm mới: Tắt";
          return;
        }
        if (autoRefresh.inFlight) {
          btn.textContent = "↻ Đang tự làm mới...";
          return;
        }
        var rem = Math.max(0, autoRefresh.nextAt - Date.now());
        if (rem <= 0 && isCtvBusyEditing()) {
          btn.textContent = "⏱ Chờ nhập xong...";
          return;
        }
        btn.textContent = "⏱ Tự làm mới: " + fmtCountdown(rem);
      }

      function resetAutoRefreshCountdown() {
        autoRefresh.nextAt = Date.now() + AUTO_REFRESH_MS;
        updateAutoRefreshUi();
      }

      async function runAutoRefreshCycle(forceNow) {
        if (!autoRefresh.active || !autoRefresh.enabled || autoRefresh.inFlight) return false;
        if (!forceNow && document.hidden) return false;
        if (!forceNow && isCtvBusyEditing()) {
          updateAutoRefreshUi();
          return false;
        }
        if (state.demo) {
          autoRefresh.inFlight = true;
          updateAutoRefreshUi();
          try {
            state._fullLoadedAt = Date.now();
          autoRefresh.refreshCount += 1;
            var tDemo = new Date().toLocaleTimeString("vi-VN");
            var demoRef = getMyRefCodeObj();
            $("ctv-hdr-sub").textContent = "CTV Demo: Trần Lan Anh" + (demoRef ? (" (mã " + demoRef.code + ")") : "") + " · Tự làm mới " + tDemo;
            renderAll(false);
          } finally {
            autoRefresh.inFlight = false;
            resetAutoRefreshCountdown();
          }
          return true;
        }
        await loadLiveCtv({ silent: true });
        return true;
      }

      function startAutoRefresh() {
        autoRefresh.active = true;
        resetAutoRefreshCountdown();
        if (!autoRefresh.timerId) {
          autoRefresh.timerId = setInterval(function () {
            if (!autoRefresh.active) return;
            if (!autoRefresh.enabled) { updateAutoRefreshUi(); return; }
            if (autoRefresh.inFlight) { updateAutoRefreshUi(); return; }
            if (Date.now() >= autoRefresh.nextAt) {
              runAutoRefreshCycle(false);
            } else {
              updateAutoRefreshUi();
            }
          }, 1000);
        }
      }

      function stopAutoRefresh() {
        autoRefresh.active = false;
        if (autoRefresh.timerId) {
          clearInterval(autoRefresh.timerId);
          autoRefresh.timerId = null;
        }
        updateAutoRefreshUi();
      }

      document.addEventListener("visibilitychange", function () {
        if (!document.hidden && autoRefresh.active && autoRefresh.enabled && !autoRefresh.inFlight && Date.now() >= autoRefresh.nextAt) {
          runAutoRefreshCycle(false);
        }
      });

      window.__LMS_AUTO_REFRESH = {
        intervalMs: AUTO_REFRESH_MS,
        isEnabled: function () { return autoRefresh.enabled; },
        isActive: function () { return autoRefresh.active; },
        getRemainingMs: function () { return Math.max(0, autoRefresh.nextAt - Date.now()); },
        getRefreshCount: function () { return autoRefresh.refreshCount; },
        triggerNow: function () { return runAutoRefreshCycle(true); }
      };

      async function loadLiveCtv(opts) {
        var isSilent = Boolean(opts && opts.silent);
        var api = window.KETAuth;
        if (!api || !api._fb) return;
        if (autoRefresh.inFlight) return;
        autoRefresh.inFlight = true;
        updateAutoRefreshUi();
        var prevPending = (state.orders || []).filter(function (o) { return o.status === "pending" && isOrderVisibleToCurrentCtv(o); }).length;
        var fs = api._fb.fsMod;
        var db = api._fb.db;
        if (!isSilent) {
          $("ctv-hdr-sub").textContent = "Đang tải đơn chờ duyệt & mã giới thiệu...";
        }
        try {
          var myEmail = getCurrentUserEmail();
          if (isSilent && state._fullLoadedAt > 0 && (Date.now() - state._fullLoadedAt) < 1800000 && typeof fs.query === "function" && typeof fs.where === "function") {
            var pendSnap = await fs.getDocs(fs.query(fs.collection(db, "payment_requests"), fs.where("status", "==", "pending")));
            var seenPend = Object.create(null);
            var byId = Object.create(null);
            state.orders.forEach(function (o) { if (o && o.id) byId[o.id] = o; });
            var prevPendIds = state.orders.filter(function (o) { return o && o.status === "pending" && o.id; }).map(function (o) { return o.id; });
            pendSnap.docs.forEach(function (ds) {
              var d = ds.data() || {};
              d.id = ds.id;
              d.createdMs = tsToMs(d.createdAt);
              d.reviewedMs = tsToMs(d.reviewedAt);
              d.commissionSettledMs = tsToMs(d.commissionSettledAt);
              seenPend[ds.id] = true;
              byId[ds.id] = d;
            });
            var missingIds = prevPendIds.filter(function (id) { return !seenPend[id]; }).slice(0, 10);
            if (missingIds.length) {
              var fetched = await Promise.all(missingIds.map(function (id) {
                return fs.getDoc(fs.doc(db, "payment_requests", id)).catch(function () { return null; });
              }));
              fetched.forEach(function (snap) {
                if (snap && snap.exists && snap.exists()) {
                  var d = snap.data() || {};
                  d.id = snap.id;
                  d.createdMs = tsToMs(d.createdAt);
                  d.reviewedMs = tsToMs(d.reviewedAt);
                  d.commissionSettledMs = tsToMs(d.commissionSettledAt);
                  byId[snap.id] = d;
                }
              });
            }
            state.orders = Object.keys(byId).map(function (k) { return byId[k]; });
            autoRefresh.refreshCount += 1;
            var dTime = new Date().toLocaleTimeString("vi-VN");
            var dNewPending = state.orders.filter(function (o) { return o.status === "pending" && isOrderVisibleToCurrentCtv(o); }).length;
            var dRoleLabel = state.isAdmin ? "Super Admin xem giao diện CTV" : ("CTV: " + ((state.staff && state.staff.name) || myEmail));
            $("ctv-hdr-sub").textContent = dRoleLabel + " · Tự làm mới nhanh " + dTime;
            renderAll(false);
            if (dNewPending > prevPending) {
              showMsg("ctv-pay-msg", "info", "🔔 Tự làm mới phát hiện +" + (dNewPending - prevPending) + " đơn chuyển khoản mới chờ duyệt lúc " + dTime + "!");
            }
            return;
          }
          var ordersPromise;
          if (!state.isAdmin && typeof fs.query === "function" && typeof fs.where === "function") {
            ordersPromise = Promise.all([
              fs.getDocs(fs.query(fs.collection(db, "payment_requests"), fs.where("status", "==", "pending"))).catch(function () { return { docs: [] }; }),
              fs.getDocs(fs.query(fs.collection(db, "payment_requests"), fs.where("reviewedBy", "==", myEmail))).catch(function () { return { docs: [] }; })
            ]).then(function (pair) {
              var seen = Object.create(null);
              var merged = [];
              pair[0].docs.concat(pair[1].docs).forEach(function (ds) {
                if (!seen[ds.id]) { seen[ds.id] = true; merged.push(ds); }
              });
              return { docs: merged };
            });
          } else {
            ordersPromise = fs.getDocs(fs.collection(db, "payment_requests"));
          }
          var staffDocPromise = (myEmail && typeof fs.getDoc === "function")
            ? fs.getDoc(fs.doc(db, "ctv_staff", myEmail)).catch(function () { return null; })
            : Promise.resolve(null);
          var promoPromise = (typeof api.getPromoCodes === "function")
            ? api.getPromoCodes({ force: !isSilent }).then(function (rows) {
                return { docs: (rows || []).map(function (r) { return { id: r.id || r.code, data: function () { return r; } }; }) };
              }).catch(function () { return { docs: [] }; })
            : fs.getDocs(fs.collection(db, "promo_codes")).catch(function () { return { docs: [] }; });
          var cfgPromise = (typeof api.getPaymentConfig === "function")
            ? api.getPaymentConfig({ force: !isSilent }).then(function (res) {
                return res && res.exists
                  ? { exists: function () { return true; }, data: function () { return res.data || {}; } }
                  : { exists: function () { return false; } };
              }).catch(function () { return { exists: function () { return false; } }; })
            : fs.getDoc(fs.doc(db, "config", "payment")).catch(function () { return { exists: function () { return false; } }; });
          var results = await Promise.all([
            ordersPromise,
            promoPromise,
            cfgPromise,
            staffDocPromise
          ]);
          if (results[3] && typeof results[3].exists === "function" && results[3].exists()) {
            state.staff = Object.assign({ email: myEmail }, state.staff || {}, results[3].data() || {});
          }
          state.orders = results[0].docs.map(function (ds) {
            var d = ds.data() || {};
            d.id = ds.id;
            d.createdMs = tsToMs(d.createdAt);
            d.reviewedMs = tsToMs(d.reviewedAt);
            d.commissionSettledMs = tsToMs(d.commissionSettledAt);
            return d;
          });
          state.ctvCodes = results[1].docs.map(function (ds) {
            var d = ds.data() || {};
            var code = normalizeRefCode(d.code || ds.id);
            if (!code) return null;
            return {
              code: code,
              type: d.type === "track" ? "track" : String(d.type || ""),
              discountPct: 0,
              scopes: ["all"],
              active: d.active !== false,
              note: String(d.note || ""),
              ownerEmail: String(d.ownerEmail || d.createdBy || "").trim().toLowerCase(),
              ownerName: String(d.ownerName || ""),
              source: String(d.source || "ctv_ref"),
              createdBy: String(d.createdBy || "").trim().toLowerCase()
            };
          }).filter(Boolean);

          state.adminReservedCodes = [];
          state.adminReservedHashes = [];
          if (results[2].exists()) {
            var pCfg = results[2].data() || {};
            if (window.LMSCoursePrices && typeof window.LMSCoursePrices.applyPaymentConfig === "function") {
              window.LMSCoursePrices.applyPaymentConfig(pCfg);
            }
            state.notifyCfg = {
              enabled: Boolean(pCfg.notifyEnabled),
              webhookUrl: String(pCfg.notifyWebhookUrl || "").trim()
            };
            var rawRefs = Array.isArray(pCfg.referralCodes) ? pCfg.referralCodes : [];
            rawRefs.forEach(function (c) {
              if (!c || typeof c !== "object") return;
              var h = String(c.codeHash || "").trim().toLowerCase();
              if (/^[a-f0-9]{64}$/.test(h)) state.adminReservedHashes.push(h);
              if (!c.code) return;
              var norm = String(c.code).trim().toUpperCase();
              state.adminReservedCodes.push(norm);
            });
          }

          state._fullLoadedAt = Date.now();
          autoRefresh.refreshCount += 1;
          var timeStr = new Date().toLocaleTimeString("vi-VN");
          var newPending = state.orders.filter(function (o) { return o.status === "pending" && isOrderVisibleToCurrentCtv(o); }).length;
          var roleLabel = state.isAdmin ? "Super Admin xem giao diện CTV" : ("CTV: " + ((state.staff && state.staff.name) || getCurrentUserEmail()));
          $("ctv-hdr-sub").textContent = roleLabel + " · " + (isSilent ? "Tự làm mới " : "Cập nhật ") + timeStr;
          renderAll(!isSilent);
          if (isSilent && newPending > prevPending) {
            showMsg("ctv-pay-msg", "info", "🔔 Tự làm mới phát hiện +" + (newPending - prevPending) + " đơn chuyển khoản mới chờ duyệt lúc " + timeStr + "!");
          }
        } catch (err) {
          if (isSilent) {
            $("ctv-hdr-sub").textContent = "Tự làm mới lỗi mạng lúc " + new Date().toLocaleTimeString("vi-VN") + " · sẽ thử lại sau 2 phút";
          } else {
            showMsg("ctv-pay-msg", "err", "Lỗi tải dữ liệu CTV: " + (err && err.message ? err.message : "kiểm tra Firestore Rules mới nhất."));
            $("ctv-dashboard").classList.remove("hidden");
          }
        } finally {
          autoRefresh.inFlight = false;
          if (autoRefresh.active) resetAutoRefreshCountdown();
        }
      }

      // Wire events
      $("btn-ctv-demo").addEventListener("click", function () {
        Object.assign(state, buildDemoData());
        $("ctv-hdr-sub").textContent = "CTV Demo: Trần Lan Anh";
        renderAll(true);
        startAutoRefresh();
      });
      $("btn-ctv-close-demo").addEventListener("click", function () {
        state.demo = false;
        $("ctv-dashboard").classList.add("hidden");
        stopAutoRefresh();
      });
      $("btn-ctv-refresh").addEventListener("click", function () {
        if (window.KETAuth && typeof window.KETAuth.refreshCtvStatus === "function" && window.KETAuth.getUser && window.KETAuth.getUser()) {
          window.KETAuth.refreshCtvStatus(window.KETAuth.getUser(), { force: true }).catch(function () {});
        }
        loadLiveCtv({ silent: false });
      });
      if ($("btn-ctv-auto-refresh")) {
        $("btn-ctv-auto-refresh").addEventListener("click", function () {
          autoRefresh.enabled = !autoRefresh.enabled;
          try { localStorage.setItem(AUTO_REFRESH_KEY, autoRefresh.enabled ? "1" : "0"); } catch (_e) {}
          if (autoRefresh.enabled) resetAutoRefreshCountdown();
          else updateAutoRefreshUi();
        });
      }
      $("btn-ctv-signout").addEventListener("click", function () { if (window.KETAuth) window.KETAuth.signOut(); });
      $("ctv-pay-search").addEventListener("input", renderPayments);
      document.querySelectorAll("[data-pay-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.payFilter = btn.getAttribute("data-pay-filter");
          document.querySelectorAll("[data-pay-filter]").forEach(function (b) { b.classList.toggle("active", b === btn); });
          renderPayments();
        });
      });

      if ($("ctv-ref-input")) {
        $("ctv-ref-input").addEventListener("input", updateRefLinkPreview);
      }
      if ($("btn-ctv-create-ref")) {
        $("btn-ctv-create-ref").addEventListener("click", createPersonalRefCode);
      }
      if ($("btn-ctv-copy-code")) {
        $("btn-ctv-copy-code").addEventListener("click", function () {
          var myRef = getMyRefCodeObj();
          if (!myRef) return;
          var btn = this;
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(myRef.code).catch(function () {});
          btn.textContent = "✓ Đã copy mã";
          setTimeout(function () { btn.textContent = "📋 Copy mã"; }, 1800);
        });
      }
      if ($("btn-ctv-copy-ref-link")) {
        $("btn-ctv-copy-ref-link").addEventListener("click", function () {
          var myRef = getMyRefCodeObj();
          if (!myRef) return;
          var link = getSiteBaseUrl() + "?ref=" + encodeURIComponent(myRef.code);
          var btn = this;
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).catch(function () {});
          btn.textContent = "✓ Đã copy link";
          setTimeout(function () { btn.textContent = "🔗 Copy link giới thiệu"; }, 1800);
        });
      }

      ["ctv-qr-bank", "ctv-qr-acc-no", "ctv-qr-acc-name"].forEach(function (id) {
        if ($(id)) {
          $(id).addEventListener("input", updateCtvQrPreview);
          $(id).addEventListener("change", updateCtvQrPreview);
        }
      });
      if ($("btn-ctv-preview-qr")) {
        $("btn-ctv-preview-qr").addEventListener("click", updateCtvQrPreview);
      }
      if ($("btn-ctv-save-qr")) {
        $("btn-ctv-save-qr").addEventListener("click", async function () {
          var bankId = $("ctv-qr-bank").value.trim().toUpperCase();
          var accNo = $("ctv-qr-acc-no").value.trim().replace(/\s+/g, "");
          var accName = toAsciiUpper($("ctv-qr-acc-name").value).slice(0, 80);
          var bankName = BANK_NAMES[bankId] || bankId;
          if (!/^[A-Z0-9]{2,12}$/.test(bankId)) {
            showMsg("ctv-qr-msg", "warn", "Vui lòng chọn ngân hàng nhận hoa hồng.");
            return;
          }
          if (!/^[0-9A-Za-z]{4,30}$/.test(accNo)) {
            showMsg("ctv-qr-msg", "warn", "Số tài khoản không hợp lệ (4–30 ký tự, chỉ chữ và số).");
            return;
          }
          if (!accName || accName.length < 2) {
            showMsg("ctv-qr-msg", "warn", "Vui lòng nhập tên chủ tài khoản (không dấu).");
            return;
          }
          $("ctv-qr-acc-no").value = accNo;
          $("ctv-qr-acc-name").value = accName;
          var patch = {
            payoutBankId: bankId,
            payoutBankName: bankName,
            payoutAccNo: accNo,
            payoutAccName: accName
          };
          if (state.demo) {
            state.staff = Object.assign({}, state.staff || {}, patch);
            updateCtvQrPreview();
            showMsg("ctv-qr-msg", "ok", "✓ (Demo) Đã lưu tài khoản VietQR " + bankName + " · " + accNo + " (" + accName + ")!");
            return;
          }
          if (state.isAdmin && !state.staff) {
            showMsg("ctv-qr-msg", "warn", "Bạn đang đăng nhập bằng Super Admin (chưa có hồ sơ CTV riêng). Hãy thêm Gmail vào Quản lý CTV nếu muốn lưu QR cá nhân.");
            return;
          }
          try {
            var api = window.KETAuth;
            var fs = api._fb.fsMod;
            var email = getCurrentUserEmail();
            var ref = fs.doc(api._fb.db, "ctv_staff", email);
            var payload = Object.assign({}, patch, { payoutUpdatedAt: fs.serverTimestamp() });
            if (typeof fs.updateDoc === "function") {
              await fs.updateDoc(ref, payload);
            } else {
              await fs.setDoc(ref, payload, { merge: true });
            }
            state.staff = Object.assign({ email: email }, state.staff || {}, patch);
            updateCtvQrPreview();
            showMsg("ctv-qr-msg", "ok", "✓ Đã lưu tài khoản & mã VietQR! Super Admin có thể quét QR để trả hoa hồng 25% cho bạn.");
          } catch (err) {
            var msg = err && err.message ? err.message : String(err);
            showMsg("ctv-qr-msg", "err", "Lỗi lưu tài khoản VietQR: " + msg + (/permission|insufficient/i.test(msg) ? " (Nhắc Admin bấm Copy Rules → Publish Firestore Rules mới nhất.)" : ""));
          }
        });
      }

      var authWatchdogId = null;
      var lastAuthHandled = false;

      function updateWebviewHelper() {
        var api = window.KETAuth;
        var box = $("ctv-webview-box");
        if (!box || !api) return;
        var inWv = typeof api.isInAppWebView === "function" && api.isInAppWebView();
        box.classList.toggle("hidden", !inWv);
        if (!inWv) return;
        var txt = $("ctv-webview-text");
        var chromeBtn = $("btn-ctv-open-chrome");
        var isIOS = typeof api.isIOS === "function" && api.isIOS();
        var intentUrl = typeof api.getExternalBrowserIntentUrl === "function" ? api.getExternalBrowserIntentUrl(location.href) : "";
        if (txt) {
          txt.innerHTML = isIOS
            ? "Google chặn đăng nhập trong Zalo/Messenger/Facebook. Hãy bấm <strong>⋯ hoặc biểu tượng la bàn góc màn hình → Mở bằng Safari</strong>, hoặc copy link dán vào Safari."
            : "Google chặn đăng nhập trong Zalo/Messenger/Facebook. Hãy bấm <strong>Mở bằng Chrome ngay</strong> bên dưới hoặc bấm <strong>⋮ góc phải → Mở bằng trình duyệt</strong>.";
        }
        if (chromeBtn) {
          if (intentUrl) {
            chromeBtn.setAttribute("href", intentUrl);
            chromeBtn.classList.remove("hidden");
          } else {
            chromeBtn.classList.add("hidden");
          }
        }
      }

      function setGateExtras(opts) {
        opts = opts || {};
        var wrap = $("ctv-ag-extra");
        var sw = $("btn-ctv-switch-acct");
        var rc = $("btn-ctv-recheck");
        var rd = $("btn-ctv-google-redirect");
        var rl = $("btn-ctv-reload");
        if (sw) sw.classList.toggle("hidden", !opts.switchAcct);
        if (rc) rc.classList.toggle("hidden", !opts.recheck);
        if (rd) rd.classList.toggle("hidden", !opts.redirect);
        if (rl) rl.classList.toggle("hidden", !opts.reload);
        if (wrap) {
          var any = Boolean(opts.switchAcct || opts.recheck || opts.redirect || opts.reload);
          wrap.classList.toggle("hidden", !any);
        }
      }

      if ($("btn-ctv-copy-link")) {
        $("btn-ctv-copy-link").addEventListener("click", function () {
          var btn = $("btn-ctv-copy-link");
          var url = location.href;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(function () {
              btn.textContent = "✓ Đã copy! Dán vào Chrome / Safari";
            }).catch(function () {
              window.prompt("Copy link này dán vào Chrome hoặc Safari:", url);
            });
          } else {
            window.prompt("Copy link này dán vào Chrome hoặc Safari:", url);
          }
        });
      }

      if ($("btn-ctv-reload")) {
        $("btn-ctv-reload").addEventListener("click", function () { location.reload(); });
      }

      if ($("btn-ctv-switch-acct")) {
        $("btn-ctv-switch-acct").addEventListener("click", async function () {
          $("ctv-ag-err").classList.add("hidden");
          var btn = $("btn-ctv-switch-acct");
          btn.disabled = true;
          try {
            if (window.KETAuth && typeof window.KETAuth.signOut === "function") {
              await window.KETAuth.signOut();
            }
            if (window.KETAuth && typeof window.KETAuth.signIn === "function") {
              await window.KETAuth.signIn();
            }
          } catch (err) {
            var fmt = window.KETAuth && typeof window.KETAuth.formatAuthError === "function"
              ? window.KETAuth.formatAuthError(err)
              : ("Không đăng nhập được: " + (err && err.message ? err.message : "lỗi kết nối"));
            $("ctv-ag-err").textContent = fmt;
            $("ctv-ag-err").classList.remove("hidden");
            if (err && err.code === "auth/popup-blocked") {
              setGateExtras({ redirect: true });
            }
          } finally {
            btn.disabled = false;
          }
        });
      }

      if ($("btn-ctv-recheck")) {
        $("btn-ctv-recheck").addEventListener("click", async function () {
          var api = window.KETAuth;
          if (!api) return;
          var btn = $("btn-ctv-recheck");
          btn.disabled = true;
          $("ctv-ag-err").classList.add("hidden");
          try {
            var u = api.getUser();
            if (u && typeof api.refreshCtvStatus === "function") {
              await api.refreshCtvStatus(u);
              await handleAuthDetail({
                user: u,
                isAdmin: api.isAdmin(u),
                isCtv: api.isCtv(u),
                ctvStaff: api.getCtvStaff()
              });
            }
          } finally {
            btn.disabled = false;
          }
        });
      }

      if ($("btn-ctv-google-redirect")) {
        $("btn-ctv-google-redirect").addEventListener("click", function () {
          $("ctv-ag-err").classList.add("hidden");
          if (window.KETAuth && typeof window.KETAuth.signInRedirect === "function") {
            window.KETAuth.signInRedirect().catch(function (err) {
              var fmt = window.KETAuth.formatAuthError ? window.KETAuth.formatAuthError(err) : String(err);
              $("ctv-ag-err").textContent = fmt;
              $("ctv-ag-err").classList.remove("hidden");
            });
          }
        });
      }

      $("btn-ctv-google").addEventListener("click", function () {
        $("ctv-ag-err").classList.add("hidden");
        var btn = $("btn-ctv-google");
        btn.disabled = true;
        window.KETAuth.signIn().catch(function (err) {
          var fmt = window.KETAuth && typeof window.KETAuth.formatAuthError === "function"
            ? window.KETAuth.formatAuthError(err)
            : ("Không đăng nhập được: " + (err && err.message ? err.message : "lỗi kết nối"));
          $("ctv-ag-err").textContent = fmt;
          $("ctv-ag-err").classList.remove("hidden");
          var code = (err && err.code) || "";
          if (code === "auth/popup-blocked") {
            setGateExtras({ redirect: true });
          } else if (code === "auth/in-app-webview") {
            updateWebviewHelper();
          }
        }).finally(function () {
          btn.disabled = false;
        });
      });

      async function handleAuthDetail(detail) {
        hideLoadingCard();
        var api = window.KETAuth;
        if (!api || !api.configured) return;
        lastAuthHandled = true;
        if (authWatchdogId) { clearTimeout(authWatchdogId); authWatchdogId = null; }
        $("ctv-setup-sec").classList.add("hidden");
        updateWebviewHelper();
        detail = detail || {};
        var user = detail.user;
        if (!user) {
          $("ctv-hdr-sub").textContent = "Chưa đăng nhập Google CTV";
          $("ctv-dashboard").classList.add("hidden");
          $("btn-ctv-refresh").classList.add("hidden");
          stopAutoRefresh();
          $("btn-ctv-signout").classList.add("hidden");
          $("ctv-auth-gate").classList.remove("hidden");
          $("ctv-ag-title").textContent = "Đăng nhập Google Cộng tác viên";
          $("ctv-ag-desc").textContent = "Vui lòng đăng nhập bằng Gmail CTV đã được Super Admin cấp quyền.";
          $("btn-ctv-google").classList.remove("hidden");
          setGateExtras({});
          var notice = detail.redirectNotice || (api.getAuthState && api.getAuthState().redirectNotice) || "";
          if (notice) {
            $("ctv-ag-err").textContent = notice;
            $("ctv-ag-err").classList.remove("hidden");
          }
          return;
        }
        $("btn-ctv-signout").classList.remove("hidden");
        var emailLower = String(user.email || "").trim().toLowerCase();
        var isAdmin = Boolean(detail.isAdmin);
        var staffDoc = null;
        var staffErr = detail.ctvError || null;
        if (!isAdmin) {
          if (detail.isCtv && detail.ctvStaff && detail.ctvStaff.active === true) {
            staffDoc = detail.ctvStaff;
          } else {
            try {
              var fs = api._fb.fsMod;
              var snap = await fs.getDoc(fs.doc(api._fb.db, "ctv_staff", emailLower));
              if (snap.exists() && snap.data() && snap.data().active === true) {
                staffDoc = Object.assign({ email: emailLower }, snap.data());
                staffErr = null;
              } else if (snap.exists() && snap.data() && snap.data().active === false) {
                staffErr = "inactive";
              }
            } catch (eRead) {
              staffErr = eRead;
            }
          }
        }
        if (!isAdmin && !staffDoc) {
          $("ctv-hdr-sub").textContent = "Không có quyền CTV: " + emailLower;
          $("ctv-dashboard").classList.add("hidden");
          $("btn-ctv-refresh").classList.add("hidden");
          stopAutoRefresh();
          $("ctv-auth-gate").classList.remove("hidden");
          $("btn-ctv-google").classList.add("hidden");
          if (staffErr && staffErr !== "inactive") {
            var errMsg = staffErr.message ? staffErr.message : String(staffErr);
            $("ctv-ag-title").textContent = "⚠ Chưa kiểm tra được quyền CTV";
            $("ctv-ag-desc").textContent = "Đang đăng nhập " + emailLower + " nhưng gặp lỗi kết nối máy chủ Firebase trên điện thoại.";
            $("ctv-ag-err").textContent = "Chi tiết: " + errMsg + " — Bấm 'Kiểm tra lại quyền' hoặc đổi sang mạng Wi-Fi/4G ổn định hơn.";
            $("ctv-ag-err").classList.remove("hidden");
            setGateExtras({ recheck: true, switchAcct: true, reload: true });
          } else {
            $("ctv-ag-title").textContent = staffErr === "inactive" ? "⛔ Tài khoản CTV đang tạm khóa" : "⛔ Chỉ dành cho Cộng tác viên";
            $("ctv-ag-desc").textContent = "Bạn đang đăng nhập bằng " + emailLower + ". Tài khoản này " +
              (staffErr === "inactive" ? "đang bị tạm khóa" : "chưa nằm trong danh sách CTV") +
              ". Nếu bạn có Gmail CTV khác trên điện thoại, hãy bấm nút Đổi tài khoản bên dưới.";
            $("ctv-ag-err").classList.add("hidden");
            setGateExtras({ switchAcct: true, recheck: true });
          }
          return;
        }
        state.demo = false;
        state.isAdmin = isAdmin;
        state.staff = staffDoc;
        $("ctv-ag-err").classList.add("hidden");
        $("ctv-auth-gate").classList.add("hidden");
        $("btn-ctv-refresh").classList.remove("hidden");
        startAutoRefresh();
        loadLiveCtv({ silent: false });
      }

      document.addEventListener("ket-auth-user", function (e) {
        handleAuthDetail(e.detail);
      });

      document.addEventListener("ket-auth-error", function (e) {
        hideLoadingCard();
        lastAuthHandled = true;
        if (authWatchdogId) { clearTimeout(authWatchdogId); authWatchdogId = null; }
        var err = e.detail;
        $("ctv-hdr-sub").textContent = "Lỗi kết nối máy chủ đăng nhập";
        $("ctv-auth-gate").classList.remove("hidden");
        $("btn-ctv-google").classList.add("hidden");
        updateWebviewHelper();
        $("ctv-ag-title").textContent = "⚠ Không tải được hệ thống đăng nhập";
        $("ctv-ag-desc").textContent = "Mạng điện thoại hoặc trình duyệt đang chặn tải thư viện Google Firebase.";
        $("ctv-ag-err").textContent = "Chi tiết: " + (err && err.message ? err.message : "offline / timeout") + ". Hãy mở bằng Chrome/Safari và bấm Tải lại.";
        $("ctv-ag-err").classList.remove("hidden");
        setGateExtras({ reload: true });
      });

      function bootCtvAuth() {
        var api = window.KETAuth;
        if (!api || !api.configured) {
          hideLoadingCard();
          $("ctv-hdr-sub").textContent = "Chế độ xem thử — Chưa kết nối Firebase";
          $("ctv-setup-sec").classList.remove("hidden");
          var params = new URLSearchParams(location.search || "");
          if (params.get("demo") === "1") {
            Object.assign(state, buildDemoData());
            $("ctv-hdr-sub").textContent = "CTV Demo: Trần Lan Anh";
            renderAll(true);
            startAutoRefresh();
          }
          return;
        }
        $("ctv-hdr-sub").textContent = "Đang xác thực quyền Cộng tác viên...";
        updateWebviewHelper();
        // Replay auth state immediately if auth-sync.js already settled while mobile was downloading scripts!
        if (typeof api.getAuthState === "function") {
          var st = api.getAuthState();
          if (st && st.settled && st.detail) {
            handleAuthDetail(st.detail);
            return;
          }
          if (st && st.error) {
            document.dispatchEvent(new CustomEvent("ket-auth-error", { detail: st.error }));
            return;
          }
        }
        // Watchdog: never stay frozen blank on slow mobile networks
        authWatchdogId = setTimeout(function () {
          if (lastAuthHandled) return;
          hideLoadingCard();
          $("ctv-hdr-sub").textContent = "Kết nối chậm — bấm đăng nhập hoặc tải lại";
          $("ctv-auth-gate").classList.remove("hidden");
          $("btn-ctv-google").classList.remove("hidden");
          updateWebviewHelper();
          $("ctv-ag-err").textContent = "Hệ thống xác thực phản hồi chậm trên mạng điện thoại. Bạn có thể bấm Đăng nhập bằng Google hoặc Tải lại trang.";
          $("ctv-ag-err").classList.remove("hidden");
          setGateExtras({ reload: true });
        }, 9000);
      }

      window.__LMS_CTV_TEST = {
        approveOrder: function (reqId, uid, prod) {
          if (!state.demo) return Promise.resolve({ ok: false, reason: "demo_only" });
          return approveOrder(reqId, uid, prod);
        },
        rejectOrder: function (reqId) {
          if (!state.demo) return Promise.resolve({ ok: false, reason: "demo_only" });
          return rejectOrder(reqId);
        },
        canHandleOrderId: function (id) {
          if (!state.demo) return false;
          var o = (state.orders || []).find(function (x) { return x && x.id === id; });
          return canCurrentCtvHandleOrder(o);
        }
      };

      if (window.LMSCoursePrices && typeof window.LMSCoursePrices.onChange === "function") {
        window.LMSCoursePrices.onChange(function () {
          if ($("ctv-dashboard") && !$("ctv-dashboard").classList.contains("hidden")) {
            renderPayments();
            renderSalesKit();
          }
        });
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootCtvAuth);
      } else {
        bootCtvAuth();
      }
    })();
  